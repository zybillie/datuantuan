import type { DatabaseClient } from '../db/database.js';

export interface ChannelGoodsListQuery {
  page: number;
  pageSize: number;
  offset: number;
  captainId?: number;
  channelName?: string;
  channelCode?: string;
  libraryGoods?: string;
}

interface DerivedChannelGoods {
  supplierId: number;
  captainId: number;
  libraryGoodsId: number;
  title: string;
  status: number;
  auditStatus: string;
  specName: string;
}

const COST_KEYS = [
  'cost_price_fen',
  'costPriceFen',
  'cost_price',
  'costPrice',
  'cost_amount_fen',
  'costAmountFen',
  'min_price_fen',
  'minPriceFen',
];

function libraryStatusLabel(status: unknown, auditStatus: unknown): string {
  const audit = String(auditStatus || 'approved').trim().toLowerCase();
  if (audit === 'pending') return '待审核';
  if (audit === 'rejected') return '已驳回';
  const st = Number(status || 0);
  if (st === 2) return '已下架';
  if (st === 3) return '已删除';
  if (st === 1) return '在售';
  return '未知';
}

function supplierGoodsAuditLabel(auditStatus: unknown): string {
  const n = Number(auditStatus || 0);
  if (n === 1) return '待审核';
  if (n === 3) return '已驳回';
  if (n === 2) return '在售';
  return '未知';
}

function channelCodeOf(supplierId: number, captainId: number, goodsId: number, specName: string): string {
  const spec = specName.trim() ? specName.trim().replace(/\s+/g, '') : 'DEFAULT';
  return `CG-${supplierId}-${captainId}-${goodsId}-${spec}`.slice(0, 80);
}

function specNameOf(raw: unknown): string {
  return String(raw || '').trim() || '默认规格';
}

/** 只取商品库真实供货价；没有匹配商品库记录时返回空，绝不回落控价或成本价。 */
function resolveSupplyPriceFen(
  db: DatabaseClient,
  supplierId: number,
  libraryTitle: string,
): {
  supplierGoodsId: number;
  libraryTitle: string;
  libraryStatus?: string;
  supplyPriceFen: number | null;
} {
  const matched = db.get<{
    id: number;
    title: string;
    supply_price_fen: number;
    audit_status: number;
  }>(
    'SELECT id, title, supply_price_fen, audit_status FROM supplier_goods WHERE supplier_id = ? AND title = ? ORDER BY id DESC LIMIT 1',
    [supplierId, libraryTitle],
  );
  if (!matched) {
    return { supplierGoodsId: 0, libraryTitle, supplyPriceFen: null };
  }
  const supplyPriceFen = Math.floor(Number(matched.supply_price_fen || 0));
  return {
    supplierGoodsId: Number(matched.id),
    libraryTitle: String(matched.title || libraryTitle),
    libraryStatus: supplierGoodsAuditLabel(matched.audit_status),
    supplyPriceFen: supplyPriceFen > 0 ? supplyPriceFen : null,
  };
}

function loadDerivedRows(db: DatabaseClient, supplierId?: number): DerivedChannelGoods[] {
  const where = ['COALESCE(g.supplier_id, 0) > 0', 'COALESCE(o.captain_id, 0) > 0'];
  const params: number[] = [];
  if (supplierId && supplierId > 0) {
    where.push('g.supplier_id = ?');
    params.push(supplierId);
  }
  const rows = db.all<{
    supplier_id: number;
    captain_id: number;
    library_goods_id: number;
    title: string;
    status: number;
    audit_status: string;
    spec_name: string;
  }>(
    `SELECT
       g.supplier_id AS supplier_id,
       o.captain_id AS captain_id,
       g.id AS library_goods_id,
       g.title AS title,
       g.status AS status,
       COALESCE(g.audit_status, 'approved') AS audit_status,
       COALESCE(NULLIF(TRIM(oi.sku_name), ''), '') AS spec_name
     FROM order_items oi
     JOIN orders o ON o.id = oi.order_id
     JOIN goods g ON g.id = oi.goods_id
     WHERE ${where.join(' AND ')}
     GROUP BY g.supplier_id, o.captain_id, g.id, COALESCE(NULLIF(TRIM(oi.sku_name), ''), '')`,
    params,
  );
  return rows.map((row) => ({
    supplierId: Number(row.supplier_id),
    captainId: Number(row.captain_id),
    libraryGoodsId: Number(row.library_goods_id),
    title: String(row.title || ''),
    status: Number(row.status || 0),
    auditStatus: String(row.audit_status || 'approved'),
    specName: specNameOf(row.spec_name),
  }));
}

function storedRow(
  db: DatabaseClient,
  supplierId: number,
  captainId: number,
  goodsId: number,
  specName: string,
): Record<string, unknown> | undefined {
  return db.get<Record<string, unknown>>(
    `SELECT * FROM supplier_channel_goods
     WHERE supplier_id = ? AND captain_id = ? AND library_goods_id = ? AND spec_name = ?`,
    [supplierId, captainId, goodsId, specName],
  );
}

