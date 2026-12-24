import fs from 'node:fs';
import type { DatabaseClient } from './database.js';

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

    // 7. Seed pickup points if empty
    const pickupCount = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM pickup_points')?.c ?? 0);
    if (pickupCount === 0) {
      db.run(
        `INSERT INTO pickup_points
          (captain_id, name, location, address, contact_name, contact_phone, leader_name, category, status)
         VALUES
          (1, '星光耀广场西门邻里提货点', '江苏省/南通市/崇川区', '江苏省/南通市/崇川区/崇川路88号星光耀广场西门便利店', '林芳', '13773604418', '', '未分类', 1),
          (1, '印象城南门生鲜驿站', '江苏省/南通市/崇川区', '江苏省/南通市/崇川区/工农南路155号印象城南门底商12号', '周志强', '13962915532', '', '未分类', 1),
          (1, '中南世纪城东门便民自提点', '江苏省/南通市/崇川区', '江苏省/南通市/崇川区/桃园路中南世纪城东门菜鸟驿站旁105号', '陈晓梅', '13814628890', '', '未分类', 1)`,
      );
    }
  });
}