import type { DatabaseClient } from '../db/database.js';
import { appendLedger, nowStr, walletBalance } from './commission.js';
import { unfreezeDue } from './wallet-freeze.js';

type Row = Record<string, unknown>;

export class SettlementPayError extends Error {
  http: number;
  code: number;
  constructor(http: number, code: number, message: string) {
    super(message);
    this.http = http;
    this.code = code;
  }
}

export class SettlementCreateError extends Error {
  http: number;
  code: number;
  constructor(http: number, code: number, message: string) {
    super(message);
    this.http = http;
    this.code = code;
  }
}

export interface SupplierOrderLine {
  orderId: number;
  captainId: number;
  amountFen: number;
}

export interface SupplierOrderAggregate {
  orderCount: number;
  amountFen: number;
  captainId: number;
  orders: SupplierOrderLine[];
}

export interface CaptainSettlementAggregate {
  captainId: number;
  orderCount: number;
  amountFen: number;
  orders: SupplierOrderLine[];
}

export interface OrderSupplyBreakdown {
  owned: boolean;
  fullyOwned: boolean;
  retailAmountFen: number;
  supplyCostFen: number;
  refundAmountFen: number;
  supplyAmountFen: number;
  ownedQuantity: number;
}

function num(v: unknown, d = 0): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
}

function itemBelongsToSupplier(
  goodsRowId: number | null,
  goodsSupplierId: number | null,
  supplierGoodsSupplierId: number | null,
  supplierId: number,
): boolean {
  if (goodsRowId && goodsSupplierId === supplierId) return true;
  if (!goodsRowId && supplierGoodsSupplierId === supplierId) return true;
  return false;
}

function resolveItemCostFen(
  item: {
    quantity: number;
    goods_row_id: number | null;
    goods_supplier_id: number | null;
    cost_price_fen: number | null;
    supplier_goods_supplier_id: number | null;
    supply_price_fen: number | null;
  },
  supplierId: number,
): { costFen: number; missing: boolean } {
  const qty = Math.max(0, num(item.quantity, 1));
  if (item.goods_row_id) {
    if (num(item.goods_supplier_id) !== supplierId) return { costFen: 0, missing: false };
    const costPrice = Math.max(0, num(item.cost_price_fen));
    if (costPrice <= 0) return { costFen: 0, missing: true };
    return { costFen: costPrice * qty, missing: false };
  }
  if (num(item.supplier_goods_supplier_id) === supplierId) {
    const supplyPrice = Math.max(0, num(item.supply_price_fen));
    if (supplyPrice <= 0) return { costFen: 0, missing: true };
    return { costFen: supplyPrice * qty, missing: false };
  }
  return { costFen: 0, missing: false };
}

function netAfterRefund(grossFen: number, paidFen: number, refundFen: number): number {
  const gross = Math.max(0, grossFen);
  const paid = Math.max(0, paidFen);
  const refund = Math.max(0, refundFen);
  if (gross <= 0) return 0;
  if (refund <= 0) return gross;
  if (paid <= 0) return Math.max(0, gross - refund);
  return Math.max(0, Math.round((gross * Math.max(0, paid - refund)) / paid));
}

export function loadOrderItemsForSupply(db: DatabaseClient, orderId: number) {
  return db.all<{
    goods_id: number;
    quantity: number;
    subtotal_fen: number;
    goods_row_id: number | null;
    goods_supplier_id: number | null;
    cost_price_fen: number | null;
    supplier_goods_supplier_id: number | null;
    supply_price_fen: number | null;
  }>(
    `SELECT oi.goods_id, oi.quantity, oi.subtotal_fen,
            g.id AS goods_row_id, g.supplier_id AS goods_supplier_id, g.cost_price_fen,
            sg.supplier_id AS supplier_goods_supplier_id, sg.supply_price_fen
     FROM order_items oi
     LEFT JOIN goods g ON g.id = oi.goods_id
     LEFT JOIN supplier_goods sg ON sg.id = oi.goods_id
     WHERE oi.order_id = ?`,
    [orderId],
  );
}

