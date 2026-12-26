import crypto from 'node:crypto';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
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
import { unfreezeDue } from '../services/wallet-freeze.js';
import { executeRefund } from './resell-aftersale.js';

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

function parseTimeMs(value: unknown): number | null {
  const raw = String(value || '').trim();
  if (!raw) return null;
  const iso = raw.includes('T') ? raw : raw.replace(' ', 'T');
  const ms = Date.parse(iso);
  return Number.isFinite(ms) ? ms : null;
}

function computeShipUrgency(status: number, paidAt: unknown, createdAt: unknown): string {
  if (status !== 10 && status !== 20) return '正常';
  const start = parseTimeMs(paidAt) ?? parseTimeMs(createdAt);
  if (start === null) return '正常';
  const hours = (Date.now() - start) / 36e5;
  if (hours >= 72) return '超过72小时未发货';
  if (hours >= 60) return '即将逾期发货';
  return '正常';
}

function mapAftersaleStatus(orderStatus: number, refundFen: number, pendingStatus: number | null): string {
  if (pendingStatus === 1) return '待退款';
  if (pendingStatus === 2) return '待团长收货';
  if (orderStatus === 60 || refundFen > 0) return '已退款';
  if (pendingStatus === 3) return '已拒绝退款';
  return '无售后';
}

