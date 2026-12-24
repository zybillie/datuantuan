import crypto from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth } from '../middleware/auth.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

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
    { preHandler: requireAuth },
    async (request) => {
      const { page, pageSize, offset } = parsePageParams(request.query);
      const where: string[] = ['1=1'];
      const params: SqlValue[] = [];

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
    { preHandler: requireAuth },
    async (request, reply) => {
      const id = Number(request.params.id);
      const row = db.get<Record<string, unknown>>('SELECT * FROM supplier_goods WHERE id = ?', [id]);
      if (!row) {
        return reply.code(404).send(fail(40420, '供应商商品不存在'));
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
  }>('/api/supplier/goods', { preHandler: requireAuth }, async (request, reply) => {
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
  }>('/api/supplier/goods/:id', { preHandler: requireAuth }, async (request, reply) => {
    const id = Number(request.params.id);
    const existing = db.get<Record<string, unknown>>('SELECT * FROM supplier_goods WHERE id = ?', [
      id,
    ]);
    if (!existing) {
      return reply.code(404).send(fail(40420, '供应商商品不存在'));
    }

    const b = request.body || {};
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
    { preHandler: requireAuth },
    async (request) => {
      const { page, pageSize, offset } = parsePageParams(request.query);
      const where: string[] = ['1=1'];
      const params: SqlValue[] = [];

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
      const agg = db.get<{
        total_amount_fen: number;
        pending_amount_fen: number;
        settled_amount_fen: number;
      }>(
        `SELECT
           COALESCE(SUM(amount_fen), 0) AS total_amount_fen,
           COALESCE(SUM(CASE WHEN status = 1 THEN amount_fen ELSE 0 END), 0) AS pending_amount_fen,
           COALESCE(SUM(CASE WHEN status = 2 THEN amount_fen ELSE 0 END), 0) AS settled_amount_fen
         FROM supplier_settlements`,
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
  }>('/api/supplier/settlements', { preHandler: requireAuth }, async (request, reply) => {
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
    { preHandler: requireAuth },
    async (request, reply) => {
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
}
