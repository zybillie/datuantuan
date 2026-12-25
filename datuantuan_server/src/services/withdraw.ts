import crypto from 'node:crypto';
import type { FastifyRequest } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { MAX_ORDER_AMOUNT_FEN } from '../utils/money-limits.js';
import { appendLedger, nowStr, walletBalance } from './commission.js';
import { unfreezeDue, walletAccount, markSettledByWithdraw } from './wallet-freeze.js';

type Row = Record<string, unknown>;

export class WithdrawError extends Error {
  constructor(
    public http: number,
    public code: number,
    message: string,
  ) {
    super(message);
  }
}

export function newWithdrawSn(): string {
  return 'WD' + Date.now() + crypto.randomBytes(3).toString('hex').toUpperCase();
}

export function legacyStatusOf(code: string): number {
  if (code === 'paid') return 2;
  if (code === 'pending' || code === 'approved') return 1;
  return 3;
}

export function statusCodeOf(w: Row): string {
  const c = String(w.status_code || '');
  if (c) return c;
  const s = Number(w.status);
  return s === 2 ? 'paid' : s === 3 ? 'rejected' : 'pending';
}

/** 团长管理员代理 captain_id（query / body / x-captain-id）调用提现：硬隔离 40320 */
export function assertNoProxyCaptain(request: FastifyRequest, userId: number): void {
  const q = (request.query || {}) as Record<string, unknown>;
  const body = (request.body || {}) as Record<string, unknown>;
  const headerCaptain = request.headers['x-captain-id'];
  const proxyRaw =
    (typeof headerCaptain === 'string' ? headerCaptain.trim() : '') || String(q.captain_id ?? body.captain_id ?? '');
  if (proxyRaw) {
    const proxyId = Number(proxyRaw);
    if (!Number.isFinite(proxyId) || proxyId !== Number(userId)) {
      throw new WithdrawError(403, 40320, '该操作仅限团长本人执行，团长管理员无权操作');
    }
  }
}

export function parseWithdrawAmount(raw: unknown): number {
  if (typeof raw !== 'number' || !Number.isSafeInteger(raw) || raw <= 0 || raw > MAX_ORDER_AMOUNT_FEN) {
    throw new WithdrawError(400, 40007, '提现金额必须为正整数且不超过 ' + MAX_ORDER_AMOUNT_FEN + ' 分（单位：分）');
  }
  return raw;
}

/** 两个提现入口共用的原子事务核心 */
export function applyWithdraw(
  db: DatabaseClient,
  userId: number,
  amountFen: number,
  opts: { channel?: string; accountName?: string; remark?: string; insufficientHttp?: number; insufficientCode?: number } = {},
): { withdraw: Row; availableBalanceFen: number } {
  unfreezeDue(db, { userId });
  return db.transaction(() => {
    const debt = walletAccount(db, userId).debt_fen;
    if (debt > 0) {
      throw new WithdrawError(403, 40344, '存在待追回欠款 ' + (debt / 100).toFixed(2) + ' 元，暂不可提现');
    }
    const bal = walletBalance(db, userId);
    if (bal < amountFen) {
      throw new WithdrawError(opts.insufficientHttp ?? 400, opts.insufficientCode ?? 40018, '可提现余额不足');
    }
    const withdrawSn = newWithdrawSn();
    const user = db.get<{ real_name: string }>('SELECT real_name FROM users WHERE id = ?', [userId]);
    const res = db.run(
      `INSERT INTO withdraw_records (withdraw_sn, user_id, amount_fen, channel, account_name, status, status_code)
       VALUES (?, ?, ?, ?, ?, 1, 'pending')`,
      [withdrawSn, userId, amountFen, String(opts.channel || 'wechat_change'), String(opts.accountName || user?.real_name || '')],
    );
    appendLedger(db, userId, 'withdraw', withdrawSn, -amountFen, opts.remark || '申请提现');
    return {
      withdraw: db.get<Row>('SELECT * FROM withdraw_records WHERE id = ?', [res.lastInsertRowid])!,
      availableBalanceFen: bal - amountFen,
    };
  });
}

const REFUND_TERMINAL = ['rejected', 'failed', 'cancelled', 'closed'];

