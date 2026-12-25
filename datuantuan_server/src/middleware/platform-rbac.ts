import type { FastifyReply, FastifyRequest } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { extractToken, requireAuth, type AuthUser } from './auth.js';
import { fail } from '../utils/response.js';
import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { isAuthTokenRevoked } from '../services/auth-revocation.js';
import {
  decodeJwt,
  extractPlatformToken,
  isLegacyTokenRevoked,
  isPlatformToken,
  platformSessionState,
} from '../services/platform-session.js';

export interface PlatformActor {
  adminId: number;
  userId: number;
  username: string;
  roleCode: string;
  roleName: string;
  permissions: string[];
}

declare module 'fastify' {
  interface FastifyRequest {
    platformActor?: PlatformActor;
    captainContext?: CaptainContext;
  }
}

export function getSetting(db: DatabaseClient, key: string, fallback = ''): string {
  const row = db.get<{ value: string }>('SELECT value FROM platform_settings WHERE key = ?', [key]);
  return row ? String(row.value) : fallback;
}

export function getSettingInt(db: DatabaseClient, key: string, fallback: number): number {
  const v = Number(getSetting(db, key, String(fallback)));
  return Number.isFinite(v) ? v : fallback;
}

export function loadPlatformActor(db: DatabaseClient, userId: number): PlatformActor | null {
  const row = db.get<{
    admin_id: number;
    user_id: number;
    username: string;
    admin_status: number;
    role_code: string;
    role_name: string;
    permissions_json: string;
    role_status: number;
  }>(
    `SELECT a.id AS admin_id, a.user_id, a.username, a.status AS admin_status,
            r.code AS role_code, r.name AS role_name, r.permissions_json, r.status AS role_status
     FROM platform_admin_users a JOIN platform_roles r ON r.id = a.role_id
     WHERE a.user_id = ?`,
    [userId],
  );
  if (!row || Number(row.admin_status) !== 1 || Number(row.role_status) !== 1) return null;
  let permissions: string[] = [];
  try {
    permissions = JSON.parse(row.permissions_json || '[]');
  } catch {
    permissions = [];
  }
  return {
    adminId: Number(row.admin_id),
    userId: Number(row.user_id),
    username: row.username,
    roleCode: row.role_code,
    roleName: row.role_name,
    permissions,
  };
}

export function hasPermission(actor: PlatformActor, perm: string): boolean {
  if (actor.permissions.includes('*')) return true;
  if (actor.permissions.includes(perm)) return true;
  const [mod] = perm.split(':');
  return actor.permissions.includes(mod + ':*');
}

export function resolvePlatformActor(db: DatabaseClient, user: AuthUser): PlatformActor | null {
  const actor = loadPlatformActor(db, user.userId);
  if (actor) return actor;
  // 已取消 users.role='admin' 且未登记 platform_admin_users 的自动超管兜底
  return null;
}

export type PlatformAuthResult =
  | { ok: true; user: AuthUser; token: string; viaPlatformToken: boolean }
  | { ok: false; status: 401; code: number; message: string };

/**
 * 平台端身份解析：
 * - 优先 X-Platform-Token，其次 Authorization: Bearer；
 * - plt_ 前缀独立平台 token：查 platform_admin_sessions（内存缓存 + SQLite），已注销/过期/不存在 → 401；
 * - 旧版 JWT：保持原有解析兼容；若该 JWT 已通过平台退出登录注销 → 401。
 */
export function authenticatePlatform(db: DatabaseClient, request: FastifyRequest): PlatformAuthResult {
  const token = extractPlatformToken(request);
  if (!token) return { ok: false, status: 401, code: 40101, message: '未登录或缺少访问令牌' };
  if (!isPlatformToken(token)) {
    // 平台接口只接受 plt_ 平台会话 token，拒绝旧版非 plt_ JWT（防止 dev-login 等签发的 JWT 直接进入平台后台）
    return { ok: false, status: 401, code: 40102, message: '平台接口仅接受平台登录令牌，请重新登录' };
  }
  if (isPlatformToken(token)) {
    const { state, session } = platformSessionState(db, token);
    if (state !== 'active' || !session) {
      const msg = state === 'revoked' ? '平台登录已退出，请重新登录' : '访问令牌无效或已过期';
      return { ok: false, status: 401, code: 40102, message: msg };
    }
    const u = db.get<{ role: string; openid: string }>('SELECT role, openid FROM users WHERE id = ?', [session.userId]);
    return {
      ok: true,
      token,
      viaPlatformToken: true,
      user: { userId: session.userId, role: String(u?.role || 'admin'), openid: String(u?.openid || '') },
    };
  }
  if (isLegacyTokenRevoked(db, token)) {
    return { ok: false, status: 401, code: 40102, message: '平台登录已退出，请重新登录' };
  }
  const decoded = decodeJwt(token);
  if (!decoded) return { ok: false, status: 401, code: 40102, message: '访问令牌无效或已过期' };
  return { ok: true, token, viaPlatformToken: false, user: decoded };
}

