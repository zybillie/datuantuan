-- 大团团统一核心库表（14 张表）

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  openid TEXT UNIQUE,
  unionid TEXT DEFAULT '',
  role TEXT NOT NULL DEFAULT 'member', -- captain | member | supplier | admin
  nickname TEXT NOT NULL DEFAULT '',
  avatar_url TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  real_name TEXT NOT NULL DEFAULT '',
  shop_name TEXT NOT NULL DEFAULT '',
  status INTEGER NOT NULL DEFAULT 1, -- 1=active, 0=disabled
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS goods_categories (
  id INTEGER NOT NULL,
  source TEXT NOT NULL, -- pc | supplier
  parent_id INTEGER NOT NULL DEFAULT 0,
  level INTEGER NOT NULL DEFAULT 1,
  name TEXT NOT NULL,
  main_category_name TEXT NOT NULL DEFAULT '',
  leaf INTEGER NOT NULL DEFAULT 0,
  properties_json TEXT NOT NULL DEFAULT '[]',
  sort_order INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (source, id)
);
CREATE INDEX IF NOT EXISTS idx_goods_categories_parent ON goods_categories (source, parent_id);
CREATE INDEX IF NOT EXISTS idx_goods_categories_name ON goods_categories (source, name);

CREATE TABLE IF NOT EXISTS goods_library_categories (
  id INTEGER PRIMARY KEY,
  captain_id INTEGER NOT NULL DEFAULT 1,
  name TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_sys_default INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS goods (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL DEFAULT 1,
  library_category_id INTEGER DEFAULT NULL,
  platform_category_id INTEGER DEFAULT NULL,
  platform_category_path TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  cover_url TEXT NOT NULL DEFAULT '',
  images_json TEXT NOT NULL DEFAULT '[]',
  price_fen INTEGER NOT NULL DEFAULT 0,
  original_price_fen INTEGER NOT NULL DEFAULT 0,
  stock INTEGER NOT NULL DEFAULT 0,
  sales_count INTEGER NOT NULL DEFAULT 0,
  status INTEGER NOT NULL DEFAULT 1, -- 1=on_sale, 2=off_sale, 3=deleted
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_goods_captain_status ON goods (captain_id, status);

CREATE TABLE IF NOT EXISTS goods_skus (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  goods_id INTEGER NOT NULL,
  sku_name TEXT NOT NULL,
  price_fen INTEGER NOT NULL DEFAULT 0,
  stock INTEGER NOT NULL DEFAULT 0,
  sku_code TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_goods_skus_goods ON goods_skus (goods_id);

CREATE TABLE IF NOT EXISTS activities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL DEFAULT 1,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  cover_url TEXT NOT NULL DEFAULT '',
  status INTEGER NOT NULL DEFAULT 1, -- 1=ongoing, 2=ended, 3=draft
  start_time TEXT NOT NULL DEFAULT (datetime('now')),
  end_time TEXT NOT NULL DEFAULT '',
  order_count INTEGER NOT NULL DEFAULT 0,
  gmv_fen INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS activity_goods (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  activity_id INTEGER NOT NULL,
  goods_id INTEGER NOT NULL,
  price_fen INTEGER NOT NULL DEFAULT 0,
  limit_per_user INTEGER NOT NULL DEFAULT 0,
  stock INTEGER NOT NULL DEFAULT 0,
  sold_count INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_activity_goods_act ON activity_goods (activity_id);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_sn TEXT NOT NULL UNIQUE,
  activity_id INTEGER DEFAULT NULL,
  captain_id INTEGER NOT NULL DEFAULT 1,
  buyer_id INTEGER NOT NULL,
  buyer_nickname TEXT NOT NULL DEFAULT '',
  buyer_phone TEXT NOT NULL DEFAULT '',
  receiver_name TEXT NOT NULL DEFAULT '',
  receiver_phone TEXT NOT NULL DEFAULT '',
  receiver_address TEXT NOT NULL DEFAULT '',
  total_amount_fen INTEGER NOT NULL DEFAULT 0,
  paid_amount_fen INTEGER NOT NULL DEFAULT 0,
  refund_amount_fen INTEGER NOT NULL DEFAULT 0,
  status INTEGER NOT NULL DEFAULT 20, -- 10=unpaid, 20=paid_pending_ship, 30=shipped, 40=completed, 50=cancelled, 60=refunded
  express_company TEXT NOT NULL DEFAULT '',
  express_no TEXT NOT NULL DEFAULT '',
  remark TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  paid_at TEXT NOT NULL DEFAULT '',
  shipped_at TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_orders_captain_status ON orders (captain_id, status);
CREATE INDEX IF NOT EXISTS idx_orders_buyer ON orders (buyer_id);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  goods_id INTEGER NOT NULL,
  sku_id INTEGER DEFAULT NULL,
  goods_title TEXT NOT NULL,
  sku_name TEXT NOT NULL DEFAULT '',
  price_fen INTEGER NOT NULL DEFAULT 0,
  quantity INTEGER NOT NULL DEFAULT 1,
  subtotal_fen INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items (order_id);

CREATE TABLE IF NOT EXISTS after_sales (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  after_sale_sn TEXT NOT NULL UNIQUE,
  order_id INTEGER NOT NULL,
  buyer_id INTEGER NOT NULL,
  type INTEGER NOT NULL DEFAULT 1, -- 1=refund_only, 2=return_refund
  reason TEXT NOT NULL DEFAULT '',
  amount_fen INTEGER NOT NULL DEFAULT 0,
  status INTEGER NOT NULL DEFAULT 1, -- 1=pending, 2=approved, 3=rejected, 4=completed
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS wallet_ledgers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  biz_type TEXT NOT NULL, -- order_income | tech_service_fee | refund_deduct | withdraw
  biz_id TEXT NOT NULL DEFAULT '',
  amount_fen INTEGER NOT NULL, -- positive for credit, negative for debit
  balance_after_fen INTEGER NOT NULL,
  remark TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_wallet_ledgers_user ON wallet_ledgers (user_id, id DESC);

CREATE TABLE IF NOT EXISTS withdraw_records (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  withdraw_sn TEXT NOT NULL UNIQUE,
  user_id INTEGER NOT NULL,
  amount_fen INTEGER NOT NULL,
  channel TEXT NOT NULL DEFAULT 'wechat_change',
  account_name TEXT NOT NULL DEFAULT '',
  status INTEGER NOT NULL DEFAULT 1, -- 1=pending, 2=paid, 3=rejected
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS supplier_goods (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  supplier_id INTEGER NOT NULL DEFAULT 1,
  category_id INTEGER NOT NULL DEFAULT 0,
  title TEXT NOT NULL,
  cover_url TEXT NOT NULL DEFAULT '',
  supply_price_fen INTEGER NOT NULL DEFAULT 0,
  retail_price_fen INTEGER NOT NULL DEFAULT 0,
  stock INTEGER NOT NULL DEFAULT 0,
  properties_json TEXT NOT NULL DEFAULT '[]',
  audit_status INTEGER NOT NULL DEFAULT 1, -- 1=pending, 2=approved, 3=rejected
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS supplier_settlements (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  settlement_sn TEXT NOT NULL UNIQUE,
  supplier_id INTEGER NOT NULL DEFAULT 1,
  period_start TEXT NOT NULL DEFAULT '',
  period_end TEXT NOT NULL DEFAULT '',
  order_count INTEGER NOT NULL DEFAULT 0,
  amount_fen INTEGER NOT NULL DEFAULT 0,
  status INTEGER NOT NULL DEFAULT 1, -- 1=pending, 2=settled
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS captain_follows (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  follower_id INTEGER NOT NULL,
  captain_id INTEGER NOT NULL,
  visit_count INTEGER NOT NULL DEFAULT 1,
  last_visit_at TEXT NOT NULL DEFAULT (datetime('now')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (follower_id, captain_id)
);
CREATE INDEX IF NOT EXISTS idx_captain_follows_follower ON captain_follows (follower_id, last_visit_at DESC);
CREATE INDEX IF NOT EXISTS idx_captain_follows_captain ON captain_follows (captain_id);

CREATE TABLE IF NOT EXISTS user_addresses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  receiver_name TEXT NOT NULL,
  receiver_phone TEXT NOT NULL,
  province TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL DEFAULT '',
  district TEXT NOT NULL DEFAULT '',
  detail_address TEXT NOT NULL,
  is_default INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_user_addresses_user ON user_addresses (user_id, is_default DESC, id DESC);

CREATE TABLE IF NOT EXISTS pickup_points (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL DEFAULT 1,
  name TEXT NOT NULL,
  contact_name TEXT NOT NULL DEFAULT '',
  contact_phone TEXT NOT NULL DEFAULT '',
  province TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL DEFAULT '',
  district TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL,
  business_hours TEXT NOT NULL DEFAULT '09:00-21:00',
  status INTEGER NOT NULL DEFAULT 1, -- 1=active, 0=disabled
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_pickup_points_captain ON pickup_points (captain_id, status, id DESC);

CREATE TABLE IF NOT EXISTS violations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  violation_sn TEXT NOT NULL UNIQUE,
  captain_id INTEGER NOT NULL DEFAULT 1,
  type TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  reason TEXT NOT NULL DEFAULT '',
  penalty TEXT NOT NULL DEFAULT '',
  status INTEGER NOT NULL DEFAULT 1, -- 1=pending/appealable, 2=appealing, 3=appeal_approved, 4=appeal_rejected
  appeal_reason TEXT NOT NULL DEFAULT '',
  appeal_evidence_json TEXT NOT NULL DEFAULT '[]',
  appealed_at TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_violations_captain ON violations (captain_id, status, id DESC);

CREATE TABLE IF NOT EXISTS shop_profiles (
  captain_id INTEGER PRIMARY KEY,
  shop_name TEXT NOT NULL DEFAULT '',
  intro TEXT NOT NULL DEFAULT '',
  logo_url TEXT NOT NULL DEFAULT '',
  service_phone TEXT NOT NULL DEFAULT '',
  service_wechat TEXT NOT NULL DEFAULT '',
  license_type TEXT NOT NULL DEFAULT '企业营业执照',
  license_no TEXT NOT NULL DEFAULT '',
  license_image_url TEXT NOT NULL DEFAULT '',
  food_license_image_url TEXT NOT NULL DEFAULT '',
  license_status INTEGER NOT NULL DEFAULT 2, -- 0=unsubmitted, 1=pending, 2=verified, 3=rejected
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS distribution_routes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL DEFAULT 1,
  name TEXT NOT NULL,
  driver_name TEXT NOT NULL DEFAULT '',
  driver_phone TEXT NOT NULL DEFAULT '',
  vehicle_no TEXT NOT NULL DEFAULT '',
  pickup_point_ids_json TEXT NOT NULL DEFAULT '[]',
  stops_json TEXT NOT NULL DEFAULT '[]',
  schedule_time TEXT NOT NULL DEFAULT '08:00',
  status INTEGER NOT NULL DEFAULT 1, -- 1=active, 0=disabled
  remark TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_distribution_routes_captain ON distribution_routes (captain_id, status, id DESC);

CREATE TABLE IF NOT EXISTS order_verifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  verify_code TEXT NOT NULL UNIQUE,
  order_id INTEGER NOT NULL,
  order_sn TEXT NOT NULL DEFAULT '',
  captain_id INTEGER NOT NULL DEFAULT 1,
  pickup_point_id INTEGER DEFAULT NULL,
  pickup_point_name TEXT NOT NULL DEFAULT '',
  buyer_nickname TEXT NOT NULL DEFAULT '',
  buyer_phone TEXT NOT NULL DEFAULT '',
  status INTEGER NOT NULL DEFAULT 0, -- 0=pending, 1=verified, 2=void
  operator_name TEXT NOT NULL DEFAULT '',
  verified_at TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_order_verifications_captain ON order_verifications (captain_id, status, id DESC);

CREATE TABLE IF NOT EXISTS batch_refund_tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  task_sn TEXT NOT NULL UNIQUE,
  captain_id INTEGER NOT NULL DEFAULT 1,
  operator_name TEXT NOT NULL DEFAULT '',
  reason TEXT NOT NULL DEFAULT '',
  total_count INTEGER NOT NULL DEFAULT 0,
  succeeded_count INTEGER NOT NULL DEFAULT 0,
  failed_count INTEGER NOT NULL DEFAULT 0,
  total_refund_fen INTEGER NOT NULL DEFAULT 0,
  status INTEGER NOT NULL DEFAULT 1, -- 1=completed, 2=partial_failed, 3=all_failed
  items_json TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_batch_refund_tasks_captain ON batch_refund_tasks (captain_id, id DESC);

CREATE TABLE IF NOT EXISTS supplier_return_addresses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  supplier_id INTEGER NOT NULL DEFAULT 1,
  receiver_name TEXT NOT NULL,
  receiver_phone TEXT NOT NULL,
  province TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL DEFAULT '',
  district TEXT NOT NULL DEFAULT '',
  detail_address TEXT NOT NULL,
  is_default INTEGER NOT NULL DEFAULT 0,
  remark TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_supplier_return_addresses_supplier ON supplier_return_addresses (supplier_id, is_default DESC, id DESC);

CREATE TABLE IF NOT EXISTS supplier_aftersale_settings (
  supplier_id INTEGER PRIMARY KEY,
  auto_approve_refund_only INTEGER NOT NULL DEFAULT 1,
  auto_approve_limit_fen INTEGER NOT NULL DEFAULT 5000,
  allow_buyer_return_days INTEGER NOT NULL DEFAULT 7,
  return_shipping_payer TEXT NOT NULL DEFAULT 'negotiate', -- buyer | supplier | negotiate
  auto_confirm_receive_days INTEGER NOT NULL DEFAULT 7,
  contact_name TEXT NOT NULL DEFAULT '',
  contact_phone TEXT NOT NULL DEFAULT '',
  remark TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- =====================================================================
-- 平台端 v1（平台总后台 + 帮卖/供货体系）增量表 —— PRD v1.0 §7 / §10 / §11
-- 既有表的增量列由 src/db/platform-migrate.ts 以 PRAGMA table_info 安全补列
-- =====================================================================

-- 第一层：平台侧 RBAC
CREATE TABLE IF NOT EXISTS platform_roles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE, -- super_admin | ops | finance | auditor | cs
  name TEXT NOT NULL,
  permissions_json TEXT NOT NULL DEFAULT '[]',
  status INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS platform_admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL UNIQUE,
  username TEXT NOT NULL UNIQUE,
  role_id INTEGER NOT NULL,
  status INTEGER NOT NULL DEFAULT 1, -- 1=active, 0=disabled
  password_hash TEXT NOT NULL DEFAULT '', -- scrypt$<salt>$<hash>（平台端账密登录）
  last_login_at TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 平台端独立登录会话（plt_ 前缀 token，持久化，支持退出注销）
CREATE TABLE IF NOT EXISTS platform_admin_sessions (
  token TEXT PRIMARY KEY,
  admin_id INTEGER NOT NULL DEFAULT 0,
  user_id INTEGER NOT NULL DEFAULT 0,
  login_mode TEXT NOT NULL DEFAULT 'password', -- password | quick | legacy
  revoked INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at TEXT NOT NULL DEFAULT '',
  revoked_at TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_platform_admin_sessions_user ON platform_admin_sessions (user_id);

-- 平台可配置系统参数（总工拍板 6 项默认值均落库于此）
CREATE TABLE IF NOT EXISTS platform_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  value_type TEXT NOT NULL DEFAULT 'string', -- string | int | number | bool | json
  description TEXT NOT NULL DEFAULT '',
  updated_by INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS platform_audit_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  admin_user_id INTEGER NOT NULL DEFAULT 0,
  action TEXT NOT NULL,
  target_type TEXT NOT NULL DEFAULT '',
  target_id TEXT NOT NULL DEFAULT '',
  detail_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_platform_audit_logs_admin ON platform_audit_logs (admin_user_id, id DESC);

-- 第二层：团长扩展档案与平台赋能开关
CREATE TABLE IF NOT EXISTS captain_profiles (
  user_id INTEGER PRIMARY KEY,
  is_supply_captain INTEGER NOT NULL DEFAULT 0,
  is_resell_captain INTEGER NOT NULL DEFAULT 0,
  group_id INTEGER NOT NULL DEFAULT 0,
  business_status TEXT NOT NULL DEFAULT 'active', -- active | paused | risk_frozen
  audit_status TEXT NOT NULL DEFAULT 'approved', -- pending | approved | disabled
  tier_level INTEGER NOT NULL DEFAULT 1,
  enable_pc_admin INTEGER NOT NULL DEFAULT 1,
  enable_self_goods INTEGER NOT NULL DEFAULT 1,
  enable_cost_price_visible INTEGER NOT NULL DEFAULT 0,
  enable_presale INTEGER NOT NULL DEFAULT 1,
  enable_shop_resell INTEGER NOT NULL DEFAULT 0,
  reputation_level TEXT NOT NULL DEFAULT 'none', -- none | silver | gold | platinum | black_gold
  fulfillment_score REAL NOT NULL DEFAULT 100,
  ship_72h_rate REAL NOT NULL DEFAULT 100,
  aftersale_rate REAL NOT NULL DEFAULT 0,
  self_gmv_fen INTEGER NOT NULL DEFAULT 0,
  resell_gmv_fen INTEGER NOT NULL DEFAULT 0,
  wechat_id TEXT NOT NULL DEFAULT '',
  ops_segment TEXT NOT NULL DEFAULT '',
  opened_at TEXT NOT NULL DEFAULT (datetime('now')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 第三层：团长管理员（6 项布尔开关）
CREATE TABLE IF NOT EXISTS captain_admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL,
  admin_user_id INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'active', -- invited | active | revoked
  invite_type TEXT NOT NULL DEFAULT 'member_select', -- member_select | wechat_card
  invite_code TEXT NOT NULL DEFAULT '',
  perm_home_manage INTEGER NOT NULL DEFAULT 0,
  perm_biz_data INTEGER NOT NULL DEFAULT 0,
  perm_order_manage INTEGER NOT NULL DEFAULT 0,
  perm_activity_manage INTEGER NOT NULL DEFAULT 0,
  perm_resell_data INTEGER NOT NULL DEFAULT 0,
  perm_group_manage INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (captain_id, admin_user_id)
);
CREATE INDEX IF NOT EXISTS idx_captain_admins_admin ON captain_admins (admin_user_id, status);

CREATE TABLE IF NOT EXISTS captain_admin_audit_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL,
  captain_admin_id INTEGER NOT NULL DEFAULT 0,
  actor_user_id INTEGER NOT NULL DEFAULT 0,
  action TEXT NOT NULL, -- invite | update_perms | revoke | denied_hard_isolation | denied_switch
  detail_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_captain_admin_audit ON captain_admin_audit_logs (captain_id, id DESC);

-- 帮卖分组与关系
CREATE TABLE IF NOT EXISTS resell_groups (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  supply_captain_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (supply_captain_id, name)
);

CREATE TABLE IF NOT EXISTS resell_relations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  supply_captain_id INTEGER NOT NULL,
  resell_captain_id INTEGER NOT NULL,
  group_id INTEGER NOT NULL DEFAULT 0,
  referrer_captain_id INTEGER NOT NULL DEFAULT 0,
  audit_status TEXT NOT NULL DEFAULT 'pending', -- pending | approved | rejected | blocked
  exclusive_commission_rate_bp INTEGER NOT NULL DEFAULT 0,
  exclusive_commission_fen INTEGER NOT NULL DEFAULT 0,
  ops_segment TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (supply_captain_id, resell_captain_id)
);
CREATE INDEX IF NOT EXISTS idx_resell_relations_resell ON resell_relations (resell_captain_id, audit_status);

CREATE TABLE IF NOT EXISTS supply_captain_settings (
  supply_captain_id INTEGER PRIMARY KEY,
  require_audit INTEGER NOT NULL DEFAULT 0,
  auto_audit_rule_json TEXT NOT NULL DEFAULT '{}',
  default_resell_mode TEXT NOT NULL DEFAULT 'copy',
  default_commission_type TEXT NOT NULL DEFAULT 'fixed',
  default_payout_mode TEXT NOT NULL DEFAULT 'realtime',
  referral_enabled INTEGER NOT NULL DEFAULT 0,
  referral_rate_bp INTEGER NOT NULL DEFAULT 0,
  shop_resell_enabled INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS activity_resell_configs (
  activity_id INTEGER PRIMARY KEY,
  resell_mode TEXT NOT NULL DEFAULT 'copy', -- copy | share
  commission_type TEXT NOT NULL DEFAULT 'fixed', -- fixed | free_pricing (share 禁止 free_pricing)
  commission_rate_bp INTEGER NOT NULL DEFAULT 0,
  commission_fixed_fen INTEGER NOT NULL DEFAULT 0,
  supply_cost_fen INTEGER NOT NULL DEFAULT 0,
  min_price_fen INTEGER NOT NULL DEFAULT 0,
  payout_mode TEXT NOT NULL DEFAULT 'realtime', -- realtime | manual
  allow_all_captains INTEGER NOT NULL DEFAULT 1,
  allowed_group_ids_json TEXT NOT NULL DEFAULT '[]',
  allow_partial_goods INTEGER NOT NULL DEFAULT 0,
  show_leaderboard INTEGER NOT NULL DEFAULT 0,
  allow_secondary_resell INTEGER NOT NULL DEFAULT 0,
  full_reduction_tiers_json TEXT NOT NULL DEFAULT '[]', -- 团满减最多 5 档 [{threshold_fen, reduce_fen}]
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 复制帮卖：复制团内商品的帮卖售价（自由定价）
CREATE TABLE IF NOT EXISTS resell_activity_goods (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  activity_id INTEGER NOT NULL,
  goods_id INTEGER NOT NULL,
  resell_price_fen INTEGER NOT NULL DEFAULT 0,
  supply_cost_fen INTEGER NOT NULL DEFAULT 0,
  UNIQUE (activity_id, goods_id)
);

-- 分润账本
CREATE TABLE IF NOT EXISTS resell_commission_records (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  activity_id INTEGER NOT NULL DEFAULT 0,
  supply_captain_id INTEGER NOT NULL DEFAULT 0,
  beneficiary_user_id INTEGER NOT NULL,
  commission_kind TEXT NOT NULL, -- base_fixed | free_pricing_diff | exclusive_bonus | referral_bonus
  gross_amount_fen INTEGER NOT NULL DEFAULT 0,
  full_reduction_share_fen INTEGER NOT NULL DEFAULT 0,
  amount_fen INTEGER NOT NULL DEFAULT 0,
  reversed_amount_fen INTEGER NOT NULL DEFAULT 0,
  payout_mode TEXT NOT NULL DEFAULT 'realtime',
  status TEXT NOT NULL DEFAULT 'frozen', -- frozen | pending_manual | settled | reversed
  settled_at TEXT NOT NULL DEFAULT '',
  reversed_at TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_resell_commission_order ON resell_commission_records (order_id);
CREATE INDEX IF NOT EXISTS idx_resell_commission_benef ON resell_commission_records (beneficiary_user_id, status);

-- 帮卖龙虎榜
CREATE TABLE IF NOT EXISTS resell_leaderboards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  supply_captain_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  start_time TEXT NOT NULL DEFAULT '',
  end_time TEXT NOT NULL DEFAULT '',
  stat_scope TEXT NOT NULL DEFAULT 'all', -- all | activities
  activity_ids_json TEXT NOT NULL DEFAULT '[]',
  metric TEXT NOT NULL DEFAULT 'net_amount', -- net_amount | order_count
  reward_wechat_id TEXT NOT NULL DEFAULT '',
  payout_type TEXT NOT NULL DEFAULT 'offline_wechat', -- 预留：offline_wechat | platform_balance
  display_slots_json TEXT NOT NULL DEFAULT '{"popup":0,"market":0,"supply_home":1,"activity_detail":1,"ranking":1}',
  status TEXT NOT NULL DEFAULT 'draft', -- draft | active | ended | void
  drawn_at TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_resell_leaderboards_supply ON resell_leaderboards (supply_captain_id, status);

CREATE TABLE IF NOT EXISTS resell_leaderboard_tiers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  leaderboard_id INTEGER NOT NULL,
  tier_no INTEGER NOT NULL, -- 1..10
  threshold_amount_fen INTEGER NOT NULL DEFAULT 0,
  threshold_order_count INTEGER NOT NULL DEFAULT 0,
  reward_desc TEXT NOT NULL DEFAULT '',
  reward_amount_fen INTEGER NOT NULL DEFAULT 0,
  UNIQUE (leaderboard_id, tier_no)
);

CREATE TABLE IF NOT EXISTS resell_leaderboard_entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  leaderboard_id INTEGER NOT NULL,
  resell_captain_id INTEGER NOT NULL,
  gross_resell_gmv_fen INTEGER NOT NULL DEFAULT 0,
  refund_amount_fen INTEGER NOT NULL DEFAULT 0,
  net_resell_gmv_fen INTEGER NOT NULL DEFAULT 0,
  order_count INTEGER NOT NULL DEFAULT 0,
  rank_no INTEGER NOT NULL DEFAULT 0,
  matched_tier INTEGER NOT NULL DEFAULT 0,
  reward_status TEXT NOT NULL DEFAULT 'pending', -- pending | claimed | unclaimed
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (leaderboard_id, resell_captain_id)
);

-- 阶梯价
CREATE TABLE IF NOT EXISTS goods_tier_prices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  activity_id INTEGER NOT NULL DEFAULT 0,
  goods_id INTEGER NOT NULL,
  min_total_qty INTEGER NOT NULL DEFAULT 2,
  tier_price_fen INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_goods_tier_prices_goods ON goods_tier_prices (goods_id, activity_id);

-- 帮卖口碑与评分（v1 预留数据，v2 自动评级）
CREATE TABLE IF NOT EXISTS captain_reputation_snapshots (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  supply_captain_id INTEGER NOT NULL,
  snapshot_date TEXT NOT NULL,
  reputation_level TEXT NOT NULL DEFAULT 'none',
  resell_total_fen INTEGER NOT NULL DEFAULT 0,
  resell_captain_count INTEGER NOT NULL DEFAULT 0,
  ship_72h_rate REAL NOT NULL DEFAULT 0,
  aftersale_rate REAL NOT NULL DEFAULT 0,
  comment_count INTEGER NOT NULL DEFAULT 0,
  bad_comment_rate REAL NOT NULL DEFAULT 0,
  order_protection_enabled INTEGER NOT NULL DEFAULT 0,
  UNIQUE (supply_captain_id, snapshot_date)
);

CREATE TABLE IF NOT EXISTS resell_captain_scores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  activity_id INTEGER NOT NULL DEFAULT 0,
  supply_captain_id INTEGER NOT NULL,
  resell_captain_id INTEGER NOT NULL,
  score INTEGER NOT NULL DEFAULT 5,
  comment TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (activity_id, resell_captain_id)
);

-- 供货商 ↔ 团长绑定（独立于帮卖体系）
CREATE TABLE IF NOT EXISTS supplier_captain_bindings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  supplier_id INTEGER NOT NULL,
  captain_id INTEGER NOT NULL,
  settlement_mode TEXT NOT NULL DEFAULT 'pay_before_ship', -- pay_before_ship | ship_before_pay
  auto_push_enabled INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (supplier_id, captain_id)
);

-- 预售履约保证金账本
CREATE TABLE IF NOT EXISTS captain_deposit_accounts (
  captain_id INTEGER PRIMARY KEY,
  required_deposit_fen INTEGER NOT NULL DEFAULT 0,
  paid_deposit_fen INTEGER NOT NULL DEFAULT 0,
  frozen_deposit_fen INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 团员屏蔽
CREATE TABLE IF NOT EXISTS member_blocks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL,
  member_id INTEGER NOT NULL,
  reason TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (captain_id, member_id)
);

-- 合规风控记录
CREATE TABLE IF NOT EXISTS compliance_records (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  record_sn TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL, -- fulfillment_risk | prohibited_goods | ip_complaint | sensitive_export | package_abnormal | recycle_cascade
  risk_type TEXT NOT NULL DEFAULT '',
  target_type TEXT NOT NULL DEFAULT '', -- captain | goods | activity | order | supplier
  target_id INTEGER NOT NULL DEFAULT 0,
  captain_id INTEGER NOT NULL DEFAULT 0,
  title TEXT NOT NULL DEFAULT '',
  detail TEXT NOT NULL DEFAULT '',
  severity TEXT NOT NULL DEFAULT 'low', -- low | medium | high
  penalty TEXT NOT NULL DEFAULT '', -- none | limit_open_group | limit_aftersale | freeze_withdraw
  status TEXT NOT NULL DEFAULT 'pending', -- pending | processing | resolved | dismissed
  handled_by INTEGER NOT NULL DEFAULT 0,
  handle_remark TEXT NOT NULL DEFAULT '',
  handled_at TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_compliance_records_status ON compliance_records (status, category);

-- ===== Wave 2: 会员管理与积分商城 =====

-- 会员等级配置（按团长隔离）
CREATE TABLE IF NOT EXISTS member_levels (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL,
  level_no INTEGER NOT NULL DEFAULT 1,
  name TEXT NOT NULL,
  min_growth INTEGER NOT NULL DEFAULT 0,
  points_rate REAL NOT NULL DEFAULT 1.0,
  discount_rate REAL NOT NULL DEFAULT 1.0,
  benefits_desc TEXT NOT NULL DEFAULT '',
  status INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (captain_id, level_no)
);
CREATE INDEX IF NOT EXISTS idx_member_levels_captain ON member_levels (captain_id, min_growth);

-- 团长-团员会员账户（按 captain_id + user_id 隔离）
CREATE TABLE IF NOT EXISTS member_accounts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  level_id INTEGER NOT NULL DEFAULT 0,
  level_name TEXT NOT NULL DEFAULT '普通会员',
  growth_value INTEGER NOT NULL DEFAULT 0,
  points_balance INTEGER NOT NULL DEFAULT 0,
  total_points_earned INTEGER NOT NULL DEFAULT 0,
  total_points_spent INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (captain_id, user_id),
  CHECK (growth_value >= 0),
  CHECK (points_balance >= 0)
);
CREATE INDEX IF NOT EXISTS idx_member_accounts_captain ON member_accounts (captain_id, updated_at);
CREATE INDEX IF NOT EXISTS idx_member_accounts_user ON member_accounts (user_id);

-- 会员积分与成长值流水
CREATE TABLE IF NOT EXISTS member_point_ledgers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  change_points INTEGER NOT NULL DEFAULT 0,
  balance_after INTEGER NOT NULL DEFAULT 0,
  change_growth INTEGER NOT NULL DEFAULT 0,
  growth_after INTEGER NOT NULL DEFAULT 0,
  biz_type TEXT NOT NULL, -- order_reward | captain_adjust | mall_redeem | mall_cancel_refund
  biz_id TEXT NOT NULL DEFAULT '',
  remark TEXT NOT NULL DEFAULT '',
  operator_id INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_member_point_ledgers_account ON member_point_ledgers (captain_id, user_id, id DESC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_member_point_ledgers_order_once
  ON member_point_ledgers (captain_id, user_id, biz_type, biz_id)
  WHERE biz_type = 'order_reward' AND biz_id != '';

-- 积分商城商品（按团长隔离）
CREATE TABLE IF NOT EXISTS points_goods (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  cover_url TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  points_price INTEGER NOT NULL,
  market_price_fen INTEGER NOT NULL DEFAULT 0,
  stock INTEGER NOT NULL DEFAULT 0,
  redeemed_count INTEGER NOT NULL DEFAULT 0,
  limit_per_user INTEGER NOT NULL DEFAULT 0,
  fulfill_type TEXT NOT NULL DEFAULT 'express', -- express | verify
  status INTEGER NOT NULL DEFAULT 1, -- 1 上架 0 下架
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  CHECK (points_price > 0),
  CHECK (stock >= 0)
);
CREATE INDEX IF NOT EXISTS idx_points_goods_captain ON points_goods (captain_id, status, sort_order DESC, id DESC);

-- 积分商城兑换订单
CREATE TABLE IF NOT EXISTS points_orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_sn TEXT NOT NULL UNIQUE,
  captain_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  goods_id INTEGER NOT NULL,
  goods_title TEXT NOT NULL DEFAULT '',
  goods_cover TEXT NOT NULL DEFAULT '',
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_points INTEGER NOT NULL DEFAULT 0,
  total_points INTEGER NOT NULL DEFAULT 0,
  fulfill_type TEXT NOT NULL DEFAULT 'express', -- express | verify
  status TEXT NOT NULL DEFAULT 'pending_ship', -- pending_ship | shipped | verified | cancelled
  receiver_name TEXT NOT NULL DEFAULT '',
  receiver_phone TEXT NOT NULL DEFAULT '',
  receiver_address TEXT NOT NULL DEFAULT '',
  express_company TEXT NOT NULL DEFAULT '',
  express_no TEXT NOT NULL DEFAULT '',
  verify_code TEXT NOT NULL DEFAULT '',
  remark TEXT NOT NULL DEFAULT '',
  shipped_at TEXT NOT NULL DEFAULT '',
  verified_at TEXT NOT NULL DEFAULT '',
  cancelled_at TEXT NOT NULL DEFAULT '',
  cancel_reason TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  CHECK (quantity > 0),
  CHECK (total_points > 0)
);
CREATE INDEX IF NOT EXISTS idx_points_orders_captain ON points_orders (captain_id, status, id DESC);
CREATE INDEX IF NOT EXISTS idx_points_orders_user ON points_orders (user_id, captain_id, id DESC);

-- ===== Wave 2 补充：收藏与浏览 / 推广链接 / 渠道订阅码 / 卡券核销 =====

-- 用户收藏（按 user_id 隔离，支持活动/商品）
CREATE TABLE IF NOT EXISTS user_favorites (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  target_type TEXT NOT NULL, -- activity | goods
  target_id INTEGER NOT NULL,
  captain_id INTEGER NOT NULL DEFAULT 0,
  title TEXT NOT NULL DEFAULT '',
  cover_url TEXT NOT NULL DEFAULT '',
  price_fen INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (user_id, target_type, target_id)
);
CREATE INDEX IF NOT EXISTS idx_user_favorites_user ON user_favorites (user_id, created_at DESC, id DESC);

-- 用户浏览记录（按 user_id + target 去重更新 viewed_at）
CREATE TABLE IF NOT EXISTS user_browse_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  target_type TEXT NOT NULL, -- activity | goods
  target_id INTEGER NOT NULL,
  captain_id INTEGER NOT NULL DEFAULT 0,
  title TEXT NOT NULL DEFAULT '',
  cover_url TEXT NOT NULL DEFAULT '',
  price_fen INTEGER NOT NULL DEFAULT 0,
  view_count INTEGER NOT NULL DEFAULT 1,
  viewed_at TEXT NOT NULL DEFAULT (datetime('now')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (user_id, target_type, target_id)
);
CREATE INDEX IF NOT EXISTS idx_user_browse_history_user ON user_browse_history (user_id, viewed_at DESC, id DESC);

-- 推广链接（按 captain_id 严格隔离）
CREATE TABLE IF NOT EXISTS promo_links (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL,
  code TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL DEFAULT '',
  target_type TEXT NOT NULL, -- activity | goods | home | resell_invite
  target_id INTEGER NOT NULL DEFAULT 0,
  mini_path TEXT NOT NULL DEFAULT '',
  share_url TEXT NOT NULL DEFAULT '',
  click_count INTEGER NOT NULL DEFAULT 0,
  status INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_promo_links_captain ON promo_links (captain_id, id DESC);

-- 渠道订阅码（按 captain_id 严格隔离）
CREATE TABLE IF NOT EXISTS channel_subscribe_codes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL DEFAULT '',
  channel_tag TEXT NOT NULL DEFAULT '',
  mini_path TEXT NOT NULL DEFAULT '',
  share_url TEXT NOT NULL DEFAULT '',
  scan_count INTEGER NOT NULL DEFAULT 0,
  subscribe_count INTEGER NOT NULL DEFAULT 0,
  status INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_channel_subscribe_codes_captain ON channel_subscribe_codes (captain_id, id DESC);

-- 渠道订阅归因去重记录（同一用户扫同一渠道码只计一次 subscribe_count）
CREATE TABLE IF NOT EXISTS channel_subscribe_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  channel_code_id INTEGER NOT NULL,
  captain_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (channel_code_id, user_id)
);

-- 卡券核销码（按 captain_id 严格隔离）
CREATE TABLE IF NOT EXISTS voucher_codes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL DEFAULT 0,
  code TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL DEFAULT '',
  voucher_type TEXT NOT NULL DEFAULT 'exchange', -- exchange 兑换券 | discount 满减券 | service 服务券
  face_value_fen INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'unused', -- unused | verified | expired | cancelled
  expires_at TEXT NOT NULL DEFAULT '',
  verified_at TEXT NOT NULL DEFAULT '',
  verified_by INTEGER NOT NULL DEFAULT 0,
  verified_by_name TEXT NOT NULL DEFAULT '',
  remark TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_voucher_codes_captain ON voucher_codes (captain_id, status, id DESC);
CREATE INDEX IF NOT EXISTS idx_voucher_codes_user ON voucher_codes (user_id, id DESC);

-- 卡券核销流水
CREATE TABLE IF NOT EXISTS voucher_verify_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  voucher_id INTEGER NOT NULL,
  captain_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL DEFAULT 0,
  code TEXT NOT NULL,
  title TEXT NOT NULL DEFAULT '',
  operator_id INTEGER NOT NULL,
  operator_name TEXT NOT NULL DEFAULT '',
  remark TEXT NOT NULL DEFAULT '',
  verified_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_voucher_verify_logs_captain ON voucher_verify_logs (captain_id, id DESC);

-- ==================== Wave 2 Part 3: 流量神器 + 绑新赚钱 + 红包中心 ====================

CREATE TABLE IF NOT EXISTS traffic_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL,
  activity_id INTEGER NOT NULL DEFAULT 0,
  goods_id INTEGER NOT NULL DEFAULT 0,
  visitor_id INTEGER NOT NULL DEFAULT 0,
  event_type TEXT NOT NULL, -- 'view' | 'share' | 'click' | 'order'
  channel TEXT NOT NULL DEFAULT 'direct',
  order_id INTEGER NOT NULL DEFAULT 0,
  amount_fen INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_traffic_events_captain_time ON traffic_events(captain_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_traffic_events_activity ON traffic_events(activity_id, event_type);

CREATE TABLE IF NOT EXISTS traffic_tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL,
  task_key TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  metric_type TEXT NOT NULL DEFAULT 'share', -- 'view' | 'share' | 'click' | 'order'
  target_count INTEGER NOT NULL DEFAULT 1,
  current_count INTEGER NOT NULL DEFAULT 0,
  reward_points INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active', -- 'active' | 'completed' | 'claimed'
  claimed_at TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(captain_id, task_key)
);
CREATE INDEX IF NOT EXISTS idx_traffic_tasks_captain ON traffic_tasks(captain_id, status);

CREATE TABLE IF NOT EXISTS invite_relations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  inviter_id INTEGER NOT NULL,
  invitee_id INTEGER NOT NULL UNIQUE,
  invite_code TEXT NOT NULL DEFAULT '',
  reward_rule_type TEXT NOT NULL DEFAULT 'first_order', -- 'first_order' | 'gmv_commission'
  reward_fen INTEGER NOT NULL DEFAULT 500,
  status TEXT NOT NULL DEFAULT 'bound', -- 'bound' | 'qualified' | 'settled'
  first_order_id INTEGER NOT NULL DEFAULT 0,
  bound_at TEXT NOT NULL DEFAULT (datetime('now')),
  qualified_at TEXT NOT NULL DEFAULT '',
  settled_at TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_invite_relations_inviter ON invite_relations(inviter_id, status, id DESC);

CREATE TABLE IF NOT EXISTS invite_reward_ledgers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  inviter_id INTEGER NOT NULL,
  relation_id INTEGER NOT NULL,
  invitee_id INTEGER NOT NULL,
  order_id INTEGER NOT NULL DEFAULT 0 UNIQUE,
  amount_fen INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'settled', -- 'pending' | 'settled'
  remark TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_invite_reward_ledgers_inviter ON invite_reward_ledgers(inviter_id, id DESC);

CREATE TABLE IF NOT EXISTS red_packet_campaigns (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  captain_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  packet_type TEXT NOT NULL DEFAULT 'cash', -- 'cash' | 'full_reduction' | 'exclusive'
  amount_fen INTEGER NOT NULL,
  min_order_fen INTEGER NOT NULL DEFAULT 0,
  total_quantity INTEGER NOT NULL,
  remaining_quantity INTEGER NOT NULL,
  per_user_limit INTEGER NOT NULL DEFAULT 1,
  starts_at TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'active', -- 'active' | 'paused' | 'ended'
  remark TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_red_packet_campaigns_captain ON red_packet_campaigns(captain_id, status, id DESC);

CREATE TABLE IF NOT EXISTS user_red_packets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  campaign_id INTEGER NOT NULL,
  captain_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  code TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  packet_type TEXT NOT NULL DEFAULT 'cash',
  amount_fen INTEGER NOT NULL,
  min_order_fen INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'unused', -- 'unused' | 'used' | 'expired'
  order_id INTEGER NOT NULL DEFAULT 0,
  claimed_at TEXT NOT NULL DEFAULT (datetime('now')),
  used_at TEXT NOT NULL DEFAULT '',
  expires_at TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_user_red_packets_user ON user_red_packets(user_id, status, id DESC);
CREATE INDEX IF NOT EXISTS idx_user_red_packets_campaign_user ON user_red_packets(campaign_id, user_id);

-- 团员改地址审核：团长规则 + 申请单
CREATE TABLE IF NOT EXISTS captain_address_audit_rules (
  captain_id INTEGER PRIMARY KEY,
  rule INTEGER NOT NULL DEFAULT 2, -- 0=不可修改, 1=发货前自动通过, 2=人工审核
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS order_address_change_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  request_sn TEXT NOT NULL UNIQUE,
  order_id INTEGER NOT NULL,
  captain_id INTEGER NOT NULL,
  buyer_id INTEGER NOT NULL,
  status INTEGER NOT NULL DEFAULT 0, -- 0=待审核, 1=已通过, 2=已驳回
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
);
CREATE INDEX IF NOT EXISTS idx_addr_change_captain_status ON order_address_change_requests (captain_id, status, id DESC);
CREATE INDEX IF NOT EXISTS idx_addr_change_order ON order_address_change_requests (order_id, status);
CREATE INDEX IF NOT EXISTS idx_addr_change_buyer ON order_address_change_requests (buyer_id, id DESC);
