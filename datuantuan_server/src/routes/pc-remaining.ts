import { reverseFrozenForOrder } from '../services/wallet-freeze.js';
import crypto from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireCaptain } from '../middleware/auth.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

function parseJsonArray<T = unknown>(raw: unknown): T[] {
  if (Array.isArray(raw)) return raw as T[];
  try {
    const parsed = JSON.parse(String(raw || '[]'));
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function formatViolation(row: Record<string, unknown>) {
  return {
    id: Number(row.id),
    violationSn: String(row.violation_sn || ''),
    captainId: Number(row.captain_id),
    type: String(row.type || ''),
    title: String(row.title || ''),
    reason: String(row.reason || ''),
    penalty: String(row.penalty || ''),
    status: Number(row.status ?? 1),
    appealReason: String(row.appeal_reason || ''),
    appealEvidence: parseJsonArray<string>(row.appeal_evidence_json),
    appealedAt: String(row.appealed_at || ''),
    createdAt: String(row.created_at || ''),
    updatedAt: String(row.updated_at || ''),
  };
}

function formatShopProfile(row: Record<string, unknown>) {
  return {
    captainId: Number(row.captain_id),
    shopName: String(row.shop_name || ''),
    intro: String(row.intro || ''),
    logoUrl: String(row.logo_url || ''),
    servicePhone: String(row.service_phone || ''),
    serviceWechat: String(row.service_wechat || ''),
    licenseType: String(row.license_type || '企业营业执照'),
    licenseNo: String(row.license_no || ''),
    licenseImageUrl: String(row.license_image_url || ''),
    foodLicenseImageUrl: String(row.food_license_image_url || ''),
    licenseStatus: Number(row.license_status ?? 0),
    updatedAt: String(row.updated_at || ''),
  };
}

function formatDistributionRoute(row: Record<string, unknown>) {
  return {
    id: Number(row.id),
    captainId: Number(row.captain_id),
    name: String(row.name || ''),
    driverName: String(row.driver_name || ''),
    driverPhone: String(row.driver_phone || ''),
    vehicleNo: String(row.vehicle_no || ''),
    pickupPointIds: parseJsonArray<number>(row.pickup_point_ids_json).map((n) => Number(n)),
    stops: parseJsonArray<string>(row.stops_json).map((s) => String(s)),
    scheduleTime: String(row.schedule_time || ''),
    status: Number(row.status ?? 1),
    remark: String(row.remark || ''),
    createdAt: String(row.created_at || ''),
    updatedAt: String(row.updated_at || ''),
  };
}

function formatVerification(row: Record<string, unknown>) {
  return {
    id: Number(row.id),
    verifyCode: String(row.verify_code || ''),
    orderId: Number(row.order_id),
    orderSn: String(row.order_sn || ''),
    captainId: Number(row.captain_id),
    pickupPointId: row.pickup_point_id !== null && row.pickup_point_id !== undefined ? Number(row.pickup_point_id) : null,
    pickupPointName: String(row.pickup_point_name || ''),
    buyerNickname: String(row.buyer_nickname || ''),
    buyerPhone: String(row.buyer_phone || ''),
    status: Number(row.status ?? 0),
    operatorName: String(row.operator_name || ''),
    verifiedAt: String(row.verified_at || ''),
    orderStatus: row.order_status !== undefined ? Number(row.order_status) : undefined,
    paidAmountFen: row.paid_amount_fen !== undefined ? Number(row.paid_amount_fen) : undefined,
    createdAt: String(row.created_at || ''),
  };
}

function formatBatchRefundTask(row: Record<string, unknown>) {
  return {
    id: Number(row.id),
    taskSn: String(row.task_sn || ''),
    captainId: Number(row.captain_id),
    operatorName: String(row.operator_name || ''),
    reason: String(row.reason || ''),
    totalCount: Number(row.total_count || 0),
    succeededCount: Number(row.succeeded_count || 0),
    failedCount: Number(row.failed_count || 0),
    totalRefundFen: Number(row.total_refund_fen || 0),
    status: Number(row.status ?? 1),
    items: parseJsonArray<Record<string, unknown>>(row.items_json),
    createdAt: String(row.created_at || ''),
  };
}

export function registerPcRemainingRoutes(app: FastifyInstance, db: DatabaseClient): void {
  // ===== 1. 违规记录 & 申诉 =====
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/violations',
    { preHandler: requireCaptain },
    async (request) => {
      const captainId = request.authUser!.userId;
      const { page, pageSize, offset } = parsePageParams(request.query);
      const where: string[] = ['captain_id = ?'];
      const params: SqlValue[] = [captainId];

      if (request.query.status !== undefined && request.query.status !== '') {
        where.push('status = ?');
        params.push(Number(request.query.status));
      }
      if (request.query.type) {
        where.push('type = ?');
        params.push(String(request.query.type).trim());
      }
      if (request.query.keyword) {
        const kw = `%${String(request.query.keyword).trim()}%`;
        where.push('(violation_sn LIKE ? OR title LIKE ? OR reason LIKE ?)');
        params.push(kw, kw, kw);
      }

      const whereSql = where.join(' AND ');
      const total = Number(
        db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM violations WHERE ${whereSql}`, params)?.c ?? 0,
      );
      const rows = db.all<Record<string, unknown>>(
        `SELECT * FROM violations WHERE ${whereSql} ORDER BY id DESC LIMIT ? OFFSET ?`,
        [...params, pageSize, offset],
      );
      return ok({ page, pageSize, total, list: rows.map(formatViolation) });
    },
  );

  app.post<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/violations/:id/appeal',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const captainId = request.authUser!.userId;
      const id = Number(request.params.id);
      const existing = db.get<Record<string, unknown>>(
        'SELECT * FROM violations WHERE id = ? AND captain_id = ?',
        [id, captainId],
      );
      if (!existing) {
        return reply.code(404).send(fail(40450, '违规记录不存在'));
      }
      if (Number(existing.status) !== 1 && Number(existing.status) !== 4) {
        return reply.code(409).send(fail(40950, '当前违规记录状态不支持提交申诉'));
      }

      const b = request.body || {};
      const appealReason = String(b.appealReason ?? b.appeal_reason ?? b.reason ?? '').trim();
      const rawEvidence = b.appealEvidence ?? b.appeal_evidence ?? b.evidence ?? b.images ?? [];
      const evidenceList = Array.isArray(rawEvidence)
        ? rawEvidence.map((item) => String(item).trim()).filter(Boolean)
        : [];

      if (!appealReason) {
        return reply.code(400).send(fail(40050, '申诉理由不能为空'));
      }

      db.run(
        `UPDATE violations
         SET status = 2, appeal_reason = ?, appeal_evidence_json = ?,
             appealed_at = datetime('now'), updated_at = datetime('now')
         WHERE id = ? AND captain_id = ?`,
        [appealReason, JSON.stringify(evidenceList), id, captainId],
      );
      const updated = db.get<Record<string, unknown>>('SELECT * FROM violations WHERE id = ?', [id])!;
      return ok(formatViolation(updated));
    },
  );

  // ===== 2. 店铺资料 & 资质证照 =====
  app.get('/api/shop/profile', { preHandler: requireCaptain }, async (request) => {
    const captainId = request.authUser!.userId;
    let row = db.get<Record<string, unknown>>(
      'SELECT * FROM shop_profiles WHERE captain_id = ?',
      [captainId],
    );
    if (!row) {
      const user = db.get<Record<string, unknown>>('SELECT * FROM users WHERE id = ?', [captainId]);
      const shopName = String(user?.shop_name || user?.nickname || '大团团精选店');
      const phone = String(user?.phone || '');
      const avatar = String(user?.avatar_url || '');
      db.run(
        `INSERT INTO shop_profiles (captain_id, shop_name, logo_url, service_phone, license_status)
         VALUES (?, ?, ?, ?, 0)`,
        [captainId, shopName, avatar, phone],
      );
      row = db.get<Record<string, unknown>>(
        'SELECT * FROM shop_profiles WHERE captain_id = ?',
        [captainId],
      )!;
    }
    return ok(formatShopProfile(row));
  });

  app.put<{ Body: Record<string, unknown> }>(
    '/api/shop/profile',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const captainId = request.authUser!.userId;
      const b = request.body || {};
      const existing = db.get<Record<string, unknown>>(
        'SELECT * FROM shop_profiles WHERE captain_id = ?',
        [captainId],
      );
      const user = db.get<Record<string, unknown>>('SELECT * FROM users WHERE id = ?', [captainId]);

      const shopName =
        b.shopName !== undefined || b.shop_name !== undefined
          ? String(b.shopName ?? b.shop_name ?? '').trim()
          : String(existing?.shop_name || user?.shop_name || user?.nickname || '');
      if (!shopName) {
        return reply.code(400).send(fail(40051, '店铺名称不能为空'));
      }

      const intro =
        b.intro !== undefined ? String(b.intro).trim() : String(existing?.intro || '');
      const logoUrl =
        b.logoUrl !== undefined || b.logo_url !== undefined
          ? String(b.logoUrl ?? b.logo_url ?? '').trim()
          : String(existing?.logo_url || '');
      const servicePhone =
        b.servicePhone !== undefined || b.service_phone !== undefined
          ? String(b.servicePhone ?? b.service_phone ?? '').trim()
          : String(existing?.service_phone || user?.phone || '');
      const serviceWechat =
        b.serviceWechat !== undefined || b.service_wechat !== undefined
          ? String(b.serviceWechat ?? b.service_wechat ?? '').trim()
          : String(existing?.service_wechat || '');
      const licenseType =
        b.licenseType !== undefined || b.license_type !== undefined
          ? String(b.licenseType ?? b.license_type ?? '').trim()
          : String(existing?.license_type || '企业营业执照');
      const licenseNo =
        b.licenseNo !== undefined || b.license_no !== undefined
          ? String(b.licenseNo ?? b.license_no ?? '').trim()
          : String(existing?.license_no || '');
      const licenseImageUrl =
        b.licenseImageUrl !== undefined || b.license_image_url !== undefined
          ? String(b.licenseImageUrl ?? b.license_image_url ?? '').trim()
          : String(existing?.license_image_url || '');
      const foodLicenseImageUrl =
        b.foodLicenseImageUrl !== undefined || b.food_license_image_url !== undefined
          ? String(b.foodLicenseImageUrl ?? b.food_license_image_url ?? '').trim()
          : String(existing?.food_license_image_url || '');
      const licenseStatus =
        b.licenseStatus !== undefined || b.license_status !== undefined
          ? Number(b.licenseStatus ?? b.license_status)
          : licenseImageUrl && Number(existing?.license_status ?? 0) === 0
            ? 1
            : Number(existing?.license_status ?? 0);

      db.transaction(() => {
        if (existing) {
          db.run(
            `UPDATE shop_profiles
             SET shop_name = ?, intro = ?, logo_url = ?, service_phone = ?, service_wechat = ?,
                 license_type = ?, license_no = ?, license_image_url = ?, food_license_image_url = ?,
                 license_status = ?, updated_at = datetime('now')
             WHERE captain_id = ?`,
            [
              shopName,
              intro,
              logoUrl,
              servicePhone,
              serviceWechat,
              licenseType,
              licenseNo,
              licenseImageUrl,
              foodLicenseImageUrl,
              licenseStatus,
              captainId,
            ],
          );
        } else {
          db.run(
            `INSERT INTO shop_profiles
              (captain_id, shop_name, intro, logo_url, service_phone, service_wechat,
               license_type, license_no, license_image_url, food_license_image_url, license_status)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              captainId,
              shopName,
              intro,
              logoUrl,
              servicePhone,
              serviceWechat,
              licenseType,
              licenseNo,
              licenseImageUrl,
              foodLicenseImageUrl,
              licenseStatus,
            ],
          );
        }
        db.run("UPDATE users SET shop_name = ?, updated_at = datetime('now') WHERE id = ?", [
          shopName,
          captainId,
        ]);
      });

      const updated = db.get<Record<string, unknown>>(
        'SELECT * FROM shop_profiles WHERE captain_id = ?',
        [captainId],
      )!;
      return ok(formatShopProfile(updated));
    },
  );

  // ===== 3. 配送路线 CRUD（按团长隔离） =====
  app.get<{ Querystring: { status?: string; keyword?: string } }>(
    '/api/distribution-routes',
    { preHandler: requireCaptain },
    async (request) => {
      const captainId = request.authUser!.userId;
      const where: string[] = ['captain_id = ?'];
      const params: SqlValue[] = [captainId];

      if (request.query.status !== undefined && request.query.status !== '') {
        where.push('status = ?');
        params.push(Number(request.query.status));
      }
      if (request.query.keyword) {
        const kw = `%${String(request.query.keyword).trim()}%`;
        where.push('(name LIKE ? OR driver_name LIKE ? OR vehicle_no LIKE ?)');
        params.push(kw, kw, kw);
      }

      const rows = db.all<Record<string, unknown>>(
        `SELECT * FROM distribution_routes WHERE ${where.join(' AND ')} ORDER BY id DESC`,
        params,
      );
      const list = rows.map(formatDistributionRoute);
      return ok({ total: list.length, list });
    },
  );

  app.post<{ Body: Record<string, unknown> }>(
    '/api/distribution-routes',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const captainId = request.authUser!.userId;
      const b = request.body || {};
      const name = String(b.name ?? '').trim();
      if (!name) {
        return reply.code(400).send(fail(40052, '配送路线名称不能为空'));
      }

      const driverName = String(b.driverName ?? b.driver_name ?? '').trim();
      const driverPhone = String(b.driverPhone ?? b.driver_phone ?? '').trim();
      const vehicleNo = String(b.vehicleNo ?? b.vehicle_no ?? '').trim();
      const pickupPointIds = parseJsonArray<number>(b.pickupPointIds ?? b.pickup_point_ids ?? [])
        .map((n) => Number(n))
        .filter((n) => Number.isFinite(n) && n > 0);
      const stops = parseJsonArray<string>(b.stops ?? [])
        .map((s) => String(s).trim())
        .filter(Boolean);
      const scheduleTime = String(b.scheduleTime ?? b.schedule_time ?? '08:00').trim();
      const status = b.status !== undefined ? (Number(b.status) === 0 ? 0 : 1) : 1;
      const remark = String(b.remark ?? '').trim();

      const res = db.run(
        `INSERT INTO distribution_routes
          (captain_id, name, driver_name, driver_phone, vehicle_no, pickup_point_ids_json, stops_json, schedule_time, status, remark)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          captainId,
          name,
          driverName,
          driverPhone,
          vehicleNo,
          JSON.stringify(pickupPointIds),
          JSON.stringify(stops),
          scheduleTime,
          status,
          remark,
        ],
      );
      const created = db.get<Record<string, unknown>>(
        'SELECT * FROM distribution_routes WHERE id = ?',
        [res.lastInsertRowid],
      )!;
      return reply.code(201).send(ok(formatDistributionRoute(created)));
    },
  );

  app.put<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/distribution-routes/:id',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const captainId = request.authUser!.userId;
      const id = Number(request.params.id);
      const existing = db.get<Record<string, unknown>>(
        'SELECT * FROM distribution_routes WHERE id = ? AND captain_id = ?',
        [id, captainId],
      );
      if (!existing) {
        return reply.code(404).send(fail(40452, '配送路线不存在'));
      }

      const b = request.body || {};
      const name = b.name !== undefined ? String(b.name).trim() : String(existing.name);
      if (!name) {
        return reply.code(400).send(fail(40052, '配送路线名称不能为空'));
      }

      const driverName =
        b.driverName !== undefined || b.driver_name !== undefined
          ? String(b.driverName ?? b.driver_name ?? '').trim()
          : String(existing.driver_name);
      const driverPhone =
        b.driverPhone !== undefined || b.driver_phone !== undefined
          ? String(b.driverPhone ?? b.driver_phone ?? '').trim()
          : String(existing.driver_phone);
      const vehicleNo =
        b.vehicleNo !== undefined || b.vehicle_no !== undefined
          ? String(b.vehicleNo ?? b.vehicle_no ?? '').trim()
          : String(existing.vehicle_no);
      const pickupPointIdsJson =
        b.pickupPointIds !== undefined || b.pickup_point_ids !== undefined
          ? JSON.stringify(
              parseJsonArray<number>(b.pickupPointIds ?? b.pickup_point_ids ?? [])
                .map((n) => Number(n))
                .filter((n) => Number.isFinite(n) && n > 0),
            )
          : String(existing.pickup_point_ids_json || '[]');
      const stopsJson =
        b.stops !== undefined
          ? JSON.stringify(parseJsonArray<string>(b.stops).map((s) => String(s).trim()).filter(Boolean))
          : String(existing.stops_json || '[]');
      const scheduleTime =
        b.scheduleTime !== undefined || b.schedule_time !== undefined
          ? String(b.scheduleTime ?? b.schedule_time ?? '').trim()
          : String(existing.schedule_time);
      const status =
        b.status !== undefined ? (Number(b.status) === 0 ? 0 : 1) : Number(existing.status);
      const remark = b.remark !== undefined ? String(b.remark).trim() : String(existing.remark);

      db.run(
        `UPDATE distribution_routes
         SET name = ?, driver_name = ?, driver_phone = ?, vehicle_no = ?,
             pickup_point_ids_json = ?, stops_json = ?, schedule_time = ?,
             status = ?, remark = ?, updated_at = datetime('now')
         WHERE id = ? AND captain_id = ?`,
        [
          name,
          driverName,
          driverPhone,
          vehicleNo,
          pickupPointIdsJson,
          stopsJson,
          scheduleTime,
          status,
          remark,
          id,
          captainId,
        ],
      );
      const updated = db.get<Record<string, unknown>>(
        'SELECT * FROM distribution_routes WHERE id = ?',
        [id],
      )!;
      return ok(formatDistributionRoute(updated));
    },
  );

  app.delete<{ Params: { id: string } }>(
    '/api/distribution-routes/:id',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const captainId = request.authUser!.userId;
      const id = Number(request.params.id);
      const res = db.run('DELETE FROM distribution_routes WHERE id = ? AND captain_id = ?', [
        id,
        captainId,
      ]);
      if (res.changes === 0) {
        return reply.code(404).send(fail(40452, '配送路线不存在'));
      }
      return ok({ id, deleted: true });
    },
  );

  // ===== 4. 核销记录查询（及核销动作） =====
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/verifications',
    { preHandler: requireCaptain },
    async (request) => {
      const captainId = request.authUser!.userId;
      // Ensure every real order for this captain has a corresponding verification record
      const missingOrders = db.all<{
        id: number;
        order_sn: string;
        buyer_nickname: string;
        buyer_phone: string;
        status: number;
      }>(
        `SELECT o.id, o.order_sn, o.buyer_nickname, o.buyer_phone, o.status
         FROM orders o
         LEFT JOIN order_verifications v ON v.order_id = o.id
         WHERE o.captain_id = ? AND v.id IS NULL
         ORDER BY o.id ASC`,
        [captainId],
      );
      if (missingOrders.length > 0) {
        const defaultPickup = db.get<{ id: number; name: string }>(
          'SELECT id, name FROM pickup_points WHERE captain_id = ? AND status = 1 ORDER BY id ASC LIMIT 1',
          [captainId],
        );
        db.transaction(() => {
          for (const o of missingOrders) {
            const isVerified = Number(o.status) === 40;
            db.run(
              `INSERT OR IGNORE INTO order_verifications
                (verify_code, order_id, order_sn, captain_id, pickup_point_id, pickup_point_name, buyer_nickname, buyer_phone, status, operator_name, verified_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
              [
                `HX${o.order_sn}`,
                Number(o.id),
                o.order_sn,
                captainId,
                defaultPickup ? Number(defaultPickup.id) : null,
                defaultPickup ? defaultPickup.name : '默认自提点',
                o.buyer_nickname || '团购买家',
                o.buyer_phone || '',
                isVerified ? 1 : 0,
                isVerified ? '系统核销' : '',
                isVerified ? new Date().toISOString().slice(0, 19).replace('T', ' ') : '',
              ],
            );
          }
        });
      }
      const { page, pageSize, offset } = parsePageParams(request.query);
      const where: string[] = ['v.captain_id = ?'];
      const params: SqlValue[] = [captainId];

      if (request.query.status !== undefined && request.query.status !== '') {
        where.push('v.status = ?');
        params.push(Number(request.query.status));
      }
      const verifyCode = String(request.query.verifyCode ?? request.query.verify_code ?? '').trim();
      if (verifyCode) {
        where.push('v.verify_code LIKE ?');
        params.push(`%${verifyCode}%`);
      }
      const phone = String(request.query.phone ?? request.query.buyerPhone ?? '').trim();
      if (phone) {
        where.push('v.buyer_phone LIKE ?');
        params.push(`%${phone}%`);
      }
      if (request.query.keyword) {
        const kw = `%${String(request.query.keyword).trim()}%`;
        where.push(
          '(v.verify_code LIKE ? OR v.order_sn LIKE ? OR v.buyer_nickname LIKE ? OR v.buyer_phone LIKE ? OR v.pickup_point_name LIKE ?)',
        );
        params.push(kw, kw, kw, kw, kw);
      }

      const whereSql = where.join(' AND ');
      const total = Number(
        db.get<{ c: number }>(
          `SELECT COUNT(*) AS c FROM order_verifications v WHERE ${whereSql}`,
          params,
        )?.c ?? 0,
      );
      const rows = db.all<Record<string, unknown>>(
        `SELECT v.*, o.status AS order_status, o.paid_amount_fen
         FROM order_verifications v
         LEFT JOIN orders o ON o.id = v.order_id
         WHERE ${whereSql}
         ORDER BY v.id DESC
         LIMIT ? OFFSET ?`,
        [...params, pageSize, offset],
      );
      return ok({ page, pageSize, total, list: rows.map(formatVerification) });
    },
  );

  app.post<{ Params: { id: string } }>(
    '/api/verifications/:id/verify',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const captainId = request.authUser!.userId;
      const id = Number(request.params.id);
      const existing = db.get<Record<string, unknown>>(
        'SELECT * FROM order_verifications WHERE id = ? AND captain_id = ?',
        [id, captainId],
      );
      if (!existing) {
        return reply.code(404).send(fail(40453, '核销记录不存在'));
      }
      if (Number(existing.status) === 1) {
        return reply.code(409).send(fail(40953, '该核销码已完成核销'));
      }
      const user = db.get<{ nickname: string }>('SELECT nickname FROM users WHERE id = ?', [captainId]);
      const operatorName = user?.nickname || '团长';
      db.transaction(() => {
        db.run(
          `UPDATE order_verifications
           SET status = 1, operator_name = ?, verified_at = datetime('now')
           WHERE id = ? AND captain_id = ?`,
          [operatorName, id, captainId],
        );
        db.run(
          "UPDATE orders SET status = 40, updated_at = datetime('now') WHERE id = ? AND status IN (20, 30)",
          [Number(existing.order_id)],
        );
      });
      const updated = db.get<Record<string, unknown>>(
        `SELECT v.*, o.status AS order_status, o.paid_amount_fen
         FROM order_verifications v
         LEFT JOIN orders o ON o.id = v.order_id
         WHERE v.id = ?`,
        [id],
      )!;
      return ok(formatVerification(updated));
    },
  );

  // ===== 5. 批量退款任务记录与执行 =====
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/orders/batch-refund-tasks',
    { preHandler: requireCaptain },
    async (request) => {
      const captainId = request.authUser!.userId;
      const { page, pageSize, offset } = parsePageParams(request.query);
      const total = Number(
        db.get<{ c: number }>(
          'SELECT COUNT(*) AS c FROM batch_refund_tasks WHERE captain_id = ?',
          [captainId],
        )?.c ?? 0,
      );
      const rows = db.all<Record<string, unknown>>(
        `SELECT * FROM batch_refund_tasks
         WHERE captain_id = ?
         ORDER BY id DESC
         LIMIT ? OFFSET ?`,
        [captainId, pageSize, offset],
      );
      return ok({ page, pageSize, total, list: rows.map(formatBatchRefundTask) });
    },
  );

  app.post<{
    Body: {
      items?: Array<{ orderId?: number; order_id?: number; amountFen?: number; amount_fen?: number; reason?: string }>;
      orderIds?: number[];
      reason?: string;
    };
  }>('/api/orders/batch-refund-tasks', { preHandler: requireCaptain }, async (request, reply) => {
    const captainId = request.authUser!.userId;
    const b = request.body || {};
    const defaultReason = String(b.reason || '团长批量退款').trim() || '团长批量退款';

    const normalizedItems: Array<{ orderId: number; amountFen?: number; reason: string }> = [];
    if (Array.isArray(b.items) && b.items.length > 0) {
      for (const it of b.items) {
        normalizedItems.push({
          orderId: Number(it.orderId ?? it.order_id ?? 0),
          amountFen:
            it.amountFen !== undefined || it.amount_fen !== undefined
              ? Math.floor(Number(it.amountFen ?? it.amount_fen))
              : undefined,
          reason: String(it.reason || defaultReason).trim() || defaultReason,
        });
      }
    } else if (Array.isArray(b.orderIds) && b.orderIds.length > 0) {
      for (const oid of b.orderIds) {
        normalizedItems.push({ orderId: Number(oid), reason: defaultReason });
      }
    }

    if (normalizedItems.length === 0) {
      return reply.code(400).send(fail(40054, 'items 或 orderIds 不能为空'));
    }

    // Strict pre-validation: reject invalid, non-existent, or unauthorized orders before creating any task
    const invalidOrderIds: number[] = [];
    const missingOrderIds: number[] = [];
    const unauthorizedOrderIds: number[] = [];
    const preloadedOrders = new Map<number, Record<string, unknown>>();

    for (const item of normalizedItems) {
      if (!Number.isInteger(item.orderId) || item.orderId <= 0) {
        invalidOrderIds.push(item.orderId);
        continue;
      }
      if (preloadedOrders.has(item.orderId)) continue;
      const order = db.get<Record<string, unknown>>(
        `SELECT o.*, ga.captain_id AS activity_captain_id
         FROM orders o
         LEFT JOIN activities ga ON ga.id = o.activity_id
         WHERE o.id = ?`,
        [item.orderId],
      );
      if (!order) {
        missingOrderIds.push(item.orderId);
        continue;
      }
      const orderCaptainId = Number(order.captain_id || 0);
      const activityCaptainId =
        order.activity_captain_id !== null && order.activity_captain_id !== undefined
          ? Number(order.activity_captain_id)
          : null;
      if (
        orderCaptainId !== captainId ||
        (activityCaptainId !== null && activityCaptainId !== captainId)
      ) {
        unauthorizedOrderIds.push(item.orderId);
        continue;
      }
      preloadedOrders.set(item.orderId, order);
    }

    if (invalidOrderIds.length > 0) {
      return reply.code(400).send(fail(40055, `订单 ID 无效：${invalidOrderIds.join(', ')}`));
    }
    if (missingOrderIds.length > 0) {
      return reply.code(400).send(fail(40055, `存在不存在的订单：${missingOrderIds.join(', ')}`));
    }
    if (unauthorizedOrderIds.length > 0) {
      return reply
        .code(400)
        .send(fail(40056, `存在非本团长团购活动的越权订单：${unauthorizedOrderIds.join(', ')}`));
    }

    let refundableCount = 0;
    for (const item of normalizedItems) {
      const order = preloadedOrders.get(item.orderId)!;
      const orderStatus = Number(order.status);
      const remainingFen = Number(order.paid_amount_fen) - Number(order.refund_amount_fen);
      const refundFen = item.amountFen !== undefined ? item.amountFen : remainingFen;
      if (orderStatus !== 10 && orderStatus !== 50 && refundFen > 0 && refundFen <= remainingFen) {
        refundableCount += 1;
      }
    }
    if (refundableCount === 0) {
      return reply.code(400).send(fail(40057, '所选订单均无有效可退金额或状态不可退款'));
    }

    const user = db.get<{ nickname: string }>('SELECT nickname FROM users WHERE id = ?', [captainId]);
    const operatorName = user?.nickname || '团长';

    const resultItems: Array<{
      orderId: number;
      orderSn: string;
      amountFen: number;
      ok: boolean;
      message: string;
    }> = [];
    let succeededCount = 0;
    let failedCount = 0;
    let totalRefundFen = 0;

    const createdTask = db.transaction(() => {
      for (const item of normalizedItems) {
        const order = db.get<Record<string, unknown>>(
          'SELECT * FROM orders WHERE id = ? AND captain_id = ?',
          [item.orderId, captainId],
        );
        if (!order) {
          failedCount += 1;
          resultItems.push({
            orderId: item.orderId,
            orderSn: '',
            amountFen: 0,
            ok: false,
            message: '订单不存在或无权操作',
          });
          continue;
        }
        const orderSn = String(order.order_sn || '');
        const orderStatus = Number(order.status);
        if (orderStatus === 10 || orderStatus === 50) {
          failedCount += 1;
          resultItems.push({
            orderId: item.orderId,
            orderSn,
            amountFen: 0,
            ok: false,
            message: '未支付或已取消订单不可退款',
          });
          continue;
        }

        const remainingFen = Number(order.paid_amount_fen) - Number(order.refund_amount_fen);
        const refundFen = item.amountFen !== undefined ? item.amountFen : remainingFen;
        if (refundFen <= 0 || refundFen > remainingFen) {
          failedCount += 1;
          resultItems.push({
            orderId: item.orderId,
            orderSn,
            amountFen: refundFen,
            ok: false,
            message: `退款金额非法（当前可退上限 ${remainingFen} 分）`,
          });
          continue;
        }

        const newRefundTotal = Number(order.refund_amount_fen) + refundFen;
        const nextStatus = newRefundTotal >= Number(order.paid_amount_fen) ? 60 : orderStatus;
        db.run(
          `UPDATE orders
           SET refund_amount_fen = ?, status = ?, updated_at = datetime('now')
           WHERE id = ?`,
          [newRefundTotal, nextStatus, item.orderId],
        );

        const afterSaleSn = `ASB${Date.now()}${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
        db.run(
          `INSERT INTO after_sales (after_sale_sn, order_id, buyer_id, type, reason, amount_fen, status)
           VALUES (?, ?, ?, 1, ?, ?, 4)`,
          [afterSaleSn, item.orderId, Number(order.buyer_id), item.reason, refundFen],
        );

        const walletOwnerId = Number(order.captain_id || captainId);
        const frozenPart = reverseFrozenForOrder(db, Number(item.orderId), walletOwnerId, refundFen);
        const deductFen = frozenPart.remaining;
        if (deductFen > 0) {
          const curBal = Number(
            db.get<{ v: number }>('SELECT COALESCE(SUM(amount_fen), 0) AS v FROM wallet_ledgers WHERE user_id = ?', [walletOwnerId])?.v ?? 0,
          );
          const nextBal = curBal - deductFen;
          db.run(
            `INSERT INTO wallet_ledgers (user_id, biz_type, biz_id, amount_fen, balance_after_fen, remark)
             VALUES (?, 'refund_deduct', ?, ?, ?, ?)`,
            [walletOwnerId, afterSaleSn, -deductFen, nextBal, `批量退款 ${orderSn}`],
          );
        }

        succeededCount += 1;
        totalRefundFen += refundFen;
        resultItems.push({
          orderId: item.orderId,
          orderSn,
          amountFen: refundFen,
          ok: true,
          message: '退款成功',
        });
      }

      const taskSn = `BRT${Date.now()}${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
      const taskStatus =
        failedCount === 0 ? 1 : succeededCount > 0 ? 2 : 3;
      const res = db.run(
        `INSERT INTO batch_refund_tasks
          (task_sn, captain_id, operator_name, reason, total_count, succeeded_count, failed_count, total_refund_fen, status, items_json)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          taskSn,
          captainId,
          operatorName,
          defaultReason,
          normalizedItems.length,
          succeededCount,
          failedCount,
          totalRefundFen,
          taskStatus,
          JSON.stringify(resultItems),
        ],
      );
      return db.get<Record<string, unknown>>(
        'SELECT * FROM batch_refund_tasks WHERE id = ?',
        [res.lastInsertRowid],
      )!;
    });

    return reply.code(201).send(ok(formatBatchRefundTask(createdTask)));
  });
}