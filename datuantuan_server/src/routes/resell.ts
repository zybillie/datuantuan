import type { FastifyInstance } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { captainGuard, checkEmpowerment, getSetting, CAPTAIN_ADMIN_PERMS, HARD_ISOLATIONS } from '../middleware/platform-rbac.js';
import { fail } from '../utils/response.js';
import { creditIncome, freezeEnabled, releaseManualCommission, unfreezeDue } from '../services/wallet-freeze.js';
import { captainBusinessBlock } from '../services/captain-status.js';
import { paymentMode } from '../services/payments.js';
import { appendLedger, baseModeSetting, channelFee, computeCommission, nowStr, walletBalance, type CommissionInput } from '../services/commission.js';
import { activeLeaderboardConflict, computeLeaderboardRanking, saveTiers, validateTiers } from '../services/leaderboard.js';
import { pageOf, withData } from './platform.js';
import { MAX_ORDER_AMOUNT_FEN, checkAllFenFields, checkFenFields, checkRateBpFields, isNonNegativeAmountFen, isPositiveAmountFen, isPositiveQty } from '../utils/money-limits.js';

type Row = Record<string, unknown>;
type Q = Record<string, unknown>;

function str(v: unknown): string {
  return v === undefined || v === null ? '' : String(v).trim();
}
function num(v: unknown, d = 0): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
}


function isPositiveInt(v: unknown): boolean {
  return isPositiveAmountFen(v);
}

/** 下单 / 试算可选金额与自定义比例入参 */
const ORDER_OPTIONAL_FEN = ['unit_price_fen', 'cost_amount_fen', 'commission_fixed_fen', 'resell_price_fen', 'supply_cost_fen', 'coupon_amount_fen'];
function validateOrderExtras(b: Q): string | null {
  const rateErr = checkRateBpFields(b);
  if (rateErr) return rateErr;
  if (b.member_discount_bp !== undefined && b.member_discount_bp !== null) {
    const v = b.member_discount_bp;
    if (typeof v !== 'number' || !Number.isSafeInteger(v) || v < 0 || v > 10000) return 'member_discount_bp 须为 0 到 10000 之间的整数（万分比）';
  }
  return checkFenFields(b, ORDER_OPTIONAL_FEN);
}

/** 下单 / 试算金额入参：金额与数量须为正整数，满减须为 [0, 订单金额] 内整数 */
function validateOrderMoney(b: Q, orderAmount: unknown, opts: { requireAmount: boolean }): { code: number; msg: string } | null {
  if (opts.requireAmount || b.order_amount_fen !== undefined) {
    if (!isPositiveInt(orderAmount)) return { code: 40001, msg: '订单金额 order_amount_fen 须为正整数（单位：分）' };
  } else if (!isPositiveInt(orderAmount)) {
    return { code: 40001, msg: '订单金额须为正整数（单位：分）' };
  }
  if (Number(orderAmount) > MAX_ORDER_AMOUNT_FEN) {
    return { code: 40001, msg: '订单金额不得超过 ' + MAX_ORDER_AMOUNT_FEN + ' 分' };
  }
  if (b.qty !== undefined && !isPositiveQty(b.qty)) {
    return { code: 40001, msg: '购买数量 qty 须为正整数且不超过 100000' };
  }
  if (b.full_reduction_fen !== undefined && b.full_reduction_fen !== null) {
    const fr = b.full_reduction_fen;
    if (!isNonNegativeAmountFen(fr) || fr > Number(orderAmount)) {
      return { code: 40001, msg: '满减金额 full_reduction_fen 须为不小于 0 且不超过订单金额的整数' };
    }
  }
  return null;
}