/** 按真实供货成本计算订单应付供应商金额，并按退款比例扣减。 */
export function computeOrderSupplyBreakdown(
  db: DatabaseClient,
  order: Row,
  supplierId?: number,
): OrderSupplyBreakdown {
  const items = loadOrderItemsForSupply(db, num(order.id));
  const paidFen = num(order.paid_amount_fen || order.total_amount_fen);
  const refundFen = num(order.refund_amount_fen);
  let ownedRetail = 0;
  let allRetail = 0;
  let ownedCost = 0;
  let ownedQty = 0;
  let ownedItems = 0;
  let missingCost = false;

  for (const item of items) {
    const retail = Math.max(0, num(item.subtotal_fen));
    allRetail += retail;
    const belongs =
      supplierId === undefined
        ? true
        : itemBelongsToSupplier(
            item.goods_row_id == null ? null : num(item.goods_row_id),
            item.goods_row_id == null ? null : num(item.goods_supplier_id),
            item.supplier_goods_supplier_id == null ? null : num(item.supplier_goods_supplier_id),
            supplierId,
          );
    if (!belongs) continue;
    ownedItems += 1;
    ownedRetail += retail;
    ownedQty += Math.max(0, num(item.quantity, 1));
    if (supplierId !== undefined) {
      const resolved = resolveItemCostFen(item, supplierId);
      if (resolved.missing) missingCost = true;
      ownedCost += resolved.costFen;
    } else {
      const costPrice = Math.max(0, num(item.cost_price_fen));
      ownedCost += costPrice * Math.max(0, num(item.quantity, 1));
    }
  }

  if (missingCost) {
    throw new SettlementCreateError(409, 40926, '订单商品缺少该供应商供货成本，无法生成结算单');
  }

  if (supplierId !== undefined && ownedItems === 0) {
    return {
      owned: false,
      fullyOwned: false,
      retailAmountFen: 0,
      supplyCostFen: 0,
      refundAmountFen: 0,
      supplyAmountFen: 0,
      ownedQuantity: 0,
    };
  }

  const fullyOwned = supplierId === undefined || ownedItems === items.length;
  const supplyCostFen = ownedCost;

  const retailAmountFen = fullyOwned ? paidFen : ownedRetail;
  const allocatedRefund = fullyOwned
    ? refundFen
    : allRetail > 0
      ? Math.round((refundFen * ownedRetail) / allRetail)
      : 0;
  const paidBase = fullyOwned ? paidFen : ownedRetail;

  return {
    owned: supplierId === undefined ? items.length > 0 : ownedItems > 0,
    fullyOwned,
    retailAmountFen,
    supplyCostFen: Math.max(0, supplyCostFen),
    refundAmountFen: allocatedRefund,
    supplyAmountFen: netAfterRefund(supplyCostFen, paidBase, allocatedRefund),
    ownedQuantity: ownedQty,
  };
}

function billedOrderIds(db: DatabaseClient, supplierId: number): Set<number> {
  const rows = db.all<{ order_id: number }>(
    `SELECT so.order_id
     FROM supplier_settlement_orders so
     JOIN supplier_settlements s ON s.id = so.settlement_id
     WHERE so.supplier_id = ?`,
    [supplierId],
  );
  return new Set(rows.map((r) => num(r.order_id)));
}

