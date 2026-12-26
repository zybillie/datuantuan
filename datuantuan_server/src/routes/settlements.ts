import type { FastifyInstance } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth } from '../middleware/auth.js';
import { requirePlatformPermission, resolvePlatformActor } from '../middleware/platform-rbac.js';
import { fail } from '../utils/response.js';
import { ok } from '../utils/response.js';
import { withData } from './platform.js';
import { unfreezeDue } from '../services/wallet-freeze.js';
import { awardOrderMembershipRewards } from '../services/membership.js';
import { executeRefund } from './resell-aftersale.js';
import { isPositiveAmountFen } from '../utils/money-limits.js';
import { nowStr } from '../services/commission.js';

type Row = Record<string, unknown>;
type Q = Record<string, unknown>;
const num = (v: unknown, d = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};

export function registerSettlementRoutes(app: FastifyInstance, db: DatabaseClient): void {
  const guard = (perm: string) => ({ preHandler: requirePlatformPermission(db, perm) });

  const confirm = (order: Row) => {
    if (!String(order.confirm_receipt_at || '')) {
      db.run("UPDATE orders SET confirm_receipt_at = ?, completed_at = ?, status = CASE WHEN status = 30 THEN 40 ELSE status END, updated_at = datetime('now') WHERE id = ?", [
        nowStr(),
        nowStr(),
        Number(order.id),
      ]);
    }
    const unfreeze = unfreezeDue(db, { orderId: Number(order.id) });
    const membership_reward = awardOrderMembershipRewards(db, Number(order.id));
    return { ...unfreeze, membership_reward };
  };

  app.post<{ Params: { id: string } }>('/api/orders/:id/confirm-receipt', { preHandler: requireAuth }, async (request, reply) => {
    const order = db.get<Row>('SELECT * FROM orders WHERE id = ?', [num(request.params.id)]);
    if (!order) return reply.code(404).send(fail(40404, '订单不存在'));
    const uid = Number(request.authUser!.userId);
    const platform = request.authUser ? resolvePlatformActor(db, request.authUser) : null;
    if (Number(order.buyer_id) !== uid && !platform) return reply.code(403).send(fail(40303, '仅买家本人或平台可确认收货'));
    if ([10, 50].includes(Number(order.status))) return reply.code(409).send(fail(40901, '订单当前状态不可确认收货'));
    const r = confirm(order);
    return ok({ order: db.get('SELECT * FROM orders WHERE id = ?', [Number(order.id)]), ...r });
  });

  app.post<{ Params: { id: string } }>('/api/platform/orders/:id/confirm-receipt', guard('fulfillment:write'), async (request, reply) => {
    const order = db.get<Row>('SELECT * FROM orders WHERE id = ?', [num(request.params.id)]);
    if (!order) return reply.code(404).send(fail(40404, '订单不存在'));
    const r = confirm(order);
    return withData({ order: db.get('SELECT * FROM orders WHERE id = ?', [Number(order.id)]), ...r });
  });

  app.post('/api/platform/settlements/unfreeze-due', guard('finance:write'), async () => withData(unfreezeDue(db)));

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/orders/:id/force-refund', guard('finance:write'), async (request, reply) => {
    const order = db.get<Row>('SELECT * FROM orders WHERE id = ?', [num(request.params.id)]);
    if (!order) return reply.code(404).send(fail(40404, '订单不存在'));
    const b = request.body || {};
    if (b.refund_amount_fen !== undefined && b.refund_amount_fen !== null && !isPositiveAmountFen(b.refund_amount_fen)) {
      return reply.code(400).send(fail(40001, '退款金额须为正整数（单位：分）'));
    }
    const mode = String(b.refund_mode || '') === 'cancel_and_refund' ? 'cancel_and_refund' : 'refund_only';
    const r = executeRefund(db, order, mode, b.refund_amount_fen !== undefined && b.refund_amount_fen !== null ? Number(b.refund_amount_fen) : 0, 0, { force: true });
    if (!r.ok) return reply.code(r.http || 400).send(fail(r.code || 40000, r.msg || '退款失败'));
    return withData({ ...(r.data || {}), refund_amount_fen: r.data?.refund_amount_fen, debt_created: r.data?.debt_created || [] });
  });

  app.get<{ Querystring: Q }>('/api/platform/finance/debts', guard('finance:read'), async (request) => {
    const uid = num(request.query.user_id);
    const rows = uid
      ? db.all<Row>('SELECT a.*, u.nickname FROM captain_wallet_accounts a LEFT JOIN users u ON u.id = a.user_id WHERE a.user_id = ? AND a.debt_fen > 0', [uid])
      : db.all<Row>('SELECT a.*, u.nickname FROM captain_wallet_accounts a LEFT JOIN users u ON u.id = a.user_id WHERE a.debt_fen > 0 ORDER BY a.debt_fen DESC');
    const list = rows.map((row) => ({ ...row, withdraw_blocked: num(row.debt_fen) > 0 }));
    return withData({ list, total: list.length });
  });
}
