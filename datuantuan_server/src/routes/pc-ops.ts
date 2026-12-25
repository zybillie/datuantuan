import { canManageOrder } from '../services/order-access.js';
import crypto from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth } from '../middleware/auth.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

interface BatchShipItem {
  orderId?: number;
  orderSn?: string;
  expressCompany?: string;
  expressNo?: string;
}

export function registerPcOpsRoutes(app: FastifyInstance, db: DatabaseClient): void {
  // 1. 批量发货打单
  app.post<{
    Body: {
      items?: BatchShipItem[];
      orderIds?: number[];
      expressCompany?: string;
      expressNoPrefix?: string;
    };
  }>('/api/orders/batch-ship', { preHandler: requireAuth }, async (request, reply) => {
    const body = request.body || {};
    let shipItems: BatchShipItem[] = [];

    if (Array.isArray(body.items) && body.items.length > 0) {
      shipItems = body.items;
    } else if (Array.isArray(body.orderIds) && body.orderIds.length > 0) {
      const company = String(body.expressCompany || '').trim();
      const prefix = String(body.expressNoPrefix || 'SF').trim();
      shipItems = body.orderIds.map((oid, idx) => ({
        orderId: Number(oid),
        expressCompany: company,
        expressNo: `${prefix}${Date.now()}${String(idx + 1).padStart(3, '0')}`,
      }));
    }

    if (shipItems.length === 0) {
      return reply.code(400).send(fail(40008, '批量发货订单列表不能为空'));
    }

    const result = db.transaction(() => {
      const succeeded: Array<Record<string, unknown>> = [];
      const failed: Array<{ orderId?: number; orderSn?: string; reason: string }> = [];

      for (const item of shipItems) {
        const company = String(item.expressCompany || body.expressCompany || '').trim();
        const expressNo = String(item.expressNo || '').trim();
        if (!company || !expressNo) {
          failed.push({
            orderId: item.orderId,
            orderSn: item.orderSn,
            reason: '快递公司和运单号不能为空',
          });
          continue;
        }

        let order: Record<string, unknown> | undefined;
        if (item.orderId) {
          order = db.get<Record<string, unknown>>('SELECT * FROM orders WHERE id = ?', [
            Number(item.orderId),
          ]);
        } else if (item.orderSn) {
          order = db.get<Record<string, unknown>>('SELECT * FROM orders WHERE order_sn = ?', [
            String(item.orderSn).trim(),
          ]);
        }

        if (!order) {
          failed.push({
            orderId: item.orderId,
            orderSn: item.orderSn,
            reason: '订单不存在',
          });
          continue;
        }

        if (!canManageOrder(db, request, order)) {
          failed.push({
            orderId: Number(order.id),
            orderSn: String(order.order_sn),
            reason: '无权操作该订单',
          });
          continue;
        }

        const currentStatus = Number(order.status);
        if (currentStatus !== 20 && currentStatus !== 30) {
          failed.push({
            orderId: Number(order.id),
            orderSn: String(order.order_sn),
            reason: `当前订单状态(${currentStatus})不可发货`,
          });
          continue;
        }

        db.run(
          `UPDATE orders
           SET status = 30, express_company = ?, express_no = ?, shipped_at = datetime('now'), updated_at = datetime('now')
           WHERE id = ?`,
          [company, expressNo, Number(order.id)],
        );
        const updated = db.get<Record<string, unknown>>('SELECT * FROM orders WHERE id = ?', [
          Number(order.id),
        ]);
        if (updated) succeeded.push(updated);
      }

      return {
        total: shipItems.length,
        succeededCount: succeeded.length,
        failedCount: failed.length,
        succeeded,
        failed,
      };
    });

    return ok(result);
  });

  // 2. PC 数据中心 / 收入统计真实聚合
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/stats/overview',
    { preHandler: requireAuth },
    async (request) => {
      const userId = request.authUser!.userId;
      const startDate = request.query.startDate ? String(request.query.startDate).trim() : '';
      const endDate = request.query.endDate ? String(request.query.endDate).trim() : '';

      const orderWhere: string[] = ['1=1'];
      const orderParams: SqlValue[] = [];
      if (startDate) {
        orderWhere.push('substr(created_at, 1, 10) >= ?');
        orderParams.push(startDate);
      }
      if (endDate) {
        orderWhere.push('substr(created_at, 1, 10) <= ?');
        orderParams.push(endDate);
      }
      const orderWhereSql = orderWhere.join(' AND ');

      const orderAgg = db.get<{
        total_orders: number;
        pending_ship_count: number;
        shipped_count: number;
        completed_count: number;
        refunded_count: number;
        gmv_fen: number;
        refund_amount_fen: number;
        buyer_count: number;
      }>(
        `SELECT
           COUNT(*) AS total_orders,
           COALESCE(SUM(CASE WHEN status = 20 THEN 1 ELSE 0 END), 0) AS pending_ship_count,
           COALESCE(SUM(CASE WHEN status = 30 THEN 1 ELSE 0 END), 0) AS shipped_count,
           COALESCE(SUM(CASE WHEN status = 40 THEN 1 ELSE 0 END), 0) AS completed_count,
           COALESCE(SUM(CASE WHEN status = 60 THEN 1 ELSE 0 END), 0) AS refunded_count,
           COALESCE(SUM(CASE WHEN status NOT IN (10, 50) THEN paid_amount_fen ELSE 0 END), 0) AS gmv_fen,
           COALESCE(SUM(refund_amount_fen), 0) AS refund_amount_fen,
           COUNT(DISTINCT buyer_id) AS buyer_count
         FROM orders
         WHERE ${orderWhereSql}`,
        orderParams,
      );

      const gmvFen = Number(orderAgg?.gmv_fen ?? 0);
      const refundAmountFen = Number(orderAgg?.refund_amount_fen ?? 0);
      const netRevenueFen = Math.max(0, gmvFen - refundAmountFen);

      const availableBalanceFen = Number(
        db.get<{ v: number }>(
          'SELECT COALESCE(SUM(amount_fen), 0) AS v FROM wallet_ledgers WHERE user_id = ?',
          [userId],
        )?.v ?? 0,
      );
      const totalIncomeFen = Number(
        db.get<{ v: number }>(
          "SELECT COALESCE(SUM(amount_fen), 0) AS v FROM wallet_ledgers WHERE user_id = ? AND biz_type = 'order_income'",
          [userId],
        )?.v ?? 0,
      );
      const serviceFeeFen = Math.abs(
        Number(
          db.get<{ v: number }>(
            "SELECT COALESCE(SUM(amount_fen), 0) AS v FROM wallet_ledgers WHERE user_id = ? AND biz_type = 'tech_service_fee'",
            [userId],
          )?.v ?? 0,
        ),
      );
      const refundDeductFen = Math.abs(
        Number(
          db.get<{ v: number }>(
            "SELECT COALESCE(SUM(amount_fen), 0) AS v FROM wallet_ledgers WHERE user_id = ? AND biz_type = 'refund_deduct'",
            [userId],
          )?.v ?? 0,
        ),
      );
      const withdrawTotalFen = Math.abs(
        Number(
          db.get<{ v: number }>(
            "SELECT COALESCE(SUM(amount_fen), 0) AS v FROM wallet_ledgers WHERE user_id = ? AND biz_type = 'withdraw'",
            [userId],
          )?.v ?? 0,
        ),
      );

      const afterSaleAgg = db.get<{
        total_count: number;
        pending_count: number;
        approved_count: number;
        rejected_count: number;
        completed_count: number;
        total_refund_fen: number;
      }>(
        `SELECT
           COUNT(*) AS total_count,
           COALESCE(SUM(CASE WHEN status = 1 THEN 1 ELSE 0 END), 0) AS pending_count,
           COALESCE(SUM(CASE WHEN status = 2 THEN 1 ELSE 0 END), 0) AS approved_count,
           COALESCE(SUM(CASE WHEN status = 3 THEN 1 ELSE 0 END), 0) AS rejected_count,
           COALESCE(SUM(CASE WHEN status = 4 THEN 1 ELSE 0 END), 0) AS completed_count,
           COALESCE(SUM(CASE WHEN status IN (2, 4) THEN amount_fen ELSE 0 END), 0) AS total_refund_fen
         FROM after_sales`,
      );

      const activeGoodsCount = Number(
        db.get<{ c: number }>('SELECT COUNT(*) AS c FROM goods WHERE status = 1')?.c ?? 0,
      );
      const ongoingActivitiesCount = Number(
        db.get<{ c: number }>('SELECT COUNT(*) AS c FROM activities WHERE status = 1')?.c ?? 0,
      );
      const memberCount = Number(
        db.get<{ c: number }>("SELECT COUNT(*) AS c FROM users WHERE role = 'member'")?.c ?? 0,
      );
      const supplierGoodsCount = Number(
        db.get<{ c: number }>('SELECT COUNT(*) AS c FROM supplier_goods')?.c ?? 0,
      );

      const dailyTrend = db.all<{
        date: string;
        order_count: number;
        gmv_fen: number;
        refund_fen: number;
      }>(
        `SELECT
           substr(created_at, 1, 10) AS date,
           COUNT(*) AS order_count,
           COALESCE(SUM(CASE WHEN status NOT IN (10, 50) THEN paid_amount_fen ELSE 0 END), 0) AS gmv_fen,
           COALESCE(SUM(refund_amount_fen), 0) AS refund_fen
         FROM orders
         WHERE ${orderWhereSql}
         GROUP BY substr(created_at, 1, 10)
         ORDER BY date DESC
         LIMIT 30`,
        orderParams,
      );

      const topGoods = db.all<{
        goods_id: number;
        goods_title: string;
        total_quantity: number;
        total_sales_fen: number;
      }>(
        `SELECT
           oi.goods_id,
           oi.goods_title,
           COALESCE(SUM(oi.quantity), 0) AS total_quantity,
           COALESCE(SUM(oi.subtotal_fen), 0) AS total_sales_fen
         FROM order_items oi
         JOIN orders o ON o.id = oi.order_id
         WHERE ${orderWhereSql.replaceAll('created_at', 'o.created_at')}
         GROUP BY oi.goods_id, oi.goods_title
         ORDER BY total_sales_fen DESC
         LIMIT 5`,
        orderParams,
      );

      return ok({
        dateRange: { startDate: startDate || null, endDate: endDate || null },
        orders: {
          totalOrders: Number(orderAgg?.total_orders ?? 0),
          pendingShipCount: Number(orderAgg?.pending_ship_count ?? 0),
          shippedCount: Number(orderAgg?.shipped_count ?? 0),
          completedCount: Number(orderAgg?.completed_count ?? 0),
          refundedCount: Number(orderAgg?.refunded_count ?? 0),
          buyerCount: Number(orderAgg?.buyer_count ?? 0),
          gmvFen,
          gmvYuan: (gmvFen / 100).toFixed(2),
          refundAmountFen,
          refundAmountYuan: (refundAmountFen / 100).toFixed(2),
          netRevenueFen,
          netRevenueYuan: (netRevenueFen / 100).toFixed(2),
        },
        finance: {
          availableBalanceFen,
          availableBalanceYuan: (availableBalanceFen / 100).toFixed(2),
          totalIncomeFen,
          serviceFeeFen,
          refundDeductFen,
          withdrawTotalFen,
        },
        afterSales: {
          totalCount: Number(afterSaleAgg?.total_count ?? 0),
          pendingCount: Number(afterSaleAgg?.pending_count ?? 0),
          approvedCount: Number(afterSaleAgg?.approved_count ?? 0),
          rejectedCount: Number(afterSaleAgg?.rejected_count ?? 0),
          completedCount: Number(afterSaleAgg?.completed_count ?? 0),
          totalRefundFen: Number(afterSaleAgg?.total_refund_fen ?? 0),
        },
        catalog: {
          activeGoodsCount,
          ongoingActivitiesCount,
          memberCount,
          supplierGoodsCount,
        },
        dailyTrend: dailyTrend.reverse().map((d) => ({
          date: d.date,
          orderCount: Number(d.order_count),
          gmvFen: Number(d.gmv_fen),
          refundFen: Number(d.refund_fen),
        })),
        topGoods: topGoods.map((g) => ({
          goodsId: Number(g.goods_id),
          goodsTitle: g.goods_title,
          totalQuantity: Number(g.total_quantity),
          totalSalesFen: Number(g.total_sales_fen),
        })),
      });
    },
  );

  // 3. 售后退款列表
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/after-sales',
    { preHandler: requireAuth },
    async (request) => {
      const { page, pageSize, offset } = parsePageParams(request.query);
      const where: string[] = ['1=1'];
      const params: SqlValue[] = [];

      if (request.query.status) {
        where.push('a.status = ?');
        params.push(Number(request.query.status));
      }
      if (request.query.type) {
        where.push('a.type = ?');
        params.push(Number(request.query.type));
      }
      if (request.query.orderId) {
        where.push('a.order_id = ?');
        params.push(Number(request.query.orderId));
      }
      if (request.query.keyword) {
        const kw = `%${String(request.query.keyword).trim()}%`;
        where.push('(a.after_sale_sn LIKE ? OR a.reason LIKE ? OR o.order_sn LIKE ? OR o.buyer_nickname LIKE ?)');
        params.push(kw, kw, kw, kw);
      }

      const whereSql = where.join(' AND ');
      const total = Number(
        db.get<{ c: number }>(
          `SELECT COUNT(*) AS c FROM after_sales a LEFT JOIN orders o ON o.id = a.order_id WHERE ${whereSql}`,
          params,
        )?.c ?? 0,
      );
      const list = db.all(
        `SELECT a.*, o.order_sn, o.buyer_nickname, o.paid_amount_fen AS order_paid_amount_fen, o.status AS order_status
         FROM after_sales a
         LEFT JOIN orders o ON o.id = a.order_id
         WHERE ${whereSql}
         ORDER BY a.id DESC
         LIMIT ? OFFSET ?`,
        [...params, pageSize, offset],
      );
      return ok({ page, pageSize, total, list });
    },
  );

  // 4. 售后退款详情
  app.get<{ Params: { id: string } }>(
    '/api/after-sales/:id',
    { preHandler: requireAuth },
    async (request, reply) => {
      const id = Number(request.params.id);
      const row = db.get<Record<string, unknown>>(
        `SELECT a.*, o.order_sn, o.buyer_nickname, o.paid_amount_fen AS order_paid_amount_fen, o.refund_amount_fen AS order_refund_amount_fen, o.status AS order_status
         FROM after_sales a
         LEFT JOIN orders o ON o.id = a.order_id
         WHERE a.id = ?`,
        [id],
      );
      if (!row) {
        return reply.code(404).send(fail(40410, '售后单不存在'));
      }
      return ok(row);
    },
  );

  // 5. 创建售后退款申请
  app.post<{
    Body: { orderId?: number; order_id?: number; type?: number; reason?: string; amountFen?: number; amount_fen?: number };
  }>('/api/after-sales', { preHandler: requireAuth }, async (request, reply) => {
    const b = request.body || {};
    const orderId = Number(b.orderId ?? b.order_id ?? 0);
    const reason = String(b.reason || '').trim();
    const type = b.type !== undefined ? Number(b.type) : 1;

    if (!orderId) {
      return reply.code(400).send(fail(40009, 'orderId 不能为空'));
    }
    if (!reason) {
      return reply.code(400).send(fail(40010, '售后原因不能为空'));
    }
    if (![1, 2].includes(type)) {
      return reply.code(400).send(fail(40011, '售后类型仅支持 1(仅退款) 或 2(退货退款)'));
    }

    const order = db.get<Record<string, unknown>>('SELECT * FROM orders WHERE id = ?', [orderId]);
    if (!order) {
      return reply.code(404).send(fail(40404, '订单不存在'));
    }
    if (request.authUser!.role === 'member' && Number(order.buyer_id) !== request.authUser!.userId) {
      return reply.code(403).send(fail(40301, '只能对本人订单申请售后'));
    }

    const orderStatus = Number(order.status);
    if (orderStatus === 10 || orderStatus === 50) {
      return reply.code(409).send(fail(40910, '未支付或已取消订单不支持申请售后'));
    }

    const pendingExists = db.get<{ id: number }>(
      'SELECT id FROM after_sales WHERE order_id = ? AND status = 1',
      [orderId],
    );
    if (pendingExists) {
      return reply.code(409).send(fail(40911, '该订单已有待审核售后单'));
    }

    const remainingFen = Number(order.paid_amount_fen) - Number(order.refund_amount_fen);
    const amountFen =
      b.amountFen !== undefined || b.amount_fen !== undefined ? Math.floor(Number(b.amountFen ?? b.amount_fen)) : remainingFen;
    if (amountFen <= 0 || amountFen > remainingFen) {
      return reply.code(400).send(fail(40012, `退款金额非法，当前可退上限为 ${remainingFen} 分`));
    }

    const afterSaleSn = `AS${Date.now()}${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
    const res = db.run(
      `INSERT INTO after_sales (after_sale_sn, order_id, buyer_id, type, reason, amount_fen, status)
       VALUES (?, ?, ?, ?, ?, ?, 1)`,
      [afterSaleSn, orderId, Number(order.buyer_id), type, reason, amountFen],
    );
    const created = db.get('SELECT * FROM after_sales WHERE id = ?', [res.lastInsertRowid]);
    return reply.code(201).send(ok(created));
  });

  // 6. 售后退款审核（通过时原子扣减团长钱包并更新订单退款额/状态）
  app.put<{
    Params: { id: string };
    Body: { action?: 'approve' | 'reject'; status?: number; remark?: string };
  }>('/api/after-sales/:id/review', { preHandler: requireAuth }, async (request, reply) => {
    const id = Number(request.params.id);
    const b = request.body || {};
    let action: 'approve' | 'reject' | null = null;
    if (b.action === 'approve' || b.status === 2 || b.status === 4) {
      action = 'approve';
    } else if (b.action === 'reject' || b.status === 3) {
      action = 'reject';
    }
    if (!action) {
      return reply.code(400).send(fail(40013, "审核动作仅支持 action='approve' 或 'reject'"));
    }

    const afterSale = db.get<Record<string, unknown>>('SELECT * FROM after_sales WHERE id = ?', [id]);
    if (!afterSale) {
      return reply.code(404).send(fail(40410, '售后单不存在'));
    }
    if (Number(afterSale.status) !== 1) {
      return reply.code(409).send(fail(40912, '该售后单已审核，不可重复处理'));
    }
    const reviewOrder = db.get<Record<string, unknown>>('SELECT * FROM orders WHERE id = ?', [Number(afterSale.order_id)]);
    if (!reviewOrder || !canManageOrder(db, request, reviewOrder)) {
      return reply.code(403).send(fail(40303, '无权审核该售后单'));
    }

    try {
      const outcome = db.transaction(() => {
        if (action === 'reject') {
          db.run("UPDATE after_sales SET status = 3, updated_at = datetime('now') WHERE id = ?", [id]);
          return {
            afterSale: db.get('SELECT * FROM after_sales WHERE id = ?', [id]),
            walletBalanceAfterFen: null as number | null,
          };
        }

        const orderId = Number(afterSale.order_id);
        const amountFen = Number(afterSale.amount_fen);
        const order = db.get<Record<string, unknown>>('SELECT * FROM orders WHERE id = ?', [orderId]);
        if (!order) {
          throw new Error('ORDER_NOT_FOUND');
        }
        const remainingFen = Number(order.paid_amount_fen) - Number(order.refund_amount_fen);
        if (amountFen > remainingFen) {
          throw new Error('EXCEED_REFUNDABLE');
        }

        const captainId = Number(order.captain_id || 1);
        const prevBal = Number(
          db.get<{ v: number }>(
            'SELECT COALESCE(SUM(amount_fen), 0) AS v FROM wallet_ledgers WHERE user_id = ?',
            [captainId],
          )?.v ?? 0,
        );
        if (prevBal < amountFen) {
          throw new Error('INSUFFICIENT_BALANCE');
        }

        const nextBal = prevBal - amountFen;
        const remark = String(b.remark || '').trim() || `售后退款扣款(${afterSale.after_sale_sn})`;
        db.run(
          `INSERT INTO wallet_ledgers (user_id, biz_type, biz_id, amount_fen, balance_after_fen, remark)
           VALUES (?, 'refund_deduct', ?, ?, ?, ?)`,
          [captainId, String(afterSale.after_sale_sn), -amountFen, nextBal, remark],
        );

        const nextRefundFen = Number(order.refund_amount_fen) + amountFen;
        const nextOrderStatus =
          nextRefundFen >= Number(order.paid_amount_fen) ? 60 : Number(order.status);
        db.run(
          "UPDATE orders SET refund_amount_fen = ?, status = ?, updated_at = datetime('now') WHERE id = ?",
          [nextRefundFen, nextOrderStatus, orderId],
        );

        db.run("UPDATE after_sales SET status = 4, updated_at = datetime('now') WHERE id = ?", [id]);

        return {
          afterSale: db.get('SELECT * FROM after_sales WHERE id = ?', [id]),
          order: db.get('SELECT * FROM orders WHERE id = ?', [orderId]),
          walletBalanceAfterFen: nextBal,
        };
      });

      return ok(outcome);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg === 'ORDER_NOT_FOUND') {
        return reply.code(404).send(fail(40404, '关联订单不存在'));
      }
      if (msg === 'EXCEED_REFUNDABLE') {
        return reply.code(409).send(fail(40913, '退款金额超出订单剩余可退金额'));
      }
      if (msg === 'INSUFFICIENT_BALANCE') {
        return reply.code(409).send(fail(40902, '团长钱包余额不足，无法完成退款扣减'));
      }
      throw err;
    }
  });
}
