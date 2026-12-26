import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildApp } from '../src/app.js';

process.env.ALLOW_DEV_LOGIN = 'true';
process.env.PLATFORM_DEMO_SEED = 'false';
process.env.RATE_LIMIT_DISABLED = 'true';

async function main() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-data-center-'));
  const dbPath = path.join(tmpDir, 'test.sqlite');
  const uploadsDir = path.join(tmpDir, 'uploads');
  const { app, db } = await buildApp({ dbPath, uploadsDir, logger: false });

  try {
    db.run(`INSERT OR IGNORE INTO users (id, openid, role, nickname, phone) VALUES
      (501, 'cap_a_openid', 'captain', '团长A', '13800000501'),
      (502, 'cap_b_openid', 'captain', '团长B', '13800000502'),
      (601, 'buyer_a_openid', 'member', '买家A', '13800000601'),
      (602, 'buyer_b_openid', 'member', '买家B', '13800000602')`);

    db.run(`INSERT INTO activities (id, captain_id, title, status) VALUES
      (801, 501, '团长A团购', 1),
      (802, 502, '团长B团购', 1)`);

    db.run(`INSERT INTO orders
      (order_sn, activity_id, captain_id, buyer_id, buyer_nickname, paid_amount_fen, total_amount_fen, refund_amount_fen, status, created_at, paid_at)
      VALUES
      ('DCA001', 801, 501, 601, '买家A', 2000, 2000, 0, 20, '2026-12-20 10:00:00', '2026-12-20 10:00:00'),
      ('DCB001', 802, 502, 602, '买家B', 9900, 9900, 0, 40, '2026-12-20 11:00:00', '2026-12-20 11:00:00')`);
    const orderA = db.get<{ id: number }>("SELECT id FROM orders WHERE order_sn = 'DCA001'");
    db.run(`INSERT INTO order_items (order_id, goods_id, goods_title, price_fen, quantity, subtotal_fen)
      VALUES (?, 1, '团长A商品', 2000, 1, 2000)`, [orderA!.id]);
    db.run(`INSERT INTO after_sales (after_sale_sn, order_id, buyer_id, type, reason, amount_fen, status, created_at)
      VALUES ('AS-DCA-1', ?, 601, 1, '质量问题', 500, 4, '2026-12-20 12:00:00')`, [orderA!.id]);
    db.run(`INSERT INTO traffic_events (captain_id, activity_id, visitor_id, event_type, created_at)
      VALUES (501, 801, 601, 'view', '2026-12-20 09:00:00'),
             (501, 801, 601, 'view', '2026-12-20 09:10:00'),
             (502, 802, 602, 'view', '2026-12-20 09:00:00')`);

    const login = async (userId: number) => {
      const r = await app.inject({ method: 'POST', url: '/api/auth/dev-login', payload: { userId } });
      assert.equal(r.statusCode, 200);
      return { authorization: `Bearer ${r.json().result.token}` };
    };
    const hCapA = await login(501);
    const hCapB = await login(502);
    const hBuyer = await login(601);

    assert.equal((await app.inject({ method: 'GET', url: '/api/stats/data-center' })).statusCode, 401);
    assert.equal((await app.inject({ method: 'GET', url: '/api/stats/data-center', headers: hBuyer })).statusCode, 403);
    assert.equal((await app.inject({ method: 'GET', url: '/api/stats/group-report', headers: hBuyer })).statusCode, 403);

    const aRes = await app.inject({
      method: 'GET',
      url: '/api/stats/data-center?startDate=2026-12-20&endDate=2026-12-20',
      headers: hCapA,
    });
    assert.equal(aRes.statusCode, 200);
    const a = aRes.json().result;
    assert.equal(a.captainId, 501);
    assert.equal(a.overview.orderCount, 1);
    assert.equal(a.overview.orderAmountFen, 2000);
    assert.equal(a.overview.uv, 1);
    assert.equal(a.overview.pv, 2);
    assert.equal(a.goods.groups.length, 1);
    assert.equal(a.goods.groups[0].name, '团长A团购');
    assert.equal(a.goods.products[0].name, '团长A商品');
    assert.equal(a.customer.genderPortrait.available, false);
    assert.deepEqual(a.customer.genderPortrait.rows, []);
    assert.ok(a.unavailableMetrics.includes('agePortrait'));
    assert.equal(a.business.refundReasons[0].reason, '质量问题');

    const bRes = await app.inject({
      method: 'GET',
      url: '/api/stats/data-center?startDate=2026-12-20&endDate=2026-12-20',
      headers: hCapB,
    });
    assert.equal(bRes.statusCode, 200);
    const b = bRes.json().result;
    assert.equal(b.captainId, 502);
    assert.equal(b.overview.orderCount, 1);
    assert.equal(b.overview.orderAmountFen, 9900);
    assert.equal(b.goods.groups[0].name, '团长B团购');
    assert.equal(b.goods.products.length, 0);

    const reportA = await app.inject({
      method: 'GET',
      url: '/api/stats/group-report?startDate=2026-12-20&endDate=2026-12-20&dimension=leader',
      headers: hCapA,
    });
    assert.equal(reportA.statusCode, 200);
    const report = reportA.json().result;
    assert.equal(report.list.length, 1);
    assert.equal(report.list[0].activityName, '团长A团购');
    assert.equal(report.list[0].totalPayAmountFen, 2000);
    assert.ok(!report.list.some((row: { activityName: string }) => row.activityName === '团长B团购'));

    console.log('data-center stats smoke ok');
  } finally {
    await app.close();
    db.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
