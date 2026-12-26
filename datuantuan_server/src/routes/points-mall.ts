import crypto from 'node:crypto';
import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth, requireCaptain } from '../middleware/auth.js';
import { resolvePlatformActor } from '../middleware/platform-rbac.js';
import { ensureMemberAccount } from '../services/membership.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

type Row = Record<string, unknown>;

function isPlatformOrAdmin(db: DatabaseClient, request: FastifyRequest): boolean {
  return (
    request.authUser?.role === 'admin' ||
    Boolean(request.authUser && resolvePlatformActor(db, request.authUser))
  );
}

function resolveBuyerCaptainId(
  db: DatabaseClient,
  userId: number,
  requestedCaptainId?: unknown,
): number {
  const explicit = Number(requestedCaptainId);
  if (Number.isInteger(explicit) && explicit > 0) return explicit;
  const fromAcct = db.get<{ captain_id: number }>(
    'SELECT captain_id FROM member_accounts WHERE user_id = ? ORDER BY updated_at DESC, id DESC LIMIT 1',
    [userId],
  );
  if (fromAcct?.captain_id) return Number(fromAcct.captain_id);
  const fromOrder = db.get<{ captain_id: number }>(
    'SELECT captain_id FROM orders WHERE buyer_id = ? AND captain_id > 0 ORDER BY id DESC LIMIT 1',
    [userId],
  );
  if (fromOrder?.captain_id) return Number(fromOrder.captain_id);
  const fromFollow = db.get<{ captain_id: number }>(
    'SELECT captain_id FROM captain_follows WHERE follower_id = ? ORDER BY id DESC LIMIT 1',
    [userId],
  );
  if (fromFollow?.captain_id) return Number(fromFollow.captain_id);
  return 0;
}

function formatPointsGoods(row: Row) {
  return {
    id: Number(row.id),
    captain_id: Number(row.captain_id),
    title: String(row.title || ''),
    cover_url: String(row.cover_url || ''),
    description: String(row.description || ''),
    points_price: Number(row.points_price || 0),
    market_price_fen: Number(row.market_price_fen || 0),
    stock: Number(row.stock || 0),
    redeemed_count: Number(row.redeemed_count || 0),
    limit_per_user: Number(row.limit_per_user || 0),
    fulfill_type: String(row.fulfill_type || 'express'),
    status: Number(row.status ?? 1),
    sort_order: Number(row.sort_order || 0),
    created_at: String(row.created_at || ''),
    updated_at: String(row.updated_at || ''),
  };
}

function formatPointsOrder(row: Row) {
  return {
    id: Number(row.id),
    order_sn: String(row.order_sn || ''),
    captain_id: Number(row.captain_id),
    user_id: Number(row.user_id),
    buyer_nickname: row.buyer_nickname !== undefined ? String(row.buyer_nickname || '') : undefined,
    buyer_phone: row.buyer_phone !== undefined ? String(row.buyer_phone || '') : undefined,
    goods_id: Number(row.goods_id),
    goods_title: String(row.goods_title || ''),
    goods_cover: String(row.goods_cover || ''),
    quantity: Number(row.quantity || 1),
    unit_points: Number(row.unit_points || 0),
    total_points: Number(row.total_points || 0),
    fulfill_type: String(row.fulfill_type || 'express'),
    status: String(row.status || 'pending_ship'),
    receiver_name: String(row.receiver_name || ''),
    receiver_phone: String(row.receiver_phone || ''),
    receiver_address: String(row.receiver_address || ''),
    express_company: String(row.express_company || ''),
    express_no: String(row.express_no || ''),
    verify_code: String(row.verify_code || ''),
    remark: String(row.remark || ''),
    shipped_at: String(row.shipped_at || ''),
    verified_at: String(row.verified_at || ''),
    cancelled_at: String(row.cancelled_at || ''),
    cancel_reason: String(row.cancel_reason || ''),
    created_at: String(row.created_at || ''),
    updated_at: String(row.updated_at || ''),
  };
}

