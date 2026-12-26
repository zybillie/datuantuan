import type { SqlValue } from 'sql.js';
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

function resolveSupplyPriceFen(
  db: DatabaseClient,
  supplierId: number,
  libraryTitle: string,
  minPriceFen: number,
): { supplierGoodsId: number; libraryTitle: string; libraryStatus?: string; supplyPriceFen: number } {
  const matched = db.get<{
    id: number;
    title: string;
    supply_price_fen: number;
    audit_status: number;
  }>(
    'SELECT id, title, supply_price_fen, audit_status FROM supplier_goods WHERE supplier_id = ? AND title = ? ORDER BY id DESC LIMIT 1',
    [supplierId, libraryTitle],
  );
  if (matched) {
    return {
      supplierGoodsId: Number(matched.id),
      libraryTitle: String(matched.title || libraryTitle),
      libraryStatus: supplierGoodsAuditLabel(matched.audit_status),
      supplyPriceFen: Math.max(0, Number(matched.supply_price_fen || 0)),
    };
  }
  return {
    supplierGoodsId: 0,
    libraryTitle,
    supplyPriceFen: Math.max(0, Number(minPriceFen || 0)),
  };
}

/** 按真实采购订单回填渠道商品；已有行不覆盖供货价，避免冲掉后续人工设置。 */
export function syncSupplierChannelGoodsFromOrders(db: DatabaseClient): void {
  const table = db.get<{ name: string }>(
    "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'supplier_channel_goods'",
  );
  if (!table) return;

  const rows = db.all<{
    supplier_id: number;
    captain_id: number;
    library_goods_id: number;
    title: string;
    status: number;
    audit_status: string;
    min_price_fen: number;
    spec_name: string;
  }>(
    `SELECT
       g.supplier_id AS supplier_id,
       o.captain_id AS captain_id,
       g.id AS library_goods_id,
       g.title AS title,
       g.status AS status,
       COALESCE(g.audit_status, 'approved') AS audit_status,
       COALESCE(g.min_price_fen, 0) AS min_price_fen,
       COALESCE(NULLIF(TRIM(oi.sku_name), ''), '') AS spec_name
     FROM order_items oi
     JOIN orders o ON o.id = oi.order_id
     JOIN goods g ON g.id = oi.goods_id
     WHERE COALESCE(g.supplier_id, 0) > 0
       AND COALESCE(o.captain_id, 0) > 0
     GROUP BY g.supplier_id, o.captain_id, g.id, COALESCE(NULLIF(TRIM(oi.sku_name), ''), '')`,
  );

  for (const row of rows) {
    const supplierId = Number(row.supplier_id);
    const captainId = Number(row.captain_id);
    const goodsId = Number(row.library_goods_id);
    const specName = String(row.spec_name || '').trim() || '默认规格';
    const libraryTitle = String(row.title || '');
    const priced = resolveSupplyPriceFen(db, supplierId, libraryTitle, Number(row.min_price_fen || 0));
    const libraryStatus = priced.libraryStatus || libraryStatusLabel(row.status, row.audit_status);
    const existing = db.get<{ id: number }>(
      `SELECT id FROM supplier_channel_goods
       WHERE supplier_id = ? AND captain_id = ? AND library_goods_id = ? AND spec_name = ?`,
      [supplierId, captainId, goodsId, specName],
    );
    if (existing) {
      db.run(
        `UPDATE supplier_channel_goods
         SET library_title = ?, library_status = ?, channel_title = CASE WHEN channel_title = '' THEN ? ELSE channel_title END,
             updated_at = datetime('now')
         WHERE id = ?`,
        [priced.libraryTitle, libraryStatus, libraryTitle, existing.id],
      );
      continue;
    }
    db.run(
      `INSERT INTO supplier_channel_goods
        (supplier_id, captain_id, library_goods_id, supplier_goods_id, channel_title, channel_code,
         library_title, library_status, spec_name, supply_price_fen)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        supplierId,
        captainId,
        goodsId,
        priced.supplierGoodsId,
        libraryTitle,
        channelCodeOf(supplierId, captainId, goodsId, specName),
        priced.libraryTitle,
        libraryStatus,
        specName,
        priced.supplyPriceFen,
      ],
    );
  }
}

function captainDisplayName(row: Record<string, unknown>): string {
  return String(row.captain_shop_name || row.captain_nickname || '').trim() || `团长${row.captain_id}`;
}

export function formatChannelGoodsRow(row: Record<string, unknown>): Record<string, unknown> {
  const supplyPriceFen = Math.max(0, Number(row.supply_price_fen || 0));
  const leader = captainDisplayName(row);
  const channelGoods = String(row.channel_title || '');
  const libraryGoods = String(row.library_title || '');
  const libraryStatus = String(row.library_status || '');
  const spec = String(row.spec_name || '');
  const out: Record<string, unknown> = {
    id: Number(row.id),
    supplierId: Number(row.supplier_id),
    captainId: Number(row.captain_id),
    leader,
    captainName: leader,
    channelGoods,
    channelTitle: channelGoods,
    channelCode: String(row.channel_code || ''),
    libraryGoods,
    libraryGoodsId: Number(row.library_goods_id || 0),
    libraryStatus,
    spec,
    channelSpec: spec,
    supplyPriceFen,
    channelPriceFen: supplyPriceFen,
    channelSupplyPriceFen: supplyPriceFen,
    createdAt: String(row.created_at || ''),
    updatedAt: String(row.updated_at || ''),
  };
  for (const key of COST_KEYS) {
    delete out[key];
  }
  return out;
}

export function listSupplierChannelGoods(
  db: DatabaseClient,
  supplierId: number,
  query: ChannelGoodsListQuery,
): { page: number; pageSize: number; total: number; list: Record<string, unknown>[] } {
  const where: string[] = ['cg.supplier_id = ?'];
  const params: SqlValue[] = [supplierId];

  if (query.captainId && query.captainId > 0) {
    where.push('cg.captain_id = ?');
    params.push(query.captainId);
  }
  if (query.channelName) {
    where.push('cg.channel_title LIKE ?');
    params.push(`%${query.channelName}%`);
  }
  if (query.channelCode) {
    where.push('cg.channel_code LIKE ?');
    params.push(`%${query.channelCode}%`);
  }
  if (query.libraryGoods) {
    where.push('(cg.library_title LIKE ? OR CAST(cg.library_goods_id AS TEXT) = ?)');
    params.push(`%${query.libraryGoods}%`, query.libraryGoods);
  }

  const whereSql = where.join(' AND ');
  const total = Number(
    db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM supplier_channel_goods cg WHERE ${whereSql}`, params)?.c ?? 0,
  );
  const rows = db.all<Record<string, unknown>>(
    `SELECT cg.*, u.nickname AS captain_nickname, u.shop_name AS captain_shop_name
     FROM supplier_channel_goods cg
     LEFT JOIN users u ON u.id = cg.captain_id
     WHERE ${whereSql}
     ORDER BY cg.id DESC
     LIMIT ? OFFSET ?`,
    [...params, query.pageSize, query.offset],
  );
  return {
    page: query.page,
    pageSize: query.pageSize,
    total,
    list: rows.map((row) => formatChannelGoodsRow(row)),
  };
}

export function getSupplierChannelGoods(
  db: DatabaseClient,
  supplierId: number,
  id: number,
): Record<string, unknown> | null {
  const row = db.get<Record<string, unknown>>(
    `SELECT cg.*, u.nickname AS captain_nickname, u.shop_name AS captain_shop_name
     FROM supplier_channel_goods cg
     LEFT JOIN users u ON u.id = cg.captain_id
     WHERE cg.id = ? AND cg.supplier_id = ?`,
    [id, supplierId],
  );
  return row ? formatChannelGoodsRow(row) : null;
}
