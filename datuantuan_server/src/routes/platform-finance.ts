import type { FastifyInstance } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { auditPlatform, requirePlatformPermission } from '../middleware/platform-rbac.js';
import { hashPlatformPassword } from '../services/platform-password.js';
import { statusCodeOf, transitionWithdraw, WithdrawError } from '../services/withdraw.js';
import { platformActorFor } from '../services/platform-perm.js';
import { fail } from '../utils/response.js';
import { getSettingInt } from '../middleware/platform-rbac.js';
import { pageOf, withData } from './platform.js';
import { isValidRateBp } from '../utils/money-limits.js';

type Row = Record<string, unknown>;
type Q = Record<string, unknown>;

function str(v: unknown): string {
  return v === undefined || v === null ? '' : String(v).trim();
}
function num(v: unknown, d = 0): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
}
const like = (v: string) => '%' + v + '%';

export const SETTING_ENUMS: Record<string, string[]> = {
  commission_base_mode: ['paid', 'original'],
  leaderboard_payout_type: ['offline_wechat', 'platform_balance'],
  goods_source_model: ['single_table_dual_track'],
  empower_disabled_entry_mode: ['keep_and_prompt', 'hide'],
};

/** 平台管理员对外返回时剔除密码哈希 */
function stripPasswordHash(row: Row): Row {
  const { password_hash: _ph, ...rest } = row;
  return rest;
}

