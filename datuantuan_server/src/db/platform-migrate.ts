import type { DatabaseClient } from './database.js';
import crypto from 'node:crypto';

/** 安全补列：仅当列不存在时 ALTER TABLE ADD COLUMN（SQLite 幂等迁移） */
export function addColumnIfMissing(db: DatabaseClient, table: string, column: string, ddl: string): void {
  const exists = db.get<{ name: string }>(
    "SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?",
    [table],
  );
  if (!exists) return;
  const cols = db.all<{ name: string }>(`PRAGMA table_info(${table})`);
  if (!cols.some((c) => c.name === column)) {
    db.run(`ALTER TABLE ${table} ADD COLUMN ${column} ${ddl}`);
  }
}

const SESSIONS_DDL = `CREATE TABLE IF NOT EXISTS platform_admin_sessions (
  token TEXT PRIMARY KEY,
  admin_id INTEGER NOT NULL DEFAULT 0,
  user_id INTEGER NOT NULL DEFAULT 0,
  login_mode TEXT NOT NULL DEFAULT 'password',
  revoked INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at TEXT NOT NULL DEFAULT '',
  revoked_at TEXT NOT NULL DEFAULT ''
)`;

/** 平台端 v1：既有表增量列（PRD v1.0 §7 三/四/五、§8.3、§10.4） */
export function migratePlatformSchema(db: DatabaseClient): void {
  // goods：单表双轨 + source_type
  addColumnIfMissing(db, 'goods', 'source_type', "TEXT NOT NULL DEFAULT 'captain_self'");
  addColumnIfMissing(db, 'goods', 'supplier_id', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'goods', 'audit_status', "TEXT NOT NULL DEFAULT 'approved'");
  addColumnIfMissing(db, 'goods', 'audit_remark', "TEXT NOT NULL DEFAULT ''");
  addColumnIfMissing(db, 'goods', 'cost_price_fen', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'goods', 'min_price_fen', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'goods', 'low_stock_threshold', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'goods', 'allow_member_discount', 'INTEGER NOT NULL DEFAULT 1');
  addColumnIfMissing(db, 'goods', 'purchase_rule_type', "TEXT NOT NULL DEFAULT 'unlimited'");
  addColumnIfMissing(db, 'goods', 'purchase_rule_qty', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'goods', 'is_seckill', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'goods', 'seckill_end_at', "TEXT NOT NULL DEFAULT ''");

  // goods_categories：小程序展示样式（左右滑动 / 上下滑动）
  addColumnIfMissing(db, 'goods_categories', 'display_style', "TEXT NOT NULL DEFAULT 'vertical'");
  addColumnIfMissing(db, 'goods_categories', 'status', 'INTEGER NOT NULL DEFAULT 1');

  // activities：团购类型 / 帮卖属性 / 治理
  addColumnIfMissing(db, 'activities', 'activity_type', "TEXT NOT NULL DEFAULT 'normal'");
  addColumnIfMissing(db, 'activities', 'delivery_days', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'activities', 'parent_activity_id', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'activities', 'supply_captain_id', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'activities', 'resell_mode', "TEXT NOT NULL DEFAULT 'none'");
  addColumnIfMissing(db, 'activities', 'is_supply_source', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'activities', 'sync_parent_updates', 'INTEGER NOT NULL DEFAULT 1');
  addColumnIfMissing(db, 'activities', 'privacy_display_mode', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'activities', 'is_pinned', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'activities', 'audit_status', "TEXT NOT NULL DEFAULT 'approved'");
  addColumnIfMissing(db, 'activities', 'is_deleted', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'activities', 'refund_policy', "TEXT NOT NULL DEFAULT 'anytime'");

  // orders：帮卖归属、营销金额、确认收货与解冻
  addColumnIfMissing(db, 'orders', 'supply_captain_id', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'orders', 'resell_captain_id', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'orders', 'referrer_captain_id', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'orders', 'resell_mode', "TEXT NOT NULL DEFAULT 'none'");
  addColumnIfMissing(db, 'orders', 'coupon_amount_fen', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'orders', 'full_reduction_fen', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'orders', 'member_discount_bp', 'INTEGER NOT NULL DEFAULT 10000');
  addColumnIfMissing(db, 'orders', 'cost_amount_fen', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'orders', 'pay_channel', "TEXT NOT NULL DEFAULT 'wechat'");
  addColumnIfMissing(db, 'orders', 'channel_fee_fen', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'orders', 'confirm_receipt_at', "TEXT NOT NULL DEFAULT ''");
  addColumnIfMissing(db, 'orders', 'settlement_unlock_at', "TEXT NOT NULL DEFAULT ''");
  addColumnIfMissing(db, 'orders', 'buyer_refund_apply_count', 'INTEGER NOT NULL DEFAULT 0');

  // after_sales：cancel_and_refund vs refund_only、双签与佣金回退
  addColumnIfMissing(db, 'after_sales', 'refund_mode', "TEXT NOT NULL DEFAULT 'refund_only'");
  addColumnIfMissing(db, 'after_sales', 'applicant_type', "TEXT NOT NULL DEFAULT 'buyer'");
  addColumnIfMissing(db, 'after_sales', 'supply_audit_status', "TEXT NOT NULL DEFAULT 'pending'");
  addColumnIfMissing(db, 'after_sales', 'resell_audit_status', "TEXT NOT NULL DEFAULT 'na'");
  addColumnIfMissing(db, 'after_sales', 'commission_clawback_status', "TEXT NOT NULL DEFAULT 'na'");
  addColumnIfMissing(db, 'after_sales', 'stock_restored', 'INTEGER NOT NULL DEFAULT 0');

  // order_verifications：分次核销 + 反向核销锁
  addColumnIfMissing(db, 'order_verifications', 'goods_title', "TEXT NOT NULL DEFAULT ''");
  addColumnIfMissing(db, 'order_verifications', 'code_type', "TEXT NOT NULL DEFAULT 'activity'");
  addColumnIfMissing(db, 'order_verifications', 'required_times', 'INTEGER NOT NULL DEFAULT 1');
  addColumnIfMissing(db, 'order_verifications', 'verified_times', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'order_verifications', 'reverse_status', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'order_verifications', 'reversed_at', "TEXT NOT NULL DEFAULT ''");
  addColumnIfMissing(db, 'order_verifications', 'reversed_by', "TEXT NOT NULL DEFAULT ''");
  addColumnIfMissing(db, 'order_verifications', 'verify_logs_json', "TEXT NOT NULL DEFAULT '[]'");

  // supplier_settlements：3 态 + 异常冻结 + 手续费/补贴
  addColumnIfMissing(db, 'supplier_settlements', 'captain_id', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'supplier_settlements', 'purchase_order_count', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'supplier_settlements', 'settlement_mode', "TEXT NOT NULL DEFAULT 'pay_before_ship'");
  addColumnIfMissing(db, 'supplier_settlements', 'settle_status', "TEXT NOT NULL DEFAULT 'pending'");
  addColumnIfMissing(db, 'supplier_settlements', 'pay_channel', "TEXT NOT NULL DEFAULT ''");
  addColumnIfMissing(db, 'supplier_settlements', 'fee_fen', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'supplier_settlements', 'platform_subsidy_fen', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'supplier_settlements', 'freeze_reason', "TEXT NOT NULL DEFAULT ''");
  addColumnIfMissing(db, 'supplier_settlements', 'paid_by_user_id', 'INTEGER NOT NULL DEFAULT 0');
  addColumnIfMissing(db, 'supplier_settlements', 'paid_at', "TEXT NOT NULL DEFAULT ''");

  // platform_admin_users：平台端账密登录密码哈希（既有库无损补列）
  addColumnIfMissing(db, 'platform_admin_users', 'password_hash', "TEXT NOT NULL DEFAULT ''");

  // platform_admin_sessions：平台端独立 token 会话（重启不丢、支持退出注销）
  db.run(SESSIONS_DDL);
  db.run('CREATE INDEX IF NOT EXISTS idx_platform_admin_sessions_user ON platform_admin_sessions (user_id)');

  db.run(
    "UPDATE order_verifications SET verified_times = required_times WHERE status = 1 AND verified_times = 0",
  );
  db.run("UPDATE supplier_settlements SET settle_status = 'settled' WHERE status = 2 AND settle_status = 'pending'");
}

