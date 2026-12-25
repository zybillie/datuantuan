import type { DatabaseClient } from '../db/database.js';
import { getSetting, getSettingInt } from '../middleware/platform-rbac.js';
import { appendLedger, nowStr, walletBalance } from './commission.js';
import { awardOrderMembershipRewards } from './membership.js';
export { walletBalance };

type Row = Record<string, unknown>;

const num = (v: unknown, d = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};

export function freezeEnabled(db: DatabaseClient): boolean {
  return getSetting(db, 'commission_freeze_enabled', '1') !== '0';
}

export function ensureWalletAccount(db: DatabaseClient, userId: number): void {
  db.run(
    "INSERT OR IGNORE INTO captain_wallet_accounts (user_id, frozen_balance_fen, debt_fen, updated_at) VALUES (?, 0, 0, datetime('now'))",
    [userId],
  );
}

export function walletAccount(db: DatabaseClient, userId: number): { frozen_balance_fen: number; debt_fen: number } {
  ensureWalletAccount(db, userId);
  const r = db.get<Row>('SELECT frozen_balance_fen, debt_fen FROM captain_wallet_accounts WHERE user_id = ?', [userId]);
  return { frozen_balance_fen: num(r?.frozen_balance_fen), debt_fen: num(r?.debt_fen) };
}

export interface IncomeCredit {
  userId: number;
  orderId: number;
  orderSn: string;
  incomeKind: string;
  commissionRecordId?: number;
  amountFen: number;
  bizType: string;
  remark: string;
  manualPending?: boolean;
}

/** 支付成功入账：冻结开关开启时写入冻结记录（不进可用余额），否则沿用实时入账 */
export function creditIncome(db: DatabaseClient, c: IncomeCredit): void {
  if (c.amountFen === 0) return;
  if (!freezeEnabled(db) || c.amountFen < 0) {
    if (!c.manualPending) appendLedger(db, c.userId, c.bizType, c.orderSn, c.amountFen, c.remark);
    return;
  }
  ensureWalletAccount(db, c.userId);
  db.run(
    `INSERT INTO wallet_freeze_records (order_id, order_sn, beneficiary_user_id, income_kind, commission_record_id, amount_fen, status, manual_pending, ledger_biz_type)
     VALUES (?, ?, ?, ?, ?, ?, 'frozen', ?, ?)`,
    [c.orderId, c.orderSn, c.userId, c.incomeKind, c.commissionRecordId || 0, c.amountFen, c.manualPending ? 1 : 0, c.bizType],
  );
  db.run(
    "UPDATE captain_wallet_accounts SET frozen_balance_fen = frozen_balance_fen + ?, updated_at = datetime('now') WHERE user_id = ?",
    [c.amountFen, c.userId],
  );
}

function parseMs(v: unknown): number | null {
  const s = String(v || '').trim();
  if (!s) return null;
  const iso = s.includes('T') ? s : s.replace(' ', 'T') + 'Z';
  const ms = Date.parse(iso);
  return Number.isFinite(ms) ? ms : null;
}

function hasOpenAfterSale(db: DatabaseClient, orderId: number): boolean {
  return !!db.get('SELECT id FROM after_sales WHERE order_id = ? AND status = 1', [orderId]);
}

function unlockReady(db: DatabaseClient, order: Row, now: number): boolean {
  if (hasOpenAfterSale(db, num(order.id))) return false;
  const st = num(order.status);
  if (st === 50 || st === 60) return false;
  let receipt = parseMs(order.confirm_receipt_at);
  if (receipt === null) {
    const shipped = parseMs(order.shipped_at);
    const autoDays = getSettingInt(db, 'auto_confirm_receipt_days', 7);
    if (shipped !== null && st >= 30 && now >= shipped + autoDays * 86400000) {
      const at = new Date(shipped + autoDays * 86400000).toISOString().slice(0, 19).replace('T', ' ');
      db.run("UPDATE orders SET confirm_receipt_at = ? WHERE id = ? AND confirm_receipt_at = ''", [at, num(order.id)]);
      awardOrderMembershipRewards(db, num(order.id));
      receipt = shipped + autoDays * 86400000;
    }
  }
  if (receipt === null && st === 40) receipt = parseMs(order.updated_at);
  if (receipt === null) return false;
  const presale =
    String(db.get<Row>('SELECT activity_type FROM activities WHERE id = ?', [num(order.activity_id)])?.activity_type || '') === 'presale';
  const windowDays = presale ? getSettingInt(db, 'presale_unfreeze_days', 3) : getSettingInt(db, 'aftersale_window_days', 0);
  return now >= receipt + windowDays * 86400000;
}

