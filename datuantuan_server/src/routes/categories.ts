import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { DEFAULT_UNCATEGORIZED_ID } from '../db/seed.js';
import { extractToken, requireCaptain } from '../middleware/auth.js';
import { hasPermission, resolvePlatformActor } from '../middleware/platform-rbac.js';
import { resolveListViewer } from '../services/list-access.js';
import { fail, ok } from '../utils/response.js';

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

interface LibCatRow {
  id: number;
  captain_id: number;
  name: string;
  sort_order: number;
  is_sys_default: number;
  goods_count: number;
}

const GOODS_LIBRARY_UPPER_LIMIT = 200;
const PREDEFINED_CATEGORY_NAMES = [
  '水果',
  '蔬菜',
  '零食',
  '鲜花',
  '肉蛋',
  '海鲜',
  '美妆',
  '服装',
  '居家',
  '日用品',
];

type CategoryQueryScope =
  | { ok: true; captainIds: number[] | null }
  | { ok: false; status: 401 | 403; body: ReturnType<typeof fail> };

function resolveCategoryQueryScope(db: DatabaseClient, request: FastifyRequest): CategoryQueryScope {
  const viewer = resolveListViewer(db, request);
  if (viewer.kind === 'invalid') {
    return { ok: false, status: 401, body: fail(40102, '访问令牌无效或已过期') };
  }
  if (viewer.kind === 'public') {
    if (!extractToken(request)) {
      return { ok: false, status: 401, body: fail(40101, '未登录或缺少访问令牌') };
    }
    return { ok: false, status: 403, body: fail(40302, '无权限访问商品库分类') };
  }
  if (viewer.kind === 'platform') {
    if (!hasPermission(viewer.actor, 'goods:read')) {
      return { ok: false, status: 403, body: fail(40302, '无权限访问商品库分类') };
    }
    return { ok: true, captainIds: null };
  }
  return { ok: true, captainIds: viewer.captainIds };
}

function captainIdsForMutationList(
  db: DatabaseClient,
  request: FastifyRequest,
  actorUserId: number,
  isAdmin: boolean,
): number[] | null {
  if (isAdmin) return null;
  const viewer = resolveListViewer(db, request);
  if (viewer.kind === 'captain') return viewer.captainIds;
  return [actorUserId];
}

function queryGoodsLibraryCategories(db: DatabaseClient, captainIds: number[] | null = null) {
  const params: SqlValue[] = [];
  let goodsCaptainSql = '';
  let categoryWhereSql = '';
  if (captainIds) {
    const placeholders = captainIds.map(() => '?').join(', ');
    goodsCaptainSql = ` AND captain_id IN (${placeholders})`;
    categoryWhereSql = ` WHERE (c.captain_id IN (${placeholders}) OR c.is_sys_default = 1 OR c.id = ?)`;
    params.push(...captainIds, ...captainIds, DEFAULT_UNCATEGORIZED_ID);
  }
  const rows = db.all<LibCatRow>(
    `SELECT
       c.id,
       c.captain_id,
       c.name,
       c.sort_order,
       c.is_sys_default,
       COALESCE(g.cnt, 0) AS goods_count
     FROM goods_library_categories c
     LEFT JOIN (
       SELECT library_category_id, COUNT(*) AS cnt
       FROM goods
       WHERE status != 3${goodsCaptainSql}
       GROUP BY library_category_id
     ) g ON g.library_category_id = c.id
     ${categoryWhereSql}
     ORDER BY c.is_sys_default ASC, c.sort_order ASC, c.id ASC`,
    params,
  );
  const total = rows.length;
  return rows.map((r, idx) => {
    const priory = Math.max(1, total - idx);
    const isSysDefault = Boolean(r.is_sys_default) || r.id === DEFAULT_UNCATEGORIZED_ID;
    const goodsCount = Number(r.goods_count || 0);
    return {
      // KTT-compatible snake_case fields
      category_id: Number(r.id),
      category_name: r.name,
      priory,
      is_sys_default: isSysDefault,
      goods_material_count: goodsCount,
      // Unified camelCase fields for PC/admin
      id: Number(r.id),
      name: r.name,
      sortOrder: Number(r.sort_order || idx + 1),
      isSysDefault,
      goodsCount,
    };
  });
}