/** 团员改地址审核：规则表与申请单（既有库幂等建表） */
export function migrateAddressAuditSchema(db: DatabaseClient): void {
  db.run(`CREATE TABLE IF NOT EXISTS captain_address_audit_rules (
    captain_id INTEGER PRIMARY KEY,
    rule INTEGER NOT NULL DEFAULT 2,
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS order_address_change_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    request_sn TEXT NOT NULL UNIQUE,
    order_id INTEGER NOT NULL,
    captain_id INTEGER NOT NULL,
    buyer_id INTEGER NOT NULL,
    status INTEGER NOT NULL DEFAULT 0,
    before_receiver_name TEXT NOT NULL DEFAULT '',
    before_receiver_phone TEXT NOT NULL DEFAULT '',
    before_receiver_address TEXT NOT NULL DEFAULT '',
    after_receiver_name TEXT NOT NULL DEFAULT '',
    after_receiver_phone TEXT NOT NULL DEFAULT '',
    after_receiver_address TEXT NOT NULL DEFAULT '',
    after_province TEXT NOT NULL DEFAULT '',
    after_city TEXT NOT NULL DEFAULT '',
    after_district TEXT NOT NULL DEFAULT '',
    after_detail TEXT NOT NULL DEFAULT '',
    remark TEXT NOT NULL DEFAULT '',
    reject_reason TEXT NOT NULL DEFAULT '',
    reviewed_by INTEGER NOT NULL DEFAULT 0,
    reviewed_at TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  db.run('CREATE INDEX IF NOT EXISTS idx_addr_change_captain_status ON order_address_change_requests (captain_id, status, id DESC)');
  db.run('CREATE INDEX IF NOT EXISTS idx_addr_change_order ON order_address_change_requests (order_id, status)');
  db.run('CREATE INDEX IF NOT EXISTS idx_addr_change_buyer ON order_address_change_requests (buyer_id, id DESC)');
}

/** 上线前 P0 资金与支付闭环 + 安全加固：增量迁移（只新增表/列，不改既有字段含义） */
export function migrateLaunchHardening(db: DatabaseClient): void {
  db.run(`CREATE TABLE IF NOT EXISTS captain_wallet_accounts (
    user_id INTEGER PRIMARY KEY,
    frozen_balance_fen INTEGER NOT NULL DEFAULT 0,
    debt_fen INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL DEFAULT ''
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS wallet_freeze_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL DEFAULT 0,
    order_sn TEXT NOT NULL DEFAULT '',
    beneficiary_user_id INTEGER NOT NULL,
    income_kind TEXT NOT NULL,
    commission_record_id INTEGER NOT NULL DEFAULT 0,
    amount_fen INTEGER NOT NULL DEFAULT 0,
    reversed_amount_fen INTEGER NOT NULL DEFAULT 0,
    debt_offset_fen INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'frozen',
    manual_pending INTEGER NOT NULL DEFAULT 0,
    ledger_biz_type TEXT NOT NULL DEFAULT '',
    unlock_due_at TEXT NOT NULL DEFAULT '',
    settleable_at TEXT NOT NULL DEFAULT '',
    settled_at TEXT NOT NULL DEFAULT '',
    withdraw_id INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  db.run('CREATE INDEX IF NOT EXISTS idx_wallet_freeze_benef ON wallet_freeze_records (beneficiary_user_id, status)');
  db.run('CREATE INDEX IF NOT EXISTS idx_wallet_freeze_order ON wallet_freeze_records (order_id)');

  addColumnIfMissing(db, 'orders', 'completed_at', "TEXT NOT NULL DEFAULT ''");

  for (const [col, ddl] of [
    ['status_code', "TEXT NOT NULL DEFAULT ''"],
    ['reviewed_by', 'INTEGER NOT NULL DEFAULT 0'],
    ['reviewed_at', "TEXT NOT NULL DEFAULT ''"],
    ['review_remark', "TEXT NOT NULL DEFAULT ''"],
    ['payout_by', 'INTEGER NOT NULL DEFAULT 0'],
    ['payout_at', "TEXT NOT NULL DEFAULT ''"],
    ['payout_ref', "TEXT NOT NULL DEFAULT ''"],
    ['closed_by', 'INTEGER NOT NULL DEFAULT 0'],
    ['closed_at', "TEXT NOT NULL DEFAULT ''"],
    ['close_reason', "TEXT NOT NULL DEFAULT ''"],
    ['cancelled_at', "TEXT NOT NULL DEFAULT ''"],
    ['refunded_at', "TEXT NOT NULL DEFAULT ''"],
    ['fail_reason', "TEXT NOT NULL DEFAULT ''"],
  ] as Array<[string, string]>) {
    addColumnIfMissing(db, 'withdraw_records', col, ddl);
  }
  // 历史提现单状态回填（仅回填空 status_code，不自动补退历史驳回单）
  db.run("UPDATE withdraw_records SET status_code = 'pending' WHERE status_code = '' AND status = 1");
  db.run("UPDATE withdraw_records SET status_code = 'paid' WHERE status_code = '' AND status = 2");
  db.run("UPDATE withdraw_records SET status_code = 'rejected' WHERE status_code = '' AND status = 3");

  db.run(`CREATE TABLE IF NOT EXISTS payment_merchant_configs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    mch_id TEXT NOT NULL DEFAULT '',
    appid TEXT NOT NULL DEFAULT '',
    serial_no TEXT NOT NULL DEFAULT '',
    platform_serial_no TEXT NOT NULL DEFAULT '',
    notify_url TEXT NOT NULL DEFAULT '',
    refund_notify_url TEXT NOT NULL DEFAULT '',
    mode TEXT NOT NULL DEFAULT 'mock',
    api_v3_key_configured INTEGER NOT NULL DEFAULT 0,
    private_key_configured INTEGER NOT NULL DEFAULT 0,
    platform_cert_configured INTEGER NOT NULL DEFAULT 0,
    enabled INTEGER NOT NULL DEFAULT 1,
    updated_by INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL DEFAULT ''
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS payment_orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    out_trade_no TEXT NOT NULL UNIQUE,
    order_id INTEGER NOT NULL DEFAULT 0,
    order_sn TEXT NOT NULL DEFAULT '',
    transaction_id TEXT NOT NULL DEFAULT '',
    payer_openid TEXT NOT NULL DEFAULT '',
    amount_fen INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'created',
    mode TEXT NOT NULL DEFAULT 'mock',
    prepay_id TEXT NOT NULL DEFAULT '',
    paid_at TEXT NOT NULL DEFAULT '',
    notify_raw_digest TEXT NOT NULL DEFAULT '',
    settlement_json TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS payment_refunds (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    out_refund_no TEXT NOT NULL UNIQUE,
    payment_order_id INTEGER NOT NULL DEFAULT 0,
    out_trade_no TEXT NOT NULL DEFAULT '',
    refund_id TEXT NOT NULL DEFAULT '',
    order_id INTEGER NOT NULL DEFAULT 0,
    after_sale_id INTEGER NOT NULL DEFAULT 0,
    refund_amount_fen INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'created',
    reason TEXT NOT NULL DEFAULT '',
    success_at TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS payment_notify_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    event_id TEXT NOT NULL UNIQUE,
    notify_type TEXT NOT NULL DEFAULT 'transaction',
    out_trade_no TEXT NOT NULL DEFAULT '',
    out_refund_no TEXT NOT NULL DEFAULT '',
    signature_ok INTEGER NOT NULL DEFAULT 0,
    process_status TEXT NOT NULL DEFAULT '',
    body_digest TEXT NOT NULL DEFAULT '',
    received_at TEXT NOT NULL DEFAULT (datetime('now')),
    processed_at TEXT NOT NULL DEFAULT ''
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS payment_reconcile_batches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    bill_date TEXT NOT NULL DEFAULT '',
    bill_type TEXT NOT NULL DEFAULT 'all',
    source TEXT NOT NULL DEFAULT 'import',
    mode TEXT NOT NULL DEFAULT 'mock',
    total_count INTEGER NOT NULL DEFAULT 0,
    matched_count INTEGER NOT NULL DEFAULT 0,
    diff_count INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'done',
    created_by INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS payment_reconcile_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    batch_id INTEGER NOT NULL,
    out_trade_no TEXT NOT NULL DEFAULT '',
    transaction_id TEXT NOT NULL DEFAULT '',
    out_refund_no TEXT NOT NULL DEFAULT '',
    channel_amount_fen INTEGER NOT NULL DEFAULT 0,
    channel_refund_fen INTEGER NOT NULL DEFAULT 0,
    platform_amount_fen INTEGER NOT NULL DEFAULT 0,
    platform_refund_fen INTEGER NOT NULL DEFAULT 0,
    diff_type TEXT NOT NULL DEFAULT 'matched',
    handled INTEGER NOT NULL DEFAULT 0,
    handle_remark TEXT NOT NULL DEFAULT ''
  )`);
  db.run('CREATE INDEX IF NOT EXISTS idx_payment_reconcile_items_batch ON payment_reconcile_items (batch_id, diff_type)');

  db.run(`CREATE TABLE IF NOT EXISTS auth_token_revocations (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL DEFAULT 0,
    expires_at TEXT NOT NULL DEFAULT '',
    revoked_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS idempotency_keys (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    scope TEXT NOT NULL,
    key TEXT NOT NULL,
    user_id INTEGER NOT NULL DEFAULT 0,
    response_json TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE(scope, key, user_id)
  )`);

  addColumnIfMissing(db, 'platform_admin_users', 'must_change_password', 'INTEGER NOT NULL DEFAULT 0');

  // 平台会话 token 明文 → sha256 摘要（已是 64 位 hex 摘要的行跳过）
  const sessions = db.all<{ token: string }>('SELECT token FROM platform_admin_sessions');
  for (const s of sessions) {
    const t = String(s.token);
    if (/^[0-9a-f]{64}$/.test(t)) continue;
    const h = crypto.createHash('sha256').update(t).digest('hex');
    db.run('UPDATE platform_admin_sessions SET token = ? WHERE token = ?', [h, t]);
  }

  // 存量钱包账户补行（历史收入已实时入账，不追溯冻结）
  db.run(
    "INSERT OR IGNORE INTO captain_wallet_accounts (user_id, frozen_balance_fen, debt_fen, updated_at) SELECT DISTINCT user_id, 0, 0, datetime('now') FROM wallet_ledgers",
  );

  migrateAddressAuditSchema(db);

  for (const [k, v, t, d] of [
    ['commission_freeze_enabled', '1', 'bool', '佣金/收入冻结账期开关（仅影响新订单）'],
    ['aftersale_window_days', '0', 'int', '确认收货后继续冻结的售后期天数'],
  ] as Array<[string, string, string, string]>) {
    db.run('INSERT OR IGNORE INTO platform_settings (key, value, value_type, description) VALUES (?, ?, ?, ?)', [k, v, t, d]);
  }
}
