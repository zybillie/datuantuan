import crypto from 'node:crypto';
import type { FastifyRequest } from 'fastify';
import jwt from 'jsonwebtoken';
import type { DatabaseClient } from '../db/database.js';
import { config } from '../config.js';
import { sha256 } from './auth-revocation.js';

export const PLATFORM_TOKEN_PREFIX = 'plt_';

export interface PlatformSession {
  token: string;
  adminId: number;
  userId: number;
  loginMode: string;
  revoked: boolean;
  expiresAt: string;
}

/** 内存缓存（按 DatabaseClient 隔离），SQLite platform_admin_sessions 为持久化真源，重启后自动回源 */
const caches = new WeakMap<DatabaseClient, Map<string, PlatformSession>>();

function cacheOf(db: DatabaseClient): Map<string, PlatformSession> {
  let c = caches.get(db);
  if (!c) {
    c = new Map();
    caches.set(db, c);
  }
  return c;
}

function rowToSession(r: Record<string, unknown>): PlatformSession {
  return {
    token: String(r.token),
    adminId: Number(r.admin_id),
    userId: Number(r.user_id),
    loginMode: String(r.login_mode || ''),
    revoked: Number(r.revoked) === 1,
    expiresAt: String(r.expires_at || ''),
  };
}

export function isPlatformToken(token: string): boolean {
  return token.startsWith(PLATFORM_TOKEN_PREFIX);
}

/** 平台端 token 读取：优先 X-Platform-Token，其次 Authorization: Bearer，再次 accesstoken / ktt-token */
export function extractPlatformToken(request: FastifyRequest): string {
  const xp = request.headers['x-platform-token'];
  if (typeof xp === 'string' && xp.trim()) return xp.trim().replace(/^Bearer\s+/i, '');
  const auth = request.headers.authorization;
  if (auth && auth.startsWith('Bearer ')) return auth.slice(7).trim();
  const accessToken = request.headers['accesstoken'] || request.headers['ktt-token'];
  if (typeof accessToken === 'string' && accessToken.trim()) return accessToken.trim();
  return '';
}

/** 签发独立平台端 token 并持久化 */
export function issuePlatformToken(
  db: DatabaseClient,
  adminId: number,
  userId: number,
  loginMode: 'password' | 'quick',
): string {
  const token = PLATFORM_TOKEN_PREFIX + crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + config.platformSessionTtlSeconds * 1000).toISOString();
  const stored = sha256(token);
  db.run(
    'INSERT INTO platform_admin_sessions (token, admin_id, user_id, login_mode, revoked, expires_at) VALUES (?, ?, ?, ?, 0, ?)',
    [stored, adminId, userId, loginMode, expiresAt],
  );
  cacheOf(db).set(stored, { token, adminId, userId, loginMode, revoked: false, expiresAt });
  return token;
}

export function getPlatformSession(db: DatabaseClient, token: string): PlatformSession | null {
  const cache = cacheOf(db);
  const key = sha256(token);
  const hit = cache.get(key);
  if (hit) return hit;
  let row = db.get<Record<string, unknown>>('SELECT * FROM platform_admin_sessions WHERE token = ?', [key]);
  if (!row) {
    // 兼容升级前明文存储的会话：命中后改写为 sha256 摘要
    row = db.get<Record<string, unknown>>('SELECT * FROM platform_admin_sessions WHERE token = ?', [token]);
    if (row) db.run('UPDATE platform_admin_sessions SET token = ? WHERE token = ?', [key, token]);
  }
  if (!row) return null;
  const s = rowToSession(row);
  cache.set(key, s);
  return s;
}

export type PlatformSessionState = 'active' | 'revoked' | 'expired' | 'missing';

export function platformSessionState(db: DatabaseClient, token: string): { state: PlatformSessionState; session: PlatformSession | null } {
  const s = getPlatformSession(db, token);
  if (!s) return { state: 'missing', session: null };
  if (s.revoked) return { state: 'revoked', session: s };
  if (s.expiresAt) {
    const t = Date.parse(s.expiresAt);
    if (Number.isFinite(t) && t < Date.now()) return { state: 'expired', session: s };
  }
  return { state: 'active', session: s };
}

/** 注销 token：plt_ 会话标记 revoked；旧版 JWT 记录为已注销（login_mode=legacy），保证退出后 401 */
export function revokePlatformToken(db: DatabaseClient, token: string, userId = 0): void {
  if (!token) return;
  const key = sha256(token);
  const existing =
    db.get<Record<string, unknown>>('SELECT token FROM platform_admin_sessions WHERE token = ?', [key]) ||
    db.get<Record<string, unknown>>('SELECT token FROM platform_admin_sessions WHERE token = ?', [token]);
  if (existing) {
    db.run("UPDATE platform_admin_sessions SET token = ?, revoked = 1, revoked_at = datetime('now') WHERE token = ?", [key, String(existing.token)]);
  } else {
    db.run(
      "INSERT INTO platform_admin_sessions (token, admin_id, user_id, login_mode, revoked, revoked_at) VALUES (?, 0, ?, 'legacy', 1, datetime('now'))",
      [key, userId],
    );
  }
  cacheOf(db).delete(key);
  const s = getPlatformSession(db, token);
  if (s) cacheOf(db).set(key, { ...s, revoked: true });
}

/** 旧版 JWT（或任意非 plt_ token）是否已被平台端退出登录注销 */
export function isLegacyTokenRevoked(db: DatabaseClient, token: string): boolean {
  const s = getPlatformSession(db, token);
  return !!s && s.revoked;
}

export function decodeJwt(token: string): { userId: number; role: string; openid: string } | null {
  try {
    return jwt.verify(token, config.jwtSecret, { algorithms: ['HS256'] }) as { userId: number; role: string; openid: string };
  } catch {
    return null;
  }
}
