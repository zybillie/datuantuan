import type { FastifyInstance } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { ok } from '../utils/response.js';

interface CatRow {
  id: number;
  source: string;
  parent_id: number;
  level: number;
  name: string;
  main_category_name: string;
  leaf: number;
  properties_json: string;
}

export function registerCategoryRoutes(app: FastifyInstance, db: DatabaseClient): void {
  // 1. KTT-compatible PC/Miniprogram first-level category list
  app.post('/api/ktt_group/group_query/category/query_goods_first_level_category_list', async () => {
    const rows = db.all<CatRow>(
      "SELECT * FROM goods_categories WHERE source = 'pc' AND level = 1 ORDER BY sort_order ASC",
    );
    return ok({
      category_list: rows.map((r) => ({
        cat_id: r.id,
        cat_name: r.name,
        parent_id: r.parent_id,
        level: r.level,
        leaf: Boolean(r.leaf),
        main_category_name: r.main_category_name,
      })),
    });
  });

  // 2. KTT-compatible sub-categories by parent_id
  app.post<{ Body: { parent_id?: number; parentId?: number } }>(
    '/api/ktt_group/group_query/category/query_goods_sub_category_by_parent_id',
    async (request) => {
      const parentId = Number(request.body?.parent_id ?? request.body?.parentId ?? 0);
      const rows = db.all<CatRow>(
        "SELECT * FROM goods_categories WHERE source = 'pc' AND parent_id = ? ORDER BY sort_order ASC",
        [parentId],
      );
      return ok({
        category_list: rows.map((r) => ({
          cat_id: r.id,
          cat_name: r.name,
          parent_id: r.parent_id,
          level: r.level,
          leaf: Boolean(r.leaf),
          main_category_name: r.main_category_name,
        })),
      });
    },
  );

  // 3. KTT-compatible recent goods categories
  app.post('/api/ktt_group/group_query/category/query_recent_goods_category', async () => {
    const leafRows = db.all<CatRow>(
      "SELECT * FROM goods_categories WHERE source = 'pc' AND level >= 2 ORDER BY level DESC, sort_order ASC LIMIT 5",
    );
    const list = leafRows.map((leaf) => {
      const parent = leaf.parent_id
        ? db.get<CatRow>("SELECT * FROM goods_categories WHERE source = 'pc' AND id = ?", [leaf.parent_id])
        : undefined;
      const grand = parent?.parent_id
        ? db.get<CatRow>("SELECT * FROM goods_categories WHERE source = 'pc' AND id = ?", [parent.parent_id])
        : undefined;
      const chain = [grand, parent, leaf].filter(Boolean) as CatRow[];
      return {
        cat_id1: chain[0]?.id ?? 0,
        cat_name1: chain[0]?.name ?? '',
        cat_id2: chain[1]?.id ?? 0,
        cat_name2: chain[1]?.name ?? '',
        cat_id3: chain[2]?.id ?? 0,
        cat_name3: chain[2]?.name ?? '',
        cat_id4: 0,
        cat_name4: '',
      };
    });
    return ok({ category_list: list });
  });

  // 4. KTT-compatible category search
  app.post<{ Body: { keyword?: string; cat_name?: string } }>(
    '/api/ktt_group/group_query/category/query_goods_category_search',
    async (request) => {
      const kw = String(request.body?.keyword ?? request.body?.cat_name ?? '').trim();
      const rows = kw
        ? db.all<CatRow>(
            "SELECT * FROM goods_categories WHERE source = 'pc' AND name LIKE ? ORDER BY level ASC, sort_order ASC LIMIT 50",
            [`%${kw}%`],
          )
        : db.all<CatRow>(
            "SELECT * FROM goods_categories WHERE source = 'pc' AND level = 1 ORDER BY sort_order ASC LIMIT 30",
          );
      return ok({
        cat_info_v2_lists: rows.map((r) => ({
          cat_id: r.id,
          cat_name: r.name,
          parent_id: r.parent_id,
          level: r.level,
          leaf: Boolean(r.leaf),
          main_category_name: r.main_category_name,
        })),
      });
    },
  );

  // 5. KTT-compatible category property template
  app.post<{ Body: { cat_id?: number; category_id?: number } }>(
    '/api/ktt_group/group_query/category/query_category_property_template',
    async (request) => {
      const catId = Number(request.body?.cat_id ?? request.body?.category_id ?? 0);
      const row = db.get<CatRow>(
        "SELECT * FROM goods_categories WHERE source = 'supplier' AND id = ?",
        [catId],
      );
      return ok({
        category_id: catId,
        goods_property_list: row ? JSON.parse(row.properties_json || '[]') : [],
      });
    },
  );

  // 6. KTT-compatible goods library custom categories
  app.get('/api/ktt_group/goods_library/category/query', async () => {
    const rows = db.all<{ id: number; name: string }>(
      'SELECT id, name FROM goods_library_categories ORDER BY sort_order ASC, id ASC',
    );
    return ok({
      category_name_list: rows.map((r) => ({ category_id: r.id, category_name: r.name })),
    });
  });

  // 7. KTT-compatible supplier category list with goods_property_list
  app.post('/api/purchase/goods/library/supplier/query_cat_list', async () => {
    const rows = db.all<CatRow>(
      "SELECT * FROM goods_categories WHERE source = 'supplier' ORDER BY sort_order ASC",
    );
    return ok({
      category_list: rows.map((r) => ({
        category_id: r.id,
        category_name: r.name,
        parent_id: r.parent_id,
        level: r.level,
        leaf: Boolean(r.leaf),
        goods_property_list: JSON.parse(r.properties_json || '[]'),
      })),
    });
  });

  // 8. Unified tree endpoint for PC/admin
  app.get<{ Querystring: { source?: string } }>('/api/categories/tree', async (request) => {
    const source = request.query.source === 'supplier' ? 'supplier' : 'pc';
    const rows = db.all<CatRow>(
      'SELECT * FROM goods_categories WHERE source = ? ORDER BY level ASC, sort_order ASC',
      [source],
    );
    const map = new Map<number, Record<string, unknown>>();
    const roots: Record<string, unknown>[] = [];
    for (const r of rows) {
      map.set(r.id, {
        id: r.id,
        name: r.name,
        parentId: r.parent_id,
        level: r.level,
        leaf: Boolean(r.leaf),
        mainCategoryName: r.main_category_name,
        goodsPropertyList: source === 'supplier' ? JSON.parse(r.properties_json || '[]') : undefined,
        children: [],
      });
    }
    for (const r of rows) {
      const node = map.get(r.id)!;
      if (r.parent_id && map.has(r.parent_id)) {
        (map.get(r.parent_id)!.children as Record<string, unknown>[]).push(node);
      } else {
        roots.push(node);
      }
    }
    return ok({ source, total: rows.length, tree: roots });
  });
}
