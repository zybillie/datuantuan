import fs from 'node:fs';
import type { DatabaseClient } from './database.js';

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

interface CategoriesJson {
  pcCategories?: PcCategoryNode[];
  supplierCategories?: SupplierCategoryNode[];
  goodsLibraryCategories?: Array<{ id?: number; name?: string; category_id?: number; category_name?: string }>;
}

export function seedDatabase(db: DatabaseClient, categoriesJsonPath: string): void {
  db.transaction(() => {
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

      if (Array.isArray(raw.goodsLibraryCategories)) {
        let libSort = 0;
        for (const item of raw.goodsLibraryCategories) {
          libSort += 1;
          db.run(
            `INSERT OR IGNORE INTO goods_library_categories (id, captain_id, name, sort_order)
             VALUES (?, 1, ?, ?)`,
            [item.category_id ?? item.id ?? libSort, item.category_name ?? item.name ?? "", libSort],
          );
        }
      }
    }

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
        `INSERT INTO goods (id, captain_id, library_category_id, platform_category_id, platform_category_path, title, subtitle, price_fen, original_price_fen, stock, sales_count, status)
         VALUES (1, 1, 1, 423, '男装 > 衬衫 > 衬衫', '新疆长绒棉免烫白衬衫', '纯棉透气 经典版型', 12900, 16900, 100, 12, 1)`,
      );
      db.run(
        `INSERT INTO goods (id, captain_id, library_category_id, platform_category_id, platform_category_path, title, subtitle, price_fen, original_price_fen, stock, sales_count, status)
         VALUES (2, 1, 2, 1, '时令鲜果', '丹东红颜九九草莓 3斤装', '产地直发 现摘现发', 5990, 7990, 80, 26, 1)`,
      );
      db.run(
        `INSERT INTO goods_skus (goods_id, sku_name, price_fen, stock, sku_code)
         VALUES (1, 'L码 白色', 12900, 50, 'SKU-1-L'), (1, 'XL码 白色', 12900, 50, 'SKU-1-XL'), (2, '3斤礼盒装', 5990, 80, 'SKU-2-3J')`,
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
  });
}
