import type { FastifyInstance } from 'fastify';
import { config } from '../config.js';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth, signToken } from '../middleware/auth.js';
import { fail, ok } from '../utils/response.js';

interface WxSessionResp {
  openid?: string;
  session_key?: string;
  unionid?: string;
  errcode?: number;
  errmsg?: string;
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
      }

      const token = signToken({
        userId: Number(user?.id),
        role: String(user?.role || 'member'),
        openid: String(user?.openid || wxData.openid),
      });

      return ok({
        token,
        user: {
          id: Number(user?.id),
          role: user?.role,
          nickname: user?.nickname,
          avatarUrl: user?.avatar_url,
          phone: user?.phone,
          realName: user?.real_name,
          shopName: user?.shop_name,
        },
      });
    },
  );

  // PC / QA dev login (disabled when ALLOW_DEV_LOGIN=false)
  app.post<{ Body: { phone?: string; role?: string } }>(
    '/api/auth/dev-login',
    async (request, reply) => {
      if (!config.allowDevLogin) {
        return reply.code(403).send(fail(40301, '当前环境已关闭开发登录'));
      }
      const phone = String(request.body?.phone || '13800138000').trim();
      let user = db.get<Record<string, unknown>>('SELECT * FROM users WHERE phone = ?', [phone]);
      if (!user) {
        const role = String(request.body?.role || 'captain');
        const res = db.run(
          `INSERT INTO users (openid, role, nickname, phone) VALUES (?, ?, ?, ?)`,
          [`dev_${phone}`, role, `用户${phone.slice(-4)}`, phone],
        );
        user = db.get<Record<string, unknown>>('SELECT * FROM users WHERE id = ?', [res.lastInsertRowid]);
      }
      const token = signToken({
        userId: Number(user?.id),
        role: String(user?.role || 'captain'),
        openid: String(user?.openid || ''),
      });
      return ok({
        token,
        user: {
          id: Number(user?.id),
          role: user?.role,
          nickname: user?.nickname,
          avatarUrl: user?.avatar_url,
          phone: user?.phone,
          realName: user?.real_name,
          shopName: user?.shop_name,
        },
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
    return ok({
      id: Number(user.id),
      role: user.role,
      nickname: user.nickname,
      avatarUrl: user.avatar_url,
      phone: user.phone,
      realName: user.real_name,
      shopName: user.shop_name,
    });
  });
}
