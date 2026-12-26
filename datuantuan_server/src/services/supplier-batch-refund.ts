import crypto from 'node:crypto';
import type { DatabaseClient } from '../db/database.js';
import { executeRefund } from '../routes/resell-aftersale.js';
import { isPositiveAmountFen } from '../utils/money-limits.js';
import { parsePageParams } from '../utils/response.js';

type Row = Record<string, unknown>;
type Q = Record<string, unknown>;

export class SupplierBatchRefundError extends Error {
  http: number;
  code: number;
  constructor(http: number, code: number, message: string) {
    super(message);
    this.http = http;
    this.code = code;
  }
}

function num(v: unknown, d = 0): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
}

function str(v: unknown): string {
  return v === undefined || v === null ? '' : String(v).trim();
}

function isRefundExecuteAvailable(): boolean {
  return typeof executeRefund === 'function';
}

/** 订单全部明细都属于当前供应商商品时，才视为该供应商订单 */
export function orderBelongsToSupplier(db: DatabaseClient, orderId: number, supplierId: number): boolean {
  const items = db.all<{ goods_id: number; supplier_id: number | null }>(
    `SELECT oi.goods_id, g.supplier_id
     FROM order_items oi
     LEFT JOIN goods g ON g.id = oi.goods_id
     WHERE oi.order_id = ?`,
    [orderId],
  );
  if (items.length === 0) return false;
  return items.every((it) => Number(it.supplier_id || 0) === supplierId);
}

function remainingFen(order: Row): number {
  return Math.max(0, num(order.paid_amount_fen) - num(order.refund_amount_fen));
}

function isAlreadyRefunded(order: Row): boolean {
  return num(order.status) === 60 || remainingFen(order) <= 0;
}

function isRefundableStatus(order: Row): boolean {
  const status = num(order.status);
  return status === 20 || status === 30 || status === 40;
}

function loadOrderByRef(db: DatabaseClient, ref: unknown): Row | undefined {
  if (typeof ref === 'number' || (typeof ref === 'string' && /^\d+$/.test(ref.trim()))) {
    const id = Number(ref);
    if (Number.isInteger(id) && id > 0) {
      const byId = db.get<Row>('SELECT * FROM orders WHERE id = ?', [id]);
      if (byId) return byId;
    }
  }
  const sn = str(ref);
  if (!sn) return undefined;
  return db.get<Row>('SELECT * FROM orders WHERE order_sn = ?', [sn]);
}

type ParsedRefundItem = {
  ref: unknown;
  amountPresent: boolean;
  amountRaw: unknown;
};

const RECOGNIZED_AMOUNT_KEYS = new Set(['amountFen', 'amount_fen', 'refund_amount_fen', 'refundAmountFen']);

function looksLikeAmountKey(key: string): boolean {
  return /amount/i.test(key) || /fen$/i.test(key);
}

function unrecognizedAmountKeys(obj: Q): string[] {
  return Object.keys(obj).filter((key) => looksLikeAmountKey(key) && !RECOGNIZED_AMOUNT_KEYS.has(key));
}

function listOf(body: Q, key: string): unknown[] | null {
  return Array.isArray(body[key]) ? (body[key] as unknown[]) : null;
}

function canonicalRefs(list: unknown[]): string[] {
  return list.map((value) => String(value).trim()).sort();
}

function listsDisagree(a: unknown[], b: unknown[]): boolean {
  const left = canonicalRefs(a);
  const right = canonicalRefs(b);
  if (left.length !== right.length) return true;
  return left.some((value, index) => value !== right[index]);
}

function pickAliasList(body: Q, snake: string, camel: string): unknown[] {
  const left = listOf(body, snake);
  const right = listOf(body, camel);
  if (left && right && listsDisagree(left, right)) {
    throw new SupplierBatchRefundError(400, 40060, `${snake} 与 ${camel} 不一致`);
  }
  return left || right || [];
}

function hasOrderRefLists(body: Q): boolean {
  return ['order_ids', 'orderIds', 'order_sns', 'orderSns'].some(
    (key) => Array.isArray(body[key]) && (body[key] as unknown[]).length > 0,
  );
}

function readExplicitAmount(obj: Q): { present: boolean; raw: unknown } {
  if (obj.amountFen !== undefined) return { present: true, raw: obj.amountFen };
  if (obj.amount_fen !== undefined) return { present: true, raw: obj.amount_fen };
  if (obj.refund_amount_fen !== undefined) return { present: true, raw: obj.refund_amount_fen };
  if (obj.refundAmountFen !== undefined) return { present: true, raw: obj.refundAmountFen };
  return { present: false, raw: undefined };
}