function createGoodsLibraryCategory(db: DatabaseClient, captainId: number, rawName: unknown) {
  const name = String(rawName ?? '').trim();
  if (!name) {
    return { error: fail(40011, '分类名称不能为空'), status: 400 as const };
  }
  if (name.length > 20) {
    return { error: fail(40012, '分类名称不能超过 20 个字'), status: 400 as const };
  }
  const total = Number(
    db.get<{ c: number }>('SELECT COUNT(*) AS c FROM goods_library_categories')?.c ?? 0,
  );
  if (total >= GOODS_LIBRARY_UPPER_LIMIT) {
    return { error: fail(40013, `分类数量已达上限（${GOODS_LIBRARY_UPPER_LIMIT}）`), status: 400 as const };
  }
  const dup = db.get<{ id: number }>(
    'SELECT id FROM goods_library_categories WHERE name = ?',
    [name],
  );
  if (dup) {
    return { error: fail(40014, '已存在同名分类'), status: 400 as const };
  }

  const maxSort = Number(
    db.get<{ m: number }>(
      'SELECT COALESCE(MAX(sort_order), 0) AS m FROM goods_library_categories WHERE is_sys_default = 0',
    )?.m ?? 0,
  );
  const maxId = Number(
    db.get<{ m: number }>('SELECT COALESCE(MAX(id), 28408500) AS m FROM goods_library_categories')?.m ?? 28408500,
  );
  const nextId = Math.max(maxId + 1, 28408501);
  const nextSort = maxSort + 1;

  db.run(
    `INSERT INTO goods_library_categories (id, captain_id, name, sort_order, is_sys_default)
     VALUES (?, ?, ?, ?, 0)`,
    [nextId, captainId, name, nextSort],
  );

  const list = queryGoodsLibraryCategories(db, [captainId]);
  const created = list.find((c) => c.category_id === nextId)!;
  return { status: 200 as const, data: created };
}

function updateGoodsLibraryCategory(
  db: DatabaseClient,
  rawId: unknown,
  rawName: unknown,
  actorUserId: number,
  isAdmin: boolean,
  captainIds: number[] | null,
) {
  const id = Number(rawId);
  const name = String(rawName ?? '').trim();
  if (!id || Number.isNaN(id)) {
    return { error: fail(40015, '分类 ID 非法'), status: 400 as const };
  }
  if (!name) {
    return { error: fail(40011, '分类名称不能为空'), status: 400 as const };
  }
  if (name.length > 20) {
    return { error: fail(40012, '分类名称不能超过 20 个字'), status: 400 as const };
  }
  const existing = db.get<{ id: number; captain_id: number; is_sys_default: number }>(
    'SELECT id, captain_id, is_sys_default FROM goods_library_categories WHERE id = ?',
    [id],
  );
  if (!existing) {
    return { error: fail(40411, '商品库分类不存在'), status: 404 as const };
  }
  if (existing.is_sys_default === 1 || existing.id === DEFAULT_UNCATEGORIZED_ID) {
    return { error: fail(40016, '系统默认分类不可修改'), status: 400 as const };
  }
  if (!isAdmin && Number(existing.captain_id) !== actorUserId) {
    return { error: fail(40303, '无权修改其他团长的商品库分类'), status: 403 as const };
  }
  const dup = db.get<{ id: number }>(
    'SELECT id FROM goods_library_categories WHERE name = ? AND id != ?',
    [name, id],
  );
  if (dup) {
    return { error: fail(40014, '已存在同名分类'), status: 400 as const };
  }

  db.run('UPDATE goods_library_categories SET name = ? WHERE id = ?', [name, id]);
  const list = queryGoodsLibraryCategories(db, captainIds);
  const updated = list.find((c) => c.category_id === id)!;
  return { status: 200 as const, data: updated };
}

