import { effectiveStatus } from '../services/captain-status.js';
import type { FastifyInstance } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { auditPlatform, requirePlatformPermission, CAPTAIN_ADMIN_PERMS, HARD_ISOLATIONS } from '../middleware/platform-rbac.js';
import { fail } from '../utils/response.js';
import { activeLeaderboardConflict, computeLeaderboardRanking, resolveLeaderboardWindow, saveTiers, validateTiers } from '../services/leaderboard.js';
import { pageOf, withData } from './platform.js';
import { checkAllFenFields, checkFenFields, checkRateBpFields } from '../utils/money-limits.js';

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
const PAID = 'o.status IN (20, 30, 40, 60)';

const EMPOWER_FIELDS = [
  'enable_pc_admin',
  'enable_self_goods',
  'enable_cost_price_visible',
  'enable_presale',
  'enable_shop_resell',
  'is_supply_captain',
  'is_resell_captain',
];

function captainListSql(view: string) {
  const resellAgg =
    view === 'resell'
      ? 'o.resell_captain_id = p.user_id'
      : 'o.supply_captain_id = p.user_id AND o.resell_captain_id > 0';
  return (
    'SELECT p.*, u.nickname, u.avatar_url, u.phone, u.shop_name, u.created_at AS registered_at, ' +
    '(SELECT COUNT(*) FROM resell_relations r WHERE r.supply_captain_id = p.user_id AND r.audit_status = \'approved\') AS resell_captain_count, ' +
    '(SELECT COUNT(*) FROM captain_admins ca WHERE ca.captain_id = p.user_id AND ca.status = \'active\') AS admin_count, ' +
    '(SELECT COALESCE(SUM(o.paid_amount_fen),0) FROM orders o WHERE ' + resellAgg + ' AND ' + PAID + ') AS gross_resell_gmv_fen, ' +
    '(SELECT COALESCE(SUM(o.refund_amount_fen),0) FROM orders o WHERE ' + resellAgg + ' AND ' + PAID + ') AS resell_refund_fen, ' +
    '(SELECT COALESCE(SUM(o.paid_amount_fen - o.refund_amount_fen),0) FROM orders o WHERE ' + resellAgg + ' AND ' + PAID + ') AS net_resell_gmv_fen, ' +
    '(SELECT COALESCE(SUM(amount_fen),0) FROM wallet_ledgers w WHERE w.user_id = p.user_id) AS wallet_balance_fen ' +
    'FROM captain_profiles p JOIN users u ON u.id = p.user_id'
  );
}