function loadWithdraw(db: DatabaseClient, id: number): Row {
  const w = db.get<Row>('SELECT * FROM withdraw_records WHERE id = ?', [id]);
  if (!w) throw new WithdrawError(404, 40404, '提现记录不存在');
  return w;
}

function refundOnce(db: DatabaseClient, w: Row): boolean {
  const fresh = db.get<Row>('SELECT * FROM withdraw_records WHERE id = ?', [Number(w.id)])!;
  if (String(fresh.refunded_at || '')) return false;
  const upd = db.run("UPDATE withdraw_records SET refunded_at = ? WHERE id = ? AND refunded_at = ''", [nowStr(), Number(w.id)]);
  if (!upd.changes) return false;
  appendLedger(db, Number(fresh.user_id), 'withdraw_refund', String(fresh.withdraw_sn), Number(fresh.amount_fen), '提现退回余额');
  return true;
}

export interface TransitionResult {
  record: Row;
  idempotent: boolean;
}

/** 状态流转：条件更新 + 终态幂等退回 */
export function transitionWithdraw(
  db: DatabaseClient,
  id: number,
  action: 'approve' | 'reject' | 'payout_confirm' | 'payout_fail' | 'cancel' | 'close',
  actorUserId: number,
  extra: { remark?: string; payout_ref?: string; fail_reason?: string; close_reason?: string } = {},
): TransitionResult {
  return db.transaction(() => {
    const w = loadWithdraw(db, id);
    const cur = statusCodeOf(w);
    const target: Record<string, string> = {
      approve: 'approved',
      reject: 'rejected',
      payout_confirm: 'paid',
      payout_fail: 'failed',
      cancel: 'cancelled',
      close: 'closed',
    };
    const to = target[action];
    if (REFUND_TERMINAL.includes(cur) && cur === to) {
      return { record: { ...w, status_code: cur }, idempotent: true };
    }
    const allowedFrom: Record<string, string[]> = {
      approve: ['pending'],
      reject: ['pending'],
      payout_confirm: ['approved'],
      payout_fail: ['approved'],
      cancel: ['pending'],
      close: ['pending', 'approved'],
    };
    if (!allowedFrom[action].includes(cur)) {
      throw new WithdrawError(409, 40962, '提现单当前状态（' + cur + '）不允许该操作');
    }
    if (action === 'payout_confirm' && Number(w.reviewed_by) > 0 && Number(w.reviewed_by) === Number(actorUserId)) {
      throw new WithdrawError(403, 40343, '打款确认人不能与初审人为同一人');
    }
    const sets = ["status_code = ?", 'status = ?', "updated_at = datetime('now')"];
    const params: unknown[] = [to, legacyStatusOf(to)];
    if (action === 'approve' || action === 'reject') {
      sets.push('reviewed_by = ?', 'reviewed_at = ?', 'review_remark = ?');
      params.push(actorUserId, nowStr(), String(extra.remark || ''));
    }
    if (action === 'payout_confirm') {
      sets.push('payout_by = ?', 'payout_at = ?', 'payout_ref = ?');
      params.push(actorUserId, nowStr(), String(extra.payout_ref || ''));
    }
    if (action === 'payout_fail') {
      sets.push('payout_by = ?', 'payout_at = ?', 'fail_reason = ?');
      params.push(actorUserId, nowStr(), String(extra.fail_reason || ''));
    }
    if (action === 'cancel') sets.push('cancelled_at = ?'), params.push(nowStr());
    if (action === 'close') {
      sets.push('closed_by = ?', 'closed_at = ?', 'close_reason = ?');
      params.push(actorUserId, nowStr(), String(extra.close_reason || ''));
    }
    const from = allowedFrom[action];
    const upd = db.run(
      'UPDATE withdraw_records SET ' + sets.join(', ') + ' WHERE id = ? AND status_code IN (' + from.map(() => '?').join(',') + ')',
      [...params, id, ...from] as never,
    );
    if (!upd.changes) throw new WithdrawError(409, 40962, '提现单当前状态不允许该操作');
    if (REFUND_TERMINAL.includes(to)) refundOnce(db, w);
    if (to === 'paid') markSettledByWithdraw(db, Number(w.user_id), id, Number(w.amount_fen));
    return { record: db.get<Row>('SELECT * FROM withdraw_records WHERE id = ?', [id])!, idempotent: false };
  });
}
