import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireCaptain } from '../middleware/auth.js';
import { resolvePlatformActor } from '../middleware/platform-rbac.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

const MEMBER_REMARK_MAX_LEN = 50;

function isPlatformOrAdmin(db: DatabaseClient, request: FastifyRequest): boolean {
  return request.authUser?.role === 'admin' || Boolean(request.authUser && resolvePlatformActor(db, request.authUser));
}

function parseMemberId(raw: string): number | null {
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) return null;
  return id;
}

function isOwnMember(db: DatabaseClient, captainId: number, memberId: number): boolean {
  const linked = db.get<{ ok: number }>(
    `SELECT 1 AS ok WHERE EXISTS (SELECT 1 FROM orders WHERE buyer_id = ? AND captain_id = ?)
       OR EXISTS (SELECT 1 FROM captain_follows WHERE follower_id = ? AND captain_id = ?)`,
    [memberId, captainId, memberId, captainId],
  );
  return Boolean(linked);
}

function readCaptainRemark(db: DatabaseClient, captainId: number, memberId: number): string {
  const row = db.get<{ remark: string }>(
    'SELECT remark FROM captain_member_remarks WHERE captain_id = ? AND member_id = ?',
    [captainId, memberId],
  );
  return String(row?.remark || '');
}

function parseRemarkInput(body: Record<string, unknown> | undefined): { ok: true; remark: string } | { ok: false; message: string } {
  if (!body || body.remark === undefined || body.remark === null) {
    return { ok: false, message: '请填写备注' };
  }
  if (typeof body.remark !== 'string' && typeof body.remark !== 'number') {
    return { ok: false, message: '备注格式不正确' };
  }
  const remark = String(body.remark).trim();
  if (remark.length > MEMBER_REMARK_MAX_LEN) {
    return { ok: false, message: `备注最多 ${MEMBER_REMARK_MAX_LEN} 个字` };
  }
  return { ok: true, remark };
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
      const remarkJoin = isAdmin ? '' : ' LEFT JOIN captain_member_remarks r ON r.member_id = u.id AND r.captain_id = ?';
      const remarkJoinParams: SqlValue[] = isAdmin ? [] : [uid];

      if (!isAdmin) {
        where.push(
          'u.id IN (SELECT buyer_id FROM orders WHERE captain_id = ? UNION SELECT follower_id FROM captain_follows WHERE captain_id = ?)',
        );
        params.push(uid, uid);
      }
      if (request.query.keyword) {
        const kw = `%${String(request.query.keyword).trim()}%`;
        if (isAdmin) {
          where.push('(u.nickname LIKE ? OR u.phone LIKE ? OR u.real_name LIKE ?)');
          params.push(kw, kw, kw);
        } else {
          where.push("(u.nickname LIKE ? OR u.phone LIKE ? OR u.real_name LIKE ? OR IFNULL(r.remark, '') LIKE ?)");
          params.push(kw, kw, kw, kw);
        }
      }
      const whereSql = where.join(' AND ');
      const total = Number(
        db.get<{ c: number }>(
          `SELECT COUNT(*) AS c FROM users u${remarkJoin} WHERE ${whereSql}`,
          [...remarkJoinParams, ...params],
        )?.c ?? 0,
      );
      const joinFilter = isAdmin ? '' : ' AND o.captain_id = ?';
      const joinParams: SqlValue[] = isAdmin ? [] : [uid];
      const remarkSelect = isAdmin ? "'' AS remark" : "IFNULL(r.remark, '') AS remark";
      const list = db.all(
        `SELECT u.id, u.nickname, u.avatar_url, u.phone, u.real_name, u.status, u.created_at,
                COUNT(o.id) AS order_count,
                COALESCE(SUM(o.paid_amount_fen), 0) AS total_spent_fen,
                ${remarkSelect}
         FROM users u
         LEFT JOIN orders o ON o.buyer_id = u.id${joinFilter}${remarkJoin}
         WHERE ${whereSql}
         GROUP BY u.id
         ORDER BY u.id DESC
         LIMIT ? OFFSET ?`,
        [...joinParams, ...remarkJoinParams, ...params, pageSize, offset],
      );
      return ok({ page, pageSize, total, list });
    },
  );

  app.get<{ Params: { id: string } }>(
    '/api/members/:id',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const id = parseMemberId(request.params.id);
      if (id === null) {
        return reply.code(400).send(fail(40005, '无效的团员 ID'));
      }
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
        if (!isOwnMember(db, uid, id)) {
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
      const remark = isAdmin ? '' : readCaptainRemark(db, uid, id);
      return ok({ ...member, remark, recentOrders });
    },
  );

  const saveMemberRemark = async (
    request: FastifyRequest<{ Params: { id: string }; Body: Record<string, unknown> }>,
    reply: FastifyReply,
  ) => {
    if (isPlatformOrAdmin(db, request) || request.authUser?.role !== 'captain') {
      return reply.code(403).send(fail(40306, '仅团长可修改自己团员的备注'));
    }
    const id = parseMemberId(request.params.id);
    if (id === null) {
      return reply.code(400).send(fail(40005, '无效的团员 ID'));
    }
    const parsed = parseRemarkInput(request.body);
    if (!parsed.ok) {
      return reply.code(400).send(fail(40006, parsed.message));
    }
    const uid = request.authUser!.userId;
    const member = db.get<{ id: number; role: string }>('SELECT id, role FROM users WHERE id = ?', [id]);
    if (!member) {
      return reply.code(404).send(fail(40405, '团员不存在'));
    }
    if (String(member.role) !== 'member' || !isOwnMember(db, uid, id)) {
      return reply.code(403).send(fail(40306, '只能修改自己团员的备注'));
    }
    db.run(
      `INSERT INTO captain_member_remarks (captain_id, member_id, remark)
       VALUES (?, ?, ?)
       ON CONFLICT(captain_id, member_id) DO UPDATE SET
         remark = excluded.remark,
         updated_at = datetime('now')`,
      [uid, id, parsed.remark],
    );
    return ok({ id, member_id: id, remark: parsed.remark });
  };

  app.put<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/members/:id/remark',
    { preHandler: requireCaptain },
    saveMemberRemark,
  );
  app.post<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/members/:id/remark',
    { preHandler: requireCaptain },
    saveMemberRemark,
  );
}
