import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth, requireCaptain } from '../middleware/auth.js';
import { resolvePlatformActor } from '../middleware/platform-rbac.js';
import {
  ensureMemberAccount,
  isCaptainMember,
  resolveMemberLevel,
  syncAllCaptainMemberLevels,
} from '../services/membership.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

type Row = Record<string, unknown>;

function isPlatformOrAdmin(db: DatabaseClient, request: FastifyRequest): boolean {
  return (
    request.authUser?.role === 'admin' ||
    Boolean(request.authUser && resolvePlatformActor(db, request.authUser))
  );
}

function resolveManagedCaptainId(
  db: DatabaseClient,
  request: FastifyRequest,
  queryOrBodyCaptainId?: unknown,
): number {
  const uid = request.authUser!.userId;
  if (isPlatformOrAdmin(db, request)) {
    const requested = Number(queryOrBodyCaptainId);
    if (Number.isInteger(requested) && requested > 0) return requested;
  }
  return uid;
}

function resolveBuyerCaptainId(
  db: DatabaseClient,
  userId: number,
  requestedCaptainId?: unknown,
): number {
  const explicit = Number(requestedCaptainId);
  if (Number.isInteger(explicit) && explicit > 0) return explicit;
  const fromAcct = db.get<{ captain_id: number }>(
    'SELECT captain_id FROM member_accounts WHERE user_id = ? ORDER BY updated_at DESC, id DESC LIMIT 1',
    [userId],
  );
  if (fromAcct?.captain_id) return Number(fromAcct.captain_id);
  const fromOrder = db.get<{ captain_id: number }>(
    'SELECT captain_id FROM orders WHERE buyer_id = ? AND captain_id > 0 ORDER BY id DESC LIMIT 1',
    [userId],
  );
  if (fromOrder?.captain_id) return Number(fromOrder.captain_id);
  const fromFollow = db.get<{ captain_id: number }>(
    'SELECT captain_id FROM captain_follows WHERE follower_id = ? ORDER BY id DESC LIMIT 1',
    [userId],
  );
  if (fromFollow?.captain_id) return Number(fromFollow.captain_id);
  return 0;
}

function formatLevel(row: Row) {
  return {
    id: Number(row.id),
    captain_id: Number(row.captain_id),
    level_no: Number(row.level_no),
    name: String(row.name || ''),
    min_growth: Number(row.min_growth || 0),
    points_rate: Number(row.points_rate || 1),
    discount_rate: Number(row.discount_rate || 1),
    benefits_desc: String(row.benefits_desc || ''),
    status: Number(row.status ?? 1),
    created_at: String(row.created_at || ''),
    updated_at: String(row.updated_at || ''),
  };
}

function formatLedger(row: Row) {
  return {
    id: Number(row.id),
    captain_id: Number(row.captain_id),
    user_id: Number(row.user_id),
    change_points: Number(row.change_points || 0),
    balance_after: Number(row.balance_after || 0),
    change_growth: Number(row.change_growth || 0),
    growth_after: Number(row.growth_after || 0),
    biz_type: String(row.biz_type || ''),
    biz_id: String(row.biz_id || ''),
    remark: String(row.remark || ''),
    operator_id: Number(row.operator_id || 0),
    created_at: String(row.created_at || ''),
  };
}

