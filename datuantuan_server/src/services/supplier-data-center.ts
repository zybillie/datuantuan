import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { parsePageParams } from '../utils/response.js';

export type SalesGroupBy = 'leader' | 'activity' | 'goods' | 'time';

export interface SupplierDataFilters {
  page?: unknown;
  pageSize?: unknown;
  page_no?: unknown;
  page_size?: unknown;
  captainId?: unknown;
  leaderId?: unknown;
  activityId?: unknown;
  goodsId?: unknown;
  startDate?: unknown;
  endDate?: unknown;
  groupBy?: unknown;
  orderSn?: unknown;
  settleSn?: unknown;
}

interface SupplierItemRow {
  order_id: number;
  order_sn: string;
  captain_id: number;
  activity_id: number | null;
  status: number;
  paid_amount_fen: number;
  refund_amount_fen: number;
  created_at: string;
  paid_at: string;
  shipped_at: string;
  express_no: string;
  goods_id: number;
  goods_title: string;
  quantity: number;
  subtotal_fen: number;
  cost_price_fen: number;
  captain_nickname: string;
  captain_shop_name: string;
  activity_title: string;
}

interface AftersaleRow {
  after_sale_id: number;
  after_sale_sn: string;
  order_id: number;
  amount_fen: number;
  status: number;
  created_at: string;
  updated_at: string;
  order_sn: string;
  captain_id: number;
  refund_amount_fen: number;
  captain_nickname: string;
  captain_shop_name: string;
}

const PAID_STATUSES = new Set([20, 30, 40, 60]);
const CANCELLED_STATUS = 50;
const UNPAID_STATUS = 10;

function asInt(value: unknown, fallback = 0): number {
  const n = Number(value);
  return Number.isFinite(n) ? Math.floor(n) : fallback;
}

function asText(value: unknown): string {
  return String(value ?? '').trim();
}

function leaderName(row: { captain_shop_name?: string; captain_nickname?: string; captain_id?: number }): string {
  return asText(row.captain_shop_name) || asText(row.captain_nickname) || `团长${Number(row.captain_id || 0)}`;
}

function isPaid(row: SupplierItemRow): boolean {
  if (row.status === CANCELLED_STATUS) return false;
  return PAID_STATUSES.has(row.status) || Number(row.paid_amount_fen) > 0 || asText(row.paid_at) !== '';
}

function isUnpaid(row: SupplierItemRow): boolean {
  if (row.status === CANCELLED_STATUS || row.status === 60) return false;
  if (row.status === UNPAID_STATUS) return true;
  return !isPaid(row);
}

function isShipped(row: SupplierItemRow): boolean {
  return row.status === 30 || row.status === 40 || asText(row.shipped_at) !== '' || asText(row.express_no) !== '';
}

function isUnpriced(row: SupplierItemRow): boolean {
  return Number(row.cost_price_fen || 0) <= 0;
}

function dateOf(value: string): string {
  return asText(value).slice(0, 10);
}

function inDateRange(value: string, startDate: string, endDate: string): boolean {
  const day = dateOf(value);
  if (startDate && day < startDate) return false;
  if (endDate && day > endDate) return false;
  return true;
}

function paginate<T>(rows: T[], query: SupplierDataFilters) {
  const { page, pageSize, offset } = parsePageParams(query as Record<string, unknown>);
  return {
    page,
    pageSize,
    total: rows.length,
    list: rows.slice(offset, offset + pageSize),
  };
}

function parseGroupBy(value: unknown): SalesGroupBy {
  const raw = asText(value).toLowerCase();
  if (raw === 'activity' || raw === 'goods' || raw === 'time' || raw === 'leader') return raw;
  return 'leader';
}

function captainFilter(query: SupplierDataFilters): number {
  return asInt(query.captainId ?? query.leaderId, 0);
}

