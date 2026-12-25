import type { FastifyInstance } from 'fastify';
import { config } from '../config.js';
import type { DatabaseClient } from '../db/database.js';
import { extractToken, requireAuth, signToken } from '../middleware/auth.js';
import { revokeAuthToken } from '../services/auth-revocation.js';
import { captainStatusView } from '../services/captain-status.js';
import jwt from 'jsonwebtoken';
import { fail, ok } from '../utils/response.js';

interface WxSessionResp {
  openid?: string;
  session_key?: string;
  unionid?: string;
  errcode?: number;
  errmsg?: string;
}

function formatUser(user: Record<string, unknown> | undefined) {
  return {
    id: Number(user?.id),
    role: user?.role,
    nickname: user?.nickname,
    avatarUrl: user?.avatar_url,
    phone: user?.phone,
    realName: user?.real_name,
    shopName: user?.shop_name,
  };
}

export function registerAuthRoutes(app: FastifyInstance, db: DatabaseClient): void {
  // Real WeChat mini-program login via jscode2session
  app.post<{ Body: { code?: string; nickname?: string; avatarUrl?: string } }>(
    '/api/auth/wx-login',
    async (request, reply) => {
      const code = String(request.body?.code || '').trim();
      if (!code) {
        return reply.code(400).send(fail(40001, '缺少微信登录 code'));
      }
      if (!config.wxAppSecret) {
        return reply.code(503).send(fail(50002, '服务端未注入 DATUANTUAN_WX_APPSECRET 环境变量'));
      }

      const url = new URL('https://api.weixin.qq.com/sns/jscode2session');
      url.searchParams.set('appid', config.wxAppId);
      url.searchParams.set('secret', config.wxAppSecret);
      url.searchParams.set('js_code', code);
      url.searchParams.set('grant_type', 'authorization_code');

      let wxData: WxSessionResp;
      try {
        const resp = await fetch(url.toString());
        wxData = (await resp.json()) as WxSessionResp;
      } catch {
        return reply.code(502).send(fail(50003, '调用微信 jscode2session 网络失败'));
      }

      if (wxData.errcode || !wxData.openid) {
        return reply
          .code(401)
          .send(fail(wxData.errcode || 40103, wxData.errmsg || '微信登录校验失败'));
      }

      let user = db.get<Record<string, unknown>>('SELECT * FROM users WHERE openid = ?', [wxData.openid]);
      if (!user) {
        const res = db.run(
          `INSERT INTO users (openid, unionid, role, nickname, avatar_url)
           VALUES (?, ?, 'member', ?, ?)`,
          [
            wxData.openid,
            wxData.unionid || '',
            String(request.body?.nickname || '微信团员'),
            String(request.body?.avatarUrl || ''),
          ],
        );
        user = db.get<Record<string, unknown>>('SELECT * FROM users WHERE id = ?', [res.lastInsertRowid]);
        // Auto-follow default captain A for newly created WeChat members so homepage feed is ready
        if (user) {
          db.run(
            `INSERT OR IGNORE INTO captain_follows (follower_id, captain_id, visit_count)
             VALUES (?, 1, 1)`,
            [Number(user.id)],
          );
        }
      }

      const token = signToken({
        userId: Number(user?.id),
        role: String(user?.role || 'member'),
        openid: String(user?.openid || wxData.openid),
      });

      return ok({
        token,
        user: formatUser(user),
      });
    },
  );

  // List preset test accounts for dual-account switching (captain A / member B)
  app.get('/api/auth/test-accounts', async (_request, reply) => {
    if (!config.allowDevLogin) {
      return reply.code(403).send(fail(40301, '当前环境已关闭开发登录'));
    }
    const rows = db.all<Record<string, unknown>>(
      `SELECT id, role, nickname, avatar_url, phone, real_name, shop_name
       FROM users
       WHERE status = 1 AND phone != ''
       ORDER BY CASE role WHEN 'captain' THEN 0 WHEN 'member' THEN 1 ELSE 2 END, id ASC
       LIMIT 20`,
    );
    const list = rows.map((u) => {
      const role = String(u.role || 'member');
      const roleLabel = role === 'captain' ? '团长号' : role === 'member' ? '团员号' : role;
      return {
        ...formatUser(u),
        label: `${roleLabel} · ${String(u.nickname || u.phone)}`,
      };
    });
    return ok({ list, total: list.length });
  });

  // PC / QA dev login & multi-account switching (disabled when ALLOW_DEV_LOGIN=false)
  app.post<{ Body: { userId?: number; phone?: string; role?: string; nickname?: string } }>(
    '/api/auth/dev-login',
    async (request, reply) => {
      if (!config.allowDevLogin) {
        return reply.code(403).send(fail(40301, '当前环境已关闭开发登录'));
      }
      const b = request.body || {};
      let user: Record<string, unknown> | undefined;

      if (b.userId !== undefined && Number(b.userId) > 0) {
        user = db.get<Record<string, unknown>>('SELECT * FROM users WHERE id = ?', [Number(b.userId)]);
        if (!user) {
          return reply.code(404).send(fail(40401, '测试账号不存在'));
        }
      } else {
        const reqRole = String(b.role || '').trim();
        const defaultPhone = reqRole === 'member' ? '13900139001' : '13800138000';
        const phone = String(b.phone || defaultPhone).trim();
        user = db.get<Record<string, unknown>>('SELECT * FROM users WHERE phone = ?', [phone]);
        if (!user) {
          const role = reqRole || 'captain';
          const nickname = String(b.nickname || '').trim() || `用户${phone.slice(-4)}`;
          const res = db.run(
            `INSERT INTO users (openid, role, nickname, phone) VALUES (?, ?, ?, ?)`,
            [`dev_${phone}`, role, nickname, phone],
          );
          user = db.get<Record<string, unknown>>('SELECT * FROM users WHERE id = ?', [res.lastInsertRowid]);
          if (user && role === 'member') {
            db.run(
              `INSERT OR IGNORE INTO captain_follows (follower_id, captain_id, visit_count)
               VALUES (?, 1, 1)`,
              [Number(user.id)],
            );
          }
        }
      }

      const token = signToken({
        userId: Number(user?.id),
        role: String(user?.role || 'captain'),
        openid: String(user?.openid || ''),
      });
      return ok({
        token,
        user: formatUser(user),
      });
    },
  );

  app.get('/api/auth/me', { preHandler: requireAuth }, async (request, reply) => {
    const user = db.get<Record<string, unknown>>('SELECT * FROM users WHERE id = ?', [
      request.authUser!.userId,
    ]);
    if (!user) {
      return reply.code(404).send(fail(40401, '用户不存在'));
    }
    return ok({ ...formatUser(user), ...captainStatusView(db, Number(user.id)) });
  });

  app.post('/api/auth/logout', { preHandler: requireAuth }, async (request) => {
    const token = extractToken(request);
    let exp: number | undefined;
    const decoded = jwt.decode(token) as { exp?: number } | null;
    if (decoded && typeof decoded.exp === 'number') exp = decoded.exp;
    revokeAuthToken(db, token, request.authUser!.userId, exp);
    return ok({ logged_out: true });
  });

  app.put<{
    Body: {
      nickname?: string;
      avatarUrl?: string;
      avatar_url?: string;
      phone?: string;
      realName?: string;
      real_name?: string;
      shopName?: string;
      shop_name?: string;
    };
  }>('/api/auth/profile', { preHandler: requireAuth }, async (request, reply) => {
    const userId = request.authUser!.userId;
    const existing = db.get<Record<string, unknown>>('SELECT * FROM users WHERE id = ?', [userId]);
    if (!existing) {
      return reply.code(404).send(fail(40401, '用户不存在'));
    }

    const b = request.body || {};
    const nickname =
      b.nickname !== undefined ? String(b.nickname).trim() : String(existing.nickname || '');
    const avatarUrl =
      b.avatarUrl !== undefined || b.avatar_url !== undefined
        ? String(b.avatarUrl ?? b.avatar_url ?? '').trim()
        : String(existing.avatar_url || '');
    const phone =
      b.phone !== undefined ? String(b.phone).trim() : String(existing.phone || '');
    const realName =
      b.realName !== undefined || b.real_name !== undefined
        ? String(b.realName ?? b.real_name ?? '').trim()
        : String(existing.real_name || '');
    const shopName =
      b.shopName !== undefined || b.shop_name !== undefined
        ? String(b.shopName ?? b.shop_name ?? '').trim()
        : String(existing.shop_name || '');

    if (!nickname) {
      return reply.code(400).send(fail(40015, '昵称不能为空'));
    }

    db.run(
      `UPDATE users
       SET nickname = ?, avatar_url = ?, phone = ?, real_name = ?, shop_name = ?, updated_at = datetime('now')
       WHERE id = ?`,
      [nickname, avatarUrl, phone, realName, shopName, userId],
    );
    const updated = db.get<Record<string, unknown>>('SELECT * FROM users WHERE id = ?', [userId]);
    return ok(formatUser(updated));
  });
}