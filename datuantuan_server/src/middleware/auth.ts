import type { FastifyReply, FastifyRequest } from 'fastify';
import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { fail } from '../utils/response.js';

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
  return jwt.sign(payload, config.jwtSecret, { expiresIn: config.jwtExpiresIn as jwt.SignOptions['expiresIn'] });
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

export async function requireAuth(request: FastifyRequest, reply: FastifyReply): Promise<void> {
  const token = extractToken(request);
  if (!token) {
    reply.code(401).send(fail(40101, '未登录或缺少访问令牌'));
    return;
  }
  try {
    const decoded = jwt.verify(token, config.jwtSecret) as AuthUser;
    request.authUser = decoded;
  } catch {
    reply.code(401).send(fail(40102, '访问令牌无效或已过期'));
  }
}
