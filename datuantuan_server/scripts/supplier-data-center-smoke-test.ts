import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildApp } from '../src/app.js';

process.env.ALLOW_DEV_LOGIN = 'true';
process.env.RATE_LIMIT_DISABLED = 'true';
process.env.PLATFORM_DEMO_SEED = 'false';

type Json = Record<string, any>;

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-supplier-dc-'));
  const dbPath = path.join(tmpDir, 'test.sqlite');
  const { app, db } = await buildApp({
    dbPath,
    uploadsDir: path.join(tmpDir, 'uploads'),
    logger: false,
  });

  const call = async (method: string, url: string, token?: string, payload?: unknown) => {
    const res = await app.inject({
      method: method as never,
      url,
      headers: token ? { authorization: 'Bearer ' + token } : {},
      payload: payload as never,
    });
    let body: Json = {};
    try {
      body = res.json();
    } catch {
      body = {};
    }
    return { status: res.statusCode, body, result: body.result as Json };
  };

  const login = async (userId: number) => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/auth/dev-login',
      payload: { userId },
    });
    assert.equal(res.statusCode, 200, 'dev-login ' + userId);
    return String(res.json().result.token);
  };

  try {
    db.run(
      `INSERT INTO users (id, openid, role, nickname, phone, shop_name)
       VALUES (9401, 'supplier_dc_9401', 'supplier', '供应商甲', '13700009401', '甲供货')`,
    );
    db.run(
      `INSERT INTO users (id, openid, role, nickname, phone, shop_name)
       VALUES (9402, 'supplier_dc_9402', 'supplier', '供应商乙', '13700009402', '乙供货')`,
    );
    db.run(
      `INSERT INTO users (id, openid, role, nickname, phone, shop_name)
       VALUES (9403, 'supplier_dc_9403', 'supplier', '空供应商', '13700009403', '空供货')`,
    );

    const emptyToken = await login(9403);
    const emptyPaths = [
      '/api/supplier/stats',
      '/api/supplier/data-center',
      '/api/supplier/data-center/sales',
      '/api/supplier/data-center/goods',
      '/api/supplier/data-center/unpaid',
      '/api/supplier/data-center/aftersales',
    ];
    for (const url of emptyPaths) {
      const unauth = await call('GET', url);
      assert.equal(unauth.status, 401, url + ' unauth');
    }

    const emptyStats = await call('GET', '/api/supplier/stats', emptyToken);
    assert.equal(emptyStats.status, 200);
    assert.equal(emptyStats.result.salesCount, 0);
    assert.equal(emptyStats.result.salesAmountFen, 0);
    assert.equal(emptyStats.result.refundAmountFen, 0);
    assert.equal(emptyStats.result.unpaidCount, 0);
    assert.equal(emptyStats.result.unpaidAmountFen, 0);
    assert.equal(emptyStats.result.aftersaleCount, 0);
    assert.equal(emptyStats.result.totalRefundAmountFen, 0);

    const emptyCenter = await call('GET', '/api/supplier/data-center', emptyToken);
    assert.equal(emptyCenter.status, 200);
    assert.deepEqual(emptyCenter.result.sales.list, []);
    assert.deepEqual(emptyCenter.result.goods.list, []);
    assert.deepEqual(emptyCenter.result.unpaid.list, []);
    assert.deepEqual(emptyCenter.result.aftersales.list, []);
    assert.equal(emptyCenter.result.sales.total, 0);
    assert.equal(emptyCenter.result.aftersales.totalRefundAmountFen, 0);

    const captainToken = await login(1);
    const memberToken = await login(2);
    db.run("INSERT OR IGNORE INTO users (id, openid, role, nickname) VALUES (9001, 'admin_dc', 'admin', '平台管理员')");
    const adminToken = await login(9001);
    for (const token of [captainToken, memberToken, adminToken]) {
      for (const url of emptyPaths) {
        const denied = await call('GET', url, token);
        assert.equal(denied.status, 403, url + ' should deny non-supplier');
        assert.equal(denied.body.error_code, 40302);
      }
    }

    db.run(
      `INSERT INTO goods (id, captain_id, title, price_fen, stock, status, source_type, supplier_id, cost_price_fen)
       VALUES (8121, 1, '甲苹果', 4590, 100, 1, 'supplier', 9401, 2800)`,
    );
    db.run(
      `INSERT INTO goods (id, captain_id, title, price_fen, stock, status, source_type, supplier_id, cost_price_fen)
       VALUES (8122, 1, '乙花生油', 12900, 50, 1, 'supplier', 9402, 0)`,
    );
    db.run(
      `INSERT INTO activities (id, captain_id, title, status) VALUES (8206, 1, '苹果团', 1)`,
    );
    db.run(
      `INSERT INTO orders (id, order_sn, activity_id, captain_id, buyer_id, buyer_nickname, total_amount_fen, paid_amount_fen, refund_amount_fen, status, paid_at, shipped_at, created_at)
       VALUES (7001, 'DCORDER7001', 8206, 1, 2, '林小满', 9180, 9180, 1000, 40, '2026-12-20 10:00:00', '2026-12-20 12:00:00', '2026-12-20 09:00:00')`,
    );
    db.run(
      `INSERT INTO order_items (order_id, goods_id, goods_title, price_fen, quantity, subtotal_fen)
       VALUES (7001, 8121, '甲苹果', 4590, 2, 9180)`,
    );
    db.run(
      `INSERT INTO after_sales (after_sale_sn, order_id, buyer_id, type, reason, amount_fen, status, created_at, updated_at)
       VALUES ('AS7001', 7001, 2, 1, '破损', 1000, 4, '2026-12-21 09:00:00', '2026-12-21 10:00:00')`,
    );
    db.run(
      `INSERT INTO supplier_settlements (settlement_sn, supplier_id, captain_id, period_start, period_end, order_count, amount_fen, status, settle_status)
       VALUES ('SET9401A', 9401, 1, '2026-12-01', '2026-12-31', 1, 8180, 2, 'settled')`,
    );

    db.run(
      `INSERT INTO orders (id, order_sn, activity_id, captain_id, buyer_id, buyer_nickname, total_amount_fen, paid_amount_fen, refund_amount_fen, status, created_at)
       VALUES (7002, 'DCORDER7002', 8206, 1, 2, '林小满', 4590, 0, 0, 10, '2026-12-22 09:00:00')`,
    );
    db.run(
      `INSERT INTO order_items (order_id, goods_id, goods_title, price_fen, quantity, subtotal_fen)
       VALUES (7002, 8121, '甲苹果', 4590, 1, 4590)`,
    );
    db.run(
      `INSERT INTO orders (id, order_sn, activity_id, captain_id, buyer_id, buyer_nickname, total_amount_fen, paid_amount_fen, refund_amount_fen, status, shipped_at, express_no, created_at)
       VALUES (7003, 'DCORDER7003', 8206, 1, 3, '周远航', 4590, 0, 0, 10, '2026-12-22 15:00:00', 'SF7003', '2026-12-22 11:00:00')`,
    );
    db.run(
      `INSERT INTO order_items (order_id, goods_id, goods_title, price_fen, quantity, subtotal_fen)
       VALUES (7003, 8121, '甲苹果', 4590, 1, 4590)`,
    );

    db.run(
      `INSERT INTO orders (id, order_sn, activity_id, captain_id, buyer_id, buyer_nickname, total_amount_fen, paid_amount_fen, refund_amount_fen, status, paid_at, created_at)
       VALUES (7004, 'DCORDER7004', 8206, 1, 2, '林小满', 12900, 12900, 0, 20, '2026-12-22 10:00:00', '2026-12-22 09:30:00')`,
    );
    db.run(
      `INSERT INTO order_items (order_id, goods_id, goods_title, price_fen, quantity, subtotal_fen)
       VALUES (7004, 8122, '乙花生油', 12900, 1, 12900)`,
    );
    db.run(
      `INSERT INTO orders (id, order_sn, activity_id, captain_id, buyer_id, buyer_nickname, total_amount_fen, paid_amount_fen, refund_amount_fen, status, created_at)
       VALUES (7005, 'DCORDER7005', 8206, 1, 3, '周远航', 12900, 0, 0, 10, '2026-12-22 16:00:00')`,
    );
    db.run(
      `INSERT INTO order_items (order_id, goods_id, goods_title, price_fen, quantity, subtotal_fen)
       VALUES (7005, 8122, '乙花生油', 12900, 1, 12900)`,
    );

    const tokenA = await login(9401);
    const tokenB = await login(9402);

    const salesA = await call('GET', '/api/supplier/data-center/sales?groupBy=leader', tokenA);
    assert.equal(salesA.status, 200);
    assert.equal(salesA.result.total, 1);
    assert.equal(salesA.result.list[0].leader.includes('大团团') || salesA.result.list[0].captainId === 1, true);
    assert.equal(salesA.result.list[0].salesCount, 2);
    assert.equal(salesA.result.list[0].salesAmountFen, 9180);
    assert.equal(salesA.result.list[0].refundAmountFen, 1000);
    assert.equal(salesA.result.summary.salesAmountFen, 9180);
    assert.equal(salesA.result.summary.refundAmountFen, 1000);

    const salesByGoods = await call('GET', '/api/supplier/data-center?tab=sales&groupBy=goods', tokenA);
    assert.equal(salesByGoods.status, 200);
    assert.equal(salesByGoods.result.tab, 'sales');
    assert.equal(salesByGoods.result.list[0].goodsId, 8121);
    assert.equal(salesByGoods.result.list[0].salesCount, 2);

    const salesByActivity = await call('GET', '/api/supplier/data-center/sales?groupBy=activity', tokenA);
    assert.equal(salesByActivity.result.list[0].activityId, 8206);
    const salesByTime = await call('GET', '/api/supplier/data-center/sales?groupBy=time', tokenA);
    assert.equal(salesByTime.result.list[0].date, '2026-12-20');

    const goodsA = await call('GET', '/api/supplier/data-center/goods', tokenA);
    assert.equal(goodsA.status, 200);
    assert.equal(goodsA.result.total, 1);
    assert.equal(goodsA.result.list[0].goodsName, '甲苹果');
    assert.equal(goodsA.result.list[0].salesCount, 2);
    assert.equal(goodsA.result.list[0].salesAmountFen, 9180);
    assert.equal(goodsA.result.list[0].refundAmountFen, 1000);

    const unpaidA = await call('GET', '/api/supplier/data-center/unpaid', tokenA);
    assert.equal(unpaidA.status, 200);
    assert.equal(unpaidA.result.total, 1);
    assert.equal(unpaidA.result.list[0].unpaidCount, 2);
    assert.equal(unpaidA.result.list[0].unpaidAmountFen, 9180);
    assert.equal(unpaidA.result.list[0].unpaidShippedCount, 1);
    assert.equal(unpaidA.result.list[0].unpaidShippedAmountFen, 4590);
    assert.equal(unpaidA.result.list[0].unpricedCount, 0);

    const afterA = await call('GET', '/api/supplier/data-center/aftersales', tokenA);
    assert.equal(afterA.status, 200);
    assert.equal(afterA.result.total, 1);
    assert.equal(afterA.result.list[0].orderSn, 'DCORDER7001');
    assert.equal(afterA.result.list[0].refundAmountFen, 1000);
    assert.equal(afterA.result.list[0].settleSn, 'SET9401A');
    assert.ok(afterA.result.list[0].refundTime);
    assert.ok(afterA.result.list[0].leader);
    assert.equal(afterA.result.totalRefundAmountFen, 1000);

    const statsA = await call('GET', '/api/supplier/stats', tokenA);
    assert.equal(statsA.result.salesCount, 2);
    assert.equal(statsA.result.salesAmountFen, 9180);
    assert.equal(statsA.result.refundAmountFen, 1000);
    assert.equal(statsA.result.unpaidCount, 2);
    assert.equal(statsA.result.unpaidShippedCount, 1);
    assert.equal(statsA.result.totalRefundAmountFen, 1000);

    const salesB = await call('GET', '/api/supplier/data-center/sales', tokenB);
    assert.equal(salesB.result.total, 1);
    assert.equal(salesB.result.list[0].salesAmountFen, 12900);
    assert.equal(salesB.result.list.some((row: Json) => Number(row.salesAmountFen) === 9180), false);

    const goodsB = await call('GET', '/api/supplier/data-center/goods', tokenB);
    assert.equal(goodsB.result.list[0].goodsName, '乙花生油');
    assert.equal(goodsB.result.list.some((row: Json) => row.goodsName === '甲苹果'), false);

    const unpaidB = await call('GET', '/api/supplier/data-center/unpaid', tokenB);
    assert.equal(unpaidB.result.list[0].unpaidCount, 1);
    assert.equal(unpaidB.result.list[0].unpricedCount, 1);

    const afterB = await call('GET', '/api/supplier/data-center/aftersales', tokenB);
    assert.equal(afterB.result.total, 0);
    assert.deepEqual(afterB.result.list, []);
    assert.equal(afterB.result.totalRefundAmountFen, 0);

    const leak = await call('GET', '/api/supplier/data-center/goods?goodsId=8121', tokenB);
    assert.equal(leak.result.total, 0);
    assert.deepEqual(leak.result.list, []);

    const unpaidBeforeShip = await call('GET', '/api/supplier/stats', tokenA);
    const salesBeforeShip = Number(unpaidBeforeShip.result.salesAmountFen);
    const unpaidAmountBeforeShip = Number(unpaidBeforeShip.result.unpaidAmountFen);
    const unpaidCountBeforeShip = Number(unpaidBeforeShip.result.unpaidCount);
    assert.ok(unpaidAmountBeforeShip > 0, 'precondition: unpaid amount must be > 0');

    db.run(
      `INSERT INTO orders (id, order_sn, activity_id, captain_id, buyer_id, buyer_nickname, total_amount_fen, paid_amount_fen, refund_amount_fen, status, paid_at, created_at)
       VALUES (7006, 'DCORDER7006', 8206, 1, 2, '林小满', 4590, 0, 0, 10, '', '2026-12-23 09:00:00')`,
    );
    db.run(
      `INSERT INTO order_items (order_id, goods_id, goods_title, price_fen, quantity, subtotal_fen)
       VALUES (7006, 8121, '甲苹果', 4590, 1, 4590)`,
    );

    const unpaidAfterCreate = await call('GET', '/api/supplier/stats', tokenA);
    assert.equal(unpaidAfterCreate.result.unpaidCount, unpaidCountBeforeShip + 1);
    assert.equal(unpaidAfterCreate.result.unpaidAmountFen, unpaidAmountBeforeShip + 4590);
    assert.equal(unpaidAfterCreate.result.salesAmountFen, salesBeforeShip);

    const shipUnpaid = await call('PUT', '/api/orders/7006/status', captainToken, {
      status: 30,
      expressCompany: 'SF',
      expressNo: 'SF7006',
    });
    assert.equal(shipUnpaid.status, 200, JSON.stringify(shipUnpaid.body));
    const shippedRow = db.get<{ status: number; paid_amount_fen: number; paid_at: string }>(
      'SELECT status, paid_amount_fen, paid_at FROM orders WHERE id = 7006',
    );
    assert.equal(Number(shippedRow?.status), 30);
    assert.equal(Number(shippedRow?.paid_amount_fen), 0);
    assert.equal(String(shippedRow?.paid_at || ''), '');

    const unpaidAfterShip = await call('GET', '/api/supplier/stats', tokenA);
    assert.equal(unpaidAfterShip.result.unpaidCount, unpaidCountBeforeShip + 1);
    assert.equal(unpaidAfterShip.result.unpaidAmountFen, unpaidAmountBeforeShip + 4590);
    assert.notEqual(unpaidAfterShip.result.unpaidAmountFen, 0);
    assert.equal(unpaidAfterShip.result.salesAmountFen, salesBeforeShip);
    assert.equal(unpaidAfterShip.result.unpaidShippedCount, Number(unpaidBeforeShip.result.unpaidShippedCount) + 1);

    const unpaidListAfterShip = await call('GET', '/api/supplier/data-center/unpaid', tokenA);
    assert.equal(unpaidListAfterShip.result.list[0].unpaidCount, unpaidCountBeforeShip + 1);
    assert.equal(unpaidListAfterShip.result.list[0].unpaidAmountFen, unpaidAmountBeforeShip + 4590);
    assert.ok(Number(unpaidListAfterShip.result.list[0].unpaidShippedCount) >= 2);

    const salesAfterShip = await call('GET', '/api/supplier/data-center/sales', tokenA);
    assert.equal(salesAfterShip.result.summary.salesAmountFen, salesBeforeShip);

    console.log('SUPPLIER DATA CENTER SMOKE PASSED');
  } finally {
    await app.close();
    db.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