export function loadSupplierItemRows(
  db: DatabaseClient,
  supplierId: number,
  query: SupplierDataFilters = {},
): SupplierItemRow[] {
  const where: string[] = ['g.supplier_id = ?'];
  const params: SqlValue[] = [supplierId];
  const captainId = captainFilter(query);
  const activityId = asInt(query.activityId, 0);
  const goodsId = asInt(query.goodsId, 0);
  if (captainId > 0) {
    where.push('o.captain_id = ?');
    params.push(captainId);
  }
  if (activityId > 0) {
    where.push('o.activity_id = ?');
    params.push(activityId);
  }
  if (goodsId > 0) {
    where.push('oi.goods_id = ?');
    params.push(goodsId);
  }

  const rows = db.all<SupplierItemRow>(
    `SELECT
       o.id AS order_id,
       o.order_sn,
       o.captain_id,
       o.activity_id,
       o.status,
       o.paid_amount_fen,
       o.refund_amount_fen,
       o.created_at,
       o.paid_at,
       o.shipped_at,
       o.express_no,
       oi.goods_id,
       oi.goods_title,
       oi.quantity,
       oi.subtotal_fen,
       COALESCE(g.cost_price_fen, 0) AS cost_price_fen,
       COALESCE(u.nickname, '') AS captain_nickname,
       COALESCE(u.shop_name, '') AS captain_shop_name,
       COALESCE(a.title, '') AS activity_title
     FROM order_items oi
     JOIN orders o ON o.id = oi.order_id
     JOIN goods g ON g.id = oi.goods_id
     LEFT JOIN users u ON u.id = o.captain_id
     LEFT JOIN activities a ON a.id = o.activity_id
     WHERE ${where.join(' AND ')}
     ORDER BY o.id DESC, oi.id ASC`,
    params,
  );

  const startDate = asText(query.startDate);
  const endDate = asText(query.endDate);
  if (!startDate && !endDate) return rows;
  return rows.filter((row) => inDateRange(row.created_at, startDate, endDate));
}

function orderItemSubtotalMap(db: DatabaseClient, orderIds: number[]): Map<number, number> {
  const map = new Map<number, number>();
  if (orderIds.length === 0) return map;
  const placeholders = orderIds.map(() => '?').join(',');
  const rows = db.all<{ order_id: number; subtotal_fen: number }>(
    `SELECT order_id, COALESCE(SUM(subtotal_fen), 0) AS subtotal_fen
     FROM order_items
     WHERE order_id IN (${placeholders})
     GROUP BY order_id`,
    orderIds,
  );
  for (const row of rows) {
    map.set(Number(row.order_id), Number(row.subtotal_fen || 0));
  }
  return map;
}

function allocateRefundFen(orderRefundFen: number, supplierSubtotalFen: number, orderSubtotalFen: number): number {
  if (orderRefundFen <= 0 || supplierSubtotalFen <= 0) return 0;
  if (orderSubtotalFen <= 0) return Math.min(orderRefundFen, supplierSubtotalFen);
  return Math.min(supplierSubtotalFen, Math.round((orderRefundFen * supplierSubtotalFen) / orderSubtotalFen));
}

function lookupSettleSn(db: DatabaseClient, supplierId: number, captainId: number, day: string): string {
  const row = db.get<{ settlement_sn: string }>(
    `SELECT settlement_sn
     FROM supplier_settlements
     WHERE supplier_id = ?
       AND (captain_id = ? OR captain_id = 0)
       AND (period_start = '' OR period_start <= ?)
       AND (period_end = '' OR period_end >= ?)
     ORDER BY id DESC
     LIMIT 1`,
    [supplierId, captainId, day, day],
  );
  return asText(row?.settlement_sn);
}

