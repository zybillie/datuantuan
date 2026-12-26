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
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-supplier-settlement-role-'));
  const dbPath = path.join(tmpDir, 'test.sqlite');
  const { app, db } = await buildApp({ dbPath, uploadsDir: path.join(tmpDir, 'uploads'), logger: false });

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
    assert.equal(r.status, 200, 'dev-login ' + userId + ' ' + JSON.stringify(r.body));
    return String(r.result.token);
  };

  try {
    db.run(`INSERT OR IGNORE INTO users (id, openid, role, nickname, phone) VALUES
      (501, 'cap_settle_role_openid', 'captain', '团长角色', '13800000501'),
      (601, 'member_settle_role_openid', 'member', '团员角色', '13800000601'),
      (9401, 'sup_settle_role_a', 'supplier', '供货商A', '13700009401'),
      (9402, 'sup_settle_role_b', 'supplier', '供货商B', '13700009402'),
      (9001, 'admin_settle_role_openid', 'admin', '平台超管', '13800009001')`);

    const captain = await login(501);
    const member = await login(601);
    const supplierA = await login(9401);
    const supplierB = await login(9402);
    const admin = await login(9001);

    const unauth = await call('GET', '/api/supplier/settlements');
    assert.equal(unauth.status, 401);

    db.run(
      "INSERT INTO supplier_settlements (settlement_sn, supplier_id, period_start, period_end, order_count, amount_fen, status) VALUES ('SET-ROLE-A', 9401, '2026-01-01', '2026-01-31', 2, 8800, 1)",
    );
    db.run(
      "INSERT INTO supplier_settlements (settlement_sn, supplier_id, period_start, period_end, order_count, amount_fen, status) VALUES ('SET-ROLE-B', 9402, '2026-02-01', '2026-02-28', 3, 9900, 1)",
    );
    db.run(
      "INSERT INTO supplier_settlements (settlement_sn, supplier_id, period_start, period_end, order_count, amount_fen, status) VALUES ('SET-ROLE-CAP', 501, '2026-03-01', '2026-03-31', 1, 1100, 1)",
    );

    for (const token of [captain, member]) {
      const list = await call('GET', '/api/supplier/settlements', token);
      assert.equal(list.status, 403, 'non-supplier settlement list must be 403');
      assert.equal(list.body.error_code, 40302);

      const create = await call('POST', '/api/supplier/settlements', token, {
        periodStart: '2026-04-01',
        periodEnd: '2026-04-30',
        orderCount: 1,
        amountFen: 100,
      });
      assert.equal(create.status, 403, 'non-supplier settlement create must be 403');
      assert.equal(create.body.error_code, 40302);

      const funds = await call('GET', '/api/supplier/funds', token);
      assert.equal(funds.status, 403, 'non-supplier settlement funds must be 403');
      assert.equal(funds.body.error_code, 40302);
    }
    const unauthFunds = await call('GET', '/api/supplier/funds');
    assert.equal(unauthFunds.status, 401);

    const listA = await call('GET', '/api/supplier/settlements', supplierA);
    assert.equal(listA.status, 200, JSON.stringify(listA.body));
    const listARows = (listA.result.list || []) as Json[];
    assert.equal(
      listARows.every((row) => Number(row.supplier_id) === 9401),
      true,
      '供货商A只能看到自己的结算单',
    );
    assert.equal(
      listARows.some((row) => String(row.settlement_sn) === 'SET-ROLE-A'),
      true,
      '供货商A应看到自己的结算单',
    );
    assert.equal(
      listARows.some((row) => String(row.settlement_sn) === 'SET-ROLE-B' || String(row.settlement_sn) === 'SET-ROLE-CAP'),
      false,
      '供货商A不得看到其他主体的结算单',
    );

    const listB = await call('GET', '/api/supplier/settlements', supplierB);
    assert.equal(listB.status, 200, JSON.stringify(listB.body));
    const listBRows = (listB.result.list || []) as Json[];
    assert.equal(
      listBRows.every((row) => Number(row.supplier_id) === 9402),
      true,
      '供货商B只能看到自己的结算单',
    );
    assert.equal(
      listBRows.some((row) => String(row.settlement_sn) === 'SET-ROLE-B'),
      true,
      '供货商B应看到自己的结算单',
    );
    assert.equal(
      listBRows.some((row) => String(row.settlement_sn) === 'SET-ROLE-A'),
      false,
      '供货商B不得看到供货商A的结算单',
    );

    const emptyA = await call('POST', '/api/supplier/settlements', supplierA, {
      periodStart: '2026-05-01',
      periodEnd: '2026-05-31',
      orderCount: 4,
      amountFen: 4400,
    });
    assert.equal(emptyA.status, 409, JSON.stringify(emptyA.body));
    db.run(
      `INSERT INTO goods (id, captain_id, title, price_fen, stock, status, source_type, supplier_id, cost_price_fen)
       VALUES (97001, 501, '角色冒烟供货商品', 900, 10, 1, 'supplier', 9401, 450)`,
    );
    db.run(
      `INSERT INTO orders (order_sn, captain_id, buyer_id, total_amount_fen, paid_amount_fen, status, created_at, paid_at, cost_amount_fen)
       VALUES ('ROLE-SUP-1', 501, 601, 900, 900, 40, '2026-05-10 10:00:00', '2026-05-10 10:00:00', 450)`,
    );
    const roleOrder = db.get<{ id: number }>("SELECT id FROM orders WHERE order_sn = 'ROLE-SUP-1'")!;
    db.run(
      'INSERT INTO order_items (order_id, goods_id, goods_title, price_fen, quantity, subtotal_fen) VALUES (?, 97001, ?, 900, 1, 900)',
      [roleOrder.id, '角色冒烟供货商品'],
    );
    const createdA = await call('POST', '/api/supplier/settlements', supplierA, {
      periodStart: '2026-05-01',
      periodEnd: '2026-05-31',
      orderCount: 4,
      amountFen: 4400,
    });
    assert.equal(createdA.status, 201, JSON.stringify(createdA.body));
    assert.equal(Number(createdA.result.supplier_id), 9401);
    assert.equal(Number(createdA.result.amount_fen), 450);
    assert.equal(Number(createdA.result.order_count), 1);
    const overlapA = await call('POST', '/api/supplier/settlements', supplierA, {
      periodStart: '2026-05-15',
      periodEnd: '2026-06-15',
      amountFen: 1,
    });
    assert.equal(overlapA.status, 409, JSON.stringify(overlapA.body));

    const settleId = Number(createdA.result.id);
    const captainSettle = await call('PUT', '/api/supplier/settlements/' + settleId + '/settle', captain, {});
    assert.equal(captainSettle.status, 403);
    const supplierSettle = await call('PUT', '/api/supplier/settlements/' + settleId + '/settle', supplierA, {});
    assert.equal(supplierSettle.status, 403);
    db.run(
      "INSERT INTO wallet_ledgers (user_id, biz_type, biz_id, amount_fen, balance_after_fen, remark) VALUES (501, 'adjust', 'ROLE_SETTLE', 450, 450, '角色冒烟结算余额')",
    );
    const adminSettle = await call('PUT', '/api/supplier/settlements/' + settleId + '/settle', admin, {});
    assert.equal(adminSettle.status, 200, JSON.stringify(adminSettle.body));
    assert.equal(Number(adminSettle.result.status), 2);

    const adminList = await call('GET', '/api/supplier/settlements', admin);
    assert.equal(adminList.status, 200, JSON.stringify(adminList.body));
    const adminSns = ((adminList.result.list || []) as Json[]).map((row) => String(row.settlement_sn));
    assert.ok(adminSns.includes('SET-ROLE-A') && adminSns.includes('SET-ROLE-B'));

    console.log('supplier-settlement-role smoke tests passed');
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