export function registerMembershipRoutes(app: FastifyInstance, db: DatabaseClient): void {
  // 1. 获取会员等级列表（团长查自身全部等级；买家查指定/关联团长的启用等级）
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/membership/levels',
    { preHandler: requireAuth },
    async (request) => {
      const uid = request.authUser!.userId;
      const role = String(request.authUser!.role || '').toLowerCase();
      const isAdmin = isPlatformOrAdmin(db, request);
      const qCaptain = request.query.captainId ?? request.query.captain_id;

      let captainId = 0;
      let onlyEnabled = false;
      if (isAdmin) {
        captainId = Number(qCaptain) > 0 ? Number(qCaptain) : uid;
      } else if (role === 'captain') {
        // 团长默认严格查自己名下配置；不允许跨团长偷看其他团长停用配置
        captainId = uid;
      } else {
        captainId = resolveBuyerCaptainId(db, uid, qCaptain);
        onlyEnabled = true;
      }

      if (captainId <= 0) {
        return ok({ total: 0, list: [] });
      }
      const rows = db.all<Row>(
        `SELECT * FROM member_levels
         WHERE captain_id = ?${onlyEnabled ? ' AND status = 1' : ''}
         ORDER BY min_growth ASC, level_no ASC, id ASC`,
        [captainId],
      );
      return ok({ total: rows.length, list: rows.map(formatLevel) });
    },
  );

  // 2. 新增会员等级（团长）
  app.post<{ Body: Record<string, unknown> }>(
    '/api/membership/levels',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const body = request.body || {};
      const captainId = resolveManagedCaptainId(db, request, body.captainId ?? body.captain_id);
      const name = String(body.name || '').trim();
      if (!name || name.length > 40) {
        return reply.code(400).send(fail(40061, '等级名称须为 1~40 字'));
      }
      const minGrowthRaw = body.minGrowth ?? body.min_growth ?? 0;
      const minGrowth = Number(minGrowthRaw);
      if (!Number.isInteger(minGrowth) || minGrowth < 0 || minGrowth > 100_000_000) {
        return reply.code(400).send(fail(40062, '成长值门槛须为非负整数'));
      }
      const pointsRate = Number(body.pointsRate ?? body.points_rate ?? 1.0);
      if (!Number.isFinite(pointsRate) || pointsRate < 0.1 || pointsRate > 20) {
        return reply.code(400).send(fail(40063, '积分倍率须在 0.1 ~ 20 之间'));
      }
      const discountRate = Number(body.discountRate ?? body.discount_rate ?? 1.0);
      if (!Number.isFinite(discountRate) || discountRate < 0.1 || discountRate > 1.0) {
        return reply.code(400).send(fail(40064, '权益折扣须在 0.1 ~ 1.0 之间'));
      }
      const benefitsDesc = String(body.benefitsDesc ?? body.benefits_desc ?? '').trim().slice(0, 300);
      const status = body.status === undefined ? 1 : Number(body.status) === 0 ? 0 : 1;

      let levelNo = Number(body.levelNo ?? body.level_no);
      if (!Number.isInteger(levelNo) || levelNo <= 0) {
        const maxRow = db.get<{ m: number }>(
          'SELECT COALESCE(MAX(level_no), 0) AS m FROM member_levels WHERE captain_id = ?',
          [captainId],
        );
        levelNo = Number(maxRow?.m ?? 0) + 1;
      }

      const dup = db.get<{ id: number }>(
        'SELECT id FROM member_levels WHERE captain_id = ? AND level_no = ?',
        [captainId, levelNo],
      );
      if (dup) {
        return reply.code(409).send(fail(40961, `等级序号 ${levelNo} 已存在`));
      }

      const created = db.transaction(() => {
        const res = db.run(
          `INSERT INTO member_levels
            (captain_id, level_no, name, min_growth, points_rate, discount_rate, benefits_desc, status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [captainId, levelNo, name, minGrowth, pointsRate, discountRate, benefitsDesc, status],
        );
        syncAllCaptainMemberLevels(db, captainId);
        return db.get<Row>('SELECT * FROM member_levels WHERE id = ?', [res.lastInsertRowid])!;
      });
      return ok(formatLevel(created));
    },
  );

  // 3. 更新会员等级（严格按 captain_id 隔离）
  app.put<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/membership/levels/:id',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const id = Number(request.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return reply.code(400).send(fail(40060, '无效的等级 ID'));
      }
      const existing = db.get<Row>('SELECT * FROM member_levels WHERE id = ?', [id]);
      if (!existing) {
        return reply.code(404).send(fail(40461, '会员等级不存在'));
      }
      const uid = request.authUser!.userId;
      const isAdmin = isPlatformOrAdmin(db, request);
      const ownerCaptainId = Number(existing.captain_id);
      if (!isAdmin && ownerCaptainId !== uid) {
        return reply.code(403).send(fail(40361, '无权修改其他团长的会员等级'));
      }

      const body = request.body || {};
      const name =
        body.name !== undefined ? String(body.name).trim() : String(existing.name || '');
      if (!name || name.length > 40) {
        return reply.code(400).send(fail(40061, '等级名称须为 1~40 字'));
      }
      const levelNo =
        body.levelNo !== undefined || body.level_no !== undefined
          ? Number(body.levelNo ?? body.level_no)
          : Number(existing.level_no);
      if (!Number.isInteger(levelNo) || levelNo <= 0) {
        return reply.code(400).send(fail(40065, '等级序号须为正整数'));
      }
      const dup = db.get<{ id: number }>(
        'SELECT id FROM member_levels WHERE captain_id = ? AND level_no = ? AND id != ?',
        [ownerCaptainId, levelNo, id],
      );
      if (dup) {
        return reply.code(409).send(fail(40961, `等级序号 ${levelNo} 已存在`));
      }

      const minGrowth =
        body.minGrowth !== undefined || body.min_growth !== undefined
          ? Number(body.minGrowth ?? body.min_growth)
          : Number(existing.min_growth);
      if (!Number.isInteger(minGrowth) || minGrowth < 0 || minGrowth > 100_000_000) {
        return reply.code(400).send(fail(40062, '成长值门槛须为非负整数'));
      }
      const pointsRate =
        body.pointsRate !== undefined || body.points_rate !== undefined
          ? Number(body.pointsRate ?? body.points_rate)
          : Number(existing.points_rate);
      if (!Number.isFinite(pointsRate) || pointsRate < 0.1 || pointsRate > 20) {
        return reply.code(400).send(fail(40063, '积分倍率须在 0.1 ~ 20 之间'));
      }
      const discountRate =
        body.discountRate !== undefined || body.discount_rate !== undefined
          ? Number(body.discountRate ?? body.discount_rate)
          : Number(existing.discount_rate);
      if (!Number.isFinite(discountRate) || discountRate < 0.1 || discountRate > 1.0) {
        return reply.code(400).send(fail(40064, '权益折扣须在 0.1 ~ 1.0 之间'));
      }
      const benefitsDesc =
        body.benefitsDesc !== undefined || body.benefits_desc !== undefined
          ? String(body.benefitsDesc ?? body.benefits_desc ?? '').trim().slice(0, 300)
          : String(existing.benefits_desc || '');
      const status =
        body.status !== undefined ? (Number(body.status) === 0 ? 0 : 1) : Number(existing.status);

      const updated = db.transaction(() => {
        db.run(
          `UPDATE member_levels
           SET level_no = ?, name = ?, min_growth = ?, points_rate = ?, discount_rate = ?,
               benefits_desc = ?, status = ?, updated_at = datetime('now')
           WHERE id = ?`,
          [levelNo, name, minGrowth, pointsRate, discountRate, benefitsDesc, status, id],
        );
        syncAllCaptainMemberLevels(db, ownerCaptainId);
        return db.get<Row>('SELECT * FROM member_levels WHERE id = ?', [id])!;
      });
      return ok(formatLevel(updated));
    },
  );

  // 4. 删除会员等级（严格按 captain_id 隔离）
  app.delete<{ Params: { id: string } }>(
    '/api/membership/levels/:id',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const id = Number(request.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return reply.code(400).send(fail(40060, '无效的等级 ID'));
      }
      const existing = db.get<Row>('SELECT * FROM member_levels WHERE id = ?', [id]);
      if (!existing) {
        return reply.code(404).send(fail(40461, '会员等级不存在'));
      }
      const uid = request.authUser!.userId;
      const isAdmin = isPlatformOrAdmin(db, request);
      const ownerCaptainId = Number(existing.captain_id);
      if (!isAdmin && ownerCaptainId !== uid) {
        return reply.code(403).send(fail(40361, '无权删除其他团长的会员等级'));
      }
      db.transaction(() => {
        db.run('DELETE FROM member_levels WHERE id = ?', [id]);
        syncAllCaptainMemberLevels(db, ownerCaptainId);
      });
      return ok({ deleted: true, id });
    },
  );

  // 5. 团长查询名下会员列表（严格按 captain_id 隔离）
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/membership/members',
    { preHandler: requireCaptain },
    async (request) => {
      const { page, pageSize, offset } = parsePageParams(request.query);
      const captainId = resolveManagedCaptainId(
        db,
        request,
        request.query.captainId ?? request.query.captain_id,
      );
      const where: string[] = [
        `u.id IN (
           SELECT user_id FROM member_accounts WHERE captain_id = ?
           UNION SELECT buyer_id FROM orders WHERE captain_id = ?
           UNION SELECT follower_id FROM captain_follows WHERE captain_id = ?
         )`,
      ];
      const params: SqlValue[] = [captainId, captainId, captainId];

      if (request.query.keyword) {
        const kw = `%${String(request.query.keyword).trim()}%`;
        where.push('(u.nickname LIKE ? OR u.phone LIKE ? OR u.real_name LIKE ?)');
        params.push(kw, kw, kw);
      }
      const levelIdFilter = Number(request.query.levelId ?? request.query.level_id);
      if (Number.isInteger(levelIdFilter) && levelIdFilter > 0) {
        where.push('COALESCE(ma.level_id, 0) = ?');
        params.push(levelIdFilter);
      }

      const whereSql = where.join(' AND ');
      const total = Number(
        db.get<{ c: number }>(
          `SELECT COUNT(*) AS c
           FROM users u
           LEFT JOIN member_accounts ma ON ma.user_id = u.id AND ma.captain_id = ?
           WHERE ${whereSql}`,
          [captainId, ...params],
        )?.c ?? 0,
      );

      const defaultLevel = resolveMemberLevel(db, captainId, 0);
      const rows = db.all<Row>(
        `SELECT u.id AS user_id, u.nickname, u.avatar_url, u.phone, u.real_name, u.created_at,
                COALESCE(ma.level_id, ?) AS level_id,
                COALESCE(ma.level_name, ?) AS level_name,
                COALESCE(ma.growth_value, 0) AS growth_value,
                COALESCE(ma.points_balance, 0) AS points_balance,
                COALESCE(ma.total_points_earned, 0) AS total_points_earned,
                COALESCE(ma.total_points_spent, 0) AS total_points_spent,
                COALESCE(ma.updated_at, u.created_at) AS account_updated_at,
                (SELECT COUNT(*) FROM orders o WHERE o.buyer_id = u.id AND o.captain_id = ? AND o.status NOT IN (10, 50, 60)) AS order_count,
                (SELECT COALESCE(SUM(o.paid_amount_fen), 0) FROM orders o WHERE o.buyer_id = u.id AND o.captain_id = ? AND o.status NOT IN (10, 50, 60)) AS total_spent_fen
         FROM users u
         LEFT JOIN member_accounts ma ON ma.user_id = u.id AND ma.captain_id = ?
         WHERE ${whereSql}
         ORDER BY COALESCE(ma.points_balance, 0) DESC, COALESCE(ma.growth_value, 0) DESC, u.id DESC
         LIMIT ? OFFSET ?`,
        [
          defaultLevel.levelId,
          defaultLevel.levelName,
          captainId,
          captainId,
          captainId,
          ...params,
          pageSize,
          offset,
        ],
      );

      const list = rows.map((r) => ({
        user_id: Number(r.user_id),
        captain_id: captainId,
        nickname: String(r.nickname || ''),
        avatar_url: String(r.avatar_url || ''),
        phone: String(r.phone || ''),
        real_name: String(r.real_name || ''),
        level_id: Number(r.level_id || 0),
        level_name: String(r.level_name || '普通会员'),
        growth_value: Number(r.growth_value || 0),
        points_balance: Number(r.points_balance || 0),
        total_points_earned: Number(r.total_points_earned || 0),
        total_points_spent: Number(r.total_points_spent || 0),
        order_count: Number(r.order_count || 0),
        total_spent_fen: Number(r.total_spent_fen || 0),
        updated_at: String(r.account_updated_at || ''),
      }));

      return ok({ page, pageSize, total, list });
    },
  );

  // 6. 团长调整名下团员积分/成长值（严防跨团长 IDOR、严防扣为负数、必记流水）
  app.post<{ Params: { userId: string }; Body: Record<string, unknown> }>(
    '/api/membership/members/:userId/points',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const targetUserId = Number(request.params.userId);
      if (!Number.isInteger(targetUserId) || targetUserId <= 0) {
        return reply.code(400).send(fail(40066, '无效的团员 ID'));
      }
      const body = request.body || {};
      const captainId = resolveManagedCaptainId(db, request, body.captainId ?? body.captain_id);
      const isAdmin = isPlatformOrAdmin(db, request);

      const deltaRaw = body.delta ?? body.points ?? body.changePoints ?? body.change_points;
      const delta = Number(deltaRaw);
      const growthDeltaRaw = body.growthDelta ?? body.growth_delta ?? 0;
      const growthDelta = Number(growthDeltaRaw);

      if (!Number.isInteger(delta) || Math.abs(delta) > 1_000_000) {
        return reply.code(400).send(fail(40067, '积分变动值须为整数且绝对值不超过 1000000'));
      }
      if (!Number.isInteger(growthDelta) || Math.abs(growthDelta) > 1_000_000) {
        return reply.code(400).send(fail(40068, '成长值变动须为整数且绝对值不超过 1000000'));
      }
      if (delta === 0 && growthDelta === 0) {
        return reply.code(400).send(fail(40069, '积分或成长值变动不能同时为 0'));
      }

      const targetUser = db.get<{ id: number; role: string }>(
        'SELECT id, role FROM users WHERE id = ?',
        [targetUserId],
      );
      if (!targetUser) {
        return reply.code(404).send(fail(40462, '团员不存在'));
      }
      if (!isAdmin && !isCaptainMember(db, captainId, targetUserId)) {
        return reply.code(403).send(fail(40362, '该用户不是您名下团员，无权调整积分'));
      }

      const remark = String(body.remark || (delta >= 0 ? '团长手动发放积分' : '团长手动扣减积分'))
        .trim()
        .slice(0, 200);
      const operatorId = request.authUser!.userId;

      type TxRes =
        | { ok: true; account: Row; ledger: Row }
        | { ok: false; http: number; code: number; msg: string };

      const result = db.transaction<TxRes>(() => {
        const acct = ensureMemberAccount(db, captainId, targetUserId);
        if (growthDelta !== 0 && Number(acct.growth_value || 0) + growthDelta < 0) {
          return { ok: false, http: 409, code: 40922, msg: '成长值不足，不允许扣为负数' };
        }
        if (delta < 0) {
          const absDelta = Math.abs(delta);
          const upd = db.run(
            `UPDATE member_accounts
             SET points_balance = points_balance - ?,
                 total_points_spent = total_points_spent + ?,
                 updated_at = datetime('now')
             WHERE captain_id = ? AND user_id = ? AND points_balance >= ?`,
            [absDelta, absDelta, captainId, targetUserId, absDelta],
          );
          if (upd.changes === 0) {
            return { ok: false, http: 409, code: 40921, msg: '团员可用积分不足，不允许扣为负数' };
          }
        } else if (delta > 0) {
          db.run(
            `UPDATE member_accounts
             SET points_balance = points_balance + ?,
                 total_points_earned = total_points_earned + ?,
                 updated_at = datetime('now')
             WHERE captain_id = ? AND user_id = ?`,
            [delta, delta, captainId, targetUserId],
          );
        }

        if (growthDelta !== 0) {
          const nextGrowth = Number(acct.growth_value || 0) + growthDelta;
          const nextLevel = resolveMemberLevel(db, captainId, nextGrowth);
          db.run(
            `UPDATE member_accounts
             SET growth_value = ?,
                 level_id = ?,
                 level_name = ?,
                 updated_at = datetime('now')
             WHERE captain_id = ? AND user_id = ?`,
            [nextGrowth, nextLevel.levelId, nextLevel.levelName, captainId, targetUserId],
          );
        }

        const updatedAcct = db.get<Row>(
          'SELECT * FROM member_accounts WHERE captain_id = ? AND user_id = ?',
          [captainId, targetUserId],
        )!;

        const ledgerRes = db.run(
          `INSERT INTO member_point_ledgers
            (captain_id, user_id, change_points, balance_after, change_growth, growth_after, biz_type, biz_id, remark, operator_id)
           VALUES (?, ?, ?, ?, ?, ?, 'captain_adjust', '', ?, ?)`,
          [
            captainId,
            targetUserId,
            delta,
            Number(updatedAcct.points_balance || 0),
            growthDelta,
            Number(updatedAcct.growth_value || 0),
            remark,
            operatorId,
          ],
        );
        const ledger = db.get<Row>('SELECT * FROM member_point_ledgers WHERE id = ?', [
          ledgerRes.lastInsertRowid,
        ])!;
        return { ok: true, account: updatedAcct, ledger };
      });

      if (!result.ok) {
        return reply.code(result.http).send(fail(result.code, result.msg));
      }
      return ok({
        account: {
          captain_id: Number(result.account.captain_id),
          user_id: Number(result.account.user_id),
          level_id: Number(result.account.level_id),
          level_name: String(result.account.level_name || '普通会员'),
          growth_value: Number(result.account.growth_value || 0),
          points_balance: Number(result.account.points_balance || 0),
          total_points_earned: Number(result.account.total_points_earned || 0),
          total_points_spent: Number(result.account.total_points_spent || 0),
          updated_at: String(result.account.updated_at || ''),
        },
        ledger: formatLedger(result.ledger),
      });
    },
  );

  // 7. 买家查询自身会员等级、积分与流水
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/membership/me',
    { preHandler: requireAuth },
    async (request) => {
      const userId = request.authUser!.userId;
      const { page, pageSize, offset } = parsePageParams(request.query);
      const captainId = resolveBuyerCaptainId(
        db,
        userId,
        request.query.captainId ?? request.query.captain_id,
      );

      const allAccounts = db.all<Row>(
        `SELECT ma.*, u.nickname AS captain_nickname
         FROM member_accounts ma
         LEFT JOIN users u ON u.id = ma.captain_id
         WHERE ma.user_id = ?
         ORDER BY ma.updated_at DESC, ma.id DESC`,
        [userId],
      );

      if (captainId <= 0) {
        return ok({
          captain_id: 0,
          account: {
            captain_id: 0,
            user_id: userId,
            level_id: 0,
            level_name: '普通会员',
            growth_value: 0,
            points_balance: 0,
            total_points_earned: 0,
            total_points_spent: 0,
          },
          current_level: {
            id: 0,
            level_no: 0,
            name: '普通会员',
            min_growth: 0,
            points_rate: 1.0,
            discount_rate: 1.0,
            benefits_desc: '',
          },
          next_level: null,
          levels: [],
          ledgers: { page, pageSize, total: 0, list: [] },
          accounts: [],
        });
      }

      const acct = db.get<Row>(
        'SELECT * FROM member_accounts WHERE captain_id = ? AND user_id = ?',
        [captainId, userId],
      );
      const growthValue = Number(acct?.growth_value || 0);
      const currentLevel = resolveMemberLevel(db, captainId, growthValue);

      const levels = db
        .all<Row>(
          `SELECT * FROM member_levels
           WHERE captain_id = ? AND status = 1
           ORDER BY min_growth ASC, level_no ASC, id ASC`,
          [captainId],
        )
        .map(formatLevel);

      const nextLevel = levels.find((lv) => lv.min_growth > growthValue) || null;

      const totalLedgers = Number(
        db.get<{ c: number }>(
          'SELECT COUNT(*) AS c FROM member_point_ledgers WHERE captain_id = ? AND user_id = ?',
          [captainId, userId],
        )?.c ?? 0,
      );
      const ledgerRows = db.all<Row>(
        `SELECT * FROM member_point_ledgers
         WHERE captain_id = ? AND user_id = ?
         ORDER BY id DESC
         LIMIT ? OFFSET ?`,
        [captainId, userId, pageSize, offset],
      );

      return ok({
        captain_id: captainId,
        account: {
          captain_id: captainId,
          user_id: userId,
          level_id: currentLevel.levelId,
          level_name: currentLevel.levelName,
          growth_value: growthValue,
          points_balance: Number(acct?.points_balance || 0),
          total_points_earned: Number(acct?.total_points_earned || 0),
          total_points_spent: Number(acct?.total_points_spent || 0),
          updated_at: String(acct?.updated_at || ''),
        },
        current_level: {
          id: currentLevel.levelId,
          level_no: currentLevel.levelNo,
          name: currentLevel.levelName,
          min_growth: currentLevel.minGrowth,
          points_rate: currentLevel.pointsRate,
          discount_rate: currentLevel.discountRate,
          benefits_desc: currentLevel.benefitsDesc,
        },
        next_level: nextLevel,
        levels,
        ledgers: {
          page,
          pageSize,
          total: totalLedgers,
          list: ledgerRows.map(formatLedger),
        },
        accounts: allAccounts.map((a) => ({
          captain_id: Number(a.captain_id),
          captain_nickname: String(a.captain_nickname || ''),
          level_id: Number(a.level_id || 0),
          level_name: String(a.level_name || '普通会员'),
          growth_value: Number(a.growth_value || 0),
          points_balance: Number(a.points_balance || 0),
        })),
      });
    },
  );
}