function settlementCounts(
  db: DatabaseClient,
  supplierId: number,
  captainId: number,
): { created: number; paid: number } {
  const row = db.get<{ created_count: number; paid_count: number }>(
    `SELECT
       COUNT(*) AS created_count,
       COALESCE(SUM(CASE WHEN status = 2 OR settle_status IN ('settled', 'paid') THEN 1 ELSE 0 END), 0) AS paid_count
     FROM supplier_settlements
     WHERE supplier_id = ?
       AND (? = 0 OR captain_id = ? OR captain_id = 0)`,
    [supplierId, captainId, captainId],
  );
  return {
    created: Number(row?.created_count ?? 0),
    paid: Number(row?.paid_count ?? 0),
  };
}

export function querySupplierSales(db: DatabaseClient, supplierId: number, query: SupplierDataFilters = {}) {
  const groupBy = parseGroupBy(query.groupBy);
  const items = loadSupplierItemRows(db, supplierId, query);
  const orderIds = [...new Set(items.map((row) => Number(row.order_id)))];
  const orderSubtotals = orderItemSubtotalMap(db, orderIds);

  type Acc = {
    key: string;
    captainId: number;
    leader: string;
    activityId: number;
    activityTitle: string;
    goodsId: number;
    goodsName: string;
    date: string;
    orderIds: Set<number>;
    paidOrderIds: Set<number>;
    refundOrderIds: Set<number>;
    salesCount: number;
    salesAmountFen: number;
    refundAmountFen: number;
  };

  const groups = new Map<string, Acc>();
  const groupOrderSubtotal = new Map<string, number>();

  const groupKeyOf = (item: SupplierItemRow): string => {
    const captainId = Number(item.captain_id || 0);
    const activityId = Number(item.activity_id || 0);
    const goodsId = Number(item.goods_id || 0);
    const date = dateOf(item.created_at);
    if (groupBy === 'activity') return `activity:${activityId}:leader:${captainId}`;
    if (groupBy === 'goods') return `goods:${goodsId}:leader:${captainId}`;
    if (groupBy === 'time') return `time:${date}:leader:${captainId}`;
    return `leader:${captainId}`;
  };

  for (const item of items) {
    if (item.status === CANCELLED_STATUS) continue;
    const key = `${groupKeyOf(item)}:order:${item.order_id}`;
    groupOrderSubtotal.set(key, (groupOrderSubtotal.get(key) || 0) + Number(item.subtotal_fen || 0));
  }

  const refundAllocated = new Set<string>();

  for (const item of items) {
    if (item.status === CANCELLED_STATUS) continue;
    const captainId = Number(item.captain_id || 0);
    const activityId = Number(item.activity_id || 0);
    const goodsId = Number(item.goods_id || 0);
    const date = dateOf(item.created_at);
    const key = groupKeyOf(item);

    let acc = groups.get(key);
    if (!acc) {
      acc = {
        key,
        captainId,
        leader: leaderName(item),
        activityId,
        activityTitle: asText(item.activity_title),
        goodsId,
        goodsName: asText(item.goods_title),
        date,
        orderIds: new Set<number>(),
        paidOrderIds: new Set<number>(),
        refundOrderIds: new Set<number>(),
        salesCount: 0,
        salesAmountFen: 0,
        refundAmountFen: 0,
      };
      groups.set(key, acc);
    }

    const orderId = Number(item.order_id);
    acc.orderIds.add(orderId);
    if (isPaid(item)) {
      acc.paidOrderIds.add(orderId);
      acc.salesCount += Number(item.quantity || 0);
      acc.salesAmountFen += Number(item.subtotal_fen || 0);
    }

    const refundKey = `${key}:order:${orderId}`;
    if (!refundAllocated.has(refundKey) && Number(item.refund_amount_fen || 0) > 0) {
      const allocated = allocateRefundFen(
        Number(item.refund_amount_fen || 0),
        groupOrderSubtotal.get(refundKey) || 0,
        orderSubtotals.get(orderId) || 0,
      );
      if (allocated > 0) {
        acc.refundAmountFen += allocated;
        acc.refundOrderIds.add(orderId);
      }
      refundAllocated.add(refundKey);
    }
  }

  const list = [...groups.values()]
    .map((acc, idx) => {
      const settle = settlementCounts(db, supplierId, acc.captainId);
      return {
        index: idx + 1,
        groupBy,
        captainId: acc.captainId,
        leader: acc.leader,
        activityId: acc.activityId,
        activityTitle: acc.activityTitle,
        goodsId: acc.goodsId,
        goodsName: acc.goodsName,
        date: acc.date,
        salesCount: acc.salesCount,
        salesAmountFen: acc.salesAmountFen,
        refundAmountFen: acc.refundAmountFen,
        pushedCount: acc.orderIds.size,
        paidCount: acc.paidOrderIds.size,
        paidAmountFen: acc.salesAmountFen,
        refundCount: acc.refundOrderIds.size,
        settleCreated: settle.created,
        settlePaid: settle.paid,
      };
    })
    .sort((a, b) => b.salesAmountFen - a.salesAmountFen || a.leader.localeCompare(b.leader, 'zh-CN'));

  const paged = paginate(list, query);
  const summary = list.reduce(
    (acc, row) => {
      acc.salesCount += row.salesCount;
      acc.salesAmountFen += row.salesAmountFen;
      acc.refundAmountFen += row.refundAmountFen;
      return acc;
    },
    { salesCount: 0, salesAmountFen: 0, refundAmountFen: 0 },
  );

  return {
    ...paged,
    list: paged.list.map((row, idx) => ({ ...row, index: (paged.page - 1) * paged.pageSize + idx + 1 })),
    groupBy,
    summary,
  };
}