/** 仅汇总该供应商自己尚未入账的订单：按商品归属过滤，金额取真实供货成本并扣退款。 */
export function aggregateSupplierOrders(
  db: DatabaseClient,
  supplierId: number,
  periodStart: string,
  periodEnd: string,
  captainIdFilter = 0,
): SupplierOrderAggregate {
  const orders = db.all<Row>(
    `SELECT id, captain_id, paid_amount_fen, total_amount_fen, refund_amount_fen, cost_amount_fen
     FROM orders
     WHERE status IN (20, 30, 40)
       AND substr(created_at, 1, 10) >= ?
       AND substr(created_at, 1, 10) <= ?`,
    [periodStart, periodEnd],
  );
  const billed = billedOrderIds(db, supplierId);

  let orderCount = 0;
  let amountFen = 0;
  const captainIds = new Set<number>();
  const lines: SupplierOrderLine[] = [];

  for (const order of orders) {
    const orderId = num(order.id);
    if (billed.has(orderId)) continue;
    const captainId = num(order.captain_id);
    if (captainIdFilter > 0 && captainId !== captainIdFilter) continue;
    const breakdown = computeOrderSupplyBreakdown(db, order, supplierId);
    if (!breakdown.owned) continue;
    if (captainId <= 0) {
      throw new SettlementCreateError(409, 40928, '结算单缺少付款团长，无法建单');
    }
    orderCount += 1;
    amountFen += breakdown.supplyAmountFen;
    captainIds.add(captainId);
    lines.push({ orderId, captainId, amountFen: breakdown.supplyAmountFen });
  }

  const captainId = captainIdFilter > 0 ? captainIdFilter : captainIds.size === 1 ? [...captainIds][0] : 0;
  return {
    orderCount,
    amountFen: Math.max(0, amountFen),
    captainId,
    orders: lines,
  };
}

export function groupUnbilledOrdersByCaptain(
  db: DatabaseClient,
  supplierId: number,
  periodStart: string,
  periodEnd: string,
  captainIdFilter = 0,
): CaptainSettlementAggregate[] {
  const agg = aggregateSupplierOrders(db, supplierId, periodStart, periodEnd, captainIdFilter);
  const groups = new Map<number, CaptainSettlementAggregate>();
  for (const line of agg.orders) {
    const cur = groups.get(line.captainId) || {
      captainId: line.captainId,
      orderCount: 0,
      amountFen: 0,
      orders: [],
    };
    cur.orderCount += 1;
    cur.amountFen += line.amountFen;
    cur.orders.push(line);
    groups.set(line.captainId, cur);
  }
  return [...groups.values()].filter((g) => g.orderCount > 0 && g.amountFen > 0 && g.captainId > 0);
}

export function createSupplierSettlements(
  db: DatabaseClient,
  opts: {
    supplierId: number;
    periodStart: string;
    periodEnd: string;
    captainId?: number;
    settlementSn: () => string;
  },
): Row[] {
  const groups = groupUnbilledOrdersByCaptain(
    db,
    opts.supplierId,
    opts.periodStart,
    opts.periodEnd,
    Math.max(0, num(opts.captainId)),
  );
  if (!groups.length) {
    throw new SettlementCreateError(409, 40930, '该周期没有可结算订单，不能创建空结算单');
  }
  const created: Row[] = [];
  for (const group of groups) {
    const sn = opts.settlementSn();
    const res = db.run(
      `INSERT INTO supplier_settlements
        (settlement_sn, supplier_id, captain_id, period_start, period_end, order_count, purchase_order_count, amount_fen, status, settle_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 'pending')`,
      [
        sn,
        opts.supplierId,
        group.captainId,
        opts.periodStart,
        opts.periodEnd,
        group.orderCount,
        group.orderCount,
        group.amountFen,
      ],
    );
    for (const line of group.orders) {
      db.run(
        `INSERT INTO supplier_settlement_orders (settlement_id, order_id, supplier_id, captain_id, amount_fen)
         VALUES (?, ?, ?, ?, ?)`,
        [res.lastInsertRowid, line.orderId, opts.supplierId, group.captainId, line.amountFen],
      );
    }
    created.push(db.get<Row>('SELECT * FROM supplier_settlements WHERE id = ?', [res.lastInsertRowid])!);
  }
  return created;
}

