import crypto from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth } from '../middleware/auth.js';

import { fail, ok, parsePageParams } from '../utils/response.js';
import { MAX_ORDER_AMOUNT_FEN } from '../utils/money-limits.js';

export function registerFinanceRoutes(app: FastifyInstance, db: DatabaseClient): void {
  app.get('/api/finance/summary', { preHandler: requireAuth }, async (request) => {
    const userId = request.authUser!.userId;
    const availableBalanceFen = Number(
      db.get<{ v: number }>('SELECT COALESCE(SUM(amount_fen), 0) AS v FROM wallet_ledgers WHERE user_id = ?', [
        userId,
      ])?.v ?? 0,
    );
    const totalIncomeFen = Number(
      db.get<{ v: number }>(
        "SELECT COALESCE(SUM(amount_fen), 0) AS v FROM wallet_ledgers WHERE user_id = ? AND biz_type = 'order_income'",
        [userId],
      )?.v ?? 0,
    );
    const serviceFeeFen = Math.abs(
      Number(
        db.get<{ v: number }>(
          "SELECT COALESCE(SUM(amount_fen), 0) AS v FROM wallet_ledgers WHERE user_id = ? AND biz_type = 'tech_service_fee'",
          [userId],
        )?.v ?? 0,
      ),
    );
    const refundAmountFen = Math.abs(
      Number(
        db.get<{ v: number }>(
          "SELECT COALESCE(SUM(amount_fen), 0) AS v FROM wallet_ledgers WHERE user_id = ? AND biz_type = 'refund_deduct'",
          [userId],
        )?.v ?? 0,
      ),
    );
    const withdrawTotalFen = Math.abs(
      Number(
        db.get<{ v: number }>(
          "SELECT COALESCE(SUM(amount_fen), 0) AS v FROM wallet_ledgers WHERE user_id = ? AND biz_type = 'withdraw'",
          [userId],
        )?.v ?? 0,
      ),
    );
    const user = db.get<{ real_name: string }>('SELECT real_name FROM users WHERE id = ?', [userId]);

    return ok({
      accountRealName: user?.real_name || '',
      channel: 'wechat_change',
      availableBalanceFen,
      availableBalanceYuan: (availableBalanceFen / 100).toFixed(2),
      totalIncomeFen,
      serviceFeeFen,
      refundAmountFen,
      withdrawTotalFen,
    });
  });

  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/finance/ledgers',
    { preHandler: requireAuth },
    async (request) => {
      const userId = request.authUser!.userId;
      const { page, pageSize, offset } = parsePageParams(request.query);
      const total = Number(
        db.get<{ c: number }>('SELECT COUNT(*) AS c FROM wallet_ledgers WHERE user_id = ?', [userId])?.c ?? 0,
      );
      const list = db.all(
        'SELECT * FROM wallet_ledgers WHERE user_id = ? ORDER BY id DESC LIMIT ? OFFSET ?',
        [userId, pageSize, offset],
      );
      return ok({ page, pageSize, total, list });
    },
  );

  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/finance/withdraws',
    { preHandler: requireAuth },
    async (request) => {
      const userId = request.authUser!.userId;
      const { page, pageSize, offset } = parsePageParams(request.query);
      const total = Number(
        db.get<{ c: number }>('SELECT COUNT(*) AS c FROM withdraw_records WHERE user_id = ?', [userId])?.c ?? 0,
      );
      const list = db.all(
        'SELECT * FROM withdraw_records WHERE user_id = ? ORDER BY id DESC LIMIT ? OFFSET ?',
        [userId, pageSize, offset],
      );
      return ok({ page, pageSize, total, list });
    },
  );

  app.post<{ Body: { amountFen?: number; amount_fen?: number; channel?: string; accountName?: string; account_name?: string } }>(
    '/api/finance/withdraw',
    { preHandler: requireAuth },
    async (request, reply) => {
      const userId = request.authUser!.userId;
      // 团长管理员代理 captain_id（query / body / x-captain-id）调用提现：先于金额与余额检查硬隔离
      const q = (request.query || {}) as Record<string, unknown>;
      const body = (request.body || {}) as Record<string, unknown>;
      const headerCaptain = request.headers['x-captain-id'];
      const proxyRaw = (typeof headerCaptain === 'string' ? headerCaptain.trim() : '') || String(q.captain_id ?? body.captain_id ?? '');
      if (proxyRaw) {
        const proxyId = Number(proxyRaw);
        if (!Number.isFinite(proxyId) || proxyId !== Number(userId)) {
          return reply.code(403).send(fail(40320, '该操作仅限团长本人执行，团长管理员无权操作'));
        }
      }
      const rawAmount = request.body?.amountFen ?? request.body?.amount_fen;
      if (typeof rawAmount !== 'number' || !Number.isSafeInteger(rawAmount) || rawAmount <= 0 || rawAmount > MAX_ORDER_AMOUNT_FEN) {
        return reply.code(400).send(fail(40007, '提现金额必须为正整数（单位：分）'));
      }
      const amountFen = rawAmount;

      try {
        const record = db.transaction(() => {
          const bal = Number(
            db.get<{ v: number }>(
              'SELECT COALESCE(SUM(amount_fen), 0) AS v FROM wallet_ledgers WHERE user_id = ?',
              [userId],
            )?.v ?? 0,
          );
          if (bal < amountFen) {
            throw new Error('INSUFFICIENT_BALANCE');
          }
          const withdrawSn = `WD${Date.now()}${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
          const user = db.get<{ real_name: string }>('SELECT real_name FROM users WHERE id = ?', [userId]);
          const res = db.run(
            `INSERT INTO withdraw_records (withdraw_sn, user_id, amount_fen, channel, account_name, status)
             VALUES (?, ?, ?, ?, ?, 1)`,
            [
              withdrawSn,
              userId,
              amountFen,
              String(request.body?.channel || 'wechat_change'),
              String(request.body?.accountName || user?.real_name || ''),
            ],
          );
          const nextBal = bal - amountFen;
          db.run(
            `INSERT INTO wallet_ledgers (user_id, biz_type, biz_id, amount_fen, balance_after_fen, remark)
             VALUES (?, 'withdraw', ?, ?, ?, '申请提现')`,
            [userId, withdrawSn, -amountFen, nextBal],
          );
          return {
            withdraw: db.get('SELECT * FROM withdraw_records WHERE id = ?', [res.lastInsertRowid]),
            availableBalanceFen: nextBal,
          };
        });
        return reply.code(201).send(ok(record));
      } catch (err) {
        if (err instanceof Error && err.message === 'INSUFFICIENT_BALANCE') {
          return reply.code(400).send(fail(40018, '可提现余额不足'));
        }
        throw err;
      }
    },
  );
}
