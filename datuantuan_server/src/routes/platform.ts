import type { FastifyInstance, FastifyReply } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import {
  auditPlatform,
  getSetting,
  requirePlatformPermission,
  requirePlatformLogin,
  resolvePlatformActor,
  authenticatePlatform,
  tryDecode,
  type PlatformActor,
  CAPTAIN_ADMIN_PERMS,
} from '../middleware/platform-rbac.js';
import { fail, ok, parsePageParams } from '../utils/response.js';
import { nowStr } from '../services/commission.js';
import { config } from '../config.js';
import { platformSessionState } from '../services/platform-session.js';
import { verifyPlatformPassword } from '../services/platform-password.js';
import {
  extractPlatformToken,
  isLegacyTokenRevoked,
  isPlatformToken,
  issuePlatformToken,
  revokePlatformToken,
} from '../services/platform-session.js';
import { computeLeaderboardRanking } from '../services/leaderboard.js';

type Row = Record<string, unknown>;
type Q = Record<string, unknown>;

export function pageOf(db: DatabaseClient, baseSql: string, params: unknown[], query: Q, orderBy: string) {
  const { page, pageSize, offset } = parsePageParams(query);
  const total = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM (' + baseSql + ')', params as never)?.c ?? 0);
  const list = db.all<Row>(baseSql + ' ' + orderBy + ' LIMIT ? OFFSET ?', [...params, pageSize, offset] as never);
  return { list, total, page, page_size: pageSize };
}

export function withData<T>(payload: T) {
  return { ...ok(payload), data: payload };
}

function str(v: unknown): string {
  return v === undefined || v === null ? '' : String(v).trim();
}
function num(v: unknown, d = 0): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
}
function like(v: string) {
  return '%' + v + '%';
}

const EMPOWER_FIELDS = [
  'enable_pc_admin',
  'enable_self_goods',
  'enable_cost_price_visible',
  'enable_presale',
  'enable_shop_resell',
  'is_supply_captain',
  'is_resell_captain',
];

const ADMIN_SELECT =
  'SELECT a.id AS admin_id, a.user_id, a.username, a.status, a.password_hash, a.role_id, u.phone, u.nickname, u.role, u.openid, r.status AS role_status ' +
  'FROM platform_admin_users a JOIN users u ON u.id = a.user_id JOIN platform_roles r ON r.id = a.role_id';

/** 认证失败响应：保持既有 { success, error_code, error_msg, result } 风格，同时附带 code / message 兼容字段 */
function authFail(code: number, message: string) {
  return { ...fail(code, message), code, message };
}

/** 平台管理员对外视图（actor / admin 同构） */
function platformActorView(db: DatabaseClient, actor: PlatformActor, user: Row) {
  return {
    id: actor.adminId,
    admin_id: actor.adminId,
    adminId: actor.adminId,
    user_id: actor.userId,
    userId: actor.userId,
    username: actor.username,
    name: String(user.nickname || actor.username),
    nickname: String(user.nickname || ''),
    phone: String(user.phone || ''),
    role_code: actor.roleCode,
    roleCode: actor.roleCode,
    role_name: actor.roleName,
    roleName: actor.roleName,
    permissions: actor.permissions,
  };
}

