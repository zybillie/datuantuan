import type { FastifyInstance } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth } from '../middleware/auth.js';
import { ok, fail } from '../utils/response.js';

const DEFAULT_FIRST_ORDER_REWARD_FEN = 500; // 被邀请人首单确认收货奖励 5 元（500 分）
const SHARE_HOST = 'https://pf.ntmanong.cn';

export function buildInviteCode(userId: number): string {
  return `INV${String(userId).padStart(6, '0')}`;
}

export function parseInviterIdFromCode(code: string): number {
  const clean = String(code || '').trim().toUpperCase();
  if (/^INV\d+$/.test(clean)) {
    return Number(clean.slice(3));
  }
  if (/^\d+$/.test(clean)) {
    return Number(clean);
  }
  return 0;
}

/**
 * 订单确认收货时幂等结算绑新首单奖励（可被确认收货钩子与 /api/invite/settle-order 共用）
 */
export function settleInviteRewardForOrder(
  db: DatabaseClient,
  params: { orderId: number; buyerId: number; orderAmountFen?: number },
): { settled: boolean; amountFen: number; inviterId: number; reason?: string } {
  const { orderId, buyerId } = params;
  if (!Number.isInteger(orderId) || orderId <= 0 || !Number.isInteger(buyerId) || buyerId <= 0) {
    return { settled: false, amountFen: 0, inviterId: 0, reason: 'invalid_params' };
  }

  return db.transaction(() => {
    const rel = db.get<{
      id: number;
      inviter_id: number;
      invitee_id: number;
      reward_fen: number;
      status: string;
    }>('SELECT * FROM invite_relations WHERE invitee_id = ?', [buyerId]);
    if (!rel) return { settled: false, amountFen: 0, inviterId: 0, reason: 'no_relation' };
    if (rel.status === 'settled') return { settled: false, amountFen: 0, inviterId: rel.inviter_id, reason: 'already_settled' };

    const dup = db.get<{ id: number }>('SELECT id FROM invite_reward_ledgers WHERE order_id = ?', [orderId]);
    if (dup) return { settled: false, amountFen: 0, inviterId: rel.inviter_id, reason: 'order_already_settled' };

    const ch = db.run(
      `UPDATE invite_relations
       SET status = 'settled', first_order_id = ?, qualified_at = datetime('now'), settled_at = datetime('now')
       WHERE id = ? AND status != 'settled'`,
      [orderId, rel.id],
    );
    if (ch.changes === 0) {
      return { settled: false, amountFen: 0, inviterId: rel.inviter_id, reason: 'already_settled' };
    }

    const amountFen = Math.max(0, Number(rel.reward_fen || DEFAULT_FIRST_ORDER_REWARD_FEN));
    db.run(
      `INSERT INTO invite_reward_ledgers
        (inviter_id, relation_id, invitee_id, order_id, amount_fen, status, remark)
       VALUES (?, ?, ?, ?, ?, 'settled', ?)`,
      [rel.inviter_id, rel.id, buyerId, orderId, amountFen, `被邀请人首单 #${orderId} 成交奖励`],
    );

    // 同步写入邀请人钱包流水
    if (amountFen > 0) {
      const prev = db.get<{ bal: number }>('SELECT COALESCE(SUM(amount_fen), 0) as bal FROM wallet_ledgers WHERE user_id = ?', [
        rel.inviter_id,
      ]);
      const balanceAfter = Number(prev?.bal ?? 0) + amountFen;
      db.run(
        `INSERT INTO wallet_ledgers (user_id, biz_type, biz_id, amount_fen, balance_after_fen, remark)
         VALUES (?, 'invite_reward', ?, ?, ?, ?)`,
        [rel.inviter_id, String(orderId), amountFen, balanceAfter, `绑新首单奖励（订单 #${orderId}）`],
      );
    }

    return { settled: true, amountFen, inviterId: rel.inviter_id };
  });
}

