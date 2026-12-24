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