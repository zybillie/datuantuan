import crypto from 'node:crypto';
import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth } from '../middleware/auth.js';
import { resolvePlatformActor } from '../middleware/platform-rbac.js';
import { canManageOrder } from '../services/order-access.js';
import { captainBusinessBlock } from '../services/captain-status.js';
import { creditIncome } from '../services/wallet-freeze.js';
import { paymentMode } from '../services/payments.js';
import { nowStr } from '../services/commission.js';
import { isPositiveQty, MAX_ORDER_AMOUNT_FEN } from '../utils/money-limits.js';
import { fail, ok, parsePageParams } from '../utils/response.js';
import { awardOrderMembershipRewards } from '../services/membership.js';
import { ensureChannelGoodsForOrder } from '../services/supplier-channel-goods.js';

function isPlatformOrAdmin(db: DatabaseClient, request: FastifyRequest): boolean {
  return request.authUser?.role === 'admin' || Boolean(request.authUser && resolvePlatformActor(db, request.authUser));
}

function resolveOrderResellFields(
  db: DatabaseClient,
  activityId: number | undefined,
  fallbackCaptainId: number,
): { supplyCaptainId: number; resellCaptainId: number; resellMode: 'none' | 'copy' | 'share' } {
  if (!activityId) {
    return { supplyCaptainId: fallbackCaptainId, resellCaptainId: 0, resellMode: 'none' };
  }
  const act = db.get<Record<string, unknown>>(
    'SELECT captain_id, supply_captain_id, resell_mode, parent_activity_id FROM activities WHERE id = ?',
    [activityId],
  );
  if (!act) {
    return { supplyCaptainId: fallbackCaptainId, resellCaptainId: 0, resellMode: 'none' };
  }

  const mode = String(act.resell_mode || 'none');
  let supplyCaptainId = Number(act.supply_captain_id || 0);
  const parentId = Number(act.parent_activity_id || 0);
  if (!supplyCaptainId && parentId > 0) {
    const parent = db.get<Record<string, unknown>>(
      'SELECT captain_id, supply_captain_id FROM activities WHERE id = ?',
      [parentId],
    );
    supplyCaptainId = Number(parent?.supply_captain_id || parent?.captain_id || 0);
  }
  if (!supplyCaptainId) {
    supplyCaptainId = Number(act.captain_id || fallbackCaptainId || 0);
  }

  if (mode === 'copy' || mode === 'share') {
    return {
      supplyCaptainId,
      resellCaptainId: Number(act.captain_id || 0),
      resellMode: mode,
    };
  }
  return { supplyCaptainId, resellCaptainId: 0, resellMode: 'none' };
}

function enrichOrdersWithItems(db: DatabaseClient, orders: Record<string, unknown>[]): Record<string, unknown>[] {
  if (orders.length === 0) return orders;
  const ids = orders.map((o) => Number(o.id)).filter((n) => n > 0);
  const placeholders = ids.map(() => '?').join(',');
  const allItems = db.all<Record<string, unknown>>(
    `SELECT oi.*, g.cover_url AS goods_cover
     FROM order_items oi
     LEFT JOIN goods g ON g.id = oi.goods_id
     WHERE oi.order_id IN (${placeholders})
     ORDER BY oi.id ASC`,
    ids,
  );
  const itemsByOrder = new Map<number, Record<string, unknown>[]>();
  for (const it of allItems) {
    const oid = Number(it.order_id);
    const arr = itemsByOrder.get(oid) || [];
    arr.push(it);
    itemsByOrder.set(oid, arr);
  }
  const actIds = [...new Set(orders.map((o) => Number(o.activity_id || 0)).filter((n) => n > 0))];
  const actTitleMap = new Map<number, string>();
  if (actIds.length > 0) {
    const aRows = db.all<{ id: number; title: string }>(
      `SELECT id, title FROM activities WHERE id IN (${actIds.map(() => '?').join(',')})`,
      actIds,
    );
    for (const a of aRows) actTitleMap.set(Number(a.id), String(a.title || ''));
  }
  return orders.map((o) => {
    const items = itemsByOrder.get(Number(o.id)) || [];
    const first = items[0] || {};
    const totalQty = items.reduce((sum, it) => sum + Number(it.quantity || 0), 0);
    return {
      ...o,
      items,
      goods_title: String(first.goods_title || ''),
      goods_cover: String(first.goods_cover || ''),
      total_quantity: totalQty,
      activity_title: actTitleMap.get(Number(o.activity_id || 0)) || '',
    };
  });
}