export function registerResellRoutes(app: FastifyInstance, db: DatabaseClient): void {
  const ctxOf = (request: { captainContext?: { captainId: number; actorUserId: number; isPlatform: boolean } }) => request.captainContext!;

  // 第二层：赋能状态（小程序保留入口并据此提示）
  app.get<{ Querystring: Q }>('/api/resell/empowerment', { preHandler: captainGuard(db) }, async (request) => {
    const ctx = ctxOf(request);
    const profile = db.get<Row>('SELECT * FROM captain_profiles WHERE user_id = ?', [ctx.captainId]) || null;
    const flags = ['enable_pc_admin', 'enable_self_goods', 'enable_cost_price_visible', 'enable_presale', 'enable_shop_resell', 'is_supply_captain', 'is_resell_captain'];
    const status: Row = {};
    for (const f of flags) {
      const chk = checkEmpowerment(db, ctx.captainId, f as never);
      status[f] = { allowed: chk.ok, message: chk.ok ? '' : chk.message };
    }
    return withData({
      captain_id: ctx.captainId,
      profile,
      flags: status,
      entry_mode: getSetting(db, 'empower_disabled_entry_mode', 'keep_and_prompt'),
      disabled_message: getSetting(db, 'empower_disabled_message', '暂无权限，请联系平台开通'),
    });
  });

  // ======================= 供货团长设置 =======================
  app.get<{ Querystring: Q }>('/api/resell/supply/settings', { preHandler: captainGuard(db, { empower: 'is_supply_captain', perm: 'group_manage' }) }, async (request) => {
    const id = ctxOf(request).captainId;
    return withData(db.get<Row>('SELECT * FROM supply_captain_settings WHERE supply_captain_id = ?', [id]) || { supply_captain_id: id });
  });

  app.put<{ Body: Q }>('/api/resell/supply/settings', { preHandler: captainGuard(db, { empower: 'is_supply_captain', ownerOnly: true }) }, async (request, reply) => {
    const id = ctxOf(request).captainId;
    const b = request.body || {};
    const badRate = checkRateBpFields(b) || checkAllFenFields(b);
    if (badRate) return reply.code(400).send(fail(40001, badRate));
    db.run('INSERT OR IGNORE INTO supply_captain_settings (supply_captain_id) VALUES (?)', [id]);
    const cur = db.get<Row>('SELECT * FROM supply_captain_settings WHERE supply_captain_id = ?', [id])!;
    const pick = (k: string) => (b[k] !== undefined ? b[k] : cur[k]);
    if (str(pick('default_resell_mode')) === 'share' && str(pick('default_commission_type')) === 'free_pricing')
      return reply.code(400).send(fail(40002, '分享帮卖仅支持固定佣金，不可设置自由定价'));
    db.run(
      "UPDATE supply_captain_settings SET require_audit = ?, default_resell_mode = ?, default_commission_type = ?, default_payout_mode = ?, referral_enabled = ?, referral_rate_bp = ?, shop_resell_enabled = ?, updated_at = datetime('now') WHERE supply_captain_id = ?",
      [
        num(pick('require_audit')),
        str(pick('default_resell_mode')),
        str(pick('default_commission_type')),
        str(pick('default_payout_mode')),
        num(pick('referral_enabled')),
        num(pick('referral_rate_bp')),
        num(pick('shop_resell_enabled')),
        id,
      ],
    );
    return withData(db.get<Row>('SELECT * FROM supply_captain_settings WHERE supply_captain_id = ?', [id]));
  });

  // 分组
  app.get<{ Querystring: Q }>('/api/resell/supply/groups', { preHandler: captainGuard(db, { perm: 'resell_data' }) }, async (request) => {
    const id = ctxOf(request).captainId;
    const list = db.all<Row>(
      'SELECT g.*, (SELECT COUNT(*) FROM resell_relations r WHERE r.group_id = g.id) AS member_count FROM resell_groups g WHERE g.supply_captain_id = ? ORDER BY g.id',
      [id],
    );
    return withData({ list, total: list.length });
  });
  app.post<{ Body: Q }>('/api/resell/supply/groups', { preHandler: captainGuard(db, { perm: 'group_manage' }) }, async (request, reply) => {
    const id = ctxOf(request).captainId;
    const name = str((request.body || {}).name);
    if (!name) return reply.code(400).send(fail(40001, '分组名称不能为空'));
    const r = db.run('INSERT OR IGNORE INTO resell_groups (supply_captain_id, name) VALUES (?, ?)', [id, name]);
    if (!r.changes) return reply.code(409).send(fail(40901, '分组名称已存在'));
    return withData(db.get<Row>('SELECT * FROM resell_groups WHERE id = ?', [r.lastInsertRowid]));
  });
  app.put<{ Params: { id: string }; Body: Q }>('/api/resell/supply/groups/:id', { preHandler: captainGuard(db, { perm: 'group_manage' }) }, async (request, reply) => {
    const r = db.run('UPDATE resell_groups SET name = ? WHERE id = ? AND supply_captain_id = ?', [
      str((request.body || {}).name),
      num(request.params.id),
      ctxOf(request).captainId,
    ]);
    if (!r.changes) return reply.code(404).send(fail(40404, '分组不存在'));
    return withData(db.get<Row>('SELECT * FROM resell_groups WHERE id = ?', [num(request.params.id)]));
  });
  app.delete<{ Params: { id: string } }>('/api/resell/supply/groups/:id', { preHandler: captainGuard(db, { perm: 'group_manage' }) }, async (request, reply) => {
    const gid = num(request.params.id);
    const r = db.run('DELETE FROM resell_groups WHERE id = ? AND supply_captain_id = ?', [gid, ctxOf(request).captainId]);
    if (!r.changes) return reply.code(404).send(fail(40404, '分组不存在'));
    db.run('UPDATE resell_relations SET group_id = 0 WHERE group_id = ?', [gid]);
    return withData({ deleted: true });
  });

  // 帮卖关系
  const relationList = (supplyId: number, q: Q) => {
    const where = ['r.supply_captain_id = ?'];
    const p: unknown[] = [supplyId];
    if (str(q.audit_status)) {
      where.push('r.audit_status = ?');
      p.push(str(q.audit_status));
    }
    if (str(q.group_id)) {
      where.push('r.group_id = ?');
      p.push(num(q.group_id));
    }
    const nickname = str(q.nickname || q.keyword);
    if (nickname) {
      where.push('u.nickname LIKE ?');
      p.push('%' + nickname + '%');
    }
    const base =
      'SELECT r.*, u.nickname AS resell_captain_nickname, u.phone AS resell_captain_phone, g.name AS group_name, ' +
      'COALESCE((SELECT SUM(o.paid_amount_fen) FROM orders o WHERE o.supply_captain_id = r.supply_captain_id AND o.resell_captain_id = r.resell_captain_id),0) AS gross_resell_gmv_fen, ' +
      'COALESCE((SELECT SUM(o.refund_amount_fen) FROM orders o WHERE o.supply_captain_id = r.supply_captain_id AND o.resell_captain_id = r.resell_captain_id),0) AS resell_refund_fen, ' +
      'COALESCE((SELECT SUM(o.paid_amount_fen - o.refund_amount_fen) FROM orders o WHERE o.supply_captain_id = r.supply_captain_id AND o.resell_captain_id = r.resell_captain_id),0) AS net_resell_gmv_fen, ' +
      'COALESCE((SELECT SUM(o.paid_amount_fen) FROM orders o WHERE o.supply_captain_id = r.supply_captain_id AND o.resell_captain_id = r.resell_captain_id AND o.created_at >= datetime(\'now\', \'-30 days\')),0) AS recent_help_fen, ' +
      'COALESCE((SELECT SUM(o.refund_amount_fen) FROM orders o WHERE o.supply_captain_id = r.supply_captain_id AND o.resell_captain_id = r.resell_captain_id AND o.created_at >= datetime(\'now\', \'-30 days\')),0) AS recent_refund_fen, ' +
      '(SELECT COUNT(*) FROM captain_follows cf WHERE cf.captain_id = r.resell_captain_id) AS member_count, ' +
      '(SELECT COUNT(*) FROM activities a WHERE a.captain_id = r.resell_captain_id AND COALESCE(a.is_deleted, 0) = 0) AS group_times, ' +
      'COALESCE((SELECT MAX(a.created_at) FROM activities a WHERE a.captain_id = r.resell_captain_id AND COALESCE(a.is_deleted, 0) = 0), \'\') AS last_group_at, ' +
      '(SELECT COUNT(*) FROM resell_relations rr WHERE rr.supply_captain_id = r.supply_captain_id AND rr.referrer_captain_id = r.resell_captain_id) AS recommend_count ' +
      'FROM resell_relations r LEFT JOIN users u ON u.id = r.resell_captain_id LEFT JOIN resell_groups g ON g.id = r.group_id WHERE ' +
      where.join(' AND ');
    return pageOf(db, base, p, q, 'ORDER BY r.id');
  };

  app.get<{ Querystring: Q }>('/api/resell/supply/captains', { preHandler: captainGuard(db, { perm: 'resell_data' }) }, async (request) => {
    return withData(relationList(ctxOf(request).captainId, request.query || {}));
  });

  app.get<{ Querystring: Q }>('/api/resell/relations', { preHandler: captainGuard(db, { perm: 'resell_data' }) }, async (request) => {
    const id = ctxOf(request).captainId;
    const asSupply = relationList(id, request.query || {});
    const asResell = db.all<Row>(
      'SELECT r.*, u.nickname AS supply_captain_nickname FROM resell_relations r LEFT JOIN users u ON u.id = r.supply_captain_id WHERE r.resell_captain_id = ? ORDER BY r.id',
      [id],
    );
    return withData({ as_supply: asSupply, as_resell: asResell });
  });

  // 帮卖货源
  app.get<{ Querystring: Q }>('/api/resell/supply/sources', { preHandler: captainGuard(db, { perm: 'resell_data' }) }, async (request) => {
    const id = ctxOf(request).captainId;
    const list = db.all<Row>(
      "SELECT a.*, c.resell_mode AS config_resell_mode, c.commission_type, c.commission_rate_bp, c.min_price_fen FROM activities a LEFT JOIN activity_resell_configs c ON c.activity_id = a.id WHERE a.supply_captain_id = ? AND a.is_supply_source = 1 AND a.is_deleted = 0 ORDER BY a.id DESC",
      [id],
    );
    return withData({ list, total: list.length });
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/resell/supply/captains/:id/audit', { preHandler: captainGuard(db, { perm: 'group_manage' }) }, async (request, reply) => {
    const action = str((request.body || {}).action);
    const map: Record<string, string> = { approve: 'approved', reject: 'rejected', remove: 'blocked', block: 'blocked' };
    if (!map[action]) return reply.code(400).send(fail(40001, 'action 须为 approve / reject / remove'));
    const r = db.run("UPDATE resell_relations SET audit_status = ?, updated_at = datetime('now') WHERE id = ? AND supply_captain_id = ?", [
      map[action],
      num(request.params.id),
      ctxOf(request).captainId,
    ]);
    if (!r.changes) return reply.code(404).send(fail(40404, '帮卖关系不存在'));
    return withData(db.get<Row>('SELECT * FROM resell_relations WHERE id = ?', [num(request.params.id)]));
  });

  app.post<{ Body: Q }>('/api/resell/supply/exclusive-commission/batch', { preHandler: captainGuard(db, { perm: 'group_manage' }) }, async (request, reply) => {
    const b = request.body || {};
    const badEx = checkRateBpFields(b) || checkFenFields(b, ['exclusive_commission_fen']);
    if (badEx) return reply.code(400).send(fail(40001, badEx));
    const sc = ctxOf(request).captainId;
    const ids = Array.isArray(b.relation_ids) ? (b.relation_ids as unknown[]).map((x) => num(x)) : [];
    let changes = 0;
    if (ids.length) {
      changes = db.run(
        'UPDATE resell_relations SET exclusive_commission_rate_bp = ?, exclusive_commission_fen = ? WHERE supply_captain_id = ? AND id IN (' + ids.map(() => '?').join(',') + ')',
        [num(b.exclusive_commission_rate_bp), num(b.exclusive_commission_fen), sc, ...ids],
      ).changes;
    } else if (num(b.group_id)) {
      changes = db.run('UPDATE resell_relations SET exclusive_commission_rate_bp = ?, exclusive_commission_fen = ? WHERE supply_captain_id = ? AND group_id = ?', [
        num(b.exclusive_commission_rate_bp),
        num(b.exclusive_commission_fen),
        sc,
        num(b.group_id),
      ]).changes;
    } else {
      return reply.code(400).send(fail(40001, '需指定 relation_ids 或 group_id'));
    }
    return withData({ affected: changes });
  });

  // 活动帮卖配置
  app.get<{ Params: { id: string } }>('/api/resell/activities/:id/config', { preHandler: captainGuard(db, { perm: 'activity_manage' }) }, async (request) => {
    const id = num(request.params.id);
    return withData(db.get<Row>('SELECT * FROM activity_resell_configs WHERE activity_id = ?', [id]) || { activity_id: id });
  });

  app.put<{ Params: { id: string }; Body: Q }>('/api/resell/activities/:id/config', { preHandler: captainGuard(db, { perm: 'activity_manage', empower: 'is_supply_captain' }) }, async (request, reply) => {
    const id = num(request.params.id);
    const b = request.body || {};
    const badCfg = checkRateBpFields(b) || checkFenFields(b, ['commission_fixed_fen', 'supply_cost_fen', 'min_price_fen']);
    if (badCfg) return reply.code(400).send(fail(40001, badCfg));
    const act = db.get<Row>('SELECT * FROM activities WHERE id = ?', [id]);
    if (!act) return reply.code(404).send(fail(40404, '团购不存在'));
    db.run('INSERT OR IGNORE INTO activity_resell_configs (activity_id) VALUES (?)', [id]);
    const cur = db.get<Row>('SELECT * FROM activity_resell_configs WHERE activity_id = ?', [id])!;
    const pick = (k: string) => (b[k] !== undefined ? b[k] : cur[k]);
    const mode = str(pick('resell_mode'));
    const ctype = str(pick('commission_type'));
    if (!['copy', 'share'].includes(mode)) return reply.code(400).send(fail(40001, 'resell_mode 须为 copy 或 share'));
    if (mode === 'share' && ctype === 'free_pricing') return reply.code(400).send(fail(40002, '分享帮卖仅支持固定佣金，不可设置自由定价'));
    const tiers = b.full_reduction_tiers ?? null;
    if (Array.isArray(tiers) && tiers.length > 5) return reply.code(400).send(fail(40003, '团满减最多 5 档'));
    if (Array.isArray(tiers)) {
      for (const t of tiers as unknown[]) {
        if (!t || typeof t !== 'object') return reply.code(400).send(fail(40001, '团满减档位格式非法'));
        const tierErr = checkFenFields(t as Q, ['threshold_fen', 'reduce_fen']);
        if (tierErr) return reply.code(400).send(fail(40001, '团满减' + tierErr));
      }
    }
    db.run(
      "UPDATE activity_resell_configs SET resell_mode = ?, commission_type = ?, commission_rate_bp = ?, commission_fixed_fen = ?, supply_cost_fen = ?, min_price_fen = ?, payout_mode = ?, allow_all_captains = ?, allowed_group_ids_json = ?, allow_partial_goods = ?, show_leaderboard = ?, full_reduction_tiers_json = ?, updated_at = datetime('now') WHERE activity_id = ?",
      [
        mode,
        ctype,
        num(pick('commission_rate_bp')),
        num(pick('commission_fixed_fen')),
        num(pick('supply_cost_fen')),
        num(pick('min_price_fen')),
        str(pick('payout_mode')),
        num(pick('allow_all_captains')),
        Array.isArray(b.allowed_group_ids) ? JSON.stringify(b.allowed_group_ids) : String(cur.allowed_group_ids_json),
        mode === 'share' ? 0 : num(pick('allow_partial_goods')),
        mode === 'share' ? 0 : num(pick('show_leaderboard')),
        Array.isArray(tiers) ? JSON.stringify(tiers) : String(cur.full_reduction_tiers_json),
        id,
      ],
    );
    db.run("UPDATE activities SET is_supply_source = 1, supply_captain_id = CASE WHEN supply_captain_id = 0 THEN captain_id ELSE supply_captain_id END WHERE id = ?", [id]);
    return withData(db.get<Row>('SELECT * FROM activity_resell_configs WHERE activity_id = ?', [id]));
  });

  // ======================= 帮卖团长侧 =======================
  app.get<{ Querystring: Q }>('/api/resell/market/activities', { preHandler: captainGuard(db, { empower: 'is_resell_captain' }) }, async (request) => {
    const id = ctxOf(request).captainId;
    const list = db.all<Row>(
      "SELECT a.id, a.title, a.cover_url, a.captain_id, a.supply_captain_id, a.activity_type, a.status, a.start_time, a.end_time, u.nickname AS supply_captain_nickname, " +
        'c.resell_mode, c.commission_type, c.commission_rate_bp, c.commission_fixed_fen, c.min_price_fen, c.payout_mode, c.allow_partial_goods, c.show_leaderboard, ' +
        "(SELECT r.audit_status FROM resell_relations r WHERE r.supply_captain_id = a.supply_captain_id AND r.resell_captain_id = ?) AS my_relation_status, " +
        '(SELECT COUNT(*) FROM activities x WHERE x.parent_activity_id = a.id AND x.captain_id = ? AND x.is_deleted = 0) AS copied_count ' +
        'FROM activities a LEFT JOIN activity_resell_configs c ON c.activity_id = a.id LEFT JOIN users u ON u.id = a.supply_captain_id ' +
        "WHERE a.is_supply_source = 1 AND a.activity_type != 'evaluation' AND a.status = 1 AND a.is_deleted = 0 AND a.supply_captain_id != ? ORDER BY a.id DESC",
      [id, id, id],
    );
    return withData({ list, total: list.length });
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/resell/activities/:id/copy', { preHandler: captainGuard(db, { empower: 'is_resell_captain', perm: 'group_manage' }) }, async (request, reply) => {
    const parentId = num(request.params.id);
    const reseller = ctxOf(request).captainId;
    const b = request.body || {};
    const blockedCopy = captainBusinessBlock(db, reseller);
    if (blockedCopy) return reply.code(403).send(fail(blockedCopy.code, blockedCopy.msg));
    const parent = db.get<Row>('SELECT * FROM activities WHERE id = ?', [parentId]);
    if (!parent) return reply.code(404).send(fail(40404, '供货团购不存在'));
    if (parent.activity_type === 'evaluation') return reply.code(403).send(fail(40330, '测评团不出现在可帮卖列表'));
    if (Number(parent.parent_activity_id) > 0) return reply.code(400).send(fail(40004, '不允许二次帮卖'));
    const supplyId = num(parent.supply_captain_id) || num(parent.captain_id);
    const blockedSupplyCopy = captainBusinessBlock(db, supplyId);
    if (blockedSupplyCopy) return reply.code(403).send(fail(blockedSupplyCopy.code, blockedSupplyCopy.msg));
    const cfg = db.get<Row>('SELECT * FROM activity_resell_configs WHERE activity_id = ?', [parentId]);
    const mode = str(b.resell_mode) || str(cfg?.resell_mode) || 'copy';
    const rel = db.get<Row>('SELECT * FROM resell_relations WHERE supply_captain_id = ? AND resell_captain_id = ?', [supplyId, reseller]);
    const settings = db.get<Row>('SELECT * FROM supply_captain_settings WHERE supply_captain_id = ?', [supplyId]);
    if (!rel || rel.audit_status !== 'approved') {
      if (settings && Number(settings.require_audit) === 1) {
        if (!rel) db.run("INSERT INTO resell_relations (supply_captain_id, resell_captain_id, audit_status) VALUES (?, ?, 'pending')", [supplyId, reseller]);
        return reply.code(403).send(fail(40331, '帮卖申请待供货团长审核'));
      }
      if (rel && rel.audit_status !== 'approved') return reply.code(403).send(fail(40332, '帮卖关系未通过或已被清退'));
      if (!rel) db.run("INSERT INTO resell_relations (supply_captain_id, resell_captain_id, audit_status) VALUES (?, ?, 'approved')", [supplyId, reseller]);
    }
    if (cfg && Number(cfg.allow_all_captains) === 0) {
      const groups: number[] = JSON.parse(String(cfg.allowed_group_ids_json || '[]'));
      const relNow = db.get<Row>('SELECT group_id FROM resell_relations WHERE supply_captain_id = ? AND resell_captain_id = ?', [supplyId, reseller]);
      if (!groups.includes(num(relNow?.group_id))) return reply.code(403).send(fail(40333, '该团仅指定分组团长可帮卖'));
    }
    const parentGoods = db.all<Row>('SELECT ag.*, g.min_price_fen AS goods_min, g.cost_price_fen FROM activity_goods ag LEFT JOIN goods g ON g.id = ag.goods_id WHERE ag.activity_id = ?', [parentId]);
    const selected = Array.isArray(b.goods_ids) ? (b.goods_ids as unknown[]).map((x) => num(x)) : [];
    if (selected.length && mode === 'share') return reply.code(400).send(fail(40005, '分享帮卖不允许任选部分商品开团'));
    if (selected.length && cfg && Number(cfg.allow_partial_goods) === 0) return reply.code(400).send(fail(40006, '供货团长未开启任选商品开团'));
    const goods = selected.length ? parentGoods.filter((g) => selected.includes(num(g.goods_id))) : parentGoods;
    const prices = (b.prices && typeof b.prices === 'object' ? b.prices : {}) as Record<string, unknown>;
    for (const p of Object.values(prices)) {
      if (p === undefined || p === null) continue;
      if (!isNonNegativeAmountFen(p)) return reply.code(400).send(fail(40001, '帮卖售价须为不超过 ' + MAX_ORDER_AMOUNT_FEN + ' 的非负整数（单位：分）'));
    }
    const freePricing = str(cfg?.commission_type) === 'free_pricing' && mode === 'copy';
    for (const g of goods) {
      const p = prices[String(g.goods_id)];
      if (p !== undefined) {
        const minPrice = Math.max(num(cfg?.min_price_fen), num(g.goods_min));
        if (num(p) < minPrice) return reply.code(400).send(fail(40007, '帮卖售价不得低于最低控价 ' + minPrice + ' 分'));
      }
    }
    const title = str(b.title) || String(parent.title) + '（帮卖）';
    const res = db.run(
      'INSERT INTO activities (captain_id, title, description, cover_url, status, start_time, end_time, activity_type, delivery_days, parent_activity_id, supply_captain_id, resell_mode, sync_parent_updates) VALUES (?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        reseller,
        mode === 'copy' ? title : String(parent.title),
        mode === 'copy' && b.description !== undefined ? str(b.description) : String(parent.description || ''),
        String(parent.cover_url || ''),
        String(parent.start_time || ''),
        String(parent.end_time || ''),
        String(parent.activity_type || 'normal'),
        num(parent.delivery_days),
        parentId,
        supplyId,
        mode,
        b.sync_parent_updates !== undefined ? num(b.sync_parent_updates) : 1,
      ],
    );
    for (const g of goods) {
      const price = prices[String(g.goods_id)] !== undefined ? num(prices[String(g.goods_id)]) : num(g.price_fen);
      db.run('INSERT INTO activity_goods (activity_id, goods_id, price_fen, limit_per_user, stock) VALUES (?, ?, ?, ?, ?)', [
        res.lastInsertRowid,
        num(g.goods_id),
        price,
        num(g.limit_per_user),
        num(g.stock),
      ]);
      if (freePricing || prices[String(g.goods_id)] !== undefined) {
        db.run('INSERT OR REPLACE INTO resell_activity_goods (activity_id, goods_id, resell_price_fen, supply_cost_fen) VALUES (?, ?, ?, ?)', [
          res.lastInsertRowid,
          num(g.goods_id),
          price,
          num(cfg?.supply_cost_fen) || num(g.cost_price_fen),
        ]);
      }
    }
    return withData({
      activity: db.get<Row>('SELECT * FROM activities WHERE id = ?', [res.lastInsertRowid]),
      goods: db.all<Row>('SELECT * FROM activity_goods WHERE activity_id = ?', [res.lastInsertRowid]),
      resell_mode: mode,
    });
  });

  // ======================= 佣金试算 / 下单 =======================
  function buildInput(b: Q, activityId: number, resellerId: number): { input: CommissionInput; supplyId: number; cfg: Row | undefined; rel: Row | undefined; mode: string } {
    const act = activityId ? db.get<Row>('SELECT * FROM activities WHERE id = ?', [activityId]) : undefined;
    const parentId = act && num(act.parent_activity_id) ? num(act.parent_activity_id) : activityId;
    const cfg = parentId ? db.get<Row>('SELECT * FROM activity_resell_configs WHERE activity_id = ?', [parentId]) : undefined;
    const supplyId = num(b.supply_captain_id) || (act ? num(act.supply_captain_id) || num(act.captain_id) : 0);
    const rel = resellerId ? db.get<Row>('SELECT * FROM resell_relations WHERE supply_captain_id = ? AND resell_captain_id = ?', [supplyId, resellerId]) : undefined;
    const settings = db.get<Row>('SELECT * FROM supply_captain_settings WHERE supply_captain_id = ?', [supplyId]);
    const mode = str(b.resell_mode) || (act ? str(act.resell_mode) : '') || 'copy';
    const rag = act ? db.get<Row>('SELECT * FROM resell_activity_goods WHERE activity_id = ? AND goods_id = ?', [activityId, num(b.goods_id)]) : undefined;
    const input: CommissionInput = {
      order_amount_fen: num(b.order_amount_fen),
      cost_amount_fen: num(b.cost_amount_fen),
      qty: num(b.qty, 1),
      resell_mode: mode === 'share' ? 'share' : 'copy',
      commission_type: (str(b.commission_type) || str(cfg?.commission_type) || 'fixed') as 'fixed' | 'free_pricing',
      commission_rate_bp: b.commission_rate_bp !== undefined ? num(b.commission_rate_bp) : num(cfg?.commission_rate_bp),
      commission_fixed_fen: b.commission_fixed_fen !== undefined ? num(b.commission_fixed_fen) : num(cfg?.commission_fixed_fen),
      resell_price_fen: b.resell_price_fen !== undefined ? num(b.resell_price_fen) : num(rag?.resell_price_fen),
      supply_cost_fen: b.supply_cost_fen !== undefined ? num(b.supply_cost_fen) : num(rag?.supply_cost_fen) || num(cfg?.supply_cost_fen),
      min_price_fen: num(cfg?.min_price_fen),
      exclusive_commission_rate_bp: num(rel?.exclusive_commission_rate_bp),
      exclusive_commission_fen: num(rel?.exclusive_commission_fen),
      referral_rate_bp: settings && num(settings.referral_enabled) === 1 ? num(settings.referral_rate_bp) : 0,
      has_referrer: !!rel && num(rel.referrer_captain_id) > 0,
      coupon_amount_fen: num(b.coupon_amount_fen),
      full_reduction_fen: num(b.full_reduction_fen),
      member_discount_bp: b.member_discount_bp !== undefined ? num(b.member_discount_bp) : 10000,
      commission_base_mode: b.commission_base_mode === 'original' || b.commission_base_mode === 'paid' ? b.commission_base_mode : undefined,
    };
    if (!input.cost_amount_fen && input.supply_cost_fen) input.cost_amount_fen = input.supply_cost_fen * (input.qty || 1);
    return { input, supplyId, cfg, rel, mode };
  }

  app.post<{ Body: Q }>('/api/resell/commission/quote', { preHandler: captainGuard(db) }, async (request, reply) => {
    const b = request.body || {};
    const resellerId = num(b.resell_captain_id) || ctxOf(request).captainId;
    const bad = validateOrderMoney(b, b.order_amount_fen, { requireAmount: true });
    if (bad) return reply.code(400).send(fail(bad.code, bad.msg));
    const badExtra = validateOrderExtras(b);
    if (badExtra) return reply.code(400).send(fail(40001, badExtra));
    const { input } = buildInput(b, num(b.activity_id), resellerId);
    if (input.commission_type === 'free_pricing' && input.resell_mode !== 'share' && input.min_price_fen && input.resell_price_fen! < input.min_price_fen)
      return reply.code(400).send(fail(40007, '帮卖售价不得低于最低控价'));
    return withData({ ...computeCommission(input, baseModeSetting(db)), input });
  });

  app.post<{ Body: Q }>('/api/resell/orders', { preHandler: captainGuard(db, { perm: 'order_manage' }) }, async (request, reply) => {
    const b = request.body || {};
    const activityId = num(b.activity_id);
    const act = db.get<Row>('SELECT * FROM activities WHERE id = ?', [activityId]);
    if (!act) return reply.code(404).send(fail(40404, '团购不存在'));
    if (num(act.status) !== 1) return reply.code(409).send(fail(40910, '团购已截团或已下架'));
    const mode = str(act.resell_mode) || 'none';
    const resellerId = mode === 'copy' || mode === 'share' ? num(b.resell_captain_id) || num(act.captain_id) : 0;
    const buyerId = num(b.buyer_id) || ctxOf(request).actorUserId;
    const qty = b.qty === undefined ? 1 : num(b.qty, 1);
    const goodsId = num(b.goods_id);
    const ag = goodsId
      ? db.get<Row>('SELECT * FROM activity_goods WHERE activity_id = ? AND goods_id = ?', [activityId, goodsId])
      : db.get<Row>('SELECT * FROM activity_goods WHERE activity_id = ? ORDER BY id LIMIT 1', [activityId]);
    const unit = b.unit_price_fen !== undefined ? num(b.unit_price_fen) : num(ag?.price_fen);
    const orderAmount = b.order_amount_fen !== undefined ? b.order_amount_fen : unit * qty;
    const badMoney = validateOrderMoney(b, orderAmount, { requireAmount: false });
    if (badMoney) return reply.code(400).send(fail(badMoney.code, badMoney.msg));
    const badExtra = validateOrderExtras(b);
    if (badExtra) return reply.code(400).send(fail(40001, badExtra));
    const orderAmountFen = Number(orderAmount);
    const { input, supplyId, cfg, rel } = buildInput({ ...b, order_amount_fen: orderAmountFen, qty, goods_id: goodsId || num(ag?.goods_id) }, activityId, resellerId);
    if (input.commission_type === 'free_pricing' && mode === 'copy') {
      const minPrice = num(cfg?.min_price_fen);
      if (minPrice && unit < minPrice) return reply.code(400).send(fail(40007, '帮卖售价不得低于最低控价'));
    }
    const calc = computeCommission(input, baseModeSetting(db));
    const goods = db.get<Row>('SELECT * FROM goods WHERE id = ?', [num(ag?.goods_id)]);
    if (goods && num(goods.stock) < qty) return reply.code(409).send(fail(40911, '库存不足'));
    const referrer = rel && num(rel.referrer_captain_id) > 0 ? num(rel.referrer_captain_id) : 0;
    const blockedSupply = captainBusinessBlock(db, num(act.supply_captain_id) || num(act.captain_id));
    const blockedResell = resellerId ? captainBusinessBlock(db, resellerId) : null;
    const blockedOwner = captainBusinessBlock(db, num(act.captain_id));
    const blocked = blockedSupply || blockedResell || blockedOwner;
    if (blocked) return reply.code(403).send(fail(blocked.code, blocked.msg));
    const livePay = paymentMode(db) === 'live';
    const payout = str(cfg?.payout_mode) || 'realtime';
    const sn = 'RS' + Date.now() + Math.floor(Math.random() * 1000);
    // 支付通道手续费：按平台 channel_fee_rate_bp（默认 60bp = 0.6%）× 实付金额，精确到分；
    // 余额支付不经过微信通道，按平台 balance_pay_subsidy 规则不收通道手续费（fee = 0）
    const payChannel = str(b.pay_channel) || 'wechat';
    const channelFeeFen = payChannel === 'balance' ? 0 : channelFee(db, calc.paid_amount_fen);
    const orderId = db.transaction(() => {
      const r = db.run(
        "INSERT INTO orders (order_sn, activity_id, captain_id, buyer_id, buyer_nickname, total_amount_fen, paid_amount_fen, status, paid_at, supply_captain_id, resell_captain_id, referrer_captain_id, resell_mode, coupon_amount_fen, full_reduction_fen, member_discount_bp, cost_amount_fen, pay_channel, channel_fee_fen) " +
          "VALUES (?, ?, ?, ?, (SELECT nickname FROM users WHERE id = ?), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [
          sn,
          activityId,
          num(act.captain_id),
          buyerId,
          buyerId,
          orderAmountFen,
          calc.paid_amount_fen,
          livePay ? 10 : 20,
          livePay ? '' : nowStr(),
          supplyId,
          resellerId,
          referrer,
          resellerId ? mode : 'none',
          num(b.coupon_amount_fen),
          num(b.full_reduction_fen),
          input.member_discount_bp ?? 10000,
          num(input.cost_amount_fen),
          payChannel,
          channelFeeFen,
        ],
      );
      const oid = r.lastInsertRowid;
      if (ag) {
        db.run('INSERT INTO order_items (order_id, goods_id, goods_title, price_fen, quantity, subtotal_fen) VALUES (?, ?, ?, ?, ?, ?)', [
          oid,
          num(ag.goods_id),
          String(goods?.title || ''),
          unit,
          qty,
          orderAmountFen,
        ]);
        db.run('UPDATE goods SET stock = stock - ?, sales_count = sales_count + ? WHERE id = ?', [qty, qty, num(ag.goods_id)]);
      }
      if (resellerId) {
        const kind = input.commission_type === 'free_pricing' && mode === 'copy' ? 'free_pricing_diff' : 'base_fixed';
        const frozen = freezeEnabled(db);
        const status = payout === 'manual' ? 'pending_manual' : frozen ? 'frozen' : 'settled';
        const baseNet = Math.max(0, calc.base_commission_fen - calc.resell_full_reduction_share_fen);
        db.run(
          'INSERT INTO resell_commission_records (order_id, activity_id, supply_captain_id, beneficiary_user_id, commission_kind, gross_amount_fen, full_reduction_share_fen, amount_fen, payout_mode, status, settled_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [oid, activityId, supplyId, resellerId, kind, calc.base_commission_fen, calc.resell_full_reduction_share_fen, baseNet, payout, status, status === 'settled' ? nowStr() : ''],
        );
        if (calc.exclusive_commission_fen > 0) {
          db.run(
            'INSERT INTO resell_commission_records (order_id, activity_id, supply_captain_id, beneficiary_user_id, commission_kind, gross_amount_fen, amount_fen, payout_mode, status, settled_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [oid, activityId, supplyId, resellerId, 'exclusive_bonus', calc.exclusive_commission_fen, calc.exclusive_commission_fen, payout, status, status === 'settled' ? nowStr() : ''],
          );
        }
        if (!livePay && status !== 'pending_manual') {
          const recs = db.all<Row>('SELECT id, commission_kind, amount_fen FROM resell_commission_records WHERE order_id = ? AND beneficiary_user_id = ?', [oid, resellerId]);
          for (const rc of recs) {
            creditIncome(db, {
              userId: resellerId,
              orderId: oid,
              orderSn: sn,
              incomeKind: String(rc.commission_kind) === 'exclusive_bonus' ? 'exclusive_bonus' : 'resell_commission',
              commissionRecordId: num(rc.id),
              amountFen: num(rc.amount_fen),
              bizType: 'commission_income',
              remark: '帮卖佣金实时发放',
            });
          }
        } else if (!livePay && status === 'pending_manual') {
          const recs = db.all<Row>('SELECT id, commission_kind, amount_fen FROM resell_commission_records WHERE order_id = ? AND beneficiary_user_id = ?', [oid, resellerId]);
          for (const rc of recs) {
            creditIncome(db, {
              userId: resellerId,
              orderId: oid,
              orderSn: sn,
              incomeKind: String(rc.commission_kind) === 'exclusive_bonus' ? 'exclusive_bonus' : 'resell_commission',
              commissionRecordId: num(rc.id),
              amountFen: num(rc.amount_fen),
              bizType: 'commission_income',
              remark: '帮卖佣金手动发放',
              manualPending: true,
            });
          }
        }
        if (referrer && calc.referral_commission_fen > 0) {
          db.run(
            "INSERT INTO resell_commission_records (order_id, activity_id, supply_captain_id, beneficiary_user_id, commission_kind, gross_amount_fen, amount_fen, payout_mode, status, settled_at) VALUES (?, ?, ?, ?, 'referral_bonus', ?, ?, 'realtime', 'settled', ?)",
            [oid, activityId, supplyId, referrer, calc.referral_commission_fen, calc.referral_commission_fen, nowStr()],
          );
          if (!livePay) {
            const rr = db.get<Row>("SELECT id FROM resell_commission_records WHERE order_id = ? AND commission_kind = 'referral_bonus'", [oid]);
            if (frozen) db.run("UPDATE resell_commission_records SET status = 'frozen', settled_at = '' WHERE id = ?", [num(rr?.id)]);
            creditIncome(db, { userId: referrer, orderId: oid, orderSn: sn, incomeKind: 'referral_bonus', commissionRecordId: num(rr?.id), amountFen: calc.referral_commission_fen, bizType: 'referral_bonus', remark: '推荐团长奖励' });
          }
        }
        if (!livePay) creditIncome(db, { userId: supplyId, orderId: oid, orderSn: sn, incomeKind: 'supply_income', amountFen: calc.supply_income_fen, bizType: 'resell_income', remark: '帮卖订单供货收入' });
      } else {
        if (!livePay) creditIncome(db, { userId: num(act.captain_id), orderId: oid, orderSn: sn, incomeKind: 'self_order_income', amountFen: calc.paid_amount_fen, bizType: 'order_income', remark: '自卖订单收入' });
      }
      if (livePay) {
        db.run(
          "INSERT INTO payment_orders (out_trade_no, order_id, order_sn, amount_fen, status, mode, settlement_json) VALUES (?, ?, ?, ?, 'created', 'live', ?)",
          ['PT' + sn, oid, sn, calc.paid_amount_fen, JSON.stringify({ kind: 'resell', supply_income_fen: calc.supply_income_fen, supply_id: supplyId, self_income_fen: calc.paid_amount_fen, captain_id: num(act.captain_id), reseller: !!resellerId })],
        );
      }
      return oid;
    });
    const createdOrder = db.get<Row>('SELECT * FROM orders WHERE id = ?', [orderId]);
    return withData({
      order: createdOrder,
      channel_fee_fen: num(createdOrder?.channel_fee_fen),
      commission: calc,
      commission_records: db.all<Row>('SELECT * FROM resell_commission_records WHERE order_id = ?', [orderId]),
    });
  });

  app.get<{ Querystring: Q }>('/api/resell/my/commissions', { preHandler: captainGuard(db, { perm: 'resell_data' }) }, async (request) => {
    const id = ctxOf(request).captainId;
    unfreezeDue(db, { userId: id });
    const q = request.query || {};
    const base =
      'SELECT c.*, o.order_sn FROM resell_commission_records c LEFT JOIN orders o ON o.id = c.order_id WHERE c.beneficiary_user_id = ?';
    const res = pageOf(db, base, [id], q, 'ORDER BY c.id DESC');
    const sum = db.get<Row>(
      "SELECT COALESCE(SUM(CASE WHEN status = 'settled' THEN amount_fen - reversed_amount_fen ELSE 0 END),0) AS settled, COALESCE(SUM(CASE WHEN status IN ('frozen','pending_manual') THEN amount_fen ELSE 0 END),0) AS pending, COALESCE(SUM(CASE WHEN status = 'frozen' THEN amount_fen - reversed_amount_fen ELSE 0 END),0) AS frozen, COALESCE(SUM(CASE WHEN status = 'settleable' THEN amount_fen - reversed_amount_fen ELSE 0 END),0) AS settleable, COALESCE(SUM(reversed_amount_fen),0) AS reversed FROM resell_commission_records WHERE beneficiary_user_id = ?",
      [id],
    );
    return withData({ ...res, summary: sum, wallet_balance_fen: walletBalance(db, id) });
  });

  app.post<{ Body: Q }>('/api/resell/commissions/payout-manual', { preHandler: captainGuard(db, { perm: 'order_manage', empower: 'is_supply_captain' }) }, async (request, reply) => {
    const b = request.body || {};
    const ids = Array.isArray(b.record_ids) ? (b.record_ids as unknown[]).map((x) => num(x)) : [];
    if (!ids.length) return reply.code(400).send(fail(40001, 'record_ids 不能为空'));
    const sc = ctxOf(request).captainId;
    const paid: number[] = [];
    db.transaction(() => {
      for (const id of ids) {
        const rec = db.get<Row>("SELECT * FROM resell_commission_records WHERE id = ? AND supply_captain_id = ? AND status = 'pending_manual'", [id, sc]);
        if (!rec) continue;
        if (releaseManualCommission(db, id)) {
          db.run("UPDATE resell_commission_records SET status = CASE WHEN status = 'pending_manual' THEN 'frozen' ELSE status END WHERE id = ?", [id]);
        } else {
          db.run("UPDATE resell_commission_records SET status = 'settled', settled_at = ? WHERE id = ?", [nowStr(), id]);
          appendLedger(db, num(rec.beneficiary_user_id), 'commission_income', String(rec.order_id), num(rec.amount_fen), '帮卖佣金手动发放');
        }
        paid.push(id);
      }
    });
    return withData({ paid_record_ids: paid, count: paid.length });
  });
}
