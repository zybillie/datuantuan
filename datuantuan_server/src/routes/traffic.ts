import type { FastifyInstance } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth, requireCaptain } from '../middleware/auth.js';
import { ok, fail } from '../utils/response.js';

const ALLOWED_EVENTS = new Set(['view', 'share', 'click', 'order']);

function ensureDefaultTrafficTasks(db: DatabaseClient, captainId: number): void {
  const existing = db.get<{ cnt: number }>('SELECT COUNT(*) as cnt FROM traffic_tasks WHERE captain_id = ?', [captainId]);
  if ((existing?.cnt ?? 0) > 0) return;

  const defaults = [
    ['share_activity_3', '分享团购活动 3 次', '将进行中的团购活动分享到微信群或好友，提升进店曝光', 'share', 3, 30],
    ['attract_views_10', '活动累计浏览达 10 次', '通过海报或推广链接引导团员进入团购详情页', 'view', 10, 50],
    ['drive_clicks_5', '推广链接点击达 5 次', '创建推广链接并投放至社群，统计点击引流效果', 'click', 5, 40],
  ] as const;

  for (const [taskKey, title, description, metricType, targetCount, rewardPoints] of defaults) {
    db.run(
      `INSERT OR IGNORE INTO traffic_tasks
        (captain_id, task_key, title, description, metric_type, target_count, current_count, reward_points, status)
       VALUES (?, ?, ?, ?, ?, ?, 0, ?, 'active')`,
      [captainId, taskKey, title, description, metricType, targetCount, rewardPoints],
    );
  }
}