function coveredOrderIds(db: DatabaseClient, settlement: Row): number[] {
  const linked = db.all<{ order_id: number }>(
    'SELECT order_id FROM supplier_settlement_orders WHERE settlement_id = ?',
    [num(settlement.id)],
  );
  if (linked.length) return linked.map((r) => num(r.order_id));
  const supplierId = num(settlement.supplier_id);
  const captainId = num(settlement.captain_id);
  const orders = db.all<Row>(
    `SELECT id, captain_id, paid_amount_fen, total_amount_fen, refund_amount_fen, cost_amount_fen
     FROM orders
     WHERE status IN (20, 30, 40)
       AND substr(created_at, 1, 10) >= ?
       AND substr(created_at, 1, 10) <= ?`,
    [String(settlement.period_start || ''), String(settlement.period_end || '')],
  );
  const ids: number[] = [];
  for (const order of orders) {
    if (captainId > 0 && num(order.captain_id) !== captainId) continue;
    try {
      const breakdown = computeOrderSupplyBreakdown(db, order, supplierId);
      if (breakdown.owned) ids.push(num(order.id));
    } catch {
      // 历史账单覆盖范围按可识别订单计算，成本缺失的订单不纳入冲突判断
    }
  }
  return ids;
}

function findSettledOrderConflict(db: DatabaseClient, settlement: Row): Row | undefined {
  const orderIds = coveredOrderIds(db, settlement);
  if (!orderIds.length) return undefined;
  const others = db.all<Row>(
    `SELECT * FROM supplier_settlements
     WHERE supplier_id = ? AND id != ? AND (settle_status = 'settled' OR status = 2)`,
    [num(settlement.supplier_id), num(settlement.id)],
  );
  const wanted = new Set(orderIds);
  for (const other of others) {
    if (coveredOrderIds(db, other).some((id) => wanted.has(id))) return other;
  }
  return undefined;
}

export function supplierSettlementReceivables(db: DatabaseClient, supplierId: number) {
  const agg = db.get<{
    total_amount_fen: number;
    pending_amount_fen: number;
    settled_amount_fen: number;
    frozen_amount_fen: number;
    pending_count: number;
    settled_count: number;
  }>(
    `SELECT
       COALESCE(SUM(amount_fen), 0) AS total_amount_fen,
       COALESCE(SUM(CASE WHEN settle_status = 'pending' OR (settle_status = '' AND status = 1) THEN amount_fen ELSE 0 END), 0) AS pending_amount_fen,
       COALESCE(SUM(CASE WHEN settle_status = 'settled' OR status = 2 THEN amount_fen ELSE 0 END), 0) AS settled_amount_fen,
       COALESCE(SUM(CASE WHEN settle_status = 'frozen' THEN amount_fen ELSE 0 END), 0) AS frozen_amount_fen,
       COALESCE(SUM(CASE WHEN settle_status = 'pending' OR (settle_status = '' AND status = 1) THEN 1 ELSE 0 END), 0) AS pending_count,
       COALESCE(SUM(CASE WHEN settle_status = 'settled' OR status = 2 THEN 1 ELSE 0 END), 0) AS settled_count
     FROM supplier_settlements
     WHERE supplier_id = ?`,
    [supplierId],
  );
  const pendingAmountFen = num(agg?.pending_amount_fen);
  const settledAmountFen = num(agg?.settled_amount_fen);
  const frozenAmountFen = num(agg?.frozen_amount_fen);
  return {
    supplierId,
    totalAmountFen: num(agg?.total_amount_fen),
    pendingAmountFen,
    settledAmountFen,
    frozenAmountFen,
    receivableAmountFen: pendingAmountFen + frozenAmountFen,
    pendingCount: num(agg?.pending_count),
    settledCount: num(agg?.settled_count),
    walletBalanceFen: walletBalance(db, supplierId),
  };
}

function isSettled(row: Row): boolean {
  return String(row.settle_status || '') === 'settled' || num(row.status) === 2;
}