/** 平台公共接口：仅校验有效 plt_ 平台会话且账号为启用的平台管理员，不绑定任何业务菜单权限 */
export function requirePlatformLogin(db: DatabaseClient) {
  return async function platformLoginGuard(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const auth = authenticatePlatform(db, request);
    if (!auth.ok) {
      reply.code(auth.status).send(fail(auth.code, auth.message));
      return;
    }
    request.authUser = auth.user;
    const actor = resolvePlatformActor(db, request.authUser);
    if (!actor) {
      reply.code(403).send(fail(40301, '无平台管理员权限'));
      return;
    }
    request.platformActor = actor;
  };
}

/** 第一层：平台角色与权限码校验 */
export function requirePlatformPermission(db: DatabaseClient, perm: string) {
  return async function platformGuard(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const auth = authenticatePlatform(db, request);
    if (!auth.ok) {
      reply.code(auth.status).send(fail(auth.code, auth.message));
      return;
    }
    request.authUser = auth.user;
    const actor = resolvePlatformActor(db, request.authUser);
    if (!actor) {
      reply.code(403).send(fail(40301, '无平台管理员权限'));
      return;
    }
    if (!hasPermission(actor, perm)) {
      reply.code(403).send(fail(40302, '当前平台角色（' + actor.roleName + '）缺少权限：' + perm));
      return;
    }
    request.platformActor = actor;
  };
}

export function auditPlatform(
  db: DatabaseClient,
  request: FastifyRequest,
  action: string,
  targetType: string,
  targetId: string | number,
  detail: unknown = {},
): void {
  db.run(
    'INSERT INTO platform_audit_logs (admin_user_id, action, target_type, target_id, detail_json) VALUES (?, ?, ?, ?, ?)',
    [request.platformActor?.userId ?? request.authUser?.userId ?? 0, action, targetType, String(targetId), JSON.stringify(detail ?? {})],
  );
}

export type EmpowerFlag =
  | 'enable_pc_admin'
  | 'enable_self_goods'
  | 'enable_cost_price_visible'
  | 'enable_presale'
  | 'enable_shop_resell'
  | 'is_supply_captain'
  | 'is_resell_captain';

export const CAPTAIN_ADMIN_PERMS = [
  'home_manage',
  'biz_data',
  'order_manage',
  'activity_manage',
  'resell_data',
  'group_manage',
] as const;
export type CaptainAdminPerm = (typeof CAPTAIN_ADMIN_PERMS)[number];

/** 7 项硬隔离：无论 6 项开关如何勾选，团长管理员一律 403 */
export const HARD_ISOLATIONS = {
  asset_detail: '查看团长资产明细与钱包流水、发起提现',
  join_community: '加入社群',
  personal_follow_orders: '查看团长个人跟团订单',
  supplier_settlement_pay: '供货商结算支付',
  supplier_batch_refund: '供货商批量退款',
  targeted_coupon_sms: '团员运营定向发券短信提醒',
  live_red_packet: '直播红包发放',
} as const;
export type HardIsolation = keyof typeof HARD_ISOLATIONS;

export interface CaptainContext {
  actorUserId: number;
  captainId: number;
  isOwner: boolean;
  isPlatform: boolean;
  captainAdminId: number;
  perms: Record<CaptainAdminPerm, boolean>;
}

function headerStr(request: FastifyRequest, name: string): string {
  const v = request.headers[name];
  return typeof v === 'string' ? v.trim() : '';
}

export function resolveCaptainId(request: FastifyRequest): number {
  const q = (request.query || {}) as Record<string, unknown>;
  const b = (request.body || {}) as Record<string, unknown>;
  const raw = headerStr(request, 'x-captain-id') || String(q.captain_id ?? b.captain_id ?? '');
  const n = Number(raw);
  if (Number.isFinite(n) && n > 0) return n;
  return Number(request.authUser?.userId || 0);
}

export function getCaptainProfile(db: DatabaseClient, captainId: number) {
  return db.get<Record<string, unknown>>('SELECT * FROM captain_profiles WHERE user_id = ?', [captainId]);
}