export function registerTrafficRoutes(app: FastifyInstance, db: DatabaseClient): void {
  // 团长查流量神器总览（严格按 captain_id 隔离）
  app.get('/api/traffic/overview', { preHandler: requireCaptain }, async (req, reply) => {
    const captainId = req.authUser!.userId;
    const q = req.query as { days?: string };
    const days = Math.min(90, Math.max(1, Number(q.days || 7) || 7));
    const modifier = `-${days} days`;

    const eventStats = db.get<{
      views: number;
      shares: number;
      clicks: number;
      orders: number;
      unique_visitors: number;
    }>(
      `SELECT
        SUM(CASE WHEN event_type = 'view' THEN 1 ELSE 0 END) as views,
        SUM(CASE WHEN event_type = 'share' THEN 1 ELSE 0 END) as shares,
        SUM(CASE WHEN event_type = 'click' THEN 1 ELSE 0 END) as clicks,
        SUM(CASE WHEN event_type = 'order' THEN 1 ELSE 0 END) as orders,
        COUNT(DISTINCT CASE WHEN visitor_id > 0 THEN visitor_id END) as unique_visitors
       FROM traffic_events
       WHERE captain_id = ? AND created_at >= datetime('now', ?)`,
      [captainId, modifier],
    );

    const orderStats = db.get<{ order_count: number; gmv_fen: number }>(
      `SELECT COUNT(*) as order_count, COALESCE(SUM(total_amount_fen), 0) as gmv_fen
       FROM orders
       WHERE captain_id = ? AND status IN (20, 30, 40) AND created_at >= datetime('now', ?)`,
      [captainId, modifier],
    );

    const promoStats = db.get<{ link_count: number; link_clicks: number }>(
      `SELECT COUNT(*) as link_count, COALESCE(SUM(click_count), 0) as link_clicks
       FROM promo_links
       WHERE captain_id = ?`,
      [captainId],
    );

    const channelStats = db.get<{ code_count: number; scan_count: number; subscribe_count: number }>(
      `SELECT COUNT(*) as code_count, COALESCE(SUM(scan_count), 0) as scan_count, COALESCE(SUM(subscribe_count), 0) as subscribe_count
       FROM channel_subscribe_codes
       WHERE captain_id = ?`,
      [captainId],
    );

    const views = Number(eventStats?.views ?? 0);
    const shares = Number(eventStats?.shares ?? 0);
    const clicks = Number(eventStats?.clicks ?? 0) + Number(promoStats?.link_clicks ?? 0);
    const paidOrders = Number(orderStats?.order_count ?? 0);
    const conversionBase = Math.max(views, clicks);
    const conversionRateBp = conversionBase > 0 ? Math.min(10000, Math.round((paidOrders * 10000) / conversionBase)) : 0;

    const topActivities = db.all<{
      activity_id: number;
      title: string;
      views: number;
      shares: number;
      clicks: number;
      order_count: number;
      gmv_fen: number;
    }>(
      `SELECT
        a.id as activity_id,
        a.title,
        COALESCE(SUM(CASE WHEN te.event_type = 'view' THEN 1 ELSE 0 END), 0) as views,
        COALESCE(SUM(CASE WHEN te.event_type = 'share' THEN 1 ELSE 0 END), 0) as shares,
        COALESCE(SUM(CASE WHEN te.event_type = 'click' THEN 1 ELSE 0 END), 0) as clicks,
        a.order_count,
        a.gmv_fen
       FROM activities a
       LEFT JOIN traffic_events te
         ON te.activity_id = a.id AND te.captain_id = a.captain_id AND te.created_at >= datetime('now', ?)
       WHERE a.captain_id = ?
       GROUP BY a.id
       ORDER BY views DESC, a.gmv_fen DESC, a.id DESC
       LIMIT 10`,
      [modifier, captainId],
    );

    const dailyTrend = db.all<{
      day: string;
      views: number;
      shares: number;
      clicks: number;
      orders: number;
    }>(
      `SELECT
        substr(created_at, 1, 10) as day,
        SUM(CASE WHEN event_type = 'view' THEN 1 ELSE 0 END) as views,
        SUM(CASE WHEN event_type = 'share' THEN 1 ELSE 0 END) as shares,
        SUM(CASE WHEN event_type = 'click' THEN 1 ELSE 0 END) as clicks,
        SUM(CASE WHEN event_type = 'order' THEN 1 ELSE 0 END) as orders
       FROM traffic_events
       WHERE captain_id = ? AND created_at >= datetime('now', ?)
       GROUP BY substr(created_at, 1, 10)
       ORDER BY day ASC`,
      [captainId, modifier],
    );

    return ok({
      days,
      views,
      shares,
      clicks,
      uniqueVisitors: Number(eventStats?.unique_visitors ?? 0),
      orderCount: paidOrders,
      gmvFen: Number(orderStats?.gmv_fen ?? 0),
      conversionRateBp,
      promoLinks: {
        count: Number(promoStats?.link_count ?? 0),
        clicks: Number(promoStats?.link_clicks ?? 0),
      },
      channelCodes: {
        count: Number(channelStats?.code_count ?? 0),
        scans: Number(channelStats?.scan_count ?? 0),
        subscribes: Number(channelStats?.subscribe_count ?? 0),
      },
      topActivities,
      dailyTrend,
    });
  });

  // 上报流量事件（浏览 / 分享 / 点击 / 下单转化），并自动推进匹配的流量任务进度
  app.post('/api/traffic/events', { preHandler: requireAuth }, async (req, reply) => {
    const body = (req.body || {}) as {
      captainId?: number;
      activityId?: number;
      goodsId?: number;
      eventType?: string;
      channel?: string;
      orderId?: number;
      amountFen?: number;
    };

    const eventType = String(body.eventType || '').trim();
    if (!ALLOWED_EVENTS.has(eventType)) {
      return reply.code(400).send(fail(40001, 'eventType 仅支持 view / share / click / order'));
    }

    const activityId = Number(body.activityId || 0);
    const goodsId = Number(body.goodsId || 0);
    let captainId = Number(body.captainId || 0);

    if (!captainId && activityId > 0) {
      const act = db.get<{ captain_id: number }>('SELECT captain_id FROM activities WHERE id = ?', [activityId]);
      if (act) captainId = act.captain_id;
    }
    if (!captainId && goodsId > 0) {
      const g = db.get<{ captain_id: number }>('SELECT captain_id FROM goods WHERE id = ?', [goodsId]);
      if (g) captainId = g.captain_id;
    }
    if (!captainId) {
      captainId = req.authUser!.userId;
    }

    const channel = String(body.channel || 'direct').trim().slice(0, 64) || 'direct';
    const orderId = Math.max(0, Math.floor(Number(body.orderId || 0)));
    const amountFen = Math.max(0, Math.floor(Number(body.amountFen || 0)));

    const res = db.transaction(() => {
      ensureDefaultTrafficTasks(db, captainId);
      const inserted = db.run(
        `INSERT INTO traffic_events
          (captain_id, activity_id, goods_id, visitor_id, event_type, channel, order_id, amount_fen)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [captainId, activityId > 0 ? activityId : 0, goodsId > 0 ? goodsId : 0, req.authUser!.userId, eventType, channel, orderId, amountFen],
      );

      // 推进该团长对应 metric_type 的进行中任务
      db.run(
        `UPDATE traffic_tasks
         SET current_count = MIN(target_count, current_count + 1),
             status = CASE WHEN current_count + 1 >= target_count THEN 'completed' ELSE status END,
             updated_at = datetime('now')
         WHERE captain_id = ? AND metric_type = ? AND status = 'active'`,
        [captainId, eventType],
      );

      return db.get('SELECT * FROM traffic_events WHERE id = ?', [inserted.lastInsertRowid]);
    });

    return ok(res);
  });

  // 团长查流量任务列表（首次自动初始化默认引流任务）
  app.get('/api/traffic/tasks', { preHandler: requireCaptain }, async (req, reply) => {
    const captainId = req.authUser!.userId;
    ensureDefaultTrafficTasks(db, captainId);
    const list = db.all(
      'SELECT * FROM traffic_tasks WHERE captain_id = ? ORDER BY CASE status WHEN "completed" THEN 0 WHEN "active" THEN 1 ELSE 2 END, id ASC',
      [captainId],
    );
    return ok({ list, total: list.length });
  });

  // 团长创建自定义引流任务
  app.post('/api/traffic/tasks', { preHandler: requireCaptain }, async (req, reply) => {
    const captainId = req.authUser!.userId;
    const body = (req.body || {}) as {
      title?: string;
      description?: string;
      metricType?: string;
      targetCount?: number;
      rewardPoints?: number;
    };
    const title = String(body.title || '').trim();
    if (!title || title.length > 80) {
      return reply.code(400).send(fail(40001, '任务标题不能为空且不超过 80 字'));
    }
    const metricType = String(body.metricType || 'share').trim();
    if (!ALLOWED_EVENTS.has(metricType)) {
      return reply.code(400).send(fail(40001, 'metricType 仅支持 view / share / click / order'));
    }
    const targetCount = Math.floor(Number(body.targetCount || 0));
    if (!Number.isInteger(targetCount) || targetCount < 1 || targetCount > 100000) {
      return reply.code(400).send(fail(40001, 'targetCount 需为 1~100000 的整数'));
    }
    const rewardPoints = Math.max(0, Math.min(100000, Math.floor(Number(body.rewardPoints || 0))));
    const taskKey = `custom_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    const inserted = db.run(
      `INSERT INTO traffic_tasks
        (captain_id, task_key, title, description, metric_type, target_count, current_count, reward_points, status)
       VALUES (?, ?, ?, ?, ?, ?, 0, ?, 'active')`,
      [captainId, taskKey, title, String(body.description || '').trim().slice(0, 200), metricType, targetCount, rewardPoints],
    );
    const created = db.get('SELECT * FROM traffic_tasks WHERE id = ?', [inserted.lastInsertRowid]);
    return ok(created);
  });

  // 团长领取已完成的引流任务奖励（严格按 captain_id 隔离，防重复领取 409）
  app.post('/api/traffic/tasks/:id/claim', { preHandler: requireCaptain }, async (req, reply) => {
    const captainId = req.authUser!.userId;
    const id = Number((req.params as { id: string }).id);
    if (!Number.isInteger(id) || id <= 0) {
      return reply.code(400).send(fail(40001, '无效的任务 ID'));
    }

    const task = db.get<{
      id: number;
      captain_id: number;
      target_count: number;
      current_count: number;
      reward_points: number;
      status: string;
    }>('SELECT * FROM traffic_tasks WHERE id = ?', [id]);
    if (!task) return reply.code(404).send(fail(40401, '任务不存在'));
    if (task.captain_id !== captainId) return reply.code(403).send(fail(40301, '无权操作他人引流任务'));
    if (task.status === 'claimed') return reply.code(409).send(fail(40901, '该任务奖励已领取，不可重复领取'));
    if (task.current_count < task.target_count) {
      return reply.code(409).send(fail(40902, '任务尚未达成目标次数，暂不可领取'));
    }

    const updated = db.transaction(() => {
      const ch = db.run(
        `UPDATE traffic_tasks
         SET status = 'claimed', claimed_at = datetime('now'), updated_at = datetime('now')
         WHERE id = ? AND captain_id = ? AND status != 'claimed' AND current_count >= target_count`,
        [id, captainId],
      );
      if (ch.changes === 0) return null;
      return db.get('SELECT * FROM traffic_tasks WHERE id = ?', [id]);
    });

    if (!updated) return reply.code(409).send(fail(40901, '该任务奖励已领取'));
    return ok(updated);
  });
}