export function registerInviteRoutes(app: FastifyInstance, db: DatabaseClient): void {
  // 绑新赚钱首页汇总（严格按当前登录用户隔离）
  app.get('/api/invite/summary', { preHandler: requireAuth }, async (req, reply) => {
    const userId = req.authUser!.userId;
    const inviteCode = buildInviteCode(userId);

    const myBound = db.get<{ id: number; inviter_id: number; status: string; bound_at: string }>(
      'SELECT id, inviter_id, status, bound_at FROM invite_relations WHERE invitee_id = ?',
      [userId],
    );

    const relStats = db.get<{
      bound_count: number;
      qualified_count: number;
      settled_count: number;
    }>(
      `SELECT
        COUNT(*) as bound_count,
        SUM(CASE WHEN status IN ('qualified', 'settled') THEN 1 ELSE 0 END) as qualified_count,
        SUM(CASE WHEN status = 'settled' THEN 1 ELSE 0 END) as settled_count
       FROM invite_relations
       WHERE inviter_id = ?`,
      [userId],
    );

    const rewardStats = db.get<{
      total_reward_fen: number;
      settled_reward_fen: number;
      pending_reward_fen: number;
      cur_month_award_count: number;
    }>(
      `SELECT
        COALESCE(SUM(amount_fen), 0) as total_reward_fen,
        COALESCE(SUM(CASE WHEN status = 'settled' THEN amount_fen ELSE 0 END), 0) as settled_reward_fen,
        COALESCE(SUM(CASE WHEN status = 'pending' THEN amount_fen ELSE 0 END), 0) as pending_reward_fen,
        SUM(CASE WHEN created_at >= datetime('now', 'start of month') THEN 1 ELSE 0 END) as cur_month_award_count
       FROM invite_reward_ledgers
       WHERE inviter_id = ?`,
      [userId],
    );

    return ok({
      inviteCode,
      shareUrl: `${SHARE_HOST}/i/${inviteCode}`,
      miniPath: `/packageCenter/pages/inviteToMakeMoneyV3/inviteToMakeMoneyV3?inviteCode=${inviteCode}`,
      hasBound: Boolean(myBound),
      myInviterId: myBound?.inviter_id ?? 0,
      boundCount: Number(relStats?.bound_count ?? 0),
      qualifiedCount: Number(relStats?.qualified_count ?? 0),
      settledCount: Number(relStats?.settled_count ?? 0),
      totalRewardFen: Number(rewardStats?.total_reward_fen ?? 0),
      settledRewardFen: Number(rewardStats?.settled_reward_fen ?? 0),
      pendingRewardFen: Number(rewardStats?.pending_reward_fen ?? 0),
      curMonthAwardCount: Number(rewardStats?.cur_month_award_count ?? 0),
      rules: {
        rewardRuleType: 'first_order',
        firstOrderRewardFen: DEFAULT_FIRST_ORDER_REWARD_FEN,
        description: '好友通过你的邀请码绑定后，完成首笔有效订单确认收货，即可获得 5 元现金奖励。',
      },
    });
  });

  // 被邀请人绑定邀请关系（防自绑 400、防重复绑定 409）
  app.post('/api/invite/bind', { preHandler: requireAuth }, async (req, reply) => {
    const inviteeId = req.authUser!.userId;
    const body = (req.body || {}) as { inviteCode?: string; inviterId?: number };
    const inviterId = Number(body.inviterId || 0) || parseInviterIdFromCode(body.inviteCode || '');

    if (!Number.isInteger(inviterId) || inviterId <= 0) {
      return reply.code(400).send(fail(40001, '无效的邀请码或邀请人 ID'));
    }
    if (inviterId === inviteeId) {
      return reply.code(400).send(fail(40002, '不能绑定自己的邀请码'));
    }

    const inviter = db.get<{ id: number; nickname: string }>('SELECT id, nickname FROM users WHERE id = ?', [inviterId]);
    if (!inviter) {
      return reply.code(404).send(fail(40401, '邀请人不存在'));
    }

    const existing = db.get<{ id: number; inviter_id: number }>('SELECT id, inviter_id FROM invite_relations WHERE invitee_id = ?', [
      inviteeId,
    ]);
    if (existing) {
      return reply.code(409).send(fail(40901, '当前账号已绑定邀请关系，不可重复绑定'));
    }

    const inviteCode = buildInviteCode(inviterId);
    const inserted = db.run(
      `INSERT INTO invite_relations
        (inviter_id, invitee_id, invite_code, reward_rule_type, reward_fen, status)
       VALUES (?, ?, ?, 'first_order', ?, 'bound')`,
      [inviterId, inviteeId, inviteCode, DEFAULT_FIRST_ORDER_REWARD_FEN],
    );
    const record = db.get('SELECT * FROM invite_relations WHERE id = ?', [inserted.lastInsertRowid]);
    return ok(record);
  });

  // 邀请人查自己的拉新记录（严格按 inviter_id 隔离）
  app.get('/api/invite/records', { preHandler: requireAuth }, async (req, reply) => {
    const inviterId = req.authUser!.userId;
    const q = req.query as { status?: string; page?: string; pageSize?: string };
    const page = Math.max(1, Number(q.page || 1) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(q.pageSize || 20) || 20));
    const offset = (page - 1) * pageSize;

    const where = ['ir.inviter_id = ?'];
    const params: SqlValue[] = [inviterId];
    if (q.status && ['bound', 'qualified', 'settled'].includes(q.status)) {
      where.push('ir.status = ?');
      params.push(q.status);
    }

    const whereSql = where.join(' AND ');
    const total = db.get<{ cnt: number }>(`SELECT COUNT(*) as cnt FROM invite_relations ir WHERE ${whereSql}`, params)?.cnt ?? 0;
    const list = db.all(
      `SELECT ir.*, u.nickname as invitee_nickname, u.avatar_url as invitee_avatar
       FROM invite_relations ir
       LEFT JOIN users u ON u.id = ir.invitee_id
       WHERE ${whereSql}
       ORDER BY ir.id DESC
       LIMIT ? OFFSET ?`,
      [...params, pageSize, offset],
    );

    return ok({ list, total, page, pageSize });
  });

  // 邀请人查自己的拉新收益流水（严格按 inviter_id 隔离）
  app.get('/api/invite/rewards', { preHandler: requireAuth }, async (req, reply) => {
    const inviterId = req.authUser!.userId;
    const q = req.query as { page?: string; pageSize?: string };
    const page = Math.max(1, Number(q.page || 1) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(q.pageSize || 20) || 20));
    const offset = (page - 1) * pageSize;

    const total = db.get<{ cnt: number }>('SELECT COUNT(*) as cnt FROM invite_reward_ledgers WHERE inviter_id = ?', [inviterId])?.cnt ?? 0;
    const list = db.all(
      `SELECT rl.*, u.nickname as invitee_nickname, u.avatar_url as invitee_avatar
       FROM invite_reward_ledgers rl
       LEFT JOIN users u ON u.id = rl.invitee_id
       WHERE rl.inviter_id = ?
       ORDER BY rl.id DESC
       LIMIT ? OFFSET ?`,
      [inviterId, pageSize, offset],
    );

    return ok({ list, total, page, pageSize });
  });

  // 显式触发某已完成订单的拉新首单奖励结算（仅允许该订单买家、归属团长或管理员调用，防越权与防重）
  app.post('/api/invite/settle-order', { preHandler: requireAuth }, async (req, reply) => {
    const body = (req.body || {}) as { orderId?: number };
    const orderId = Number(body.orderId || 0);
    if (!Number.isInteger(orderId) || orderId <= 0) {
      return reply.code(400).send(fail(40001, 'orderId 无效'));
    }

    const order = db.get<{ id: number; buyer_id: number; captain_id: number; status: number; total_amount_fen: number }>(
      'SELECT id, buyer_id, captain_id, status, total_amount_fen FROM orders WHERE id = ?',
      [orderId],
    );
    if (!order) return reply.code(404).send(fail(40401, '订单不存在'));
    const uid = req.authUser!.userId;
    const isAdmin = req.authUser!.role === 'admin' || req.authUser!.role === 'super_admin';
    if (!isAdmin && order.buyer_id !== uid && order.captain_id !== uid) {
      return reply.code(403).send(fail(40301, '无权结算该订单的拉新奖励'));
    }
    if (order.status !== 40) {
      return reply.code(409).send(fail(40902, '仅已完成（确认收货）的订单可结算拉新首单奖励'));
    }

    const res = settleInviteRewardForOrder(db, {
      orderId: order.id,
      buyerId: order.buyer_id,
      orderAmountFen: order.total_amount_fen,
    });
    return ok(res);
  });
}
