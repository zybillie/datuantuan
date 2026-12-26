import type { FastifyInstance } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth, type AuthUser } from '../middleware/auth.js';
import { resolvePlatformActor } from '../middleware/platform-rbac.js';
import { captainBusinessBlock } from '../services/captain-status.js';
import {
  PUBLIC_ACTIVITY_SQL,
  canManageCaptain,
  isPublicActivityRow,
  resolveListViewer,
  sanitizeActivityRow,
} from '../services/list-access.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

function checkActivityManagePermission(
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
    return { code: 40303, msg: '无权修改他人团购活动' };
  }
  if (Number(ca.perm_activity_manage) !== 1) {
    return { code: 40321, msg: '团长管理员未开启权限：activity_manage' };
  }
  return null;
}

export function registerActivityRoutes(app: FastifyInstance, db: DatabaseClient): void {
  app.get<{ Querystring: Record<string, unknown> }>('/api/activities', async (request, reply) => {
    const viewer = resolveListViewer(db, request);
    if (viewer.kind === 'invalid') {
      return reply.code(401).send(fail(40102, '访问令牌无效或已过期'));
    }
    const { page, pageSize, offset } = parsePageParams(request.query);
    const manage = viewer.kind === 'captain' || viewer.kind === 'platform';
    const where: string[] = manage ? ['COALESCE(is_deleted, 0) = 0'] : [PUBLIC_ACTIVITY_SQL];
    const params: SqlValue[] = [];
    if (viewer.kind === 'captain') {
      where.push(`captain_id IN (${viewer.captainIds.map(() => '?').join(', ')})`);
      params.push(...viewer.captainIds);
    }
    if (request.query.status) {
      where.push('status = ?');
      params.push(Number(request.query.status));
    }
    if (request.query.keyword) {
      where.push('title LIKE ?');
      params.push(`%${String(request.query.keyword).trim()}%`);
    }
    const whereSql = where.join(' AND ');
    const total = Number(
      db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM activities WHERE ${whereSql}`, params)?.c ?? 0,
    );
    const rows = db.all<Record<string, unknown>>(
      `SELECT * FROM activities WHERE ${whereSql} ORDER BY id DESC LIMIT ? OFFSET ?`,
      [...params, pageSize, offset],
    );
    const list = rows.map((row) => sanitizeActivityRow(row, manage ? 'manage' : 'public'));
    return ok({ page, pageSize, total, list });
  });

  app.get<{ Params: { id: string } }>('/api/activities/:id', async (request, reply) => {
    const viewer = resolveListViewer(db, request);
    if (viewer.kind === 'invalid') {
      return reply.code(401).send(fail(40102, '访问令牌无效或已过期'));
    }
    const id = Number(request.params.id);
    const activity = db.get<Record<string, unknown>>('SELECT * FROM activities WHERE id = ?', [id]);
    if (!activity) {
      return reply.code(404).send(fail(40403, '团购活动不存在'));
    }
    const canManage = canManageCaptain(viewer, Number(activity.captain_id));
    if (!canManage && !isPublicActivityRow(activity)) {
      return reply.code(404).send(fail(40403, '团购活动不存在'));
    }
    const goods = db.all(
      `SELECT ag.*, g.title, g.cover_url, g.platform_category_path
       FROM activity_goods ag
       LEFT JOIN goods g ON g.id = ag.goods_id
       WHERE ag.activity_id = ?
       ORDER BY ag.id ASC`,
      [id],
    );
    return ok({ ...sanitizeActivityRow(activity, canManage ? 'manage' : 'public'), goods });
  });

  app.post<{
    Body: {
      title?: string;
      description?: string;
      coverUrl?: string;
      status?: number;
      endTime?: string;
      goods?: Array<{ goodsId: number; priceFen: number; limitPerUser?: number; stock?: number }>;
    };
  }>('/api/activities', { preHandler: requireAuth }, async (request, reply) => {
    const b = request.body || {};
    const title = String(b.title || '').trim();
    if (!title) {
      return reply.code(400).send(fail(40003, '团购活动标题不能为空'));
    }
    const blocked = captainBusinessBlock(db, request.authUser!.userId);
    if (blocked) return reply.code(403).send(fail(blocked.code, blocked.msg));
    const activityId = db.transaction(() => {
      const res = db.run(
        `INSERT INTO activities (captain_id, title, description, cover_url, status, end_time)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          request.authUser!.userId,
          title,
          String(b.description || ''),
          String(b.coverUrl || ''),
          b.status ?? 1,
          String(b.endTime || ''),
        ],
      );
      if (Array.isArray(b.goods)) {
        for (const item of b.goods) {
          db.run(
            `INSERT INTO activity_goods (activity_id, goods_id, price_fen, limit_per_user, stock)
             VALUES (?, ?, ?, ?, ?)`,
            [
              res.lastInsertRowid,
              Number(item.goodsId),
              Math.max(0, Number(item.priceFen)),
              Math.max(0, Number(item.limitPerUser ?? 0)),
              Math.max(0, Number(item.stock ?? 0)),
            ],
          );
        }
      }
      return res.lastInsertRowid;
    });
    const created = db.get('SELECT * FROM activities WHERE id = ?', [activityId]);
    const goods = db.all('SELECT * FROM activity_goods WHERE activity_id = ?', [activityId]);
    return reply.code(201).send(ok({ ...created, goods }));
  });

  app.put<{
    Params: { id: string };
    Body: {
      title?: string;
      description?: string;
      coverUrl?: string;
      cover_url?: string;
      status?: number;
      endTime?: string;
      end_time?: string;
      goods?: Array<{ goodsId: number; priceFen: number; limitPerUser?: number; stock?: number }>;
    };
  }>('/api/activities/:id', { preHandler: requireAuth }, async (request, reply) => {
    const id = Number(request.params.id);
    const existing = db.get<Record<string, unknown>>('SELECT * FROM activities WHERE id = ?', [id]);
    if (!existing) {
      return reply.code(404).send(fail(40403, '团购活动不存在'));
    }
    const denied = checkActivityManagePermission(db, request.authUser!, Number(existing.captain_id));
    if (denied) {
      return reply.code(403).send(fail(denied.code, denied.msg));
    }
    const b = request.body || {};
    const fields: string[] = [];
    const params: SqlValue[] = [];

    if (b.title !== undefined) {
      const title = String(b.title).trim();
      if (!title) {
        return reply.code(400).send(fail(40003, '团购活动标题不能为空'));
      }
      fields.push('title = ?');
      params.push(title);
    }
    if (b.description !== undefined) {
      fields.push('description = ?');
      params.push(String(b.description));
    }
    const cover = b.coverUrl !== undefined ? b.coverUrl : b.cover_url;
    if (cover !== undefined) {
      fields.push('cover_url = ?');
      params.push(String(cover));
    }
    if (b.status !== undefined) {
      const status = Number(b.status);
      if (![1, 2, 3].includes(status)) {
        return reply.code(400).send(fail(40004, '活动状态非法（仅支持 1/2/3）'));
      }
      fields.push('status = ?');
      params.push(status);
    }
    const endTime = b.endTime !== undefined ? b.endTime : b.end_time;
    if (endTime !== undefined) {
      fields.push('end_time = ?');
      params.push(String(endTime));
    }

    db.transaction(() => {
      if (fields.length > 0) {
        fields.push("updated_at = datetime('now')");
        db.run(`UPDATE activities SET ${fields.join(', ')} WHERE id = ?`, [...params, id]);
      }
      if (Array.isArray(b.goods)) {
        db.run('DELETE FROM activity_goods WHERE activity_id = ?', [id]);
        for (const item of b.goods) {
          db.run(
            `INSERT INTO activity_goods (activity_id, goods_id, price_fen, limit_per_user, stock)
             VALUES (?, ?, ?, ?, ?)`,
            [
              id,
              Number(item.goodsId),
              Math.max(0, Number(item.priceFen)),
              Math.max(0, Number(item.limitPerUser ?? 0)),
              Math.max(0, Number(item.stock ?? 0)),
            ],
          );
        }
      }
    });

    const updated = db.get<Record<string, unknown>>('SELECT * FROM activities WHERE id = ?', [id]);
    const goods = db.all(
      `SELECT ag.*, g.title, g.cover_url, g.platform_category_path
       FROM activity_goods ag
       LEFT JOIN goods g ON g.id = ag.goods_id
       WHERE ag.activity_id = ?
       ORDER BY ag.id ASC`,
      [id],
    );
    return ok({ ...updated, goods });
  });

  app.put<{ Params: { id: string }; Body: { status?: number } }>(
    '/api/activities/:id/status',
    { preHandler: requireAuth },
    async (request, reply) => {
      const id = Number(request.params.id);
      const status = Number(request.body?.status);
      if (![1, 2, 3].includes(status)) {
        return reply.code(400).send(fail(40004, '活动状态非法（仅支持 1/2/3）'));
      }
      const existing = db.get<Record<string, unknown>>('SELECT * FROM activities WHERE id = ?', [id]);
      if (!existing) {
        return reply.code(404).send(fail(40403, '团购活动不存在'));
      }
      const denied = checkActivityManagePermission(db, request.authUser!, Number(existing.captain_id));
      if (denied) {
        return reply.code(403).send(fail(denied.code, denied.msg));
      }
      db.run("UPDATE activities SET status = ?, updated_at = datetime('now') WHERE id = ?", [
        status,
        id,
      ]);
      return ok(db.get('SELECT * FROM activities WHERE id = ?', [id]));
    },
  );
}