export interface UnfreezeResult {
  unlocked_count: number;
  unlocked_amount_fen: number;
  debt_offset_fen: number;
}

/** 到期解冻（单事务、条件更新保证并发/重复触发不重复入账） */
export function unfreezeDue(db: DatabaseClient, opts: { userId?: number; orderId?: number } = {}): UnfreezeResult {
  const out: UnfreezeResult = { unlocked_count: 0, unlocked_amount_fen: 0, debt_offset_fen: 0 };
  db.transaction(() => {
    const where = ["status = 'frozen'"];
    const params: number[] = [];
    if (opts.userId) {
      where.push('beneficiary_user_id = ?');
      params.push(opts.userId);
    }
    if (opts.orderId) {
      where.push('order_id = ?');
      params.push(opts.orderId);
    }
    const recs = db.all<Row>('SELECT * FROM wallet_freeze_records WHERE ' + where.join(' AND ') + ' ORDER BY id', params);
    const now = Date.now();
    for (const rec of recs) {
      if (num(rec.manual_pending) === 1) continue;
      const order = db.get<Row>('SELECT * FROM orders WHERE id = ?', [num(rec.order_id)]);
      if (!order) continue;
      if (!unlockReady(db, order, now)) continue;
      const net = Math.max(0, num(rec.amount_fen) - num(rec.reversed_amount_fen));
      const uid = num(rec.beneficiary_user_id);
      const acct = walletAccount(db, uid);
      const offset = Math.min(acct.debt_fen, net);
      const upd = db.run(
        "UPDATE wallet_freeze_records SET status = 'settleable', settleable_at = ?, debt_offset_fen = ?, updated_at = datetime('now') WHERE id = ? AND status = 'frozen'",
        [nowStr(), offset, num(rec.id)],
      );
      if (!upd.changes) continue;
      db.run(
        "UPDATE captain_wallet_accounts SET frozen_balance_fen = MAX(0, frozen_balance_fen - ?), debt_fen = debt_fen - ?, updated_at = datetime('now') WHERE user_id = ?",
        [net, offset, uid],
      );
      if (offset > 0) appendLedger(db, uid, 'debt_offset', String(rec.order_sn), 0, '解冻收益抵扣待追回欠款 ' + offset + ' 分');
      const credit = net - offset;
      if (credit > 0) {
        appendLedger(db, uid, String(rec.ledger_biz_type || 'order_income'), String(rec.order_sn), credit, '冻结收入解冻入账');
      }
      if (num(rec.commission_record_id) > 0) {
        db.run("UPDATE resell_commission_records SET status = 'settleable' WHERE id = ? AND status = 'frozen'", [num(rec.commission_record_id)]);
      }
      out.unlocked_count += 1;
      out.unlocked_amount_fen += net;
      out.debt_offset_fen += offset;
    }
  });
  return out;
}

/** 手动发放佣金：解除 manual_pending，满足解冻条件时立即解冻 */
export function releaseManualCommission(db: DatabaseClient, commissionRecordId: number): boolean {
  const fr = db.get<Row>('SELECT * FROM wallet_freeze_records WHERE commission_record_id = ?', [commissionRecordId]);
  if (!fr) return false;
  db.run("UPDATE wallet_freeze_records SET manual_pending = 0, updated_at = datetime('now') WHERE id = ?", [num(fr.id)]);
  unfreezeDue(db, { orderId: num(fr.order_id) });
  return true;
}