function captainRow(db: DatabaseClient, captainId: number): { nickname?: string; shop_name?: string } {
  return (
    db.get<{ nickname: string; shop_name: string }>('SELECT nickname, shop_name FROM users WHERE id = ?', [captainId]) ||
    {}
  );
}

function channelGoodsTableReady(db: DatabaseClient): boolean {
  return Boolean(
    db.get<{ name: string }>(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'supplier_channel_goods'",
    ),
  );
}

function upsertChannelGoodsRow(db: DatabaseClient, row: DerivedChannelGoods): void {
  const priced = resolveSupplyPriceFen(db, row.supplierId, row.title);
  const libraryStatus = priced.libraryStatus || libraryStatusLabel(row.status, row.auditStatus);
  const storedPrice = priced.supplyPriceFen ?? 0;
  const existing = storedRow(db, row.supplierId, row.captainId, row.libraryGoodsId, row.specName);
  if (existing) {
    const same =
      String(existing.library_title || '') === priced.libraryTitle &&
      String(existing.library_status || '') === libraryStatus &&
      Number(existing.supplier_goods_id || 0) === priced.supplierGoodsId &&
      Number(existing.supply_price_fen || 0) === storedPrice;
    if (same) return;
    db.run(
      `UPDATE supplier_channel_goods
       SET supplier_goods_id = ?, library_title = ?, library_status = ?, supply_price_fen = ?,
           channel_title = CASE WHEN channel_title = '' THEN ? ELSE channel_title END,
           updated_at = datetime('now')
       WHERE id = ? AND supplier_id = ?`,
      [
        priced.supplierGoodsId,
        priced.libraryTitle,
        libraryStatus,
        storedPrice,
        row.title,
        Number(existing.id),
        row.supplierId,
      ],
    );
    return;
  }
  db.run(
    `INSERT INTO supplier_channel_goods
      (supplier_id, captain_id, library_goods_id, supplier_goods_id, channel_title, channel_code,
       library_title, library_status, spec_name, supply_price_fen)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      row.supplierId,
      row.captainId,
      row.libraryGoodsId,
      priced.supplierGoodsId,
      row.title,
      channelCodeOf(row.supplierId, row.captainId, row.libraryGoodsId, row.specName),
      priced.libraryTitle,
      libraryStatus,
      row.specName,
      storedPrice,
    ],
  );
}

/**
 * 启动时按采购订单回填/刷新渠道商品。
 * 已有行会按当前商品库供货价刷新，不再把首次同步价永久留下。
 * 传入 supplierId 时只处理该供应商。
 */
export function syncSupplierChannelGoodsFromOrders(db: DatabaseClient, supplierId?: number): void {
  if (!channelGoodsTableReady(db)) return;
  for (const row of loadDerivedRows(db, supplierId)) {
    upsertChannelGoodsRow(db, row);
  }
}

/** 下单成功后立即落库渠道商品，避免运行中新订单只能在重启后拿到 id。 */
export function ensureChannelGoodsForOrder(db: DatabaseClient, orderId: number): void {
  if (!channelGoodsTableReady(db) || !Number.isFinite(orderId) || orderId <= 0) return;
  const order = db.get<{ captain_id: number }>('SELECT captain_id FROM orders WHERE id = ?', [orderId]);
  const captainId = Number(order?.captain_id || 0);
  if (captainId <= 0) return;

  const items = db.all<{
    goods_id: number;
    sku_name: string;
    supplier_id: number;
    title: string;
    status: number;
    audit_status: string;
  }>(
    `SELECT
       oi.goods_id AS goods_id,
       oi.sku_name AS sku_name,
       g.supplier_id AS supplier_id,
       g.title AS title,
       g.status AS status,
       COALESCE(g.audit_status, 'approved') AS audit_status
     FROM order_items oi
     JOIN goods g ON g.id = oi.goods_id
     WHERE oi.order_id = ? AND COALESCE(g.supplier_id, 0) > 0`,
    [orderId],
  );

  const seen = new Set<string>();
  for (const item of items) {
    const specName = specNameOf(item.sku_name);
    const key = `${Number(item.supplier_id)}:${captainId}:${Number(item.goods_id)}:${specName}`;
    if (seen.has(key)) continue;
    seen.add(key);
    upsertChannelGoodsRow(db, {
      supplierId: Number(item.supplier_id),
      captainId,
      libraryGoodsId: Number(item.goods_id),
      title: String(item.title || ''),
      status: Number(item.status || 0),
      auditStatus: String(item.audit_status || 'approved'),
      specName,
    });
  }
}

function captainDisplayName(row: Record<string, unknown>): string {
  return String(row.captain_shop_name || row.captain_nickname || '').trim() || `团长${row.captain_id}`;
}

function matchesQuery(row: Record<string, unknown>, query: ChannelGoodsListQuery): boolean {
  if (query.captainId && query.captainId > 0 && Number(row.captainId) !== query.captainId) return false;
  if (query.channelName && !String(row.channelGoods || '').includes(query.channelName)) return false;
  if (query.channelCode && !String(row.channelCode || '').includes(query.channelCode)) return false;
  if (query.libraryGoods) {
    const titleHit = String(row.libraryGoods || '').includes(query.libraryGoods);
    const idHit = String(row.libraryGoodsId || '') === query.libraryGoods;
    if (!titleHit && !idHit) return false;
  }
  return true;
}

export function formatChannelGoodsRow(row: Record<string, unknown>): Record<string, unknown> {
  const rawPrice = row.supplyPriceFen ?? row.supply_price_fen;
  const supplyPriceFen =
    rawPrice === null || rawPrice === undefined || rawPrice === ''
      ? null
      : Math.floor(Number(rawPrice));
  const available = supplyPriceFen !== null && Number.isFinite(supplyPriceFen) && supplyPriceFen > 0;
  const price = available ? supplyPriceFen : null;
  const leader = captainDisplayName(row);
  const channelGoods = String(row.channelGoods || row.channel_title || '');
  const libraryGoods = String(row.libraryGoods || row.library_title || '');
  const libraryStatus = String(row.libraryStatus || row.library_status || '');
  const spec = String(row.spec || row.spec_name || '');
  const out: Record<string, unknown> = {
    id: row.id === null || row.id === undefined ? null : Number(row.id),
    supplierId: Number(row.supplierId || row.supplier_id),
    captainId: Number(row.captainId || row.captain_id),
    leader,
    captainName: leader,
    channelGoods,
    channelTitle: channelGoods,
    channelCode: String(row.channelCode || row.channel_code || ''),
    libraryGoods,
    libraryGoodsId: Number(row.libraryGoodsId || row.library_goods_id || 0),
    libraryStatus,
    spec,
    channelSpec: spec,
    supplyPriceFen: price,
    channelPriceFen: price,
    channelSupplyPriceFen: price,
    supplyPriceAvailable: available,
    createdAt: String(row.createdAt || row.created_at || ''),
    updatedAt: String(row.updatedAt || row.updated_at || ''),
  };
  for (const key of COST_KEYS) {
    delete out[key];
  }
  return out;
}

function materializeSupplierRows(db: DatabaseClient, supplierId: number): Record<string, unknown>[] {
  return loadDerivedRows(db, supplierId).map((derived) => {
    const priced = resolveSupplyPriceFen(db, supplierId, derived.title);
    const stored = storedRow(db, supplierId, derived.captainId, derived.libraryGoodsId, derived.specName);
    const captain = captainRow(db, derived.captainId);
    return formatChannelGoodsRow({
      id: stored ? Number(stored.id) : null,
      supplier_id: supplierId,
      captain_id: derived.captainId,
      captain_nickname: captain.nickname,
      captain_shop_name: captain.shop_name,
      channel_title: String(stored?.channel_title || derived.title),
      channel_code:
        String(stored?.channel_code || '') ||
        channelCodeOf(supplierId, derived.captainId, derived.libraryGoodsId, derived.specName),
      library_title: priced.libraryTitle,
      library_goods_id: derived.libraryGoodsId,
      library_status: priced.libraryStatus || libraryStatusLabel(derived.status, derived.auditStatus),
      spec_name: derived.specName,
      supplyPriceFen: priced.supplyPriceFen,
      created_at: stored?.created_at,
      updated_at: stored?.updated_at,
    });
  });
}

export function listSupplierChannelGoods(
  db: DatabaseClient,
  supplierId: number,
  query: ChannelGoodsListQuery,
): { page: number; pageSize: number; total: number; list: Record<string, unknown>[] } {
  const filtered = materializeSupplierRows(db, supplierId)
    .filter((row) => matchesQuery(row, query))
    .sort((a, b) => Number(b.libraryGoodsId || 0) - Number(a.libraryGoodsId || 0) || Number(b.captainId) - Number(a.captainId));
  return {
    page: query.page,
    pageSize: query.pageSize,
    total: filtered.length,
    list: filtered.slice(query.offset, query.offset + query.pageSize),
  };
}

export function getSupplierChannelGoods(
  db: DatabaseClient,
  supplierId: number,
  id: number,
): Record<string, unknown> | null {
  const stored = db.get<Record<string, unknown>>(
    'SELECT * FROM supplier_channel_goods WHERE id = ? AND supplier_id = ?',
    [id, supplierId],
  );
  if (!stored) return null;
  const match = materializeSupplierRows(db, supplierId).find(
    (row) =>
      Number(row.captainId) === Number(stored.captain_id) &&
      Number(row.libraryGoodsId) === Number(stored.library_goods_id) &&
      String(row.spec) === String(stored.spec_name || ''),
  );
  if (match) return match;
  const captain = captainRow(db, Number(stored.captain_id));
  const priced = resolveSupplyPriceFen(db, supplierId, String(stored.library_title || stored.channel_title || ''));
  return formatChannelGoodsRow({
    ...stored,
    captain_nickname: captain.nickname,
    captain_shop_name: captain.shop_name,
    supplyPriceFen: priced.supplyPriceFen,
  });
}