export function registerPlatformRoutes(app: FastifyInstance, db: DatabaseClient): void {
  const guard = (perm: string) => ({ preHandler: requirePlatformPermission(db, perm) });

  // ======================= 认证 =======================
  app.post<{ Body: Q }>('/api/platform/auth/login', async (request, reply) => {
    const b = request.body || {};
    const password = b.password === undefined || b.password === null ? '' : String(b.password);
    const passwordMode = password.length > 0;
    const identifiers = [str(b.account), str(b.username), str(b.phone)].filter((v) => v.length > 0);
    const uid = num(b.user_id ?? b.userId);

    let adminRow: Row | undefined;
    const byIdentifier = (v: string) =>
      db.get<Row>(ADMIN_SELECT + ' WHERE a.username = ? OR u.phone = ? ORDER BY (a.username = ?) DESC LIMIT 1', [v, v, v]);
    for (const v of identifiers) {
      adminRow = byIdentifier(v);
      if (adminRow) break;
    }
    if (!adminRow && uid > 0) {
      adminRow =
        db.get<Row>(ADMIN_SELECT + ' WHERE a.user_id = ?', [uid]) || db.get<Row>(ADMIN_SELECT + ' WHERE a.id = ?', [uid]);
    }
    let legacyUser: Row | undefined;
    const presented = extractPlatformToken(request);
    if (!passwordMode && !config.allowPlatformQuickLogin) {
      // 免密 quick 登录默认关闭；仅允许已登录的有效 plt_ 平台会话换发
      const exch = presented && isPlatformToken(presented) ? platformSessionState(db, presented) : null;
      if (!exch || exch.state !== 'active') {
        return reply.code(401).send(authFail(40101, '平台登录必须提供密码'));
      }
    }
    if (!adminRow && !passwordMode && identifiers.length === 0 && uid <= 0) {
      // 兼容：携带既有平台管理员 JWT 登录态直接换取平台 token
      const decoded = presented && !isPlatformToken(presented) ? tryDecode(request) : null;
      if (decoded && !isLegacyTokenRevoked(db, presented)) {
        adminRow = db.get<Row>(ADMIN_SELECT + ' WHERE a.user_id = ?', [decoded.userId]);
        if (!adminRow) legacyUser = db.get<Row>('SELECT * FROM users WHERE id = ?', [decoded.userId]);
      }
    }

    if (passwordMode) {
      const stored = adminRow ? String(adminRow.password_hash || '') : '';
      if (!adminRow || !verifyPlatformPassword(password, stored)) {
        return reply.code(401).send(authFail(40102, '账号或密码错误'));
      }
    } else if (!adminRow && !legacyUser) {
      if (identifiers.length === 0 && uid <= 0 && !presented) {
        return reply.code(401).send(authFail(40101, '请输入平台管理员账号和密码'));
      }
      return reply.code(401).send(authFail(40103, '平台管理员账号不存在'));
    }

    let userId = 0;
    if (adminRow) {
      userId = Number(adminRow.user_id);
      if (Number(adminRow.status) !== 1 || Number(adminRow.role_status) !== 1) {
        return reply.code(403).send(authFail(40301, '平台管理员账号已停用'));
      }
    } else {
      userId = Number(legacyUser!.id);
    }
    const user = db.get<Row>('SELECT * FROM users WHERE id = ?', [userId]);
    if (!user) return reply.code(401).send(authFail(40103, '平台管理员账号不存在'));
    const actor = resolvePlatformActor(db, { userId, role: String(user.role), openid: String(user.openid || '') });
    if (!actor) return reply.code(403).send(authFail(40301, '非平台管理员或账号已停用'));
    db.run('UPDATE platform_admin_users SET last_login_at = ? WHERE user_id = ?', [nowStr(), userId]);
    const token = issuePlatformToken(db, actor.adminId, userId, passwordMode ? 'password' : 'quick');
    const view = platformActorView(db, actor, user);
    return {
      ...withData({
        token,
        token_type: 'platform',
        login_mode: passwordMode ? 'password' : 'quick',
        actor: view,
        admin: view,
        role: { code: view.role_code, name: view.role_name },
        permissions: view.permissions,
      }),
      token,
      actor: view,
      admin: view,
    };
  });

  app.get('/api/platform/auth/me', { preHandler: requirePlatformLogin(db) }, async (request) => {
    const a = request.platformActor!;
    const user = db.get<Row>('SELECT * FROM users WHERE id = ?', [a.userId]) || {};
    const view = platformActorView(db, a, user);
    const payload = {
      ...a,
      ...view,
      actor: view,
      admin: view,
      role: { code: view.role_code, name: view.role_name },
      permissions: view.permissions,
      menus: platformMenus(a.permissions),
    };
    return { ...withData(payload), actor: view, admin: view };
  });

  app.post('/api/platform/auth/logout', async (request, reply) => {
    const auth = authenticatePlatform(db, request);
    if (!auth.ok) return reply.code(auth.status).send(authFail(auth.code, auth.message));
    revokePlatformToken(db, auth.token, auth.user.userId);
    return withData({ logged_out: true });
  });

  // ======================= 工作台 =======================
  for (const dashboardPath of ['/api/platform/dashboard/summary', '/api/platform/dashboard', '/api/platform/dashboard/overview'])
  app.get(dashboardPath, guard('dashboard:read'), async () => {
    const one = (sql: string, p: unknown[] = []) => db.get<Row>(sql, p as never) || {};
    const paidCond = 'status IN (20, 30, 40, 60)';
    const gmv = one(
      'SELECT COALESCE(SUM(paid_amount_fen),0) AS gross, COALESCE(SUM(paid_amount_fen - refund_amount_fen),0) AS net, COUNT(*) AS cnt FROM orders WHERE ' + paidCond,
    );
    const today = one(
      "SELECT COALESCE(SUM(paid_amount_fen),0) AS gross, COALESCE(SUM(paid_amount_fen - refund_amount_fen),0) AS net, COUNT(*) AS cnt FROM orders WHERE " +
        paidCond +
        " AND date(created_at) = date('now')",
    );
    const last7 = one(
      "SELECT COALESCE(SUM(paid_amount_fen),0) AS gross, COALESCE(SUM(paid_amount_fen - refund_amount_fen),0) AS net, COUNT(*) AS cnt FROM orders WHERE " +
        paidCond +
        " AND created_at >= datetime('now', '-7 days')",
    );
    const resell = one(
      "SELECT COALESCE(SUM(paid_amount_fen),0) AS gross, COALESCE(SUM(paid_amount_fen - refund_amount_fen),0) AS net FROM orders WHERE " +
        paidCond +
        " AND resell_mode IN ('copy','share')",
    );
    const self = one(
      "SELECT COALESCE(SUM(paid_amount_fen),0) AS gross, COALESCE(SUM(paid_amount_fen - refund_amount_fen),0) AS net FROM orders WHERE " +
        paidCond +
        " AND resell_mode = 'none'",
    );
    const cnt = (sql: string) => Number(db.get<{ c: number }>(sql)?.c ?? 0);
    const trend = db.all<Row>(
      "SELECT date(created_at) AS day, COALESCE(SUM(paid_amount_fen),0) AS gross_gmv_fen, COALESCE(SUM(paid_amount_fen - refund_amount_fen),0) AS net_gmv_fen, COUNT(*) AS order_count FROM orders WHERE " +
        paidCond +
        " AND created_at >= datetime('now', '-7 days') GROUP BY date(created_at) ORDER BY day ASC",
    );
    return withData({
      gmv: {
        gross_gmv_fen: num(gmv.gross),
        net_gmv_fen: num(gmv.net),
        order_count: num(gmv.cnt),
        self_gross_gmv_fen: num(self.gross),
        self_net_gmv_fen: num(self.net),
        resell_gross_gmv_fen: num(resell.gross),
        resell_net_gmv_fen: num(resell.net),
      },
      today: { gross_gmv_fen: num(today.gross), net_gmv_fen: num(today.net), order_count: num(today.cnt) },
      last_7_days: { gross_gmv_fen: num(last7.gross), net_gmv_fen: num(last7.net), order_count: num(last7.cnt), trend },
      captains: {
        supply_captain_count: cnt('SELECT COUNT(*) AS c FROM captain_profiles WHERE is_supply_captain = 1'),
        resell_captain_count: cnt('SELECT COUNT(*) AS c FROM captain_profiles WHERE is_resell_captain = 1'),
        active_supply_captains: cnt(
          "SELECT COUNT(DISTINCT supply_captain_id) AS c FROM orders WHERE supply_captain_id > 0 AND created_at >= datetime('now','-7 days')",
        ),
        active_resell_captains: cnt(
          "SELECT COUNT(DISTINCT resell_captain_id) AS c FROM orders WHERE resell_captain_id > 0 AND created_at >= datetime('now','-7 days')",
        ),
      },
      todo: {
        pending_goods_audit: cnt("SELECT COUNT(*) AS c FROM goods WHERE audit_status = 'pending' AND status != 3"),
        pending_captain_audit: cnt("SELECT COUNT(*) AS c FROM captain_profiles WHERE audit_status = 'pending'"),
        pending_resell_relation_audit: cnt("SELECT COUNT(*) AS c FROM resell_relations WHERE audit_status = 'pending'"),
        pending_activity_audit: cnt("SELECT COUNT(*) AS c FROM activities WHERE audit_status = 'pending'"),
        pending_settlements: cnt("SELECT COUNT(*) AS c FROM supplier_settlements WHERE settle_status = 'pending'"),
        frozen_settlements: cnt("SELECT COUNT(*) AS c FROM supplier_settlements WHERE settle_status = 'frozen'"),
        pending_after_sales: cnt('SELECT COUNT(*) AS c FROM after_sales WHERE status = 1'),
        pending_withdraws: cnt('SELECT COUNT(*) AS c FROM withdraw_records WHERE status = 1'),
        pending_compliance: cnt("SELECT COUNT(*) AS c FROM compliance_records WHERE status IN ('pending','processing')"),
        low_stock_goods: cnt('SELECT COUNT(*) AS c FROM goods WHERE status = 1 AND low_stock_threshold > 0 AND stock <= low_stock_threshold'),
      },
    });
  });

  // ======================= 团购管理 =======================
  app.get<{ Querystring: Q }>('/api/platform/activities', guard('activities:read'), async (request) => {
    const q = request.query || {};
    const tab = str(q.tab);
    const where = [tab === 'recycle' ? 'a.is_deleted = 1' : 'a.is_deleted = 0'];
    const p: unknown[] = [];
    if (tab === 'pinned') where.push('a.is_pinned = 1');
    const kw = str(q.keyword);
    if (kw) {
      where.push('(a.title LIKE ? OR CAST(a.id AS TEXT) = ?)');
      p.push(like(kw), kw);
    }
    if (str(q.captain_id)) {
      where.push('a.captain_id = ?');
      p.push(num(q.captain_id));
    }
    if (str(q.activity_type)) {
      where.push('a.activity_type = ?');
      p.push(str(q.activity_type));
    }
    const attr = str(q.resell_attr || q.resell_mode);
    if (attr === 'supply_source') where.push('a.is_supply_source = 1');
    else if (attr === 'copy' || attr === 'copy_resell') where.push("a.resell_mode = 'copy'");
    else if (attr === 'share' || attr === 'share_resell') where.push("a.resell_mode = 'share'");
    else if (attr === 'self' || attr === 'none') where.push("a.resell_mode = 'none' AND a.is_supply_source = 0");
    const st = str(q.status);
    if (st === 'ongoing' || st === '1') where.push('a.status = 1');
    else if (st === 'ended' || st === '2') where.push('a.status = 2');
    else if (st === 'offline' || st === '4') where.push('a.status = 4');
    else if (st === 'draft' || st === '3') where.push('a.status = 3');
    if (str(q.audit_status)) {
      where.push('a.audit_status = ?');
      p.push(str(q.audit_status));
    }
    const base =
      'SELECT a.*, u.nickname AS captain_nickname, u.phone AS captain_phone, su.nickname AS supply_captain_nickname, ' +
      '(SELECT COUNT(*) FROM orders o WHERE o.activity_id = a.id) AS real_order_count, ' +
      '(SELECT COALESCE(SUM(o.paid_amount_fen),0) FROM orders o WHERE o.activity_id = a.id) AS gross_gmv_fen, ' +
      '(SELECT COALESCE(SUM(o.paid_amount_fen - o.refund_amount_fen),0) FROM orders o WHERE o.activity_id = a.id) AS net_gmv_fen, ' +
      '(SELECT COUNT(*) FROM activities c WHERE c.parent_activity_id = a.id AND c.is_deleted = 0) AS resell_copy_count ' +
      'FROM activities a LEFT JOIN users u ON u.id = a.captain_id LEFT JOIN users su ON su.id = a.supply_captain_id WHERE ' +
      where.join(' AND ');
    const res = pageOf(db, base, p, q, 'ORDER BY a.is_pinned DESC, a.id DESC');
    res.list = res.list.map(formatActivity);
    return withData(res);
  });

  app.get<{ Params: { id: string } }>('/api/platform/activities/:id', guard('activities:read'), async (request, reply) => {
    const id = num(request.params.id);
    const a = db.get<Row>(
      'SELECT a.*, u.nickname AS captain_nickname FROM activities a LEFT JOIN users u ON u.id = a.captain_id WHERE a.id = ?',
      [id],
    );
    if (!a) return reply.code(404).send(fail(40404, '团购不存在'));
    const goods = db.all<Row>(
      'SELECT ag.*, g.title, g.cover_url, g.source_type, g.min_price_fen FROM activity_goods ag LEFT JOIN goods g ON g.id = ag.goods_id WHERE ag.activity_id = ?',
      [id],
    );
    const cfg = db.get<Row>('SELECT * FROM activity_resell_configs WHERE activity_id = ?', [a.parent_activity_id ? num(a.parent_activity_id) : id]);
    const children = db.all<Row>('SELECT id, title, captain_id, resell_mode, status FROM activities WHERE parent_activity_id = ? AND is_deleted = 0', [id]);
    const pickup = db.all<Row>('SELECT * FROM pickup_points WHERE captain_id = ?', [num(a.captain_id)]);
    return withData({ ...formatActivity(a), goods, resell_config: cfg || null, resell_children: children, pickup_points: pickup });
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/activities/:id/govern', guard('activities:write'), async (request, reply) => {
    const id = num(request.params.id);
    const action = str((request.body || {}).action);
    const a = db.get<Row>('SELECT * FROM activities WHERE id = ?', [id]);
    if (!a) return reply.code(404).send(fail(40404, '团购不存在'));
    const map: Record<string, string> = {
      pin: 'UPDATE activities SET is_pinned = 1 WHERE id = ?',
      unpin: 'UPDATE activities SET is_pinned = 0 WHERE id = ?',
      offline: 'UPDATE activities SET status = 4 WHERE id = ?',
      force_end: 'UPDATE activities SET status = 2 WHERE id = ?',
      restore: 'UPDATE activities SET status = 1 WHERE id = ?',
      approve: "UPDATE activities SET audit_status = 'approved' WHERE id = ?",
      reject: "UPDATE activities SET audit_status = 'rejected', status = 4 WHERE id = ?",
      mark_evaluation: "UPDATE activities SET activity_type = 'evaluation' WHERE id = ?",
      unmark_evaluation: "UPDATE activities SET activity_type = 'normal' WHERE id = ?",
    };
    if (!map[action]) return reply.code(400).send(fail(40001, '不支持的治理动作：' + action));
    db.run(map[action], [id]);
    auditPlatform(db, request, 'activity_' + action, 'activity', id, request.body);
    return withData(formatActivity(db.get<Row>('SELECT * FROM activities WHERE id = ?', [id])!));
  });

  // ======================= 商品双轨管理 =======================
  app.get<{ Querystring: Q }>('/api/platform/goods', guard('goods:read'), async (request) => {
    const q = request.query || {};
    const where = ['g.status != 3'];
    const p: unknown[] = [];
    const tab = str(q.tab || q.source_type);
    if (tab === 'pending') where.push("g.audit_status = 'pending'");
    else if (['platform_supply', 'captain_self', 'supplier'].includes(tab)) {
      where.push('g.source_type = ?');
      p.push(tab);
    } else if (tab === 'platform') {
      where.push("g.source_type = 'platform_supply'");
    }
    if (str(q.audit_status) && tab !== 'pending') {
      where.push('g.audit_status = ?');
      p.push(str(q.audit_status));
    }
    if (str(q.status)) {
      where.push('g.status = ?');
      p.push(num(q.status));
    }
    if (str(q.keyword)) {
      where.push('(g.title LIKE ? OR CAST(g.id AS TEXT) = ?)');
      p.push(like(str(q.keyword)), str(q.keyword));
    }
    if (str(q.low_stock) === '1') where.push('g.low_stock_threshold > 0 AND g.stock <= g.low_stock_threshold');
    const base =
      'SELECT g.*, u.nickname AS owner_nickname, su.nickname AS supplier_nickname, ' +
      '(SELECT MIN(price_fen) FROM goods_skus s WHERE s.goods_id = g.id) AS sku_min_price_fen, ' +
      '(SELECT MAX(price_fen) FROM goods_skus s WHERE s.goods_id = g.id) AS sku_max_price_fen, ' +
      '(SELECT COUNT(*) FROM goods_tier_prices t WHERE t.goods_id = g.id) AS tier_price_count ' +
      'FROM goods g LEFT JOIN users u ON u.id = g.captain_id LEFT JOIN users su ON su.id = g.supplier_id WHERE ' +
      where.join(' AND ');
    const res = pageOf(db, base, p, q, 'ORDER BY g.id DESC');
    res.list = res.list.map((g) => ({
      ...g,
      images: safeJson(g.images_json, []),
      owner_name:
        g.source_type === 'platform_supply' ? '总部货盘' : g.source_type === 'supplier' ? g.supplier_nickname || '供货商' : g.owner_nickname,
      has_tier_price: num(g.tier_price_count) > 0,
      low_stock: num(g.low_stock_threshold) > 0 && num(g.stock) <= num(g.low_stock_threshold),
    }));
    const tabs = db.all<Row>('SELECT source_type, COUNT(*) AS c FROM goods WHERE status != 3 GROUP BY source_type');
    const counts: Row = { all: 0, platform_supply: 0, captain_self: 0, supplier: 0 };
    for (const t of tabs) {
      counts[String(t.source_type)] = num(t.c);
      counts.all = num(counts.all) + num(t.c);
    }
    counts.pending = Number(db.get<{ c: number }>("SELECT COUNT(*) AS c FROM goods WHERE status != 3 AND audit_status = 'pending'")?.c ?? 0);
    return withData({ ...res, tab_counts: counts });
  });

  app.post<{ Body: Q }>('/api/platform/goods', guard('goods:write'), async (request, reply) => {
    const b = request.body || {};
    const title = str(b.title);
    if (!title) return reply.code(400).send(fail(40001, '商品标题不能为空'));
    const price = num(b.price_fen ?? b.priceFen);
    const minPrice = num(b.min_price_fen);
    if (minPrice > 0 && price > 0 && price < minPrice) return reply.code(400).send(fail(40002, '销售价不得低于最低控价'));
    const rule = str(b.purchase_rule_type) || 'unlimited';
    if (!['unlimited', 'required', 'min_qty', 'max_qty'].includes(rule)) return reply.code(400).send(fail(40003, '可购数量规则不合法'));
    const res = db.run(
      "INSERT INTO goods (captain_id, library_category_id, platform_category_id, title, subtitle, cover_url, images_json, price_fen, original_price_fen, stock, status, source_type, audit_status, cost_price_fen, min_price_fen, low_stock_threshold, allow_member_discount, purchase_rule_type, purchase_rule_qty) " +
        "VALUES (0, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'platform_supply', 'approved', ?, ?, ?, ?, ?, ?)",
      [
        b.library_category_id ? num(b.library_category_id) : null,
        b.platform_category_id ? num(b.platform_category_id) : null,
        title,
        str(b.subtitle),
        str(b.cover_url),
        JSON.stringify(Array.isArray(b.images) ? b.images : []),
        price,
        num(b.original_price_fen),
        num(b.stock),
        b.status ? num(b.status) : 1,
        num(b.cost_price_fen),
        minPrice,
        num(b.low_stock_threshold),
        b.allow_member_discount === undefined ? 1 : num(b.allow_member_discount),
        rule,
        num(b.purchase_rule_qty),
      ],
    );
    if (Array.isArray(b.skus)) {
      for (const s of b.skus as Q[]) {
        db.run('INSERT INTO goods_skus (goods_id, sku_name, price_fen, stock, sku_code) VALUES (?, ?, ?, ?, ?)', [
          res.lastInsertRowid,
          str(s.sku_name),
          num(s.price_fen),
          num(s.stock),
          str(s.sku_code),
        ]);
      }
    }
    auditPlatform(db, request, 'goods_create_platform_supply', 'goods', res.lastInsertRowid, { title });
    return withData(db.get<Row>('SELECT * FROM goods WHERE id = ?', [res.lastInsertRowid]));
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/goods/:id/audit', guard('goods:audit'), async (request, reply) => {
    const id = num(request.params.id);
    const b = request.body || {};
    const action = str(b.action || b.audit_status);
    const g = db.get<Row>('SELECT * FROM goods WHERE id = ?', [id]);
    if (!g) return reply.code(404).send(fail(40404, '商品不存在'));
    if (action === 'approve' || action === 'approved') {
      db.run("UPDATE goods SET audit_status = 'approved', audit_remark = ?, updated_at = datetime('now') WHERE id = ?", [str(b.remark), id]);
    } else if (action === 'reject' || action === 'rejected') {
      db.run("UPDATE goods SET audit_status = 'rejected', audit_remark = ?, status = 2, updated_at = datetime('now') WHERE id = ?", [
        str(b.remark || b.reason) || '不符合平台上架规范',
        id,
      ]);
    } else {
      return reply.code(400).send(fail(40001, 'action 须为 approve 或 reject'));
    }
    auditPlatform(db, request, 'goods_audit_' + action, 'goods', id, b);
    return withData(db.get<Row>('SELECT * FROM goods WHERE id = ?', [id]));
  });

  // 控价与成本价放权
  app.patch<{ Params: { id: string }; Body: Q }>('/api/platform/goods/:id/pricing', guard('goods:write'), async (request, reply) => {
    const id = num(request.params.id);
    const b = request.body || {};
    const g = db.get<Row>('SELECT * FROM goods WHERE id = ?', [id]);
    if (!g) return reply.code(404).send(fail(40404, '商品不存在'));
    const sets: string[] = [];
    const p: unknown[] = [];
    for (const f of ['min_price_fen', 'cost_price_fen', 'price_fen', 'low_stock_threshold', 'allow_member_discount', 'purchase_rule_qty', 'status']) {
      if (b[f] !== undefined) {
        sets.push(f + ' = ?');
        p.push(num(b[f]));
      }
    }
    if (b.purchase_rule_type !== undefined) {
      if (!['unlimited', 'required', 'min_qty', 'max_qty'].includes(str(b.purchase_rule_type)))
        return reply.code(400).send(fail(40003, '可购数量规则不合法'));
      sets.push('purchase_rule_type = ?');
      p.push(str(b.purchase_rule_type));
    }
    if (sets.length) db.run('UPDATE goods SET ' + sets.join(', ') + ", updated_at = datetime('now') WHERE id = ?", [...p, id] as never);
    // 成本价可见放权：按归属团长
    if (b.cost_visible !== undefined || b.enable_cost_price_visible !== undefined) {
      const captainId = num(b.captain_id) || num(g.captain_id);
      const v = num(b.cost_visible ?? b.enable_cost_price_visible) ? 1 : 0;
      db.run('INSERT OR IGNORE INTO captain_profiles (user_id) VALUES (?)', [captainId]);
      db.run("UPDATE captain_profiles SET enable_cost_price_visible = ?, updated_at = datetime('now') WHERE user_id = ?", [v, captainId]);
    }
    auditPlatform(db, request, 'goods_pricing', 'goods', id, b);
    const out = db.get<Row>('SELECT * FROM goods WHERE id = ?', [id])!;
    const prof = db.get<Row>('SELECT enable_cost_price_visible FROM captain_profiles WHERE user_id = ?', [num(b.captain_id) || num(out.captain_id)]);
    return withData({ ...out, owner_cost_price_visible: prof ? num(prof.enable_cost_price_visible) : 0 });
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/goods/:id/shelf', guard('goods:write'), async (request, reply) => {
    const id = num(request.params.id);
    const on = num((request.body || {}).status ?? ((request.body || {}).on_sale ? 1 : 2));
    if (!db.get('SELECT id FROM goods WHERE id = ?', [id])) return reply.code(404).send(fail(40404, '商品不存在'));
    db.run("UPDATE goods SET status = ?, updated_at = datetime('now') WHERE id = ?", [on === 1 ? 1 : 2, id]);
    return withData(db.get<Row>('SELECT * FROM goods WHERE id = ?', [id]));
  });

  app.post<{ Body: Q }>('/api/platform/goods/batch-action', guard('goods:write'), async (request, reply) => {
    const b = request.body || {};
    const ids = Array.isArray(b.ids) ? (b.ids as unknown[]).map((x) => num(x)).filter((x) => x > 0) : [];
    const action = str(b.action);
    if (!ids.length) return reply.code(400).send(fail(40001, 'ids 不能为空'));
    const marks = ids.map(() => '?').join(',');
    let changes = 0;
    if (action === 'on_sale' || action === 'off_sale') {
      changes = db.run('UPDATE goods SET status = ? WHERE id IN (' + marks + ')', [action === 'on_sale' ? 1 : 2, ...ids]).changes;
    } else if (action === 'change_category') {
      changes = db.run('UPDATE goods SET library_category_id = ? WHERE id IN (' + marks + ')', [num(b.library_category_id), ...ids]).changes;
    } else if (action === 'change_price') {
      changes = db.run('UPDATE goods SET price_fen = ? WHERE id IN (' + marks + ')', [num(b.price_fen), ...ids]).changes;
    } else if (action === 'approve' || action === 'reject') {
      changes = db.run('UPDATE goods SET audit_status = ? WHERE id IN (' + marks + ')', [action === 'approve' ? 'approved' : 'rejected', ...ids]).changes;
    } else {
      return reply.code(400).send(fail(40002, '不支持的批量操作'));
    }
    auditPlatform(db, request, 'goods_batch_' + action, 'goods', ids.join(','), b);
    return withData({ affected: changes });
  });

  app.get<{ Params: { id: string } }>('/api/platform/goods/:id/skus', guard('goods:read'), async (request) => {
    const id = num(request.params.id);
    return withData({
      skus: db.all<Row>('SELECT * FROM goods_skus WHERE goods_id = ?', [id]),
      tier_prices: db.all<Row>('SELECT * FROM goods_tier_prices WHERE goods_id = ? ORDER BY min_total_qty ASC', [id]),
    });
  });

  // 商品分类
  app.get<{ Querystring: Q }>('/api/platform/goods/categories', guard('goods:read'), async (request) => {
    const source = str(request.query?.source) || 'pc';
    const list = db.all<Row>('SELECT * FROM goods_categories WHERE source = ? ORDER BY parent_id ASC, sort_order ASC, id ASC', [source]);
    const lib = db.all<Row>('SELECT * FROM goods_library_categories ORDER BY sort_order ASC, id ASC');
    return withData({ source, list, total: list.length, library_categories: lib });
  });

  app.post<{ Body: Q }>('/api/platform/goods/categories', guard('goods:write'), async (request, reply) => {
    const b = request.body || {};
    const name = str(b.name);
    if (!name) return reply.code(400).send(fail(40001, '分类名称不能为空'));
    const source = str(b.source) || 'pc';
    const parentId = num(b.parent_id);
    const id = num(b.id) || Number(db.get<{ m: number }>('SELECT COALESCE(MAX(id), 90000000) + 1 AS m FROM goods_categories WHERE source = ?', [source])?.m);
    db.run(
      'INSERT INTO goods_categories (id, source, parent_id, level, name, leaf, sort_order, display_style) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [id, source, parentId, parentId ? 2 : 1, name, parentId ? 1 : 0, num(b.sort_order), str(b.display_style) || 'vertical'],
    );
    auditPlatform(db, request, 'category_create', 'goods_category', id, b);
    return withData(db.get<Row>('SELECT * FROM goods_categories WHERE source = ? AND id = ?', [source, id]));
  });

  app.put<{ Params: { id: string }; Body: Q }>('/api/platform/goods/categories/:id', guard('goods:write'), async (request, reply) => {
    const id = num(request.params.id);
    const b = request.body || {};
    const source = str(b.source) || 'pc';
    const cur = db.get<Row>('SELECT * FROM goods_categories WHERE source = ? AND id = ?', [source, id]);
    if (!cur) return reply.code(404).send(fail(40404, '分类不存在'));
    if (b.display_style !== undefined && !['horizontal', 'vertical'].includes(str(b.display_style)))
      return reply.code(400).send(fail(40002, 'display_style 须为 horizontal（左右滑动）或 vertical（上下滑动）'));
    db.run(
      'UPDATE goods_categories SET name = ?, sort_order = ?, display_style = ?, status = ? WHERE source = ? AND id = ?',
      [
        b.name !== undefined ? str(b.name) : cur.name,
        b.sort_order !== undefined ? num(b.sort_order) : cur.sort_order,
        b.display_style !== undefined ? str(b.display_style) : cur.display_style,
        b.status !== undefined ? num(b.status) : cur.status,
        source,
        id,
      ] as never,
    );
    auditPlatform(db, request, 'category_update', 'goods_category', id, b);
    return withData(db.get<Row>('SELECT * FROM goods_categories WHERE source = ? AND id = ?', [source, id]));
  });

  app.delete<{ Params: { id: string }; Querystring: Q }>('/api/platform/goods/categories/:id', guard('goods:write'), async (request, reply) => {
    const id = num(request.params.id);
    const source = str(request.query?.source) || 'pc';
    const r = db.run('DELETE FROM goods_categories WHERE source = ? AND id = ?', [source, id]);
    if (!r.changes) return reply.code(404).send(fail(40404, '分类不存在'));
    auditPlatform(db, request, 'category_delete', 'goods_category', id);
    return withData({ deleted: true });
  });
}

