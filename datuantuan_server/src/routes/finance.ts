import crypto from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth } from '../middleware/auth.js';

import { fail, ok, parsePageParams } from '../utils/response.js';
import { MAX_ORDER_AMOUNT_FEN } from '../utils/money-limits.js';
import { applyWithdraw, assertNoProxyCaptain, parseWithdrawAmount, transitionWithdraw, WithdrawError } from '../services/withdraw.js';
import { unfreezeDue, walletAccount } from '../services/wallet-freeze.js';
import { supplierSettlementReceivables } from '../services/supplier-settlement.js';
import { captainGuard } from '../middleware/platform-rbac.js';

export function registerFinanceRoutes(app: FastifyInstance, db: DatabaseClient): void {
  app.get('/api/finance/summary', { preHandler: requireAuth }, async (request) => {
    const userId = request.authUser!.userId;
    unfreezeDue(db, { userId });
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
    const user = db.get<{ real_name: string; role: string }>('SELECT real_name, role FROM users WHERE id = ?', [userId]);
    const supplierFunds =
      String(user?.role || '') === 'supplier' ? supplierSettlementReceivables(db, userId) : null;

    return ok({
      accountRealName: user?.real_name || '',
      channel: 'wechat_change',
      availableBalanceFen,
      availableBalanceYuan: (availableBalanceFen / 100).toFixed(2),
      totalIncomeFen,
      serviceFeeFen,
      refundAmountFen,
      withdrawTotalFen,
      ...(() => {
        const acct = walletAccount(db, userId);
        return {
          frozen_balance_fen: acct.frozen_balance_fen,
          available_balance_fen: availableBalanceFen,
          debt_fen: acct.debt_fen,
          withdraw_blocked: acct.debt_fen > 0,
          withdraw_blocked_reason: acct.debt_fen > 0 ? '存在待追回欠款 ' + (acct.debt_fen / 100).toFixed(2) + ' 元，暂不可提现' : '',
        };
      })(),
      ...(supplierFunds
        ? {
            settlementReceivableFen: supplierFunds.receivableAmountFen,
            settlementPendingFen: supplierFunds.pendingAmountFen,
            settlementSettledFen: supplierFunds.settledAmountFen,
            settlementFrozenFen: supplierFunds.frozenAmountFen,
            supplierId: supplierFunds.supplierId,
          }
        : {}),
    });
  });

  app.get<{ Querystring: Record<string, unknown> }>('/api/finance/freeze-records', { preHandler: requireAuth }, async (request) => {
    const userId = request.authUser!.userId;
    unfreezeDue(db, { userId });
    const { page, pageSize, offset } = parsePageParams(request.query);
    const status = String(request.query.status || '').trim();
    const where = ['beneficiary_user_id = ?'];
    const params: Array<string | number> = [userId];
    if (status) {
      where.push('status = ?');
      params.push(status);
    }
    const total = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM wallet_freeze_records WHERE ' + where.join(' AND '), params)?.c ?? 0);
    const list = db.all(
      'SELECT id, order_sn, income_kind, amount_fen, reversed_amount_fen, debt_offset_fen, status, unlock_due_at, settleable_at, settled_at FROM wallet_freeze_records WHERE ' +
        where.join(' AND ') +
        ' ORDER BY id DESC LIMIT ? OFFSET ?',
      [...params, pageSize, offset],
    );
    return ok({ list, total, page, pageSize });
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
      try {
        assertNoProxyCaptain(request, userId);
        const amountFen = parseWithdrawAmount(request.body?.amountFen ?? request.body?.amount_fen);
        const record = applyWithdraw(db, userId, amountFen, {
          channel: request.body?.channel,
          accountName: request.body?.accountName || request.body?.account_name,
        });
        return reply.code(201).send(ok(record));
      } catch (err) {
        if (err instanceof WithdrawError) return reply.code(err.http).send(fail(err.code, err.message));
        throw err;
      }
    },
  );

  app.post<{ Params: { id: string } }>('/api/finance/withdraws/:id/cancel', { preHandler: requireAuth }, async (request, reply) => {
    const userId = request.authUser!.userId;
    try {
      assertNoProxyCaptain(request, userId);
    } catch (err) {
      if (err instanceof WithdrawError) return reply.code(err.http).send(fail(err.code, err.message));
      throw err;
    }
    const w = db.get<{ user_id: number }>('SELECT user_id FROM withdraw_records WHERE id = ?', [Number(request.params.id)]);
    if (!w) return reply.code(404).send(fail(40404, '提现记录不存在'));
    if (Number(w.user_id) !== Number(userId)) return reply.code(403).send(fail(40303, '只能撤销本人的提现申请'));
    try {
      const r = transitionWithdraw(db, Number(request.params.id), 'cancel', userId);
      return ok({ ...r.record, idempotent: r.idempotent });
    } catch (err) {
      if (err instanceof WithdrawError) return reply.code(err.http).send(fail(err.code, err.message));
      throw err;
    }
  });
}
