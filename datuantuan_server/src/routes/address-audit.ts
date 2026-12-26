import crypto from 'node:crypto';
import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth } from '../middleware/auth.js';
import { resolvePlatformActor } from '../middleware/platform-rbac.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

type Row = Record<string, unknown>;

/** 0=团员不可修改地址, 1=发货前自动审核通过, 2=人工审核 */
export const ADDRESS_RULE_FORBIDDEN = 0;
export const ADDRESS_RULE_AUTO = 1;
export const ADDRESS_RULE_MANUAL = 2;
const DEFAULT_RULE = ADDRESS_RULE_MANUAL;

const RULE_LABELS: Record<number, string> = {
  [ADDRESS_RULE_FORBIDDEN]: '团员不可修改地址',
  [ADDRESS_RULE_AUTO]: '团员可修改地址且发货前自动审核通过',
  [ADDRESS_RULE_MANUAL]: '团员可修改地址但需要团长人工审核',
};

const STATUS_PENDING = 0;
const STATUS_APPROVED = 1;
const STATUS_REJECTED = 2;

const STATUS_LABELS: Record<number, string> = {
  [STATUS_PENDING]: '待审核',
  [STATUS_APPROVED]: '已通过',
  [STATUS_REJECTED]: '已驳回',
};

const ORDER_STATUS_LABELS: Record<number, string> = {
  10: '待支付',
  20: '待发货',
  30: '已发货',
  40: '已完成',
  50: '已取消',
  60: '已退款',
};

function isPlatformOrAdmin(db: DatabaseClient, request: FastifyRequest): boolean {
  return request.authUser?.role === 'admin' || Boolean(request.authUser && resolvePlatformActor(db, request.authUser));
}

function managedCaptainIds(db: DatabaseClient, request: FastifyRequest): number[] {
  const uid = Number(request.authUser?.userId || 0);
  const ids = new Set<number>();
  if (request.authUser?.role === 'captain') ids.add(uid);
  const rows = db.all<{ captain_id: number }>(
    "SELECT captain_id FROM captain_admins WHERE admin_user_id = ? AND status = 'active' AND perm_order_manage = 1",
    [uid],
  );
  for (const r of rows) ids.add(Number(r.captain_id));
  return [...ids].filter((n) => n > 0);
}

function resolveRuleCaptainId(db: DatabaseClient, request: FastifyRequest): number | null {
  if (isPlatformOrAdmin(db, request)) {
    const q = request.query as Record<string, unknown> | undefined;
    const fromQuery = Number(q?.captainId ?? q?.captain_id ?? 0);
    if (fromQuery > 0) return fromQuery;
  }
  const ids = managedCaptainIds(db, request);
  if (ids.length === 0) return null;
  const uid = Number(request.authUser?.userId || 0);
  if (ids.includes(uid)) return uid;
  return ids[0];
}

function readRule(db: DatabaseClient, captainId: number): number {
  const row = db.get<{ rule: number }>('SELECT rule FROM captain_address_audit_rules WHERE captain_id = ?', [captainId]);
  const rule = row ? Number(row.rule) : DEFAULT_RULE;
  return [ADDRESS_RULE_FORBIDDEN, ADDRESS_RULE_AUTO, ADDRESS_RULE_MANUAL].includes(rule) ? rule : DEFAULT_RULE;
}

function formatRule(captainId: number, rule: number) {
  return {
    captainId,
    captain_id: captainId,
    rule,
    modify_shipping_address_rule: rule,
    modifyShippingAddressRule: rule,
    ruleLabel: RULE_LABELS[rule] || RULE_LABELS[DEFAULT_RULE],
  };
}

function pickStr(b: Record<string, unknown>, keys: string[]): string {
  for (const k of keys) {
    if (b[k] !== undefined && b[k] !== null) return String(b[k]).trim();
  }
  return '';
}