export function registerPlatformCaptainRoutes(app: FastifyInstance, db: DatabaseClient): void {
  const guard = (perm: string) => ({ preHandler: requirePlatformPermission(db, perm) });

  const listCaptains = async (request: { query: Q }, forcedView?: string) => {
    const q = request.query || {};
    const view = forcedView || str(q.view) || 'all';
    const where = ['1=1'];
    const p: unknown[] = [];
    if (view === 'supply') where.push('p.is_supply_captain = 1');
    if (view === 'resell') where.push('p.is_resell_captain = 1');
    const kw = str(q.keyword);
    if (kw) {
      where.push('(u.nickname LIKE ? OR u.phone LIKE ? OR CAST(u.id AS TEXT) = ?)');
      p.push(like(kw), like(kw), kw);
    }
    if (str(q.audit_status)) {
      where.push('p.audit_status = ?');
      p.push(str(q.audit_status));
    }
    if (str(q.business_status)) {
      where.push('p.business_status = ?');
      p.push(str(q.business_status));
    }
    if (str(q.reputation_level)) {
      where.push('p.reputation_level = ?');
      p.push(str(q.reputation_level));
    }
    if (str(q.enabled) !== '') {
      where.push(view === 'resell' ? 'p.is_resell_captain = ?' : 'p.is_supply_captain = ?');
      p.push(num(q.enabled));
    }
    if (str(q.group_id)) {
      where.push('p.group_id = ?');
      p.push(num(q.group_id));
    }
    if (str(q.start_time)) {
      where.push('p.opened_at >= ?');
      p.push(str(q.start_time));
    }
    if (str(q.end_time)) {
      where.push('p.opened_at <= ?');
      p.push(str(q.end_time));
    }
    if (view === 'resell' && str(q.supply_captain_id)) {
      where.push('EXISTS (SELECT 1 FROM resell_relations r WHERE r.resell_captain_id = p.user_id AND r.supply_captain_id = ?)');
      p.push(num(q.supply_captain_id));
    }
    const base = captainListSql(view) + ' WHERE ' + where.join(' AND ');
    const res = pageOf(db, base, p, q, 'ORDER BY p.user_id ASC');
    res.list = res.list.map((c) => ({
      ...c,
      empower_tags: EMPOWER_FIELDS.filter((f) => num(c[f]) === 1),
      effective_status: effectiveStatus(c),
    }));
    return withData({ ...res, view });
  };

  app.get<{ Querystring: Q }>('/api/platform/captains', guard('captains:read'), async (request) => listCaptains(request));
  app.get<{ Querystring: Q }>('/api/platform/captains/supply', guard('captains:read'), async (request) => listCaptains(request, 'supply'));
  app.get<{ Querystring: Q }>('/api/platform/captains/resell', guard('captains:read'), async (request) => listCaptains(request, 'resell'));

  app.get<{ Params: { id: string } }>('/api/platform/captains/:id', guard('captains:read'), async (request, reply) => {
    const id = num(request.params.id);
    const c = db.get<Row>(captainListSql('supply') + ' WHERE p.user_id = ?', [id]);
    if (!c) return reply.code(404).send(fail(40404, '团长档案不存在'));
    return withData({
      ...c,
      empower_tags: EMPOWER_FIELDS.filter((f) => num(c[f]) === 1),
      effective_status: effectiveStatus(c),
      supply_settings: db.get<Row>('SELECT * FROM supply_captain_settings WHERE supply_captain_id = ?', [id]) || null,
      resell_captains: db.all<Row>(
        'SELECT r.*, u.nickname, u.phone, g.name AS group_name FROM resell_relations r LEFT JOIN users u ON u.id = r.resell_captain_id LEFT JOIN resell_groups g ON g.id = r.group_id WHERE r.supply_captain_id = ? ORDER BY r.id',
        [id],
      ),
      supply_captains: db.all<Row>(
        'SELECT r.*, u.nickname FROM resell_relations r LEFT JOIN users u ON u.id = r.supply_captain_id WHERE r.resell_captain_id = ? ORDER BY r.id',
        [id],
      ),
      admins: db.all<Row>(
        'SELECT ca.*, u.nickname, u.phone FROM captain_admins ca LEFT JOIN users u ON u.id = ca.admin_user_id WHERE ca.captain_id = ?',
        [id],
      ),
      deposit: db.get<Row>('SELECT * FROM captain_deposit_accounts WHERE captain_id = ?', [id]) || null,
      reputation_snapshots: db.all<Row>('SELECT * FROM captain_reputation_snapshots WHERE supply_captain_id = ? ORDER BY snapshot_date DESC', [id]),
    });
  });

  app.patch<{ Params: { id: string }; Body: Q }>('/api/platform/captains/:id/empower', guard('captains:write'), async (request, reply) => {
    const id = num(request.params.id);
    if (!db.get('SELECT id FROM users WHERE id = ?', [id])) return reply.code(404).send(fail(40404, '用户不存在'));
    db.run('INSERT OR IGNORE INTO captain_profiles (user_id) VALUES (?)', [id]);
    const b = request.body || {};
    const sets: string[] = [];
    const p: unknown[] = [];
    for (const f of EMPOWER_FIELDS) {
      if (b[f] !== undefined) {
        sets.push(f + ' = ?');
        p.push(num(b[f]) ? 1 : 0);
      }
    }
    if (b.business_status !== undefined) {
      if (!['pending_audit', 'active', 'closed_temp', 'paused', 'risk_frozen'].includes(str(b.business_status))) return reply.code(400).send(fail(40001, 'business_status 不合法'));
      sets.push('business_status = ?');
      p.push(str(b.business_status));
    }
    for (const f of ['tier_level', 'group_id']) {
      if (b[f] !== undefined) {
        sets.push(f + ' = ?');
        p.push(num(b[f]));
      }
    }
    for (const f of ['reputation_level', 'wechat_id']) {
      if (b[f] !== undefined) {
        sets.push(f + ' = ?');
        p.push(str(b[f]));
      }
    }
    if (sets.length) db.run("UPDATE captain_profiles SET " + sets.join(', ') + ", updated_at = datetime('now') WHERE user_id = ?", [...p, id] as never);
    // 关闭店铺帮卖分销：下游帮卖店铺对应商品自动下架（记录审计）
    auditPlatform(db, request, 'captain_empower', 'captain', id, b);
    {
      const prof = db.get<Row>('SELECT * FROM captain_profiles WHERE user_id = ?', [id]);
      return withData(prof ? { ...prof, effective_status: effectiveStatus(prof) } : prof);
    }
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/captains/:id/audit', guard('captains:write'), async (request, reply) => {
    const id = num(request.params.id);
    const action = str((request.body || {}).action);
    const map: Record<string, string> = { approve: 'approved', reject: 'disabled', disable: 'disabled', enable: 'approved' };
    if (!map[action]) return reply.code(400).send(fail(40001, 'action 须为 approve / reject / disable / enable'));
    if (!db.get('SELECT user_id FROM captain_profiles WHERE user_id = ?', [id])) return reply.code(404).send(fail(40404, '团长档案不存在'));
    db.run("UPDATE captain_profiles SET audit_status = ?, updated_at = datetime('now') WHERE user_id = ?", [map[action], id]);
    auditPlatform(db, request, 'captain_audit_' + action, 'captain', id, request.body);
    {
      const prof = db.get<Row>('SELECT * FROM captain_profiles WHERE user_id = ?', [id]);
      return withData(prof ? { ...prof, effective_status: effectiveStatus(prof) } : prof);
    }
  });

  app.get<{ Params: { id: string } }>('/api/platform/captains/:id/settings', guard('captains:read'), async (request) => {
    const id = num(request.params.id);
    return withData(db.get<Row>('SELECT * FROM supply_captain_settings WHERE supply_captain_id = ?', [id]) || { supply_captain_id: id });
  });

  app.put<{ Params: { id: string }; Body: Q }>('/api/platform/captains/:id/settings', guard('captains:write'), async (request, reply) => {
    const id = num(request.params.id);
    const b = request.body || {};
    const badRate = checkRateBpFields(b) || checkAllFenFields(b);
    if (badRate) return reply.code(400).send(fail(40001, badRate));
    db.run('INSERT OR IGNORE INTO supply_captain_settings (supply_captain_id) VALUES (?)', [id]);
    const cur = db.get<Row>('SELECT * FROM supply_captain_settings WHERE supply_captain_id = ?', [id])!;
    const pick = (k: string) => (b[k] !== undefined ? b[k] : cur[k]);
    if (str(pick('default_resell_mode')) === 'share' && str(pick('default_commission_type')) === 'free_pricing')
      return reply.code(400).send(fail(40002, '分享帮卖仅支持固定佣金，不可设置自由定价'));
    db.run(
      "UPDATE supply_captain_settings SET require_audit = ?, auto_audit_rule_json = ?, default_resell_mode = ?, default_commission_type = ?, default_payout_mode = ?, referral_enabled = ?, referral_rate_bp = ?, shop_resell_enabled = ?, updated_at = datetime('now') WHERE supply_captain_id = ?",
      [
        num(pick('require_audit')),
        typeof pick('auto_audit_rule_json') === 'string' ? str(pick('auto_audit_rule_json')) : JSON.stringify(pick('auto_audit_rule_json') ?? pick('auto_audit_rule') ?? {}),
        str(pick('default_resell_mode')),
        str(pick('default_commission_type')),
        str(pick('default_payout_mode')),
        num(pick('referral_enabled')),
        num(pick('referral_rate_bp')),
        num(pick('shop_resell_enabled')),
        id,
      ],
    );
    auditPlatform(db, request, 'supply_settings_update', 'captain', id, b);
    return withData(db.get<Row>('SELECT * FROM supply_captain_settings WHERE supply_captain_id = ?', [id]));
  });

  // ======================= 帮卖关系 / 分组 =======================
  app.get<{ Querystring: Q }>('/api/platform/resell/relations', guard('resell:read'), async (request) => {
    const q = request.query || {};
    const where = ['1=1'];
    const p: unknown[] = [];
    if (str(q.supply_captain_id)) {
      where.push('r.supply_captain_id = ?');
      p.push(num(q.supply_captain_id));
    }
    if (str(q.resell_captain_id)) {
      where.push('r.resell_captain_id = ?');
      p.push(num(q.resell_captain_id));
    }
    if (str(q.group_id)) {
      where.push('r.group_id = ?');
      p.push(num(q.group_id));
    }
    if (str(q.audit_status)) {
      where.push('r.audit_status = ?');
      p.push(str(q.audit_status));
    }
    const rawSegment = str(q.ops_segment || q.segment);
    if (rawSegment) {
      const segmentAlias: Record<string, string> = {
        core: 'core_top30',
        middle: 'middle_30_70',
        tail: 'tail_70_100',
        rising: 'rising_star',
      };
      where.push('r.ops_segment = ?');
      p.push(segmentAlias[rawSegment] || rawSegment);
    }
    if (str(q.keyword)) {
      where.push('(ru.nickname LIKE ? OR ru.phone LIKE ?)');
      p.push(like(str(q.keyword)), like(str(q.keyword)));
    }
    const base =
      'SELECT r.*, su.nickname AS supply_captain_nickname, ru.nickname AS resell_captain_nickname, ru.phone AS resell_captain_phone, ru.avatar_url AS resell_captain_avatar, g.name AS group_name, ref.nickname AS referrer_nickname, ' +
      'rp.business_status AS business_status, rp.audit_status AS captain_audit_status, ' +
      '(SELECT COALESCE(SUM(o.paid_amount_fen),0) FROM orders o WHERE o.supply_captain_id = r.supply_captain_id AND o.resell_captain_id = r.resell_captain_id AND ' + PAID + ') AS gross_resell_gmv_fen, ' +
      '(SELECT COALESCE(SUM(o.refund_amount_fen),0) FROM orders o WHERE o.supply_captain_id = r.supply_captain_id AND o.resell_captain_id = r.resell_captain_id AND ' + PAID + ') AS resell_refund_fen, ' +
      '(SELECT COALESCE(SUM(o.paid_amount_fen - o.refund_amount_fen),0) FROM orders o WHERE o.supply_captain_id = r.supply_captain_id AND o.resell_captain_id = r.resell_captain_id AND ' + PAID + ') AS net_resell_gmv_fen, ' +
      '(SELECT COUNT(*) FROM orders o WHERE o.supply_captain_id = r.supply_captain_id AND o.resell_captain_id = r.resell_captain_id AND ' + PAID + ') AS resell_order_count, ' +
      '(SELECT COALESCE(SUM(amount_fen),0) FROM wallet_ledgers w WHERE w.user_id = r.resell_captain_id) AS wallet_balance_fen ' +
      'FROM resell_relations r LEFT JOIN users su ON su.id = r.supply_captain_id LEFT JOIN users ru ON ru.id = r.resell_captain_id ' +
      'LEFT JOIN captain_profiles rp ON rp.user_id = r.resell_captain_id ' +
      'LEFT JOIN resell_groups g ON g.id = r.group_id LEFT JOIN users ref ON ref.id = r.referrer_captain_id WHERE ' +
      where.join(' AND ');
    const res = pageOf(db, base, p, q, 'ORDER BY r.id ASC');
    res.list = res.list.map((row) => ({
      ...row,
      business_status: str(row.business_status) || 'active',
      effective_status: effectiveStatus({
        audit_status: row.captain_audit_status,
        business_status: row.business_status,
      }),
    }));
    return withData(res);
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/resell/relations/:id/audit', guard('resell:write'), async (request, reply) => {
    const id = num(request.params.id);
    const action = str((request.body || {}).action);
    const map: Record<string, string> = { approve: 'approved', reject: 'rejected', block: 'blocked', remove: 'blocked' };
    if (!map[action]) return reply.code(400).send(fail(40001, 'action 须为 approve / reject / block / remove'));
    const r = db.run("UPDATE resell_relations SET audit_status = ?, updated_at = datetime('now') WHERE id = ?", [map[action], id]);
    if (!r.changes) return reply.code(404).send(fail(40404, '帮卖关系不存在'));
    auditPlatform(db, request, 'relation_' + action, 'resell_relation', id);
    return withData(db.get<Row>('SELECT * FROM resell_relations WHERE id = ?', [id]));
  });

  app.post<{ Body: Q }>('/api/platform/resell/exclusive-commission/batch', guard('resell:write'), async (request, reply) => {
    const b = request.body || {};
    const badEx = checkRateBpFields(b) || checkFenFields(b, ['exclusive_commission_fen']);
    if (badEx) return reply.code(400).send(fail(40001, badEx));
    const ids = Array.isArray(b.relation_ids) ? (b.relation_ids as unknown[]).map((x) => num(x)) : [];
    const groupId = num(b.group_id);
    if (!ids.length && !groupId) return reply.code(400).send(fail(40001, '需指定 relation_ids 或 group_id'));
    let changes = 0;
    if (ids.length) {
      changes = db.run(
        "UPDATE resell_relations SET exclusive_commission_rate_bp = ?, exclusive_commission_fen = ?, updated_at = datetime('now') WHERE id IN (" + ids.map(() => '?').join(',') + ')',
        [num(b.exclusive_commission_rate_bp), num(b.exclusive_commission_fen), ...ids],
      ).changes;
    } else {
      changes = db.run(
        "UPDATE resell_relations SET exclusive_commission_rate_bp = ?, exclusive_commission_fen = ?, updated_at = datetime('now') WHERE group_id = ?",
        [num(b.exclusive_commission_rate_bp), num(b.exclusive_commission_fen), groupId],
      ).changes;
    }
    auditPlatform(db, request, 'exclusive_commission_batch', 'resell_relation', ids.join(',') || groupId, b);
    return withData({ affected: changes });
  });

  app.get<{ Querystring: Q }>('/api/platform/resell/groups', guard('resell:read'), async (request) => {
    const q = request.query || {};
    const p: unknown[] = [];
    let where = '1=1';
    if (str(q.supply_captain_id)) {
      where = 'g.supply_captain_id = ?';
      p.push(num(q.supply_captain_id));
    }
    const list = db.all<Row>(
      'SELECT g.*, u.nickname AS supply_captain_nickname, (SELECT COUNT(*) FROM resell_relations r WHERE r.group_id = g.id) AS member_count FROM resell_groups g LEFT JOIN users u ON u.id = g.supply_captain_id WHERE ' +
        where +
        ' ORDER BY g.id',
      p as never,
    );
    return withData({ list, total: list.length });
  });

  app.post<{ Body: Q }>('/api/platform/resell/groups', guard('resell:write'), async (request, reply) => {
    const b = request.body || {};
    if (!num(b.supply_captain_id) || !str(b.name)) return reply.code(400).send(fail(40001, 'supply_captain_id 与 name 必填'));
    const r = db.run('INSERT OR IGNORE INTO resell_groups (supply_captain_id, name) VALUES (?, ?)', [num(b.supply_captain_id), str(b.name)]);
    if (!r.changes) return reply.code(409).send(fail(40901, '分组名称已存在'));
    return withData(db.get<Row>('SELECT * FROM resell_groups WHERE id = ?', [r.lastInsertRowid]));
  });

  app.put<{ Params: { id: string }; Body: Q }>('/api/platform/resell/groups/:id', guard('resell:write'), async (request, reply) => {
    const r = db.run('UPDATE resell_groups SET name = ? WHERE id = ?', [str((request.body || {}).name), num(request.params.id)]);
    if (!r.changes) return reply.code(404).send(fail(40404, '分组不存在'));
    return withData(db.get<Row>('SELECT * FROM resell_groups WHERE id = ?', [num(request.params.id)]));
  });

  app.delete<{ Params: { id: string } }>('/api/platform/resell/groups/:id', guard('resell:write'), async (request) => {
    const id = num(request.params.id);
    db.run('UPDATE resell_relations SET group_id = 0 WHERE group_id = ?', [id]);
    db.run('DELETE FROM resell_groups WHERE id = ?', [id]);
    return withData({ deleted: true });
  });

  app.patch<{ Params: { id: string }; Body: Q }>('/api/platform/resell/relations/:id/group', guard('resell:write'), async (request, reply) => {
    const r = db.run("UPDATE resell_relations SET group_id = ?, updated_at = datetime('now') WHERE id = ?", [
      num((request.body || {}).group_id),
      num(request.params.id),
    ]);
    if (!r.changes) return reply.code(404).send(fail(40404, '帮卖关系不存在'));
    return withData(db.get<Row>('SELECT * FROM resell_relations WHERE id = ?', [num(request.params.id)]));
  });

  // ======================= 团长管理员审计 =======================
  app.get<{ Querystring: Q }>('/api/platform/captain-admins', guard('captains:read'), async (request) => {
    const q = request.query || {};
    const where = ['1=1'];
    const p: unknown[] = [];
    if (str(q.captain_id)) {
      where.push('ca.captain_id = ?');
      p.push(num(q.captain_id));
    }
    if (str(q.status)) {
      where.push('ca.status = ?');
      p.push(str(q.status));
    }
    if (str(q.keyword)) {
      where.push('(u.nickname LIKE ? OR u.phone LIKE ?)');
      p.push(like(str(q.keyword)), like(str(q.keyword)));
    }
    const base =
      'SELECT ca.*, c.nickname AS captain_nickname, cp.is_supply_captain, u.nickname AS admin_nickname, u.avatar_url AS admin_avatar, u.phone AS admin_phone ' +
      'FROM captain_admins ca LEFT JOIN users c ON c.id = ca.captain_id LEFT JOIN captain_profiles cp ON cp.user_id = ca.captain_id LEFT JOIN users u ON u.id = ca.admin_user_id WHERE ' +
      where.join(' AND ');
    const res = pageOf(db, base, p, q, 'ORDER BY ca.id ASC');
    res.list = res.list.map((a) => ({ ...a, enabled_perms: CAPTAIN_ADMIN_PERMS.filter((k) => num(a['perm_' + k]) === 1) }));
    return withData({ ...res, hard_isolations: HARD_ISOLATIONS });
  });

  app.patch<{ Params: { id: string }; Body: Q }>('/api/platform/captain-admins/:id/permissions', guard('captains:write'), async (request, reply) => {
    const id = num(request.params.id);
    const ca = db.get<Row>('SELECT * FROM captain_admins WHERE id = ?', [id]);
    if (!ca) return reply.code(404).send(fail(40404, '团长管理员不存在'));
    const b = request.body || {};
    const sets: string[] = [];
    const p: unknown[] = [];
    for (const k of CAPTAIN_ADMIN_PERMS) {
      const v = b[k] ?? b['perm_' + k];
      if (v !== undefined) {
        sets.push('perm_' + k + ' = ?');
        p.push(num(v) ? 1 : 0);
      }
    }
    if (b.status !== undefined) {
      if (!['invited', 'active', 'revoked'].includes(str(b.status))) return reply.code(400).send(fail(40001, 'status 不合法'));
      sets.push('status = ?');
      p.push(str(b.status));
    }
    if (sets.length) db.run("UPDATE captain_admins SET " + sets.join(', ') + ", updated_at = datetime('now') WHERE id = ?", [...p, id] as never);
    db.run(
      "INSERT INTO captain_admin_audit_logs (captain_id, captain_admin_id, actor_user_id, action, detail_json) VALUES (?, ?, ?, 'platform_update_perms', ?)",
      [num(ca.captain_id), id, request.platformActor?.userId ?? 0, JSON.stringify(b)],
    );
    auditPlatform(db, request, 'captain_admin_permissions', 'captain_admin', id, b);
    return withData(db.get<Row>('SELECT * FROM captain_admins WHERE id = ?', [id]));
  });

  app.get<{ Querystring: Q }>('/api/platform/captain-admins/audit-logs', guard('captains:read'), async (request) => {
    const q = request.query || {};
    const p: unknown[] = [];
    let where = '1=1';
    if (str(q.captain_id)) {
      where = 'l.captain_id = ?';
      p.push(num(q.captain_id));
    }
    const base = 'SELECT l.*, u.nickname AS actor_nickname FROM captain_admin_audit_logs l LEFT JOIN users u ON u.id = l.actor_user_id WHERE ' + where;
    return withData(pageOf(db, base, p, q, 'ORDER BY l.id DESC'));
  });

  // ======================= 龙虎榜 =======================
  app.get<{ Querystring: Q }>('/api/platform/resell/leaderboards', guard('resell:read'), async (request) => {
    const q = request.query || {};
    const where = ['1=1'];
    const p: unknown[] = [];
    if (str(q.supply_captain_id)) {
      where.push('l.supply_captain_id = ?');
      p.push(num(q.supply_captain_id));
    }
    if (str(q.status)) {
      where.push('l.status = ?');
      p.push(str(q.status));
    }
    const base =
      'SELECT l.*, u.nickname AS supply_captain_nickname, (SELECT COUNT(*) FROM resell_leaderboard_tiers t WHERE t.leaderboard_id = l.id) AS tier_count FROM resell_leaderboards l LEFT JOIN users u ON u.id = l.supply_captain_id WHERE ' +
      where.join(' AND ');
    const res = pageOf(db, base, p, q, 'ORDER BY l.id DESC');
    res.list = res.list.map((l) => {
      const rk = computeLeaderboardRanking(db, num(l.id));
      return { ...l, participant_count: rk?.participant_count ?? 0, display_status: displayStatus(l) };
    });
    return withData(res);
  });

  app.get<{ Params: { id: string } }>('/api/platform/resell/leaderboards/:id', guard('resell:read'), async (request, reply) => {
    const rk = computeLeaderboardRanking(db, num(request.params.id));
    if (!rk) return reply.code(404).send(fail(40404, '龙虎榜不存在'));
    return withData(rk);
  });

  app.get<{ Params: { id: string } }>('/api/platform/resell/leaderboards/:id/ranking', guard('resell:read'), async (request, reply) => {
    const rk = computeLeaderboardRanking(db, num(request.params.id));
    if (!rk) return reply.code(404).send(fail(40404, '龙虎榜不存在'));
    return withData(rk);
  });

  app.post<{ Body: Q }>('/api/platform/resell/leaderboards', guard('resell:write'), async (request, reply) => {
    const b = request.body || {};
    const sc = num(b.supply_captain_id);
    if (!sc || !str(b.title)) return reply.code(400).send(fail(40001, 'supply_captain_id 与期次名称必填'));
    const tv = validateTiers(b.tiers);
    if (!tv.ok) return reply.code(400).send(fail(40002, tv.msg));
    const status = str(b.status) || 'draft';
    const win = resolveLeaderboardWindow(b);
    if (!win.ok) return reply.code(400).send(fail(40001, win.msg));
    if (status === 'active' && activeLeaderboardConflict(db, sc))
      return reply.code(409).send(fail(40901, '同一供货团长同一时间只能生效一期龙虎榜'));
    const r = db.run(
      'INSERT INTO resell_leaderboards (supply_captain_id, title, start_time, end_time, stat_scope, activity_ids_json, metric, reward_wechat_id, payout_type, display_slots_json, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        sc,
        str(b.title),
        win.start,
        win.end,
        str(b.stat_scope) || 'all',
        JSON.stringify(Array.isArray(b.activity_ids) ? b.activity_ids : []),
        str(b.metric) || 'net_amount',
        str(b.reward_wechat_id),
        str(b.payout_type) || 'offline_wechat',
        b.display_slots ? JSON.stringify(b.display_slots) : '{"popup":0,"market":0,"supply_home":1,"activity_detail":1,"ranking":1}',
        status,
      ],
    );
    saveTiers(db, r.lastInsertRowid, tv.list);
    auditPlatform(db, request, 'leaderboard_create', 'leaderboard', r.lastInsertRowid, b);
    return withData(computeLeaderboardRanking(db, r.lastInsertRowid));
  });

  app.put<{ Params: { id: string }; Body: Q }>('/api/platform/resell/leaderboards/:id', guard('resell:write'), async (request, reply) => {
    const id = num(request.params.id);
    const lb = db.get<Row>('SELECT * FROM resell_leaderboards WHERE id = ?', [id]);
    if (!lb) return reply.code(404).send(fail(40404, '龙虎榜不存在'));
    const b = request.body || {};
    const win = resolveLeaderboardWindow(b, { start_time: lb.start_time, end_time: lb.end_time });
    if (!win.ok) return reply.code(400).send(fail(40001, win.msg));
    if (b.tiers !== undefined) {
      const tv = validateTiers(b.tiers);
      if (!tv.ok) return reply.code(400).send(fail(40002, tv.msg));
      saveTiers(db, id, tv.list);
    }
    if (str(b.status) === 'active' && activeLeaderboardConflict(db, num(lb.supply_captain_id), id))
      return reply.code(409).send(fail(40901, '同一供货团长同一时间只能生效一期龙虎榜'));
    const pick = (k: string) => (b[k] !== undefined ? str(b[k]) : String(lb[k] ?? ''));
    db.run(
      "UPDATE resell_leaderboards SET title = ?, start_time = ?, end_time = ?, stat_scope = ?, metric = ?, reward_wechat_id = ?, payout_type = ?, status = ?, display_slots_json = ?, activity_ids_json = ?, updated_at = datetime('now') WHERE id = ?",
      [
        pick('title'),
        win.start,
        win.end,
        pick('stat_scope'),
        pick('metric'),
        pick('reward_wechat_id'),
        pick('payout_type'),
        pick('status'),
        b.display_slots ? JSON.stringify(b.display_slots) : String(lb.display_slots_json),
        Array.isArray(b.activity_ids) ? JSON.stringify(b.activity_ids) : String(lb.activity_ids_json),
        id,
      ],
    );
    auditPlatform(db, request, 'leaderboard_update', 'leaderboard', id, b);
    return withData(computeLeaderboardRanking(db, id));
  });

  app.post<{ Params: { id: string } }>('/api/platform/resell/leaderboards/:id/end', guard('resell:write'), async (request, reply) => {
    const id = num(request.params.id);
    const r = db.run("UPDATE resell_leaderboards SET status = 'ended', drawn_at = datetime('now'), updated_at = datetime('now') WHERE id = ?", [id]);
    if (!r.changes) return reply.code(404).send(fail(40404, '龙虎榜不存在'));
    auditPlatform(db, request, 'leaderboard_end', 'leaderboard', id);
    return withData(computeLeaderboardRanking(db, id));
  });

  app.post<{ Params: { id: string } }>('/api/platform/resell/leaderboards/:id/void', guard('resell:write'), async (request, reply) => {
    const id = num(request.params.id);
    const r = db.run("UPDATE resell_leaderboards SET status = 'void', updated_at = datetime('now') WHERE id = ?", [id]);
    if (!r.changes) return reply.code(404).send(fail(40404, '龙虎榜不存在'));
    return withData(db.get<Row>('SELECT * FROM resell_leaderboards WHERE id = ?', [id]));
  });

  // ======================= 帮卖口碑 =======================
  app.get<{ Querystring: Q }>('/api/platform/resell/reputation', guard('resell:read'), async (request) => {
    const q = request.query || {};
    const where = ['p.is_supply_captain = 1'];
    const p: unknown[] = [];
    if (str(q.reputation_level)) {
      where.push('p.reputation_level = ?');
      p.push(str(q.reputation_level));
    }
    const reputationKw = str(q.keyword || q.nickname);
    if (reputationKw) {
      where.push('(u.nickname LIKE ? OR CAST(u.id AS TEXT) = ?)');
      p.push(like(reputationKw), reputationKw);
    }
    const base =
      'SELECT p.user_id AS supply_captain_id, u.nickname, p.reputation_level, p.business_status, p.audit_status, s.snapshot_date, s.resell_total_fen, s.resell_captain_count, s.ship_72h_rate, s.aftersale_rate, s.comment_count, s.bad_comment_rate, s.order_protection_enabled, ' +
      '(SELECT COUNT(*) FROM resell_captain_scores sc WHERE sc.supply_captain_id = p.user_id) AS score_count, ' +
      '(SELECT COUNT(*) FROM resell_captain_scores sc WHERE sc.supply_captain_id = p.user_id AND sc.score >= 4) AS good_count, ' +
      '(SELECT COUNT(*) FROM resell_captain_scores sc WHERE sc.supply_captain_id = p.user_id AND sc.score <= 2) AS bad_count, ' +
      '(SELECT ROUND(AVG(sc.score), 2) FROM resell_captain_scores sc WHERE sc.supply_captain_id = p.user_id) AS avg_score ' +
      'FROM captain_profiles p JOIN users u ON u.id = p.user_id LEFT JOIN captain_reputation_snapshots s ON s.id = (SELECT id FROM captain_reputation_snapshots x WHERE x.supply_captain_id = p.user_id ORDER BY snapshot_date DESC LIMIT 1) WHERE ' +
      where.join(' AND ');
    const res = pageOf(db, base, p, q, 'ORDER BY p.user_id');
    res.list = res.list.map((row) => ({
      ...row,
      comment_count: num(row.score_count),
      good_count: num(row.good_count),
      bad_count: num(row.bad_count),
      effective_status: effectiveStatus(row),
      status: effectiveStatus(row),
    }));
    return withData({ ...res, levels: ['silver', 'gold', 'platinum', 'black_gold'], note: 'v1 展示口碑数据，4 级自动评级归 v2' });
  });

  app.get<{ Querystring: Q }>('/api/platform/resell/scores', guard('resell:read'), async (request) => {
    const q = request.query || {};
    const p: unknown[] = [];
    let where = '1=1';
    if (str(q.supply_captain_id)) {
      where = 's.supply_captain_id = ?';
      p.push(num(q.supply_captain_id));
    }
    const base =
      'SELECT s.*, su.nickname AS supply_captain_nickname, ru.nickname AS resell_captain_nickname FROM resell_captain_scores s LEFT JOIN users su ON su.id = s.supply_captain_id LEFT JOIN users ru ON ru.id = s.resell_captain_id WHERE ' +
      where;
    return withData(pageOf(db, base, p, q, 'ORDER BY s.id DESC'));
  });
}

export function displayStatus(l: Row): string {
  const st = String(l.status);
  if (st === 'void') return 'void';
  if (st === 'ended') return 'ended';
  const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
  if (l.start_time && String(l.start_time) > now) return 'not_started';
  if (st === 'draft') return 'not_started';
  return 'active';
}
