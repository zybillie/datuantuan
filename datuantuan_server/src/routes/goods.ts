import type { FastifyInstance } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { DEFAULT_UNCATEGORIZED_ID } from '../db/seed.js';
import { extractToken, requireAuth, requireCaptain, type AuthUser } from '../middleware/auth.js';
import { resolvePlatformActor } from '../middleware/platform-rbac.js';
import {
  CATALOG_GOODS_SQL,
  PUBLIC_GOODS_SQL,
  canReadGoodsManageDetail,
  isPublicGoodsRow,
  resolveListViewer,
  sanitizeGoodsRow,
} from '../services/list-access.js';
import { fail, ok, parsePageParams } from '../utils/response.js';
import { isNonNegativeAmountFen, isPositiveAmountFen, MAX_ORDER_AMOUNT_FEN } from '../utils/money-limits.js';

function checkGoodsManagePermission(
  db: DatabaseClient,
  authUser: AuthUser,
  captainId: number,
): { code: number; msg: string } | null {
  const actorUserId = Number(authUser.userId);
  if (actorUserId === captainId) {
    return null;
  }
  if (resolvePlatformActor(db, authUser)) {
    return null;
  }
  const ca = db.get<Record<string, unknown>>(
    "SELECT id, perm_activity_manage FROM captain_admins WHERE captain_id = ? AND admin_user_id = ? AND status = 'active'",
    [captainId, actorUserId],
  );
  if (!ca) {
    return { code: 40303, msg: '无权修改或删除他人商品' };
  }
  if (Number(ca.perm_activity_manage) !== 1) {
    return { code: 40321, msg: '团长管理员未开启权限：activity_manage' };
  }
  return null;
}

function resolveLibraryCategoryId(db: DatabaseClient, rawId: unknown): number {
  const num = Number(rawId);
  if (Number.isFinite(num) && num > 0) {
    const exists = db.get<{ id: number }>('SELECT id FROM goods_library_categories WHERE id = ?', [num]);
    if (exists) return num;
  }
  return DEFAULT_UNCATEGORIZED_ID;
}

function parseImagesField(rawImages: unknown, rawImagesJson: unknown): { provided: boolean; images: string[] } {
  const cleanList = (arr: unknown[]): string[] =>
    arr.map((item) => String(item ?? '').trim()).filter(Boolean);

  if (rawImages !== undefined) {
    if (Array.isArray(rawImages)) {
      return { provided: true, images: cleanList(rawImages) };
    }
    if (typeof rawImages === 'string') {
      const trimmed = rawImages.trim();
      if (!trimmed) return { provided: true, images: [] };
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return { provided: true, images: cleanList(parsed) };
      } catch {
        return { provided: true, images: [trimmed] };
      }
    }
  }

  if (rawImagesJson !== undefined) {
    if (Array.isArray(rawImagesJson)) {
      return { provided: true, images: cleanList(rawImagesJson) };
    }
    if (typeof rawImagesJson === 'string') {
      const trimmed = rawImagesJson.trim();
      if (!trimmed) return { provided: true, images: [] };
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return { provided: true, images: cleanList(parsed) };
      } catch {
        return { provided: true, images: [] };
      }
    }
  }

  return { provided: false, images: [] };
}