function composeAfterAddress(b: Record<string, unknown>): {
  name: string;
  phone: string;
  address: string;
  province: string;
  city: string;
  district: string;
  detail: string;
} {
  const name = pickStr(b, ['receiverName', 'receiver_name', 'name']);
  const phone = pickStr(b, ['receiverPhone', 'receiver_phone', 'receiverMobile', 'receiver_mobile', 'phone', 'mobile']);
  const province = pickStr(b, ['province', 'receiverAddressProvince', 'receiver_address_province']);
  const city = pickStr(b, ['city', 'receiverAddressCity', 'receiver_address_city']);
  const district = pickStr(b, ['district', 'receiverAddressDistrict', 'receiver_address_district']);
  const detail = pickStr(b, ['detailAddress', 'detail_address', 'receiverAddressDetail', 'receiver_address_detail', 'address']);
  const full = pickStr(b, ['receiverAddress', 'receiver_address']);
  const address = full || `${province}${city}${district}${detail}`.trim();
  return { name, phone, address, province, city, district, detail };
}

function parseListStatus(raw: unknown): number | null | 'invalid' {
  if (raw === undefined || raw === null || raw === '') return null;
  const s = String(raw).trim();
  if (s === 'all' || s === '-1' || s === '全部') return null;
  if (s === 'pending' || s === '0' || s === '待审核') return STATUS_PENDING;
  if (s === 'approved' || s === '1' || s === '已通过') return STATUS_APPROVED;
  if (s === 'rejected' || s === '2' || s === '已驳回') return STATUS_REJECTED;
  return 'invalid';
}

function formatReceiver(name: string, phone: string, address: string): string {
  return `${name} ${phone} ${address}`.trim();
}

function enrichRequest(db: DatabaseClient, row: Row): Row {
  const order = db.get<Row>('SELECT * FROM orders WHERE id = ?', [Number(row.order_id)]);
  const activity = order?.activity_id
    ? db.get<Row>('SELECT title FROM activities WHERE id = ?', [Number(order.activity_id)])
    : undefined;
  const captain = db.get<Row>('SELECT nickname, shop_name, real_name FROM users WHERE id = ?', [Number(row.captain_id)]);
  const item = db.get<Row>(
    'SELECT goods_title, quantity FROM order_items WHERE order_id = ? ORDER BY id ASC LIMIT 1',
    [Number(row.order_id)],
  );
  const qtyRow = db.get<{ q: number }>('SELECT COALESCE(SUM(quantity), 0) AS q FROM order_items WHERE order_id = ?', [
    Number(row.order_id),
  ]);
  const status = Number(row.status);
  const orderStatus = Number(order?.status || 0);
  const beforeName = String(row.before_receiver_name || '');
  const beforePhone = String(row.before_receiver_phone || '');
  const beforeAddress = String(row.before_receiver_address || '');
  const afterName = String(row.after_receiver_name || '');
  const afterPhone = String(row.after_receiver_phone || '');
  const afterAddress = String(row.after_receiver_address || '');
  return {
    ...row,
    id: Number(row.id),
    orderId: Number(row.order_id),
    order_id: Number(row.order_id),
    orderNo: String(order?.order_sn || ''),
    order_sn: String(order?.order_sn || ''),
    captainId: Number(row.captain_id),
    buyerId: Number(row.buyer_id),
    status,
    auditStatus: status === STATUS_APPROVED ? 'approved' : status === STATUS_REJECTED ? 'rejected' : 'pending',
    auditStatusLabel: STATUS_LABELS[status] || '待审核',
    activityTitle: String(activity?.title || ''),
    ownerName: String(captain?.shop_name || captain?.nickname || captain?.real_name || ''),
    followNo: Number(row.order_id),
    nickname: String(order?.buyer_nickname || ''),
    goodsName: String(item?.goods_title || ''),
    quantity: Number(qtyRow?.q || item?.quantity || 0),
    orderTime: String(order?.created_at || ''),
    beforeInfo: formatReceiver(beforeName, beforePhone, beforeAddress),
    afterInfo: formatReceiver(afterName, afterPhone, afterAddress),
    remark: String(row.remark || order?.remark || ''),
    orderStatus,
    orderStatusLabel: ORDER_STATUS_LABELS[orderStatus] || String(orderStatus),
    currentReceiverName: String(order?.receiver_name || ''),
    currentReceiverPhone: String(order?.receiver_phone || ''),
    currentReceiverAddress: String(order?.receiver_address || ''),
  };
}

