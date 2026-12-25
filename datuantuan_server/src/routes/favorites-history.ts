import type { FastifyInstance } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth } from '../middleware/auth.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

type Row = Record<string, unknown>;

function resolveTargetSnapshot(
  db: DatabaseClient,
  targetType: string,
  targetId: number,
  body: Record<string, unknown>,
): { captainId: number; title: string; coverUrl: string; priceFen: number } {
  let captainId = Number(body.captainId ?? body.captain_id ?? 0) || 0;
  let title = String(body.title || '').trim();
  let coverUrl = String(body.coverUrl ?? body.cover_url ?? '').trim();
  let priceFen = Math.max(0, Math.floor(Number(body.priceFen ?? body.price_fen ?? 0) || 0));

  if (targetType === 'activity') {
    const act = db.get<Row>('SELECT captain_id, title, cover_url FROM activities WHERE id = ?', [targetId]);
    if (act) {
      captainId = Number(act.captain_id || captainId);
      title = title || String(act.title || '');
      coverUrl = coverUrl || String(act.cover_url || '');
    }
  } else if (targetType === 'goods') {
    const g = db.get<Row>('SELECT captain_id, title, cover_url, price_fen FROM goods WHERE id = ?', [targetId]);
    if (g) {
      captainId = Number(g.captain_id || captainId);
      title = title || String(g.title || '');
      coverUrl = coverUrl || String(g.cover_url || '');
      priceFen = priceFen || Number(g.price_fen || 0);
    }
  }
  return { captainId, title: title.slice(0, 120), coverUrl: coverUrl.slice(0, 500), priceFen };
}

function formatFavorite(row: Row) {
  return {
    id: Number(row.id),
    user_id: Number(row.user_id),
    target_type: String(row.target_type || ''),
    target_id: Number(row.target_id),
    captain_id: Number(row.captain_id || 0),
    title: String(row.title || ''),
    cover_url: String(row.cover_url || ''),
    price_fen: Number(row.price_fen || 0),
    created_at: String(row.created_at || ''),
  };
}

function formatHistory(row: Row) {
  return {
    id: Number(row.id),
    user_id: Number(row.user_id),
    target_type: String(row.target_type || ''),
    target_id: Number(row.target_id),
    captain_id: Number(row.captain_id || 0),
    title: String(row.title || ''),
    cover_url: String(row.cover_url || ''),
    price_fen: Number(row.price_fen || 0),
    view_count: Number(row.view_count || 1),
    viewed_at: String(row.viewed_at || ''),
    created_at: String(row.created_at || ''),
  };
}

