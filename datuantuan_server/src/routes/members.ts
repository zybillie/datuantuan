import type { FastifyInstance } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth } from '../middleware/auth.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

export function registerMemberRoutes(app: FastifyInstance, db: DatabaseClient): void {
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/members',
    { preHandler: requireAuth },
    async (request) => {
      const { page, pageSize, offset } = parsePageParams(request.query);
      const where: string[] = ["role = 'member'"];
      const params: SqlValue[] = [];
      if (request.query.keyword) {
        where.push('(nickname LIKE ? OR phone LIKE ? OR real_name LIKE ?)');
        const kw = `%${String(request.query.keyword).trim()}%`;
        params.push(kw, kw, kw);
      }
      const whereSql = where.join(' AND ');
      const total = Number(
        db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM users WHERE ${whereSql}`, params)?.c ?? 0,
      );
      const list = db.all(
        `SELECT u.id, u.nickname, u.avatar_url, u.phone, u.real_name, u.status, u.created_at,
                COUNT(o.id) AS order_count,
                COALESCE(SUM(o.paid_amount_fen), 0) AS total_spent_fen
         FROM users u
         LEFT JOIN orders o ON o.buyer_id = u.id
         WHERE ${whereSql}
         GROUP BY u.id
         ORDER BY u.id DESC
         LIMIT ? OFFSET ?`,
        [...params, pageSize, offset],
      );
      return ok({ page, pageSize, total, list });
    },
  );

  app.get<{ Params: { id: string } }>(
    '/api/members/:id',
    { preHandler: requireAuth },
    async (request, reply) => {
      const id = Number(request.params.id);
      const member = db.get<Record<string, unknown>>(
        'SELECT id, role, nickname, avatar_url, phone, real_name, status, created_at FROM users WHERE id = ?',
        [id],
      );
      if (!member) {
        return reply.code(404).send(fail(40405, '团员不存在'));
      }
      const recentOrders = db.all(
        'SELECT id, order_sn, total_amount_fen, status, created_at FROM orders WHERE buyer_id = ? ORDER BY id DESC LIMIT 10',
        [id],
      );
      return ok({ ...member, recentOrders });
    },
  );
}