function applyApprovedAddress(db: DatabaseClient, requestId: number, reviewerId: number): Row {
  const reqRow = db.get<Row>('SELECT * FROM order_address_change_requests WHERE id = ?', [requestId])!;
  db.run(
    `UPDATE orders
     SET receiver_name = ?, receiver_phone = ?, receiver_address = ?, updated_at = datetime('now')
     WHERE id = ?`,
    [
      String(reqRow.after_receiver_name || ''),
      String(reqRow.after_receiver_phone || ''),
      String(reqRow.after_receiver_address || ''),
      Number(reqRow.order_id),
    ],
  );
  db.run(
    `UPDATE order_address_change_requests
     SET status = ?, reviewed_by = ?, reviewed_at = datetime('now'), updated_at = datetime('now')
     WHERE id = ?`,
    [STATUS_APPROVED, reviewerId, requestId],
  );
  return db.get<Row>('SELECT * FROM order_address_change_requests WHERE id = ?', [requestId])!;
}

function canAuditAddressRequest(db: DatabaseClient, request: FastifyRequest, requestCaptainId: number): boolean {
  if (isPlatformOrAdmin(db, request)) return true;
  const uid = Number(request.authUser?.userId || 0);
  if (uid > 0 && uid === requestCaptainId) return true;
  return managedCaptainIds(db, request).includes(requestCaptainId);
}

function loadOwnedRequest(
  db: DatabaseClient,
  request: FastifyRequest,
  id: number,
): { row: Row; order: Row } | { error: { http: number; code: number; msg: string } } {
  const row = db.get<Row>('SELECT * FROM order_address_change_requests WHERE id = ?', [id]);
  if (!row) return { error: { http: 404, code: 40440, msg: '改地址申请不存在' } };
  const order = db.get<Row>('SELECT * FROM orders WHERE id = ?', [Number(row.order_id)]);
  if (!order) return { error: { http: 404, code: 40404, msg: '订单不存在' } };
  if (!canAuditAddressRequest(db, request, Number(row.captain_id))) {
    return { error: { http: 403, code: 40303, msg: '无权审核该改地址申请' } };
  }
  return { row, order };
}