export function safeJson<T>(v: unknown, fallback: T): T {
  try {
    return JSON.parse(String(v ?? '')) as T;
  } catch {
    return fallback;
  }
}

export function formatActivity(a: Record<string, unknown>) {
  const status = Number(a.status);
  const statusText = status === 1 ? 'ongoing' : status === 2 ? 'ended' : status === 4 ? 'offline' : 'draft';
  let attr = 'self';
  if (a.resell_mode === 'copy') attr = 'copy_resell';
  else if (a.resell_mode === 'share') attr = 'share_resell';
  else if (Number(a.is_supply_source) === 1) attr = 'supply_source';
  return {
    ...a,
    status_text: statusText,
    resell_attr: attr,
    is_evaluation: a.activity_type === 'evaluation',
    hidden_from_resell_market: a.activity_type === 'evaluation',
  };
}

export function platformMenus(perms: string[]) {
  const all = [
    { key: 'dashboard', name: '工作台', perm: 'dashboard:read' },
    { key: 'activities', name: '团购管理', perm: 'activities:read' },
    { key: 'goods', name: '商品管理', perm: 'goods:read' },
    { key: 'fulfillment', name: '履约管理', perm: 'fulfillment:read' },
    { key: 'captains', name: '团长管理', perm: 'captains:read' },
    { key: 'members', name: '团员管理', perm: 'members:read' },
    { key: 'suppliers', name: '供货商与货盘', perm: 'suppliers:read' },
    { key: 'finance', name: '资金与佣金', perm: 'finance:read' },
    { key: 'compliance', name: '合规风控', perm: 'compliance:read' },
    { key: 'settings', name: '系统设置', perm: 'settings:read' },
  ];
  if (perms.includes('*')) return all;
  return all.filter((m) => perms.includes(m.perm) || perms.includes(m.perm.split(':')[0] + ':*'));
}