export function querySupplierGoods(db: DatabaseClient, supplierId: number, query: SupplierDataFilters = {}) {
  const items = loadSupplierItemRows(db, supplierId, query);
  const orderIds = [...new Set(items.map((row) => Number(row.order_id)))];
  const orderSubtotals = orderItemSubtotalMap(db, orderIds);

  type Acc = {
    goodsId: number;
    goodsName: string;
    captainId: number;
    leader: string;
    salesCount: number;
    salesAmountFen: number;
    refundAmountFen: number;
  };
  const groups = new Map<string, Acc>();
  const goodsSubtotalByOrder = new Map<string, number>();

  for (const item of items) {
    const key = `${item.order_id}:${item.goods_id}`;
    goodsSubtotalByOrder.set(key, (goodsSubtotalByOrder.get(key) || 0) + Number(item.subtotal_fen || 0));
  }

  const refundSeen = new Set<string>();
  for (const item of items) {
    if (item.status === CANCELLED_STATUS) continue;
    const key = `${item.goods_id}:${item.captain_id}`;
    let acc = groups.get(key);
    if (!acc) {
      acc = {
        goodsId: Number(item.goods_id),
        goodsName: asText(item.goods_title),
        captainId: Number(item.captain_id || 0),
        leader: leaderName(item),
        salesCount: 0,
        salesAmountFen: 0,
        refundAmountFen: 0,
      };
      groups.set(key, acc);
    }
    if (isPaid(item)) {
      acc.salesCount += Number(item.quantity || 0);
      acc.salesAmountFen += Number(item.subtotal_fen || 0);
    }
    const refundKey = `${item.order_id}:${item.goods_id}`;
    if (!refundSeen.has(refundKey) && Number(item.refund_amount_fen || 0) > 0) {
      acc.refundAmountFen += allocateRefundFen(
        Number(item.refund_amount_fen || 0),
        goodsSubtotalByOrder.get(refundKey) || 0,
        orderSubtotals.get(Number(item.order_id)) || 0,
      );
      refundSeen.add(refundKey);
    }
  }

  const list = [...groups.values()]
    .filter((row) => row.salesCount > 0 || row.refundAmountFen > 0)
    .sort((a, b) => b.salesAmountFen - a.salesAmountFen || a.goodsName.localeCompare(b.goodsName, 'zh-CN'));
  const paged = paginate(list, query);
  const summary = list.reduce(
    (acc, row) => {
      acc.salesCount += row.salesCount;
      acc.salesAmountFen += row.salesAmountFen;
      acc.refundAmountFen += row.refundAmountFen;
      return acc;
    },
    { salesCount: 0, salesAmountFen: 0, refundAmountFen: 0 },
  );
  return {
    ...paged,
    list: paged.list.map((row, idx) => ({ ...row, index: (paged.page - 1) * paged.pageSize + idx + 1 })),
    summary,
  };
}