/** 退款时冲回某受益人该订单仍处于 frozen 的收入（直接减少冻结额，不动可用余额） */
export function reverseFrozenForOrder(
  db: DatabaseClient,
  orderId: number,
  beneficiary: number,
  amountFen: number,
  commissionRecordId?: number,
): { frozenReversed: number; remaining: number } {
  let remaining = amountFen;
  let frozenReversed = 0;
  const params: number[] = [orderId, beneficiary];
  let sql = "SELECT * FROM wallet_freeze_records WHERE order_id = ? AND beneficiary_user_id = ? AND status = 'frozen'";
  if (commissionRecordId !== undefined) {
    sql += ' AND commission_record_id = ?';
    params.push(commissionRecordId);
  } else {
    sql += ' AND commission_record_id = 0';
  }
  const recs = db.all<Row>(sql + ' ORDER BY id', params);
  for (const rec of recs) {
    if (remaining <= 0) break;
    const avail = Math.max(0, num(rec.amount_fen) - num(rec.reversed_amount_fen));
    const take = Math.min(avail, remaining);
    if (take <= 0) continue;
    const newRev = num(rec.reversed_amount_fen) + take;
    db.run("UPDATE wallet_freeze_records SET reversed_amount_fen = ?, status = ?, updated_at = datetime('now') WHERE id = ?", [
      newRev,
      newRev >= num(rec.amount_fen) ? 'reversed' : 'frozen',
      num(rec.id),
    ]);
    db.run(
      "UPDATE captain_wallet_accounts SET frozen_balance_fen = MAX(0, frozen_balance_fen - ?), updated_at = datetime('now') WHERE user_id = ?",
      [take, beneficiary],
    );
    frozenReversed += take;
    remaining -= take;
  }
  return { frozenReversed, remaining };
}

/** 从可用余额扣回；force=true 时余额不足部分记入 debt_fen（可用余额不为负） */
export function deductAvailableOrDebt(
  db: DatabaseClient,
  userId: number,
  amountFen: number,
  bizType: string,
  bizId: string,
  remark: string,
  force: boolean,
): { deducted: number; debt: number; insufficient: boolean } {
  if (amountFen <= 0) return { deducted: 0, debt: 0, insufficient: false };
  const bal = walletBalance(db, userId);
  if (bal >= amountFen) {
    appendLedger(db, userId, bizType, bizId, -amountFen, remark);
    return { deducted: amountFen, debt: 0, insufficient: false };
  }
  if (!force) {
    return { deducted: 0, debt: 0, insufficient: true };
  }
  const deducted = Math.max(0, bal);
  if (deducted > 0) appendLedger(db, userId, bizType, bizId, -deducted, remark);
  const debt = amountFen - deducted;
  ensureWalletAccount(db, userId);
  db.run("UPDATE captain_wallet_accounts SET debt_fen = debt_fen + ?, updated_at = datetime('now') WHERE user_id = ?", [debt, userId]);
  appendLedger(db, userId, 'debt_incur', bizId, 0, '平台强制退款产生待追回欠款 ' + debt + ' 分');
  return { deducted, debt, insufficient: false };
}

/** 提现打款确认后，按先进先出把 settleable 冻结记录标记 settled */
export function markSettledByWithdraw(db: DatabaseClient, userId: number, withdrawId: number, amountFen: number): void {
  let left = amountFen;
  const recs = db.all<Row>(
    "SELECT * FROM wallet_freeze_records WHERE beneficiary_user_id = ? AND status = 'settleable' ORDER BY id",
    [userId],
  );
  for (const rec of recs) {
    if (left <= 0) break;
    const net = Math.max(0, num(rec.amount_fen) - num(rec.reversed_amount_fen) - num(rec.debt_offset_fen));
    db.run(
      "UPDATE wallet_freeze_records SET status = 'settled', settled_at = ?, withdraw_id = ?, updated_at = datetime('now') WHERE id = ? AND status = 'settleable'",
      [nowStr(), withdrawId, num(rec.id)],
    );
    left -= net;
  }
}
