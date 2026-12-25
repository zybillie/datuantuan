import type { DatabaseClient } from './database.js';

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
