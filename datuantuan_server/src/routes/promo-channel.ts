import crypto from 'node:crypto';
import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth, requireCaptain } from '../middleware/auth.js';
import { resolvePlatformActor } from '../middleware/platform-rbac.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

type Row = Record<string, unknown>;

const PUBLIC_ORIGIN = (process.env.PUBLIC_ORIGIN || 'https://pf.ntmanong.cn').replace(/\/+$/, '');

function isPlatformOrAdmin(db: DatabaseClient, request: FastifyRequest): boolean {
  return (
    request.authUser?.role === 'admin' ||
    Boolean(request.authUser && resolvePlatformActor(db, request.authUser))
  );
}

function genShortCode(prefix: string): string {
  return `${prefix}${crypto.randomBytes(4).toString('hex')}`;
}

function buildPromoMiniPath(targetType: string, targetId: number, captainId: number, code: string): string {
  switch (targetType) {
    case 'activity':
      return `/pages/activityDetail/index?id=${targetId}&captainId=${captainId}&promo=${code}`;
    case 'goods':
      return `/pages/goodsDetail/index?id=${targetId}&captainId=${captainId}&promo=${code}`;
    case 'resell_invite':
      return `/packageToB/pages/captainManage/index?supplyCaptainId=${captainId}&promo=${code}`;
    case 'home':
    default:
      return `/pages/index/index?captainId=${captainId}&promo=${code}`;
  }
}

function formatPromoLink(row: Row) {
  return {
    id: Number(row.id),
    captain_id: Number(row.captain_id),
    code: String(row.code || ''),
    title: String(row.title || ''),
    target_type: String(row.target_type || ''),
    target_id: Number(row.target_id || 0),
    mini_path: String(row.mini_path || ''),
    share_url: String(row.share_url || ''),
    click_count: Number(row.click_count || 0),
    status: Number(row.status ?? 1),
    created_at: String(row.created_at || ''),
    updated_at: String(row.updated_at || ''),
  };
}

function formatChannelCode(row: Row) {
  return {
    id: Number(row.id),
    captain_id: Number(row.captain_id),
    code: String(row.code || ''),
    name: String(row.name || ''),
    channel_tag: String(row.channel_tag || ''),
    mini_path: String(row.mini_path || ''),
    share_url: String(row.share_url || ''),
    scan_count: Number(row.scan_count || 0),
    subscribe_count: Number(row.subscribe_count || 0),
    status: Number(row.status ?? 1),
    created_at: String(row.created_at || ''),
    updated_at: String(row.updated_at || ''),
  };
}