export function registerPlatformFinanceRoutes(app: FastifyInstance, db: DatabaseClient): void {
  const guard = (perm: string) => ({ preHandler: requirePlatformPermission(db, perm) });

  // ======================= 团员管理 =======================
  app.get<{ Querystring: Q }>('/api/platform/members', guard('members:read'), async (request) => {
    const q = request.query || {};
    const where = ["u.role = 'member'"];
    const p: unknown[] = [];
    if (str(q.keyword)) {
      where.push('(u.nickname LIKE ? OR u.phone LIKE ? OR CAST(u.id AS TEXT) = ?)');
      p.push(like(str(q.keyword)), like(str(q.keyword)), str(q.keyword));
    }
    if (str(q.captain_id)) {
      where.push('EXISTS (SELECT 1 FROM captain_follows f WHERE f.follower_id = u.id AND f.captain_id = ?)');
      p.push(num(q.captain_id));
    }
    if (str(q.blocked) === '1') where.push('EXISTS (SELECT 1 FROM member_blocks b WHERE b.member_id = u.id)');
    const base =
      'SELECT u.id, u.nickname, u.avatar_url, u.phone, u.status, u.created_at, ' +
      '(SELECT COUNT(*) FROM orders o WHERE o.buyer_id = u.id AND o.status IN (20,30,40,60)) AS order_count, ' +
      '(SELECT COALESCE(SUM(o.paid_amount_fen - o.refund_amount_fen),0) FROM orders o WHERE o.buyer_id = u.id AND o.status IN (20,30,40,60)) AS consume_fen, ' +
      '(SELECT f.captain_id FROM captain_follows f WHERE f.follower_id = u.id ORDER BY f.last_visit_at DESC LIMIT 1) AS bound_captain_id, ' +
      '(SELECT c.nickname FROM captain_follows f JOIN users c ON c.id = f.captain_id WHERE f.follower_id = u.id ORDER BY f.last_visit_at DESC LIMIT 1) AS bound_captain_nickname, ' +
      "(SELECT COUNT(*) FROM captain_admins ca WHERE ca.admin_user_id = u.id AND ca.status = 'active') AS admin_of_count, " +
      '(SELECT COUNT(*) FROM member_blocks b WHERE b.member_id = u.id) AS blocked_count ' +
      'FROM users u WHERE ' +
      where.join(' AND ');
    const res = pageOf(db, base, p, q, 'ORDER BY u.id ASC');
    res.list = res.list.map((m) => {
      const oc = num(m.order_count);
      return {
        ...m,
        consume_tag: oc >= 5 ? '铁杆粉丝' : oc >= 2 ? '回头客' : oc >= 1 ? '尝鲜客' : '未下单',
        blocked: num(m.blocked_count) > 0,
        is_admin: num(m.admin_of_count) > 0,
      };
    });
    return withData(res);
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/members/:id/set-admin', guard('members:write'), async (request, reply) => {
    const memberId = num(request.params.id);
    const b = request.body || {};
    const captainId = num(b.captain_id);
    if (!captainId) return reply.code(400).send(fail(40001, 'captain_id 必填'));
    if (!db.get('SELECT id FROM users WHERE id = ?', [memberId])) return reply.code(404).send(fail(40404, '团员不存在'));
    db.run(
      "INSERT INTO captain_admins (captain_id, admin_user_id, status, invite_type, perm_order_manage) VALUES (?, ?, 'active', 'member_select', 1) " +
        "ON CONFLICT(captain_id, admin_user_id) DO UPDATE SET status = 'active', updated_at = datetime('now')",
      [captainId, memberId],
    );
    const ca = db.get<Row>('SELECT * FROM captain_admins WHERE captain_id = ? AND admin_user_id = ?', [captainId, memberId])!;
    db.run(
      "INSERT INTO captain_admin_audit_logs (captain_id, captain_admin_id, actor_user_id, action, detail_json) VALUES (?, ?, ?, 'platform_set_admin', ?)",
      [captainId, num(ca.id), request.platformActor?.userId ?? 0, JSON.stringify({ member_id: memberId })],
    );
    auditPlatform(db, request, 'member_set_admin', 'member', memberId, b);
    return withData(ca);
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/members/:id/set-resell-captain', guard('members:write'), async (request, reply) => {
    const memberId = num(request.params.id);
    const b = request.body || {};
    const supplyId = num(b.supply_captain_id ?? b.captain_id);
    const m = db.get<Row>('SELECT * FROM users WHERE id = ?', [memberId]);
    if (!m) return reply.code(404).send(fail(40404, '团员不存在'));
    db.run("UPDATE users SET role = 'captain', updated_at = datetime('now') WHERE id = ? AND role = 'member'", [memberId]);
    db.run('INSERT OR IGNORE INTO captain_profiles (user_id, is_resell_captain) VALUES (?, 1)', [memberId]);
    db.run("UPDATE captain_profiles SET is_resell_captain = 1, updated_at = datetime('now') WHERE user_id = ?", [memberId]);
    if (supplyId) {
      db.run(
        "INSERT INTO resell_relations (supply_captain_id, resell_captain_id, group_id, audit_status) VALUES (?, ?, ?, 'approved') " +
          "ON CONFLICT(supply_captain_id, resell_captain_id) DO UPDATE SET audit_status = 'approved', updated_at = datetime('now')",
        [supplyId, memberId, num(b.group_id)],
      );
    }
    auditPlatform(db, request, 'member_set_resell_captain', 'member', memberId, b);
    return withData({
      user: db.get<Row>('SELECT id, nickname, role FROM users WHERE id = ?', [memberId]),
      profile: db.get<Row>('SELECT * FROM captain_profiles WHERE user_id = ?', [memberId]),
      relation: supplyId ? db.get<Row>('SELECT * FROM resell_relations WHERE supply_captain_id = ? AND resell_captain_id = ?', [supplyId, memberId]) : null,
    });
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/members/:id/block', guard('members:write'), async (request, reply) => {
    const memberId = num(request.params.id);
    const b = request.body || {};
    const captainId = num(b.captain_id);
    if (!db.get('SELECT id FROM users WHERE id = ?', [memberId])) return reply.code(404).send(fail(40404, '团员不存在'));
    const unblock = b.blocked === false || b.blocked === 0 || str(b.action) === 'unblock';
    if (unblock) {
      if (captainId) db.run('DELETE FROM member_blocks WHERE member_id = ? AND captain_id = ?', [memberId, captainId]);
      else db.run('DELETE FROM member_blocks WHERE member_id = ?', [memberId]);
    } else {
      db.run('INSERT OR IGNORE INTO member_blocks (captain_id, member_id, reason) VALUES (?, ?, ?)', [captainId, memberId, str(b.reason)]);
    }
    auditPlatform(db, request, unblock ? 'member_unblock' : 'member_block', 'member', memberId, b);
    return withData({ member_id: memberId, blocked: !unblock, blocks: db.all<Row>('SELECT * FROM member_blocks WHERE member_id = ?', [memberId]) });
  });

  // ======================= 供货商与结算单 =======================
  app.get<{ Querystring: Q }>('/api/platform/suppliers', guard('suppliers:read'), async (request) => {
    const q = request.query || {};
    const where = ["u.role = 'supplier'"];
    const p: unknown[] = [];
    if (str(q.keyword)) {
      where.push('(u.nickname LIKE ? OR u.shop_name LIKE ? OR u.phone LIKE ?)');
      p.push(like(str(q.keyword)), like(str(q.keyword)), like(str(q.keyword)));
    }
    const base =
      'SELECT u.id, u.nickname, u.shop_name, u.phone, u.status, u.created_at, ' +
      '(SELECT COUNT(*) FROM supplier_captain_bindings b WHERE b.supplier_id = u.id) AS bound_captain_count, ' +
      '(SELECT b.settlement_mode FROM supplier_captain_bindings b WHERE b.supplier_id = u.id ORDER BY b.id LIMIT 1) AS settlement_mode, ' +
      '(SELECT b.auto_push_enabled FROM supplier_captain_bindings b WHERE b.supplier_id = u.id ORDER BY b.id LIMIT 1) AS auto_push_enabled, ' +
      '(SELECT COUNT(*) FROM supplier_goods sg WHERE sg.supplier_id = u.id) AS goods_count, ' +
      "(SELECT COUNT(*) FROM supplier_settlements s WHERE s.supplier_id = u.id AND s.settle_status = 'pending') AS pending_settlement_count " +
      'FROM users u WHERE ' +
      where.join(' AND ');
    return withData(pageOf(db, base, p, q, 'ORDER BY u.id ASC'));
  });

  app.get<{ Querystring: Q }>('/api/platform/supplier-settlements', guard('suppliers:read'), async (request) => {
    const q = request.query || {};
    const where = ['1=1'];
    const p: unknown[] = [];
    if (str(q.status)) {
      where.push('s.settle_status = ?');
      p.push(str(q.status));
    }
    if (str(q.supplier_id)) {
      where.push('s.supplier_id = ?');
      p.push(num(q.supplier_id));
    }
    if (str(q.captain_id)) {
      where.push('s.captain_id = ?');
      p.push(num(q.captain_id));
    }
    if (str(q.keyword)) {
      where.push('s.settlement_sn LIKE ?');
      p.push(like(str(q.keyword)));
    }
    const base =
      'SELECT s.*, su.nickname AS supplier_name, c.nickname AS captain_nickname FROM supplier_settlements s LEFT JOIN users su ON su.id = s.supplier_id LEFT JOIN users c ON c.id = s.captain_id WHERE ' +
      where.join(' AND ');
    const res = pageOf(db, base, p, q, 'ORDER BY s.id ASC');
    const summary = db.all<Row>('SELECT settle_status, COUNT(*) AS c, COALESCE(SUM(amount_fen),0) AS amount_fen FROM supplier_settlements GROUP BY settle_status');
    return withData({ ...res, status_summary: summary, fee_rate_bp: getSettingInt(db, 'channel_fee_rate_bp', 60) });
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/supplier-settlements/:id/status', guard('suppliers:write'), async (request, reply) => {
    const id = num(request.params.id);
    const s = db.get<Row>('SELECT * FROM supplier_settlements WHERE id = ?', [id]);
    if (!s) return reply.code(404).send(fail(40404, '结算单不存在'));
    const action = str((request.body || {}).action);
    if (action === 'freeze') {
      db.run("UPDATE supplier_settlements SET settle_status = 'frozen', freeze_reason = ?, updated_at = datetime('now') WHERE id = ?", [
        str((request.body || {}).reason) || '平台风控冻结',
        id,
      ]);
    } else if (action === 'unfreeze') {
      db.run("UPDATE supplier_settlements SET settle_status = 'pending', freeze_reason = '', updated_at = datetime('now') WHERE id = ?", [id]);
    } else {
      return reply.code(400).send(fail(40001, '平台仅可 freeze / unfreeze；结算支付须由团长本人操作'));
    }
    auditPlatform(db, request, 'settlement_' + action, 'supplier_settlement', id, request.body);
    return withData(db.get<Row>('SELECT * FROM supplier_settlements WHERE id = ?', [id]));
  });

  // ======================= 资金与佣金 =======================
  app.get<{ Querystring: Q }>('/api/platform/finance/reconciliation', guard('finance:read'), async (request) => {
    const q = request.query || {};
    const where = ['o.status IN (20, 30, 40, 60)'];
    const p: unknown[] = [];
    if (str(q.captain_id)) {
      where.push('(o.captain_id = ? OR o.supply_captain_id = ?)');
      p.push(num(q.captain_id), num(q.captain_id));
    }
    if (str(q.start_time)) {
      where.push('o.created_at >= ?');
      p.push(str(q.start_time));
    }
    if (str(q.end_time)) {
      where.push('o.created_at <= ?');
      p.push(str(q.end_time));
    }
    const w = where.join(' AND ');
    const agg = db.get<Row>(
      'SELECT COALESCE(SUM(o.paid_amount_fen),0) AS order_amount, COALESCE(SUM(o.refund_amount_fen),0) AS refund_amount, ' +
        "COALESCE(SUM(CASE WHEN o.resell_captain_id = 0 THEN o.paid_amount_fen ELSE 0 END),0) AS self_amount, " +
        "COALESCE(SUM(CASE WHEN o.resell_captain_id > 0 THEN o.paid_amount_fen ELSE 0 END),0) AS resell_amount, " +
        'COALESCE(SUM(o.channel_fee_fen),0) AS fee, COALESCE(SUM(o.cost_amount_fen),0) AS cost, ' +
        'COALESCE(SUM(o.coupon_amount_fen + o.full_reduction_fen),0) AS discount, COUNT(*) AS order_count FROM orders o WHERE ' + w,
      p as never,
    ) || {};
    const commWhere = str(q.captain_id) ? ' AND (c.supply_captain_id = ? OR c.beneficiary_user_id = ?)' : '';
    const cp: unknown[] = str(q.captain_id) ? [num(q.captain_id), num(q.captain_id)] : [];
    const comm = (kinds: string[]) =>
      Number(
        db.get<{ s: number }>(
          "SELECT COALESCE(SUM(c.amount_fen - c.reversed_amount_fen),0) AS s FROM resell_commission_records c WHERE c.status != 'reversed' AND c.commission_kind IN (" +
            kinds.map(() => '?').join(',') +
            ')' +
            commWhere,
          [...kinds, ...cp] as never,
        )?.s ?? 0,
      );
    const resellCommission = comm(['base_fixed', 'free_pricing_diff']);
    const exclusive = comm(['exclusive_bonus']);
    const referral = comm(['referral_bonus']);
    // 手续费返还只统计仍计入对账范围的订单（与上方订单聚合同一口径：status IN (20,30,40,60) 及团长/时间筛选）；
    // cancel_and_refund 后订单 status = 50 已不计入 channel_fee_fen，其 fee_refund 也须同步剔除，否则净手续费被重复冲减
    const feeRefund = Number(
      db.get<{ s: number }>(
        "SELECT COALESCE(SUM(l.amount_fen),0) AS s FROM wallet_ledgers l JOIN orders o ON o.order_sn = l.biz_id WHERE l.biz_type = 'fee_refund' AND " + w,
        p as never,
      )?.s ?? 0,
    );
    const orderAmount = num(agg.order_amount);
    const refund = num(agg.refund_amount);
    const fee = num(agg.fee) - feeRefund;
    const booked = num(agg.self_amount) + num(agg.resell_amount) - resellCommission - referral - refund - fee - exclusive;
    return withData({
      order_count: num(agg.order_count),
      gross_gmv_fen: orderAmount,
      refund_amount_fen: refund,
      effective_reconciliation_fen: orderAmount - refund,
      self_amount_fen: num(agg.self_amount),
      resell_amount_fen: num(agg.resell_amount),
      resell_commission_fen: resellCommission,
      exclusive_commission_fen: exclusive,
      referral_commission_fen: referral,
      channel_fee_fen: num(agg.fee),
      fee_refund_fen: feeRefund,
      net_channel_fee_fen: fee,
      booked_income_fen: booked,
      cost_amount_fen: num(agg.cost),
      discount_fen: num(agg.discount),
      estimated_profit_fen: orderAmount - num(agg.cost) - num(agg.discount),
      formulas: {
        effective_reconciliation: '有效对账额 = 订单金额 − 退款金额',
        booked_income: '已入账收入 = 自卖金额 + 帮卖金额 − 帮卖佣金 − 推荐佣金 − 退款金额 − 手续费 − 团长专属佣金',
        estimated_profit: '商品粗估利润 = 商品金额 − 成本价 − 优惠',
      },
      rates: {
        platform_commission_rate_bp: getSettingInt(db, 'platform_commission_rate_bp', 0),
        channel_fee_rate_bp: getSettingInt(db, 'channel_fee_rate_bp', 60),
      },
    });
  });

  app.get<{ Querystring: Q }>('/api/platform/finance/ledgers', guard('finance:read'), async (request) => {
    const q = request.query || {};
    const where = ['1=1'];
    const p: unknown[] = [];
    if (str(q.user_id)) {
      where.push('l.user_id = ?');
      p.push(num(q.user_id));
    }
    if (str(q.biz_type)) {
      where.push('l.biz_type = ?');
      p.push(str(q.biz_type));
    }
    const base = 'SELECT l.*, u.nickname FROM wallet_ledgers l LEFT JOIN users u ON u.id = l.user_id WHERE ' + where.join(' AND ');
    return withData(pageOf(db, base, p, q, 'ORDER BY l.id DESC'));
  });

  app.get<{ Querystring: Q }>('/api/platform/resell/commissions', guard('finance:read'), async (request) => {
    const q = request.query || {};
    const where = ['1=1'];
    const p: unknown[] = [];
    for (const f of ['status', 'commission_kind', 'payout_mode']) {
      if (str(q[f])) {
        where.push('c.' + f + ' = ?');
        p.push(str(q[f]));
      }
    }
    if (str(q.supply_captain_id)) {
      where.push('c.supply_captain_id = ?');
      p.push(num(q.supply_captain_id));
    }
    if (str(q.beneficiary_user_id)) {
      where.push('c.beneficiary_user_id = ?');
      p.push(num(q.beneficiary_user_id));
    }
    if (str(q.order_id)) {
      where.push('c.order_id = ?');
      p.push(num(q.order_id));
    }
    const base =
      'SELECT c.*, o.order_sn, o.paid_amount_fen, o.refund_amount_fen, bu.nickname AS beneficiary_nickname, su.nickname AS supply_captain_nickname FROM resell_commission_records c ' +
      'LEFT JOIN orders o ON o.id = c.order_id LEFT JOIN users bu ON bu.id = c.beneficiary_user_id LEFT JOIN users su ON su.id = c.supply_captain_id WHERE ' +
      where.join(' AND ');
    const res = pageOf(db, base, p, q, 'ORDER BY c.id DESC');
    const summary = db.all<Row>('SELECT status, COUNT(*) AS c, COALESCE(SUM(amount_fen),0) AS amount_fen FROM resell_commission_records GROUP BY status');
    return withData({ ...res, status_summary: summary });
  });

  app.get<{ Querystring: Q }>('/api/platform/withdraws', guard('finance:read'), async (request) => {
    const q = request.query || {};
    const p: unknown[] = [];
    let where = '1=1';
    const conds = ['1=1'];
    if (str(q.status)) {
      conds.push('w.status = ?');
      p.push(num(q.status));
    }
    if (str(q.status_code)) {
      conds.push('w.status_code = ?');
      p.push(str(q.status_code));
    }
    where = conds.join(' AND ');
    const base = 'SELECT w.*, u.nickname FROM withdraw_records w LEFT JOIN users u ON u.id = w.user_id WHERE ' + where;
    const page = pageOf(db, base, p, q, 'ORDER BY w.id DESC');
    return withData({ ...page, list: page.list.map((w) => withdrawView(w)) });
  });

  const withdrawView = (w: Row | undefined) => {
    if (!w) return w;
    const name = (uid: unknown) => {
      const id = num(uid);
      if (!id) return '';
      return String(db.get<Row>('SELECT nickname FROM users WHERE id = ?', [id])?.nickname || '');
    };
    return {
      ...w,
      status_code: statusCodeOf(w),
      reviewed_by_name: name(w.reviewed_by),
      payout_by_name: name(w.payout_by),
      closed_by_name: name(w.closed_by),
    };
  };

  const runTransition = (
    reply: { code: (n: number) => { send: (b: unknown) => unknown } },
    id: number,
    action: 'approve' | 'reject' | 'payout_confirm' | 'payout_fail' | 'close',
    actor: number,
    extra: Record<string, string>,
  ) => {
    try {
      const r = transitionWithdraw(db, id, action, actor, extra);
      return withData({ ...withdrawView(r.record), idempotent: r.idempotent });
    } catch (err) {
      if (err instanceof WithdrawError) return reply.code(err.http).send(fail(err.code, err.message));
      throw err;
    }
  };

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/withdraws/:id/audit', guard('finance:write'), async (request, reply) => {
    const id = num(request.params.id);
    const action = str((request.body || {}).action);
    if (action !== 'approve' && action !== 'reject') return reply.code(400).send(fail(40001, 'action 须为 approve 或 reject'));
    if (!db.get('SELECT id FROM withdraw_records WHERE id = ?', [id])) return reply.code(404).send(fail(40404, '提现记录不存在'));
    auditPlatform(db, request, 'withdraw_' + action, 'withdraw', id);
    return runTransition(reply, id, action === 'approve' ? 'approve' : 'reject', request.platformActor!.userId, { remark: str((request.body || {}).remark) });
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/withdraws/:id/review', async (request, reply) => {
    const actor = await platformActorFor(db, request, reply, ['finance:review', 'finance:write']);
    if (!actor) return;
    const action = str((request.body || {}).action);
    if (action !== 'approve' && action !== 'reject') return reply.code(400).send(fail(40001, 'action 须为 approve 或 reject'));
    auditPlatform(db, request, 'withdraw_review_' + action, 'withdraw', num(request.params.id));
    return runTransition(reply, num(request.params.id), action, actor.userId, { remark: str((request.body || {}).remark) });
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/withdraws/:id/payout-confirm', guard('finance:payout'), async (request, reply) => {
    auditPlatform(db, request, 'withdraw_payout_confirm', 'withdraw', num(request.params.id));
    return runTransition(reply, num(request.params.id), 'payout_confirm', request.platformActor!.userId, { payout_ref: str((request.body || {}).payout_ref) });
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/withdraws/:id/payout-fail', guard('finance:payout'), async (request, reply) => {
    auditPlatform(db, request, 'withdraw_payout_fail', 'withdraw', num(request.params.id));
    return runTransition(reply, num(request.params.id), 'payout_fail', request.platformActor!.userId, { fail_reason: str((request.body || {}).fail_reason) });
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/withdraws/:id/close', guard('finance:write'), async (request, reply) => {
    auditPlatform(db, request, 'withdraw_close', 'withdraw', num(request.params.id));
    return runTransition(reply, num(request.params.id), 'close', request.platformActor!.userId, { close_reason: str((request.body || {}).close_reason) });
  });

  app.get<{ Querystring: Q }>('/api/platform/orders', guard('finance:read'), async (request) => {
    const q = request.query || {};
    const where = ['1=1'];
    const p: unknown[] = [];
    if (str(q.keyword)) {
      where.push('o.order_sn LIKE ?');
      p.push(like(str(q.keyword)));
    }
    if (str(q.resell_mode)) {
      where.push('o.resell_mode = ?');
      p.push(str(q.resell_mode));
    }
    const base =
      'SELECT o.*, a.title AS activity_title, u.nickname AS captain_nickname FROM orders o ' +
      'LEFT JOIN activities a ON a.id = o.activity_id LEFT JOIN users u ON u.id = o.captain_id WHERE ' +
      where.join(' AND ');
    return withData(pageOf(db, base, p, q, 'ORDER BY o.id DESC'));
  });

  // ======================= 合规风控 =======================
  app.get<{ Querystring: Q }>('/api/platform/compliance', guard('compliance:read'), async (request) => {
    const q = request.query || {};
    const where = ['1=1'];
    const p: unknown[] = [];
    for (const f of ['category', 'status', 'severity', 'risk_type']) {
      if (str(q[f])) {
        where.push('c.' + f + ' = ?');
        p.push(str(q[f]));
      }
    }
    if (str(q.captain_id)) {
      where.push('c.captain_id = ?');
      p.push(num(q.captain_id));
    }
    if (str(q.keyword)) {
      where.push('(c.title LIKE ? OR c.record_sn LIKE ?)');
      p.push(like(str(q.keyword)), like(str(q.keyword)));
    }
    const base = 'SELECT c.*, u.nickname AS captain_nickname FROM compliance_records c LEFT JOIN users u ON u.id = c.captain_id WHERE ' + where.join(' AND ');
    const res = pageOf(db, base, p, q, 'ORDER BY c.id ASC');
    const summary = db.all<Row>('SELECT category, status, COUNT(*) AS c FROM compliance_records GROUP BY category, status');
    return withData({ ...res, summary });
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/compliance/:id/handle', guard('compliance:write'), async (request, reply) => {
    const id = num(request.params.id);
    const c = db.get<Row>('SELECT * FROM compliance_records WHERE id = ?', [id]);
    if (!c) return reply.code(404).send(fail(40404, '风控记录不存在'));
    const b = request.body || {};
    const action = str(b.action);
    const statusMap: Record<string, string> = { process: 'processing', resolve: 'resolved', dismiss: 'dismissed', reopen: 'pending' };
    if (!statusMap[action]) return reply.code(400).send(fail(40001, 'action 须为 process / resolve / dismiss / reopen'));
    const penalty = str(b.penalty) || String(c.penalty || '');
    if (penalty && !['none', 'limit_open_group', 'limit_aftersale', 'freeze_withdraw'].includes(penalty))
      return reply.code(400).send(fail(40002, 'penalty 不合法'));
    db.run(
      "UPDATE compliance_records SET status = ?, penalty = ?, handle_remark = ?, handled_by = ?, handled_at = datetime('now'), updated_at = datetime('now') WHERE id = ?",
      [statusMap[action], penalty, str(b.remark), request.platformActor?.userId ?? 0, id],
    );
    if (penalty === 'freeze_withdraw' && num(c.captain_id)) {
      db.run("UPDATE captain_profiles SET business_status = 'risk_frozen' WHERE user_id = ?", [num(c.captain_id)]);
    }
    auditPlatform(db, request, 'compliance_' + action, 'compliance', id, b);
    return withData(db.get<Row>('SELECT * FROM compliance_records WHERE id = ?', [id]));
  });

  // ======================= 平台设置 =======================
  app.get('/api/platform/settings', guard('settings:read'), async () => {
    const rows = db.all<Row>("SELECT * FROM platform_settings WHERE key != 'platform_demo_seeded' ORDER BY key");
    const values: Row = {};
    for (const r of rows) {
      const t = String(r.value_type);
      values[String(r.key)] = t === 'int' || t === 'number' ? Number(r.value) : t === 'bool' ? r.value === '1' : r.value;
    }
    return withData({ list: rows, values, enums: SETTING_ENUMS });
  });

  app.put<{ Body: Q }>('/api/platform/settings', guard('settings:write'), async (request, reply) => {
    const b = request.body || {};
    const updates = (b.settings && typeof b.settings === 'object' ? b.settings : b) as Q;
    const changed: string[] = [];
    // 先整体校验 *_rate_bp / *_fen，避免批量更新时前序键已落库后才发现非法值
    for (const [k, v] of Object.entries(updates)) {
      const cur = db.get<Row>('SELECT * FROM platform_settings WHERE key = ?', [k]);
      if (!cur || k === 'platform_demo_seeded') continue;
      const val = String(v);
      if (k.endsWith('_rate_bp') && !isValidRateBp(typeof v === 'string' && /^\d+$/.test(v.trim()) ? Number(v) : v))
        return reply.code(400).send(fail(40001, k + ' 须为 0 到 10000 之间的整数（万分比）'));
      if (String(cur.value_type) === 'int' && k.endsWith('_fen') && !(Number.isSafeInteger(Number(val)) && Number(val) >= 0 && Number(val) <= 100_000_000))
        return reply.code(400).send(fail(40001, k + ' 须为不超过 100000000 的非负整数（单位：分）'));
    }
    for (const [k, v] of Object.entries(updates)) {
      const cur = db.get<Row>('SELECT * FROM platform_settings WHERE key = ?', [k]);
      if (!cur || k === 'platform_demo_seeded') continue;
      const val = String(v);
      if (SETTING_ENUMS[k] && !SETTING_ENUMS[k].includes(val))
        return reply.code(400).send(fail(40002, k + ' 取值须为 ' + SETTING_ENUMS[k].join(' / ')));
      if (String(cur.value_type) === 'int' && (!Number.isFinite(Number(val)) || Number(val) < 0))
        return reply.code(400).send(fail(40003, k + ' 须为非负数字'));
      if (k.endsWith('_rate_bp') && !isValidRateBp(typeof v === 'string' && /^\d+$/.test(v.trim()) ? Number(v) : v))
        return reply.code(400).send(fail(40001, k + ' 须为 0 到 10000 之间的整数（万分比）'));
      if (String(cur.value_type) === 'int' && k.endsWith('_fen') && !(Number.isSafeInteger(Number(val)) && Number(val) >= 0 && Number(val) <= 100_000_000))
        return reply.code(400).send(fail(40001, k + ' 须为不超过 100000000 的非负整数（单位：分）'));
      db.run("UPDATE platform_settings SET value = ?, updated_by = ?, updated_at = datetime('now') WHERE key = ?", [
        val,
        request.platformActor?.userId ?? 0,
        k,
      ]);
      changed.push(k);
    }
    auditPlatform(db, request, 'settings_update', 'platform_settings', changed.join(','), updates);
    const rows = db.all<Row>("SELECT * FROM platform_settings WHERE key != 'platform_demo_seeded' ORDER BY key");
    return withData({ changed, list: rows });
  });

  // 角色权限
  app.get('/api/platform/roles', guard('settings:read'), async () => {
    const list = db.all<Row>('SELECT * FROM platform_roles ORDER BY id').map((r) => ({ ...r, permissions: JSON.parse(String(r.permissions_json || '[]')) }));
    return withData({ list, total: list.length });
  });

  app.post<{ Body: Q }>('/api/platform/roles', guard('settings:write'), async (request, reply) => {
    const b = request.body || {};
    if (!str(b.code) || !str(b.name)) return reply.code(400).send(fail(40001, 'code 与 name 必填'));
    if (db.get('SELECT id FROM platform_roles WHERE code = ?', [str(b.code)])) return reply.code(409).send(fail(40901, '角色编码已存在'));
    const r = db.run('INSERT INTO platform_roles (code, name, permissions_json) VALUES (?, ?, ?)', [
      str(b.code),
      str(b.name),
      JSON.stringify(Array.isArray(b.permissions) ? b.permissions : []),
    ]);
    auditPlatform(db, request, 'role_create', 'platform_role', r.lastInsertRowid, b);
    return withData(db.get<Row>('SELECT * FROM platform_roles WHERE id = ?', [r.lastInsertRowid]));
  });

  app.put<{ Params: { id: string }; Body: Q }>('/api/platform/roles/:id', guard('settings:write'), async (request, reply) => {
    const id = num(request.params.id);
    const cur = db.get<Row>('SELECT * FROM platform_roles WHERE id = ?', [id]);
    if (!cur) return reply.code(404).send(fail(40404, '角色不存在'));
    const b = request.body || {};
    db.run("UPDATE platform_roles SET name = ?, permissions_json = ?, status = ?, updated_at = datetime('now') WHERE id = ?", [
      b.name !== undefined ? str(b.name) : String(cur.name),
      Array.isArray(b.permissions) ? JSON.stringify(b.permissions) : String(cur.permissions_json),
      b.status !== undefined ? num(b.status) : num(cur.status),
      id,
    ]);
    auditPlatform(db, request, 'role_update', 'platform_role', id, b);
    return withData(db.get<Row>('SELECT * FROM platform_roles WHERE id = ?', [id]));
  });

  app.get('/api/platform/admins', guard('settings:read'), async () => {
    const list = db.all<Row>(
      'SELECT a.*, u.nickname, u.phone, r.code AS role_code, r.name AS role_name FROM platform_admin_users a LEFT JOIN users u ON u.id = a.user_id LEFT JOIN platform_roles r ON r.id = a.role_id ORDER BY a.id',
    );
    return withData({ list: list.map(stripPasswordHash), total: list.length });
  });

  app.post<{ Body: Q }>('/api/platform/admins', guard('settings:write'), async (request, reply) => {
    const b = request.body || {};
    const username = str(b.username);
    if (!username) return reply.code(400).send(fail(40001, 'username 必填'));
    if (db.get('SELECT id FROM platform_admin_users WHERE username = ?', [username])) return reply.code(409).send(fail(40901, '用户名已存在'));
    const role = b.role_id ? db.get<Row>('SELECT id FROM platform_roles WHERE id = ?', [num(b.role_id)]) : db.get<Row>('SELECT id FROM platform_roles WHERE code = ?', [str(b.role_code) || 'ops']);
    if (!role) return reply.code(400).send(fail(40002, '角色不存在'));
    let userId = num(b.user_id);
    if (!userId) {
      userId = db.run("INSERT INTO users (openid, role, nickname, phone) VALUES (?, 'admin', ?, ?)", [
        'platform_admin_' + username,
        str(b.nickname) || username,
        str(b.phone),
      ]).lastInsertRowid;
    }
    const r = db.run('INSERT INTO platform_admin_users (user_id, username, role_id) VALUES (?, ?, ?)', [userId, username, num(role.id)]);
    if (str(b.password)) {
      db.run('UPDATE platform_admin_users SET password_hash = ? WHERE id = ?', [hashPlatformPassword(str(b.password)), r.lastInsertRowid]);
    }
    auditPlatform(db, request, 'admin_create', 'platform_admin', r.lastInsertRowid, { username });
    return withData(stripPasswordHash(db.get<Row>('SELECT * FROM platform_admin_users WHERE id = ?', [r.lastInsertRowid]) || {}));
  });

  app.patch<{ Params: { id: string }; Body: Q }>('/api/platform/admins/:id', guard('settings:write'), async (request, reply) => {
    const id = num(request.params.id);
    const cur = db.get<Row>('SELECT * FROM platform_admin_users WHERE id = ?', [id]);
    if (!cur) return reply.code(404).send(fail(40404, '平台管理员不存在'));
    const b = request.body || {};
    let roleId = num(cur.role_id);
    if (b.role_id !== undefined) roleId = num(b.role_id);
    else if (b.role_code !== undefined) roleId = num(db.get<Row>('SELECT id FROM platform_roles WHERE code = ?', [str(b.role_code)])?.id, roleId);
    db.run("UPDATE platform_admin_users SET role_id = ?, status = ?, updated_at = datetime('now') WHERE id = ?", [
      roleId,
      b.status !== undefined ? num(b.status) : num(cur.status),
      id,
    ]);
    if (str(b.password)) {
      db.run("UPDATE platform_admin_users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?", [hashPlatformPassword(str(b.password)), id]);
    }
    auditPlatform(db, request, 'admin_update', 'platform_admin', id, { ...b, password: b.password !== undefined ? '***' : undefined });
    return withData(stripPasswordHash(db.get<Row>('SELECT * FROM platform_admin_users WHERE id = ?', [id]) || {}));
  });

  app.get<{ Querystring: Q }>('/api/platform/audit-logs', guard('settings:read'), async (request) => {
    return withData(pageOf(db, 'SELECT * FROM platform_audit_logs', [], request.query || {}, 'ORDER BY id DESC'));
  });
}
