import crypto from 'node:crypto';
import fs from 'node:fs';
import type { DatabaseClient } from '../db/database.js';
import { creditIncome, freezeEnabled } from './wallet-freeze.js';
import { nowStr } from './commission.js';

type Row = Record<string, unknown>;

export function paymentMode(db: DatabaseClient): string {
  const row = db.get<Row>('SELECT mode FROM payment_merchant_configs ORDER BY id LIMIT 1');
  const mode = String(row?.mode || 'mock');
  return mode === 'live' || mode === 'sandbox' ? mode : 'mock';
}

export function ensureMerchantConfig(db: DatabaseClient): Row {
  let row = db.get<Row>('SELECT * FROM payment_merchant_configs ORDER BY id LIMIT 1');
  if (!row) {
    db.run("INSERT INTO payment_merchant_configs (mode, enabled, updated_at) VALUES ('mock', 1, datetime('now'))");
    row = db.get<Row>('SELECT * FROM payment_merchant_configs ORDER BY id LIMIT 1');
  }
  return row!;
}

function readSecretFile(p: string | undefined): string {
  if (!p) return '';
  try {
    return fs.readFileSync(p, 'utf8');
  } catch {
    return '';
  }
}

export function wxpaySecrets() {
  const apiV3 = process.env.WXPAY_API_V3_KEY || '';
  const privateKey = process.env.WXPAY_MCH_PRIVATE_KEY || readSecretFile(process.env.WXPAY_MCH_PRIVATE_KEY_PATH);
  const platformCert =
    process.env.WXPAY_PLATFORM_CERT || process.env.WXPAY_PLATFORM_PUBLIC_KEY || readSecretFile(process.env.WXPAY_PLATFORM_CERT_PATH);
  return { apiV3, privateKey, platformCert };
}

export function merchantConfigView(db: DatabaseClient): Row {
  const c = ensureMerchantConfig(db);
  const s = wxpaySecrets();
  return {
    mch_id: c.mch_id,
    appid: c.appid,
    serial_no: c.serial_no,
    platform_serial_no: c.platform_serial_no,
    notify_url: c.notify_url,
    refund_notify_url: c.refund_notify_url,
    mode: c.mode,
    enabled: Number(c.enabled) === 1,
    api_v3_key_configured: !!s.apiV3,
    private_key_configured: !!s.privateKey,
    platform_cert_configured: !!s.platformCert,
    api_v3_key_mask: s.apiV3 ? '****' : '',
    private_key_mask: s.privateKey ? '****' : '',
    platform_cert_mask: s.platformCert ? '****' : '',
  };
}

export function digest(body: string): string {
  return crypto.createHash('sha256').update(body).digest('hex');
}

/** 支付成功后把业务订单置为已支付并生成冻结/入账收入（仅首次，调用方须在事务内） */
export function settlePaidOrder(db: DatabaseClient, orderId: number): void {
  const order = db.get<Row>('SELECT * FROM orders WHERE id = ?', [orderId]);
  if (!order) return;
  if (Number(order.status) !== 10) return;
  const upd = db.run(
    "UPDATE orders SET status = 20, paid_amount_fen = CASE WHEN paid_amount_fen <= 0 THEN total_amount_fen ELSE paid_amount_fen END, paid_at = ?, updated_at = datetime('now') WHERE id = ? AND status = 10",
    [nowStr(), orderId],
  );
  if (!upd.changes) return;
  const settledAmt = Number(order.paid_amount_fen || order.total_amount_fen || 0);
  if (Number(order.activity_id || 0) > 0) {
    db.run(
      "UPDATE activities SET order_count = order_count + 1, gmv_fen = gmv_fen + ?, updated_at = datetime('now') WHERE id = ?",
      [settledAmt, Number(order.activity_id)],
    );
  }
  const sn = String(order.order_sn);
  const pay = db.get<Row>('SELECT settlement_json FROM payment_orders WHERE order_id = ? ORDER BY id DESC LIMIT 1', [orderId]);
  let plan: Row = {};
  try {
    plan = JSON.parse(String(pay?.settlement_json || '{}')) as Row;
  } catch {
    plan = {};
  }
  const frozen = freezeEnabled(db);
  if (String(plan.kind) === 'legacy') {
    creditIncome(db, {
      userId: Number(plan.captain_id || order.captain_id),
      orderId,
      orderSn: sn,
      incomeKind: 'self_order_income',
      amountFen: Number(plan.amount_fen || order.paid_amount_fen),
      bizType: 'order_income',
      remark: '团购订单入账',
    });
    return;
  }
  const recs = db.all<Row>('SELECT * FROM resell_commission_records WHERE order_id = ?', [orderId]);
  for (const rc of recs) {
    const kind = String(rc.commission_kind);
    const manual = String(rc.status) === 'pending_manual';
    if (!manual && frozen) {
      db.run("UPDATE resell_commission_records SET status = 'frozen', settled_at = '' WHERE id = ? AND status = 'settled'", [Number(rc.id)]);
    }
    creditIncome(db, {
      userId: Number(rc.beneficiary_user_id),
      orderId,
      orderSn: sn,
      incomeKind: kind === 'exclusive_bonus' ? 'exclusive_bonus' : kind === 'referral_bonus' ? 'referral_bonus' : 'resell_commission',
      commissionRecordId: Number(rc.id),
      amountFen: Number(rc.amount_fen),
      bizType: kind === 'referral_bonus' ? 'referral_bonus' : 'commission_income',
      remark: '支付成功佣金入账',
      manualPending: manual,
    });
  }
  if (plan.reseller) {
    creditIncome(db, {
      userId: Number(plan.supply_id || order.supply_captain_id),
      orderId,
      orderSn: sn,
      incomeKind: 'supply_income',
      amountFen: Number(plan.supply_income_fen || 0),
      bizType: 'resell_income',
      remark: '帮卖订单供货收入',
    });
  } else {
    creditIncome(db, {
      userId: Number(plan.captain_id || order.captain_id),
      orderId,
      orderSn: sn,
      incomeKind: 'self_order_income',
      amountFen: Number(plan.self_income_fen || order.paid_amount_fen),
      bizType: 'order_income',
      remark: '自卖订单收入',
    });
  }
}
