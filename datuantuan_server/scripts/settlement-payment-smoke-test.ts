import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildApp } from '../src/app.js';

process.env.ALLOW_DEV_LOGIN = 'true';
process.env.RATE_LIMIT_DISABLED = 'true';

type Json = Record<string, any>;

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-settlement-pay-'));
  const { app, db } = await buildApp({
    dbPath: path.join(tmpDir, 'test.sqlite'),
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
    const r = await call('POST', '/api/auth/dev-login', undefined, { userId });
    assert.equal(r.status, 200, 'dev-login ' + userId);
    return String(r.result.token);
  };

  const wallet = (userId: number) =>
    Number(db.get<{ b: number }>('SELECT COALESCE(SUM(amount_fen), 0) AS b FROM wallet_ledgers WHERE user_id = ?', [userId])?.b ?? 0);

  const setWallet = (userId: number, target: number) => {
    const cur = wallet(userId);
    if (cur === target) return;
    db.run(
      "INSERT INTO wallet_ledgers (user_id, biz_type, biz_id, amount_fen, balance_after_fen, remark) VALUES (?, 'adjust', ?, ?, ?, 'settlement smoke wallet')",
      [userId, 'SMOKE_WALLET_' + userId + '_' + Date.now(), target - cur, target],
    );
  };

  try {
    const supplierA = await login(9401);
    const supplierB = await login(9402);
    const captainA = await login(9101);
    const captainB = await login(9102);
    const admin = await login(9001);
    const member = await login(9304);

    const unauthFunds = await call('GET', '/api/supplier/funds');
    assert.equal(unauthFunds.status, 401);
    for (const token of [captainA, member]) {
      assert.equal((await call('GET', '/api/supplier/settlements', token)).status, 403);
      assert.equal((await call('POST', '/api/supplier/settlements', token, { periodStart: '2028-01-01', periodEnd: '2028-01-31' })).status, 403);
      assert.equal((await call('GET', '/api/supplier/funds', token)).status, 403);
    }

    const allSite = db.get<{ c: number; amt: number }>(
      `SELECT COUNT(*) AS c, COALESCE(SUM(paid_amount_fen - refund_amount_fen), 0) AS amt
       FROM orders WHERE status IN (20, 30, 40)`,
    )!;
    assert.ok(Number(allSite.c) >= 11, '演示库应有全站订单');

    const emptyBill = await call('POST', '/api/supplier/settlements', supplierA, {
      periodStart: '2027-01-01',
      periodEnd: '2027-01-31',
      orderCount: 99,
      amountFen: 1,
    });
    assert.equal(emptyBill.status, 409, JSON.stringify(emptyBill.body));
    assert.equal(
      Number(db.get<{ c: number }>("SELECT COUNT(*) AS c FROM supplier_settlements WHERE supplier_id = 9401 AND period_start = '2027-01-01'")?.c ?? 0),
      0,
    );

    db.run(
      `INSERT INTO goods (id, captain_id, title, price_fen, stock, status, source_type, supplier_id, cost_price_fen)
       VALUES (98201, 9102, '结算冒烟苹果', 1000, 20, 1, 'supplier', 9401, 500)`,
    );
    db.run(
      `INSERT INTO orders (order_sn, captain_id, buyer_id, buyer_nickname, total_amount_fen, paid_amount_fen, refund_amount_fen, status, created_at, paid_at, cost_amount_fen)
       VALUES ('SETPAY-A-1', 9102, 9304, '冒烟买家', 1000, 1000, 0, 40, '2028-01-10 10:00:00', '2028-01-10 10:00:00', 500)`,
    );
    const orderA = db.get<{ id: number }>("SELECT id FROM orders WHERE order_sn = 'SETPAY-A-1'")!;
    db.run(
      'INSERT INTO order_items (order_id, goods_id, goods_title, price_fen, quantity, subtotal_fen) VALUES (?, 98201, ?, 1000, 1, 1000)',
      [orderA.id, '结算冒烟苹果'],
    );

    const forged = await call('POST', '/api/supplier/settlements', supplierA, {
      periodStart: '2028-01-01',
      periodEnd: '2028-01-31',
      orderCount: 99,
      amountFen: 1,
    });
    assert.equal(forged.status, 201, JSON.stringify(forged.body));
    assert.notEqual(Number(forged.result.amount_fen), 1, '不得写入客户端自填 1 分金额');
    assert.notEqual(Number(forged.result.order_count), 99, '不得写入客户端自填笔数');
    assert.notEqual(Number(forged.result.order_count), Number(allSite.c), '不得按全站订单建单');
    assert.equal(Number(forged.result.supplier_id), 9401);

    const ownOrders = db.all<{ id: number; paid_amount_fen: number; refund_amount_fen: number; cost_amount_fen: number }>(
      `SELECT DISTINCT o.id, o.paid_amount_fen, o.refund_amount_fen, o.cost_amount_fen
       FROM orders o
       JOIN order_items oi ON oi.order_id = o.id
       JOIN goods g ON g.id = oi.goods_id
       WHERE g.supplier_id = 9401 AND o.status IN (20, 30, 40)
         AND substr(o.created_at, 1, 10) >= '2028-01-01'
         AND substr(o.created_at, 1, 10) <= '2028-01-31'`,
    );
    assert.equal(Number(forged.result.order_count), ownOrders.length, '结算单笔数只能等于该供应商自己的订单');
    const otherSupplierOrders = db.get<{ c: number }>(
      `SELECT COUNT(DISTINCT o.id) AS c
       FROM orders o
       JOIN order_items oi ON oi.order_id = o.id
       JOIN goods g ON g.id = oi.goods_id
       WHERE g.supplier_id = 9402 AND o.status IN (20, 30, 40)`,
    );
    assert.ok(Number(otherSupplierOrders?.c ?? 0) >= 1, '对照供应商应有自己的订单');
    const expectedAmount = ownOrders.reduce((sum, o) => {
      const paid = Number(o.paid_amount_fen);
      const refund = Number(o.refund_amount_fen);
      const cost = Number(o.cost_amount_fen);
      if (paid <= 0) return sum + Math.max(0, cost - refund);
      return sum + Math.max(0, Math.round((cost * Math.max(0, paid - refund)) / paid));
    }, 0);
    assert.equal(Number(forged.result.amount_fen), expectedAmount, '结算金额须按该供应商真实供货成本并扣退款');
    assert.ok(Number(forged.result.amount_fen) < Number(allSite.amt), '结算单金额不含其他供应商订单');

    db.run(
      `INSERT INTO goods (id, captain_id, title, price_fen, stock, status, source_type, supplier_id, cost_price_fen)
       VALUES (98211, 9101, '结算冒烟粮油', 2000, 10, 1, 'supplier', 9402, 900)`,
    );
    db.run(
      `INSERT INTO orders (order_sn, captain_id, buyer_id, total_amount_fen, paid_amount_fen, status, created_at, paid_at, cost_amount_fen)
       VALUES ('SETPAY-B-1', 9101, 9304, 2000, 2000, 40, '2028-02-10 10:00:00', '2028-02-10 10:00:00', 900)`,
    );
    const orderB = db.get<{ id: number }>("SELECT id FROM orders WHERE order_sn = 'SETPAY-B-1'")!;
    db.run(
      'INSERT INTO order_items (order_id, goods_id, goods_title, price_fen, quantity, subtotal_fen) VALUES (?, 98211, ?, 2000, 1, 2000)',
      [orderB.id, '结算冒烟粮油'],
    );
    const otherCreate = await call('POST', '/api/supplier/settlements', supplierB, {
      periodStart: '2028-02-01',
      periodEnd: '2028-02-28',
    });
    assert.equal(otherCreate.status, 201);
    assert.equal(Number(otherCreate.result.supplier_id), 9402);
    assert.notEqual(Number(otherCreate.result.amount_fen), Number(forged.result.amount_fen));

    const fundsA = await call('GET', '/api/supplier/funds', supplierA);
    assert.equal(fundsA.status, 200, JSON.stringify(fundsA.body));
    assert.equal(Number(fundsA.result.supplierId), 9401);
    const fundsB = await call('GET', '/api/supplier/funds', supplierB);
    assert.equal(Number(fundsB.result.supplierId), 9402);
    const pendingA = db.get<{ s: number }>(
      "SELECT COALESCE(SUM(amount_fen),0) AS s FROM supplier_settlements WHERE supplier_id = 9401 AND (settle_status = 'pending' OR (settle_status = '' AND status = 1))",
    );
    const pendingB = db.get<{ s: number }>(
      "SELECT COALESCE(SUM(amount_fen),0) AS s FROM supplier_settlements WHERE supplier_id = 9402 AND (settle_status = 'pending' OR (settle_status = '' AND status = 1))",
    );
    assert.equal(Number(fundsA.result.pendingAmountFen), Number(pendingA?.s ?? 0));
    assert.equal(Number(fundsB.result.pendingAmountFen), Number(pendingB?.s ?? 0));
    assert.notEqual(Number(fundsA.result.supplierId), Number(fundsB.result.supplierId));

    const pendingForA = db.get<{ id: number; captain_id: number; amount_fen: number; settle_status: string; status: number }>(
      "SELECT id, captain_id, amount_fen, settle_status, status FROM supplier_settlements WHERE supplier_id = 9401 AND captain_id = 9101 AND settle_status = 'pending' ORDER BY id LIMIT 1",
    );
    assert.ok(pendingForA, '需要一张团长 9101 的待支付结算单');

    const cross = await call('POST', `/api/captain/supplier-settlements/${pendingForA!.id}/pay`, captainB, {
      pay_channel: 'balance',
    });
    assert.equal(cross.status, 403, JSON.stringify(cross.body));
    const afterCross = db.get<{ settle_status: string; status: number }>(
      'SELECT settle_status, status FROM supplier_settlements WHERE id = ?',
      [pendingForA!.id],
    )!;
    assert.equal(afterCross.settle_status, 'pending');
    assert.equal(Number(afterCross.status), 1);

    setWallet(9101, 0);
    const beforeInsufficient = db.get<{ settle_status: string; status: number }>(
      'SELECT settle_status, status FROM supplier_settlements WHERE id = ?',
      [pendingForA!.id],
    )!;
    const poor = await call('POST', `/api/captain/supplier-settlements/${pendingForA!.id}/pay`, captainA, {
      pay_channel: 'balance',
    });
    assert.equal(poor.status, 409, JSON.stringify(poor.body));
    const afterPoor = db.get<{ settle_status: string; status: number }>(
      'SELECT settle_status, status FROM supplier_settlements WHERE id = ?',
      [pendingForA!.id],
    )!;
    assert.equal(afterPoor.settle_status, beforeInsufficient.settle_status);
    assert.equal(Number(afterPoor.status), Number(beforeInsufficient.status));
    assert.equal(wallet(9101), 0);
    assert.ok(wallet(9101) >= 0);

    const amount = Number(pendingForA!.amount_fen);
    setWallet(9101, amount + 1234);
    const supplierBefore = wallet(9401);
    const captainBefore = wallet(9101);
    const paid = await call('POST', `/api/captain/supplier-settlements/${pendingForA!.id}/pay`, captainA, {
      pay_channel: 'balance',
    });
    assert.equal(paid.status, 200, JSON.stringify(paid.body));
    assert.equal(paid.result.settle_status, 'settled');
    assert.equal(Number(paid.result.status), 2);
    assert.equal(wallet(9101), captainBefore - amount);
    assert.equal(wallet(9401), supplierBefore + amount);
    assert.ok(wallet(9101) >= 0);
    const repay = await call('POST', `/api/captain/supplier-settlements/${pendingForA!.id}/pay`, captainA, {
      pay_channel: 'balance',
    });
    assert.equal(repay.status, 409, JSON.stringify(repay.body));
    assert.equal(wallet(9101), captainBefore - amount);
    assert.equal(wallet(9401), supplierBefore + amount);

    const overlapAgain = await call('POST', '/api/supplier/settlements', supplierA, {
      periodStart: '2028-01-15',
      periodEnd: '2028-01-31',
    });
    assert.equal(overlapAgain.status, 409, JSON.stringify(overlapAgain.body));
    db.run(
      `INSERT INTO orders (order_sn, captain_id, buyer_id, total_amount_fen, paid_amount_fen, status, created_at, paid_at, cost_amount_fen)
       VALUES ('SETPAY-A-2', 9102, 9304, 1000, 1000, 40, '2028-01-10 18:00:00', '2028-01-10 18:00:00', 500)`,
    );
    const orderA2 = db.get<{ id: number }>("SELECT id FROM orders WHERE order_sn = 'SETPAY-A-2'")!;
    db.run(
      'INSERT INTO order_items (order_id, goods_id, goods_title, price_fen, quantity, subtotal_fen) VALUES (?, 98201, ?, 1000, 1, 1000)',
      [orderA2.id, '结算冒烟苹果'],
    );
    const remainder = await call('POST', '/api/supplier/settlements', supplierA, {
      periodStart: '2028-01-01',
      periodEnd: '2028-01-31',
    });
    assert.equal(remainder.status, 201, JSON.stringify(remainder.body));
    assert.equal(Number(remainder.result.order_count), 1);
    assert.equal(Number(remainder.result.amount_fen), 500);

    db.run(
      `INSERT INTO goods (id, captain_id, title, price_fen, stock, status, source_type, supplier_id, cost_price_fen)
       VALUES (98202, 9101, '跨团长商品甲', 800, 10, 1, 'supplier', 9401, 400),
              (98203, 9102, '跨团长商品乙', 800, 10, 1, 'supplier', 9401, 400)`,
    );
    db.run(
      `INSERT INTO orders (order_sn, captain_id, buyer_id, total_amount_fen, paid_amount_fen, status, created_at, paid_at, cost_amount_fen)
       VALUES ('SETPAY-M-1', 9101, 9304, 800, 800, 40, '2028-03-10 10:00:00', '2028-03-10 10:00:00', 400),
              ('SETPAY-M-2', 9102, 9304, 800, 800, 40, '2028-03-11 10:00:00', '2028-03-11 10:00:00', 400)`,
    );
    const m1 = db.get<{ id: number }>("SELECT id FROM orders WHERE order_sn = 'SETPAY-M-1'")!;
    const m2 = db.get<{ id: number }>("SELECT id FROM orders WHERE order_sn = 'SETPAY-M-2'")!;
    db.run('INSERT INTO order_items (order_id, goods_id, goods_title, price_fen, quantity, subtotal_fen) VALUES (?, 98202, ?, 800, 1, 800)', [m1.id, '跨团长商品甲']);
    db.run('INSERT INTO order_items (order_id, goods_id, goods_title, price_fen, quantity, subtotal_fen) VALUES (?, 98203, ?, 800, 1, 800)', [m2.id, '跨团长商品乙']);
    const multi = await call('POST', '/api/supplier/settlements', supplierA, {
      periodStart: '2028-03-01',
      periodEnd: '2028-03-31',
    });
    assert.equal(multi.status, 201, JSON.stringify(multi.body));
    const multiList = (multi.result.list || []) as Json[];
    assert.equal(multiList.length, 2);
    assert.deepEqual(
      multiList.map((row) => Number(row.captain_id)).sort((a, b) => a - b),
      [9101, 9102],
    );
    const filtered = await call('POST', '/api/supplier/settlements', supplierA, {
      periodStart: '2028-03-01',
      periodEnd: '2028-03-31',
      captainId: 9101,
    });
    assert.equal(filtered.status, 409, JSON.stringify(filtered.body));

    db.run(
      `INSERT INTO goods (id, captain_id, title, price_fen, stock, status, source_type, supplier_id, cost_price_fen)
       VALUES (98204, 9102, '零成本商品', 1000, 10, 1, 'supplier', 9401, 0)`,
    );
    db.run(
      `INSERT INTO supplier_goods (id, supplier_id, title, supply_price_fen, retail_price_fen, stock, audit_status)
       VALUES (98204, 9402, '其他供应商同号商品', 88800, 88800, 10, 2)`,
    );
    db.run(
      `INSERT INTO orders (order_sn, captain_id, buyer_id, total_amount_fen, paid_amount_fen, status, created_at, paid_at, cost_amount_fen)
       VALUES ('SETPAY-C-1', 9102, 9304, 1000, 1000, 40, '2028-04-10 10:00:00', '2028-04-10 10:00:00', 0)`,
    );
    const c1 = db.get<{ id: number }>("SELECT id FROM orders WHERE order_sn = 'SETPAY-C-1'")!;
    db.run('INSERT INTO order_items (order_id, goods_id, goods_title, price_fen, quantity, subtotal_fen) VALUES (?, 98204, ?, 1000, 1, 1000)', [c1.id, '零成本商品']);
    const missingCost = await call('POST', '/api/supplier/settlements', supplierA, {
      periodStart: '2028-04-01',
      periodEnd: '2028-04-30',
    });
    assert.equal(missingCost.status, 409, JSON.stringify(missingCost.body));
    assert.equal(
      Number(db.get<{ c: number }>("SELECT COUNT(*) AS c FROM supplier_settlements WHERE supplier_id = 9401 AND period_start = '2028-04-01'")?.c ?? 0),
      0,
    );

    const frozen = db.get<{ id: number; status: number; settle_status: string }>(
      "SELECT id, status, settle_status FROM supplier_settlements WHERE settle_status = 'frozen' LIMIT 1",
    );
    assert.ok(frozen, '需要一张冻结结算单');
    const frozenSettle = await call('PUT', `/api/supplier/settlements/${frozen!.id}/settle`, admin, {});
    assert.equal(frozenSettle.status, 409, JSON.stringify(frozenSettle.body));
    const frozenAfter = db.get<{ status: number; settle_status: string }>(
      'SELECT status, settle_status FROM supplier_settlements WHERE id = ?',
      [frozen!.id],
    )!;
    assert.equal(frozenAfter.settle_status, 'frozen');
    assert.notEqual(Number(frozenAfter.status), 2);

    db.run(
      `INSERT INTO supplier_settlements (settlement_sn, supplier_id, captain_id, period_start, period_end, order_count, amount_fen, status, settle_status)
       VALUES ('DUP-PAY-1', 9401, 9102, '2028-01-01', '2028-01-31', 1, 500, 1, 'pending'),
              ('DUP-PAY-2', 9401, 9102, '2028-01-01', '2028-01-31', 1, 500, 1, 'pending')`,
    );
    const dup1 = db.get<{ id: number }>("SELECT id FROM supplier_settlements WHERE settlement_sn = 'DUP-PAY-1'")!;
    const dup2 = db.get<{ id: number }>("SELECT id FROM supplier_settlements WHERE settlement_sn = 'DUP-PAY-2'")!;
    db.run(
      'INSERT INTO supplier_settlement_orders (settlement_id, order_id, supplier_id, captain_id, amount_fen) VALUES (?, ?, 9401, 9102, 500), (?, ?, 9401, 9102, 500)',
      [dup1.id, orderA.id, dup2.id, orderA.id],
    );
    setWallet(9102, 5000);
    const firstDup = await call('PUT', `/api/supplier/settlements/${dup1.id}/settle`, admin, {});
    assert.equal(firstDup.status, 200, JSON.stringify(firstDup.body));
    const captainAfterDup = wallet(9102);
    const supplierAfterDup = wallet(9401);
    const secondDup = await call('PUT', `/api/supplier/settlements/${dup2.id}/settle`, admin, {});
    assert.equal(secondDup.status, 409, JSON.stringify(secondDup.body));
    assert.equal(wallet(9102), captainAfterDup);
    assert.equal(wallet(9401), supplierAfterDup);

    const pendingAdmin = {
      id: Number(remainder.result.id),
      captain_id: Number(remainder.result.captain_id),
      supplier_id: Number(remainder.result.supplier_id),
      amount_fen: Number(remainder.result.amount_fen),
    };
    assert.ok(pendingAdmin.id, '需要一张可供管理员结清的待支付结算单');
    setWallet(Number(pendingAdmin!.captain_id), Number(pendingAdmin!.amount_fen) + 50);
    const adminCaptainBefore = wallet(Number(pendingAdmin!.captain_id));
    const adminSupplierBefore = wallet(Number(pendingAdmin!.supplier_id));
    const adminSettle = await call('PUT', `/api/supplier/settlements/${pendingAdmin!.id}/settle`, admin, {});
    assert.equal(adminSettle.status, 200, JSON.stringify(adminSettle.body));
    assert.equal(Number(adminSettle.result.status), 2);
    assert.equal(adminSettle.result.settle_status, 'settled');
    assert.equal(wallet(Number(pendingAdmin!.captain_id)), adminCaptainBefore - Number(pendingAdmin!.amount_fen));
    assert.equal(wallet(Number(pendingAdmin!.supplier_id)), adminSupplierBefore + Number(pendingAdmin!.amount_fen));

    console.log('SETTLEMENT PAYMENT SMOKE PASSED');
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
