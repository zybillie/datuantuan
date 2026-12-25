import crypto from 'node:crypto';
import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireSupplier } from '../middleware/auth.js';
import { resolvePlatformActor } from '../middleware/platform-rbac.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

function isAdminUser(db: DatabaseClient, request: FastifyRequest): boolean {
  return request.authUser?.role === 'admin' || Boolean(request.authUser && resolvePlatformActor(db, request.authUser));
}

function formatSupplierGoods(row: Record<string, unknown> | undefined) {
  if (!row) return null;
  let properties: unknown[] = [];
  try {
    properties = JSON.parse(String(row.properties_json || '[]'));
  } catch {
    properties = [];
  }
  return { ...row, properties };
}

export function registerSupplierRoutes(app: FastifyInstance, db: DatabaseClient): void {
  // 1. 供应商商品列表
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/supplier/goods',
    { preHandler: requireSupplier },
    async (request) => {
      const { page, pageSize, offset } = parsePageParams(request.query);
      const where: string[] = ['1=1'];
      const params: SqlValue[] = [];
      if (!isAdminUser(db, request)) {
        where.push('supplier_id = ?');
        params.push(request.authUser!.userId);
      }

      if (request.query.categoryId) {
        where.push('category_id = ?');
        params.push(Number(request.query.categoryId));
      }
      if (request.query.auditStatus) {
        where.push('audit_status = ?');
        params.push(Number(request.query.auditStatus));
      }
      if (request.query.keyword) {
        where.push('title LIKE ?');
        params.push(`%${String(request.query.keyword).trim()}%`);
      }

      const whereSql = where.join(' AND ');
      const total = Number(
        db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM supplier_goods WHERE ${whereSql}`, params)
          ?.c ?? 0,
      );
      const rows = db.all<Record<string, unknown>>(
        `SELECT * FROM supplier_goods WHERE ${whereSql} ORDER BY id DESC LIMIT ? OFFSET ?`,
        [...params, pageSize, offset],
      );
      return ok({ page, pageSize, total, list: rows.map((r) => formatSupplierGoods(r)) });
    },
  );

  // 2. 供应商商品详情
  app.get<{ Params: { id: string } }>(
    '/api/supplier/goods/:id',
    { preHandler: requireSupplier },
    async (request, reply) => {
      const id = Number(request.params.id);
      const row = db.get<Record<string, unknown>>('SELECT * FROM supplier_goods WHERE id = ?', [id]);
      if (!row) {
        return reply.code(404).send(fail(40420, '供应商商品不存在'));
      }
      if (!isAdminUser(db, request) && Number(row.supplier_id) !== request.authUser!.userId) {
        return reply.code(403).send(fail(40303, '无权查看该供应商商品'));
      }
      return ok(formatSupplierGoods(row));
    },
  );

  // 3. 新增供应商商品
  app.post<{
    Body: {
      categoryId?: number;
      title?: string;
      coverUrl?: string;
      supplyPriceFen?: number;
      retailPriceFen?: number;
      stock?: number;
      properties?: unknown[];
    };
  }>('/api/supplier/goods', { preHandler: requireSupplier }, async (request, reply) => {
    const b = request.body || {};
    const title = String(b.title || '').trim();
    const categoryId = Number(b.categoryId || 0);
    const supplyPriceFen = Math.floor(Number(b.supplyPriceFen || 0));
    const retailPriceFen = Math.floor(Number(b.retailPriceFen ?? supplyPriceFen));
    const stock = Math.max(0, Math.floor(Number(b.stock ?? 0)));

    if (!title) {
      return reply.code(400).send(fail(40020, '商品标题不能为空'));
    }
    if (supplyPriceFen <= 0) {
      return reply.code(400).send(fail(40021, '供货价必须大于 0 分'));
    }
    if (categoryId > 0) {
      const cat = db.get<{ id: number }>(
        "SELECT id FROM goods_categories WHERE source = 'supplier' AND id = ?",
        [categoryId],
      );
      if (!cat) {
        return reply.code(400).send(fail(40022, '供应商品类 ID 不存在'));
      }
    }

    const res = db.run(
      `INSERT INTO supplier_goods
        (supplier_id, category_id, title, cover_url, supply_price_fen, retail_price_fen, stock, properties_json, audit_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`,
      [
        request.authUser!.userId,
        categoryId,
        title,
        String(b.coverUrl || ''),
        supplyPriceFen,
        retailPriceFen,
        stock,
        JSON.stringify(Array.isArray(b.properties) ? b.properties : []),
      ],
    );
    const created = db.get<Record<string, unknown>>('SELECT * FROM supplier_goods WHERE id = ?', [
      res.lastInsertRowid,
    ]);
    return reply.code(201).send(ok(formatSupplierGoods(created)));
  });

  // 4. 编辑供应商商品 / 审核状态更新
  app.put<{
    Params: { id: string };
    Body: {
      categoryId?: number;
      title?: string;
      coverUrl?: string;
      supplyPriceFen?: number;
      retailPriceFen?: number;
      stock?: number;
      properties?: unknown[];
      auditStatus?: number;
    };
  }>('/api/supplier/goods/:id', { preHandler: requireSupplier }, async (request, reply) => {
    const id = Number(request.params.id);
    const existing = db.get<Record<string, unknown>>('SELECT * FROM supplier_goods WHERE id = ?', [
      id,
    ]);
    if (!existing) {
      return reply.code(404).send(fail(40420, '供应商商品不存在'));
    }
    const admin = isAdminUser(db, request);
    if (!admin && Number(existing.supplier_id) !== request.authUser!.userId) {
      return reply.code(403).send(fail(40303, '无权修改该供应商商品'));
    }

    const b = request.body || {};
    if (b.auditStatus !== undefined && !admin && Number(b.auditStatus) !== Number(existing.audit_status)) {
      return reply.code(403).send(fail(40302, '仅平台管理员可审核供应商商品'));
    }
    if (b.auditStatus !== undefined && ![1, 2, 3].includes(Number(b.auditStatus))) {
      return reply.code(400).send(fail(40023, '审核状态仅支持 1(待审核) / 2(通过) / 3(驳回)'));
    }
    if (b.categoryId !== undefined && Number(b.categoryId) > 0) {
      const cat = db.get<{ id: number }>(
        "SELECT id FROM goods_categories WHERE source = 'supplier' AND id = ?",
        [Number(b.categoryId)],
      );
      if (!cat) {
        return reply.code(400).send(fail(40022, '供应商品类 ID 不存在'));
      }
    }

    const nextSupplyPrice =
      b.supplyPriceFen !== undefined
        ? Math.floor(Number(b.supplyPriceFen))
        : Number(existing.supply_price_fen);
    if (nextSupplyPrice <= 0) {
      return reply.code(400).send(fail(40021, '供货价必须大于 0 分'));
    }

    db.run(
      `UPDATE supplier_goods
       SET category_id = ?, title = ?, cover_url = ?, supply_price_fen = ?, retail_price_fen = ?,
           stock = ?, properties_json = ?, audit_status = ?, updated_at = datetime('now')
       WHERE id = ?`,
      [
        b.categoryId !== undefined ? Number(b.categoryId) : Number(existing.category_id),
        b.title !== undefined ? String(b.title).trim() : String(existing.title),
        b.coverUrl !== undefined ? String(b.coverUrl) : String(existing.cover_url),
        nextSupplyPrice,
        b.retailPriceFen !== undefined
          ? Math.floor(Number(b.retailPriceFen))
          : Number(existing.retail_price_fen),
        b.stock !== undefined ? Math.max(0, Math.floor(Number(b.stock))) : Number(existing.stock),
        b.properties !== undefined
          ? JSON.stringify(Array.isArray(b.properties) ? b.properties : [])
          : String(existing.properties_json),
        b.auditStatus !== undefined ? Number(b.auditStatus) : Number(existing.audit_status),
        id,
      ],
    );

    const updated = db.get<Record<string, unknown>>('SELECT * FROM supplier_goods WHERE id = ?', [
      id,
    ]);
    return ok(formatSupplierGoods(updated));
  });

  // 5. 供应商结算单列表
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/supplier/settlements',
    { preHandler: requireSupplier },
    async (request) => {
      const { page, pageSize, offset } = parsePageParams(request.query);
      const admin = isAdminUser(db, request);
      const where: string[] = ['1=1'];
      const params: SqlValue[] = [];
      if (!admin) {
        where.push('supplier_id = ?');
        params.push(request.authUser!.userId);
      }

      if (request.query.status) {
        where.push('status = ?');
        params.push(Number(request.query.status));
      }
      if (request.query.keyword) {
        where.push('settlement_sn LIKE ?');
        params.push(`%${String(request.query.keyword).trim()}%`);
      }

      const whereSql = where.join(' AND ');
      const total = Number(
        db.get<{ c: number }>(
          `SELECT COUNT(*) AS c FROM supplier_settlements WHERE ${whereSql}`,
          params,
        )?.c ?? 0,
      );
      const list = db.all(
        `SELECT * FROM supplier_settlements WHERE ${whereSql} ORDER BY id DESC LIMIT ? OFFSET ?`,
        [...params, pageSize, offset],
      );
      const agg = admin
        ? db.get<{
            total_amount_fen: number;
            pending_amount_fen: number;
            settled_amount_fen: number;
          }>(
            `SELECT
               COALESCE(SUM(amount_fen), 0) AS total_amount_fen,
               COALESCE(SUM(CASE WHEN status = 1 THEN amount_fen ELSE 0 END), 0) AS pending_amount_fen,
               COALESCE(SUM(CASE WHEN status = 2 THEN amount_fen ELSE 0 END), 0) AS settled_amount_fen
             FROM supplier_settlements`,
          )
        : db.get<{
            total_amount_fen: number;
            pending_amount_fen: number;
            settled_amount_fen: number;
          }>(
            `SELECT
               COALESCE(SUM(amount_fen), 0) AS total_amount_fen,
               COALESCE(SUM(CASE WHEN status = 1 THEN amount_fen ELSE 0 END), 0) AS pending_amount_fen,
               COALESCE(SUM(CASE WHEN status = 2 THEN amount_fen ELSE 0 END), 0) AS settled_amount_fen
             FROM supplier_settlements
             WHERE supplier_id = ?`,
            [request.authUser!.userId],
          );
      return ok({
        page,
        pageSize,
        total,
        summary: {
          totalAmountFen: Number(agg?.total_amount_fen ?? 0),
          pendingAmountFen: Number(agg?.pending_amount_fen ?? 0),
          settledAmountFen: Number(agg?.settled_amount_fen ?? 0),
        },
        list,
      });
    },
  );

  // 6. 创建供应商结算单（未显式传 orderCount/amountFen 时按周期从真实 orders 聚合）
  app.post<{
    Body: {
      periodStart?: string;
      periodEnd?: string;
      orderCount?: number;
      amountFen?: number;
    };
  }>('/api/supplier/settlements', { preHandler: requireSupplier }, async (request, reply) => {
    const b = request.body || {};
    const periodStart = String(b.periodStart || '').trim();
    const periodEnd = String(b.periodEnd || '').trim();
    if (!periodStart || !periodEnd) {
      return reply.code(400).send(fail(40025, '结算周期 periodStart 与 periodEnd 不能为空'));
    }

    let orderCount = b.orderCount !== undefined ? Math.floor(Number(b.orderCount)) : -1;
    let amountFen = b.amountFen !== undefined ? Math.floor(Number(b.amountFen)) : -1;

    if (orderCount < 0 || amountFen < 0) {
      const agg = db.get<{ c: number; amt: number }>(
        `SELECT
           COUNT(*) AS c,
           COALESCE(SUM(paid_amount_fen - refund_amount_fen), 0) AS amt
         FROM orders
         WHERE status IN (20, 30, 40)
           AND substr(created_at, 1, 10) >= ?
           AND substr(created_at, 1, 10) <= ?`,
        [periodStart, periodEnd],
      );
      if (orderCount < 0) orderCount = Number(agg?.c ?? 0);
      if (amountFen < 0) amountFen = Math.max(0, Number(agg?.amt ?? 0));
    }

    const settlementSn = `SET${Date.now()}${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
    const res = db.run(
      `INSERT INTO supplier_settlements
        (settlement_sn, supplier_id, period_start, period_end, order_count, amount_fen, status)
       VALUES (?, ?, ?, ?, ?, ?, 1)`,
      [settlementSn, request.authUser!.userId, periodStart, periodEnd, orderCount, amountFen],
    );
    const created = db.get('SELECT * FROM supplier_settlements WHERE id = ?', [res.lastInsertRowid]);
    return reply.code(201).send(ok(created));
  });

  // 7. 确认供应商结算单已结算
  app.put<{ Params: { id: string } }>(
    '/api/supplier/settlements/:id/settle',
    { preHandler: requireSupplier },
    async (request, reply) => {
      if (!isAdminUser(db, request)) {
        return reply.code(403).send(fail(40302, '仅平台管理员可确认供应商结算完成'));
      }
      const id = Number(request.params.id);
      const existing = db.get<Record<string, unknown>>(
        'SELECT * FROM supplier_settlements WHERE id = ?',
        [id],
      );
      if (!existing) {
        return reply.code(404).send(fail(40425, '结算单不存在'));
      }
      if (Number(existing.status) === 2) {
        return reply.code(409).send(fail(40925, '该结算单已完成结算'));
      }
      db.run("UPDATE supplier_settlements SET status = 2, updated_at = datetime('now') WHERE id = ?", [
        id,
      ]);
      return ok(db.get('SELECT * FROM supplier_settlements WHERE id = ?', [id]));
    },
  );

  // 7. 供应商退货地址 CRUD（按当前供应商隔离 + 默认地址）
  app.get('/api/supplier/return-addresses', { preHandler: requireSupplier }, async (request) => {
    const supplierId = request.authUser!.userId;
    const rows = db.all<Record<string, unknown>>(
      'SELECT * FROM supplier_return_addresses WHERE supplier_id = ? ORDER BY is_default DESC, id DESC',
      [supplierId],
    );
    const list = rows.map((r) => ({
      id: Number(r.id),
      supplierId: Number(r.supplier_id),
      receiverName: String(r.receiver_name || ''),
      receiverPhone: String(r.receiver_phone || ''),
      province: String(r.province || ''),
      city: String(r.city || ''),
      district: String(r.district || ''),
      detailAddress: String(r.detail_address || ''),
      isDefault: Boolean(Number(r.is_default)),
      remark: String(r.remark || ''),
      createdAt: String(r.created_at || ''),
      updatedAt: String(r.updated_at || ''),
    }));
    return ok({ total: list.length, list });
  });

  app.post<{ Body: Record<string, unknown> }>(
    '/api/supplier/return-addresses',
    { preHandler: requireSupplier },
    async (request, reply) => {
      const supplierId = request.authUser!.userId;
      const b = request.body || {};
      const receiverName = String(b.receiverName ?? b.receiver_name ?? b.name ?? '').trim();
      const receiverPhone = String(b.receiverPhone ?? b.receiver_phone ?? b.phone ?? '').trim();
      const province = String(b.province ?? '').trim();
      const city = String(b.city ?? '').trim();
      const district = String(b.district ?? '').trim();
      const detailAddress = String(b.detailAddress ?? b.detail_address ?? b.address ?? '').trim();
      const wantDefault = Boolean(b.isDefault ?? b.is_default ?? false);
      const remark = String(b.remark ?? '').trim();

      if (!receiverName || !receiverPhone || !detailAddress) {
        return reply.code(400).send(fail(40060, '收件人、手机号和详细地址不能为空'));
      }

      const created = db.transaction(() => {
        const count = Number(
          db.get<{ c: number }>(
            'SELECT COUNT(*) AS c FROM supplier_return_addresses WHERE supplier_id = ?',
            [supplierId],
          )?.c ?? 0,
        );
        const isDefault = wantDefault || count === 0 ? 1 : 0;
        if (isDefault === 1) {
          db.run('UPDATE supplier_return_addresses SET is_default = 0 WHERE supplier_id = ?', [
            supplierId,
          ]);
        }
        const res = db.run(
          `INSERT INTO supplier_return_addresses
            (supplier_id, receiver_name, receiver_phone, province, city, district, detail_address, is_default, remark)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            supplierId,
            receiverName,
            receiverPhone,
            province,
            city,
            district,
            detailAddress,
            isDefault,
            remark,
          ],
        );
        return db.get<Record<string, unknown>>(
          'SELECT * FROM supplier_return_addresses WHERE id = ?',
          [res.lastInsertRowid],
        )!;
      });

      return reply.code(201).send(
        ok({
          id: Number(created.id),
          supplierId: Number(created.supplier_id),
          receiverName: String(created.receiver_name || ''),
          receiverPhone: String(created.receiver_phone || ''),
          province: String(created.province || ''),
          city: String(created.city || ''),
          district: String(created.district || ''),
          detailAddress: String(created.detail_address || ''),
          isDefault: Boolean(Number(created.is_default)),
          remark: String(created.remark || ''),
          createdAt: String(created.created_at || ''),
          updatedAt: String(created.updated_at || ''),
        }),
      );
    },
  );

  app.put<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/supplier/return-addresses/:id',
    { preHandler: requireSupplier },
    async (request, reply) => {
      const supplierId = request.authUser!.userId;
      const id = Number(request.params.id);
      const existing = db.get<Record<string, unknown>>(
        'SELECT * FROM supplier_return_addresses WHERE id = ? AND supplier_id = ?',
        [id, supplierId],
      );
      if (!existing) {
        return reply.code(404).send(fail(40460, '退货地址不存在'));
      }

      const b = request.body || {};
      const receiverName =
        b.receiverName !== undefined || b.receiver_name !== undefined || b.name !== undefined
          ? String(b.receiverName ?? b.receiver_name ?? b.name ?? '').trim()
          : String(existing.receiver_name);
      const receiverPhone =
        b.receiverPhone !== undefined || b.receiver_phone !== undefined || b.phone !== undefined
          ? String(b.receiverPhone ?? b.receiver_phone ?? b.phone ?? '').trim()
          : String(existing.receiver_phone);
      const detailAddress =
        b.detailAddress !== undefined || b.detail_address !== undefined || b.address !== undefined
          ? String(b.detailAddress ?? b.detail_address ?? b.address ?? '').trim()
          : String(existing.detail_address);
      if (!receiverName || !receiverPhone || !detailAddress) {
        return reply.code(400).send(fail(40060, '收件人、手机号和详细地址不能为空'));
      }

      const province = b.province !== undefined ? String(b.province).trim() : String(existing.province);
      const city = b.city !== undefined ? String(b.city).trim() : String(existing.city);
      const district = b.district !== undefined ? String(b.district).trim() : String(existing.district);
      const remark = b.remark !== undefined ? String(b.remark).trim() : String(existing.remark);
      const hasDefault = b.isDefault !== undefined || b.is_default !== undefined;
      const nextDefault = hasDefault
        ? Boolean(b.isDefault ?? b.is_default)
          ? 1
          : 0
        : Number(existing.is_default);

      const updated = db.transaction(() => {
        if (nextDefault === 1) {
          db.run(
            'UPDATE supplier_return_addresses SET is_default = 0 WHERE supplier_id = ? AND id != ?',
            [supplierId, id],
          );
        }
        db.run(
          `UPDATE supplier_return_addresses
           SET receiver_name = ?, receiver_phone = ?, province = ?, city = ?, district = ?,
               detail_address = ?, is_default = ?, remark = ?, updated_at = datetime('now')
           WHERE id = ? AND supplier_id = ?`,
          [
            receiverName,
            receiverPhone,
            province,
            city,
            district,
            detailAddress,
            nextDefault,
            remark,
            id,
            supplierId,
          ],
        );
        return db.get<Record<string, unknown>>(
          'SELECT * FROM supplier_return_addresses WHERE id = ?',
          [id],
        )!;
      });

      return ok({
        id: Number(updated.id),
        supplierId: Number(updated.supplier_id),
        receiverName: String(updated.receiver_name || ''),
        receiverPhone: String(updated.receiver_phone || ''),
        province: String(updated.province || ''),
        city: String(updated.city || ''),
        district: String(updated.district || ''),
        detailAddress: String(updated.detail_address || ''),
        isDefault: Boolean(Number(updated.is_default)),
        remark: String(updated.remark || ''),
        createdAt: String(updated.created_at || ''),
        updatedAt: String(updated.updated_at || ''),
      });
    },
  );

  app.delete<{ Params: { id: string } }>(
    '/api/supplier/return-addresses/:id',
    { preHandler: requireSupplier },
    async (request, reply) => {
      const supplierId = request.authUser!.userId;
      const id = Number(request.params.id);
      const existing = db.get<Record<string, unknown>>(
        'SELECT * FROM supplier_return_addresses WHERE id = ? AND supplier_id = ?',
        [id, supplierId],
      );
      if (!existing) {
        return reply.code(404).send(fail(40460, '退货地址不存在'));
      }

      db.transaction(() => {
        db.run('DELETE FROM supplier_return_addresses WHERE id = ? AND supplier_id = ?', [
          id,
          supplierId,
        ]);
        if (Number(existing.is_default) === 1) {
          const fallback = db.get<{ id: number }>(
            'SELECT id FROM supplier_return_addresses WHERE supplier_id = ? ORDER BY id DESC LIMIT 1',
            [supplierId],
          );
          if (fallback) {
            db.run('UPDATE supplier_return_addresses SET is_default = 1 WHERE id = ?', [
              fallback.id,
            ]);
          }
        }
      });

      return ok({ id, deleted: true });
    },
  );

  // 8. 供应商售后规则配置持久化
  app.get('/api/supplier/aftersale-settings', { preHandler: requireSupplier }, async (request) => {
    const supplierId = request.authUser!.userId;
    let row = db.get<Record<string, unknown>>(
      'SELECT * FROM supplier_aftersale_settings WHERE supplier_id = ?',
      [supplierId],
    );
    if (!row) {
      db.run(
        `INSERT INTO supplier_aftersale_settings
          (supplier_id, auto_approve_refund_only, auto_approve_limit_fen, allow_buyer_return_days, return_shipping_payer, auto_confirm_receive_days, contact_name, contact_phone, remark)
         VALUES (?, 1, 5000, 7, 'negotiate', 7, '', '', '')`,
        [supplierId],
      );
      row = db.get<Record<string, unknown>>(
        'SELECT * FROM supplier_aftersale_settings WHERE supplier_id = ?',
        [supplierId],
      )!;
    }
    return ok({
      supplierId: Number(row.supplier_id),
      autoApproveRefundOnly: Boolean(Number(row.auto_approve_refund_only)),
      autoApproveLimitFen: Number(row.auto_approve_limit_fen || 0),
      allowBuyerReturnDays: Number(row.allow_buyer_return_days || 7),
      returnShippingPayer: String(row.return_shipping_payer || 'negotiate'),
      autoConfirmReceiveDays: Number(row.auto_confirm_receive_days || 7),
      contactName: String(row.contact_name || ''),
      contactPhone: String(row.contact_phone || ''),
      remark: String(row.remark || ''),
      updatedAt: String(row.updated_at || ''),
    });
  });

  app.put<{ Body: Record<string, unknown> }>(
    '/api/supplier/aftersale-settings',
    { preHandler: requireSupplier },
    async (request, reply) => {
      const supplierId = request.authUser!.userId;
      const b = request.body || {};
      const existing = db.get<Record<string, unknown>>(
        'SELECT * FROM supplier_aftersale_settings WHERE supplier_id = ?',
        [supplierId],
      );

      const autoApproveRefundOnly =
        b.autoApproveRefundOnly !== undefined || b.auto_approve_refund_only !== undefined
          ? Boolean(b.autoApproveRefundOnly ?? b.auto_approve_refund_only)
            ? 1
            : 0
          : Number(existing?.auto_approve_refund_only ?? 1);
      const autoApproveLimitFen = Math.max(
        0,
        Math.floor(
          Number(
            b.autoApproveLimitFen ?? b.auto_approve_limit_fen ?? existing?.auto_approve_limit_fen ?? 5000,
          ),
        ),
      );
      const allowBuyerReturnDays = Math.max(
        0,
        Math.floor(
          Number(
            b.allowBuyerReturnDays ?? b.allow_buyer_return_days ?? existing?.allow_buyer_return_days ?? 7,
          ),
        ),
      );
      const returnShippingPayer = String(
        b.returnShippingPayer ?? b.return_shipping_payer ?? existing?.return_shipping_payer ?? 'negotiate',
      ).trim();
      if (!['buyer', 'supplier', 'negotiate'].includes(returnShippingPayer)) {
        return reply
          .code(400)
          .send(fail(40061, "returnShippingPayer 仅支持 'buyer' | 'supplier' | 'negotiate'"));
      }
      const autoConfirmReceiveDays = Math.max(
        1,
        Math.floor(
          Number(
            b.autoConfirmReceiveDays ??
              b.auto_confirm_receive_days ??
              existing?.auto_confirm_receive_days ??
              7,
          ),
        ),
      );
      const contactName =
        b.contactName !== undefined || b.contact_name !== undefined
          ? String(b.contactName ?? b.contact_name ?? '').trim()
          : String(existing?.contact_name || '');
      const contactPhone =
        b.contactPhone !== undefined || b.contact_phone !== undefined
          ? String(b.contactPhone ?? b.contact_phone ?? '').trim()
          : String(existing?.contact_phone || '');
      const remark = b.remark !== undefined ? String(b.remark).trim() : String(existing?.remark || '');

      if (existing) {
        db.run(
          `UPDATE supplier_aftersale_settings
           SET auto_approve_refund_only = ?, auto_approve_limit_fen = ?, allow_buyer_return_days = ?,
               return_shipping_payer = ?, auto_confirm_receive_days = ?, contact_name = ?,
               contact_phone = ?, remark = ?, updated_at = datetime('now')
           WHERE supplier_id = ?`,
          [
            autoApproveRefundOnly,
            autoApproveLimitFen,
            allowBuyerReturnDays,
            returnShippingPayer,
            autoConfirmReceiveDays,
            contactName,
            contactPhone,
            remark,
            supplierId,
          ],
        );
      } else {
        db.run(
          `INSERT INTO supplier_aftersale_settings
            (supplier_id, auto_approve_refund_only, auto_approve_limit_fen, allow_buyer_return_days,
             return_shipping_payer, auto_confirm_receive_days, contact_name, contact_phone, remark)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            supplierId,
            autoApproveRefundOnly,
            autoApproveLimitFen,
            allowBuyerReturnDays,
            returnShippingPayer,
            autoConfirmReceiveDays,
            contactName,
            contactPhone,
            remark,
          ],
        );
      }

      const updated = db.get<Record<string, unknown>>(
        'SELECT * FROM supplier_aftersale_settings WHERE supplier_id = ?',
        [supplierId],
      )!;
      return ok({
        supplierId: Number(updated.supplier_id),
        autoApproveRefundOnly: Boolean(Number(updated.auto_approve_refund_only)),
        autoApproveLimitFen: Number(updated.auto_approve_limit_fen || 0),
        allowBuyerReturnDays: Number(updated.allow_buyer_return_days || 7),
        returnShippingPayer: String(updated.return_shipping_payer || 'negotiate'),
        autoConfirmReceiveDays: Number(updated.auto_confirm_receive_days || 7),
        contactName: String(updated.contact_name || ''),
        contactPhone: String(updated.contact_phone || ''),
        remark: String(updated.remark || ''),
        updatedAt: String(updated.updated_at || ''),
      });
    },
  );

  // 9. 供应商采购单列表（基于真实订单与商品明细聚合）
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/supplier/purchase-orders',
    { preHandler: requireSupplier },
    async (request) => {
      const { page, pageSize, offset } = parsePageParams(request.query);
      const where: string[] = ['1=1'];
      const params: SqlValue[] = [];
      if (!isAdminUser(db, request)) {
        const uid = request.authUser!.userId;
        where.push(
          '(o.captain_id = ? OR EXISTS (SELECT 1 FROM order_items oi JOIN goods g ON g.id = oi.goods_id WHERE oi.order_id = o.id AND g.captain_id = ?))',
        );
        params.push(uid, uid);
      }

      if (request.query.status !== undefined && request.query.status !== '') {
        where.push('o.status = ?');
        params.push(Number(request.query.status));
      }
      if (request.query.keyword) {
        const kw = `%${String(request.query.keyword).trim()}%`;
        where.push(
          '(o.order_sn LIKE ? OR o.buyer_nickname LIKE ? OR o.receiver_name LIKE ? OR o.receiver_phone LIKE ?)',
        );
        params.push(kw, kw, kw, kw);
      }

      const whereSql = where.join(' AND ');
      const total = Number(
        db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM orders o WHERE ${whereSql}`, params)?.c ?? 0,
      );
      const orderRows = db.all<Record<string, unknown>>(
        `SELECT o.*, u.nickname AS captain_nickname, u.shop_name AS captain_shop_name
         FROM orders o
         LEFT JOIN users u ON u.id = o.captain_id
         WHERE ${whereSql}
         ORDER BY o.id DESC
         LIMIT ? OFFSET ?`,
        [...params, pageSize, offset],
      );

      const list = orderRows.map((o) => {
        const items = db.all<Record<string, unknown>>(
          'SELECT id, goods_id, goods_title, sku_name, price_fen, quantity, subtotal_fen FROM order_items WHERE order_id = ? ORDER BY id ASC',
          [Number(o.id)],
        );
        const totalQuantity = items.reduce((sum, it) => sum + Number(it.quantity || 0), 0);
        const retailAmountFen = Number(o.paid_amount_fen || o.total_amount_fen || 0);
        const supplyAmountFen = Math.round(retailAmountFen * 0.78);
        return {
          id: Number(o.id),
          purchaseOrderSn: `PO-${String(o.order_sn || o.id)}`,
          orderId: Number(o.id),
          orderSn: String(o.order_sn || ''),
          captainId: Number(o.captain_id || 1),
          captainName: String(o.captain_shop_name || o.captain_nickname || '大团团精选店'),
          buyerNickname: String(o.buyer_nickname || ''),
          receiverName: String(o.receiver_name || ''),
          receiverPhone: String(o.receiver_phone || ''),
          receiverAddress: String(o.receiver_address || ''),
          status: Number(o.status || 20),
          expressCompany: String(o.express_company || ''),
          expressNo: String(o.express_no || ''),
          totalQuantity,
          retailAmountFen,
          supplyAmountFen,
          refundAmountFen: Number(o.refund_amount_fen || 0),
          items: items.map((it) => ({
            id: Number(it.id),
            goodsId: Number(it.goods_id),
            goodsTitle: String(it.goods_title || ''),
            skuName: String(it.sku_name || ''),
            priceFen: Number(it.price_fen || 0),
            quantity: Number(it.quantity || 1),
            subtotalFen: Number(it.subtotal_fen || 0),
          })),
          createdAt: String(o.created_at || ''),
          updatedAt: String(o.updated_at || ''),
        };
      });

      const summary = db.get<{ order_count: number; total_retail_fen: number }>(
        `SELECT COUNT(*) AS order_count, COALESCE(SUM(paid_amount_fen), 0) AS total_retail_fen FROM orders o WHERE ${whereSql}`,
        params,
      );
      return ok({
        page,
        pageSize,
        total,
        summary: {
          orderCount: Number(summary?.order_count ?? 0),
          totalRetailFen: Number(summary?.total_retail_fen ?? 0),
          totalSupplyFen: Math.round(Number(summary?.total_retail_fen ?? 0) * 0.78),
        },
        list,
      });
    },
  );
}