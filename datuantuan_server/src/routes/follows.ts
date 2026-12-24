import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { extractToken, requireAuth, type AuthUser } from '../middleware/auth.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

function getOptionalAuthUser(request: FastifyRequest): AuthUser | null {
  const rawToken = extractToken(request);
  if (!rawToken) return null;
  try {
    return jwt.verify(rawToken, config.jwtSecret) as AuthUser;
  } catch {
    return null;
  }
}

interface FollowedCaptainRow {
  captain_id: number;
  nickname: string;
  shop_name: string;
  avatar_url: string;
  phone: string;
  visit_count: number;
  last_visit_at: string;
  followed_at: string;
  activity_count: number;
  latest_activity_id: number | null;
  latest_activity_title: string | null;
  latest_activity_at: string | null;
}

interface FeedActivityRow {
  id: number;
  captain_id: number;
  title: string;
  description: string;
  cover_url: string;
  status: number;
  start_time: string;
  end_time: string;
  order_count: number;
  gmv_fen: number;
  created_at: string;
  updated_at: string;
  captain_nickname: string;
  captain_shop_name: string;
  captain_avatar_url: string;
}

export function registerFollowRoutes(app: FastifyInstance, db: DatabaseClient): void {
  // 1. 常看团长 / 已关注团长列表
  app.get<{ Querystring: { followerId?: string; limit?: string } }>(
    '/api/follows/captains',
    async (request) => {
      const authUser = getOptionalAuthUser(request);
      const followerId = authUser
        ? authUser.userId
        : Number(request.query.followerId || 2);
      const limit = Math.min(50, Math.max(1, Number(request.query.limit || 20)));

      const rows = db.all<FollowedCaptainRow>(
        `SELECT
           cf.captain_id,
           u.nickname,
           u.shop_name,
           u.avatar_url,
           u.phone,
           cf.visit_count,
           cf.last_visit_at,
           cf.created_at AS followed_at,
           COALESCE(act.activity_count, 0) AS activity_count,
           act.latest_activity_id,
           act.latest_activity_title,
           act.latest_activity_at
         FROM captain_follows cf
         INNER JOIN users u ON u.id = cf.captain_id AND u.status = 1
         LEFT JOIN (
           SELECT
             a.captain_id,
             COUNT(*) AS activity_count,
             MAX(a.id) AS latest_activity_id,
             (SELECT a2.title FROM activities a2 WHERE a2.captain_id = a.captain_id ORDER BY a2.id DESC LIMIT 1) AS latest_activity_title,
             MAX(a.created_at) AS latest_activity_at
           FROM activities a
           WHERE a.status != 3
           GROUP BY a.captain_id
         ) act ON act.captain_id = cf.captain_id
         WHERE cf.follower_id = ?
         ORDER BY cf.visit_count DESC, cf.last_visit_at DESC, cf.id DESC
         LIMIT ?`,
        [followerId, limit],
      );

      const list = rows.map((r) => ({
        captainId: Number(r.captain_id),
        userNo: `dtt-captain-${r.captain_id}`,
        nickname: r.nickname || '大团团团长',
        shopName: r.shop_name || r.nickname || '大团团精选店',
        avatarUrl: r.avatar_url || '',
        phone: r.phone || '',
        visitCount: Number(r.visit_count || 0),
        lastVisitAt: r.last_visit_at,
        followedAt: r.followed_at,
        activityCount: Number(r.activity_count || 0),
        latestActivityId: r.latest_activity_id ? Number(r.latest_activity_id) : null,
        latestActivityTitle: r.latest_activity_title || '',
        latestActivityAt: r.latest_activity_at || '',
        isFollowing: true,
      }));

      return ok({ followerId, total: list.length, list });
    },
  );

  // 2. 可关注的团长列表（含当前用户关注状态）
  app.get('/api/follows/discover', async (request) => {
    const authUser = getOptionalAuthUser(request);
    const followerId = authUser ? authUser.userId : 0;

    const rows = db.all<{
      id: number;
      nickname: string;
      shop_name: string;
      avatar_url: string;
      phone: string;
      activity_count: number;
      follower_count: number;
      is_following: number;
    }>(
      `SELECT
         u.id,
         u.nickname,
         u.shop_name,
         u.avatar_url,
         u.phone,
         (SELECT COUNT(*) FROM activities a WHERE a.captain_id = u.id AND a.status != 3) AS activity_count,
         (SELECT COUNT(*) FROM captain_follows cf2 WHERE cf2.captain_id = u.id) AS follower_count,
         CASE WHEN EXISTS (
           SELECT 1 FROM captain_follows cf WHERE cf.follower_id = ? AND cf.captain_id = u.id
         ) THEN 1 ELSE 0 END AS is_following
       FROM users u
       WHERE u.role = 'captain' AND u.status = 1
       ORDER BY u.id ASC`,
      [followerId],
    );

    const list = rows.map((r) => ({
      captainId: Number(r.id),
      userNo: `dtt-captain-${r.id}`,
      nickname: r.nickname || '大团团团长',
      shopName: r.shop_name || r.nickname || '大团团精选店',
      avatarUrl: r.avatar_url || '',
      phone: r.phone || '',
      activityCount: Number(r.activity_count || 0),
      followerCount: Number(r.follower_count || 0),
      isFollowing: Boolean(r.is_following),
    }));
    return ok({ total: list.length, list });
  });

  // 3. 关注团长
  app.post<{ Params: { captainId: string } }>(
    '/api/follows/:captainId',
    { preHandler: requireAuth },
    async (request, reply) => {
      const captainId = Number(request.params.captainId);
      if (!captainId || Number.isNaN(captainId)) {
        return reply.code(400).send(fail(40021, '团长 ID 非法'));
      }
      const captain = db.get<{ id: number; role: string; nickname: string }>(
        'SELECT id, role, nickname FROM users WHERE id = ? AND status = 1',
        [captainId],
      );
      if (!captain) {
        return reply.code(404).send(fail(40421, '团长账号不存在'));
      }
      const followerId = request.authUser!.userId;
      db.run(
        `INSERT INTO captain_follows (follower_id, captain_id, visit_count, last_visit_at)
         VALUES (?, ?, 1, datetime('now'))
         ON CONFLICT(follower_id, captain_id) DO UPDATE SET last_visit_at = datetime('now')`,
        [followerId, captainId],
      );
      const followerCount = Number(
        db.get<{ c: number }>('SELECT COUNT(*) AS c FROM captain_follows WHERE captain_id = ?', [captainId])?.c ?? 0,
      );
      return ok({ followerId, captainId, isFollowing: true, followerCount });
    },
  );

  // 4. 取消关注团长
  app.delete<{ Params: { captainId: string } }>(
    '/api/follows/:captainId',
    { preHandler: requireAuth },
    async (request, reply) => {
      const captainId = Number(request.params.captainId);
      if (!captainId || Number.isNaN(captainId)) {
        return reply.code(400).send(fail(40021, '团长 ID 非法'));
      }
      const followerId = request.authUser!.userId;
      db.run('DELETE FROM captain_follows WHERE follower_id = ? AND captain_id = ?', [followerId, captainId]);
      const followerCount = Number(
        db.get<{ c: number }>('SELECT COUNT(*) AS c FROM captain_follows WHERE captain_id = ?', [captainId])?.c ?? 0,
      );
      return ok({ followerId, captainId, isFollowing: false, followerCount });
    },
  );

  // 5. 记录访问常看团长（更新 visit_count 与 last_visit_at）
  app.post<{ Params: { captainId: string } }>(
    '/api/follows/:captainId/visit',
    { preHandler: requireAuth },
    async (request, reply) => {
      const captainId = Number(request.params.captainId);
      if (!captainId || Number.isNaN(captainId)) {
        return reply.code(400).send(fail(40021, '团长 ID 非法'));
      }
      const followerId = request.authUser!.userId;
      db.run(
        `UPDATE captain_follows
         SET visit_count = visit_count + 1, last_visit_at = datetime('now')
         WHERE follower_id = ? AND captain_id = ?`,
        [followerId, captainId],
      );
      return ok({ followerId, captainId, visited: true });
    },
  );

  // 6. 首页「全部 / 最新」已关注团长动态与开团流
  app.get<{ Querystring: Record<string, unknown> }>('/api/feeds/home', async (request) => {
    const authUser = getOptionalAuthUser(request);
    const { page, pageSize, offset } = parsePageParams(request.query);
    const tab = String(request.query.tab || 'all').trim(); // all | latest
    const filterCaptainId = Number(request.query.captainId || 0);

    const where: string[] = ['a.status != 3'];
    const params: SqlValue[] = [];

    let followedCaptainIds: number[] = [];
    if (filterCaptainId > 0) {
      where.push('a.captain_id = ?');
      params.push(filterCaptainId);
    } else if (authUser) {
      const followRows = db.all<{ captain_id: number }>(
        'SELECT captain_id FROM captain_follows WHERE follower_id = ?',
        [authUser.userId],
      );
      followedCaptainIds = followRows.map((r) => Number(r.captain_id));
      // If a captain views homepage, include their own published activities alongside followed captains
      if (authUser.role === 'captain' && !followedCaptainIds.includes(authUser.userId)) {
        followedCaptainIds.push(authUser.userId);
      }
      if (followedCaptainIds.length === 0) {
        return ok({
          tab,
          page,
          pageSize,
          total: 0,
          hasMore: false,
          followedCaptainCount: 0,
          list: [],
        });
      }
      const placeholders = followedCaptainIds.map(() => '?').join(', ');
      where.push(`a.captain_id IN (${placeholders})`);
      params.push(...followedCaptainIds);
    }

    const whereSql = where.join(' AND ');
    const orderSql = tab === 'latest' ? 'a.id DESC' : 'a.status ASC, a.id DESC';
    const total = Number(
      db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM activities a WHERE ${whereSql}`, params)?.c ?? 0,
    );
    const rows = db.all<FeedActivityRow>(
      `SELECT
         a.*,
         COALESCE(u.nickname, '大团团团长') AS captain_nickname,
         COALESCE(u.shop_name, u.nickname, '大团团精选店') AS captain_shop_name,
         COALESCE(u.avatar_url, '') AS captain_avatar_url
       FROM activities a
       LEFT JOIN users u ON u.id = a.captain_id
       WHERE ${whereSql}
       ORDER BY ${orderSql}
       LIMIT ? OFFSET ?`,
      [...params, pageSize, offset],
    );

    const list = rows.map((row) => {
      const goods = db.all<{
        goods_id: number;
        title: string;
        cover_url: string;
        price_fen: number;
        stock: number;
        sold_count: number;
      }>(
        `SELECT ag.goods_id, COALESCE(g.title, '') AS title, COALESCE(g.cover_url, '') AS cover_url,
                ag.price_fen, ag.stock, ag.sold_count
         FROM activity_goods ag
         LEFT JOIN goods g ON g.id = ag.goods_id
         WHERE ag.activity_id = ?
         ORDER BY ag.id ASC`,
        [row.id],
      );
      const prices = goods.map((g) => Number(g.price_fen || 0)).filter((p) => p > 0);
      return {
        ...row,
        min_price_fen: prices.length > 0 ? Math.min(...prices) : 0,
        max_price_fen: prices.length > 0 ? Math.max(...prices) : 0,
        goods,
      };
    });

    return ok({
      tab,
      page,
      pageSize,
      total,
      hasMore: page * pageSize < total,
      followedCaptainCount: followedCaptainIds.length,
      list,
    });
  });
}