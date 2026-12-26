import type { FastifyInstance } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { captainGuard } from '../middleware/platform-rbac.js';
import { fail } from '../utils/response.js';
import { appendLedger, nowStr, walletBalance } from '../services/commission.js';
import { deductAvailableOrDebt, reverseFrozenForOrder } from '../services/wallet-freeze.js';
import { computeLeaderboardRanking, saveTiers, validateTiers, activeLeaderboardConflict } from '../services/leaderboard.js';
import { withData } from './platform.js';
import { isPositiveAmountFen } from '../utils/money-limits.js';

type Row = Record<string, unknown>;
type Q = Record<string, unknown>;

function str(v: unknown): string {
  return v === undefined || v === null ? '' : String(v).trim();
}
function num(v: unknown, d = 0): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
}


function isPositiveInt(v: unknown): boolean {
  return isPositiveAmountFen(v);
}

/** 显式传入的退款金额：refund_amount_fen 优先，其次 amount_fen；null 视为未传 */
function explicitRefundAmount(b: Q): { present: boolean; value: unknown } {
  if (b.refund_amount_fen !== undefined && b.refund_amount_fen !== null) return { present: true, value: b.refund_amount_fen };
  if (b.amount_fen !== undefined && b.amount_fen !== null) return { present: true, value: b.amount_fen };
  return { present: false, value: 0 };
}

function parseTimeMs(v: unknown): number | null {
  const s = str(v);
  if (!s) return null;
  const iso = s.includes('T') ? s : s.replace(' ', 'T');
  const ms = Date.parse(iso);
  return Number.isFinite(ms) ? ms : null;
}

function pickTime(b: Q, keys: string[], fallback: unknown): { provided: boolean; raw: unknown } {
  for (const k of keys) {
    if (b[k] !== undefined && b[k] !== null) return { provided: true, raw: b[k] };
  }
  return { provided: false, raw: fallback };
}

/** 若提供了开始/结束时间，则必须可解析且 end > start；两端都未提供时保持兼容 */
function validateLeaderboardWindow(startRaw: unknown, endRaw: unknown, startProvided: boolean, endProvided: boolean): string | null {
  if (!startProvided && !endProvided) return null;
  const start = parseTimeMs(startRaw);
  const end = parseTimeMs(endRaw);
  if (start === null || end === null) return '龙虎榜开始/结束时间须为合法时间';
  if (!(end > start)) return '龙虎榜结束时间必须晚于开始时间';
  return null;
}

export const INSUFFICIENT_MSG = '帮卖团长余额不足，无法扣回佣金';

