import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildApp } from '../src/app.js';

process.env.ALLOW_DEV_LOGIN = 'true';
process.env.RATE_LIMIT_DISABLED = 'true';

type Json = Record<string, any>;

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-platform-order-'));
  const { app, db } = await buildApp({
    dbPath: path.join(tmpDir, 'test.sqlite'),
    uploadsDir: path.join(tmpDir, 'uploads'),
    logger: false,
  });
  let passed = 0;
  const step = (name: string) => {
    passed += 1;
    console.log('  ok ' + passed + ' - ' + name);
  };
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
  const platLogin = async (username: string) => {
    const r = await call('POST', '/api/platform/auth/login', undefined, { username, password: 'admin123' });
    assert.equal(r.status, 200, 'platform login ' + username + ' ' + JSON.stringify(r.body));
    return String(r.result.token);
  };
  const devLogin = async (userId: number) => {
    const r = await call('POST', '/api/auth/dev-login', undefined, { userId });
    assert.equal(r.status, 200, 'dev-login ' + userId);
    return String(r.result.token);
  };
  const mkOrder = async (reseller: string) => {
    const r = await call('POST', '/api/resell/orders', reseller, { activity_id: 8203, buyer_id: 9304, qty: 1 });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    return r.result.order as Json;
  };
  const stockOf = (goodsId: number) => Number(db.get<{ stock: number }>('SELECT stock FROM goods WHERE id = ?', [goodsId])?.stock ?? 0);
  const goodsIdOf = (orderId: number) => Number(db.get<{ goods_id: number }>('SELECT goods_id FROM order_items WHERE order_id = ?', [orderId])?.goods_id ?? 0);

  try {
    const admin = await platLogin('platform_admin');
    const finance = await platLogin('platform_finance');
    const ops = await platLogin('platform_ops');
    const captain = await devLogin(9101);
    const member = await devLogin(9304);
    const reseller = await devLogin(9201);

    // ---------- GET /api/platform/orders 鉴权与列表字段 ----------
    const anon = await call('GET', '/api/platform/orders');
    assert.equal(anon.status, 401, JSON.stringify(anon.body));
    const capList = await call('GET', '/api/platform/orders', captain);
    assert.equal(capList.status, 401, JSON.stringify(capList.body));
    const memList = await call('GET', '/api/platform/orders', member);
    assert.equal(memList.status, 401, JSON.stringify(memList.body));
    const opsList = await call('GET', '/api/platform/orders', ops);
    assert.equal(opsList.status, 403, JSON.stringify(opsList.body));
    const adminList = await call('GET', '/api/platform/orders?page_size=5', admin);
    assert.equal(adminList.status, 200, JSON.stringify(adminList.body));
    assert.ok(Number(adminList.result.total) > 0, '平台订单列表应有数据');
    assert.ok(Array.isArray(adminList.result.list) && adminList.result.list.length > 0);
    const financeList = await call('GET', '/api/platform/orders?page_size=5', finance);
    assert.equal(financeList.status, 200, JSON.stringify(financeList.body));
    const row = adminList.result.list[0] as Json;
    for (const key of [
      'id',
      'order_sn',
      'status',
      'paid_amount_fen',
      'refund_amount_fen',
      'captain_id',
      'buyer_id',
      'buyer_nickname',
      'activity_title',
      'captain_nickname',
      'created_at',
    ]) {
      assert.ok(Object.prototype.hasOwnProperty.call(row, key), '列表缺少字段 ' + key);
    }
    step('GET /api/platform/orders 仅平台财务可读，非管理员拒绝，列表字段齐全');

    // ---------- 平台强退 full / partial ----------
    const fullOrder = await mkOrder(reseller);
    const fullGoods = goodsIdOf(Number(fullOrder.id));
    const fullStock = stockOf(fullGoods);
    const fullPaid = Number(fullOrder.paid_amount_fen);
    const full = await call('POST', '/api/platform/orders/' + fullOrder.id + '/force-refund', finance, {
      reason: '全额强退',
      refund_mode: 'full',
    });
    assert.equal(full.status, 200, JSON.stringify(full.body));
    assert.equal(full.result.requested_refund_mode, 'full');
    assert.equal(full.result.refund_mode, 'cancel_and_refund');
    assert.equal(full.result.refund_amount_fen, fullPaid);
    assert.equal(full.result.stock_restored, true);
    assert.equal(Number(full.result.order.status), 50);
    assert.equal(Number(full.result.order.refund_amount_fen), fullPaid);
    assert.equal(stockOf(fullGoods), fullStock + 1);
    step('refund_mode=full 按全额取消并退款处理，归还库存');

    const fullMismatch = await mkOrder(reseller);
    const badFull = await call('POST', '/api/platform/orders/' + fullMismatch.id + '/force-refund', finance, {
      reason: '全额但金额不符',
      refund_mode: 'full',
      refund_amount_fen: 100,
    });
    assert.equal(badFull.status, 400, JSON.stringify(badFull.body));
    const stillOpen = db.get<Json>('SELECT status, refund_amount_fen FROM orders WHERE id = ?', [fullMismatch.id]);
    assert.equal(Number(stillOpen?.refund_amount_fen), 0);
    step('refund_mode=full 金额不等于可退余额时拒绝');

    const partialOrder = await mkOrder(reseller);
    const partialGoods = goodsIdOf(Number(partialOrder.id));
    const partialStock = stockOf(partialGoods);
    const partialPaid = Number(partialOrder.paid_amount_fen);
    const partialAmt = Math.max(1, Math.floor(partialPaid / 2));
    assert.ok(partialAmt < partialPaid);
    const partial = await call('POST', '/api/platform/orders/' + partialOrder.id + '/force-refund', finance, {
      reason: '部分强退',
      refund_mode: 'partial',
      refund_amount_fen: partialAmt,
    });
    assert.equal(partial.status, 200, JSON.stringify(partial.body));
    assert.equal(partial.result.requested_refund_mode, 'partial');
    assert.equal(partial.result.refund_mode, 'refund_only');
    assert.equal(partial.result.refund_amount_fen, partialAmt);
    assert.equal(partial.result.stock_restored, false);
    assert.equal(Number(partial.result.order.status), 20);
    assert.equal(Number(partial.result.order.refund_amount_fen), partialAmt);
    assert.equal(stockOf(partialGoods), partialStock);
    step('refund_mode=partial 按部分仅退款处理，不取消订单、不归还库存');

    const partialNoAmt = await mkOrder(reseller);
    const missingAmt = await call('POST', '/api/platform/orders/' + partialNoAmt.id + '/force-refund', finance, {
      reason: '部分强退未填金额',
      refund_mode: 'partial',
    });
    assert.equal(missingAmt.status, 400, JSON.stringify(missingAmt.body));
    const untouched = db.get<Json>('SELECT status, refund_amount_fen FROM orders WHERE id = ?', [partialNoAmt.id]);
    assert.equal(Number(untouched?.status), 20);
    assert.equal(Number(untouched?.refund_amount_fen), 0);
    step('refund_mode=partial 未填金额时拒绝，避免误退全额');

    const partialFullAmt = await mkOrder(reseller);
    const asFull = await call('POST', '/api/platform/orders/' + partialFullAmt.id + '/force-refund', finance, {
      reason: '部分模式填了全额',
      refund_mode: 'partial',
      refund_amount_fen: Number(partialFullAmt.paid_amount_fen),
    });
    assert.equal(asFull.status, 400, JSON.stringify(asFull.body));
    step('refund_mode=partial 金额等于可退余额时拒绝');

    const legacy = await mkOrder(reseller);
    const legacyRefund = await call('POST', '/api/platform/orders/' + legacy.id + '/force-refund', finance, {
      reason: '兼容仅退款',
      refund_mode: 'refund_only',
    });
    assert.equal(legacyRefund.status, 200, JSON.stringify(legacyRefund.body));
    assert.equal(legacyRefund.result.refund_mode, 'refund_only');
    step('既有 refund_mode=refund_only 仍按仅退款处理');

    // ---------- 平台代确认收货状态校验 ----------
    const pending = await mkOrder(reseller);
    assert.equal(Number(pending.status), 20);
    const pendingConfirm = await call('POST', '/api/platform/orders/' + pending.id + '/confirm-receipt', admin);
    assert.equal(pendingConfirm.status, 409, JSON.stringify(pendingConfirm.body));
    const pendingAfter = db.get<Json>('SELECT status, confirm_receipt_at, completed_at FROM orders WHERE id = ?', [pending.id]);
    assert.equal(Number(pendingAfter?.status), 20);
    assert.equal(String(pendingAfter?.confirm_receipt_at || ''), '');
    assert.equal(String(pendingAfter?.completed_at || ''), '');
    step('待发货订单平台代确认收货被拒绝');

    const unpaid = await mkOrder(reseller);
    db.run("UPDATE orders SET status = 10, paid_at = '' WHERE id = ?", [Number(unpaid.id)]);
    const unpaidConfirm = await call('POST', '/api/platform/orders/' + unpaid.id + '/confirm-receipt', admin);
    assert.equal(unpaidConfirm.status, 409, JSON.stringify(unpaidConfirm.body));
    step('待付款订单平台代确认收货被拒绝');

    const shipped = await mkOrder(reseller);
    db.run("UPDATE orders SET status = 30, shipped_at = datetime('now') WHERE id = ?", [Number(shipped.id)]);
    const shippedConfirm = await call('POST', '/api/platform/orders/' + shipped.id + '/confirm-receipt', admin);
    assert.equal(shippedConfirm.status, 200, JSON.stringify(shippedConfirm.body));
    assert.equal(Number(shippedConfirm.result.order.status), 40);
    assert.ok(String(shippedConfirm.result.order.confirm_receipt_at || ''));
    step('已发货订单平台代确认收货成功');

    console.log('platform-order smoke tests passed');
  } finally {
    await app.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