function genPointsOrderSn(): string {
  const ts = Date.now().toString();
  const rnd = crypto.randomInt(1000, 9999).toString();
  return `PTS${ts}${rnd}`;
}

function genVerifyCode(): string {
  return crypto.randomInt(10000000, 99999999).toString();
}

export function registerPointsMallRoutes(app: FastifyInstance, db: DatabaseClient): void {
  // 1. 查询积分商城商品（团长仅查自己全部商品；买家查指定/关联团长上架商品）
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/points-mall/goods',
    { preHandler: requireAuth },
    async (request) => {
      const { page, pageSize, offset } = parsePageParams(request.query);
      const uid = request.authUser!.userId;
      const role = String(request.authUser!.role || '').toLowerCase();
      const isAdmin = isPlatformOrAdmin(db, request);
      const qCaptain = request.query.captainId ?? request.query.captain_id;

      const where: string[] = [];
      const params: SqlValue[] = [];

      if (isAdmin) {
        if (Number(qCaptain) > 0) {
          where.push('captain_id = ?');
          params.push(Number(qCaptain));
        }
        if (request.query.status !== undefined && request.query.status !== '') {
          where.push('status = ?');
          params.push(Number(request.query.status));
        }
      } else if (role === 'captain') {
        where.push('captain_id = ?');
        params.push(uid);
        if (request.query.status !== undefined && request.query.status !== '') {
          where.push('status = ?');
          params.push(Number(request.query.status));
        }
      } else {
        const explicitCaptain = Number(qCaptain);
        const cid =
          Number.isInteger(explicitCaptain) && explicitCaptain > 0
            ? explicitCaptain
            : resolveBuyerCaptainId(db, uid);
        // 买家只能看到对应团长的上架积分商品；关联团长无上架商品或无法解析团长时返回空列表，禁止回落到全站商品
        where.push('captain_id = ? AND status = 1');
        params.push(cid > 0 ? cid : -1);
      }

      if (request.query.keyword) {
        const kw = `%${String(request.query.keyword).trim()}%`;
        where.push('(title LIKE ? OR description LIKE ?)');
        params.push(kw, kw);
      }

      const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
      const total = Number(
        db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM points_goods ${whereSql}`, params)?.c ?? 0,
      );
      const rows = db.all<Row>(
        `SELECT * FROM points_goods
         ${whereSql}
         ORDER BY sort_order DESC, id DESC
         LIMIT ? OFFSET ?`,
        [...params, pageSize, offset],
      );
      return ok({ page, pageSize, total, list: rows.map(formatPointsGoods) });
    },
  );

  // 2. 新增积分商城商品（团长）
  app.post<{ Body: Record<string, unknown> }>(
    '/api/points-mall/goods',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const body = request.body || {};
      const uid = request.authUser!.userId;
      const isAdmin = isPlatformOrAdmin(db, request);
      const requestedCid = Number(body.captainId ?? body.captain_id);
      const captainId = isAdmin && Number.isInteger(requestedCid) && requestedCid > 0 ? requestedCid : uid;

      const title = String(body.title || '').trim();
      if (!title || title.length > 100) {
        return reply.code(400).send(fail(40071, '商品标题须为 1~100 字'));
      }
      const pointsPrice = Number(body.pointsPrice ?? body.points_price);
      if (!Number.isInteger(pointsPrice) || pointsPrice <= 0 || pointsPrice > 10_000_000) {
        return reply.code(400).send(fail(40072, '兑换所需积分须为正整数'));
      }
      const stock = Number(body.stock ?? 0);
      if (!Number.isInteger(stock) || stock < 0 || stock > 10_000_000) {
        return reply.code(400).send(fail(40073, '库存须为非负整数'));
      }
      const marketPriceFen = Number(body.marketPriceFen ?? body.market_price_fen ?? 0);
      if (!Number.isInteger(marketPriceFen) || marketPriceFen < 0 || marketPriceFen > 100_000_000) {
        return reply.code(400).send(fail(40074, '参考价值（分）须为非负整数'));
      }
      const limitPerUser = Number(body.limitPerUser ?? body.limit_per_user ?? 0);
      if (!Number.isInteger(limitPerUser) || limitPerUser < 0 || limitPerUser > 100_000) {
        return reply.code(400).send(fail(40075, '限兑数量须为非负整数'));
      }
      const fulfillType = String(body.fulfillType ?? body.fulfill_type ?? 'express').trim();
      if (!['express', 'verify'].includes(fulfillType)) {
        return reply.code(400).send(fail(40076, '履约方式仅支持 express 或 verify'));
      }
      const status = body.status === undefined ? 1 : Number(body.status) === 0 ? 0 : 1;
      const sortOrder = Number.isInteger(Number(body.sortOrder ?? body.sort_order))
        ? Number(body.sortOrder ?? body.sort_order)
        : 0;
      const coverUrl = String(body.coverUrl ?? body.cover_url ?? '').trim().slice(0, 500);
      const description = String(body.description || '').trim().slice(0, 1000);

      const res = db.run(
        `INSERT INTO points_goods
          (captain_id, title, cover_url, description, points_price, market_price_fen, stock, limit_per_user, fulfill_type, status, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          captainId,
          title,
          coverUrl,
          description,
          pointsPrice,
          marketPriceFen,
          stock,
          limitPerUser,
          fulfillType,
          status,
          sortOrder,
        ],
      );
      const created = db.get<Row>('SELECT * FROM points_goods WHERE id = ?', [res.lastInsertRowid])!;
      return ok(formatPointsGoods(created));
    },
  );

  // 3. 更新积分商城商品（严格按 captain_id 隔离）
  app.put<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/points-mall/goods/:id',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const id = Number(request.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return reply.code(400).send(fail(40070, '无效的商品 ID'));
      }
      const existing = db.get<Row>('SELECT * FROM points_goods WHERE id = ?', [id]);
      if (!existing) {
        return reply.code(404).send(fail(40471, '积分商品不存在'));
      }
      const uid = request.authUser!.userId;
      const isAdmin = isPlatformOrAdmin(db, request);
      if (!isAdmin && Number(existing.captain_id) !== uid) {
        return reply.code(403).send(fail(40371, '无权修改其他团长的积分商品'));
      }

      const body = request.body || {};
      const title =
        body.title !== undefined ? String(body.title).trim() : String(existing.title || '');
      if (!title || title.length > 100) {
        return reply.code(400).send(fail(40071, '商品标题须为 1~100 字'));
      }
      const pointsPrice =
        body.pointsPrice !== undefined || body.points_price !== undefined
          ? Number(body.pointsPrice ?? body.points_price)
          : Number(existing.points_price);
      if (!Number.isInteger(pointsPrice) || pointsPrice <= 0 || pointsPrice > 10_000_000) {
        return reply.code(400).send(fail(40072, '兑换所需积分须为正整数'));
      }
      const stock = body.stock !== undefined ? Number(body.stock) : Number(existing.stock);
      if (!Number.isInteger(stock) || stock < 0 || stock > 10_000_000) {
        return reply.code(400).send(fail(40073, '库存须为非负整数'));
      }
      const marketPriceFen =
        body.marketPriceFen !== undefined || body.market_price_fen !== undefined
          ? Number(body.marketPriceFen ?? body.market_price_fen)
          : Number(existing.market_price_fen);
      if (!Number.isInteger(marketPriceFen) || marketPriceFen < 0 || marketPriceFen > 100_000_000) {
        return reply.code(400).send(fail(40074, '参考价值（分）须为非负整数'));
      }
      const limitPerUser =
        body.limitPerUser !== undefined || body.limit_per_user !== undefined
          ? Number(body.limitPerUser ?? body.limit_per_user)
          : Number(existing.limit_per_user);
      if (!Number.isInteger(limitPerUser) || limitPerUser < 0 || limitPerUser > 100_000) {
        return reply.code(400).send(fail(40075, '限兑数量须为非负整数'));
      }
      const fulfillType =
        body.fulfillType !== undefined || body.fulfill_type !== undefined
          ? String(body.fulfillType ?? body.fulfill_type).trim()
          : String(existing.fulfill_type || 'express');
      if (!['express', 'verify'].includes(fulfillType)) {
        return reply.code(400).send(fail(40076, '履约方式仅支持 express 或 verify'));
      }
      const status =
        body.status !== undefined ? (Number(body.status) === 0 ? 0 : 1) : Number(existing.status);
      const sortOrder =
        body.sortOrder !== undefined || body.sort_order !== undefined
          ? Number(body.sortOrder ?? body.sort_order) || 0
          : Number(existing.sort_order || 0);
      const coverUrl =
        body.coverUrl !== undefined || body.cover_url !== undefined
          ? String(body.coverUrl ?? body.cover_url ?? '').trim().slice(0, 500)
          : String(existing.cover_url || '');
      const description =
        body.description !== undefined
          ? String(body.description || '').trim().slice(0, 1000)
          : String(existing.description || '');

      db.run(
        `UPDATE points_goods
         SET title = ?, cover_url = ?, description = ?, points_price = ?, market_price_fen = ?,
             stock = ?, limit_per_user = ?, fulfill_type = ?, status = ?, sort_order = ?,
             updated_at = datetime('now')
         WHERE id = ?`,
        [
          title,
          coverUrl,
          description,
          pointsPrice,
          marketPriceFen,
          stock,
          limitPerUser,
          fulfillType,
          status,
          sortOrder,
          id,
        ],
      );
      const updated = db.get<Row>('SELECT * FROM points_goods WHERE id = ?', [id])!;
      return ok(formatPointsGoods(updated));
    },
  );

  // 4. 删除积分商城商品（严格按 captain_id 隔离）
  app.delete<{ Params: { id: string } }>(
    '/api/points-mall/goods/:id',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const id = Number(request.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return reply.code(400).send(fail(40070, '无效的商品 ID'));
      }
      const existing = db.get<Row>('SELECT * FROM points_goods WHERE id = ?', [id]);
      if (!existing) {
        return reply.code(404).send(fail(40471, '积分商品不存在'));
      }
      const uid = request.authUser!.userId;
      const isAdmin = isPlatformOrAdmin(db, request);
      if (!isAdmin && Number(existing.captain_id) !== uid) {
        return reply.code(403).send(fail(40371, '无权删除其他团长的积分商品'));
      }
      const pending = db.get<{ c: number }>(
        "SELECT COUNT(*) AS c FROM points_orders WHERE goods_id = ? AND status = 'pending_ship'",
        [id],
      );
      if (Number(pending?.c ?? 0) > 0) {
        return reply.code(409).send(fail(40971, '存在待发货的兑换订单，请先下架或处理完毕后再删除'));
      }
      db.run('DELETE FROM points_goods WHERE id = ?', [id]);
      return ok({ deleted: true, id });
    },
  );

  // 5. 积分兑换下单（单事务原子扣库存与积分，绝不超兑、绝不扣负）
  app.post<{ Body: Record<string, unknown> }>(
    '/api/points-mall/orders',
    { preHandler: requireAuth },
    async (request, reply) => {
      const body = request.body || {};
      const userId = request.authUser!.userId;
      const goodsId = Number(body.goodsId ?? body.goods_id);
      const quantity = body.quantity === undefined ? 1 : Number(body.quantity);

      if (!Number.isInteger(goodsId) || goodsId <= 0) {
        return reply.code(400).send(fail(40077, '请选择有效的积分商品'));
      }
      if (!Number.isInteger(quantity) || quantity <= 0 || quantity > 999) {
        return reply.code(400).send(fail(40078, '兑换数量须为正整数'));
      }

      const goods = db.get<Row>('SELECT * FROM points_goods WHERE id = ?', [goodsId]);
      if (!goods) {
        return reply.code(404).send(fail(40471, '积分商品不存在'));
      }
      if (Number(goods.status) !== 1) {
        return reply.code(409).send(fail(40972, '该积分商品已下架'));
      }

      const captainId = Number(goods.captain_id);
      const unitPoints = Number(goods.points_price);
      const totalPoints = unitPoints * quantity;
      const fulfillType = String(goods.fulfill_type || 'express');

      let receiverName = String(body.receiverName ?? body.receiver_name ?? '').trim();
      let receiverPhone = String(body.receiverPhone ?? body.receiver_phone ?? '').trim();
      let receiverAddress = String(body.receiverAddress ?? body.receiver_address ?? '').trim();
      if (!receiverName && !receiverAddress) {
        const defAddr = db.get<Row>(
          'SELECT receiver_name, receiver_phone, province, city, district, detail_address FROM user_addresses WHERE user_id = ? ORDER BY is_default DESC, id DESC LIMIT 1',
          [userId],
        );
        if (defAddr) {
          receiverName = String(defAddr.receiver_name || '');
          receiverPhone = receiverPhone || String(defAddr.receiver_phone || '');
          receiverAddress = [defAddr.province, defAddr.city, defAddr.district, defAddr.detail_address]
            .map((v) => String(v || ''))
            .filter(Boolean)
            .join('');
        }
      }
      if (fulfillType === 'express' && (!receiverName || !receiverPhone || !receiverAddress)) {
        return reply.code(400).send(fail(40083, '快递兑换须填写收货人、联系电话和收货地址'));
      }
      const remark = String(body.remark || '').trim().slice(0, 200);

      class MallTxError extends Error {
        constructor(
          public http: number,
          public code: number,
          message: string,
        ) {
          super(message);
        }
      }

      try {
        const out = db.transaction(() => {
          const limitPerUser = Number(goods.limit_per_user || 0);
          if (limitPerUser > 0) {
            const boughtRow = db.get<{ q: number }>(
              `SELECT COALESCE(SUM(quantity), 0) AS q
               FROM points_orders
               WHERE captain_id = ? AND user_id = ? AND goods_id = ? AND status != 'cancelled'`,
              [captainId, userId, goodsId],
            );
            if (Number(boughtRow?.q ?? 0) + quantity > limitPerUser) {
              throw new MallTxError(409, 40924, `超出单人限兑数量（限兑 ${limitPerUser} 件）`);
            }
          }

          // 原子扣减库存
          const stockUpd = db.run(
            `UPDATE points_goods
             SET stock = stock - ?,
                 redeemed_count = redeemed_count + ?,
                 updated_at = datetime('now')
             WHERE id = ? AND status = 1 AND stock >= ?`,
            [quantity, quantity, goodsId, quantity],
          );
          if (stockUpd.changes === 0) {
            throw new MallTxError(409, 40922, '积分商品库存不足');
          }

          // 原子扣减积分（余额不足直接抛错回滚库存）
          ensureMemberAccount(db, captainId, userId);
          const ptsUpd = db.run(
            `UPDATE member_accounts
             SET points_balance = points_balance - ?,
                 total_points_spent = total_points_spent + ?,
                 updated_at = datetime('now')
             WHERE captain_id = ? AND user_id = ? AND points_balance >= ?`,
            [totalPoints, totalPoints, captainId, userId, totalPoints],
          );
          if (ptsUpd.changes === 0) {
            throw new MallTxError(409, 40921, '可用积分不足');
          }

          const orderSn = genPointsOrderSn();
          const verifyCode = fulfillType === 'verify' ? genVerifyCode() : '';
          const ins = db.run(
            `INSERT INTO points_orders
              (order_sn, captain_id, user_id, goods_id, goods_title, goods_cover, quantity, unit_points, total_points,
               fulfill_type, status, receiver_name, receiver_phone, receiver_address, verify_code, remark)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending_ship', ?, ?, ?, ?, ?)`,
            [
              orderSn,
              captainId,
              userId,
              goodsId,
              String(goods.title || ''),
              String(goods.cover_url || ''),
              quantity,
              unitPoints,
              totalPoints,
              fulfillType,
              receiverName,
              receiverPhone,
              receiverAddress,
              verifyCode,
              remark,
            ],
          );
          const orderId = ins.lastInsertRowid;

          const acctAfter = db.get<Row>(
            'SELECT points_balance, growth_value FROM member_accounts WHERE captain_id = ? AND user_id = ?',
            [captainId, userId],
          )!;

          db.run(
            `INSERT INTO member_point_ledgers
              (captain_id, user_id, change_points, balance_after, change_growth, growth_after, biz_type, biz_id, remark, operator_id)
             VALUES (?, ?, ?, ?, 0, ?, 'mall_redeem', ?, ?, ?)`,
            [
              captainId,
              userId,
              -totalPoints,
              Number(acctAfter.points_balance || 0),
              Number(acctAfter.growth_value || 0),
              String(orderId),
              `积分兑换：${String(goods.title || '')} x${quantity}`,
              userId,
            ],
          );

          const createdOrder = db.get<Row>('SELECT * FROM points_orders WHERE id = ?', [orderId])!;
          return {
            order: formatPointsOrder(createdOrder),
            points_balance_after: Number(acctAfter.points_balance || 0),
          };
        });
        return ok(out);
      } catch (err) {
        if (err instanceof MallTxError) {
          return reply.code(err.http).send(fail(err.code, err.message));
        }
        throw err;
      }
    },
  );

  // 6. 查询积分商城订单（严格按角色/归属隔离）
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/points-mall/orders',
    { preHandler: requireAuth },
    async (request) => {
      const { page, pageSize, offset } = parsePageParams(request.query);
      const uid = request.authUser!.userId;
      const role = String(request.authUser!.role || '').toLowerCase();
      const isAdmin = isPlatformOrAdmin(db, request);
      const qCaptain = Number(request.query.captainId ?? request.query.captain_id);

      const where: string[] = [];
      const params: SqlValue[] = [];

      if (isAdmin) {
        if (Number.isInteger(qCaptain) && qCaptain > 0) {
          where.push('o.captain_id = ?');
          params.push(qCaptain);
        }
      } else if (role === 'captain') {
        where.push('o.captain_id = ?');
        params.push(uid);
      } else {
        where.push('o.user_id = ?');
        params.push(uid);
        if (Number.isInteger(qCaptain) && qCaptain > 0) {
          where.push('o.captain_id = ?');
          params.push(qCaptain);
        }
      }

      if (request.query.status) {
        where.push('o.status = ?');
        params.push(String(request.query.status).trim());
      }
      if (request.query.keyword) {
        const kw = `%${String(request.query.keyword).trim()}%`;
        where.push('(o.order_sn LIKE ? OR o.goods_title LIKE ? OR o.receiver_name LIKE ? OR o.receiver_phone LIKE ?)');
        params.push(kw, kw, kw, kw);
      }

      const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
      const total = Number(
        db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM points_orders o ${whereSql}`, params)?.c ?? 0,
      );
      const rows = db.all<Row>(
        `SELECT o.*, u.nickname AS buyer_nickname, u.phone AS buyer_phone
         FROM points_orders o
         LEFT JOIN users u ON u.id = o.user_id
         ${whereSql}
         ORDER BY o.id DESC
         LIMIT ? OFFSET ?`,
        [...params, pageSize, offset],
      );
      return ok({ page, pageSize, total, list: rows.map(formatPointsOrder) });
    },
  );

  // 7. 团长发货积分兑换订单
  app.put<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/points-mall/orders/:id/ship',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const id = Number(request.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return reply.code(400).send(fail(40079, '无效的订单 ID'));
      }
      const order = db.get<Row>('SELECT * FROM points_orders WHERE id = ?', [id]);
      if (!order) {
        return reply.code(404).send(fail(40472, '积分兑换订单不存在'));
      }
      const uid = request.authUser!.userId;
      const isAdmin = isPlatformOrAdmin(db, request);
      if (!isAdmin && Number(order.captain_id) !== uid) {
        return reply.code(403).send(fail(40372, '无权操作其他团长的积分订单'));
      }
      if (String(order.status) !== 'pending_ship') {
        return reply.code(409).send(fail(40973, '仅待发货状态的订单可执行发货'));
      }

      const body = request.body || {};
      const expressCompany = String(body.expressCompany ?? body.express_company ?? '').trim().slice(0, 60);
      const expressNo = String(body.expressNo ?? body.express_no ?? '').trim().slice(0, 80);
      if (!expressCompany || !expressNo) {
        return reply.code(400).send(fail(40082, '发货须填写快递公司和运单号'));
      }

      const upd = db.run(
        `UPDATE points_orders
         SET status = 'shipped',
             express_company = ?,
             express_no = ?,
             shipped_at = datetime('now'),
             updated_at = datetime('now')
         WHERE id = ? AND status = 'pending_ship'`,
        [expressCompany, expressNo, id],
      );
      if (upd.changes === 0) {
        return reply.code(409).send(fail(40973, '订单状态已变更，无法发货'));
      }
      const updated = db.get<Row>('SELECT * FROM points_orders WHERE id = ?', [id])!;
      return ok(formatPointsOrder(updated));
    },
  );

  // 8. 团长核销积分兑换订单
  app.put<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/points-mall/orders/:id/verify',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const id = Number(request.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return reply.code(400).send(fail(40079, '无效的订单 ID'));
      }
      const order = db.get<Row>('SELECT * FROM points_orders WHERE id = ?', [id]);
      if (!order) {
        return reply.code(404).send(fail(40472, '积分兑换订单不存在'));
      }
      const uid = request.authUser!.userId;
      const isAdmin = isPlatformOrAdmin(db, request);
      if (!isAdmin && Number(order.captain_id) !== uid) {
        return reply.code(403).send(fail(40372, '无权核销其他团长的积分订单'));
      }
      if (!['pending_ship', 'shipped'].includes(String(order.status))) {
        return reply.code(409).send(fail(40974, '仅待发货或已发货状态的订单可核销'));
      }

      const body = request.body || {};
      const inputCode = String(body.verifyCode ?? body.verify_code ?? '').trim();
      const expectedCode = String(order.verify_code || '').trim();
      const requiresVerifyCode = String(order.fulfill_type || '') === 'verify' || Boolean(expectedCode);
      if (requiresVerifyCode) {
        if (!inputCode) {
          return reply.code(400).send(fail(40081, '请提供核销码'));
        }
        if (!expectedCode || inputCode !== expectedCode) {
          return reply.code(400).send(fail(40080, '核销码不匹配'));
        }
      }

      const upd = db.run(
        `UPDATE points_orders
         SET status = 'verified',
             verified_at = datetime('now'),
             updated_at = datetime('now')
         WHERE id = ? AND status IN ('pending_ship', 'shipped')`,
        [id],
      );
      if (upd.changes === 0) {
        return reply.code(409).send(fail(40974, '订单状态已变更，无法核销'));
      }
      const updated = db.get<Row>('SELECT * FROM points_orders WHERE id = ?', [id])!;
      return ok(formatPointsOrder(updated));
    },
  );

  // 9. 取消积分兑换订单（单事务原子退还积分与库存，防重复退款）
  app.post<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/points-mall/orders/:id/cancel',
    { preHandler: requireAuth },
    async (request, reply) => {
      const id = Number(request.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return reply.code(400).send(fail(40079, '无效的订单 ID'));
      }
      const order = db.get<Row>('SELECT * FROM points_orders WHERE id = ?', [id]);
      if (!order) {
        return reply.code(404).send(fail(40472, '积分兑换订单不存在'));
      }
      const uid = request.authUser!.userId;
      const isAdmin = isPlatformOrAdmin(db, request);
      const isBuyer = Number(order.user_id) === uid;
      const isOwnerCaptain = Number(order.captain_id) === uid;

      if (!isAdmin && !isBuyer && !isOwnerCaptain) {
        return reply.code(403).send(fail(40372, '无权取消该积分兑换订单'));
      }

      const allowedStatuses = isAdmin || isOwnerCaptain ? ['pending_ship', 'shipped'] : ['pending_ship'];
      if (!allowedStatuses.includes(String(order.status))) {
        return reply.code(409).send(
          fail(
            40975,
            String(order.status) === 'cancelled'
              ? '订单已取消，请勿重复操作'
              : '当前订单状态不可取消',
          ),
        );
      }

      const body = request.body || {};
      const reason = String(body.reason || (isBuyer ? '买家取消兑换' : '团长取消兑换'))
        .trim()
        .slice(0, 200);

      type CancelRes =
        | { ok: true; order: ReturnType<typeof formatPointsOrder>; refunded_points: number; points_balance_after: number }
        | { ok: false; http: number; code: number; msg: string };

      const result = db.transaction<CancelRes>(() => {
        const placeholders = allowedStatuses.map(() => '?').join(', ');
        const upd = db.run(
          `UPDATE points_orders
           SET status = 'cancelled',
               cancelled_at = datetime('now'),
               cancel_reason = ?,
               updated_at = datetime('now')
           WHERE id = ? AND status IN (${placeholders})`,
          [reason, id, ...allowedStatuses],
        );
        if (upd.changes === 0) {
          return { ok: false, http: 409, code: 40975, msg: '订单已取消或状态已变更' };
        }

        const quantity = Number(order.quantity || 0);
        const totalPoints = Number(order.total_points || 0);
        const captainId = Number(order.captain_id);
        const buyerId = Number(order.user_id);

        // 原子退回库存
        db.run(
          `UPDATE points_goods
           SET stock = stock + ?,
               redeemed_count = MAX(0, redeemed_count - ?),
               updated_at = datetime('now')
           WHERE id = ?`,
          [quantity, quantity, Number(order.goods_id)],
        );

        // 原子退回积分
        ensureMemberAccount(db, captainId, buyerId);
        db.run(
          `UPDATE member_accounts
           SET points_balance = points_balance + ?,
               total_points_spent = MAX(0, total_points_spent - ?),
               updated_at = datetime('now')
           WHERE captain_id = ? AND user_id = ?`,
          [totalPoints, totalPoints, captainId, buyerId],
        );

        const acctAfter = db.get<Row>(
          'SELECT points_balance, growth_value FROM member_accounts WHERE captain_id = ? AND user_id = ?',
          [captainId, buyerId],
        )!;

        db.run(
          `INSERT INTO member_point_ledgers
            (captain_id, user_id, change_points, balance_after, change_growth, growth_after, biz_type, biz_id, remark, operator_id)
           VALUES (?, ?, ?, ?, 0, ?, 'mall_cancel_refund', ?, ?, ?)`,
          [
            captainId,
            buyerId,
            totalPoints,
            Number(acctAfter.points_balance || 0),
            Number(acctAfter.growth_value || 0),
            String(id),
            `取消兑换退回积分：${String(order.goods_title || '')}（${reason}）`,
            uid,
          ],
        );

        const updatedOrder = db.get<Row>('SELECT * FROM points_orders WHERE id = ?', [id])!;
        return {
          ok: true,
          order: formatPointsOrder(updatedOrder),
          refunded_points: totalPoints,
          points_balance_after: Number(acctAfter.points_balance || 0),
        };
      });

      if (!result.ok) {
        return reply.code(result.http).send(fail(result.code, result.msg));
      }
      return ok({
        order: result.order,
        refunded_points: result.refunded_points,
        points_balance_after: result.points_balance_after,
      });
    },
  );
}