function deleteGoodsLibraryCategory(db: DatabaseClient, rawId: unknown, actorUserId: number, isAdmin: boolean) {
  const id = Number(rawId);
  if (!id || Number.isNaN(id)) {
    return { error: fail(40015, '分类 ID 非法'), status: 400 as const };
  }
  const existing = db.get<{ id: number; captain_id: number; is_sys_default: number }>(
    'SELECT id, captain_id, is_sys_default FROM goods_library_categories WHERE id = ?',
    [id],
  );
  if (!existing) {
    return { error: fail(40411, '商品库分类不存在'), status: 404 as const };
  }
  if (existing.is_sys_default === 1 || existing.id === DEFAULT_UNCATEGORIZED_ID) {
    return { error: fail(40017, '系统默认「未分类」不可删除'), status: 400 as const };
  }
  if (!isAdmin && Number(existing.captain_id) !== actorUserId) {
    return { error: fail(40303, '无权删除其他团长的商品库分类'), status: 403 as const };
  }

  db.transaction(() => {
    db.run(
      `UPDATE goods
       SET library_category_id = ?, updated_at = datetime('now')
       WHERE library_category_id = ?`,
      [DEFAULT_UNCATEGORIZED_ID, id],
    );
    db.run('DELETE FROM goods_library_categories WHERE id = ?', [id]);
  });

  return { status: 200 as const, data: { id, category_id: id, deleted: true } };
}

