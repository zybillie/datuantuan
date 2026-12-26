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
      const extraSelect = isAdmin
        ? `0 AS refund_amount_fen,
                0 AS points_balance,
                0 AS visit_count,
                '' AS last_visit_at,
                '' AS last_order_at,
                '' AS last_order_title,
                0 AS blocked,
                0 AS is_admin,
                0 AS is_helper,
                '' AS remark,
                0 AS captain_id`
        : `COALESCE((SELECT SUM(o2.refund_amount_fen) FROM orders o2 WHERE o2.buyer_id = u.id AND o2.captain_id = ?), 0) AS refund_amount_fen,
                COALESCE((SELECT ma.points_balance FROM member_accounts ma WHERE ma.user_id = u.id AND ma.captain_id = ?), 0) AS points_balance,
                COALESCE((SELECT cf.visit_count FROM captain_follows cf WHERE cf.follower_id = u.id AND cf.captain_id = ?), 0) AS visit_count,
                COALESCE((SELECT cf.last_visit_at FROM captain_follows cf WHERE cf.follower_id = u.id AND cf.captain_id = ?), '') AS last_visit_at,
                COALESCE((SELECT MAX(o3.created_at) FROM orders o3 WHERE o3.buyer_id = u.id AND o3.captain_id = ?), '') AS last_order_at,
                COALESCE((
                  SELECT a.title FROM orders o4
                  LEFT JOIN activities a ON a.id = o4.activity_id
                  WHERE o4.buyer_id = u.id AND o4.captain_id = ?
                  ORDER BY o4.id DESC LIMIT 1
                ), '') AS last_order_title,
                CASE WHEN EXISTS (
                  SELECT 1 FROM member_blocks mb WHERE mb.member_id = u.id AND mb.captain_id = ?
                ) THEN 1 ELSE 0 END AS blocked,
                CASE WHEN EXISTS (
                  SELECT 1 FROM captain_admins ca
                  WHERE ca.admin_user_id = u.id AND ca.captain_id = ? AND ca.status = 'active'
                ) THEN 1 ELSE 0 END AS is_admin,
                CASE WHEN EXISTS (
                  SELECT 1 FROM resell_relations rr
                  WHERE rr.resell_captain_id = u.id AND rr.supply_captain_id = ? AND rr.audit_status = 'approved'
                ) THEN 1 ELSE 0 END AS is_helper,
                '' AS remark,
                ? AS captain_id`;
      const extraParams: SqlValue[] = isAdmin ? [] : [uid, uid, uid, uid, uid, uid, uid, uid, uid, uid];
      const list = db.all(
        `SELECT u.id, u.nickname, u.avatar_url, u.phone, u.real_name, u.status, u.created_at,
                COUNT(o.id) AS order_count,
                COALESCE(SUM(o.paid_amount_fen), 0) AS total_spent_fen,
                ${extraSelect}
         FROM users u
         LEFT JOIN orders o ON o.buyer_id = u.id${joinFilter}
         WHERE ${whereSql}
         GROUP BY u.id
         ORDER BY u.id DESC
         LIMIT ? OFFSET ?`,
        [...extraParams, ...joinParams, ...params, pageSize, offset],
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
      const orderSql =
        'SELECT o.id, o.order_sn, o.total_amount_fen, o.refund_amount_fen, o.paid_amount_fen, o.status, o.created_at, o.remark, o.receiver_name, o.receiver_phone, a.title AS activity_title ' +
        'FROM orders o LEFT JOIN activities a ON a.id = o.activity_id WHERE o.buyer_id = ?';
      const recentOrders = isAdmin
        ? db.all(orderSql + ' ORDER BY o.id DESC LIMIT 10', [id])
        : db.all(orderSql + ' AND o.captain_id = ? ORDER BY o.id DESC LIMIT 10', [id, uid]);
      const stats = isAdmin
        ? db.get<Record<string, unknown>>(
            `SELECT COUNT(*) AS order_count,
                    COALESCE(SUM(paid_amount_fen), 0) AS total_spent_fen,
                    COALESCE(SUM(refund_amount_fen), 0) AS refund_amount_fen
             FROM orders WHERE buyer_id = ?`,
            [id],
          )
        : db.get<Record<string, unknown>>(
            `SELECT COUNT(*) AS order_count,
                    COALESCE(SUM(paid_amount_fen), 0) AS total_spent_fen,
                    COALESCE(SUM(refund_amount_fen), 0) AS refund_amount_fen
             FROM orders WHERE buyer_id = ? AND captain_id = ?`,
            [id, uid],
          );
      const follow = isAdmin
        ? null
        : db.get<Record<string, unknown>>(
            'SELECT visit_count, last_visit_at FROM captain_follows WHERE follower_id = ? AND captain_id = ?',
            [id, uid],
          );
      const points = isAdmin
        ? 0
        : Number(
            db.get<{ points_balance: number }>(
              'SELECT points_balance FROM member_accounts WHERE user_id = ? AND captain_id = ?',
              [id, uid],
            )?.points_balance ?? 0,
          );
      return ok({
        ...member,
        captain_id: isAdmin ? 0 : uid,
        order_count: Number(stats?.order_count || 0),
        total_spent_fen: Number(stats?.total_spent_fen || 0),
        refund_amount_fen: Number(stats?.refund_amount_fen || 0),
        visit_count: Number(follow?.visit_count || 0),
        last_visit_at: String(follow?.last_visit_at || ''),
        points_balance: points,
        recentOrders,
      });
    },
  );
}