export function registerAddressAuditRoutes(app: FastifyInstance, db: DatabaseClient): void {
  app.get('/api/address-audit/rule', { preHandler: requireAuth }, async (request, reply) => {
    const captainId = resolveRuleCaptainId(db, request);
    if (!captainId) {
      return reply.code(403).send(fail(40303, '仅团长可读取改地址审核规则'));
    }
    return ok(formatRule(captainId, readRule(db, captainId)));
  });

  app.put<{ Body: Record<string, unknown> }>(
    '/api/address-audit/rule',
    { preHandler: requireAuth },
    async (request, reply) => {
      const captainId = resolveRuleCaptainId(db, request);
      if (!captainId) {
        return reply.code(403).send(fail(40303, '仅团长可保存改地址审核规则'));
      }
      if (!isPlatformOrAdmin(db, request) && Number(request.authUser!.userId) !== captainId) {
        const admin = db.get<Row>(
          "SELECT perm_order_manage FROM captain_admins WHERE captain_id = ? AND admin_user_id = ? AND status = 'active'",
          [captainId, request.authUser!.userId],
        );
        if (!admin || Number(admin.perm_order_manage) !== 1) {
          return reply.code(403).send(fail(40303, '仅团长可保存改地址审核规则'));
        }
      }
      const b = request.body || {};
      const raw = b.rule ?? b.modify_shipping_address_rule ?? b.modifyShippingAddressRule;
      const rule = Number(raw);
      if (![ADDRESS_RULE_FORBIDDEN, ADDRESS_RULE_AUTO, ADDRESS_RULE_MANUAL].includes(rule)) {
        return reply.code(400).send(fail(40040, '审核规则仅支持 0（不可修改）、1（发货前自动通过）、2（人工审核）'));
      }
      db.run(
        `INSERT INTO captain_address_audit_rules (captain_id, rule, updated_at)
         VALUES (?, ?, datetime('now'))
         ON CONFLICT(captain_id) DO UPDATE SET rule = excluded.rule, updated_at = datetime('now')`,
        [captainId, rule],
      );
      return ok(formatRule(captainId, rule));
    },
  );

  app.post<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/orders/:id/address-change',
    { preHandler: requireAuth },
    async (request, reply) => {
      const orderId = Number(request.params.id);
      const order = db.get<Row>('SELECT * FROM orders WHERE id = ?', [orderId]);
      if (!order) {
        return reply.code(404).send(fail(40404, '订单不存在'));
      }
      if (Number(order.buyer_id) !== Number(request.authUser!.userId)) {
        return reply.code(403).send(fail(40303, '仅下单团员可提交改地址申请'));
      }

      const orderStatus = Number(order.status);
      if (orderStatus !== 10 && orderStatus !== 20) {
        return reply.code(409).send(fail(40942, '仅待支付或待发货订单可申请改地址'));
      }

      const captainId = Number(order.captain_id);
      const rule = readRule(db, captainId);
      if (rule === ADDRESS_RULE_FORBIDDEN) {
        return reply.code(409).send(fail(40943, '当前团长不允许团员修改地址'));
      }

      const pending = db.get<{ id: number }>(
        'SELECT id FROM order_address_change_requests WHERE order_id = ? AND status = ?',
        [orderId, STATUS_PENDING],
      );
      if (pending) {
        return reply.code(409).send(fail(40940, '该订单已有待审核的改地址申请'));
      }

      const after = composeAfterAddress(request.body || {});
      if (!after.name) return reply.code(400).send(fail(40041, '收货人姓名不能为空'));
      if (!after.phone) return reply.code(400).send(fail(40042, '收货人手机号不能为空'));
      if (!after.address) return reply.code(400).send(fail(40043, '收货地址不能为空'));

      const same =
        after.name === String(order.receiver_name || '') &&
        after.phone === String(order.receiver_phone || '') &&
        after.address === String(order.receiver_address || '');
      if (same) {
        return reply.code(400).send(fail(40044, '新地址与当前收件信息相同'));
      }

      const remark = pickStr(request.body || {}, ['remark', 'reason']);
      const requestSn = `AC${Date.now()}${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
      const autoApprove = rule === ADDRESS_RULE_AUTO;

      const createdId = db.transaction(() => {
        const res = db.run(
          `INSERT INTO order_address_change_requests
            (request_sn, order_id, captain_id, buyer_id, status,
             before_receiver_name, before_receiver_phone, before_receiver_address,
             after_receiver_name, after_receiver_phone, after_receiver_address,
             after_province, after_city, after_district, after_detail, remark)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            requestSn,
            orderId,
            captainId,
            Number(order.buyer_id),
            STATUS_PENDING,
            String(order.receiver_name || ''),
            String(order.receiver_phone || ''),
            String(order.receiver_address || ''),
            after.name,
            after.phone,
            after.address,
            after.province,
            after.city,
            after.district,
            after.detail,
            remark,
          ],
        );
        const id = res.lastInsertRowid;
        if (autoApprove) {
          applyApprovedAddress(db, id, captainId);
        }
        return id;
      });

      const created = enrichRequest(db, db.get<Row>('SELECT * FROM order_address_change_requests WHERE id = ?', [createdId])!);
      const latestOrder = db.get<Row>('SELECT * FROM orders WHERE id = ?', [orderId]);
      return reply.code(201).send(ok({ request: created, order: latestOrder, autoApproved: autoApprove }));
    },
  );

  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/address-audit/requests',
    { preHandler: requireAuth },
    async (request, reply) => {
      const { page, pageSize, offset } = parsePageParams(request.query);
      const status = parseListStatus(
        request.query.status ?? request.query.auditStatus ?? request.query.apply_modify_address_status,
      );
      if (status === 'invalid') {
        return reply.code(400).send(fail(40045, '审核状态仅支持全部/待审核/已通过/已驳回'));
      }

      const where: string[] = ['1=1'];
      const params: SqlValue[] = [];
      if (!isPlatformOrAdmin(db, request)) {
        const captainIds = managedCaptainIds(db, request);
        if (captainIds.length === 0) {
          return reply.code(403).send(fail(40303, '仅团长可查询改地址申请'));
        }
        const ph = captainIds.map(() => '?').join(',');
        where.push(`r.captain_id IN (${ph})`);
        params.push(...captainIds);
      }

      if (status !== null) {
        where.push('r.status = ?');
        params.push(status);
      }
      const orderNo = String(request.query.orderNo ?? request.query.order_no ?? request.query.keyword ?? '').trim();
      if (orderNo) {
        where.push('(o.order_sn LIKE ? OR CAST(r.order_id AS TEXT) = ?)');
        params.push(`%${orderNo}%`, orderNo);
      }

      const whereSql = where.join(' AND ');
      const total = Number(
        db.get<{ c: number }>(
          `SELECT COUNT(*) AS c
           FROM order_address_change_requests r
           LEFT JOIN orders o ON o.id = r.order_id
           WHERE ${whereSql}`,
          params,
        )?.c ?? 0,
      );
      const pendingCount = Number(
        db.get<{ c: number }>(
          `SELECT COUNT(*) AS c FROM order_address_change_requests r WHERE ${
            isPlatformOrAdmin(db, request)
              ? '1=1'
              : `r.captain_id IN (${managedCaptainIds(db, request).map(() => '?').join(',')})`
          } AND r.status = ?`,
          isPlatformOrAdmin(db, request)
            ? [STATUS_PENDING]
            : [...managedCaptainIds(db, request), STATUS_PENDING],
        )?.c ?? 0,
      );
      const rows = db.all<Row>(
        `SELECT r.*
         FROM order_address_change_requests r
         LEFT JOIN orders o ON o.id = r.order_id
         WHERE ${whereSql}
         ORDER BY r.id DESC
         LIMIT ? OFFSET ?`,
        [...params, pageSize, offset],
      );
      return ok({
        page,
        pageSize,
        total,
        pendingCount,
        pending_count: pendingCount,
        list: rows.map((r) => enrichRequest(db, r)),
      });
    },
  );

  app.get<{ Params: { id: string } }>(
    '/api/address-audit/requests/:id',
    { preHandler: requireAuth },
    async (request, reply) => {
      const loaded = loadOwnedRequest(db, request, Number(request.params.id));
      if ('error' in loaded) {
        return reply.code(loaded.error.http).send(fail(loaded.error.code, loaded.error.msg));
      }
      return ok(enrichRequest(db, loaded.row));
    },
  );

  const review = (action: 'approve' | 'reject') =>
    async (
      request: FastifyRequest<{ Params: { id: string }; Body: Record<string, unknown> }>,
      reply: { code: (n: number) => { send: (b: unknown) => unknown } },
    ) => {
      const loaded = loadOwnedRequest(db, request, Number(request.params.id));
      if ('error' in loaded) {
        return reply.code(loaded.error.http).send(fail(loaded.error.code, loaded.error.msg));
      }
      if (Number(loaded.row.status) !== STATUS_PENDING) {
        return reply.code(409).send(fail(40941, '该改地址申请已审核，不可重复处理'));
      }
      const orderStatus = Number(loaded.order.status);
      if (action === 'approve' && orderStatus !== 10 && orderStatus !== 20) {
        return reply.code(409).send(fail(40942, '订单已发货或已结束，不能通过改地址申请'));
      }

      const reviewerId = Number(request.authUser!.userId);
      if (action === 'reject') {
        const reason = pickStr(request.body || {}, ['reason', 'rejectReason', 'reject_reason', 'remark']);
        db.run(
          `UPDATE order_address_change_requests
           SET status = ?, reject_reason = ?, reviewed_by = ?, reviewed_at = datetime('now'), updated_at = datetime('now')
           WHERE id = ?`,
          [STATUS_REJECTED, reason, reviewerId, Number(loaded.row.id)],
        );
      } else {
        db.transaction(() => {
          applyApprovedAddress(db, Number(loaded.row.id), reviewerId);
        });
      }

      const updated = db.get<Row>('SELECT * FROM order_address_change_requests WHERE id = ?', [Number(loaded.row.id)])!;
      const order = db.get<Row>('SELECT * FROM orders WHERE id = ?', [Number(loaded.row.order_id)]);
      return ok({ request: enrichRequest(db, updated), order });
    };

  app.post<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/address-audit/requests/:id/approve',
    { preHandler: requireAuth },
    review('approve') as never,
  );
  app.put<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/address-audit/requests/:id/approve',
    { preHandler: requireAuth },
    review('approve') as never,
  );
  app.post<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/address-audit/requests/:id/reject',
    { preHandler: requireAuth },
    review('reject') as never,
  );
  app.put<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/address-audit/requests/:id/reject',
    { preHandler: requireAuth },
    review('reject') as never,
  );
}
