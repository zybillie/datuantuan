import type { FastifyInstance } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireCaptain } from '../middleware/auth.js';
import { fail, ok } from '../utils/response.js';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const PAID_SQL = 'status NOT IN (10, 50)';
const ORDER_SCOPE_SQL = '(captain_id = ? OR supply_captain_id = ? OR resell_captain_id = ?)';

const UNAVAILABLE_METRICS = [
  'genderPortrait',
  'agePortrait',
  'vipUpgradeCount',
  'pointsDiscountFen',
  'wheelDiscountFen',
  'boostDiscountFen',
  'newFirstDiscountFen',
  'multiDiscountFen',
] as const;

interface DateRange {
  startDate: string;
  endDate: string;
}

function n(value: unknown): number {
  const x = Number(value ?? 0);
  return Number.isFinite(x) ? x : 0;
}

function yuanText(fen: number): string {
  return (fen / 100).toFixed(2);
}

function ratioText(part: number, total: number): string {
  if (total <= 0) return '0.00%';
  return `${((part * 100) / total).toFixed(2)}%`;
}

function isDate(value: string): boolean {
  if (!DATE_RE.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function addDays(date: string, days: number): string {
  const [y, m, d] = date.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

function listDates(startDate: string, endDate: string): string[] {
  const out: string[] = [];
  let cur = startDate;
  while (cur <= endDate && out.length < 366) {
    out.push(cur);
    cur = addDays(cur, 1);
  }
  return out;
}

function utcToday(): string {
  return new Date().toISOString().slice(0, 10);
}

function parseRange(query: Record<string, unknown>): DateRange | { error: string } {
  const startDate = String(query.startDate || '').trim() || utcToday();
  const endDate = String(query.endDate || '').trim() || startDate;
  if (!isDate(startDate) || !isDate(endDate)) {
    return { error: 'startDate / endDate 须为 YYYY-MM-DD' };
  }
  if (startDate > endDate) {
    return { error: 'startDate 不能晚于 endDate' };
  }
  if (listDates(startDate, endDate).length > 366) {
    return { error: '统计区间不能超过 366 天' };
  }
  return { startDate, endDate };
}

function orderScopeParams(captainId: number): SqlValue[] {
  return [captainId, captainId, captainId];
}

function paidOrderWhere(range: DateRange): { sql: string; params: SqlValue[] } {
  return {
    sql: `${ORDER_SCOPE_SQL} AND ${PAID_SQL} AND substr(created_at, 1, 10) >= ? AND substr(created_at, 1, 10) <= ?`,
    params: [],
  };
}

function fillSeries(
  labels: string[],
  rows: Array<{ bucket: string; value: number }>,
): number[] {
  const map = new Map(rows.map((r) => [r.bucket, n(r.value)]));
  return labels.map((label) => map.get(label) ?? 0);
}

function seriesLabels(range: DateRange): { granularity: 'hour' | 'day'; labels: string[]; bucketSql: string } {
  if (range.startDate === range.endDate) {
    return {
      granularity: 'hour',
      labels: Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`),
      bucketSql: `substr(created_at, 12, 2) || ':00'`,
    };
  }
  return {
    granularity: 'day',
    labels: listDates(range.startDate, range.endDate),
    bucketSql: 'substr(created_at, 1, 10)',
  };
}

function firstOrderDaySql(): string {
  return `SELECT buyer_id, MIN(substr(created_at, 1, 10)) AS first_day
          FROM orders
          WHERE ${ORDER_SCOPE_SQL} AND ${PAID_SQL}
          GROUP BY buyer_id`;
}

export function registerDataCenterRoutes(app: FastifyInstance, db: DatabaseClient): void {
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/stats/data-center',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const captainId = Number(request.authUser!.userId);
      const parsed = parseRange(request.query);
      if ('error' in parsed) {
        return reply.code(400).send(fail(40001, parsed.error));
      }
      const range = parsed;
      const scope = orderScopeParams(captainId);
      const paid = paidOrderWhere(range);
      const paidParams = [...scope, range.startDate, range.endDate];
      const { granularity, labels, bucketSql } = seriesLabels(range);

      const orderAgg = db.get<{
        order_count: number;
        gmv_fen: number;
        refund_fen: number;
        refund_orders: number;
        buyer_count: number;
        pending_ship: number;
        shipped: number;
        completed: number;
      }>(
        `SELECT
           COUNT(*) AS order_count,
           COALESCE(SUM(paid_amount_fen), 0) AS gmv_fen,
           COALESCE(SUM(refund_amount_fen), 0) AS refund_fen,
           COALESCE(SUM(CASE WHEN refund_amount_fen > 0 OR status = 60 THEN 1 ELSE 0 END), 0) AS refund_orders,
           COUNT(DISTINCT buyer_id) AS buyer_count,
           COALESCE(SUM(CASE WHEN status = 20 THEN 1 ELSE 0 END), 0) AS pending_ship,
           COALESCE(SUM(CASE WHEN status = 30 THEN 1 ELSE 0 END), 0) AS shipped,
           COALESCE(SUM(CASE WHEN status = 40 THEN 1 ELSE 0 END), 0) AS completed
         FROM orders
         WHERE ${paid.sql}`,
        paidParams,
      );

      const gmvFen = n(orderAgg?.gmv_fen);
      const refundFen = n(orderAgg?.refund_fen);
      const orderCount = n(orderAgg?.order_count);
      const buyerCount = n(orderAgg?.buyer_count);
      const refundOrders = n(orderAgg?.refund_orders);

      const selfSellFen = n(
        db.get<{ v: number }>(
          `SELECT COALESCE(SUM(paid_amount_fen - refund_amount_fen), 0) AS v
           FROM orders
           WHERE ${paid.sql} AND captain_id = ? AND COALESCE(resell_captain_id, 0) = 0`,
          [...paidParams, captainId],
        )?.v,
      );
      const helpSellFen = n(
        db.get<{ v: number }>(
          `SELECT COALESCE(SUM(paid_amount_fen - refund_amount_fen), 0) AS v
           FROM orders
           WHERE ${paid.sql} AND resell_captain_id = ?`,
          [...paidParams, captainId],
        )?.v,
      );
      const commissionFen = n(
        db.get<{ v: number }>(
          `SELECT COALESCE(SUM(amount_fen - reversed_amount_fen), 0) AS v
           FROM resell_commission_records
           WHERE beneficiary_user_id = ?
             AND substr(created_at, 1, 10) >= ?
             AND substr(created_at, 1, 10) <= ?`,
          [captainId, range.startDate, range.endDate],
        )?.v,
      );
      const totalIncomeFen = selfSellFen + helpSellFen + commissionFen;
      const serviceFeeFen = Math.abs(
        n(
          db.get<{ v: number }>(
            `SELECT COALESCE(SUM(amount_fen), 0) AS v
             FROM wallet_ledgers
             WHERE user_id = ? AND biz_type = 'tech_service_fee'
               AND substr(created_at, 1, 10) >= ?
               AND substr(created_at, 1, 10) <= ?`,
            [captainId, range.startDate, range.endDate],
          )?.v,
        ),
      );

      const trafficAgg = db.get<{ uv: number; pv: number; sharers: number }>(
        `SELECT
           COUNT(DISTINCT CASE WHEN event_type = 'view' AND visitor_id > 0 THEN visitor_id END) AS uv,
           COALESCE(SUM(CASE WHEN event_type = 'view' THEN 1 ELSE 0 END), 0) AS pv,
           COUNT(DISTINCT CASE WHEN event_type = 'share' AND visitor_id > 0 THEN visitor_id END) AS sharers
         FROM traffic_events
         WHERE captain_id = ?
           AND substr(created_at, 1, 10) >= ?
           AND substr(created_at, 1, 10) <= ?`,
        [captainId, range.startDate, range.endDate],
      );

      const newUsers = n(
        db.get<{ c: number }>(
          `SELECT COUNT(*) AS c FROM (${firstOrderDaySql()}) f
           WHERE f.first_day >= ? AND f.first_day <= ?
             AND f.buyer_id IN (
               SELECT DISTINCT buyer_id FROM orders WHERE ${paid.sql}
             )`,
          [...scope, range.startDate, range.endDate, ...paidParams],
        )?.c,
      );
      const oldUsers = n(
        db.get<{ c: number }>(
          `SELECT COUNT(*) AS c FROM (${firstOrderDaySql()}) f
           WHERE f.first_day < ?
             AND f.buyer_id IN (
               SELECT DISTINCT buyer_id FROM orders WHERE ${paid.sql}
             )`,
          [...scope, range.startDate, ...paidParams],
        )?.c,
      );

      const newUserIncomeFen = n(
        db.get<{ v: number }>(
          `SELECT COALESCE(SUM(o.paid_amount_fen - o.refund_amount_fen), 0) AS v
           FROM orders o
           JOIN (${firstOrderDaySql()}) f ON f.buyer_id = o.buyer_id
           WHERE (o.captain_id = ? OR o.supply_captain_id = ? OR o.resell_captain_id = ?)
             AND o.${PAID_SQL}
             AND substr(o.created_at, 1, 10) >= ? AND substr(o.created_at, 1, 10) <= ?
             AND f.first_day >= ? AND f.first_day <= ?`,
          [...scope, ...scope, range.startDate, range.endDate, range.startDate, range.endDate],
        )?.v,
      );
      const oldUserIncomeFen = n(
        db.get<{ v: number }>(
          `SELECT COALESCE(SUM(o.paid_amount_fen - o.refund_amount_fen), 0) AS v
           FROM orders o
           JOIN (${firstOrderDaySql()}) f ON f.buyer_id = o.buyer_id
           WHERE (o.captain_id = ? OR o.supply_captain_id = ? OR o.resell_captain_id = ?)
             AND o.${PAID_SQL}
             AND substr(o.created_at, 1, 10) >= ? AND substr(o.created_at, 1, 10) <= ?
             AND f.first_day < ?`,
          [...scope, ...scope, range.startDate, range.endDate, range.startDate],
        )?.v,
      );

      const returnBuyers = n(
        db.get<{ c: number }>(
          `SELECT COUNT(*) AS c FROM (
             SELECT o.buyer_id
             FROM orders o
             JOIN (${firstOrderDaySql()}) f ON f.buyer_id = o.buyer_id
             WHERE (o.captain_id = ? OR o.supply_captain_id = ? OR o.resell_captain_id = ?)
               AND o.${PAID_SQL}
               AND substr(o.created_at, 1, 10) >= ? AND substr(o.created_at, 1, 10) <= ?
               AND f.first_day < ?
               AND NOT EXISTS (
                 SELECT 1 FROM orders p
                 WHERE p.buyer_id = o.buyer_id
                   AND (p.captain_id = ? OR p.supply_captain_id = ? OR p.resell_captain_id = ?)
                   AND p.${PAID_SQL}
                   AND substr(p.created_at, 1, 10) >= ?
                   AND substr(p.created_at, 1, 10) < ?
               )
             GROUP BY o.buyer_id
           ) t`,
          [
            ...scope,
            ...scope,
            range.startDate,
            range.endDate,
            range.startDate,
            ...scope,
            addDays(range.startDate, -30),
            range.startDate,
          ],
        )?.c,
      );

      const silentUsers = n(
        db.get<{ c: number }>(
          `SELECT COUNT(*) AS c FROM (
             SELECT buyer_id, MAX(substr(created_at, 1, 10)) AS last_day
             FROM orders
             WHERE ${ORDER_SCOPE_SQL} AND ${PAID_SQL}
             GROUP BY buyer_id
           ) t
           WHERE t.last_day <= ?`,
          [...scope, addDays(range.endDate, -30)],
        )?.c,
      );

      const orderSeriesRows = db.all<{
        bucket: string;
        order_count: number;
        gmv_fen: number;
        refund_fen: number;
        refund_orders: number;
        buyer_count: number;
        net_fen: number;
      }>(
        `SELECT
           ${bucketSql} AS bucket,
           COUNT(*) AS order_count,
           COALESCE(SUM(paid_amount_fen), 0) AS gmv_fen,
           COALESCE(SUM(refund_amount_fen), 0) AS refund_fen,
           COALESCE(SUM(CASE WHEN refund_amount_fen > 0 OR status = 60 THEN 1 ELSE 0 END), 0) AS refund_orders,
           COUNT(DISTINCT buyer_id) AS buyer_count,
           COALESCE(SUM(paid_amount_fen - refund_amount_fen), 0) AS net_fen
         FROM orders
         WHERE ${paid.sql}
         GROUP BY bucket
         ORDER BY bucket ASC`,
        paidParams,
      );

      const trafficSeriesRows = db.all<{ bucket: string; uv: number; pv: number; sharers: number }>(
        `SELECT
           ${bucketSql} AS bucket,
           COUNT(DISTINCT CASE WHEN event_type = 'view' AND visitor_id > 0 THEN visitor_id END) AS uv,
           COALESCE(SUM(CASE WHEN event_type = 'view' THEN 1 ELSE 0 END), 0) AS pv,
           COUNT(DISTINCT CASE WHEN event_type = 'share' AND visitor_id > 0 THEN visitor_id END) AS sharers
         FROM traffic_events
         WHERE captain_id = ?
           AND substr(created_at, 1, 10) >= ?
           AND substr(created_at, 1, 10) <= ?
         GROUP BY bucket
         ORDER BY bucket ASC`,
        [captainId, range.startDate, range.endDate],
      );

      const incomeSeriesRows = db.all<{ bucket: string; income_fen: number }>(
        `SELECT
           ${bucketSql} AS bucket,
           COALESCE(SUM(paid_amount_fen - refund_amount_fen), 0) AS income_fen
         FROM orders
         WHERE ${paid.sql}
           AND (
             (captain_id = ? AND COALESCE(resell_captain_id, 0) = 0)
             OR resell_captain_id = ?
           )
         GROUP BY bucket`,
        [...paidParams, captainId, captainId],
      );
      const commissionSeriesRows = db.all<{ bucket: string; income_fen: number }>(
        `SELECT ${bucketSql} AS bucket,
                COALESCE(SUM(amount_fen - reversed_amount_fen), 0) AS income_fen
         FROM resell_commission_records
         WHERE beneficiary_user_id = ?
           AND substr(created_at, 1, 10) >= ?
           AND substr(created_at, 1, 10) <= ?
         GROUP BY bucket`,
        [captainId, range.startDate, range.endDate],
      );
      const newUserSeriesRows = db.all<{ bucket: string; c: number }>(
        `SELECT ${bucketSql.replaceAll('created_at', 'o.created_at')} AS bucket,
                COUNT(DISTINCT o.buyer_id) AS c
         FROM orders o
         JOIN (${firstOrderDaySql()}) f ON f.buyer_id = o.buyer_id
         WHERE (o.captain_id = ? OR o.supply_captain_id = ? OR o.resell_captain_id = ?)
           AND o.${PAID_SQL}
           AND substr(o.created_at, 1, 10) >= ?
           AND substr(o.created_at, 1, 10) <= ?
           AND f.first_day = substr(o.created_at, 1, 10)
         GROUP BY bucket`,
        [...scope, ...scope, range.startDate, range.endDate],
      );

      const feeSeriesRows = db.all<{ bucket: string; fee_fen: number }>(
        `SELECT ${bucketSql} AS bucket, COALESCE(SUM(ABS(amount_fen)), 0) AS fee_fen
         FROM wallet_ledgers
         WHERE user_id = ? AND biz_type = 'tech_service_fee'
           AND substr(created_at, 1, 10) >= ?
           AND substr(created_at, 1, 10) <= ?
         GROUP BY bucket`,
        [captainId, range.startDate, range.endDate],
      );

      const pickupCount = n(
        db.get<{ c: number }>(
          'SELECT COUNT(*) AS c FROM pickup_points WHERE captain_id = ? AND status = 1',
          [captainId],
        )?.c,
      );
      const pickupAgg = db.get<{ order_count: number; amount_fen: number; income_fen: number }>(
        `SELECT
           COUNT(*) AS order_count,
           COALESCE(SUM(o.paid_amount_fen), 0) AS amount_fen,
           COALESCE(SUM(o.paid_amount_fen - o.refund_amount_fen), 0) AS income_fen
         FROM orders o
         WHERE (o.captain_id = ? OR o.supply_captain_id = ? OR o.resell_captain_id = ?)
           AND o.${PAID_SQL}
           AND substr(o.created_at, 1, 10) >= ? AND substr(o.created_at, 1, 10) <= ?
           AND EXISTS (
             SELECT 1 FROM order_verifications v
             WHERE v.order_id = o.id AND v.captain_id = ?
           )`,
        [...scope, range.startDate, range.endDate, captainId],
      );
      const pickupSeriesRows = db.all<{ bucket: string; order_count: number; amount_fen: number; income_fen: number }>(
        `SELECT
           ${bucketSql.replaceAll('created_at', 'o.created_at')} AS bucket,
           COUNT(*) AS order_count,
           COALESCE(SUM(o.paid_amount_fen), 0) AS amount_fen,
           COALESCE(SUM(o.paid_amount_fen - o.refund_amount_fen), 0) AS income_fen
         FROM orders o
         WHERE (o.captain_id = ? OR o.supply_captain_id = ? OR o.resell_captain_id = ?)
           AND o.${PAID_SQL}
           AND substr(o.created_at, 1, 10) >= ? AND substr(o.created_at, 1, 10) <= ?
           AND EXISTS (
             SELECT 1 FROM order_verifications v
             WHERE v.order_id = o.id AND v.captain_id = ?
           )
         GROUP BY bucket`,
        [...scope, range.startDate, range.endDate, captainId],
      );

      const refundReasonRows = db.all<{
        reason: string;
        refund_fen: number;
        refund_orders: number;
      }>(
        `SELECT
           CASE WHEN TRIM(a.reason) = '' THEN '未填写原因' ELSE a.reason END AS reason,
           COALESCE(SUM(a.amount_fen), 0) AS refund_fen,
           COUNT(*) AS refund_orders
         FROM after_sales a
         JOIN orders o ON o.id = a.order_id
         WHERE (o.captain_id = ? OR o.supply_captain_id = ? OR o.resell_captain_id = ?)
           AND a.status IN (2, 4)
           AND substr(a.created_at, 1, 10) >= ?
           AND substr(a.created_at, 1, 10) <= ?
         GROUP BY reason
         ORDER BY refund_fen DESC, refund_orders DESC`,
        [...scope, range.startDate, range.endDate],
      );
      const refundReasonAmount = refundReasonRows.reduce((s, r) => s + n(r.refund_fen), 0);
      const refundReasonOrders = refundReasonRows.reduce((s, r) => s + n(r.refund_orders), 0);

      const subscribeTotal = n(
        db.get<{ c: number }>(
          'SELECT COUNT(*) AS c FROM channel_subscribe_events WHERE captain_id = ?',
          [captainId],
        )?.c,
      );
      const subscribeNew = n(
        db.get<{ c: number }>(
          `SELECT COUNT(*) AS c FROM channel_subscribe_events
           WHERE captain_id = ?
             AND substr(created_at, 1, 10) >= ?
             AND substr(created_at, 1, 10) <= ?`,
          [captainId, range.startDate, range.endDate],
        )?.c,
      );
      const subscribeSeriesRows = db.all<{ bucket: string; c: number }>(
        `SELECT ${bucketSql} AS bucket, COUNT(*) AS c
         FROM channel_subscribe_events
         WHERE captain_id = ?
           AND substr(created_at, 1, 10) >= ?
           AND substr(created_at, 1, 10) <= ?
         GROUP BY bucket`,
        [captainId, range.startDate, range.endDate],
      );

      const memberTotal = n(
        db.get<{ c: number }>(
          `SELECT COUNT(*) AS c FROM (
             SELECT follower_id AS uid FROM captain_follows WHERE captain_id = ?
             UNION
             SELECT buyer_id AS uid FROM orders WHERE ${ORDER_SCOPE_SQL}
           ) t`,
          [captainId, ...scope],
        )?.c,
      );
      const newMembers = n(
        db.get<{ c: number }>(
          `SELECT COUNT(*) AS c FROM captain_follows
           WHERE captain_id = ?
             AND substr(created_at, 1, 10) >= ?
             AND substr(created_at, 1, 10) <= ?`,
          [captainId, range.startDate, range.endDate],
        )?.c,
      );
      const vipTotal = n(
        db.get<{ c: number }>(
          'SELECT COUNT(*) AS c FROM member_accounts WHERE captain_id = ? AND level_id > 0',
          [captainId],
        )?.c,
      );
      const newVip = n(
        db.get<{ c: number }>(
          `SELECT COUNT(*) AS c FROM member_accounts
           WHERE captain_id = ? AND level_id > 0
             AND substr(created_at, 1, 10) >= ?
             AND substr(created_at, 1, 10) <= ?`,
          [captainId, range.startDate, range.endDate],
        )?.c,
      );
      const memberSeriesRows = db.all<{ bucket: string; c: number }>(
        `SELECT ${bucketSql} AS bucket, COUNT(*) AS c
         FROM captain_follows
         WHERE captain_id = ?
           AND substr(created_at, 1, 10) >= ?
           AND substr(created_at, 1, 10) <= ?
         GROUP BY bucket`,
        [captainId, range.startDate, range.endDate],
      );

      const groupRows = db.all<{
        activity_id: number;
        title: string;
        cover_url: string;
        views: number;
        joiners: number;
        pay_fen: number;
        order_count: number;
        refund_fen: number;
      }>(
        `SELECT
           a.id AS activity_id,
           a.title,
           a.cover_url,
           COALESCE((
             SELECT COUNT(DISTINCT CASE WHEN te.visitor_id > 0 THEN te.visitor_id END)
             FROM traffic_events te
             WHERE te.captain_id = a.captain_id AND te.activity_id = a.id AND te.event_type = 'view'
               AND substr(te.created_at, 1, 10) >= ? AND substr(te.created_at, 1, 10) <= ?
           ), 0) AS views,
           COALESCE((
             SELECT COUNT(DISTINCT o.buyer_id) FROM orders o
             WHERE o.activity_id = a.id
               AND (o.captain_id = ? OR o.supply_captain_id = ? OR o.resell_captain_id = ?)
               AND o.${PAID_SQL}
               AND substr(o.created_at, 1, 10) >= ? AND substr(o.created_at, 1, 10) <= ?
           ), 0) AS joiners,
           COALESCE((
             SELECT SUM(o.paid_amount_fen) FROM orders o
             WHERE o.activity_id = a.id
               AND (o.captain_id = ? OR o.supply_captain_id = ? OR o.resell_captain_id = ?)
               AND o.${PAID_SQL}
               AND substr(o.created_at, 1, 10) >= ? AND substr(o.created_at, 1, 10) <= ?
           ), 0) AS pay_fen,
           COALESCE((
             SELECT COUNT(*) FROM orders o
             WHERE o.activity_id = a.id
               AND (o.captain_id = ? OR o.supply_captain_id = ? OR o.resell_captain_id = ?)
               AND o.${PAID_SQL}
               AND substr(o.created_at, 1, 10) >= ? AND substr(o.created_at, 1, 10) <= ?
           ), 0) AS order_count,
           COALESCE((
             SELECT SUM(o.refund_amount_fen) FROM orders o
             WHERE o.activity_id = a.id
               AND (o.captain_id = ? OR o.supply_captain_id = ? OR o.resell_captain_id = ?)
               AND o.${PAID_SQL}
               AND substr(o.created_at, 1, 10) >= ? AND substr(o.created_at, 1, 10) <= ?
           ), 0) AS refund_fen
         FROM activities a
         WHERE a.captain_id = ? AND COALESCE(a.is_deleted, 0) = 0
         ORDER BY pay_fen DESC, a.id DESC`,
        [
          range.startDate,
          range.endDate,
          ...scope,
          range.startDate,
          range.endDate,
          ...scope,
          range.startDate,
          range.endDate,
          ...scope,
          range.startDate,
          range.endDate,
          ...scope,
          range.startDate,
          range.endDate,
          captainId,
        ],
      );

      const goodsKeyword = String(request.query.keyword || '').trim();
      const goodsParams: SqlValue[] = [...scope, range.startDate, range.endDate];
      let goodsKeywordSql = '';
      if (goodsKeyword) {
        goodsKeywordSql = ' AND oi.goods_title LIKE ?';
        goodsParams.push(`%${goodsKeyword}%`);
      }
      const goodsRows = db.all<{
        goods_id: number;
        goods_title: string;
        sales: number;
        pay_fen: number;
        refund_fen: number;
      }>(
        `SELECT
           oi.goods_id,
           oi.goods_title,
           COALESCE(SUM(oi.quantity), 0) AS sales,
           COALESCE(SUM(oi.subtotal_fen), 0) AS pay_fen,
           COALESCE(SUM(
             CASE WHEN o.paid_amount_fen > 0
               THEN CAST(o.refund_amount_fen * oi.subtotal_fen / o.paid_amount_fen AS INTEGER)
               ELSE 0 END
           ), 0) AS refund_fen
         FROM order_items oi
         JOIN orders o ON o.id = oi.order_id
         WHERE (o.captain_id = ? OR o.supply_captain_id = ? OR o.resell_captain_id = ?)
           AND o.${PAID_SQL}
           AND substr(o.created_at, 1, 10) >= ?
           AND substr(o.created_at, 1, 10) <= ?
           ${goodsKeywordSql}
         GROUP BY oi.goods_id, oi.goods_title
         ORDER BY pay_fen DESC, oi.goods_id DESC`,
        goodsParams,
      );

      const expressAgg = db.get<{
        pending_ship: number;
        pending_receive: number;
        shipped_or_done: number;
        should_ship: number;
        received: number;
        shipped_base: number;
      }>(
        `SELECT
           COALESCE(SUM(CASE WHEN o.status = 20 THEN 1 ELSE 0 END), 0) AS pending_ship,
           COALESCE(SUM(CASE WHEN o.status = 30 THEN 1 ELSE 0 END), 0) AS pending_receive,
           COALESCE(SUM(CASE WHEN o.status IN (30, 40) THEN 1 ELSE 0 END), 0) AS shipped_or_done,
           COALESCE(SUM(CASE WHEN o.status IN (20, 30, 40) THEN 1 ELSE 0 END), 0) AS should_ship,
           COALESCE(SUM(CASE WHEN o.status = 40 THEN 1 ELSE 0 END), 0) AS received,
           COALESCE(SUM(CASE WHEN o.status IN (30, 40) THEN 1 ELSE 0 END), 0) AS shipped_base
         FROM orders o
         WHERE (o.captain_id = ? OR o.supply_captain_id = ? OR o.resell_captain_id = ?)
           AND o.${PAID_SQL}
           AND substr(o.created_at, 1, 10) >= ? AND substr(o.created_at, 1, 10) <= ?
           AND NOT EXISTS (
             SELECT 1 FROM order_verifications v WHERE v.order_id = o.id AND v.captain_id = ?
           )`,
        [...scope, range.startDate, range.endDate, captainId],
      );

      const pickupFulfill = db.get<{ pending_receive: number; received: number; total: number }>(
        `SELECT
           COALESCE(SUM(CASE WHEN v.status = 0 THEN 1 ELSE 0 END), 0) AS pending_receive,
           COALESCE(SUM(CASE WHEN v.status = 1 THEN 1 ELSE 0 END), 0) AS received,
           COUNT(*) AS total
         FROM order_verifications v
         JOIN orders o ON o.id = v.order_id
         WHERE v.captain_id = ?
           AND o.${PAID_SQL}
           AND substr(o.created_at, 1, 10) >= ?
           AND substr(o.created_at, 1, 10) <= ?`,
        [captainId, range.startDate, range.endDate],
      );

      const marketingAgg = db.get<{
        coupon_fen: number;
        full_reduction_fen: number;
        member_discount_fen: number;
        vip_orders: number;
        vip_amount_fen: number;
        vip_income_fen: number;
      }>(
        `SELECT
           COALESCE(SUM(o.coupon_amount_fen), 0) AS coupon_fen,
           COALESCE(SUM(o.full_reduction_fen), 0) AS full_reduction_fen,
           COALESCE(SUM(
             CASE WHEN o.member_discount_bp > 0 AND o.member_discount_bp < 10000
               THEN CAST(o.total_amount_fen * (10000 - o.member_discount_bp) / 10000 AS INTEGER)
               ELSE 0 END
           ), 0) AS member_discount_fen,
           COALESCE(SUM(CASE WHEN ma.user_id IS NOT NULL THEN 1 ELSE 0 END), 0) AS vip_orders,
           COALESCE(SUM(CASE WHEN ma.user_id IS NOT NULL THEN o.paid_amount_fen ELSE 0 END), 0) AS vip_amount_fen,
           COALESCE(SUM(CASE WHEN ma.user_id IS NOT NULL THEN o.paid_amount_fen - o.refund_amount_fen ELSE 0 END), 0) AS vip_income_fen
         FROM orders o
         LEFT JOIN member_accounts ma
           ON ma.captain_id = ? AND ma.user_id = o.buyer_id AND ma.level_id > 0
         WHERE (o.captain_id = ? OR o.supply_captain_id = ? OR o.resell_captain_id = ?)
           AND o.${PAID_SQL}
           AND substr(o.created_at, 1, 10) >= ?
           AND substr(o.created_at, 1, 10) <= ?`,
        [captainId, ...scope, range.startDate, range.endDate],
      );

      const marketingSeriesRows = db.all<{
        bucket: string;
        spend_fen: number;
        member_discount_fen: number;
        vip_orders: number;
        vip_amount_fen: number;
        vip_income_fen: number;
        full_reduction_fen: number;
      }>(
        `SELECT
           ${bucketSql.replaceAll('created_at', 'o.created_at')} AS bucket,
           COALESCE(SUM(
             o.coupon_amount_fen + o.full_reduction_fen +
             CASE WHEN o.member_discount_bp > 0 AND o.member_discount_bp < 10000
               THEN CAST(o.total_amount_fen * (10000 - o.member_discount_bp) / 10000 AS INTEGER)
               ELSE 0 END
           ), 0) AS spend_fen,
           COALESCE(SUM(
             CASE WHEN o.member_discount_bp > 0 AND o.member_discount_bp < 10000
               THEN CAST(o.total_amount_fen * (10000 - o.member_discount_bp) / 10000 AS INTEGER)
               ELSE 0 END
           ), 0) AS member_discount_fen,
           COALESCE(SUM(CASE WHEN ma.user_id IS NOT NULL THEN 1 ELSE 0 END), 0) AS vip_orders,
           COALESCE(SUM(CASE WHEN ma.user_id IS NOT NULL THEN o.paid_amount_fen ELSE 0 END), 0) AS vip_amount_fen,
           COALESCE(SUM(CASE WHEN ma.user_id IS NOT NULL THEN o.paid_amount_fen - o.refund_amount_fen ELSE 0 END), 0) AS vip_income_fen,
           COALESCE(SUM(o.full_reduction_fen), 0) AS full_reduction_fen
         FROM orders o
         LEFT JOIN member_accounts ma
           ON ma.captain_id = ? AND ma.user_id = o.buyer_id AND ma.level_id > 0
         WHERE (o.captain_id = ? OR o.supply_captain_id = ? OR o.resell_captain_id = ?)
           AND o.${PAID_SQL}
           AND substr(o.created_at, 1, 10) >= ?
           AND substr(o.created_at, 1, 10) <= ?
         GROUP BY bucket`,
        [captainId, ...scope, range.startDate, range.endDate],
      );

      const avgPriceFen = buyerCount > 0 ? Math.round(gmvFen / buyerCount) : 0;
      const pickupOrderCount = n(pickupAgg?.order_count);
      const pickupAmountFen = n(pickupAgg?.amount_fen);
      const pickupIncomeFen = n(pickupAgg?.income_fen);
      const memberDiscountFen = n(marketingAgg?.member_discount_fen);
      const fullReductionFen = n(marketingAgg?.full_reduction_fen);
      const couponFen = n(marketingAgg?.coupon_fen);
      const marketingSpendFen = memberDiscountFen + fullReductionFen + couponFen;

      const expressShouldShip = n(expressAgg?.should_ship);
      const expressShipped = n(expressAgg?.shipped_or_done);
      const expressShippedBase = n(expressAgg?.shipped_base);
      const expressReceived = n(expressAgg?.received);
      const pickupVerifyTotal = n(pickupFulfill?.total);
      const pickupVerified = n(pickupFulfill?.received);

      return ok({
        captainId,
        updatedAt: new Date().toISOString(),
        dateRange: range,
        granularity,
        unavailableMetrics: [...UNAVAILABLE_METRICS],
        overview: {
          totalIncomeFen,
          orderAmountFen: gmvFen,
          orderCount,
          refundAmountFen: refundFen,
          orderUsers: buyerCount,
          uv: n(trafficAgg?.uv),
          pv: n(trafficAgg?.pv),
          newUsers,
          incomeBreakdown: {
            selfSellFen,
            helpSellFen,
            commissionFen,
          },
          userBreakdown: {
            newUsers,
            oldUsers,
          },
          series: {
            labels,
            totalIncomeFen: labels.map((label) => {
              const orderIncome = incomeSeriesRows.find((r) => r.bucket === label);
              const commission = commissionSeriesRows.find((r) => r.bucket === label);
              return n(orderIncome?.income_fen) + n(commission?.income_fen);
            }),
            orderAmountFen: fillSeries(
              labels,
              orderSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.gmv_fen) })),
            ),
            orderCount: fillSeries(
              labels,
              orderSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.order_count) })),
            ),
            refundAmountFen: fillSeries(
              labels,
              orderSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.refund_fen) })),
            ),
            orderUsers: fillSeries(
              labels,
              orderSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.buyer_count) })),
            ),
            uv: fillSeries(
              labels,
              trafficSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.uv) })),
            ),
            pv: fillSeries(
              labels,
              trafficSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.pv) })),
            ),
            newUsers: fillSeries(
              labels,
              newUserSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.c) })),
            ),
          },
        },
        business: {
          orderAmountFen: gmvFen,
          orderCount,
          refundAmountFen: refundFen,
          refundOrders,
          avgPriceFen,
          totalIncomeFen,
          newUserIncomeFen,
          oldUserIncomeFen,
          totalSpendFen: serviceFeeFen,
          serviceFeeFen,
          pickupCount,
          pickupAmountFen,
          pickupOrders: pickupOrderCount,
          pickupIncomeFen,
          refundReasons: refundReasonRows.map((row, idx) => ({
            rank: idx + 1,
            reason: row.reason,
            refundAmountFen: n(row.refund_fen),
            refundAmountYuan: yuanText(n(row.refund_fen)),
            refundAmountRatio: ratioText(n(row.refund_fen), refundReasonAmount),
            refundOrders: n(row.refund_orders),
            refundOrdersRatio: ratioText(n(row.refund_orders), refundReasonOrders),
          })),
          series: {
            labels,
            orderAmountFen: fillSeries(
              labels,
              orderSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.gmv_fen) })),
            ),
            orderCount: fillSeries(
              labels,
              orderSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.order_count) })),
            ),
            refundAmountFen: fillSeries(
              labels,
              orderSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.refund_fen) })),
            ),
            refundOrders: fillSeries(
              labels,
              orderSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.refund_orders) })),
            ),
            avgPriceFen: fillSeries(
              labels,
              orderSeriesRows.map((r) => ({
                bucket: r.bucket,
                value: n(r.buyer_count) > 0 ? Math.round(n(r.gmv_fen) / n(r.buyer_count)) : 0,
              })),
            ),
            totalIncomeFen: labels.map((label) => {
              const orderIncome = incomeSeriesRows.find((r) => r.bucket === label);
              const commission = commissionSeriesRows.find((r) => r.bucket === label);
              return n(orderIncome?.income_fen) + n(commission?.income_fen);
            }),
            totalSpendFen: fillSeries(
              labels,
              feeSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.fee_fen) })),
            ),
            serviceFeeFen: fillSeries(
              labels,
              feeSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.fee_fen) })),
            ),
            pickupAmountFen: fillSeries(
              labels,
              pickupSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.amount_fen) })),
            ),
            pickupOrders: fillSeries(
              labels,
              pickupSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.order_count) })),
            ),
            pickupIncomeFen: fillSeries(
              labels,
              pickupSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.income_fen) })),
            ),
            pickupCount: labels.map(() => pickupCount),
          },
        },
        customer: {
          totalOrderUsers: buyerCount,
          uv: n(trafficAgg?.uv),
          pv: n(trafficAgg?.pv),
          sharers: n(trafficAgg?.sharers),
          totalSubs: subscribeTotal,
          newSubs: subscribeNew,
          newBuyers: newUsers,
          oldBuyers: oldUsers,
          returnBuyers,
          silentUsers,
          totalMembers: memberTotal,
          newMembers,
          vipTotal,
          nonVipTotal: Math.max(0, memberTotal - vipTotal),
          newVip,
          genderPortrait: { available: false, rows: [] as unknown[] },
          agePortrait: { available: false, rows: [] as unknown[] },
          series: {
            labels,
            totalOrderUsers: fillSeries(
              labels,
              orderSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.buyer_count) })),
            ),
            uv: fillSeries(
              labels,
              trafficSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.uv) })),
            ),
            pv: fillSeries(
              labels,
              trafficSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.pv) })),
            ),
            sharers: fillSeries(
              labels,
              trafficSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.sharers) })),
            ),
            newSubs: fillSeries(
              labels,
              subscribeSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.c) })),
            ),
            totalSubs: labels.map(() => subscribeTotal),
            newBuyers: fillSeries(
              labels,
              orderSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.buyer_count) })),
            ),
            newMembers: fillSeries(
              labels,
              memberSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.c) })),
            ),
          },
        },
        goods: {
          groups: groupRows.map((row) => {
            const views = n(row.views);
            const joiners = n(row.joiners);
            return {
              activityId: n(row.activity_id),
              name: row.title,
              coverUrl: row.cover_url || '',
              views,
              joiners,
              conversion: views > 0 ? `${((joiners * 100) / views).toFixed(0)}%` : '-',
              payAmountFen: n(row.pay_fen),
              payAmountYuan: yuanText(n(row.pay_fen)),
              orderCount: n(row.order_count),
              refundAmountFen: n(row.refund_fen),
              refundAmountYuan: yuanText(n(row.refund_fen)),
            };
          }),
          products: goodsRows.map((row) => ({
            goodsId: n(row.goods_id),
            name: row.goods_title,
            sales: n(row.sales),
            payAmountFen: n(row.pay_fen),
            payAmountYuan: yuanText(n(row.pay_fen)),
            refundAmountFen: n(row.refund_fen),
            refundAmountYuan: yuanText(n(row.refund_fen)),
          })),
        },
        fulfill: {
          express: {
            pendingShipCount: n(expressAgg?.pending_ship),
            shipRate: expressShouldShip > 0 ? expressShipped / expressShouldShip : 0,
            pendingReceiveCount: n(expressAgg?.pending_receive),
            receiveRate: expressShippedBase > 0 ? expressReceived / expressShippedBase : 0,
          },
          pickup: {
            pendingReceiveCount: n(pickupFulfill?.pending_receive),
            receiveRate: pickupVerifyTotal > 0 ? pickupVerified / pickupVerifyTotal : 0,
          },
        },
        marketing: {
          spendFen: marketingSpendFen,
          memberDiscountFen,
          vipOrders: n(marketingAgg?.vip_orders),
          vipOrderAmountFen: n(marketingAgg?.vip_amount_fen),
          vipIncomeFen: n(marketingAgg?.vip_income_fen),
          fullReductionFen,
          couponAmountFen: couponFen,
          breakdown: [
            { key: 'memberDiscount', label: '会员折扣', amountFen: memberDiscountFen },
            { key: 'fullReduction', label: '满减优惠', amountFen: fullReductionFen },
            { key: 'coupon', label: '优惠券', amountFen: couponFen },
          ],
          series: {
            labels,
            spendFen: fillSeries(
              labels,
              marketingSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.spend_fen) })),
            ),
            memberDiscountFen: fillSeries(
              labels,
              marketingSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.member_discount_fen) })),
            ),
            vipOrders: fillSeries(
              labels,
              marketingSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.vip_orders) })),
            ),
            vipOrderAmountFen: fillSeries(
              labels,
              marketingSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.vip_amount_fen) })),
            ),
            vipIncomeFen: fillSeries(
              labels,
              marketingSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.vip_income_fen) })),
            ),
            fullReductionFen: fillSeries(
              labels,
              marketingSeriesRows.map((r) => ({ bucket: r.bucket, value: n(r.full_reduction_fen) })),
            ),
          },
        },
      });
    },
  );

  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/stats/group-report',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const captainId = Number(request.authUser!.userId);
      const parsed = parseRange(request.query);
      if ('error' in parsed) {
        return reply.code(400).send(fail(40001, parsed.error));
      }
      const range = parsed;
      const dimension = String(request.query.dimension || 'leader').trim() === 'logistics' ? 'logistics' : 'leader';
      const activityId = Number(request.query.activityId || 0);
      const scope = orderScopeParams(captainId);

      const activities = db.all<{ id: number; title: string }>(
        `SELECT id, title FROM activities
         WHERE captain_id = ? AND COALESCE(is_deleted, 0) = 0
         ORDER BY id DESC`,
        [captainId],
      );

      const where: string[] = [
        '(o.captain_id = ? OR o.supply_captain_id = ? OR o.resell_captain_id = ?)',
        `o.${PAID_SQL}`,
        'substr(o.created_at, 1, 10) >= ?',
        'substr(o.created_at, 1, 10) <= ?',
      ];
      const params: SqlValue[] = [...scope, range.startDate, range.endDate];
      if (activityId > 0) {
        where.push('o.activity_id = ?');
        params.push(activityId);
      }

      const dimSql =
        dimension === 'logistics'
          ? `CASE
               WHEN EXISTS (SELECT 1 FROM order_verifications v WHERE v.order_id = o.id) THEN '顾客自提'
               WHEN TRIM(o.express_no) != '' OR TRIM(o.express_company) != '' THEN '快递物流'
               ELSE '未标注物流'
             END`
          : `CASE
               WHEN COALESCE(o.resell_captain_id, 0) > 0 THEN COALESCE(ru.nickname, '帮卖团长')
               ELSE COALESCE(cu.nickname, '本团团长')
             END`;

      const rows = db.all<{
        activity_id: number;
        activity_name: string;
        dimension_name: string;
        total_customers: number;
        pay_fen: number;
        pay_orders: number;
        refund_fen: number;
        new_customers: number;
        new_pay_orders: number;
        new_first_pay_fen: number;
        new_first_refund_fen: number;
      }>(
        `SELECT
           COALESCE(o.activity_id, 0) AS activity_id,
           COALESCE(a.title, '未关联团购') AS activity_name,
           ${dimSql} AS dimension_name,
           COUNT(DISTINCT o.buyer_id) AS total_customers,
           COALESCE(SUM(o.paid_amount_fen), 0) AS pay_fen,
           COUNT(*) AS pay_orders,
           COALESCE(SUM(o.refund_amount_fen), 0) AS refund_fen,
           COUNT(DISTINCT CASE WHEN f.first_day >= ? AND f.first_day <= ? THEN o.buyer_id END) AS new_customers,
           COALESCE(SUM(CASE WHEN f.first_day >= ? AND f.first_day <= ? THEN 1 ELSE 0 END), 0) AS new_pay_orders,
           COALESCE(SUM(CASE WHEN f.first_day >= ? AND f.first_day <= ? THEN o.paid_amount_fen ELSE 0 END), 0) AS new_first_pay_fen,
           COALESCE(SUM(CASE WHEN f.first_day >= ? AND f.first_day <= ? THEN o.refund_amount_fen ELSE 0 END), 0) AS new_first_refund_fen
         FROM orders o
         LEFT JOIN activities a ON a.id = o.activity_id
         LEFT JOIN users cu ON cu.id = o.captain_id
         LEFT JOIN users ru ON ru.id = o.resell_captain_id
         LEFT JOIN (${firstOrderDaySql()}) f ON f.buyer_id = o.buyer_id
         WHERE ${where.join(' AND ')}
         GROUP BY activity_id, activity_name, dimension_name
         ORDER BY pay_fen DESC, activity_id DESC`,
        [
          range.startDate,
          range.endDate,
          range.startDate,
          range.endDate,
          range.startDate,
          range.endDate,
          range.startDate,
          range.endDate,
          ...scope,
          ...params,
        ],
      );

      return ok({
        captainId,
        dateRange: range,
        dimension,
        activities: activities.map((a) => ({ id: n(a.id), title: a.title })),
        list: rows.map((row) => ({
          activityId: n(row.activity_id),
          activityName: row.activity_name,
          dimensionName: row.dimension_name,
          totalCustomers: n(row.total_customers),
          totalPayAmountFen: n(row.pay_fen),
          totalPayAmountYuan: yuanText(n(row.pay_fen)),
          totalPayOrders: n(row.pay_orders),
          totalRefundAmountFen: n(row.refund_fen),
          totalRefundAmountYuan: yuanText(n(row.refund_fen)),
          newCustomers: n(row.new_customers),
          newPayOrders: n(row.new_pay_orders),
          newFirstPayAmountFen: n(row.new_first_pay_fen),
          newFirstPayAmountYuan: yuanText(n(row.new_first_pay_fen)),
          newFirstRefundAmountFen: n(row.new_first_refund_fen),
          newFirstRefundAmountYuan: yuanText(n(row.new_first_refund_fen)),
        })),
      });
    },
  );
}