function alreadyLedgered(db: DatabaseClient, settlementSn: string): boolean {
  return Boolean(
    db.get('SELECT id FROM wallet_ledgers WHERE biz_id = ? AND biz_type IN (?, ?) LIMIT 1', [
      settlementSn,
      'supplier_settlement_pay',
      'supplier_settlement_income',
    ]),
  );
}

export function paySupplierSettlement(
  db: DatabaseClient,
  opts: {
    settlementId: number;
    captainId?: number;
    requireCaptainMatch: boolean;
    actorUserId: number;
    payChannel: string;
    feeFen?: number;
    subsidyFen?: number;
  },
): Row {
  return db.transaction(() => {
    const settlement = db.get<Row>('SELECT * FROM supplier_settlements WHERE id = ?', [opts.settlementId]);
    if (!settlement) throw new SettlementPayError(404, 40404, '结算单不存在');

    const ownerCaptainId = num(settlement.captain_id);
    if (opts.requireCaptainMatch) {
      if (!opts.captainId || ownerCaptainId !== opts.captainId) {
        throw new SettlementPayError(403, 40303, '无权支付其他团长的结算单');
      }
    }

    if (String(settlement.settle_status || '') === 'frozen') {
      throw new SettlementPayError(409, 40902, '结算单异常冻结，暂不可支付');
    }
    if (isSettled(settlement) || alreadyLedgered(db, String(settlement.settlement_sn || ''))) {
      throw new SettlementPayError(409, 40903, '结算单已支付');
    }
    if (findSettledOrderConflict(db, settlement)) {
      throw new SettlementPayError(409, 40931, '该结算单覆盖的订单已由其他结算单支付');
    }

    const amountFen = Math.max(0, num(settlement.amount_fen));
    const supplierId = num(settlement.supplier_id);
    const payerId = opts.requireCaptainMatch ? num(opts.captainId) : ownerCaptainId;
    const settlementSn = String(settlement.settlement_sn || opts.settlementId);

    if (amountFen > 0) {
      if (!payerId) {
        throw new SettlementPayError(409, 40904, '结算单缺少付款团长，无法入账');
      }
      if (!supplierId) {
        throw new SettlementPayError(409, 40905, '结算单缺少供应商，无法入账');
      }
      unfreezeDue(db, { userId: payerId });
      const payerBalance = walletBalance(db, payerId);
      if (payerBalance < amountFen) {
        throw new SettlementPayError(409, 40901, '余额不足，无法支付结算单');
      }
      const payerAfter = appendLedger(
        db,
        payerId,
        'supplier_settlement_pay',
        settlementSn,
        -amountFen,
        '支付供应商结算单 ' + settlementSn,
      );
      if (payerAfter < 0 || walletBalance(db, payerId) < 0) {
        throw new SettlementPayError(409, 40901, '余额不足，无法支付结算单');
      }
      appendLedger(
        db,
        supplierId,
        'supplier_settlement_income',
        settlementSn,
        amountFen,
        '供应商结算入账 ' + settlementSn,
      );
    }

    const channel = opts.payChannel === 'balance' ? 'balance' : opts.payChannel === 'admin' ? 'admin' : 'wechat';
    const updated = db.run(
      `UPDATE supplier_settlements
       SET settle_status = 'settled', status = 2, pay_channel = ?, fee_fen = ?, platform_subsidy_fen = ?,
           paid_by_user_id = ?, paid_at = ?, updated_at = datetime('now')
       WHERE id = ? AND settle_status NOT IN ('settled', 'frozen') AND status != 2`,
      [
        channel,
        Math.max(0, num(opts.feeFen)),
        Math.max(0, num(opts.subsidyFen)),
        opts.actorUserId,
        nowStr(),
        opts.settlementId,
      ],
    );
    if (updated.changes !== 1) {
      throw new SettlementPayError(409, 40903, '结算单状态已变化，无法完成结算');
    }
    return db.get<Row>('SELECT * FROM supplier_settlements WHERE id = ?', [opts.settlementId])!;
  });
}