function parseStoredImagesJson(raw: unknown): string[] {
  if (typeof raw !== 'string' || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map((v) => String(v ?? '').trim()).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function applyGoodsListFilters(query: Record<string, unknown>, where: string[], params: SqlValue[]): void {
  if (query.status) {
    where.push('status = ?');
    params.push(Number(query.status));
  }
  const libCatRaw = query.libraryCategoryId ?? query.library_category_id ?? query.category_id;
  if (libCatRaw !== undefined && libCatRaw !== '' && Number(libCatRaw) > 0) {
    where.push('library_category_id = ?');
    params.push(Number(libCatRaw));
  }
  if (query.platformCategoryId) {
    where.push('platform_category_id = ?');
    params.push(Number(query.platformCategoryId));
  }
  if (query.keyword) {
    where.push('(title LIKE ? OR subtitle LIKE ?)');
    const kw = `%${String(query.keyword).trim()}%`;
    params.push(kw, kw);
  }
}

export function registerGoodsRoutes(app: FastifyInstance, db: DatabaseClient): void {
  app.get<{ Querystring: Record<string, unknown> }>('/api/goods', async (request, reply) => {
    const viewer = resolveListViewer(db, request);
    if (viewer.kind === 'invalid') {
      return reply.code(401).send(fail(40102, '访问令牌无效或已过期'));
    }
    const { page, pageSize, offset } = parsePageParams(request.query);
    const where: string[] = [];
    const params: SqlValue[] = [];
    const manage = viewer.kind === 'captain' || viewer.kind === 'platform';

    if (manage) {
      where.push('status != 3');
      if (viewer.kind === 'captain') {
        where.push(`captain_id IN (${viewer.captainIds.map(() => '?').join(', ')})`);
        params.push(...viewer.captainIds);
        where.push("COALESCE(source_type, 'captain_self') = 'captain_self'");
      }
    } else {
      where.push(PUBLIC_GOODS_SQL);
    }

    const listQuery = manage ? request.query : { ...request.query, status: undefined };
    applyGoodsListFilters(listQuery, where, params);

    const whereSql = where.join(' AND ');
    const total = Number(
      db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM goods WHERE ${whereSql}`, params)?.c ?? 0,
    );
    const rows = db.all<Record<string, unknown>>(
      `SELECT * FROM goods WHERE ${whereSql} ORDER BY id DESC LIMIT ? OFFSET ?`,
      [...params, pageSize, offset],
    );
    const list = rows.map((row) => sanitizeGoodsRow(row, viewer, manage ? 'manage' : 'public'));
    return ok({ page, pageSize, total, list });
  });

  app.get<{ Querystring: Record<string, unknown> }>('/api/goods/catalog', async (request, reply) => {
    const viewer = resolveListViewer(db, request);
    if (viewer.kind === 'invalid') {
      return reply.code(401).send(fail(40102, '访问令牌无效或已过期'));
    }
    if (viewer.kind === 'public') {
      if (!extractToken(request)) {
        return reply.code(401).send(fail(40101, '未登录或缺少访问令牌'));
      }
      return reply.code(403).send(fail(40302, '无权限访问选品列表'));
    }
    const { page, pageSize, offset } = parsePageParams(request.query);
    const where: string[] = [CATALOG_GOODS_SQL];
    const params: SqlValue[] = [];
    applyGoodsListFilters(request.query, where, params);
    if (request.query.sourceType || request.query.source_type) {
      const source = String(request.query.sourceType || request.query.source_type);
      if (source === 'platform_supply' || source === 'supplier') {
        where.push('source_type = ?');
        params.push(source);
      }
    }
    const whereSql = where.join(' AND ');
    const total = Number(
      db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM goods WHERE ${whereSql}`, params)?.c ?? 0,
    );
    const rows = db.all<Record<string, unknown>>(
      `SELECT * FROM goods WHERE ${whereSql} ORDER BY id DESC LIMIT ? OFFSET ?`,
      [...params, pageSize, offset],
    );
    const list = rows.map((row) => sanitizeGoodsRow(row, viewer, 'catalog'));
    return ok({ page, pageSize, total, list });
  });

  app.get<{ Params: { id: string } }>('/api/goods/:id', async (request, reply) => {
    const viewer = resolveListViewer(db, request);
    if (viewer.kind === 'invalid') {
      return reply.code(401).send(fail(40102, '访问令牌无效或已过期'));
    }
    const id = Number(request.params.id);
    const item = db.get<Record<string, unknown>>('SELECT * FROM goods WHERE id = ? AND status != 3', [id]);
    if (!item) {
      return reply.code(404).send(fail(40402, '商品不存在'));
    }
    const canManage = canReadGoodsManageDetail(viewer, Number(item.captain_id));
    const sourceType = String(item.source_type || 'captain_self');
    const publicReadable =
      Number(item.status) === 1 &&
      String(item.audit_status || 'approved') === 'approved' &&
      (isPublicGoodsRow(item) || sourceType === 'platform_supply' || sourceType === 'supplier');
    if (!canManage && !publicReadable) {
      return reply.code(404).send(fail(40402, '商品不存在'));
    }
    const skus = db.all('SELECT * FROM goods_skus WHERE goods_id = ? ORDER BY id ASC', [id]);
    const sanitized = sanitizeGoodsRow(item, viewer, canManage ? 'manage' : 'public');
    return ok({ ...sanitized, skus });
  });

  app.post<{
    Body: {
      title?: string;
      subtitle?: string;
      libraryCategoryId?: number;
      library_category_id?: number;
      category_id?: number;
      platformCategoryId?: number;
      platformCategoryPath?: string;
      coverUrl?: string;
      cover_url?: string;
      images?: string[] | string;
      images_json?: string | string[];
      priceFen?: number;
      originalPriceFen?: number;
      stock?: number;
      status?: number;
      skus?: Array<{ skuName: string; priceFen: number; stock: number; skuCode?: string }>;
    };
  }>('/api/goods', { preHandler: requireCaptain }, async (request, reply) => {
    const b = request.body || {};
    const title = String(b.title || '').trim();
    if (!title) {
      return reply.code(400).send(fail(40002, '商品名称不能为空'));
    }
    const rawPrice = Number(b.priceFen);
    if (!isPositiveAmountFen(rawPrice)) {
      return reply.code(400).send(fail(40003, `商品价格须为正整数且不超过 ${MAX_ORDER_AMOUNT_FEN} 分`));
    }
    const priceFen = rawPrice;
    if (b.originalPriceFen !== undefined && b.originalPriceFen !== null && !isNonNegativeAmountFen(Number(b.originalPriceFen))) {
      return reply.code(400).send(fail(40003, `原价须为不超过 ${MAX_ORDER_AMOUNT_FEN} 分的非负整数`));
    }
    const rawStock = b.stock !== undefined ? Number(b.stock) : 0;
    if (!Number.isSafeInteger(rawStock) || rawStock < 0) {
      return reply.code(400).send(fail(40004, '商品库存须为非负整数'));
    }
    const stock = rawStock;
    if (Array.isArray(b.skus)) {
      for (const sku of b.skus) {
        if (!isPositiveAmountFen(Number(sku.priceFen))) {
          return reply.code(400).send(fail(40003, 'SKU 价格须为正整数且不超过 100 万元（单位：分）'));
        }
        const skuStock = Number(sku.stock ?? 0);
        if (!Number.isSafeInteger(skuStock) || skuStock < 0) {
          return reply.code(400).send(fail(40004, 'SKU 库存须为非负整数'));
        }
      }
    }
    const libCatId = resolveLibraryCategoryId(
      db,
      b.libraryCategoryId ?? b.library_category_id ?? b.category_id,
    );

    const parsedImages = parseImagesField(b.images, b.images_json);
    const rawCover = b.coverUrl !== undefined ? b.coverUrl : b.cover_url;
    let coverUrl = rawCover !== undefined ? String(rawCover || '').trim() : '';
    let images = parsedImages.images;
    if (!coverUrl && images.length > 0) {
      coverUrl = images[0];
    } else if (coverUrl && !parsedImages.provided) {
      images = [coverUrl];
    }

    const goodsId = db.transaction(() => {
      const res = db.run(
        `INSERT INTO goods
          (captain_id, library_category_id, platform_category_id, platform_category_path, title, subtitle, cover_url, images_json, price_fen, original_price_fen, stock, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          request.authUser!.userId,
          libCatId,
          b.platformCategoryId ?? null,
          String(b.platformCategoryPath || ''),
          title,
          String(b.subtitle || ''),
          coverUrl,
          JSON.stringify(images),
          priceFen,
          Math.max(0, Number(b.originalPriceFen ?? priceFen)),
          stock,
          b.status === 2 ? 2 : 1,
        ],
      );
      if (Array.isArray(b.skus)) {
        for (const sku of b.skus) {
          db.run(
            `INSERT INTO goods_skus (goods_id, sku_name, price_fen, stock, sku_code) VALUES (?, ?, ?, ?, ?)`,
            [res.lastInsertRowid, sku.skuName, Math.max(0, Number(sku.priceFen)), Math.max(0, Number(sku.stock)), sku.skuCode || ''],
          );
        }
      }
      return res.lastInsertRowid;
    });

    const created = db.get<Record<string, unknown>>('SELECT * FROM goods WHERE id = ?', [goodsId]);
    const skus = db.all('SELECT * FROM goods_skus WHERE goods_id = ?', [goodsId]);
    const viewer = resolveListViewer(db, request);
    const sanitized = sanitizeGoodsRow(created || {}, viewer, 'manage');
    return reply.code(201).send(ok({ ...sanitized, skus }));
  });

  app.put<{
    Params: { id: string };
    Body: Record<string, unknown>;
  }>('/api/goods/:id', { preHandler: requireAuth }, async (request, reply) => {
    const id = Number(request.params.id);
    const existing = db.get<Record<string, unknown>>('SELECT * FROM goods WHERE id = ? AND status != 3', [id]);
    if (!existing) {
      return reply.code(404).send(fail(40402, '商品不存在'));
    }
    const denied = checkGoodsManagePermission(db, request.authUser!, Number(existing.captain_id));
    if (denied) {
      return reply.code(403).send(fail(denied.code, denied.msg));
    }
    const b = request.body || {};
    if (b.priceFen !== undefined && !isPositiveAmountFen(Number(b.priceFen))) {
      return reply.code(400).send(fail(40003, `商品价格须为正整数且不超过 ${MAX_ORDER_AMOUNT_FEN} 分`));
    }
    if (b.stock !== undefined && (!Number.isSafeInteger(Number(b.stock)) || Number(b.stock) < 0)) {
      return reply.code(400).send(fail(40004, '商品库存须为非负整数'));
    }
    const incomingLibCat = b.libraryCategoryId ?? b.library_category_id ?? b.category_id;
    const nextLibCat =
      incomingLibCat !== undefined
        ? resolveLibraryCategoryId(db, incomingLibCat)
        : (existing.library_category_id as SqlValue);

    const coverProvided = b.coverUrl !== undefined || b.cover_url !== undefined;
    const rawCover = b.coverUrl !== undefined ? b.coverUrl : b.cover_url;
    const parsedImages = parseImagesField(b.images, b.images_json);
    const existingCover = String(existing.cover_url || '').trim();
    const existingImages = parseStoredImagesJson(existing.images_json);

    let nextCoverUrl = coverProvided ? String(rawCover ?? '').trim() : existingCover;
    let nextImages = parsedImages.provided ? parsedImages.images : existingImages;

    if (!coverProvided && parsedImages.provided && !nextCoverUrl && nextImages.length > 0) {
      nextCoverUrl = nextImages[0];
    } else if (coverProvided && !parsedImages.provided && nextCoverUrl && nextImages.length === 0) {
      nextImages = [nextCoverUrl];
    }

    db.run(
      `UPDATE goods SET
        title = ?, subtitle = ?, library_category_id = ?, platform_category_id = ?,
        platform_category_path = ?, cover_url = ?, images_json = ?, price_fen = ?, stock = ?, status = ?, updated_at = datetime('now')
       WHERE id = ?`,
      [
        b.title !== undefined ? String(b.title) : String(existing.title),
        b.subtitle !== undefined ? String(b.subtitle) : String(existing.subtitle),
        nextLibCat,
        b.platformCategoryId !== undefined ? Number(b.platformCategoryId) : (existing.platform_category_id as SqlValue),
        b.platformCategoryPath !== undefined ? String(b.platformCategoryPath) : String(existing.platform_category_path),
        nextCoverUrl,
        JSON.stringify(nextImages),
        b.priceFen !== undefined ? Number(b.priceFen) : Number(existing.price_fen),
        b.stock !== undefined ? Number(b.stock) : Number(existing.stock),
        b.status !== undefined ? Number(b.status) : Number(existing.status),
        id,
      ],
    );
    const updated = db.get<Record<string, unknown>>('SELECT * FROM goods WHERE id = ?', [id]);
    const viewer = resolveListViewer(db, request);
    return ok(sanitizeGoodsRow(updated || {}, viewer, 'manage'));
  });

  app.delete<{ Params: { id: string } }>('/api/goods/:id', { preHandler: requireAuth }, async (request, reply) => {
    const id = Number(request.params.id);
    const existing = db.get<Record<string, unknown>>('SELECT * FROM goods WHERE id = ? AND status != 3', [id]);
    if (!existing) {
      return reply.code(404).send(fail(40402, '商品不存在'));
    }
    const denied = checkGoodsManagePermission(db, request.authUser!, Number(existing.captain_id));
    if (denied) {
      return reply.code(403).send(fail(denied.code, denied.msg));
    }
    db.run("UPDATE goods SET status = 3, updated_at = datetime('now') WHERE id = ? AND status != 3", [id]);
    return ok({ id, deleted: true });
  });
}