/** 执行退款：cancel_and_refund vs refund_only + 佣金回退 + 余额不足拦截 + 手续费冲正 */
export function executeRefund(
  db: DatabaseClient,
  order: Row,
  refundMode: 'cancel_and_refund' | 'refund_only',
  amountFen: number,
  afterSaleId = 0,
  opts: { force?: boolean } = {},
): { ok: boolean; code?: number; http?: number; msg?: string; data?: Row } {
  const force = opts.force === true;
  const debtCreated: Array<{ user_id: number; debt_fen: number }> = [];
  const orderId = num(order.id);
  const paid = num(order.paid_amount_fen);
  const already = num(order.refund_amount_fen);
  const amount = amountFen > 0 ? amountFen : paid - already;
  if (amount <= 0) return { ok: false, http: 400, code: 40001, msg: '退款金额须大于 0' };
  if (already + amount > paid) return { ok: false, http: 400, code: 40002, msg: '退款金额超过实付金额' };
  if (num(order.status) === 50) return { ok: false, http: 409, code: 40901, msg: '订单已取消' };

  // 已核销订单退款必须先反向核销
  const verified = db.all<Row>('SELECT * FROM order_verifications WHERE order_id = ? AND verified_times > 0 AND reverse_status = 0', [orderId]);
  if (verified.length) return { ok: false, http: 409, code: 40902, msg: '订单已核销，退款前须先执行反向核销' };

  const commissions = db.all<Row>("SELECT * FROM resell_commission_records WHERE order_id = ? AND status != 'reversed'", [orderId]);
  const ratio = paid > 0 ? amount / paid : 1;
  // 已发放佣金需从受益人余额扣回；余额不足则整体拦截，不扣成负值
  const clawbacks: Array<{ rec: Row; amt: number }> = [];
  for (const rec of commissions) {
    const remaining = num(rec.amount_fen) - num(rec.reversed_amount_fen);
    const amt = Math.min(remaining, Math.round(remaining * ratio));
    if (amt <= 0) continue;
    if ((rec.status === 'settled' || rec.status === 'settleable') && !force) {
      const bal = walletBalance(db, num(rec.beneficiary_user_id));
      const pendingSame = clawbacks.filter((c) => num(c.rec.beneficiary_user_id) === num(rec.beneficiary_user_id)).reduce((s, c) => s + c.amt, 0);
      if (bal - pendingSame < amt) {
        if (afterSaleId) db.run("UPDATE after_sales SET commission_clawback_status = 'insufficient_balance' WHERE id = ?", [afterSaleId]);
        return { ok: false, http: 409, code: 40903, msg: INSUFFICIENT_MSG };
      }
    }
    clawbacks.push({ rec, amt });
  }

  const owner = num(order.supply_captain_id) || num(order.captain_id);
  const clawbackTotal = clawbacks.reduce((sum, c) => sum + c.amt, 0);
  const ownerRefundAmount = Math.max(0, amount - clawbackTotal);

  if (!force) {
    // 非强制退款前先校验可用+冻结余额，严禁将钱包扣成负数
    const ownerFrozenAvail = num(
      db.get<{ s: number }>(
        "SELECT COALESCE(SUM(amount_fen - reversed_amount_fen), 0) AS s FROM wallet_freeze_records WHERE order_id = ? AND beneficiary_user_id = ? AND status = 'frozen' AND commission_record_id = 0",
        [orderId, owner],
      )?.s,
    );
    const ownerNeedAvail = Math.max(0, ownerRefundAmount - ownerFrozenAvail);
    if (ownerNeedAvail > 0 && walletBalance(db, owner) < ownerNeedAvail) {
      return { ok: false, http: 409, code: 40915, msg: '团长钱包余额不足，无法完成退款扣减' };
    }
    const benefNeedMap = new Map<number, number>();
    for (const { rec, amt } of clawbacks) {
      const credited = rec.status === 'settled' || rec.status === 'settleable';
      if (credited) {
        const benef = num(rec.beneficiary_user_id);
        benefNeedMap.set(benef, (benefNeedMap.get(benef) || 0) + amt);
      }
    }
    for (const [benef, need] of benefNeedMap.entries()) {
      const extraOwnerNeed = benef === owner ? ownerNeedAvail : 0;
      if (walletBalance(db, benef) < need + extraOwnerNeed) {
        return { ok: false, http: 409, code: 40915, msg: '受益团长钱包余额不足，无法完成佣金回退' };
      }
    }
  }

  let refundFeeBack = 0;
  db.transaction(() => {
    for (const { rec, amt } of clawbacks) {
      const newReversed = num(rec.reversed_amount_fen) + amt;
      const full = newReversed >= num(rec.amount_fen);
      db.run('UPDATE resell_commission_records SET reversed_amount_fen = ?, status = ?, reversed_at = ? WHERE id = ?', [
        newReversed,
        full ? 'reversed' : String(rec.status),
        nowStr(),
        num(rec.id),
      ]);
      const benef = num(rec.beneficiary_user_id);
      const credited = rec.status === 'settled' || rec.status === 'settleable';
      const fr = credited ? { frozenReversed: 0, remaining: amt } : reverseFrozenForOrder(db, orderId, benef, amt, num(rec.id));
      if (fr.remaining > 0 && credited) {
        const d = deductAvailableOrDebt(db, benef, fr.remaining, 'commission_clawback', String(order.order_sn), '退款佣金回退', force);
        if (d.debt > 0) debtCreated.push({ user_id: benef, debt_fen: d.debt });
      }
    }
    if (refundMode === 'cancel_and_refund') {
      db.run("UPDATE orders SET status = 50, refund_amount_fen = refund_amount_fen + ?, updated_at = datetime('now') WHERE id = ?", [amount, orderId]);
      const items = db.all<Row>('SELECT goods_id, sku_id, quantity FROM order_items WHERE order_id = ?', [orderId]);
      for (const it of items) {
        db.run('UPDATE goods SET stock = stock + ? WHERE id = ?', [num(it.quantity), num(it.goods_id)]);
        if (num(it.sku_id) > 0) {
          db.run('UPDATE goods_skus SET stock = stock + ? WHERE id = ?', [num(it.quantity), num(it.sku_id)]);
        }
      }
    } else {
      const fullyRefunded = already + amount >= paid;
      db.run(
        "UPDATE orders SET refund_amount_fen = refund_amount_fen + ?, status = CASE WHEN ? = 1 THEN 60 ELSE status END, updated_at = datetime('now') WHERE id = ?",
        [amount, fullyRefunded ? 1 : 0, orderId],
      );
    }
    const ownerFrozen = reverseFrozenForOrder(db, orderId, owner, ownerRefundAmount);
    const ownerRemark = refundMode === 'cancel_and_refund' ? '取消商品并退款' : '仅退款';
    if (ownerFrozen.remaining > 0) {
      const d = deductAvailableOrDebt(db, owner, ownerFrozen.remaining, 'refund_deduct', String(order.order_sn), ownerRemark, force);
      if (d.debt > 0) debtCreated.push({ user_id: owner, debt_fen: d.debt });
    }
    const payOrder = db.get<Row>('SELECT id, out_trade_no FROM payment_orders WHERE order_id = ? ORDER BY id DESC LIMIT 1', [orderId]);
    if (payOrder) {
      const outRefundNo = 'RF' + Date.now() + Math.floor(Math.random() * 10000);
      db.run(
        "INSERT INTO payment_refunds (out_refund_no, payment_order_id, out_trade_no, order_id, after_sale_id, refund_amount_fen, status, reason) VALUES (?, ?, ?, ?, ?, ?, 'created', ?)",
        [outRefundNo, num(payOrder.id), String(payOrder.out_trade_no || ''), orderId, afterSaleId, amount, ownerRemark],
      );
    }
    // 退款无手续费：已扣通道手续费按「本次退款金额 / 实付金额」比例实时返还
    // fee_refund_fen = round(channel_fee_fen × refund_amount_fen / paid_amount_fen)，累计返还不超过原手续费
    const orderFee = num(order.channel_fee_fen);
    let feeBack = 0;
    if (orderFee > 0 && paid > 0) {
      const refundedFee = Number(
        db.get<{ s: number }>("SELECT COALESCE(SUM(amount_fen),0) AS s FROM wallet_ledgers WHERE biz_type = 'fee_refund' AND biz_id = ?", [
          String(order.order_sn),
        ])?.s ?? 0,
      );
      const fullyRefunded = already + amount >= paid;
      // 全额退完时返还剩余全部手续费，避免多次部分退款的四舍五入误差
      feeBack = fullyRefunded ? orderFee - refundedFee : Math.round((orderFee * amount) / paid);
      feeBack = Math.max(0, Math.min(feeBack, orderFee - refundedFee));
    }
    if (feeBack > 0) appendLedger(db, owner, 'fee_refund', String(order.order_sn), feeBack, '退款手续费实时返还');
    refundFeeBack = feeBack;
    if (afterSaleId) {
      db.run(
        "UPDATE after_sales SET status = 4, refund_mode = ?, commission_clawback_status = ?, stock_restored = ?, updated_at = datetime('now') WHERE id = ?",
        [refundMode, clawbacks.length ? 'deducted' : 'na', refundMode === 'cancel_and_refund' ? 1 : 0, afterSaleId],
      );
    }
  });
  const out = db.get<Row>('SELECT * FROM orders WHERE id = ?', [orderId])!;
  return {
    ok: true,
    data: {
      order: out,
      refund_mode: refundMode,
      refund_amount_fen: amount,
      channel_fee_fen: num(out.channel_fee_fen),
      fee_refund_fen: refundFeeBack,
      stock_restored: refundMode === 'cancel_and_refund',
      need_ship: refundMode === 'refund_only' && num(out.status) === 20,
      commission_clawback: clawbacks.map((c) => ({ record_id: c.rec.id, beneficiary_user_id: c.rec.beneficiary_user_id, amount_fen: c.amt })),
      debt_created: debtCreated,
    },
  };
}

