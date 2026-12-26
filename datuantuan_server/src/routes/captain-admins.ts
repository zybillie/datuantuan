import type { FastifyInstance } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { captainGuard, CAPTAIN_ADMIN_PERMS, HARD_ISOLATIONS } from '../middleware/platform-rbac.js';
import { fail } from '../utils/response.js';
import { MAX_ORDER_AMOUNT_FEN } from '../utils/money-limits.js';
import { appendLedger, getSettingIntSafe, nowStr, walletBalance } from '../services/commission-extra.js';
import { applyWithdraw, assertNoProxyCaptain, parseWithdrawAmount, WithdrawError } from '../services/withdraw.js';
import { withData } from './platform.js';
import { executeSupplierBatchRefund, toPublicSupplierBatchRefundError } from '../services/supplier-batch-refund.js';

type Row = Record<string, unknown>;
type Q = Record<string, unknown>;

function str(v: unknown): string {
  return v === undefined || v === null ? '' : String(v).trim();
}
function num(v: unknown, d = 0): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
}

function permValues(b: Q, cur?: Row): number[] {
  return CAPTAIN_ADMIN_PERMS.map((k) => {
    const v = b[k] ?? b['perm_' + k];
    if (v !== undefined) return num(v) ? 1 : 0;
    return cur ? num(cur['perm_' + k]) : 0;
  });
}

