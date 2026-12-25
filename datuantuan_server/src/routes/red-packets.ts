import crypto from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth, requireCaptain } from '../middleware/auth.js';
import { ok, fail } from '../utils/response.js';

const ALLOWED_TYPES = new Set(['cash', 'full_reduction', 'exclusive']);
const ALLOWED_CAMPAIGN_STATUS = new Set(['active', 'paused', 'ended']);

function genRedPacketCode(): string {
  return `RP${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
}

function expireOverdueRedPackets(db: DatabaseClient, userId?: number): void {
  if (userId) {
    db.run(
      `UPDATE user_red_packets
       SET status = 'expired'
       WHERE user_id = ? AND status = 'unused' AND expires_at != '' AND expires_at < datetime('now')`,
      [userId],
    );
  } else {
    db.run(
      `UPDATE user_red_packets
       SET status = 'expired'
       WHERE status = 'unused' AND expires_at != '' AND expires_at < datetime('now')`,
    );
  }
}

export function registerRedPacketRoutes(app: FastifyInstance, db: DatabaseClient): void {
  // 红包中心总览（同时返回买家可用红包余额与团长发包统计）
  app.get('/api/red-packets/overview', { preHandler: requireAuth }, async (req, reply) => {
    const userId = req.authUser!.userId;
    expireOverdueRedPackets(db, userId);

    const buyerStats = db.get<{
      unused_count: number;
      unused_amount_fen: number;
      expiring_amount_fen: number;
      used_count: number;
    }>(
      `SELECT
        SUM(CASE WHEN status = 'unused' THEN 1 ELSE 0 END) as unused_count,
        COALESCE(SUM(CASE WHEN status = 'unused' THEN amount_fen ELSE 0 END), 0) as unused_amount_fen,
        COALESCE(SUM(CASE WHEN status = 'unused' AND expires_at != '' AND expires_at <= datetime('now', '+3 days') THEN amount_fen ELSE 0 END), 0) as expiring_amount_fen,
        SUM(CASE WHEN status = 'used' THEN 1 ELSE 0 END) as used_count
       FROM user_red_packets
       WHERE user_id = ?`,
      [userId],
    );

    let captainStats = {
      activeCampaigns: 0,
      totalIssuedCount: 0,
      remainingBudgetFen: 0,
      claimedCount: 0,
      redeemedCount: 0,
    };

    if (req.authUser!.role === 'captain' || req.authUser!.role === 'admin' || req.authUser!.role === 'super_admin') {
      const cs = db.get<{
        active_campaigns: number;
        total_issued: number;
        remaining_budget_fen: number;
      }>(
        `SELECT
          SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as active_campaigns,
          COALESCE(SUM(total_quantity), 0) as total_issued,
          COALESCE(SUM(CASE WHEN status = 'active' THEN remaining_quantity * amount_fen ELSE 0 END), 0) as remaining_budget_fen
         FROM red_packet_campaigns
         WHERE captain_id = ?`,
        [userId],
      );
      const us = db.get<{ claimed_count: number; redeemed_count: number }>(
        `SELECT
          COUNT(*) as claimed_count,
          SUM(CASE WHEN status = 'used' THEN 1 ELSE 0 END) as redeemed_count
         FROM user_red_packets
         WHERE captain_id = ?`,
        [userId],
      );
      captainStats = {
        activeCampaigns: Number(cs?.active_campaigns ?? 0),
        totalIssuedCount: Number(cs?.total_issued ?? 0),
        remainingBudgetFen: Number(cs?.remaining_budget_fen ?? 0),
        claimedCount: Number(us?.claimed_count ?? 0),
        redeemedCount: Number(us?.redeemed_count ?? 0),
      };
    }

    return ok({
      unusedCount: Number(buyerStats?.unused_count ?? 0),
      unusedAmountFen: Number(buyerStats?.unused_amount_fen ?? 0),
      expiringAmountFen: Number(buyerStats?.expiring_amount_fen ?? 0),
      usedCount: Number(buyerStats?.used_count ?? 0),
      captainStats,
    });
  });

  // 查红包活动列表（scope=captain 仅查本人发的活动严格隔离；scope=public 查可领取的 active 活动）
  app.get('/api/red-packets/campaigns', { preHandler: requireAuth }, async (req, reply) => {
    const q = req.query as {
      scope?: string;
      status?: string;
      captainId?: string;
      page?: string;
      pageSize?: string;
    };
    const page = Math.max(1, Number(q.page || 1) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(q.pageSize || 20) || 20));
    const offset = (page - 1) * pageSize;

    const isCaptainRole = req.authUser!.role === 'captain' || req.authUser!.role === 'admin' || req.authUser!.role === 'super_admin';
    const scope = q.scope === 'captain' || (!q.scope && isCaptainRole && !q.captainId) ? 'captain' : 'public';

    const where: string[] = [];
    const params: SqlValue[] = [];

    if (scope === 'captain') {
      if (!isCaptainRole) return reply.code(403).send(fail(40301, '仅团长可管理红包活动'));
      where.push('c.captain_id = ?');
      params.push(req.authUser!.userId);
      if (q.status && ALLOWED_CAMPAIGN_STATUS.has(q.status)) {
        where.push('c.status = ?');
        params.push(q.status);
      }
    } else {
      where.push("c.status = 'active'");
      where.push('c.remaining_quantity > 0');
      where.push("(c.expires_at = '' OR c.expires_at >= datetime('now'))");
      if (q.captainId && Number(q.captainId) > 0) {
        where.push('c.captain_id = ?');
        params.push(Number(q.captainId));
      }
    }

    const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
    const total = db.get<{ cnt: number }>(`SELECT COUNT(*) as cnt FROM red_packet_campaigns c ${whereSql}`, params)?.cnt ?? 0;
    const list = db.all(
      `SELECT c.*,
        (SELECT COUNT(*) FROM user_red_packets u WHERE u.campaign_id = c.id AND u.user_id = ?) as my_claimed_count
       FROM red_packet_campaigns c
       ${whereSql}
       ORDER BY c.id DESC
       LIMIT ? OFFSET ?`,
      [req.authUser!.userId, ...params, pageSize, offset],
    );

    return ok({ list, total, page, pageSize });
  });

  // 团长创建红包活动
  app.post('/api/red-packets/campaigns', { preHandler: requireCaptain }, async (req, reply) => {
    const captainId = req.authUser!.userId;
    const body = (req.body || {}) as {
      title?: string;
      packetType?: string;
      amountFen?: number;
      minOrderFen?: number;
      totalQuantity?: number;
      perUserLimit?: number;
      expiresAt?: string;
      remark?: string;
    };

    const title = String(body.title || '').trim();
    if (!title || title.length > 80) {
      return reply.code(400).send(fail(40001, '红包名称不能为空且不超过 80 字'));
    }
    const packetType = String(body.packetType || 'cash').trim();
    if (!ALLOWED_TYPES.has(packetType)) {
      return reply.code(400).send(fail(40001, 'packetType 仅支持 cash / full_reduction / exclusive'));
    }
    const amountFen = Math.floor(Number(body.amountFen || 0));
    if (!Number.isInteger(amountFen) || amountFen < 1 || amountFen > 10000000) {
      return reply.code(400).send(fail(40001, '红包金额 amountFen 需为正整数（分）'));
    }
    const minOrderFen = Math.floor(Number(body.minOrderFen ?? 0));
    if (!Number.isInteger(minOrderFen) || minOrderFen < 0 || minOrderFen > 100000000) {
      return reply.code(400).send(fail(40001, '满减门槛 minOrderFen 无效'));
    }
    const totalQuantity = Math.floor(Number(body.totalQuantity || 0));
    if (!Number.isInteger(totalQuantity) || totalQuantity < 1 || totalQuantity > 100000) {
      return reply.code(400).send(fail(40001, '发放总数 totalQuantity 需为 1~100000 的整数'));
    }
    const perUserLimit = Math.floor(Number(body.perUserLimit ?? 1));
    if (!Number.isInteger(perUserLimit) || perUserLimit < 1 || perUserLimit > totalQuantity) {
      return reply.code(400).send(fail(40001, '每人限领 perUserLimit 需在 1 与发放总数之间'));
    }

    const expiresAt = String(body.expiresAt || '').trim();
    const remark = String(body.remark || '').trim().slice(0, 200);

    const inserted = db.run(
      `INSERT INTO red_packet_campaigns
        (captain_id, title, packet_type, amount_fen, min_order_fen, total_quantity, remaining_quantity, per_user_limit, expires_at, status, remark)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', ?)`,
      [captainId, title, packetType, amountFen, minOrderFen, totalQuantity, totalQuantity, perUserLimit, expiresAt, remark],
    );
    const created = db.get('SELECT * FROM red_packet_campaigns WHERE id = ?', [inserted.lastInsertRowid]);
    return ok(created);
  });

  // 团长更新红包活动状态/信息（严格防跨团长 IDOR 403）
  app.patch('/api/red-packets/campaigns/:id', { preHandler: requireCaptain }, async (req, reply) => {
    const captainId = req.authUser!.userId;
    const id = Number((req.params as { id: string }).id);
    if (!Number.isInteger(id) || id <= 0) return reply.code(400).send(fail(40001, '无效的红包活动 ID'));

    const existing = db.get<{ id: number; captain_id: number }>('SELECT id, captain_id FROM red_packet_campaigns WHERE id = ?', [id]);
    if (!existing) return reply.code(404).send(fail(40401, '红包活动不存在'));
    if (existing.captain_id !== captainId) return reply.code(403).send(fail(40301, '无权修改他人红包活动'));

    const body = (req.body || {}) as { status?: string; title?: string; expiresAt?: string; remark?: string };
    const sets: string[] = ["updated_at = datetime('now')"];
    const params: SqlValue[] = [];

    if (body.status !== undefined) {
      if (!ALLOWED_CAMPAIGN_STATUS.has(body.status)) {
        return reply.code(400).send(fail(40001, 'status 仅支持 active / paused / ended'));
      }
      sets.push('status = ?');
      params.push(body.status);
    }
    if (body.title !== undefined) {
      const t = String(body.title).trim();
      if (!t || t.length > 80) return reply.code(400).send(fail(40001, '红包名称长度非法'));
      sets.push('title = ?');
      params.push(t);
    }
    if (body.expiresAt !== undefined) {
      sets.push('expires_at = ?');
      params.push(String(body.expiresAt).trim());
    }
    if (body.remark !== undefined) {
      sets.push('remark = ?');
      params.push(String(body.remark).trim().slice(0, 200));
    }

    db.run(`UPDATE red_packet_campaigns SET ${sets.join(', ')} WHERE id = ?`, [...params, id]);
    const updated = db.get('SELECT * FROM red_packet_campaigns WHERE id = ?', [id]);
    return ok(updated);
  });

  // 买家领取红包（事务原子扣减库存，防超领 409、防重复超限 409、防过期/暂停 409）
  app.post('/api/red-packets/campaigns/:id/claim', { preHandler: requireAuth }, async (req, reply) => {
    const userId = req.authUser!.userId;
    const id = Number((req.params as { id: string }).id);
    if (!Number.isInteger(id) || id <= 0) return reply.code(400).send(fail(40001, '无效的红包活动 ID'));

    const outcome = db.transaction(() => {
      const camp = db.get<{
        id: number;
        captain_id: number;
        title: string;
        packet_type: string;
        amount_fen: number;
        min_order_fen: number;
        remaining_quantity: number;
        per_user_limit: number;
        expires_at: string;
        status: string;
      }>('SELECT * FROM red_packet_campaigns WHERE id = ?', [id]);
      if (!camp) return { err: { status: 404, code: 40401, msg: '红包活动不存在' } };
      if (camp.status !== 'active') return { err: { status: 409, code: 40901, msg: '该红包活动已暂停或结束' } };
      if (camp.expires_at && camp.expires_at < new Date().toISOString().slice(0, 19).replace('T', ' ')) {
        return { err: { status: 409, code: 40902, msg: '该红包活动已过期' } };
      }

      const claimed = db.get<{ cnt: number }>(
        'SELECT COUNT(*) as cnt FROM user_red_packets WHERE campaign_id = ? AND user_id = ?',
        [id, userId],
      )?.cnt ?? 0;
      if (claimed >= camp.per_user_limit) {
        return { err: { status: 409, code: 40903, msg: '已达到该红包的每人限领次数' } };
      }

      const dec = db.run(
        `UPDATE red_packet_campaigns
         SET remaining_quantity = remaining_quantity - 1, updated_at = datetime('now')
         WHERE id = ? AND status = 'active' AND remaining_quantity > 0`,
        [id],
      );
      if (dec.changes === 0) {
        return { err: { status: 409, code: 40904, msg: '红包已被领完' } };
      }

      const code = genRedPacketCode();
      const inserted = db.run(
        `INSERT INTO user_red_packets
          (campaign_id, captain_id, user_id, code, title, packet_type, amount_fen, min_order_fen, status, expires_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'unused', ?)`,
        [camp.id, camp.captain_id, userId, code, camp.title, camp.packet_type, camp.amount_fen, camp.min_order_fen, camp.expires_at],
      );
      const packet = db.get('SELECT * FROM user_red_packets WHERE id = ?', [inserted.lastInsertRowid]);
      return { packet };
    });

    if ('err' in outcome && outcome.err) {
      return reply.code(outcome.err.status).send(fail(outcome.err.code, outcome.err.msg));
    }
    return ok(outcome.packet);
  });

  // 买家查「我的红包」（严格按 user_id 隔离，自动刷新过期态）
  app.get('/api/red-packets/my', { preHandler: requireAuth }, async (req, reply) => {
    const userId = req.authUser!.userId;
    expireOverdueRedPackets(db, userId);

    const q = req.query as { status?: string; captainId?: string; page?: string; pageSize?: string };
    const page = Math.max(1, Number(q.page || 1) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(q.pageSize || 20) || 20));
    const offset = (page - 1) * pageSize;

    const where = ['user_id = ?'];
    const params: SqlValue[] = [userId];
    if (q.status && ['unused', 'used', 'expired'].includes(q.status)) {
      where.push('status = ?');
      params.push(q.status);
    }
    if (q.captainId && Number(q.captainId) > 0) {
      where.push('captain_id = ?');
      params.push(Number(q.captainId));
    }

    const whereSql = where.join(' AND ');
    const total = db.get<{ cnt: number }>(`SELECT COUNT(*) as cnt FROM user_red_packets WHERE ${whereSql}`, params)?.cnt ?? 0;
    const list = db.all(
      `SELECT * FROM user_red_packets WHERE ${whereSql} ORDER BY CASE status WHEN 'unused' THEN 0 WHEN 'used' THEN 1 ELSE 2 END, id DESC LIMIT ? OFFSET ?`,
      [...params, pageSize, offset],
    );

    return ok({ list, total, page, pageSize });
  });

  // 红包下单抵扣核销（事务原子核销：校归属 403、校有效期 409、校满减门槛 400、防重复核销 409）
  app.post('/api/red-packets/redeem', { preHandler: requireAuth }, async (req, reply) => {
    const userId = req.authUser!.userId;
    const body = (req.body || {}) as {
      redPacketId?: number;
      code?: string;
      orderId?: number;
      orderAmountFen?: number;
    };

    const redPacketId = Number(body.redPacketId || 0);
    const code = String(body.code || '').trim().toUpperCase();
    const orderId = Math.floor(Number(body.orderId || 0));
    const orderAmountFen = Math.floor(Number(body.orderAmountFen || 0));

    if ((!Number.isInteger(redPacketId) || redPacketId <= 0) && !code) {
      return reply.code(400).send(fail(40001, '请传入 redPacketId 或 code'));
    }
    if (!Number.isInteger(orderId) || orderId <= 0) {
      return reply.code(400).send(fail(40001, 'orderId 需为正整数'));
    }
    if (!Number.isInteger(orderAmountFen) || orderAmountFen < 1) {
      return reply.code(400).send(fail(40001, 'orderAmountFen 需为正整数（分）'));
    }

    const outcome = db.transaction(() => {
      const rp = redPacketId > 0
        ? db.get<{
            id: number;
            captain_id: number;
            user_id: number;
            amount_fen: number;
            min_order_fen: number;
            status: string;
            expires_at: string;
          }>('SELECT * FROM user_red_packets WHERE id = ?', [redPacketId])
        : db.get<{
            id: number;
            captain_id: number;
            user_id: number;
            amount_fen: number;
            min_order_fen: number;
            status: string;
            expires_at: string;
          }>('SELECT * FROM user_red_packets WHERE code = ?', [code]);

      if (!rp) return { err: { status: 404, code: 40401, msg: '红包不存在' } };
      if (rp.user_id !== userId) return { err: { status: 403, code: 40301, msg: '无权使用他人红包' } };
      if (rp.status === 'used') return { err: { status: 409, code: 40901, msg: '该红包已核销，不可重复使用' } };
      if (rp.status === 'expired' || (rp.expires_at && rp.expires_at < new Date().toISOString().slice(0, 19).replace('T', ' '))) {
        db.run("UPDATE user_red_packets SET status = 'expired' WHERE id = ? AND status = 'unused'", [rp.id]);
        return { err: { status: 409, code: 40902, msg: '该红包已过期' } };
      }
      if (orderAmountFen < rp.min_order_fen) {
        return { err: { status: 400, code: 40002, msg: `订单金额未满 ${(rp.min_order_fen / 100).toFixed(2)} 元，暂不可抵扣` } };
      }

      const ch = db.run(
        `UPDATE user_red_packets
         SET status = 'used', order_id = ?, used_at = datetime('now')
         WHERE id = ? AND user_id = ? AND status = 'unused'`,
        [orderId, rp.id, userId],
      );
      if (ch.changes === 0) {
        return { err: { status: 409, code: 40901, msg: '该红包已被核销' } };
      }

      const discountFen = Math.min(rp.amount_fen, orderAmountFen);
      const updated = db.get('SELECT * FROM user_red_packets WHERE id = ?', [rp.id]);
      return { packet: updated, discountFen };
    });

    if ('err' in outcome && outcome.err) {
      return reply.code(outcome.err.status).send(fail(outcome.err.code, outcome.err.msg));
    }
    return ok(outcome);
  });
}
