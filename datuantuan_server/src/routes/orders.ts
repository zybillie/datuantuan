import crypto from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth } from '../middleware/auth.js';
import { canManageOrder } from '../services/order-access.js';
import { captainBusinessBlock } from '../services/captain-status.js';
import { creditIncome } from '../services/wallet-freeze.js';
import { paymentMode } from '../services/payments.js';
import { nowStr } from '../services/commission.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

export function registerOrderRoutes(app: FastifyInstance, db: DatabaseClient): void {
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/orders',
    { preHandler: requireAuth },
    async (request) => {
      const { page, pageSize, offset } = parsePageParams(request.query);
      const where: string[] = ['1=1'];
      const params: SqlValue[] = [];
      if (request.query.status) {
        where.push('status = ?');
        params.push(Number(request.query.status));
      }
      if (request.query.activityId) {
        where.push('activity_id = ?');
        params.push(Number(request.query.activityId));
      }
      if (request.query.keyword) {
        where.push('(order_sn LIKE ? OR buyer_nickname LIKE ? OR receiver_phone LIKE ?)');
        const kw = `%${String(request.query.keyword).trim()}%`;
        params.push(kw, kw, kw);
      }
      const whereSql = where.join(' AND ');
      const total = Number(
        db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM orders WHERE ${whereSql}`, params)?.c ?? 0,
      );
      const list = db.all(
        `SELECT * FROM orders WHERE ${whereSql} ORDER BY id DESC LIMIT ? OFFSET ?`,
        [...params, pageSize, offset],
      );
      return ok({ page, pageSize, total, list });
    },
  );

  app.get<{ Params: { id: string } }>(
    '/api/orders/:id',
    { preHandler: requireAuth },
    async (request, reply) => {
      const id = Number(request.params.id);
      const order = db.get<Record<string, unknown>>('SELECT * FROM orders WHERE id = ?', [id]);
      if (!order) {
        return reply.code(404).send(fail(40404, '订单不存在'));
      }
      const items = db.all('SELECT * FROM order_items WHERE order_id = ? ORDER BY id ASC', [id]);
      return ok({ ...order, items });
    },
  );

  app.post<{
    Body: {
      activityId?: number;
      receiverName?: string;
      receiverPhone?: string;
      receiverAddress?: string;
      remark?: string;
      items?: Array<{ goodsId: number; skuId?: number; quantity: number }>;
    };
  }>('/api/orders', { preHandler: requireAuth }, async (request, reply) => {
    const b = request.body || {};
    if (!Array.isArray(b.items) || b.items.length === 0) {
      return reply.code(400).send(fail(40005, '下单商品明细不能为空'));
    }

    const buyer = db.get<Record<string, unknown>>('SELECT * FROM users WHERE id = ?', [
      request.authUser!.userId,
    ]);
    const blocked = captainBusinessBlock(db, 1);
    if (blocked) return reply.code(403).send(fail(blocked.code, blocked.msg));
    const livePay = paymentMode(db) === 'live';

    try {
      const orderId = db.transaction(() => {
        let totalAmountFen = 0;
        const resolvedItems: Array<{
          goodsId: number;
          skuId: number | null;
          title: string;
          skuName: string;
          priceFen: number;
          quantity: number;
          subtotalFen: number;
        }> = [];

        for (const item of b.items!) {
          const qty = Math.max(1, Math.floor(Number(item.quantity || 1)));
          const goods = db.get<Record<string, unknown>>(
            'SELECT * FROM goods WHERE id = ? AND status = 1',
            [Number(item.goodsId)],
          );
          if (!goods) {
            throw new Error(`GOODS_NOT_FOUND:${item.goodsId}`);
          }
          if (Number(goods.stock) < qty) {
            throw new Error(`OUT_OF_STOCK:${goods.title}`);
          }
          const priceFen = Number(goods.price_fen);
          const subtotalFen = priceFen * qty;
          totalAmountFen += subtotalFen;

          db.run(
            "UPDATE goods SET stock = stock - ?, sales_count = sales_count + ?, updated_at = datetime('now') WHERE id = ?",
            [qty, qty, Number(goods.id)],
          );

          resolvedItems.push({
            goodsId: Number(goods.id),
            skuId: item.skuId ?? null,
            title: String(goods.title),
            skuName: '',
            priceFen,
            quantity: qty,
            subtotalFen,
          });
        }

        const orderSn = `DTT${Date.now()}${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
        const captainId = 1;
        const res = db.run(
          `INSERT INTO orders
            (order_sn, activity_id, captain_id, buyer_id, buyer_nickname, buyer_phone, receiver_name, receiver_phone, receiver_address, total_amount_fen, paid_amount_fen, status, remark, paid_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            orderSn,
            b.activityId ?? null,
            captainId,
            request.authUser!.userId,
            String(buyer?.nickname || '团员'),
            String(buyer?.phone || ''),
            String(b.receiverName || buyer?.real_name || ''),
            String(b.receiverPhone || buyer?.phone || ''),
            String(b.receiverAddress || ''),
            totalAmountFen,
            totalAmountFen,
            livePay ? 10 : 20,
            String(b.remark || ''),
            livePay ? '' : nowStr(),
          ],
        );

        for (const ri of resolvedItems) {
          db.run(
            `INSERT INTO order_items (order_id, goods_id, sku_id, goods_title, sku_name, price_fen, quantity, subtotal_fen)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [res.lastInsertRowid, ri.goodsId, ri.skuId, ri.title, ri.skuName, ri.priceFen, ri.quantity, ri.subtotalFen],
          );
        }

        if (b.activityId) {
          db.run(
            "UPDATE activities SET order_count = order_count + 1, gmv_fen = gmv_fen + ?, updated_at = datetime('now') WHERE id = ?",
            [totalAmountFen, Number(b.activityId)],
          );
        }

        if (livePay) {
          db.run(
            "INSERT INTO payment_orders (out_trade_no, order_id, order_sn, amount_fen, status, mode, settlement_json) VALUES (?, ?, ?, ?, 'created', 'live', ?)",
            ['PT' + orderSn, res.lastInsertRowid, orderSn, totalAmountFen, JSON.stringify({ kind: 'legacy', captain_id: captainId, amount_fen: totalAmountFen })],
          );
        } else {
          creditIncome(db, {
            userId: captainId,
            orderId: res.lastInsertRowid,
            orderSn,
            incomeKind: 'self_order_income',
            amountFen: totalAmountFen,
            bizType: 'order_income',
            remark: '团购订单入账',
          });
        }

        return res.lastInsertRowid;
      });

      const order = db.get('SELECT * FROM orders WHERE id = ?', [orderId]);
      const items = db.all('SELECT * FROM order_items WHERE order_id = ?', [orderId]);
      return reply.code(201).send(ok({ ...order, items }));
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.startsWith('GOODS_NOT_FOUND:')) {
        return reply.code(404).send(fail(40402, '商品不存在或已下架'));
      }
      if (msg.startsWith('OUT_OF_STOCK:')) {
        return reply.code(409).send(fail(40901, `商品库存不足：${msg.slice(13)}`));
      }
      throw err;
    }
  });

  app.put<{
    Params: { id: string };
    Body: { status?: number; expressCompany?: string; expressNo?: string };
  }>('/api/orders/:id/status', { preHandler: requireAuth }, async (request, reply) => {
    const id = Number(request.params.id);
    const status = Number(request.body?.status);
    if (![10, 20, 30, 40, 50, 60].includes(status)) {
      return reply.code(400).send(fail(40006, '订单状态非法'));
    }
    const existing = db.get<Record<string, unknown>>('SELECT * FROM orders WHERE id = ?', [id]);
    if (!existing) {
      return reply.code(404).send(fail(40404, '订单不存在'));
    }
    if (!canManageOrder(db, request, existing)) {
      return reply.code(403).send(fail(40303, '无权操作该订单'));
    }
    const shippedAt = status === 30 ? new Date().toISOString() : String(existing.shipped_at || '');
    db.run(
      `UPDATE orders SET status = ?, express_company = ?, express_no = ?, shipped_at = ?, updated_at = datetime('now')
       WHERE id = ?`,
      [
        status,
        request.body?.expressCompany ?? String(existing.express_company || ''),
        request.body?.expressNo ?? String(existing.express_no || ''),
        shippedAt,
        id,
      ],
    );
    return ok(db.get('SELECT * FROM orders WHERE id = ?', [id]));
  });
}