function sortGoodsLibraryCategories(
  db: DatabaseClient,
  rawIds: unknown,
  actorUserId: number,
  isAdmin: boolean,
  captainIds: number[] | null,
) {
  if (!Array.isArray(rawIds) || rawIds.length === 0) {
    return { error: fail(40018, '分类排序列表不能为空'), status: 400 as const };
  }
  const ids = rawIds.map((v) => Number(v)).filter((n) => Number.isFinite(n) && n > 0);
  if (ids.length === 0) {
    return { error: fail(40018, '分类排序列表不能为空'), status: 400 as const };
  }

  db.transaction(() => {
    // Push existing non-default categories past the reordered prefix so partial or full lists sort deterministically
    if (isAdmin) {
      db.run('UPDATE goods_library_categories SET sort_order = sort_order + ? WHERE is_sys_default = 0', [
        ids.length + 100,
      ]);
      ids.forEach((catId, index) => {
        db.run('UPDATE goods_library_categories SET sort_order = ? WHERE id = ?', [index + 1, catId]);
      });
    } else {
      db.run('UPDATE goods_library_categories SET sort_order = sort_order + ? WHERE is_sys_default = 0 AND captain_id = ?', [
        ids.length + 100,
        actorUserId,
      ]);
      ids.forEach((catId, index) => {
        db.run('UPDATE goods_library_categories SET sort_order = ? WHERE id = ? AND captain_id = ?', [
          index + 1,
          catId,
          actorUserId,
        ]);
      });
    }
  });

  return {
    status: 200 as const,
    data: {
      sorted: true,
      category_id_list: ids,
      list: queryGoodsLibraryCategories(db, captainIds),
    },
  };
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

  // 6. KTT-compatible goods library custom categories (query / create / update / delete / sort)
  const handleKttLibQuery = async (request: FastifyRequest, reply: FastifyReply) => {
    const scope = resolveCategoryQueryScope(db, request);
    if (!scope.ok) return reply.code(scope.status).send(scope.body);
    const list = queryGoodsLibraryCategories(db, scope.captainIds);
    return ok({
      list,
      total: list.length,
      upper_limit: GOODS_LIBRARY_UPPER_LIMIT,
      predefined_category_names: PREDEFINED_CATEGORY_NAMES,
      category_name_list: list.map((c) => ({
        category_id: c.category_id,
        category_name: c.category_name,
      })),
    });
  };
  app.get('/api/ktt_group/goods_library/category/query', handleKttLibQuery);
  app.post('/api/ktt_group/goods_library/category/query', handleKttLibQuery);

  app.post<{ Body: { category_name?: string; categoryName?: string; name?: string } }>(
    '/api/ktt_group/goods_library/category/create',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const b = request.body || {};
      const res = createGoodsLibraryCategory(
        db,
        request.authUser!.userId,
        b.category_name ?? b.categoryName ?? b.name,
      );
      if ('error' in res) return reply.code(res.status).send(res.error);
      return ok(res.data);
    },
  );

  app.post<{
    Body: {
      category_id?: number;
      categoryId?: number;
      id?: number;
      category_name?: string;
      categoryName?: string;
      name?: string;
    };
  }>(
    '/api/ktt_group/goods_library/category/update',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const b = request.body || {};
      const isAdmin = request.authUser!.role === 'admin' || Boolean(resolvePlatformActor(db, request.authUser!));
      const res = updateGoodsLibraryCategory(
        db,
        b.category_id ?? b.categoryId ?? b.id,
        b.category_name ?? b.categoryName ?? b.name,
        request.authUser!.userId,
        isAdmin,
        captainIdsForMutationList(db, request, request.authUser!.userId, isAdmin),
      );
      if ('error' in res) return reply.code(res.status).send(res.error);
      return ok(res.data);
    },
  );

  app.post<{ Body: { category_id?: number; categoryId?: number; id?: number } }>(
    '/api/ktt_group/goods_library/category/delete',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const b = request.body || {};
      const res = deleteGoodsLibraryCategory(db, b.category_id ?? b.categoryId ?? b.id, request.authUser!.userId, request.authUser!.role === 'admin' || Boolean(resolvePlatformActor(db, request.authUser!)));
      if ('error' in res) return reply.code(res.status).send(res.error);
      return ok(res.data);
    },
  );

  app.post<{
    Body: { category_id_list?: Array<number | string>; categoryIdList?: Array<number | string>; ids?: Array<number | string> };
  }>(
    '/api/ktt_group/goods_library/category/sort',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const b = request.body || {};
      const isAdmin = request.authUser!.role === 'admin' || Boolean(resolvePlatformActor(db, request.authUser!));
      const res = sortGoodsLibraryCategories(
        db,
        b.category_id_list ?? b.categoryIdList ?? b.ids,
        request.authUser!.userId,
        isAdmin,
        captainIdsForMutationList(db, request, request.authUser!.userId, isAdmin),
      );
      if ('error' in res) return reply.code(res.status).send(res.error);
      return ok(res.data);
    },
  );

  // 6b. Unified RESTful goods library custom categories (shared by PC + Mini-program)
  app.get('/api/goods-library/categories', async (request, reply) => {
    const scope = resolveCategoryQueryScope(db, request);
    if (!scope.ok) return reply.code(scope.status).send(scope.body);
    const list = queryGoodsLibraryCategories(db, scope.captainIds);
    return ok({
      list,
      total: list.length,
      upperLimit: GOODS_LIBRARY_UPPER_LIMIT,
      predefinedCategoryNames: PREDEFINED_CATEGORY_NAMES,
    });
  });

  app.post<{ Body: { name?: string; categoryName?: string; category_name?: string } }>(
    '/api/goods-library/categories',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const b = request.body || {};
      const res = createGoodsLibraryCategory(
        db,
        request.authUser!.userId,
        b.name ?? b.categoryName ?? b.category_name,
      );
      if ('error' in res) return reply.code(res.status).send(res.error);
      return reply.code(201).send(ok(res.data));
    },
  );

  app.put<{
    Body: { ids?: Array<number | string>; categoryIdList?: Array<number | string>; category_id_list?: Array<number | string> };
  }>(
    '/api/goods-library/categories/sort',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const b = request.body || {};
      const isAdmin = request.authUser!.role === 'admin' || Boolean(resolvePlatformActor(db, request.authUser!));
      const res = sortGoodsLibraryCategories(
        db,
        b.ids ?? b.categoryIdList ?? b.category_id_list,
        request.authUser!.userId,
        isAdmin,
        captainIdsForMutationList(db, request, request.authUser!.userId, isAdmin),
      );
      if ('error' in res) return reply.code(res.status).send(res.error);
      return ok(res.data);
    },
  );

  app.put<{
    Params: { id: string };
    Body: { name?: string; categoryName?: string; category_name?: string };
  }>(
    '/api/goods-library/categories/:id',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const b = request.body || {};
      const isAdmin = request.authUser!.role === 'admin' || Boolean(resolvePlatformActor(db, request.authUser!));
      const res = updateGoodsLibraryCategory(
        db,
        request.params.id,
        b.name ?? b.categoryName ?? b.category_name,
        request.authUser!.userId,
        isAdmin,
        captainIdsForMutationList(db, request, request.authUser!.userId, isAdmin),
      );
      if ('error' in res) return reply.code(res.status).send(res.error);
      return ok(res.data);
    },
  );

  app.delete<{ Params: { id: string } }>(
    '/api/goods-library/categories/:id',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const res = deleteGoodsLibraryCategory(db, request.params.id, request.authUser!.userId, request.authUser!.role === 'admin' || Boolean(resolvePlatformActor(db, request.authUser!)));
      if ('error' in res) return reply.code(res.status).send(res.error);
      return ok(res.data);
    },
  );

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