export function querySupplierUnpaid(db: DatabaseClient, supplierId: number, query: SupplierDataFilters = {}) {
  const items = loadSupplierItemRows(db, supplierId, query).filter((row) => isUnpaid(row));

  type Acc = {
    captainId: number;
    leader: string;
    unpaidOrderIds: Set<number>;
    unpaidAmountFen: number;
    unpaidShippedOrderIds: Set<number>;
    unpaidShippedAmountFen: number;
    unpricedOrderIds: Set<number>;
  };
  const groups = new Map<number, Acc>();

  for (const item of items) {
    const captainId = Number(item.captain_id || 0);
    let acc = groups.get(captainId);
    if (!acc) {
      acc = {
        captainId,
        leader: leaderName(item),
        unpaidOrderIds: new Set<number>(),
        unpaidAmountFen: 0,
        unpaidShippedOrderIds: new Set<number>(),
        unpaidShippedAmountFen: 0,
        unpricedOrderIds: new Set<number>(),
      };
      groups.set(captainId, acc);
    }
    const orderId = Number(item.order_id);
    acc.unpaidOrderIds.add(orderId);
    acc.unpaidAmountFen += Number(item.subtotal_fen || 0);
    if (isShipped(item)) {
      acc.unpaidShippedOrderIds.add(orderId);
      acc.unpaidShippedAmountFen += Number(item.subtotal_fen || 0);
    }
    if (isUnpriced(item)) {
      acc.unpricedOrderIds.add(orderId);
    }
  }

  const list = [...groups.values()]
    .map((acc) => ({
      captainId: acc.captainId,
      leader: acc.leader,
      unpaidCount: acc.unpaidOrderIds.size,
      unpaidAmountFen: acc.unpaidAmountFen,
      unpaidShippedCount: acc.unpaidShippedOrderIds.size,
      unpaidShippedAmountFen: acc.unpaidShippedAmountFen,
      unpricedCount: acc.unpricedOrderIds.size,
    }))
    .sort((a, b) => b.unpaidCount - a.unpaidCount || a.leader.localeCompare(b.leader, 'zh-CN'));

  const paged = paginate(list, query);
  const summary = list.reduce(
    (acc, row) => {
      acc.unpaidCount += row.unpaidCount;
      acc.unpaidAmountFen += row.unpaidAmountFen;
      acc.unpaidShippedCount += row.unpaidShippedCount;
      acc.unpaidShippedAmountFen += row.unpaidShippedAmountFen;
      acc.unpricedCount += row.unpricedCount;
      return acc;
    },
    {
      unpaidCount: 0,
      unpaidAmountFen: 0,
      unpaidShippedCount: 0,
      unpaidShippedAmountFen: 0,
      unpricedCount: 0,
    },
  );
  return {
    ...paged,
    list: paged.list.map((row, idx) => ({ ...row, index: (paged.page - 1) * paged.pageSize + idx + 1 })),
    summary,
  };
}