export function registerFavoritesHistoryRoutes(app: FastifyInstance, db: DatabaseClient): void {
  // ===== 1. 收藏（按 user_id 严格隔离） =====
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/favorites',
    { preHandler: requireAuth },
    async (request) => {
      const uid = request.authUser!.userId;
      const { page, pageSize, offset } = parsePageParams(request.query);
      const targetType = String(request.query.targetType ?? request.query.target_type ?? '').trim();

      const where: string[] = ['user_id = ?'];
      const params: SqlValue[] = [uid];
      if (targetType === 'activity' || targetType === 'goods') {
        where.push('target_type = ?');
        params.push(targetType);
      }

      const whereSql = where.join(' AND ');
      const total = Number(
        db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM user_favorites WHERE ${whereSql}`, params)?.c ?? 0,
      );
      const rows = db.all<Row>(
        `SELECT * FROM user_favorites
         WHERE ${whereSql}
         ORDER BY created_at DESC, id DESC
         LIMIT ? OFFSET ?`,
        [...params, pageSize, offset],
      );
      return ok({ page, pageSize, total, list: rows.map(formatFavorite) });
    },
  );

  app.post<{ Body: Record<string, unknown> }>(
    '/api/favorites',
    { preHandler: requireAuth },
    async (request, reply) => {
      const uid = request.authUser!.userId;
      const body = request.body || {};
      const targetType = String(body.targetType ?? body.target_type ?? '').trim();
      const targetId = Number(body.targetId ?? body.target_id);
      if (!['activity', 'goods'].includes(targetType)) {
        return reply.code(400).send(fail(40081, '收藏类型仅支持 activity 或 goods'));
      }
      if (!Number.isInteger(targetId) || targetId <= 0) {
        return reply.code(400).send(fail(40082, '无效的收藏对象 ID'));
      }

      const snap = resolveTargetSnapshot(db, targetType, targetId, body);
      const existing = db.get<Row>(
        'SELECT * FROM user_favorites WHERE user_id = ? AND target_type = ? AND target_id = ?',
        [uid, targetType, targetId],
      );
      if (existing) {
        return ok(formatFavorite(existing));
      }

      const res = db.run(
        `INSERT INTO user_favorites (user_id, target_type, target_id, captain_id, title, cover_url, price_fen)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [uid, targetType, targetId, snap.captainId, snap.title, snap.coverUrl, snap.priceFen],
      );
      const created = db.get<Row>('SELECT * FROM user_favorites WHERE id = ?', [res.lastInsertRowid])!;
      return ok(formatFavorite(created));
    },
  );

  app.delete<{ Params: { id: string } }>(
    '/api/favorites/:id',
    { preHandler: requireAuth },
    async (request, reply) => {
      const uid = request.authUser!.userId;
      const id = Number(request.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return reply.code(400).send(fail(40083, '无效的收藏记录 ID'));
      }
      const existing = db.get<Row>('SELECT id, user_id FROM user_favorites WHERE id = ?', [id]);
      if (!existing) {
        return reply.code(404).send(fail(40481, '收藏记录不存在'));
      }
      if (Number(existing.user_id) !== uid) {
        return reply.code(403).send(fail(40381, '无权删除他人收藏记录'));
      }
      db.run('DELETE FROM user_favorites WHERE id = ? AND user_id = ?', [id, uid]);
      return ok({ deleted: true, id });
    },
  );

  // ===== 2. 浏览记录（按 user_id 严格隔离，去重更新 viewed_at） =====
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/browse-history',
    { preHandler: requireAuth },
    async (request) => {
      const uid = request.authUser!.userId;
      const { page, pageSize, offset } = parsePageParams(request.query);
      const targetType = String(request.query.targetType ?? request.query.target_type ?? '').trim();

      const where: string[] = ['user_id = ?'];
      const params: SqlValue[] = [uid];
      if (targetType === 'activity' || targetType === 'goods') {
        where.push('target_type = ?');
        params.push(targetType);
      }

      const whereSql = where.join(' AND ');
      const total = Number(
        db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM user_browse_history WHERE ${whereSql}`, params)?.c ?? 0,
      );
      const rows = db.all<Row>(
        `SELECT * FROM user_browse_history
         WHERE ${whereSql}
         ORDER BY viewed_at DESC, id DESC
         LIMIT ? OFFSET ?`,
        [...params, pageSize, offset],
      );
      return ok({ page, pageSize, total, list: rows.map(formatHistory) });
    },
  );

  app.post<{ Body: Record<string, unknown> }>(
    '/api/browse-history',
    { preHandler: requireAuth },
    async (request, reply) => {
      const uid = request.authUser!.userId;
      const body = request.body || {};
      const targetType = String(body.targetType ?? body.target_type ?? '').trim();
      const targetId = Number(body.targetId ?? body.target_id);
      if (!['activity', 'goods'].includes(targetType)) {
        return reply.code(400).send(fail(40084, '浏览类型仅支持 activity 或 goods'));
      }
      if (!Number.isInteger(targetId) || targetId <= 0) {
        return reply.code(400).send(fail(40085, '无效的浏览对象 ID'));
      }

      const snap = resolveTargetSnapshot(db, targetType, targetId, body);
      const existing = db.get<Row>(
        'SELECT id FROM user_browse_history WHERE user_id = ? AND target_type = ? AND target_id = ?',
        [uid, targetType, targetId],
      );
      if (existing) {
        db.run(
          `UPDATE user_browse_history
           SET captain_id = CASE WHEN ? > 0 THEN ? ELSE captain_id END,
               title = CASE WHEN ? != '' THEN ? ELSE title END,
               cover_url = CASE WHEN ? != '' THEN ? ELSE cover_url END,
               price_fen = CASE WHEN ? > 0 THEN ? ELSE price_fen END,
               view_count = view_count + 1,
               viewed_at = datetime('now')
           WHERE id = ? AND user_id = ?`,
          [
            snap.captainId,
            snap.captainId,
            snap.title,
            snap.title,
            snap.coverUrl,
            snap.coverUrl,
            snap.priceFen,
            snap.priceFen,
            Number(existing.id),
            uid,
          ],
        );
        const updated = db.get<Row>('SELECT * FROM user_browse_history WHERE id = ?', [Number(existing.id)])!;
        return ok(formatHistory(updated));
      }

      const res = db.run(
        `INSERT INTO user_browse_history (user_id, target_type, target_id, captain_id, title, cover_url, price_fen, view_count, viewed_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, 1, datetime('now'))`,
        [uid, targetType, targetId, snap.captainId, snap.title, snap.coverUrl, snap.priceFen],
      );
      const created = db.get<Row>('SELECT * FROM user_browse_history WHERE id = ?', [res.lastInsertRowid])!;
      return ok(formatHistory(created));
    },
  );

  // 单删（?id=123）或清空本人全部浏览记录（不传 id）
  app.delete<{ Querystring: Record<string, unknown> }>(
    '/api/browse-history',
    { preHandler: requireAuth },
    async (request, reply) => {
      const uid = request.authUser!.userId;
      const idRaw = request.query.id;
      if (idRaw !== undefined && String(idRaw).trim() !== '') {
        const id = Number(idRaw);
        if (!Number.isInteger(id) || id <= 0) {
          return reply.code(400).send(fail(40086, '无效的浏览记录 ID'));
        }
        const existing = db.get<Row>('SELECT id, user_id FROM user_browse_history WHERE id = ?', [id]);
        if (!existing) {
          return reply.code(404).send(fail(40482, '浏览记录不存在'));
        }
        if (Number(existing.user_id) !== uid) {
          return reply.code(403).send(fail(40382, '无权删除他人浏览记录'));
        }
        db.run('DELETE FROM user_browse_history WHERE id = ? AND user_id = ?', [id, uid]);
        return ok({ deleted: true, id, deleted_count: 1 });
      }
      const res = db.run('DELETE FROM user_browse_history WHERE user_id = ?', [uid]);
      return ok({ deleted: true, cleared_all: true, deleted_count: res.changes });
    },
  );

  // 兼容 REST 风格单删：DELETE /api/browse-history/:id
  app.delete<{ Params: { id: string } }>(
    '/api/browse-history/:id',
    { preHandler: requireAuth },
    async (request, reply) => {
      const uid = request.authUser!.userId;
      const id = Number(request.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return reply.code(400).send(fail(40086, '无效的浏览记录 ID'));
      }
      const existing = db.get<Row>('SELECT id, user_id FROM user_browse_history WHERE id = ?', [id]);
      if (!existing) {
        return reply.code(404).send(fail(40482, '浏览记录不存在'));
      }
      if (Number(existing.user_id) !== uid) {
        return reply.code(403).send(fail(40382, '无权删除他人浏览记录'));
      }
      db.run('DELETE FROM user_browse_history WHERE id = ? AND user_id = ?', [id, uid]);
      return ok({ deleted: true, id, deleted_count: 1 });
    },
  );
}