export function registerCaptainAdminRoutes(app: FastifyInstance, db: DatabaseClient): void {
  const ctxOf = (request: { captainContext?: { captainId: number; actorUserId: number; captainAdminId: number; isOwner: boolean } }) =>
    request.captainContext!;

  // 管理员管理仅限团长本人
  app.get<{ Querystring: Q }>('/api/captain/admins', { preHandler: captainGuard(db, { ownerOnly: true }) }, async (request) => {
    const id = ctxOf(request).captainId;
    const list = db.all<Row>(
      'SELECT ca.*, u.nickname AS admin_nickname, u.avatar_url AS admin_avatar, u.phone AS admin_phone FROM captain_admins ca LEFT JOIN users u ON u.id = ca.admin_user_id WHERE ca.captain_id = ? ORDER BY ca.id',
      [id],
    );
    return withData({
      list: list.map((a) => ({ ...a, enabled_perms: CAPTAIN_ADMIN_PERMS.filter((k) => num(a['perm_' + k]) === 1) })),
      total: list.length,
      perm_definitions: CAPTAIN_ADMIN_PERMS,
      hard_isolations: HARD_ISOLATIONS,
      hard_isolation_notice: '管理员不可查看团长资产明细、加入社群及跟团订单；供货商结算支付必须由团长本人操作。',
    });
  });

  app.post<{ Body: Q }>('/api/captain/admins', { preHandler: captainGuard(db, { ownerOnly: true }) }, async (request, reply) => {
    const captainId = ctxOf(request).captainId;
    const b = request.body || {};
    const adminUserId = num(b.admin_user_id ?? b.member_id);
    if (!adminUserId) return reply.code(400).send(fail(40001, 'admin_user_id 必填'));
    if (adminUserId === captainId) return reply.code(400).send(fail(40002, '不能将自己设为管理员'));
    if (!db.get('SELECT id FROM users WHERE id = ?', [adminUserId])) return reply.code(404).send(fail(40404, '用户不存在'));
    const inviteType = str(b.invite_type) === 'wechat_card' ? 'wechat_card' : 'member_select';
    const status = inviteType === 'wechat_card' && b.status === undefined ? 'invited' : str(b.status) || 'active';
    const pv = permValues(b);
    db.run(
      'INSERT INTO captain_admins (captain_id, admin_user_id, status, invite_type, invite_code, perm_home_manage, perm_biz_data, perm_order_manage, perm_activity_manage, perm_resell_data, perm_group_manage) ' +
        "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(captain_id, admin_user_id) DO UPDATE SET status = excluded.status, invite_type = excluded.invite_type, perm_home_manage = excluded.perm_home_manage, perm_biz_data = excluded.perm_biz_data, perm_order_manage = excluded.perm_order_manage, perm_activity_manage = excluded.perm_activity_manage, perm_resell_data = excluded.perm_resell_data, perm_group_manage = excluded.perm_group_manage, updated_at = datetime('now')",
      [captainId, adminUserId, status, inviteType, 'INV' + Date.now(), ...pv],
    );
    const ca = db.get<Row>('SELECT * FROM captain_admins WHERE captain_id = ? AND admin_user_id = ?', [captainId, adminUserId])!;
    db.run("INSERT INTO captain_admin_audit_logs (captain_id, captain_admin_id, actor_user_id, action, detail_json) VALUES (?, ?, ?, 'invite', ?)", [
      captainId,
      num(ca.id),
      ctxOf(request).actorUserId,
      JSON.stringify(b),
    ]);
    return withData(ca);
  });

  app.patch<{ Params: { id: string }; Body: Q }>('/api/captain/admins/:id', { preHandler: captainGuard(db, { ownerOnly: true }) }, async (request, reply) => {
    const captainId = ctxOf(request).captainId;
    const id = num(request.params.id);
    const ca = db.get<Row>('SELECT * FROM captain_admins WHERE id = ? AND captain_id = ?', [id, captainId]);
    if (!ca) return reply.code(404).send(fail(40404, '管理员不存在'));
    const b = request.body || {};
    const pv = permValues(b, ca);
    let status = String(ca.status);
    if (b.status !== undefined) {
      if (!['invited', 'active', 'revoked'].includes(str(b.status))) return reply.code(400).send(fail(40003, 'status 不合法'));
      status = str(b.status);
    }
    db.run(
      "UPDATE captain_admins SET perm_home_manage = ?, perm_biz_data = ?, perm_order_manage = ?, perm_activity_manage = ?, perm_resell_data = ?, perm_group_manage = ?, status = ?, updated_at = datetime('now') WHERE id = ?",
      [...pv, status, id],
    );
    db.run("INSERT INTO captain_admin_audit_logs (captain_id, captain_admin_id, actor_user_id, action, detail_json) VALUES (?, ?, ?, 'update_perms', ?)", [
      captainId,
      id,
      ctxOf(request).actorUserId,
      JSON.stringify(b),
    ]);
    return withData(db.get<Row>('SELECT * FROM captain_admins WHERE id = ?', [id]));
  });

  app.delete<{ Params: { id: string } }>('/api/captain/admins/:id', { preHandler: captainGuard(db, { ownerOnly: true }) }, async (request, reply) => {
    const captainId = ctxOf(request).captainId;
    const id = num(request.params.id);
    const r = db.run("UPDATE captain_admins SET status = 'revoked', updated_at = datetime('now') WHERE id = ? AND captain_id = ?", [id, captainId]);
    if (!r.changes) return reply.code(404).send(fail(40404, '管理员不存在'));
    db.run("INSERT INTO captain_admin_audit_logs (captain_id, captain_admin_id, actor_user_id, action, detail_json) VALUES (?, ?, ?, 'revoke', '{}')", [
      captainId,
      id,
      ctxOf(request).actorUserId,
    ]);
    return withData(db.get<Row>('SELECT * FROM captain_admins WHERE id = ?', [id]));
  });

  app.get<{ Querystring: Q }>('/api/captain/admins/audit', { preHandler: captainGuard(db, { ownerOnly: true }) }, async (request) => {
    const id = ctxOf(request).captainId;
    const list = db.all<Row>('SELECT * FROM captain_admin_audit_logs WHERE captain_id = ? ORDER BY id DESC LIMIT 200', [id]);
    const admins = db.all<Row>('SELECT * FROM captain_admins WHERE captain_id = ?', [id]);
    return withData({ logs: list, admins, hard_isolations: HARD_ISOLATIONS });
  });

  // 当前登录者在某团长下的身份与权限
  app.get<{ Querystring: Q }>('/api/captain/admins/me', { preHandler: captainGuard(db) }, async (request) => {
    const ctx = ctxOf(request);
    return withData({ ...ctx, hard_isolations: Object.keys(HARD_ISOLATIONS) });
  });

  // ======================= 6 项开关对应的业务入口（示例受控接口） =======================
  app.get<{ Querystring: Q }>('/api/captain/home', { preHandler: captainGuard(db, { perm: 'home_manage' }) }, async (request) => {
    const id = ctxOf(request).captainId;
    return withData(db.get<Row>('SELECT * FROM shop_profiles WHERE captain_id = ?', [id]) || { captain_id: id });
  });
  app.get<{ Querystring: Q }>('/api/captain/biz-data', { preHandler: captainGuard(db, { perm: 'biz_data' }) }, async (request) => {
    const id = ctxOf(request).captainId;
    const s = db.get<Row>('SELECT COUNT(*) AS order_count, COALESCE(SUM(paid_amount_fen - refund_amount_fen),0) AS net_gmv_fen FROM orders WHERE captain_id = ?', [id]);
    return withData(s);
  });
  app.get<{ Querystring: Q }>('/api/captain/orders', { preHandler: captainGuard(db, { perm: 'order_manage' }) }, async (request) => {
    const id = ctxOf(request).captainId;
    const list = db.all<Row>('SELECT id, order_sn, status, paid_amount_fen, refund_amount_fen, buyer_nickname FROM orders WHERE captain_id = ? ORDER BY id DESC LIMIT 50', [id]);
    return withData({ list, total: list.length });
  });

  // ======================= 7 项硬隔离（团长管理员一律 403） =======================
  app.get<{ Querystring: Q }>('/api/captain/wallet/ledgers', { preHandler: captainGuard(db, { hardIsolation: 'asset_detail' }) }, async (request) => {
    const id = ctxOf(request).captainId;
    const list = db.all<Row>('SELECT * FROM wallet_ledgers WHERE user_id = ? ORDER BY id DESC LIMIT 100', [id]);
    return withData({ list, balance_fen: walletBalance(db, id) });
  });
  app.post<{ Body: Q }>('/api/captain/wallet/withdraw', { preHandler: captainGuard(db, { hardIsolation: 'asset_detail' }) }, async (request, reply) => {
    const id = ctxOf(request).captainId;
    try {
      assertNoProxyCaptain(request, request.authUser!.userId);
      const b = request.body || {};
      const amount = parseWithdrawAmount(b.amount_fen ?? b.amountFen);
      const record = applyWithdraw(db, id, amount, {
        channel: str(b.channel) || undefined,
        accountName: str(b.account_name || b.accountName),
        remark: '团长本人发起提现',
        insufficientHttp: 409,
        insufficientCode: 40901,
      });
      return withData({ ...record.withdraw, available_balance_fen: record.availableBalanceFen });
    } catch (err) {
      if (err instanceof WithdrawError) return reply.code(err.http).send(fail(err.code, err.message));
      throw err;
    }
  });
  app.post<{ Body: Q }>('/api/captain/community/join', { preHandler: captainGuard(db, { hardIsolation: 'join_community' }) }, async (request) => {
    const b = request.body || {};
    const target = num(b.target_captain_id);
    const id = ctxOf(request).captainId;
    if (target) db.run('INSERT OR IGNORE INTO captain_follows (follower_id, captain_id) VALUES (?, ?)', [id, target]);
    return withData({ joined: true, captain_id: id, target_captain_id: target });
  });
  app.get<{ Querystring: Q }>('/api/captain/orders/personal', { preHandler: captainGuard(db, { hardIsolation: 'personal_follow_orders' }) }, async (request) => {
    const id = ctxOf(request).captainId;
    const list = db.all<Row>('SELECT id, order_sn, status, paid_amount_fen, created_at FROM orders WHERE buyer_id = ? ORDER BY id DESC LIMIT 100', [id]);
    return withData({ list, total: list.length });
  });
  app.post<{ Params: { id: string }; Body: Q }>('/api/captain/supplier-settlements/:id/pay', { preHandler: captainGuard(db, { hardIsolation: 'supplier_settlement_pay' }) }, async (request, reply) => {
    const id = num(request.params.id);
    const s = db.get<Row>('SELECT * FROM supplier_settlements WHERE id = ?', [id]);
    if (!s) return reply.code(404).send(fail(40404, '结算单不存在'));
    if (s.settle_status === 'frozen') return reply.code(409).send(fail(40902, '结算单异常冻结，暂不可支付'));
    if (s.settle_status === 'settled') return reply.code(409).send(fail(40903, '结算单已支付'));
    const channel = str((request.body || {}).pay_channel) === 'balance' ? 'balance' : 'wechat';
    const amount = num(s.amount_fen);
    const feeBp = getSettingIntSafe(db, 'channel_fee_rate_bp', 60);
    const subsidyBp = getSettingIntSafe(db, 'balance_pay_subsidy_rate_bp', 60);
    const fee = channel === 'wechat' ? Math.round((amount * feeBp) / 10000) : 0;
    const subsidy = channel === 'balance' ? Math.round((amount * subsidyBp) / 10000) : 0;
    db.run(
      "UPDATE supplier_settlements SET settle_status = 'settled', status = 2, pay_channel = ?, fee_fen = ?, platform_subsidy_fen = ?, paid_by_user_id = ?, paid_at = ?, updated_at = datetime('now') WHERE id = ?",
      [channel, fee, subsidy, ctxOf(request).actorUserId, nowStr(), id],
    );
    return withData(db.get<Row>('SELECT * FROM supplier_settlements WHERE id = ?', [id]));
  });
  app.post<{ Body: Q }>('/api/captain/supplier/batch-refund', { preHandler: captainGuard(db, { hardIsolation: 'supplier_batch_refund' }) }, async (request, reply) => {
    const role = String(request.authUser?.role || '').trim().toLowerCase();
    if (role === 'supplier' || role === 'member') {
      return reply.code(403).send(fail(40303, '供货商批量退款请使用供货商接口，当前账号无权调用团长入口'));
    }
    const supplierId = ctxOf(request).actorUserId;
    const operator = db.get<{ nickname: string }>('SELECT nickname FROM users WHERE id = ?', [supplierId]);
    try {
      const result = executeSupplierBatchRefund(db, supplierId, request.body || {}, operator?.nickname || '供货商');
      return withData(result);
    } catch (err) {
      const pub = toPublicSupplierBatchRefundError(err);
      if (pub.http >= 500) request.log.error(err);
      return reply.code(pub.http).send(fail(pub.code, pub.message));
    }
  });
  app.post<{ Body: Q }>('/api/captain/coupons/targeted-sms', { preHandler: captainGuard(db, { hardIsolation: 'targeted_coupon_sms' }) }, async (request) => {
    return withData({ sent: true, by: ctxOf(request).actorUserId, payload: request.body || {} });
  });
  app.post<{ Body: Q }>('/api/captain/live/red-packets', { preHandler: captainGuard(db, { hardIsolation: 'live_red_packet' }) }, async (request) => {
    return withData({ sent: true, by: ctxOf(request).actorUserId, payload: request.body || {} });
  });
}