function canTransitOrderStatus(from: number, to: number): boolean {
  if (from === to) return true;
  if (to === 20) return from === 10;
  if (to === 30) return from === 20;
  if (to === 40) return from === 20 || from === 30;
  if (to === 50) return from === 10 || from === 20 || from === 30;
  if (to === 60) return from === 20 || from === 30 || from === 40;
  return false;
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
  const actTypeMap = new Map<number, string>();
  if (actIds.length > 0) {
    const aRows = db.all<{ id: number; title: string; activity_type?: string }>(
      `SELECT id, title, activity_type FROM activities WHERE id IN (${actIds.map(() => '?').join(',')})`,
      actIds,
    );
    for (const a of aRows) {
      actTitleMap.set(Number(a.id), String(a.title || ''));
      actTypeMap.set(Number(a.id), String(a.activity_type || 'normal'));
    }
  }
  const userIds = [
    ...new Set(
      orders
        .flatMap((o) => [Number(o.captain_id || 0), Number(o.supply_captain_id || 0), Number(o.resell_captain_id || 0)])
        .filter((n) => n > 0),
    ),
  ];
  const userNameMap = new Map<number, string>();
  if (userIds.length > 0) {
    const uRows = db.all<{ id: number; nickname: string; shop_name: string }>(
      `SELECT id, nickname, shop_name FROM users WHERE id IN (${userIds.map(() => '?').join(',')})`,
      userIds,
    );
    for (const u of uRows) {
      userNameMap.set(Number(u.id), String(u.shop_name || u.nickname || ''));
    }
  }
  const verifyRows = db.all<Record<string, unknown>>(
    `SELECT order_id, pickup_point_name, verified_times, required_times, status
     FROM order_verifications WHERE order_id IN (${placeholders})`,
    ids,
  );
  const verifyByOrder = new Map<number, Record<string, unknown>>();
  for (const row of verifyRows) verifyByOrder.set(Number(row.order_id), row);
  const aftersaleRows = db.all<{ order_id: number; status: number }>(
    `SELECT order_id, status FROM after_sales WHERE order_id IN (${placeholders}) ORDER BY id DESC`,
    ids,
  );
  const aftersaleByOrder = new Map<number, number>();
  for (const row of aftersaleRows) {
    if (!aftersaleByOrder.has(Number(row.order_id))) aftersaleByOrder.set(Number(row.order_id), Number(row.status));
  }
  return orders.map((o) => {
    const items = itemsByOrder.get(Number(o.id)) || [];
    const first = items[0] || {};
    const totalQty = items.reduce((sum, it) => sum + Number(it.quantity || 0), 0);
    const verify = verifyByOrder.get(Number(o.id));
    const status = Number(o.status);
    const refundFen = Number(o.refund_amount_fen || 0);
    const pendingAftersale = aftersaleByOrder.get(Number(o.id)) ?? null;
    const resellId = Number(o.resell_captain_id || 0);
    const activityType = actTypeMap.get(Number(o.activity_id || 0)) || 'normal';
    const verifiedQty = Number(verify?.verified_times || 0);
    return {
      ...o,
      items,
      goods_title: String(first.goods_title || ''),
      goods_cover: String(first.goods_cover || ''),
      total_quantity: totalQty,
      activity_title: actTitleMap.get(Number(o.activity_id || 0)) || '',
      captain_name: userNameMap.get(Number(o.captain_id || 0)) || '',
      supply_captain_name:
        userNameMap.get(Number(o.supply_captain_id || 0)) || userNameMap.get(Number(o.captain_id || 0)) || '',
      pickup_point_name: String(verify?.pickup_point_name || o.pickup_point_name || ''),
      verified_qty: verifiedQty,
      aftersale_status: mapAftersaleStatus(status, refundFen, pendingAftersale),
      ship_urgency: computeShipUrgency(status, o.paid_at, o.created_at),
      order_type: activityType === 'seckill' ? '秒杀团购' : resellId > 0 ? '帮卖团购' : '普通团购',
      logistics_type: String(o.express_no || '').trim() ? '快递物流' : '团长自提',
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
        where.push('(order_sn LIKE ? OR buyer_nickname LIKE ? OR receiver_phone LIKE ? OR receiver_name LIKE ? OR remark LIKE ?)');
        const kw = `%${String(request.query.keyword).trim()}%`;
        params.push(kw, kw, kw, kw, kw);
      }
      const orderSn = String(request.query.orderSn ?? request.query.order_sn ?? request.query.orderNo ?? '').trim();
      if (orderSn) {
        where.push('order_sn LIKE ?');
        params.push(`%${orderSn}%`);
      }
      const goodsName = String(request.query.goodsName ?? request.query.goods_name ?? '').trim();
      if (goodsName) {
        where.push('EXISTS (SELECT 1 FROM order_items oi WHERE oi.order_id = orders.id AND oi.goods_title LIKE ?)');
        params.push(`%${goodsName}%`);
      }
      const activityTitle = String(request.query.activityTitle ?? request.query.activity_title ?? '').trim();
      if (activityTitle) {
        where.push('EXISTS (SELECT 1 FROM activities a WHERE a.id = orders.activity_id AND a.title LIKE ?)');
        params.push(`%${activityTitle}%`);
      }
      const startDate = String(request.query.startDate ?? request.query.start_date ?? '').trim();
      if (startDate) {
        where.push('substr(created_at, 1, 10) >= ?');
        params.push(startDate);
      }
      const endDate = String(request.query.endDate ?? request.query.end_date ?? '').trim();
      if (endDate) {
        where.push('substr(created_at, 1, 10) <= ?');
        params.push(endDate);
      }
      const logisticsType = String(request.query.logisticsType ?? request.query.logistics_type ?? '').trim();
      if (logisticsType === 'express' || logisticsType === '快递物流' || logisticsType === '快递发货') {
        where.push("TRIM(express_no) != ''");
      } else if (logisticsType === 'pickup' || logisticsType === '团长自提' || logisticsType === '顾客自提') {
        where.push("TRIM(express_no) = ''");
      }
      const orderType = String(request.query.orderType ?? request.query.order_type ?? '').trim();
      if (orderType === '帮卖团购') {
        where.push('resell_captain_id > 0');
      } else if (orderType === '普通团购') {
        where.push('(resell_captain_id IS NULL OR resell_captain_id = 0)');
      }
      const supplyOwner = String(request.query.supplyOwner ?? request.query.supply_owner ?? '').trim();
      if (supplyOwner) {
        where.push(
          `EXISTS (SELECT 1 FROM users u WHERE u.id = CASE WHEN orders.supply_captain_id > 0 THEN orders.supply_captain_id ELSE orders.captain_id END AND (u.shop_name = ? OR u.nickname = ?))`,
        );
        params.push(supplyOwner, supplyOwner);
      }
      const siteName = String(request.query.siteName ?? request.query.pickupPointName ?? '').trim();
      if (siteName) {
        where.push(
          'EXISTS (SELECT 1 FROM order_verifications v WHERE v.order_id = orders.id AND v.pickup_point_name = ?)',
        );
        params.push(siteName);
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
      const [enriched] = enrichOrdersWithItems(db, [order]);
      return ok(enriched);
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
    const currentStatus = Number(existing.status);
    if (!canTransitOrderStatus(currentStatus, status)) {
      return reply.code(409).send(fail(40916, `当前订单状态(${currentStatus})不可变更为${status}`));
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

  function loadManagedOrder(request: FastifyRequest, reply: FastifyReply, id: number) {
    const existing = db.get<Record<string, unknown>>('SELECT * FROM orders WHERE id = ?', [id]);
    if (!existing) {
      reply.code(404).send(fail(40404, '订单不存在'));
      return null;
    }
    if (!canManageOrder(db, request, existing)) {
      reply.code(403).send(fail(40303, '无权操作该订单'));
      return null;
    }
    return existing;
  }

  app.put<{
    Params: { id: string };
    Body: { remark?: string; privateRemark?: string; private_remark?: string };
  }>('/api/orders/:id/remark', { preHandler: requireAuth }, async (request, reply) => {
    const id = Number(request.params.id);
    const existing = loadManagedOrder(request, reply, id);
    if (!existing) return;
    const remark = request.body?.remark !== undefined ? String(request.body.remark) : String(existing.remark || '');
    const privateRemark =
      request.body?.privateRemark !== undefined || request.body?.private_remark !== undefined
        ? String(request.body.privateRemark ?? request.body.private_remark ?? '')
        : String(existing.private_remark || '');
    db.run(
      "UPDATE orders SET remark = ?, private_remark = ?, updated_at = datetime('now') WHERE id = ?",
      [remark, privateRemark, id],
    );
    const updated = db.get<Record<string, unknown>>('SELECT * FROM orders WHERE id = ?', [id])!;
    return ok(enrichOrdersWithItems(db, [updated])[0]);
  });

  app.put<{
    Params: { id: string };
    Body: { expressCompany?: string; expressNo?: string; markShipped?: boolean };
  }>('/api/orders/:id/logistics', { preHandler: requireAuth }, async (request, reply) => {
    const id = Number(request.params.id);
    const existing = loadManagedOrder(request, reply, id);
    if (!existing) return;
    const expressCompany = String(request.body?.expressCompany || '').trim();
    const expressNo = String(request.body?.expressNo || '').trim();
    if (!expressCompany || !expressNo) {
      return reply.code(400).send(fail(40007, '快递公司和运单号不能为空'));
    }
    const currentStatus = Number(existing.status);
    if (currentStatus === 10 || currentStatus === 50 || currentStatus === 60) {
      return reply.code(409).send(fail(40917, '当前订单状态不可添加物流信息'));
    }
    const markShipped = request.body?.markShipped !== false && currentStatus === 20;
    const nextStatus = markShipped ? 30 : currentStatus;
    if (markShipped && !canTransitOrderStatus(currentStatus, 30)) {
      return reply.code(409).send(fail(40916, `当前订单状态(${currentStatus})不可发货`));
    }
    db.run(
      `UPDATE orders SET express_company = ?, express_no = ?, status = ?, shipped_at = CASE WHEN ? = 30 AND TRIM(COALESCE(shipped_at, '')) = '' THEN datetime('now') ELSE shipped_at END, updated_at = datetime('now')
       WHERE id = ?`,
      [expressCompany, expressNo, nextStatus, nextStatus, id],
    );
    const updated = db.get<Record<string, unknown>>('SELECT * FROM orders WHERE id = ?', [id])!;
    return ok(enrichOrdersWithItems(db, [updated])[0]);
  });

  app.post<{ Params: { id: string }; Body: { reason?: string } }>(
    '/api/orders/:id/cancel',
    { preHandler: requireAuth },
    async (request, reply) => {
      const id = Number(request.params.id);
      const existing = loadManagedOrder(request, reply, id);
      if (!existing) return;
      const currentStatus = Number(existing.status);
      if (!canTransitOrderStatus(currentStatus, 50)) {
        return reply.code(409).send(fail(40918, '当前订单状态不可取消'));
      }
      db.run("UPDATE orders SET status = 50, updated_at = datetime('now') WHERE id = ?", [id]);
      const updated = db.get<Record<string, unknown>>('SELECT * FROM orders WHERE id = ?', [id])!;
      return ok(enrichOrdersWithItems(db, [updated])[0]);
    },
  );

  app.post<{ Params: { id: string }; Body: { quantity?: number; qty?: number } }>(
    '/api/orders/:id/verify',
    { preHandler: requireAuth },
    async (request, reply) => {
      const id = Number(request.params.id);
      const existing = loadManagedOrder(request, reply, id);
      if (!existing) return;
      const currentStatus = Number(existing.status);
      if (![20, 30].includes(currentStatus)) {
        return reply.code(409).send(fail(40954, '仅已支付或已发货订单可核销'));
      }
      const items = db.all<{ quantity: number }>('SELECT quantity FROM order_items WHERE order_id = ?', [id]);
      const totalQty = Math.max(1, items.reduce((sum, it) => sum + Number(it.quantity || 0), 0));
      const addQty = Math.max(1, Math.floor(Number(request.body?.quantity ?? request.body?.qty ?? 1) || 1));
      const captainId = Number(existing.captain_id || request.authUser!.userId);
      let verification = db.get<Record<string, unknown>>('SELECT * FROM order_verifications WHERE order_id = ?', [id]);
      if (!verification) {
        const defaultPickup = db.get<{ id: number; name: string }>(
          'SELECT id, name FROM pickup_points WHERE captain_id = ? AND status = 1 ORDER BY id ASC LIMIT 1',
          [captainId],
        );
        db.run(
          `INSERT INTO order_verifications
            (verify_code, order_id, order_sn, captain_id, pickup_point_id, pickup_point_name, buyer_nickname, buyer_phone, status, required_times, verified_times)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, 0)`,
          [
            `HX${String(existing.order_sn || id)}`,
            id,
            String(existing.order_sn || ''),
            captainId,
            defaultPickup ? Number(defaultPickup.id) : null,
            defaultPickup ? defaultPickup.name : '',
            String(existing.buyer_nickname || ''),
            String(existing.buyer_phone || existing.receiver_phone || ''),
            totalQty,
          ],
        );
        verification = db.get<Record<string, unknown>>('SELECT * FROM order_verifications WHERE order_id = ?', [id]);
      }
      if (!verification) {
        return reply.code(500).send(fail(50053, '核销记录创建失败'));
      }
      if (Number(verification.reverse_status || 0) === 1) {
        return reply.code(409).send(fail(40953, '该核销码已锁定，无法核销'));
      }
      const required = Math.max(totalQty, Number(verification.required_times || 1));
      const already = Number(verification.verified_times || 0);
      if (already >= required || Number(verification.status) === 1) {
        return reply.code(409).send(fail(40953, '该订单已完成核销'));
      }
      const nextVerified = Math.min(required, already + addQty);
      const done = nextVerified >= required;
      const user = db.get<{ nickname: string }>('SELECT nickname FROM users WHERE id = ?', [request.authUser!.userId]);
      db.transaction(() => {
        db.run(
          `UPDATE order_verifications
           SET verified_times = ?, required_times = ?, status = ?, operator_name = ?, verified_at = CASE WHEN ? = 1 THEN datetime('now') ELSE verified_at END
           WHERE id = ?`,
          [nextVerified, required, done ? 1 : 0, user?.nickname || '团长', done ? 1 : 0, Number(verification!.id)],
        );
        if (done) {
          db.run(
            "UPDATE orders SET status = 40, confirm_receipt_at = datetime('now'), updated_at = datetime('now') WHERE id = ? AND status IN (20, 30)",
            [id],
          );
          unfreezeDue(db, { orderId: id });
          awardOrderMembershipRewards(db, id);
        }
      });
      const updated = db.get<Record<string, unknown>>('SELECT * FROM orders WHERE id = ?', [id])!;
      return ok(enrichOrdersWithItems(db, [updated])[0]);
    },
  );

  app.post<{
    Params: { id: string };
    Body: { amountFen?: number; amount_fen?: number; reason?: string; mode?: string; refundMode?: string };
  }>('/api/orders/:id/refund', { preHandler: requireAuth }, async (request, reply) => {
    const id = Number(request.params.id);
    const existing = loadManagedOrder(request, reply, id);
    if (!existing) return;
    const remainingFen = Number(existing.paid_amount_fen) - Number(existing.refund_amount_fen);
    const amountFen =
      request.body?.amountFen !== undefined || request.body?.amount_fen !== undefined
        ? Math.floor(Number(request.body.amountFen ?? request.body.amount_fen))
        : remainingFen;
    if (amountFen <= 0 || amountFen > remainingFen) {
      return reply.code(400).send(fail(40012, `退款金额非法，当前可退上限为 ${remainingFen} 分`));
    }
    const modeRaw = String(request.body?.refundMode || request.body?.mode || 'refund_only');
    const refundMode = modeRaw === 'cancel_goods' || modeRaw === 'cancel_and_refund' ? 'cancel_and_refund' : 'refund_only';
    const reason = String(request.body?.reason || (refundMode === 'cancel_and_refund' ? '取消商品并退款' : '团长发起退款')).trim();
    const afterSaleSn = `AS${Date.now()}${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
    const created = db.run(
      `INSERT INTO after_sales (after_sale_sn, order_id, buyer_id, type, reason, amount_fen, status, refund_mode, applicant_type)
       VALUES (?, ?, ?, 1, ?, ?, 1, ?, 'captain')`,
      [afterSaleSn, id, Number(existing.buyer_id), reason, amountFen, refundMode],
    );
    const afterSaleId = Number(created.lastInsertRowid);
    const refRes = executeRefund(db, existing, refundMode, amountFen, afterSaleId, { force: false });
    if (!refRes.ok) {
      db.run("UPDATE after_sales SET status = 3, updated_at = datetime('now') WHERE id = ?", [afterSaleId]);
      return reply.code(refRes.http || 409).send(fail(refRes.code || 40915, refRes.msg || '退款失败'));
    }
    db.run("UPDATE after_sales SET status = 4, updated_at = datetime('now') WHERE id = ?", [afterSaleId]);
    const updated = db.get<Record<string, unknown>>('SELECT * FROM orders WHERE id = ?', [id])!;
    return ok({
      order: enrichOrdersWithItems(db, [updated])[0],
      afterSaleId,
      ...refRes.data,
    });
  });
}
