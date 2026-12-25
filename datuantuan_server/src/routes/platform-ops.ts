import type { FastifyInstance } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { auditPlatform, getSettingInt, requirePlatformPermission, CAPTAIN_ADMIN_PERMS, HARD_ISOLATIONS } from '../middleware/platform-rbac.js';
import { fail } from '../utils/response.js';
import { nowStr } from '../services/commission.js';
import { activeLeaderboardConflict, computeLeaderboardRanking, saveTiers, validateTiers } from '../services/leaderboard.js';
import { pageOf, withData } from './platform.js';

type Row = Record<string, unknown>;
type Q = Record<string, unknown>;

function str(v: unknown): string {
  return v === undefined || v === null ? '' : String(v).trim();
}
function num(v: unknown, d = 0): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
}
const like = (v: string) => '%' + v + '%';

export function verificationStatus(v: Row): string {
  if (Number(v.reverse_status) === 1) return 'reversed';
  if (Number(v.status) === 2) return 'void';
  const req = Math.max(1, Number(v.required_times || 1));
  const done = Number(v.verified_times || 0);
  if (done <= 0) return 'pending';
  if (done < req) return 'partial';
  return 'verified';
}

export function registerPlatformOpsRoutes(app: FastifyInstance, db: DatabaseClient): void {
  const guard = (perm: string) => ({ preHandler: requirePlatformPermission(db, perm) });

  // ======================= 履约：商品核销 =======================
  app.get<{ Querystring: Q }>('/api/platform/verifications', guard('fulfillment:read'), async (request) => {
    const q = request.query || {};
    const where = ['1=1'];
    const p: unknown[] = [];
    if (str(q.keyword)) {
      where.push('(v.verify_code LIKE ? OR v.order_sn LIKE ? OR v.buyer_nickname LIKE ? OR v.buyer_phone LIKE ?)');
      p.push(like(str(q.keyword)), like(str(q.keyword)), like(str(q.keyword)), like(str(q.keyword)));
    }
    if (str(q.captain_id)) {
      where.push('v.captain_id = ?');
      p.push(num(q.captain_id));
    }
    if (str(q.pickup_point_id)) {
      where.push('v.pickup_point_id = ?');
      p.push(num(q.pickup_point_id));
    }
    const st = str(q.status);
    if (st === 'reversed') where.push('v.reverse_status = 1');
    else if (st === 'void') where.push('v.status = 2 AND v.reverse_status = 0');
    else if (st === 'pending') where.push('v.verified_times = 0 AND v.status != 2 AND v.reverse_status = 0');
    else if (st === 'partial') where.push('v.verified_times > 0 AND v.verified_times < v.required_times AND v.reverse_status = 0');
    else if (st === 'verified') where.push('v.verified_times >= v.required_times AND v.verified_times > 0 AND v.reverse_status = 0 AND v.status != 2');
    else if (st === 'refunded') where.push('o.status IN (50, 60)');
    const base =
      'SELECT v.*, o.status AS order_status, o.buyer_id, o.confirm_receipt_at, u.nickname AS captain_nickname FROM order_verifications v ' +
      'LEFT JOIN orders o ON o.id = v.order_id LEFT JOIN users u ON u.id = v.captain_id WHERE ' +
      where.join(' AND ');
    const res = pageOf(db, base, p, q, 'ORDER BY v.id DESC');
    res.list = res.list.map((v) => ({
      ...v,
      verify_status: Number(v.order_status) === 50 || Number(v.order_status) === 60 ? 'refunded' : verificationStatus(v),
      locked: Number(v.reverse_status) === 1,
      logs: (() => {
        try {
          return JSON.parse(String(v.verify_logs_json || '[]'));
        } catch {
          return [];
        }
      })(),
    }));
    return withData(res);
  });

  app.get<{ Params: { id: string } }>('/api/platform/verifications/:id', guard('fulfillment:read'), async (request, reply) => {
    const v = db.get<Row>('SELECT * FROM order_verifications WHERE id = ?', [num(request.params.id)]);
    if (!v) return reply.code(404).send(fail(40404, '核销记录不存在'));
    return withData({ ...v, verify_status: verificationStatus(v), locked: Number(v.reverse_status) === 1 });
  });

  // 分次核销
  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/verifications/:id/verify', guard('fulfillment:write'), async (request, reply) => {
    const id = num(request.params.id);
    const v = db.get<Row>('SELECT * FROM order_verifications WHERE id = ?', [id]);
    if (!v) return reply.code(404).send(fail(40404, '核销记录不存在'));
    if (Number(v.reverse_status) === 1) return reply.code(409).send(fail(40901, '该核销记录已反向核销，永久锁定不可再核销或打印'));
    if (Number(v.status) === 2) return reply.code(409).send(fail(40902, '该核销记录已作废'));
    const order = db.get<Row>('SELECT status FROM orders WHERE id = ?', [num(v.order_id)]);
    if (order && Number(order.status) === 50) return reply.code(409).send(fail(40903, '订单已取消，不可核销'));
    const req = Math.max(1, num(v.required_times, 1));
    const done = num(v.verified_times);
    if (done >= req) return reply.code(409).send(fail(40904, '已全部核销完成'));
    const times = Math.max(1, num((request.body || {}).times, 1));
    const next = Math.min(req, done + times);
    let logs: unknown[] = [];
    try {
      logs = JSON.parse(String(v.verify_logs_json || '[]'));
    } catch {
      logs = [];
    }
    const operator = str((request.body || {}).operator_name) || request.platformActor?.username || '平台履约';
    logs.push({ at: nowStr(), operator, times: next - done, verified_times: next });
    db.run(
      'UPDATE order_verifications SET verified_times = ?, status = ?, operator_name = ?, verified_at = ?, verify_logs_json = ? WHERE id = ?',
      [next, next >= req ? 1 : 0, operator, nowStr(), JSON.stringify(logs), id],
    );
    auditPlatform(db, request, 'verification_verify', 'verification', id, { times });
    const out = db.get<Row>('SELECT * FROM order_verifications WHERE id = ?', [id])!;
    return withData({ ...out, verify_status: verificationStatus(out) });
  });

  // 反向核销（不可逆锁定）
  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/verifications/:id/reverse', guard('fulfillment:write'), async (request, reply) => {
    const id = num(request.params.id);
    const v = db.get<Row>('SELECT * FROM order_verifications WHERE id = ?', [id]);
    if (!v) return reply.code(404).send(fail(40404, '核销记录不存在'));
    if (Number(v.reverse_status) === 1) return reply.code(409).send(fail(40901, '该核销记录已反向核销，不可重复操作'));
    if (num(v.verified_times) <= 0) return reply.code(409).send(fail(40905, '尚未核销，无需反向核销'));
    db.run("UPDATE order_verifications SET reverse_status = 1, reversed_at = ?, reversed_by = ? WHERE id = ?", [
      nowStr(),
      request.platformActor?.username || 'platform',
      id,
    ]);
    auditPlatform(db, request, 'verification_reverse', 'verification', id, request.body);
    const out = db.get<Row>('SELECT * FROM order_verifications WHERE id = ?', [id])!;
    return withData({ ...out, verify_status: 'reversed', locked: true });
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/verifications/:id/void', guard('fulfillment:write'), async (request, reply) => {
    const id = num(request.params.id);
    const v = db.get<Row>('SELECT * FROM order_verifications WHERE id = ?', [id]);
    if (!v) return reply.code(404).send(fail(40404, '核销记录不存在'));
    if (Number(v.reverse_status) === 1) return reply.code(409).send(fail(40901, '已反向核销的记录已锁定'));
    db.run('UPDATE order_verifications SET status = 2 WHERE id = ?', [id]);
    auditPlatform(db, request, 'verification_void', 'verification', id, request.body);
    return withData(db.get<Row>('SELECT * FROM order_verifications WHERE id = ?', [id]));
  });

  // 发货与预售履约
  app.get<{ Querystring: Q }>('/api/platform/fulfillment/shipments', guard('fulfillment:read'), async (request) => {
    const q = request.query || {};
    const where = ['o.status IN (20, 30, 40)'];
    const p: unknown[] = [];
    if (str(q.keyword)) {
      where.push('(o.order_sn LIKE ? OR o.express_no LIKE ?)');
      p.push(like(str(q.keyword)), like(str(q.keyword)));
    }
    if (str(q.captain_id)) {
      where.push('o.captain_id = ?');
      p.push(num(q.captain_id));
    }
    if (str(q.presale) === '1') where.push("a.activity_type = 'presale'");
    if (str(q.status) === 'pending_ship') where.push('o.status = 20');
    if (str(q.status) === 'shipped') where.push('o.status = 30');
    if (str(q.overdue) === '1') where.push("o.status = 20 AND o.paid_at != '' AND o.paid_at < datetime('now', '-72 hours')");
    const base =
      'SELECT o.id, o.order_sn, o.activity_id, o.captain_id, o.buyer_nickname, o.status, o.paid_amount_fen, o.refund_amount_fen, o.express_company, o.express_no, ' +
      'o.paid_at, o.shipped_at, o.confirm_receipt_at, o.settlement_unlock_at, o.created_at, a.title AS activity_title, a.activity_type, a.delivery_days, u.nickname AS captain_nickname, ' +
      "CASE WHEN o.status = 20 AND o.paid_at != '' AND o.paid_at < datetime('now', '-72 hours') THEN 1 ELSE 0 END AS ship_overdue_72h, " +
      "CASE WHEN a.activity_type = 'presale' AND o.status = 20 AND a.delivery_days > 15 THEN 1 ELSE 0 END AS presale_watch " +
      'FROM orders o LEFT JOIN activities a ON a.id = o.activity_id LEFT JOIN users u ON u.id = o.captain_id WHERE ' +
      where.join(' AND ');
    const res = pageOf(db, base, p, q, 'ORDER BY o.id DESC');
    const stat = db.get<Row>(
      "SELECT COUNT(*) AS total, SUM(CASE WHEN shipped_at != '' AND paid_at != '' AND (julianday(shipped_at) - julianday(paid_at)) * 24 <= 72 THEN 1 WHEN status IN (30, 40) AND shipped_at = '' THEN 1 ELSE 0 END) AS in72 FROM orders WHERE status IN (20, 30, 40)",
    ) || {};
    const total = num(stat.total);
    const autoDays = getSettingInt(db, 'auto_confirm_receipt_days', 7);
    return withData({
      ...res,
      stats: {
        ship_72h_rate: total ? Math.round((num(stat.in72) * 1000) / total) / 10 : 100,
        pending_ship: Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM orders WHERE status = 20')?.c ?? 0),
        overdue_72h: Number(
          db.get<{ c: number }>("SELECT COUNT(*) AS c FROM orders WHERE status = 20 AND paid_at != '' AND paid_at < datetime('now', '-72 hours')")?.c ?? 0,
        ),
        presale_orders: Number(
          db.get<{ c: number }>("SELECT COUNT(*) AS c FROM orders o JOIN activities a ON a.id = o.activity_id WHERE a.activity_type = 'presale'")?.c ?? 0,
        ),
        auto_confirm_receipt_days: autoDays,
        presale_unfreeze_days: getSettingInt(db, 'presale_unfreeze_days', 3),
      },
    });
  });
}