export function checkEmpowerment(
  db: DatabaseClient,
  captainId: number,
  flag: EmpowerFlag,
): { ok: boolean; message: string } {
  const profile = getCaptainProfile(db, captainId);
  const message = getSetting(db, 'empower_disabled_message', '暂无权限，请联系平台开通');
  if (!profile) {
    if (flag === 'is_supply_captain' || flag === 'is_resell_captain') return { ok: false, message };
    return { ok: true, message };
  }
  if (String(profile.business_status) === 'risk_frozen' || String(profile.audit_status) === 'disabled') {
    return { ok: false, message };
  }
  return { ok: Number(profile[flag]) === 1, message };
}

export function sendEmpowerDenied(reply: FastifyReply, db: DatabaseClient, flag: EmpowerFlag, message: string) {
  return reply.code(403).send({
    success: false,
    error_code: 40310,
    error_msg: message,
    result: {
      allowed: false,
      flag,
      entry_mode: getSetting(db, 'empower_disabled_entry_mode', 'keep_and_prompt'),
      message,
    },
  });
}

export interface CaptainGuardOptions {
  perm?: CaptainAdminPerm;
  empower?: EmpowerFlag;
  hardIsolation?: HardIsolation;
  ownerOnly?: boolean;
}

function logCaptainAdmin(db: DatabaseClient, ctx: CaptainContext, action: string, detail: Record<string, unknown>) {
  db.run(
    'INSERT INTO captain_admin_audit_logs (captain_id, captain_admin_id, actor_user_id, action, detail_json) VALUES (?, ?, ?, ?, ?)',
    [ctx.captainId, ctx.captainAdminId, ctx.actorUserId, action, JSON.stringify(detail)],
  );
}

/** 团长侧接口守卫：登录 → 解析归属团长 → 第三层（硬隔离 / 管理员开关）→ 第二层（赋能开关） */
export function captainGuard(db: DatabaseClient, opts: CaptainGuardOptions = {}) {
  return async function guard(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    await requireAuth(request, reply);
    if (reply.sent || !request.authUser) return;
    const actorUserId = Number(request.authUser.userId);
    const captainId = resolveCaptainId(request);
    const ctx: CaptainContext = {
      actorUserId,
      captainId,
      isOwner: actorUserId === captainId,
      isPlatform: false,
      captainAdminId: 0,
      perms: {
        home_manage: false,
        biz_data: false,
        order_manage: false,
        activity_manage: false,
        resell_data: false,
        group_manage: false,
      },
    };

    if (!ctx.isOwner) {
      const platform = resolvePlatformActor(db, request.authUser);
      if (platform) {
        ctx.isPlatform = true;
      } else {
        const ca = db.get<Record<string, unknown>>(
          "SELECT * FROM captain_admins WHERE captain_id = ? AND admin_user_id = ? AND status = 'active'",
          [captainId, actorUserId],
        );
        if (!ca) {
          reply.code(403).send(fail(40303, '您不是该团长本人或其管理员，无权操作'));
          return;
        }
        ctx.captainAdminId = Number(ca.id);
        for (const p of CAPTAIN_ADMIN_PERMS) ctx.perms[p] = Number(ca['perm_' + p]) === 1;

        if (opts.hardIsolation) {
          logCaptainAdmin(db, ctx, 'denied_hard_isolation', {
            isolation: opts.hardIsolation,
            url: request.url,
            method: request.method,
          });
          reply
            .code(403)
            .send(fail(40320, '团长管理员无权执行：' + HARD_ISOLATIONS[opts.hardIsolation] + '（仅限团长本人操作）'));
          return;
        }
        if (opts.ownerOnly) {
          logCaptainAdmin(db, ctx, 'denied_hard_isolation', { owner_only: true, url: request.url });
          reply.code(403).send(fail(40320, '该操作仅限团长本人执行，团长管理员无权操作'));
          return;
        }
        if (opts.perm && !ctx.perms[opts.perm]) {
          logCaptainAdmin(db, ctx, 'denied_switch', { perm: opts.perm, url: request.url });
          reply.code(403).send(fail(40321, '团长管理员未开启权限：' + opts.perm));
          return;
        }
      }
    }
    request.captainContext = ctx;

    if (opts.empower && !ctx.isPlatform) {
      const chk = checkEmpowerment(db, captainId, opts.empower);
      if (!chk.ok) {
        sendEmpowerDenied(reply, db, opts.empower, chk.message);
        return;
      }
    }
  };
}

export function tryDecode(request: FastifyRequest): AuthUser | null {
  const token = extractToken(request);
  if (!token) return null;
  try {
    if (isAuthTokenRevoked(token)) return null;
    return jwt.verify(token, config.jwtSecret, { algorithms: ['HS256'] }) as AuthUser;
  } catch {
    return null;
  }
}
