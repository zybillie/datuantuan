import fs from 'node:fs';
import type { DatabaseClient } from './database.js';
import { seedPlatformData } from './platform-seed.js';
import { DEFAULT_PICKUP_CATEGORY, ensurePickupCategorySchema } from '../services/pickup-categories.js';

export const DEFAULT_UNCATEGORIZED_ID = 22775221;
const DEFAULT_FRESH_FRUIT_ID = 28407218;
const DEFAULT_DAILY_GOODS_ID = 28407221;

export const SEED_GOODS_IMAGES = {
  shirt: {
    coverUrl: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
    ],
  },
  strawberry: {
    coverUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1587393855524-087f83d95bc9?auto=format&fit=crop&w=800&q=80',
    ],
  },
};

const FALLBACK_GOODS_LIBRARY_CATEGORIES = [
  { category_id: 28407219, category_name: '肉禽蛋奶', priory: 6, is_sys_default: false },
  { category_id: 28407218, category_name: '时令鲜果', priory: 5, is_sys_default: false },
  { category_id: 28407220, category_name: '休闲零食', priory: 4, is_sys_default: false },
  { category_id: 28407221, category_name: '粮油日用', priory: 3, is_sys_default: false },
  { category_id: 28408457, category_name: '花', priory: 2, is_sys_default: false },
  { category_id: DEFAULT_UNCATEGORIZED_ID, category_name: '未分类', priory: 1, is_sys_default: true },
];

interface PcCategoryNode {
  id: number;
  name: string;
  parentId: number;
  level: number;
  leaf: boolean;
  mainCategoryName?: string;
  children?: PcCategoryNode[];
}

interface SupplierCategoryNode {
  id: number;
  name: string;
  parentId: number;
  level: number;
  leaf: boolean;
  goodsPropertyList?: unknown[];
}

interface GoodsLibraryCategorySeed {
  id?: number;
  name?: string;
  category_id?: number;
  category_name?: string;
  priory?: number;
  is_sys_default?: boolean;
}

interface CategoriesJson {
  pcCategories?: PcCategoryNode[];
  supplierCategories?: SupplierCategoryNode[];
  goodsLibraryCategories?: GoodsLibraryCategorySeed[];
}

function ensureGoodsLibraryCategoriesSchema(db: DatabaseClient): void {
  const cols = db.all<{ name: string }>('PRAGMA table_info(goods_library_categories)');
  const hasSysDefault = cols.some((c) => c.name === 'is_sys_default');
  if (!hasSysDefault) {
    db.run('ALTER TABLE goods_library_categories ADD COLUMN is_sys_default INTEGER NOT NULL DEFAULT 0');
  }
}