export function parseSupplierBatchRefundRefs(body: Q): unknown[] {
  return parseSupplierBatchRefundItems(body).map((item) => item.ref);
}

export function parseSupplierBatchRefundItems(body: Q): ParsedRefundItem[] {
  const items: ParsedRefundItem[] = [];
  if (Array.isArray(body.items) && body.items.length > 0) {
    for (const raw of body.items) {
      const it = (raw || {}) as Q;
      const amount = readExplicitAmount(it);
      items.push({
        ref: it.orderId ?? it.order_id ?? it.orderSn ?? it.order_sn ?? it.id,
        amountPresent: amount.present,
        amountRaw: amount.raw,
      });
    }
    return items;
  }
  const bodyAmount = readExplicitAmount(body);
  const pushAll = (arr: unknown[]) => {
    for (const ref of arr) {
      items.push({ ref, amountPresent: bodyAmount.present, amountRaw: bodyAmount.raw });
    }
  };
  const idList = pickAliasList(body, 'order_ids', 'orderIds');
  const snList = pickAliasList(body, 'order_sns', 'orderSns');
  if (idList.length > 0 && snList.length > 0) {
    throw new SupplierBatchRefundError(400, 40060, 'order_ids 与 order_sns 不能同时提交');
  }
  pushAll(idList);
  pushAll(snList);
  return items;
}

export function toPublicSupplierBatchRefundError(err: unknown): SupplierBatchRefundError {
  if (err instanceof SupplierBatchRefundError) {
    if (err.http >= 500 && err.http !== 503) return new SupplierBatchRefundError(err.http, err.code, '批量退款失败');
    return err;
  }
  return new SupplierBatchRefundError(500, 50064, '批量退款失败');
}

function formatSupplierRefundOrder(db: DatabaseClient, order: Row, supplierId: number) {
  const items = db.all<Row>(
    `SELECT oi.goods_id, oi.goods_title, oi.sku_name, oi.price_fen, oi.quantity, oi.subtotal_fen, g.supplier_id
     FROM order_items oi
     LEFT JOIN goods g ON g.id = oi.goods_id
     WHERE oi.order_id = ?
     ORDER BY oi.id ASC`,
    [num(order.id)],
  );
  const refundable =
    orderBelongsToSupplier(db, num(order.id), supplierId) && isRefundableStatus(order) && !isAlreadyRefunded(order);
  return {
    id: num(order.id),
    orderId: num(order.id),
    orderSn: str(order.order_sn),
    captainId: num(order.captain_id),
    buyerId: num(order.buyer_id),
    buyerNickname: str(order.buyer_nickname),
    status: num(order.status),
    paidAmountFen: num(order.paid_amount_fen),
    refundAmountFen: num(order.refund_amount_fen),
    remainingFen: remainingFen(order),
    refundable,
    supplierId,
    items: items.map((it) => ({
      goodsId: num(it.goods_id),
      goodsTitle: str(it.goods_title),
      skuName: str(it.sku_name),
      priceFen: num(it.price_fen),
      quantity: num(it.quantity),
      subtotalFen: num(it.subtotal_fen),
      supplierId: num(it.supplier_id),
    })),
    createdAt: str(order.created_at),
    updatedAt: str(order.updated_at),
  };
}

const SUPPLIER_ORDER_FROM = `
  FROM orders o
  WHERE EXISTS (
    SELECT 1 FROM order_items oi
    JOIN goods g ON g.id = oi.goods_id
    WHERE oi.order_id = o.id AND g.supplier_id = ?
  )
  AND NOT EXISTS (
    SELECT 1 FROM order_items oi
    LEFT JOIN goods g ON g.id = oi.goods_id
    WHERE oi.order_id = o.id AND (g.id IS NULL OR COALESCE(g.supplier_id, 0) != ?)
  )
`;

export function listSupplierBatchRefundOrders(db: DatabaseClient, supplierId: number, query: Q) {
  const { page, pageSize, offset } = parsePageParams(query);
  const where: string[] = [];
  const params: Array<string | number> = [supplierId, supplierId];
  if (query.status !== undefined && query.status !== '') {
    where.push('o.status = ?');
    params.push(num(query.status));
  }
  if (str(query.keyword)) {
    where.push('(o.order_sn LIKE ? OR o.buyer_nickname LIKE ?)');
    const kw = `%${str(query.keyword)}%`;
    params.push(kw, kw);
  }
  if (query.refundable === true || query.refundable === 1 || query.refundable === '1' || query.refundable === 'true') {
    where.push('o.status IN (20, 30, 40) AND o.paid_amount_fen > o.refund_amount_fen');
  }
  const extra = where.length ? ' AND ' + where.join(' AND ') : '';
  const total = num(db.get<{ c: number }>(`SELECT COUNT(*) AS c ${SUPPLIER_ORDER_FROM}${extra}`, params)?.c);
  const rows = db.all<Row>(
    `SELECT o.* ${SUPPLIER_ORDER_FROM}${extra} ORDER BY o.id DESC LIMIT ? OFFSET ?`,
    [...params, pageSize, offset],
  );
  return {
    page,
    pageSize,
    total,
    list: rows.map((row) => formatSupplierRefundOrder(db, row, supplierId)),
  };
}

