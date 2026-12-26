import type { FastifyReply, FastifyRequest } from 'fastify';
import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { fail } from '../utils/response.js';
import { isAuthTokenRevoked } from '../services/auth-revocation.js';

export interface AuthUser {
  userId: number;
  role: string;
  openid: string;
}

declare module 'fastify' {
  interface FastifyRequest {
    authUser?: AuthUser;
  }
}

export function signToken(payload: AuthUser): string {
  return jwt.sign(payload, config.jwtSecret, { expiresIn: config.jwtExpiresIn as jwt.SignOptions['expiresIn'], algorithm: 'HS256' });
}

export function extractToken(request: FastifyRequest): string {
  const auth = request.headers.authorization;
  if (auth && auth.startsWith('Bearer ')) {
    return auth.slice(7).trim();
  }
  const accessToken = request.headers['accesstoken'] || request.headers['ktt-token'];
  if (typeof accessToken === 'string' && accessToken.trim()) {
    return accessToken.trim();
  }
  return '';
}

export function getOptionalAuthUser(request: FastifyRequest): { user: AuthUser | null; invalid: boolean } {
  const token = extractToken(request);
  if (!token) {
    return { user: null, invalid: false };
  }
  try {
    const decoded = jwt.verify(token, config.jwtSecret, { algorithms: ['HS256'] }) as AuthUser;
    if (isAuthTokenRevoked(token)) {
      return { user: null, invalid: true };
    }
    return { user: decoded, invalid: false };
  } catch {
    return { user: null, invalid: true };
  }
}

export async function requireAuth(request: FastifyRequest, reply: FastifyReply): Promise<void> {
  const token = extractToken(request);
  if (!token) {
    reply.code(401).send(fail(40101, '未登录或缺少访问令牌'));
    return;
  }
  try {
    const decoded = jwt.verify(token, config.jwtSecret, { algorithms: ['HS256'] }) as AuthUser;
    if (isAuthTokenRevoked(token)) {
      reply.code(401).send(fail(40102, '访问令牌已登出失效'));
      return;
    }
    request.authUser = decoded;
  } catch {
    reply.code(401).send(fail(40102, '访问令牌无效或已过期'));
  }
}

export function requireRoles(...allowedRoles: string[]) {
  const allowed = allowedRoles.map((r) => r.trim().toLowerCase());
  return async function roleGuard(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    await requireAuth(request, reply);
    if (reply.sent || !request.authUser) {
      return;
    }
    const role = String(request.authUser.role || '').trim().toLowerCase();
    if (!allowed.includes(role)) {
      reply.code(403).send(fail(40302, '无权限访问该管理接口'));
    }
  };
}

export const requireCaptain = requireRoles('captain', 'admin');
export const requireSupplier = requireRoles('supplier', 'captain', 'admin');
export const requireSupplierSettlements = requireRoles('supplier', 'admin');
export const requireSupplierGoods = requireRoles('supplier', 'admin');
