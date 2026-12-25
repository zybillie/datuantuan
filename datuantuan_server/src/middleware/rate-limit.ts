import type { FastifyReply, FastifyRequest } from 'fastify';
import { config } from '../config.js';
import { fail } from '../utils/response.js';

const windows = new Map<string, number[]>();

function hit(key: string, limit: number): { ok: boolean; retry: number } {
  if (limit <= 0) return { ok: true, retry: 0 };
  const now = Date.now();
  const arr = (windows.get(key) || []).filter((t) => now - t < 60000);
  if (arr.length >= limit) {
    windows.set(key, arr);
    const retry = Math.max(1, Math.ceil((60000 - (now - arr[0])) / 1000));
    return { ok: false, retry };
  }
  arr.push(now);
  windows.set(key, arr);
  return { ok: true, retry: 0 };
}

function clientIp(request: FastifyRequest): string {
  const xf = request.headers['x-forwarded-for'];
  if (typeof xf === 'string' && xf.trim()) return xf.split(',')[0].trim();
  return request.ip || 'unknown';
}

export async function rateLimitHook(request: FastifyRequest, reply: FastifyReply): Promise<void> {
  if (config.rateLimit.disabled) return;
  const url = request.url.split('?')[0];
  const method = request.method.toUpperCase();
  if (method !== 'POST') return;
  let key = '';
  let limit = 0;
  if (url === '/api/platform/auth/login') {
    const b = (request.body || {}) as Record<string, unknown>;
    const acct = String(b.account || b.username || b.phone || b.user_id || '');
    key = 'login:' + clientIp(request) + ':' + acct;
    limit = config.rateLimit.loginPerMin;
  } else if (url === '/api/auth/wx-login' || url === '/api/auth/dev-login') {
    key = 'devlogin:' + clientIp(request);
    limit = config.rateLimit.devLoginPerMin;
  } else if (url === '/api/finance/withdraw' || url === '/api/captain/wallet/withdraw') {
    const auth = String(request.headers.authorization || request.headers.accesstoken || clientIp(request));
    key = 'withdraw:' + auth;
    limit = config.rateLimit.withdrawPerMin;
  } else if (url === '/api/payments/wechat/notify' || url === '/api/payments/wechat/refund-notify') {
    key = 'notify:' + clientIp(request);
    limit = config.rateLimit.notifyPerMin;
  }
  if (!key) return;
  const r = hit(key, limit);
  if (!r.ok) {
    reply.header('Retry-After', String(r.retry));
    reply.code(429).send(fail(42901, '请求过于频繁，请稍后再试'));
  }
}
