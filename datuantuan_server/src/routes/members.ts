import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireCaptain } from '../middleware/auth.js';
import { resolvePlatformActor } from '../middleware/platform-rbac.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

function isPlatformOrAdmin(db: DatabaseClient, request: FastifyRequest): boolean {
  return request.authUser?.role === 'admin' || Boolean(request.authUser && resolvePlatformActor(db, request.authUser));
}

export function registerMemberRoutes(app: FastifyInstance, db: DatabaseClient): void {
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/members',
    { preHandler: requireCaptain },
    async (request) => {
      const { page, pageSize, offset } = parsePageParams(request.query);
      const isAdmin = isPlatformOrAdmin(db, request);
      const uid = request.authUser!.userId;
      const where: string[] = ["u.role = 'member'"];
      const params: SqlValue[] = [];

      if (!isAdmin) {
        where.push(
          'u.id IN (SELECT buyer_id FROM orders WHERE captain_id = ? UNION SELECT follower_id FROM captain_follows WHERE captain_id = ?)',
        );
        params.push(uid, uid);
      }
      if (request.query.keyword) {
        where.push('(u.nickname LIKE ? OR u.phone LIKE ? OR u.real_name LIKE ?)');
        const kw = `%${String(request.query.keyword).trim()}%`;
        params.push(kw, kw, kw);
      }
      const whereSql = where.join(' AND ');
      const total = Number(
        db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM users u WHERE ${whereSql}`, params)?.c ?? 0,
      );
      const joinFilter = isAdmin ? '' : ' AND o.captain_id = ?';
      const joinParams: SqlValue[] = isAdmin ? [] : [uid];
      const list = db.all(
        `SELECT u.id, u.nickname, u.avatar_url, u.phone, u.real_name, u.status, u.created_at,
                COUNT(o.id) AS order_count,
                COALESCE(SUM(o.paid_amount_fen), 0) AS total_spent_fen
         FROM users u
         LEFT JOIN orders o ON o.buyer_id = u.id${joinFilter}
         WHERE ${whereSql}
         GROUP BY u.id
         ORDER BY u.id DESC
         LIMIT ? OFFSET ?`,
        [...joinParams, ...params, pageSize, offset],
      );
      return ok({ page, pageSize, total, list });
    },
  );

  app.get<{ Params: { id: string } }>(
    '/api/members/:id',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const id = Number(request.params.id);
      const isAdmin = isPlatformOrAdmin(db, request);
      const uid = request.authUser!.userId;
      const member = db.get<Record<string, unknown>>(
        'SELECT id, role, nickname, avatar_url, phone, real_name, status, created_at FROM users WHERE id = ?',
        [id],
      );
      if (!member) {
        return reply.code(404).send(fail(40405, '团员不存在'));
      }
      if (!isAdmin && id !== uid) {
        if (String(member.role) !== 'member') {
          return reply.code(403).send(fail(40303, '无权查看该用户信息'));
        }
        const linked = db.get<{ ok: number }>(
          `SELECT 1 AS ok WHERE EXISTS (SELECT 1 FROM orders WHERE buyer_id = ? AND captain_id = ?)
             OR EXISTS (SELECT 1 FROM captain_follows WHERE follower_id = ? AND captain_id = ?)`,
          [id, uid, id, uid],
        );
        if (!linked) {
          return reply.code(403).send(fail(40303, '无权查看该团员信息'));
        }
      }
      const recentOrders = isAdmin
        ? db.all(
            'SELECT id, order_sn, total_amount_fen, status, created_at FROM orders WHERE buyer_id = ? ORDER BY id DESC LIMIT 10',
            [id],
          )
        : db.all(
            'SELECT id, order_sn, total_amount_fen, status, created_at FROM orders WHERE buyer_id = ? AND captain_id = ? ORDER BY id DESC LIMIT 10',
            [id, uid],
          );
      return ok({ ...member, recentOrders });
    },
  );
}