function loadSupplierAftersales(db: DatabaseClient, supplierId: number, query: SupplierDataFilters): AftersaleRow[] {
  const captainId = captainFilter(query);
  const params: SqlValue[] = [supplierId];
  const where = [
    `EXISTS (
       SELECT 1 FROM order_items oi
       JOIN goods g ON g.id = oi.goods_id
       WHERE oi.order_id = o.id AND g.supplier_id = ?
     )`,
    'a.status IN (2, 4)',
  ];
  if (captainId > 0) {
    where.push('o.captain_id = ?');
    params.push(captainId);
  }
  const orderSn = asText(query.orderSn);
  if (orderSn) {
    where.push('(o.order_sn LIKE ? OR a.after_sale_sn LIKE ?)');
    params.push(`%${orderSn}%`, `%${orderSn}%`);
  }

  const rows = db.all<AftersaleRow>(
    `SELECT
       a.id AS after_sale_id,
       a.after_sale_sn,
       a.order_id,
       a.amount_fen,
       a.status,
       a.created_at,
       a.updated_at,
       o.order_sn,
       o.captain_id,
       o.refund_amount_fen,
       COALESCE(u.nickname, '') AS captain_nickname,
       COALESCE(u.shop_name, '') AS captain_shop_name
     FROM after_sales a
     JOIN orders o ON o.id = a.order_id
     LEFT JOIN users u ON u.id = o.captain_id
     WHERE ${where.join(' AND ')}
     ORDER BY a.id DESC`,
    params,
  );

  const coveredOrders = new Set(rows.map((row) => Number(row.order_id)));
  const refundOrders = db.all<AftersaleRow>(
    `SELECT
       0 AS after_sale_id,
       '' AS after_sale_sn,
       o.id AS order_id,
       o.refund_amount_fen AS amount_fen,
       4 AS status,
       o.created_at,
       o.updated_at,
       o.order_sn,
       o.captain_id,
       o.refund_amount_fen,
       COALESCE(u.nickname, '') AS captain_nickname,
       COALESCE(u.shop_name, '') AS captain_shop_name
     FROM orders o
     LEFT JOIN users u ON u.id = o.captain_id
     WHERE o.refund_amount_fen > 0
       AND EXISTS (
         SELECT 1 FROM order_items oi
         JOIN goods g ON g.id = oi.goods_id
         WHERE oi.order_id = o.id AND g.supplier_id = ?
       )
       ${captainId > 0 ? 'AND o.captain_id = ?' : ''}
       ${orderSn ? 'AND o.order_sn LIKE ?' : ''}
     ORDER BY o.id DESC`,
    captainId > 0 ? (orderSn ? [supplierId, captainId, `%${orderSn}%`] : [supplierId, captainId]) : orderSn ? [supplierId, `%${orderSn}%`] : [supplierId],
  );

  const merged = [...rows];
  for (const row of refundOrders) {
    if (!coveredOrders.has(Number(row.order_id))) merged.push(row);
  }

  const startDate = asText(query.startDate);
  const endDate = asText(query.endDate);
  const settleSn = asText(query.settleSn);
  return merged.filter((row) => {
    const refundTime = asText(row.updated_at) || asText(row.created_at);
    if (!inDateRange(refundTime, startDate, endDate) && (startDate || endDate)) return false;
    if (settleSn) {
      const found = lookupSettleSn(db, supplierId, Number(row.captain_id || 0), dateOf(refundTime));
      if (!found.includes(settleSn)) return false;
    }
    return true;
  });
}