export function registerOrderRoutes(app: FastifyInstance, db: DatabaseClient): void {
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/orders',
    { preHandler: requireAuth },
    async (request) => {
      const { page, pageSize, offset } = parsePageParams(request.query);
      const where: string[] = ['1=1'];
      const params: SqlValue[] = [];
      const uid = request.authUser!.userId;

      if (!isPlatformOrAdmin(db, request)) {
        const managedRows = db.all<{ captain_id: number }>(
          "SELECT captain_id FROM captain_admins WHERE admin_user_id = ? AND status = 'active' AND perm_order_manage = 1",
          [uid],
        );
        const captainIds = new Set<number>(managedRows.map((r) => Number(r.captain_id)));
        if (request.authUser!.role === 'captain') captainIds.add(uid);
        if (captainIds.size > 0) {
          const cids = [...captainIds];
          const ph = cids.map(() => '?').join(',');
          where.push(`(buyer_id = ? OR captain_id IN (${ph}) OR supply_captain_id IN (${ph}) OR resell_captain_id IN (${ph}))`);
          params.push(uid, ...cids, ...cids, ...cids);
        } else {
          where.push('buyer_id = ?');
          params.push(uid);
        }
      }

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
      const rawList = db.all<Record<string, unknown>>(
        `SELECT * FROM orders WHERE ${whereSql} ORDER BY id DESC LIMIT ? OFFSET ?`,
        [...params, pageSize, offset],
      );
      const list = enrichOrdersWithItems(db, rawList);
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
      const uid = request.authUser!.userId;
      if (!isPlatformOrAdmin(db, request) && Number(order.buyer_id) !== uid && !canManageOrder(db, request, order)) {
        return reply.code(403).send(fail(40303, '无权查看该订单'));
      }
      const items = db.all(
        `SELECT oi.*, g.cover_url AS goods_cover
         FROM order_items oi
         LEFT JOIN goods g ON g.id = oi.goods_id
         WHERE oi.order_id = ?
         ORDER BY oi.id ASC`,
        [id],
      );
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
    for (const item of b.items) {
      if (!isPositiveQty(Number(item.quantity))) {
        return reply.code(400).send(fail(40005, '下单商品数量须为正整数'));
      }
    }

    const buyer = db.get<Record<string, unknown>>('SELECT * FROM users WHERE id = ?', [
      request.authUser!.userId,
    ]);

    let resolvedCaptainId = 0;
    if (b.activityId) {
      const act = db.get<Record<string, unknown>>('SELECT id, captain_id FROM activities WHERE id = ?', [
        Number(b.activityId),
      ]);
      if (!act) {
        return reply.code(404).send(fail(40403, '团购活动不存在'));
      }
      resolvedCaptainId = Number(act.captain_id || 0);
    }
    if (!resolvedCaptainId) {
      const firstGoods = db.get<Record<string, unknown>>('SELECT captain_id FROM goods WHERE id = ?', [
        Number(b.items[0].goodsId),
      ]);
      resolvedCaptainId = Number(firstGoods?.captain_id || 0);
    }
    if (!resolvedCaptainId) {
      return reply.code(404).send(fail(40402, '商品不存在'));
    }

    const blocked = captainBusinessBlock(db, resolvedCaptainId);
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
          const qty = Number(item.quantity);
          const goods = db.get<Record<string, unknown>>(
            'SELECT * FROM goods WHERE id = ? AND status = 1',
            [Number(item.goodsId)],
          );
          if (!goods) {
            throw new Error(`GOODS_NOT_FOUND:${item.goodsId}`);
          }
          let priceFen = Number(goods.price_fen);
          let skuId: number | null = null;
          let skuName = '';
          if (item.skuId !== undefined && item.skuId !== null && Number(item.skuId) > 0) {
            const sku = db.get<Record<string, unknown>>(
              'SELECT * FROM goods_skus WHERE id = ? AND goods_id = ?',
              [Number(item.skuId), Number(goods.id)],
            );
            if (!sku) {
              throw new Error(`SKU_NOT_FOUND:${item.skuId}`);
            }
            if (Number(sku.stock) < qty) {
              throw new Error(`OUT_OF_STOCK:${goods.title}`);
            }
            const skuUpd = db.run(
              'UPDATE goods_skus SET stock = stock - ? WHERE id = ? AND stock >= ?',
              [qty, Number(sku.id), qty],
            );
            if (!skuUpd.changes) {
              throw new Error(`OUT_OF_STOCK:${goods.title}`);
            }
            priceFen = Number(sku.price_fen);
            skuId = Number(sku.id);
            skuName = String(sku.sku_name || '');
          }
          if (Number(goods.stock) < qty) {
            throw new Error(`OUT_OF_STOCK:${goods.title}`);
          }
          const goodsUpd = db.run(
            "UPDATE goods SET stock = stock - ?, sales_count = sales_count + ?, updated_at = datetime('now') WHERE id = ? AND stock >= ?",
            [qty, qty, Number(goods.id), qty],
          );
          if (!goodsUpd.changes) {
            throw new Error(`OUT_OF_STOCK:${goods.title}`);
          }
          if (b.activityId) {
            db.run(
              'UPDATE activity_goods SET stock = MAX(0, stock - ?), sold_count = sold_count + ? WHERE activity_id = ? AND goods_id = ?',
              [qty, qty, Number(b.activityId), Number(goods.id)],
            );
          }

          const subtotalFen = priceFen * qty;
          totalAmountFen += subtotalFen;

          resolvedItems.push({
            goodsId: Number(goods.id),
            skuId,
            title: String(goods.title),
            skuName,
            priceFen,
            quantity: qty,
            subtotalFen,
          });
        }

        if (totalAmountFen <= 0 || totalAmountFen > MAX_ORDER_AMOUNT_FEN) {
          throw new Error('AMOUNT_EXCEEDED');
        }

        const orderSn = `DTT${Date.now()}${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
        const captainId = resolvedCaptainId;
        const resellFields = resolveOrderResellFields(
          db,
          b.activityId ? Number(b.activityId) : undefined,
          captainId,
        );
        const res = db.run(
          `INSERT INTO orders
            (order_sn, activity_id, captain_id, buyer_id, buyer_nickname, buyer_phone, receiver_name, receiver_phone, receiver_address, total_amount_fen, paid_amount_fen, status, remark, paid_at, supply_captain_id, resell_captain_id, resell_mode)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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
            livePay ? 0 : totalAmountFen,
            livePay ? 10 : 20,
            String(b.remark || ''),
            livePay ? '' : nowStr(),
            resellFields.supplyCaptainId,
            resellFields.resellCaptainId,
            resellFields.resellMode,
          ],
        );

        for (const ri of resolvedItems) {
          db.run(
            `INSERT INTO order_items (order_id, goods_id, sku_id, goods_title, sku_name, price_fen, quantity, subtotal_fen)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [res.lastInsertRowid, ri.goodsId, ri.skuId, ri.title, ri.skuName, ri.priceFen, ri.quantity, ri.subtotalFen],
          );
        }
        ensureChannelGoodsForOrder(db, res.lastInsertRowid);

        if (b.activityId && !livePay) {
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
      if (msg.startsWith('SKU_NOT_FOUND:')) {
        return reply.code(404).send(fail(40402, '商品规格不存在'));
      }
      if (msg.startsWith('OUT_OF_STOCK:')) {
        return reply.code(409).send(fail(40901, `库存不足：${msg.slice('OUT_OF_STOCK:'.length)}`));
      }
      if (msg === 'AMOUNT_EXCEEDED') {
        return reply.code(400).send(fail(40005, '订单金额非法或超过单笔上限'));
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
    const nowIso = new Date().toISOString().slice(0, 19).replace('T', ' ');
    const confirmReceiptAt =
      status === 40 && !String(existing.confirm_receipt_at || '')
        ? nowIso
        : String(existing.confirm_receipt_at || '');
    const completedAt =
      status === 40 && !String(existing.completed_at || '')
        ? nowIso
        : String(existing.completed_at || '');
    db.run(
      `UPDATE orders SET status = ?, express_company = ?, express_no = ?, shipped_at = ?, confirm_receipt_at = ?, completed_at = ?, updated_at = datetime('now')
       WHERE id = ?`,
      [
        status,
        request.body?.expressCompany ?? String(existing.express_company || ''),
        request.body?.expressNo ?? String(existing.express_no || ''),
        shippedAt,
        confirmReceiptAt,
        completedAt,
        id,
      ],
    );
    if (status === 40) {
      awardOrderMembershipRewards(db, id);
    }
    return ok(db.get('SELECT * FROM orders WHERE id = ?', [id]));
  });
}