export function registerPromoChannelRoutes(app: FastifyInstance, db: DatabaseClient): void {
  // ===== 1. 推广链接（按 captain_id 严格隔离） =====
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/promo-links',
    { preHandler: requireCaptain },
    async (request) => {
      const uid = request.authUser!.userId;
      const isAdmin = isPlatformOrAdmin(db, request);
      const qCaptain = Number(request.query.captainId ?? request.query.captain_id);
      const captainId = isAdmin && Number.isInteger(qCaptain) && qCaptain > 0 ? qCaptain : uid;
      const { page, pageSize, offset } = parsePageParams(request.query);

      const total = Number(
        db.get<{ c: number }>('SELECT COUNT(*) AS c FROM promo_links WHERE captain_id = ?', [captainId])?.c ?? 0,
      );
      const rows = db.all<Row>(
        'SELECT * FROM promo_links WHERE captain_id = ? ORDER BY id DESC LIMIT ? OFFSET ?',
        [captainId, pageSize, offset],
      );
      return ok({ page, pageSize, total, list: rows.map(formatPromoLink) });
    },
  );

  app.post<{ Body: Record<string, unknown> }>(
    '/api/promo-links',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const uid = request.authUser!.userId;
      const body = request.body || {};
      const targetType = String(body.targetType ?? body.target_type ?? 'home').trim();
      if (!['activity', 'goods', 'home', 'resell_invite'].includes(targetType)) {
        return reply.code(400).send(fail(40087, '推广类型仅支持 activity / goods / home / resell_invite'));
      }
      const targetId = Number(body.targetId ?? body.target_id ?? 0);
      if ((targetType === 'activity' || targetType === 'goods') && (!Number.isInteger(targetId) || targetId <= 0)) {
        return reply.code(400).send(fail(40088, '活动或商品推广链接须提供有效的 targetId'));
      }
      const safeTargetId = Number.isInteger(targetId) && targetId > 0 ? targetId : 0;

      let title = String(body.title || '').trim();
      if (!title && targetType === 'activity' && safeTargetId > 0) {
        title = String(db.get<Row>('SELECT title FROM activities WHERE id = ?', [safeTargetId])?.title || '');
      } else if (!title && targetType === 'goods' && safeTargetId > 0) {
        title = String(db.get<Row>('SELECT title FROM goods WHERE id = ?', [safeTargetId])?.title || '');
      }
      if (!title) {
        const defaultTitles: Record<string, string> = {
          activity: '活动推广链接',
          goods: '商品推广链接',
          home: '团长主页推广链接',
          resell_invite: '帮卖邀请链接',
        };
        title = defaultTitles[targetType] || '推广链接';
      }

      const code = genShortCode('p');
      const miniPath = buildPromoMiniPath(targetType, safeTargetId, uid, code);
      const shareUrl = `${PUBLIC_ORIGIN}/p/${code}`;

      const res = db.run(
        `INSERT INTO promo_links (captain_id, code, title, target_type, target_id, mini_path, share_url, click_count, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, 0, 1)`,
        [uid, code, title.slice(0, 100), targetType, safeTargetId, miniPath, shareUrl],
      );
      const created = db.get<Row>('SELECT * FROM promo_links WHERE id = ?', [res.lastInsertRowid])!;
      return ok(formatPromoLink(created));
    },
  );

  app.delete<{ Params: { id: string } }>(
    '/api/promo-links/:id',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const uid = request.authUser!.userId;
      const isAdmin = isPlatformOrAdmin(db, request);
      const id = Number(request.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return reply.code(400).send(fail(40089, '无效的推广链接 ID'));
      }
      const existing = db.get<Row>('SELECT id, captain_id FROM promo_links WHERE id = ?', [id]);
      if (!existing) {
        return reply.code(404).send(fail(40483, '推广链接不存在'));
      }
      if (!isAdmin && Number(existing.captain_id) !== uid) {
        return reply.code(403).send(fail(40383, '无权删除其他团长的推广链接'));
      }
      db.run('DELETE FROM promo_links WHERE id = ?', [id]);
      return ok({ deleted: true, id });
    },
  );

  // 解析推广链接并累加点击数（支持公开落地页或小程序端解析）
  app.get<{ Params: { code: string } }>(
    '/api/promo-links/resolve/:code',
    async (request, reply) => {
      const code = String(request.params.code || '').trim();
      if (!code || code.length > 64) {
        return reply.code(400).send(fail(40090, '无效的推广码'));
      }
      const row = db.get<Row>('SELECT * FROM promo_links WHERE code = ? AND status = 1', [code]);
      if (!row) {
        return reply.code(404).send(fail(40483, '推广链接不存在或已失效'));
      }
      db.run(
        "UPDATE promo_links SET click_count = click_count + 1, updated_at = datetime('now') WHERE id = ?",
        [Number(row.id)],
      );
      const updated = db.get<Row>('SELECT * FROM promo_links WHERE id = ?', [Number(row.id)])!;
      return ok(formatPromoLink(updated));
    },
  );

  // ===== 2. 渠道订阅码（按 captain_id 严格隔离） =====
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/channel-codes',
    { preHandler: requireCaptain },
    async (request) => {
      const uid = request.authUser!.userId;
      const isAdmin = isPlatformOrAdmin(db, request);
      const qCaptain = Number(request.query.captainId ?? request.query.captain_id);
      const captainId = isAdmin && Number.isInteger(qCaptain) && qCaptain > 0 ? qCaptain : uid;
      const { page, pageSize, offset } = parsePageParams(request.query);

      const total = Number(
        db.get<{ c: number }>('SELECT COUNT(*) AS c FROM channel_subscribe_codes WHERE captain_id = ?', [captainId])?.c ?? 0,
      );
      const rows = db.all<Row>(
        'SELECT * FROM channel_subscribe_codes WHERE captain_id = ? ORDER BY id DESC LIMIT ? OFFSET ?',
        [captainId, pageSize, offset],
      );
      return ok({ page, pageSize, total, list: rows.map(formatChannelCode) });
    },
  );

  app.post<{ Body: Record<string, unknown> }>(
    '/api/channel-codes',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const uid = request.authUser!.userId;
      const body = request.body || {};
      const name = String(body.name || body.title || '').trim();
      if (!name || name.length > 60) {
        return reply.code(400).send(fail(40091, '渠道名称须为 1~60 字'));
      }
      const channelTag = String(body.channelTag ?? body.channel_tag ?? '').trim().slice(0, 40);
      const code = genShortCode('c');
      const miniPath = `/pages/index/index?captainId=${uid}&channelCode=${code}`;
      const shareUrl = `${PUBLIC_ORIGIN}/c/${code}`;

      const res = db.run(
        `INSERT INTO channel_subscribe_codes (captain_id, code, name, channel_tag, mini_path, share_url, scan_count, subscribe_count, status)
         VALUES (?, ?, ?, ?, ?, ?, 0, 0, 1)`,
        [uid, code, name, channelTag, miniPath, shareUrl],
      );
      const created = db.get<Row>('SELECT * FROM channel_subscribe_codes WHERE id = ?', [res.lastInsertRowid])!;
      return ok(formatChannelCode(created));
    },
  );

  app.delete<{ Params: { id: string } }>(
    '/api/channel-codes/:id',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const uid = request.authUser!.userId;
      const isAdmin = isPlatformOrAdmin(db, request);
      const id = Number(request.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return reply.code(400).send(fail(40092, '无效的渠道订阅码 ID'));
      }
      const existing = db.get<Row>('SELECT id, captain_id FROM channel_subscribe_codes WHERE id = ?', [id]);
      if (!existing) {
        return reply.code(404).send(fail(40484, '渠道订阅码不存在'));
      }
      if (!isAdmin && Number(existing.captain_id) !== uid) {
        return reply.code(403).send(fail(40384, '无权删除其他团长的渠道订阅码'));
      }
      db.run('DELETE FROM channel_subscribe_codes WHERE id = ?', [id]);
      return ok({ deleted: true, id });
    },
  );

  // 扫码归因计数 + 自动关注该团长（同用户重复扫同一渠道码 scan_count+1，subscribe_count 幂等不重复累加）
  app.post<{ Params: { code: string } }>(
    '/api/channel-codes/:code/subscribe',
    { preHandler: requireAuth },
    async (request, reply) => {
      const uid = request.authUser!.userId;
      const code = String(request.params.code || '').trim();
      if (!code || code.length > 64) {
        return reply.code(400).send(fail(40093, '无效的渠道订阅码'));
      }
      const channel = db.get<Row>(
        'SELECT * FROM channel_subscribe_codes WHERE code = ? AND status = 1',
        [code],
      );
      if (!channel) {
        return reply.code(404).send(fail(40484, '渠道订阅码不存在或已失效'));
      }

      const channelId = Number(channel.id);
      const captainId = Number(channel.captain_id);

      const out = db.transaction(() => {
        db.run(
          "UPDATE channel_subscribe_codes SET scan_count = scan_count + 1, updated_at = datetime('now') WHERE id = ?",
          [channelId],
        );

        let newlySubscribed = false;
        const ev = db.run(
          `INSERT OR IGNORE INTO channel_subscribe_events (channel_code_id, captain_id, user_id)
           VALUES (?, ?, ?)`,
          [channelId, captainId, uid],
        );
        if (ev.changes > 0) {
          newlySubscribed = true;
          db.run(
            "UPDATE channel_subscribe_codes SET subscribe_count = subscribe_count + 1, updated_at = datetime('now') WHERE id = ?",
            [channelId],
          );
        }

        // 自动关注该团长（若非团长本人）
        let followed = false;
        if (uid !== captainId) {
          const existingFollow = db.get<{ id: number }>(
            'SELECT id FROM captain_follows WHERE follower_id = ? AND captain_id = ?',
            [uid, captainId],
          );
          if (existingFollow) {
            db.run(
              "UPDATE captain_follows SET visit_count = visit_count + 1, last_visit_at = datetime('now') WHERE id = ?",
              [existingFollow.id],
            );
          } else {
            db.run(
              "INSERT INTO captain_follows (follower_id, captain_id, visit_count, last_visit_at) VALUES (?, ?, 1, datetime('now'))",
              [uid, captainId],
            );
          }
          followed = true;
        }

        const updated = db.get<Row>('SELECT * FROM channel_subscribe_codes WHERE id = ?', [channelId])!;
        return {
          channel: formatChannelCode(updated),
          captain_id: captainId,
          followed,
          newly_subscribed: newlySubscribed,
        };
      });

      return ok(out);
    },
  );
}