export function querySupplierAftersales(db: DatabaseClient, supplierId: number, query: SupplierDataFilters = {}) {
  const rows = loadSupplierAftersales(db, supplierId, query);
  const orderIds = [...new Set(rows.map((row) => Number(row.order_id)))];
  const orderSubtotals = orderItemSubtotalMap(db, orderIds);
  const supplierItems = loadSupplierItemRows(db, supplierId, { captainId: query.captainId, leaderId: query.leaderId });
  const supplierSubtotalByOrder = new Map<number, number>();
  for (const item of supplierItems) {
    const orderId = Number(item.order_id);
    supplierSubtotalByOrder.set(orderId, (supplierSubtotalByOrder.get(orderId) || 0) + Number(item.subtotal_fen || 0));
  }

  const list = rows.map((row) => {
    const refundTime = asText(row.updated_at) || asText(row.created_at);
    const refundAmountFen = allocateRefundFen(
      Number(row.amount_fen || row.refund_amount_fen || 0),
      supplierSubtotalByOrder.get(Number(row.order_id)) || 0,
      orderSubtotals.get(Number(row.order_id)) || 0,
    );
    return {
      afterSaleId: Number(row.after_sale_id || 0),
      afterSaleSn: asText(row.after_sale_sn),
      refundTime,
      orderId: Number(row.order_id),
      orderSn: asText(row.order_sn),
      purchaseOrderSn: asText(row.order_sn) ? `PO-${asText(row.order_sn)}` : '',
      refundAmountFen,
      settleSn: lookupSettleSn(db, supplierId, Number(row.captain_id || 0), dateOf(refundTime)),
      captainId: Number(row.captain_id || 0),
      leader: leaderName(row),
    };
  });

  const paged = paginate(list, query);
  const totalRefundAmountFen = list.reduce((sum, row) => sum + row.refundAmountFen, 0);
  return {
    ...paged,
    list: paged.list.map((row, idx) => ({ ...row, index: (paged.page - 1) * paged.pageSize + idx + 1 })),
    totalRefundAmountFen,
    total_refund_amount: totalRefundAmountFen,
    summary: {
      refundCount: list.length,
      totalRefundAmountFen,
    },
  };
}

export function querySupplierStats(db: DatabaseClient, supplierId: number, query: SupplierDataFilters = {}) {
  const sales = querySupplierSales(db, supplierId, { ...query, page: 1, pageSize: 100 });
  const goods = querySupplierGoods(db, supplierId, { ...query, page: 1, pageSize: 100 });
  const unpaid = querySupplierUnpaid(db, supplierId, { ...query, page: 1, pageSize: 100 });
  const aftersales = querySupplierAftersales(db, supplierId, { ...query, page: 1, pageSize: 100 });
  return {
    salesCount: sales.summary.salesCount,
    salesAmountFen: sales.summary.salesAmountFen,
    refundAmountFen: sales.summary.refundAmountFen,
    goodsCount: goods.total,
    unpaidCount: unpaid.summary.unpaidCount,
    unpaidAmountFen: unpaid.summary.unpaidAmountFen,
    unpaidShippedCount: unpaid.summary.unpaidShippedCount,
    unpaidShippedAmountFen: unpaid.summary.unpaidShippedAmountFen,
    unpricedCount: unpaid.summary.unpricedCount,
    aftersaleCount: aftersales.total,
    totalRefundAmountFen: aftersales.totalRefundAmountFen,
  };
}

export function querySupplierDataCenter(db: DatabaseClient, supplierId: number, query: SupplierDataFilters & { tab?: unknown } = {}) {
  const tabRaw = asText(query.tab).toLowerCase();
  const tab = tabRaw === 'unpay' ? 'unpaid' : tabRaw;
  if (tab === 'sales') return { tab: 'sales', ...querySupplierSales(db, supplierId, query) };
  if (tab === 'goods') return { tab: 'goods', ...querySupplierGoods(db, supplierId, query) };
  if (tab === 'unpaid') return { tab: 'unpaid', ...querySupplierUnpaid(db, supplierId, query) };
  if (tab === 'aftersale' || tab === 'aftersales') {
    return { tab: 'aftersale', ...querySupplierAftersales(db, supplierId, query) };
  }
  return {
    tab: 'overview',
    stats: querySupplierStats(db, supplierId, query),
    sales: querySupplierSales(db, supplierId, query),
    goods: querySupplierGoods(db, supplierId, query),
    unpaid: querySupplierUnpaid(db, supplierId, query),
    aftersales: querySupplierAftersales(db, supplierId, query),
  };
}