function snapshotOrders(db: DatabaseClient, ids: number[]) {
  if (ids.length === 0) return [];
  const placeholders = ids.map(() => '?').join(',');
  return db.all<Row>(`SELECT id, refund_amount_fen, status FROM orders WHERE id IN (${placeholders}) ORDER BY id`, ids);
}

export function executeSupplierBatchRefund(
  db: DatabaseClient,
  supplierId: number,
  body: Q,
  operatorName: string,
) {
  if (!isRefundExecuteAvailable()) {
    throw new SupplierBatchRefundError(503, 50361, '当前环境不具备真实退款能力');
  }
  if (body.confirmed !== true && body.confirmed !== 1) {
    throw new SupplierBatchRefundError(400, 40002, '批量退款须供货商本人扫码二次确认');
  }

  if (Array.isArray(body.items) && body.items.length > 0 && hasOrderRefLists(body)) {
    throw new SupplierBatchRefundError(400, 40058, 'items 与 order_ids 不能同时提交');
  }
  const unknownAmountKeys = unrecognizedAmountKeys(body);
  if (Array.isArray(body.items)) {
    for (const raw of body.items) {
      unknownAmountKeys.push(...unrecognizedAmountKeys((raw || {}) as Q));
    }
  }
  if (unknownAmountKeys.length > 0) {
    throw new SupplierBatchRefundError(400, 40059, `无法识别的退款金额字段：${[...new Set(unknownAmountKeys)].join(', ')}`);
  }

  const parsedItems = parseSupplierBatchRefundItems(body);
  if (parsedItems.length === 0) {
    throw new SupplierBatchRefundError(400, 40054, 'order_ids 不能为空');
  }

  const missing: string[] = [];
  const foreign: string[] = [];
  const refunded: string[] = [];
  const unrefundable: string[] = [];
  const invalidAmounts: string[] = [];
  const duplicates: string[] = [];
  const orders: Array<Row & { refundFen: number }> = [];
  const seen = new Set<number>();

  for (const item of parsedItems) {
    const label = str(item.ref) || String(item.ref);
    if (item.amountPresent && !isPositiveAmountFen(item.amountRaw)) {
      invalidAmounts.push(label);
      continue;
    }
    const order = loadOrderByRef(db, item.ref);
    if (!order) {
      missing.push(label);
      continue;
    }
    const orderId = num(order.id);
    if (seen.has(orderId)) {
      duplicates.push(str(order.order_sn) || String(orderId));
      continue;
    }
    seen.add(orderId);
    if (!orderBelongsToSupplier(db, orderId, supplierId)) {
      foreign.push(str(order.order_sn) || String(orderId));
      continue;
    }
    if (isAlreadyRefunded(order)) {
      refunded.push(str(order.order_sn) || String(orderId));
      continue;
    }
    if (!isRefundableStatus(order) || remainingFen(order) <= 0) {
      unrefundable.push(str(order.order_sn) || String(orderId));
      continue;
    }
    const remaining = remainingFen(order);
    const refundFen = item.amountPresent ? Number(item.amountRaw) : remaining;
    if (!isPositiveAmountFen(refundFen) || refundFen > remaining) {
      invalidAmounts.push(str(order.order_sn) || String(orderId));
      continue;
    }
    orders.push({ ...order, refundFen });
  }

  if (missing.length || foreign.length || refunded.length || unrefundable.length || invalidAmounts.length || duplicates.length) {
    const parts: string[] = [];
    if (missing.length) parts.push(`不存在的订单：${missing.join(', ')}`);
    if (foreign.length) parts.push(`不属于当前供应商的订单：${foreign.join(', ')}`);
    if (refunded.length) parts.push(`已退款订单：${refunded.join(', ')}`);
    if (unrefundable.length) parts.push(`不可退订单：${unrefundable.join(', ')}`);
    if (invalidAmounts.length) parts.push(`退款金额非法：${invalidAmounts.join(', ')}`);
    if (duplicates.length) parts.push(`重复订单：${duplicates.join(', ')}`);
    throw new SupplierBatchRefundError(400, 40056, parts.join('；'));
  }

  const orderIds = orders.map((o) => num(o.id));
  const before = snapshotOrders(db, orderIds);
  const reason = str(body.reason) || '供货商批量退款';

  try {
    const task = db.transaction(() => {
      const resultItems: Array<{
        orderId: number;
        orderSn: string;
        amountFen: number;
        ok: boolean;
        message: string;
      }> = [];
      let totalRefundFen = 0;

      for (const pending of orders) {
        const order = db.get<Row>('SELECT * FROM orders WHERE id = ?', [num(pending.id)]);
        if (!order || !orderBelongsToSupplier(db, num(order.id), supplierId) || isAlreadyRefunded(order) || !isRefundableStatus(order)) {
          throw new SupplierBatchRefundError(409, 40961, '退款前订单状态已变化，已取消本次批量退款');
        }
        const refundFen = pending.refundFen;
        if (!isPositiveAmountFen(refundFen) || refundFen > remainingFen(order)) {
          throw new SupplierBatchRefundError(409, 40961, '退款前订单可退金额已变化，已取消本次批量退款');
        }
        const refRes = executeRefund(db, order, 'refund_only', refundFen, 0, { force: false });
        if (!refRes.ok) {
          throw new SupplierBatchRefundError(refRes.http || 409, refRes.code || 40962, refRes.msg || '真实退款失败');
        }
        const after = db.get<Row>('SELECT refund_amount_fen, paid_amount_fen, status FROM orders WHERE id = ?', [num(order.id)]);
        if (
          !after ||
          num(after.refund_amount_fen) !== num(order.refund_amount_fen) + refundFen ||
          num(after.refund_amount_fen) > num(after.paid_amount_fen)
        ) {
          throw new SupplierBatchRefundError(500, 50061, '批量退款失败');
        }
        if (num(after.refund_amount_fen) >= num(after.paid_amount_fen) && num(after.status) !== 60) {
          throw new SupplierBatchRefundError(500, 50061, '批量退款失败');
        }
        if (num(after.refund_amount_fen) < num(after.paid_amount_fen) && num(after.status) === 60) {
          throw new SupplierBatchRefundError(500, 50061, '批量退款失败');
        }
        const afterSaleSn = `ASS${Date.now()}${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
        db.run(
          `INSERT INTO after_sales (after_sale_sn, order_id, buyer_id, type, reason, amount_fen, status)
           VALUES (?, ?, ?, 1, ?, ?, 4)`,
          [afterSaleSn, num(order.id), num(order.buyer_id), reason, refundFen],
        );
        totalRefundFen += refundFen;
        resultItems.push({
          orderId: num(order.id),
          orderSn: str(order.order_sn),
          amountFen: refundFen,
          ok: true,
          message: '退款成功',
        });
      }

      const taskSn = `SBR${Date.now()}${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
      const captainId = num(orders[0]?.captain_id);
      const res = db.run(
        `INSERT INTO batch_refund_tasks
          (task_sn, captain_id, supplier_id, operator_name, reason, total_count, succeeded_count, failed_count, total_refund_fen, status, items_json)
         VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, 1, ?)`,
        [
          taskSn,
          captainId,
          supplierId,
          operatorName || '供货商',
          reason,
          resultItems.length,
          resultItems.length,
          totalRefundFen,
          JSON.stringify(resultItems),
        ],
      );
      const created = db.get<Row>('SELECT * FROM batch_refund_tasks WHERE id = ?', [res.lastInsertRowid]);
      if (!created) {
        throw new SupplierBatchRefundError(500, 50062, '批量退款失败');
      }
      return { created, resultItems, totalRefundFen };
    });

    return {
      refunded: true,
      irreversible: true,
      supplier_id: supplierId,
      order_ids: orderIds,
      total_refund_fen: task.totalRefundFen,
      task: {
        id: num(task.created.id),
        taskSn: str(task.created.task_sn),
        supplierId: num(task.created.supplier_id),
        captainId: num(task.created.captain_id),
        succeededCount: num(task.created.succeeded_count),
        failedCount: num(task.created.failed_count),
        totalRefundFen: num(task.created.total_refund_fen),
        status: num(task.created.status),
        items: task.resultItems,
      },
    };
  } catch (err) {
    const after = snapshotOrders(db, orderIds);
    const mutated = before.some((row, i) => {
      const next = after[i];
      return !next || num(row.refund_amount_fen) !== num(next.refund_amount_fen) || num(row.status) !== num(next.status);
    });
    if (mutated) {
      console.error('[supplier-batch-refund] refund mutated orders after failure', err);
      throw new SupplierBatchRefundError(500, 50063, '批量退款失败');
    }
    if (!(err instanceof SupplierBatchRefundError) || err.http >= 500) {
      console.error('[supplier-batch-refund] internal failure', err);
    }
    throw toPublicSupplierBatchRefundError(err);
  }
}