export function seedDatabase(db: DatabaseClient, categoriesJsonPath: string): void {
  ensureGoodsLibraryCategoriesSchema(db);
  ensurePickupCategorySchema(db);

  db.transaction(() => {
    let libSeedList: GoodsLibraryCategorySeed[] = FALLBACK_GOODS_LIBRARY_CATEGORIES;

    // 1. Seed categories from data/goods-categories.json (idempotent upsert)
    if (fs.existsSync(categoriesJsonPath)) {
      const raw = JSON.parse(fs.readFileSync(categoriesJsonPath, 'utf8')) as CategoriesJson;

      let pcSort = 0;
      const insertPcTree = (nodes: PcCategoryNode[]) => {
        for (const node of nodes) {
          pcSort += 1;
          db.run(
            `INSERT OR REPLACE INTO goods_categories
              (id, source, parent_id, level, name, main_category_name, leaf, properties_json, sort_order)
             VALUES (?, 'pc', ?, ?, ?, ?, ?, '[]', ?)`,
            [
              node.id,
              node.parentId ?? 0,
              node.level ?? 1,
              node.name,
              node.mainCategoryName ?? '',
              node.leaf ? 1 : 0,
              pcSort,
            ],
          );
          if (Array.isArray(node.children) && node.children.length > 0) {
            insertPcTree(node.children);
          }
        }
      };
      if (Array.isArray(raw.pcCategories)) {
        insertPcTree(raw.pcCategories);
      }

      if (Array.isArray(raw.supplierCategories)) {
        let supSort = 0;
        for (const node of raw.supplierCategories) {
          supSort += 1;
          db.run(
            `INSERT OR REPLACE INTO goods_categories
              (id, source, parent_id, level, name, main_category_name, leaf, properties_json, sort_order)
             VALUES (?, 'supplier', ?, ?, ?, '', ?, ?, ?)`,
            [
              node.id,
              node.parentId ?? 0,
              node.level ?? 1,
              node.name,
              node.leaf ? 1 : 0,
              JSON.stringify(node.goodsPropertyList ?? []),
              supSort,
            ],
          );
        }
      }

      if (Array.isArray(raw.goodsLibraryCategories) && raw.goodsLibraryCategories.length > 0) {
        libSeedList = raw.goodsLibraryCategories;
      }
    }

    // Seed captain's goods library custom categories (idempotent, never overwrites user edits)
    const existingLibCount = Number(
      db.get<{ c: number }>('SELECT COUNT(*) AS c FROM goods_library_categories')?.c ?? 0,
    );
    if (existingLibCount === 0) {
      let libSort = 0;
      for (const item of libSeedList) {
        libSort += 1;
        const catId = Number(item.category_id ?? item.id ?? libSort);
        const catName = String(item.category_name ?? item.name ?? '').trim();
        if (!catName) continue;
        const isSysDefault = item.is_sys_default || catId === DEFAULT_UNCATEGORIZED_ID ? 1 : 0;
        db.run(
          `INSERT OR IGNORE INTO goods_library_categories (id, captain_id, name, sort_order, is_sys_default)
           VALUES (?, 1, ?, ?, ?)`,
          [catId, catName, libSort, isSysDefault],
        );
      }
    }
    // Always ensure the system default "未分类" row exists and is flagged
    db.run(
      `INSERT OR IGNORE INTO goods_library_categories (id, captain_id, name, sort_order, is_sys_default)
       VALUES (?, 1, '未分类', 9999, 1)`,
      [DEFAULT_UNCATEGORIZED_ID],
    );
    db.run('UPDATE goods_library_categories SET is_sys_default = 1 WHERE id = ?', [DEFAULT_UNCATEGORIZED_ID]);

    // 2. Seed initial captain & sample members if users table is empty
    const userCount = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM users')?.c ?? 0);
    if (userCount === 0) {
      db.run(
        `INSERT INTO users (id, openid, role, nickname, avatar_url, phone, real_name, shop_name)
         VALUES (1, 'captain_seed_openid_001', 'captain', '大团团团长', '', '13800138000', '尹祥', '大团团精选店')`,
      );
      db.run(
        `INSERT INTO users (id, openid, role, nickname, avatar_url, phone, real_name)
         VALUES (2, 'member_seed_openid_002', 'member', '林小满', '', '13900139001', '林小满')`,
      );
      db.run(
        `INSERT INTO users (id, openid, role, nickname, avatar_url, phone, real_name)
         VALUES (3, 'member_seed_openid_003', 'member', '周远航', '', '13900139002', '周远航')`,
      );
    }

    // 3. Seed sample goods if goods table is empty
    const goodsCount = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM goods')?.c ?? 0);
    if (goodsCount === 0) {
      db.run(
        `INSERT INTO goods (id, captain_id, library_category_id, platform_category_id, platform_category_path, title, subtitle, cover_url, images_json, price_fen, original_price_fen, stock, sales_count, status)
         VALUES (1, 1, ?, 423, '男装 > 衬衫 > 衬衫', '新疆长绒棉免烫白衬衫', '纯棉透气 经典版型', ?, ?, 12900, 16900, 100, 12, 1)`,
        [DEFAULT_DAILY_GOODS_ID, SEED_GOODS_IMAGES.shirt.coverUrl, JSON.stringify(SEED_GOODS_IMAGES.shirt.images)],
      );
      db.run(
        `INSERT INTO goods (id, captain_id, library_category_id, platform_category_id, platform_category_path, title, subtitle, cover_url, images_json, price_fen, original_price_fen, stock, sales_count, status)
         VALUES (2, 1, ?, 1, '时令鲜果', '丹东红颜九九草莓 3斤装', '产地直发 现摘现发', ?, ?, 5990, 7990, 80, 26, 1)`,
        [DEFAULT_FRESH_FRUIT_ID, SEED_GOODS_IMAGES.strawberry.coverUrl, JSON.stringify(SEED_GOODS_IMAGES.strawberry.images)],
      );
      db.run(
        `INSERT INTO goods_skus (goods_id, sku_name, price_fen, stock, sku_code)
         VALUES (1, 'L码 白色', 12900, 50, 'SKU-1-L'), (1, 'XL码 白色', 12900, 50, 'SKU-1-XL'), (2, '3斤礼盒装', 5990, 80, 'SKU-2-3J')`,
      );
    } else {
      // Repair legacy persisted rows whose library_category_id is NULL or points to a non-existent category (e.g. old 1/2)
      const hasFreshFruit = Boolean(
        db.get('SELECT id FROM goods_library_categories WHERE id = ?', [DEFAULT_FRESH_FRUIT_ID]),
      );
      const hasDailyGoods = Boolean(
        db.get('SELECT id FROM goods_library_categories WHERE id = ?', [DEFAULT_DAILY_GOODS_ID]),
      );
      if (hasFreshFruit) {
        db.run(
          `UPDATE goods
           SET library_category_id = ?
           WHERE status != 3
             AND (library_category_id IS NULL OR library_category_id NOT IN (SELECT id FROM goods_library_categories))
             AND (library_category_id = 2 OR title LIKE '%草莓%' OR platform_category_path LIKE '%鲜果%')`,
          [DEFAULT_FRESH_FRUIT_ID],
        );
      }
      if (hasDailyGoods) {
        db.run(
          `UPDATE goods
           SET library_category_id = ?
           WHERE status != 3
             AND (library_category_id IS NULL OR library_category_id NOT IN (SELECT id FROM goods_library_categories))
             AND library_category_id = 1`,
          [DEFAULT_DAILY_GOODS_ID],
        );
      }
      db.run(
        `UPDATE goods
         SET library_category_id = ?
         WHERE status != 3
           AND (library_category_id IS NULL OR library_category_id NOT IN (SELECT id FROM goods_library_categories))`,
        [DEFAULT_UNCATEGORIZED_ID],
      );

      // Idempotent backfill of real HTTPS cover_url & images_json for persisted seed goods with empty images
      db.run(
        `UPDATE goods
         SET cover_url = ?
         WHERE status != 3
           AND (id = 1 OR title = '新疆长绒棉免烫白衬衫')
           AND (cover_url IS NULL OR TRIM(cover_url) = '')`,
        [SEED_GOODS_IMAGES.shirt.coverUrl],
      );
      db.run(
        `UPDATE goods
         SET images_json = ?
         WHERE status != 3
           AND (id = 1 OR title = '新疆长绒棉免烫白衬衫')
           AND (images_json IS NULL OR TRIM(images_json) = '' OR TRIM(images_json) = '[]')`,
        [JSON.stringify(SEED_GOODS_IMAGES.shirt.images)],
      );
      db.run(
        `UPDATE goods
         SET cover_url = ?
         WHERE status != 3
           AND (id = 2 OR title LIKE '丹东红颜九九草莓%')
           AND (cover_url IS NULL OR TRIM(cover_url) = '')`,
        [SEED_GOODS_IMAGES.strawberry.coverUrl],
      );
      db.run(
        `UPDATE goods
         SET images_json = ?
         WHERE status != 3
           AND (id = 2 OR title LIKE '丹东红颜九九草莓%')
           AND (images_json IS NULL OR TRIM(images_json) = '' OR TRIM(images_json) = '[]')`,
        [JSON.stringify(SEED_GOODS_IMAGES.strawberry.images)],
      );
    }

    // 4. Seed sample activity if activities table is empty
    const actCount = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM activities')?.c ?? 0);
    if (actCount === 0) {
      db.run(
        `INSERT INTO activities (id, captain_id, title, description, status, order_count, gmv_fen)
         VALUES (1, 1, '周末生鲜与品质好物团购', '限时团购，源头直采次日达', 1, 2, 200)`,
      );
      db.run(
        `INSERT INTO activity_goods (activity_id, goods_id, price_fen, limit_per_user, stock, sold_count)
         VALUES (1, 1, 12900, 5, 100, 1), (1, 2, 5990, 3, 80, 1)`,
      );
    }

    // 5. Seed wallet ledger matching ¥1.98 available balance if empty
    const ledgerCount = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM wallet_ledgers')?.c ?? 0);
    if (ledgerCount === 0) {
      db.run(
        `INSERT INTO wallet_ledgers (user_id, biz_type, biz_id, amount_fen, balance_after_fen, remark)
         VALUES (1, 'order_income', 'SEED-ORD-001', 200, 200, '团购订单入账')`,
      );
      db.run(
        `INSERT INTO wallet_ledgers (user_id, biz_type, biz_id, amount_fen, balance_after_fen, remark)
         VALUES (1, 'tech_service_fee', 'SEED-ORD-001', -2, 198, '技术服务费 0.6%')`,
      );
    }
    // 6. Seed default captain follow relationships (member B -> captain A) if empty
    const followCount = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM captain_follows')?.c ?? 0);
    if (followCount === 0) {
      db.run(
        `INSERT OR IGNORE INTO captain_follows (follower_id, captain_id, visit_count)
         VALUES (2, 1, 5), (3, 1, 2)`,
      );
    }
    // 7. Seed 2 default pickup points for captain A if empty
    const pickupCount = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM pickup_points')?.c ?? 0);
    if (pickupCount === 0) {
      db.run(
        `INSERT INTO pickup_points (captain_id, name, contact_name, contact_phone, province, city, district, address, business_hours, category, status)
         VALUES
           (1, '阳光花园东门自提点', '尹祥', '13800138000', '上海市', '上海市', '浦东新区', '世纪大道88号阳光花园东门丰巢旁', '08:30-21:30', '${DEFAULT_PICKUP_CATEGORY}', 1),
           (1, '星光里社区生鲜驿站', '王店长', '13800138008', '上海市', '上海市', '浦东新区', '张杨路500号星光里1楼108室', '09:00-22:00', '${DEFAULT_PICKUP_CATEGORY}', 1)`,
      );
    }
    // 8. Seed 2 default violation records for captain A if empty
    const violationCount = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM violations')?.c ?? 0);
    if (violationCount === 0) {
      db.run(
        `INSERT INTO violations (violation_sn, captain_id, type, title, reason, penalty, status)
         VALUES
           ('VIO202612200001', 1, '商品描述不符', '商品主图含夸大宣传用语', '团购活动「丹东红颜九九草莓」商品详情包含绝对化用语，请及时整改。', '警告提醒，限期 48 小时整改', 1),
           ('VIO202612180002', 1, '履约延迟', '部分自提订单超时未更新状态', '批次 1218 共 2 笔订单超过约定提货时间未核销，已触发平台履约提醒。', '扣除店铺体验分 2 分', 1)`,
      );
    }

    // 9. Seed default shop profile for captain A if empty
    const shopProfileExists = db.get<{ captain_id: number }>('SELECT captain_id FROM shop_profiles WHERE captain_id = 1');
    if (!shopProfileExists) {
      db.run(
        `INSERT INTO shop_profiles
          (captain_id, shop_name, intro, logo_url, service_phone, service_wechat, license_type, license_no, license_image_url, food_license_image_url, license_status)
         VALUES
          (1, '大团团精选店', '专注源头直采生鲜水果与品质日百，邻里放心团。', 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80', '13800138000', 'dtt_service_01', '企业营业执照', '91310115MA1K48920X', 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80', 2)`,
      );
    }

    // 10. Seed 2 default distribution routes for captain A if empty
    const routeCount = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM distribution_routes')?.c ?? 0);
    if (routeCount === 0) {
      db.run(
        `INSERT INTO distribution_routes
          (captain_id, name, driver_name, driver_phone, vehicle_no, pickup_point_ids_json, stops_json, schedule_time, status, remark)
         VALUES
          (1, '浦东张江-世纪大道早班专线', '陈师傅', '13800138111', '沪A·D8821', '[1,2]', '["阳光花园东门自提点","星光里社区生鲜驿站"]', '07:30', 1, '每日早班冷链直达'),
          (1, '陆家嘴-联洋社区午后专线', '刘师傅', '13800138222', '沪A·D9056', '[2]', '["星光里社区生鲜驿站"]', '14:00', 1, '下午补货与急单专线')`,
      );
    }

    // 11. Seed initial order verifications from existing orders if empty
    const verifyCount = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM order_verifications')?.c ?? 0);
    if (verifyCount === 0) {
      const seedOrders = db.all<{
        id: number;
        order_sn: string;
        captain_id: number;
        buyer_nickname: string;
        buyer_phone: string;
        status: number;
      }>('SELECT id, order_sn, captain_id, buyer_nickname, buyer_phone, status FROM orders ORDER BY id ASC LIMIT 5');
      seedOrders.forEach((o, idx) => {
        const isDone = Number(o.status) === 40 || idx === 0;
        db.run(
          `INSERT OR IGNORE INTO order_verifications
            (verify_code, order_id, order_sn, captain_id, pickup_point_id, pickup_point_name, buyer_nickname, buyer_phone, status, operator_name, verified_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            `HX2026122400${idx + 1}`,
            Number(o.id),
            o.order_sn,
            Number(o.captain_id || 1),
            idx % 2 === 0 ? 1 : 2,
            idx % 2 === 0 ? '阳光花园东门自提点' : '星光里社区生鲜驿站',
            o.buyer_nickname || '团购买家',
            o.buyer_phone || '13900139001',
            isDone ? 1 : 0,
            isDone ? '大团团团长' : '',
            isDone ? '2026-12-24 10:30:00' : '',
          ],
        );
      });
    }

    // 12. Seed 1 default supplier return address if empty
    const supAddrCount = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM supplier_return_addresses')?.c ?? 0);
    if (supAddrCount === 0) {
      db.run(
        `INSERT INTO supplier_return_addresses
          (supplier_id, receiver_name, receiver_phone, province, city, district, detail_address, is_default, remark)
         VALUES
          (1, '大团团华东退货仓', '13800138666', '江苏省', '苏州市', '昆山市', '花桥国际物流园B栋3号退货口', 1, '拒收到付件，退货请附订单号')`,
      );
    }

    // 13. Seed default supplier aftersale settings if empty
    const supSetExists = db.get<{ supplier_id: number }>('SELECT supplier_id FROM supplier_aftersale_settings WHERE supplier_id = 1');
    if (!supSetExists) {
      db.run(
        `INSERT INTO supplier_aftersale_settings
          (supplier_id, auto_approve_refund_only, auto_approve_limit_fen, allow_buyer_return_days, return_shipping_payer, auto_confirm_receive_days, contact_name, contact_phone, remark)
         VALUES
          (1, 1, 5000, 7, 'negotiate', 7, '售后专员小李', '13800138668', '生鲜类签收 24 小时内凭开箱照极速理赔')`,
      );
    }
  });
  // 平台端 v1：增量迁移 + 演示数据（幂等）
  seedPlatformData(db);
}