export function registerResellAftersaleRoutes(app: FastifyInstance, db: DatabaseClient): void {
  const ctxOf = (request: { captainContext?: { captainId: number; actorUserId: number; isPlatform: boolean } }) => request.captainContext!;

  // 团长主动退款
  app.post<{ Params: { id: string }; Body: Q }>('/api/resell/orders/:id/refund', { preHandler: captainGuard(db, { perm: 'order_manage' }) }, async (request, reply) => {
    const order = db.get<Row>('SELECT * FROM orders WHERE id = ? OR order_sn = ?', [num(request.params.id), request.params.id]);
    if (!order) return reply.code(404).send(fail(40404, '订单不存在'));
    const ctx = ctxOf(request);
    const related = [num(order.captain_id), num(order.supply_captain_id), num(order.resell_captain_id)];
    if (!ctx.isPlatform && !related.includes(ctx.captainId)) return reply.code(403).send(fail(40303, '无权操作该订单'));
    const b = request.body || {};
    const mode = str(b.refund_mode) === 'cancel_and_refund' ? 'cancel_and_refund' : 'refund_only';
    const explicit = explicitRefundAmount(b);
    if (explicit.present && !isPositiveInt(explicit.value)) {
      return reply.code(400).send(fail(40001, '退款金额须为正整数（单位：分）'));
    }
    const r = executeRefund(db, order, mode, explicit.present ? Number(explicit.value) : 0, 0, { force: ctx.isPlatform });
    if (!r.ok) return reply.code(r.http || 400).send(fail(r.code || 40000, r.msg || '退款失败'));
    return withData(r.data);
  });

  // 售后申请
  app.post<{ Body: Q }>('/api/resell/after-sales', { preHandler: captainGuard(db, { perm: 'order_manage' }) }, async (request, reply) => {
    const b = request.body || {};
    const order = db.get<Row>('SELECT * FROM orders WHERE id = ?', [num(b.order_id)]);
    if (!order) return reply.code(404).send(fail(40404, '订单不存在'));
    const ctx = ctxOf(request);
    const related = [num(order.captain_id), num(order.supply_captain_id), num(order.resell_captain_id)];
    if (!ctx.isPlatform && !related.includes(ctx.captainId) && num(order.buyer_id) !== ctx.actorUserId) {
      return reply.code(403).send(fail(40303, '无权对该订单申请售后'));
    }
    const explicitAs = explicitRefundAmount(b);
    if (explicitAs.present && !isPositiveInt(explicitAs.value)) {
      return reply.code(400).send(fail(40001, '退款金额须为正整数（单位：分）'));
    }
    const applicant = str(b.applicant_type) === 'captain' ? 'captain' : 'buyer';
    if (applicant === 'buyer' && num(order.buyer_refund_apply_count) >= 1)
      return reply.code(409).send(fail(40905, '团员每单仅可主动申请 1 次退款'));
    const mode = str(order.resell_mode);
    const sn = 'AS' + Date.now() + Math.floor(Math.random() * 1000);
    const r = db.run(
      "INSERT INTO after_sales (after_sale_sn, order_id, buyer_id, type, reason, amount_fen, status, refund_mode, applicant_type, supply_audit_status, resell_audit_status) VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?, 'pending', ?)",
      [
        sn,
        num(order.id),
        num(order.buyer_id),
        str(b.refund_mode) === 'cancel_and_refund' ? 2 : 1,
        str(b.reason),
        explicitAs.present ? Number(explicitAs.value) : num(order.paid_amount_fen) - num(order.refund_amount_fen),
        str(b.refund_mode) === 'cancel_and_refund' ? 'cancel_and_refund' : 'refund_only',
        applicant,
        mode === 'copy' ? 'pending' : 'na',
      ],
    );
    if (applicant === 'buyer') db.run('UPDATE orders SET buyer_refund_apply_count = buyer_refund_apply_count + 1 WHERE id = ?', [num(order.id)]);
    return withData(db.get<Row>('SELECT * FROM after_sales WHERE id = ?', [r.lastInsertRowid]));
  });

  // 双签 / 单签退款审核
  app.post<{ Params: { id: string }; Body: Q }>('/api/resell/after-sales/:id/audit', { preHandler: captainGuard(db, { perm: 'order_manage' }) }, async (request, reply) => {
    const as = db.get<Row>('SELECT * FROM after_sales WHERE id = ?', [num(request.params.id)]);
    if (!as) return reply.code(404).send(fail(40404, '售后单不存在'));
    if (num(as.status) === 4) return reply.code(409).send(fail(40906, '售后单已完成'));
    const order = db.get<Row>('SELECT * FROM orders WHERE id = ?', [num(as.order_id)])!;
    const ctx = ctxOf(request);
    const b = request.body || {};
    const action = str(b.action) || 'approve';
    const isSupply = ctx.isPlatform || ctx.captainId === num(order.supply_captain_id) || (num(order.supply_captain_id) === 0 && ctx.captainId === num(order.captain_id));
    const isResell = ctx.captainId === num(order.resell_captain_id) && num(order.resell_captain_id) > 0;
    if (!isSupply && !isResell) return reply.code(403).send(fail(40303, '无权审核该售后单'));
    if (action === 'reject') {
      if (isSupply) db.run("UPDATE after_sales SET supply_audit_status = 'rejected', status = 3 WHERE id = ?", [num(as.id)]);
      else db.run("UPDATE after_sales SET resell_audit_status = 'rejected' WHERE id = ?", [num(as.id)]);
      return withData(db.get<Row>('SELECT * FROM after_sales WHERE id = ?', [num(as.id)]));
    }
    if (isSupply) db.run("UPDATE after_sales SET supply_audit_status = 'approved' WHERE id = ?", [num(as.id)]);
    else {
      if (as.supply_audit_status !== 'approved') return reply.code(409).send(fail(40907, '须供货团长先同意才会进入下一步'));
      db.run("UPDATE after_sales SET resell_audit_status = 'approved' WHERE id = ?", [num(as.id)]);
    }
    const cur = db.get<Row>('SELECT * FROM after_sales WHERE id = ?', [num(as.id)])!;
    const mode = str(order.resell_mode);
    let ready = false;
    if (cur.supply_audit_status === 'approved') {
      if (mode !== 'copy') ready = true;
      else {
        const settled = db.get<Row>("SELECT id FROM resell_commission_records WHERE order_id = ? AND status = 'settled'", [num(order.id)]);
        // 复制帮卖：佣金已发放后供货团长可单方同意；未发放需双方同意
        ready = !!settled || cur.resell_audit_status === 'approved';
      }
    }
    if (!ready) return withData({ after_sale: cur, refunded: false, waiting_for: cur.supply_audit_status !== 'approved' ? 'supply_captain' : 'resell_captain' });
    const refundMode = str(b.refund_mode) === 'cancel_and_refund' || cur.refund_mode === 'cancel_and_refund' ? 'cancel_and_refund' : 'refund_only';
    const r = executeRefund(db, order, refundMode, num(cur.amount_fen), num(as.id));
    if (!r.ok) return reply.code(r.http || 400).send(fail(r.code || 40000, r.msg || '退款失败'));
    return withData({ after_sale: db.get<Row>('SELECT * FROM after_sales WHERE id = ?', [num(as.id)]), refunded: true, ...r.data });
  });

  // ======================= 龙虎榜（团长侧） =======================
  app.get<{ Querystring: Q }>('/api/resell/leaderboards', { preHandler: captainGuard(db, { perm: 'activity_manage' }) }, async (request) => {
    const id = ctxOf(request).captainId;
    const list = db.all<Row>(
      'SELECT l.*, (SELECT COUNT(*) FROM resell_leaderboard_tiers t WHERE t.leaderboard_id = l.id) AS tier_count FROM resell_leaderboards l WHERE l.supply_captain_id = ? OR l.supply_captain_id IN (SELECT supply_captain_id FROM resell_relations WHERE resell_captain_id = ? AND audit_status = \'approved\') ORDER BY l.id DESC',
      [id, id],
    );
    return withData({ list: list.map((l) => ({ ...l, participant_count: computeLeaderboardRanking(db, num(l.id))?.participant_count ?? 0 })), total: list.length });
  });

  app.get<{ Params: { id: string } }>('/api/resell/leaderboards/:id/ranking', { preHandler: captainGuard(db) }, async (request, reply) => {
    const rk = computeLeaderboardRanking(db, num(request.params.id));
    if (!rk) return reply.code(404).send(fail(40404, '龙虎榜不存在'));
    return withData(rk);
  });

  app.post<{ Body: Q }>('/api/resell/leaderboards', { preHandler: captainGuard(db, { perm: 'activity_manage', empower: 'is_supply_captain' }) }, async (request, reply) => {
    const sc = ctxOf(request).captainId;
    const b = request.body || {};
    if (!str(b.title)) return reply.code(400).send(fail(40001, '期次名称必填'));
    const tv = validateTiers(b.tiers);
    if (!tv.ok) return reply.code(400).send(fail(40002, tv.msg));
    const status = str(b.status) || 'active';
    const startPick = pickTime(b, ['start_at', 'start_time'], '');
    const endPick = pickTime(b, ['end_at', 'end_time'], '');
    const winErr = validateLeaderboardWindow(startPick.raw, endPick.raw, startPick.provided, endPick.provided);
    if (winErr) return reply.code(400).send(fail(40001, winErr));
    if (status === 'active' && activeLeaderboardConflict(db, sc)) return reply.code(409).send(fail(40901, '同一供货团长同一时间只能生效一期龙虎榜'));
    const r = db.run(
      "INSERT INTO resell_leaderboards (supply_captain_id, title, start_time, end_time, reward_wechat_id, payout_type, status) VALUES (?, ?, ?, ?, ?, 'offline_wechat', ?)",
      [sc, str(b.title), str(startPick.raw), str(endPick.raw), str(b.reward_wechat_id), status],
    );
    saveTiers(db, r.lastInsertRowid, tv.list);
    return withData(computeLeaderboardRanking(db, r.lastInsertRowid));
  });

  app.put<{ Params: { id: string }; Body: Q }>('/api/resell/leaderboards/:id', { preHandler: captainGuard(db, { perm: 'activity_manage', empower: 'is_supply_captain' }) }, async (request, reply) => {
    const id = num(request.params.id);
    const lb = db.get<Row>('SELECT * FROM resell_leaderboards WHERE id = ? AND supply_captain_id = ?', [id, ctxOf(request).captainId]);
    if (!lb) return reply.code(404).send(fail(40404, '龙虎榜不存在'));
    const b = request.body || {};
    const startPick = pickTime(b, ['start_at', 'start_time'], lb.start_time);
    const endPick = pickTime(b, ['end_at', 'end_time'], lb.end_time);
    if (startPick.provided || endPick.provided) {
      const winErr = validateLeaderboardWindow(startPick.raw, endPick.raw, true, true);
      if (winErr) return reply.code(400).send(fail(40001, winErr));
    }
    if (b.tiers !== undefined) {
      const tv = validateTiers(b.tiers);
      if (!tv.ok) return reply.code(400).send(fail(40002, tv.msg));
      saveTiers(db, id, tv.list);
    }
    if (str(b.status) === 'active' && activeLeaderboardConflict(db, num(lb.supply_captain_id), id))
      return reply.code(409).send(fail(40901, '同一供货团长同一时间只能生效一期龙虎榜'));
    db.run(
      "UPDATE resell_leaderboards SET title = ?, reward_wechat_id = ?, status = ?, start_time = ?, end_time = ?, updated_at = datetime('now') WHERE id = ?",
      [
        b.title !== undefined ? str(b.title) : String(lb.title),
        b.reward_wechat_id !== undefined ? str(b.reward_wechat_id) : String(lb.reward_wechat_id),
        b.status !== undefined ? str(b.status) : String(lb.status),
        str(startPick.raw),
        str(endPick.raw),
        id,
      ],
    );
    return withData(computeLeaderboardRanking(db, id));
  });

  // ======================= 帮卖口碑 =======================
  app.get<{ Querystring: Q }>('/api/resell/reputation', { preHandler: captainGuard(db, { perm: 'resell_data' }) }, async (request) => {
    const id = ctxOf(request).captainId;
    const profile = db.get<Row>('SELECT user_id, reputation_level FROM captain_profiles WHERE user_id = ?', [id]) || null;
    const snapshots = db.all<Row>('SELECT * FROM captain_reputation_snapshots WHERE supply_captain_id = ? ORDER BY snapshot_date DESC', [id]);
    return withData({ profile, snapshots });
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/resell/activities/:id/rate-supplier', { preHandler: captainGuard(db, { empower: 'is_resell_captain', perm: 'resell_data' }) }, async (request, reply) => {
    const actId = num(request.params.id);
    const reseller = ctxOf(request).captainId;
    const act = db.get<Row>('SELECT * FROM activities WHERE id = ?', [actId]);
    if (!act) return reply.code(404).send(fail(40404, '团购不存在'));
    const supplyId = num(act.supply_captain_id);
    const hasOrder = db.get<Row>('SELECT id FROM orders WHERE resell_captain_id = ? AND supply_captain_id = ? LIMIT 1', [reseller, supplyId]);
    if (!hasOrder) return reply.code(403).send(fail(40334, '仅产生过帮卖订单的帮卖团长可评分'));
    const score = num((request.body || {}).score, 5);
    if (score < 1 || score > 5) return reply.code(400).send(fail(40001, '评分须为 1-5'));
    const r = db.run('INSERT OR IGNORE INTO resell_captain_scores (activity_id, supply_captain_id, resell_captain_id, score, comment) VALUES (?, ?, ?, ?, ?)', [
      actId,
      supplyId,
      reseller,
      score,
      str((request.body || {}).comment),
    ]);
    if (!r.changes) return reply.code(409).send(fail(40908, '该团已评分，仅可评 1 次'));
    return withData(db.get<Row>('SELECT * FROM resell_captain_scores WHERE id = ?', [r.lastInsertRowid]));
  });
}
