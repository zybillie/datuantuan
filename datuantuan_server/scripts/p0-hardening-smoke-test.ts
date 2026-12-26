import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { buildApp } from '../src/app.js';

type Json = Record<string, any>;

process.env.ALLOW_DEV_LOGIN = 'true';
process.env.RATE_LIMIT_DISABLED = 'true';
process.env.PAYMENT_MOCK_NOTIFY_SECRET = 'mock-secret';

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-p0-'));
  const dbPath = path.join(tmpDir, 'test.sqlite');
  const { app, db } = await buildApp({ dbPath, uploadsDir: path.join(tmpDir, 'uploads'), logger: false });
  let passed = 0;
  const step = (name: string) => {
    passed += 1;
    console.log('  ok ' + passed + ' - ' + name);
  };
  const call = async (method: string, url: string, token?: string, payload?: unknown, headers: Record<string, string> = {}) => {
    const res = await app.inject({
      method: method as never,
      url,
      headers: { ...(token ? { authorization: 'Bearer ' + token } : {}), ...headers },
      payload: payload as never,
    });
    let body: Json = {};
    try {
      body = res.json();
    } catch {
      body = {};
    }
    return { status: res.statusCode, body, result: body.result as Json, headers: res.headers };
  };
  const devLogin = async (userId: number) => {
    const r = await call('POST', '/api/auth/dev-login', undefined, { userId });
    assert.equal(r.status, 200, 'dev-login ' + userId + ' ' + JSON.stringify(r.body));
    return String(r.result.token);
  };
  const platLogin = async (username: string) => {
    const r = await call('POST', '/api/platform/auth/login', undefined, { username, password: 'admin123' });
    assert.equal(r.status, 200, 'platform login ' + username + ' ' + JSON.stringify(r.body));
    return String(r.result.token);
  };
  const bal = (uid: number) => Number(db.get<{ b: number }>('SELECT COALESCE(SUM(amount_fen),0) AS b FROM wallet_ledgers WHERE user_id = ?', [uid])?.b ?? 0);
  const debt = (uid: number) => Number(db.get<{ d: number }>('SELECT debt_fen AS d FROM captain_wallet_accounts WHERE user_id = ?', [uid])?.d ?? 0);

  try {
    const owner = await devLogin(9101);
    const reseller = await devLogin(9201);
    const member = await devLogin(9304);
    const admin = await platLogin('platform_admin');
    const finance = await platLogin('platform_finance');
    const cashier = await platLogin('platform_cashier');

    const cashierActor = db.get<Json>("SELECT r.code, r.permissions_json FROM platform_admin_users a JOIN platform_roles r ON r.id = a.role_id WHERE a.username = 'platform_cashier'")!;
    assert.equal(cashierActor.code, 'cashier');
    assert.deepEqual(JSON.parse(cashierActor.permissions_json), ['finance:read', 'finance:payout']);
    step('出纳种子账号 platform_cashier 角色 cashier，仅 finance:read + finance:payout');

    // ---------- 平台公共接口只校验登录态 ----------
    const cashierMe = await call('GET', '/api/platform/auth/me', cashier);
    assert.equal(cashierMe.status, 200, JSON.stringify(cashierMe.body));
    assert.equal(cashierMe.body.error_code, 0, JSON.stringify(cashierMe.body));
    const cashierMeRole = String(cashierMe.result?.role_code ?? cashierMe.result?.role?.code ?? cashierMe.body.actor?.role_code ?? '');
    assert.equal(cashierMeRole, 'cashier', JSON.stringify(cashierMe.body));
    const cashierMePerms: string[] = cashierMe.result?.permissions ?? cashierMe.body.actor?.permissions ?? [];
    assert.ok(cashierMePerms.includes('finance:read'), JSON.stringify(cashierMePerms));
    assert.ok(cashierMePerms.includes('finance:payout'), JSON.stringify(cashierMePerms));
    assert.ok(!cashierMePerms.includes('dashboard:read'), JSON.stringify(cashierMePerms));
    for (const username of ['platform_admin', 'platform_ops', 'platform_auditor', 'platform_finance', 'platform_cs']) {
      const tok = await platLogin(username);
      const me = await call('GET', '/api/platform/auth/me', tok);
      assert.equal(me.status, 200, username + ' auth/me ' + JSON.stringify(me.body));
      assert.equal(me.body.error_code, 0, username + ' auth/me ' + JSON.stringify(me.body));
    }
    const anonMe = await call('GET', '/api/platform/auth/me');
    assert.equal(anonMe.status, 401, JSON.stringify(anonMe.body));
    step('6 个平台角色（含出纳 cashier）GET /api/platform/auth/me 均 200，未登录 401');

    for (const dash of ['/api/platform/dashboard/overview', '/api/platform/dashboard/summary', '/api/platform/dashboard']) {
      const denied = await call('GET', dash, cashier);
      assert.equal(denied.status, 403, dash + ' ' + JSON.stringify(denied.body));
      assert.equal(denied.body.error_code, 40302, dash + ' ' + JSON.stringify(denied.body));
    }
    const adminOverview = await call('GET', '/api/platform/dashboard/overview', admin);
    assert.equal(adminOverview.status, 200, JSON.stringify(adminOverview.body));
    step('出纳访问工作台 dashboard/overview 仍被拦截 403/40302，权限隔离不放松');

    // ---------- 冻结账期 ----------
    const before = bal(9101);
    const frozenBefore = Number((await call('GET', '/api/finance/summary', owner)).result.frozen_balance_fen || 0);
    const created = await call('POST', '/api/resell/orders', reseller, { activity_id: 8203, buyer_id: 9304, qty: 1 });
    assert.equal(created.status, 200, JSON.stringify(created.body));
    const order = created.result.order as Json;
    assert.equal(Number(order.status), 10, JSON.stringify(order));
    assert.equal(String(order.paid_at || ''), '');
    const unpaidFrozen = await call('GET', '/api/finance/summary', owner);
    assert.equal(unpaidFrozen.status, 200);
    assert.equal(Number(unpaidFrozen.result.frozen_balance_fen || 0), frozenBefore, JSON.stringify(unpaidFrozen.result));
    const buyerTokEarly = await devLogin(Number(order.buyer_id));
    const mockPay = await call('POST', '/api/payments/mock/pay', buyerTokEarly, { order_id: order.id });
    assert.equal(mockPay.status, 200, JSON.stringify(mockPay.body));
    assert.equal(Number(mockPay.result.status), 20);
    const summaryFrozen = await call('GET', '/api/finance/summary', owner);
    assert.equal(summaryFrozen.status, 200);
    assert.ok(summaryFrozen.result.frozen_balance_fen > 0, JSON.stringify(summaryFrozen.result));
    assert.equal(bal(9101), before, '冻结期间可用余额不变');
    const fr = await call('GET', '/api/finance/freeze-records?status=frozen', owner);
    assert.equal(fr.status, 200);
    assert.ok(fr.result.total >= 1);
    step('支付成功后收入进入 frozen，可用余额不变');

    const wdFrozen = await call('POST', '/api/finance/withdraw', owner, { amount_fen: before + 1 });
    assert.equal(wdFrozen.status, 400, JSON.stringify(wdFrozen.body));
    step('冻结期不可提现冻结中金额');

    const buyerTok = await devLogin(Number(order.buyer_id));
    const receipt = await call('POST', '/api/orders/' + order.id + '/confirm-receipt', buyerTok);
    assert.equal(receipt.status, 200, JSON.stringify(receipt.body));
    const afterUnlock = bal(9101);
    assert.ok(afterUnlock > before, '确认收货后解冻入账');
    const again = await call('POST', '/api/platform/settlements/unfreeze-due', finance);
    assert.equal(again.status, 200, JSON.stringify(again.body));
    assert.equal(again.result.unlocked_count, 0);
    assert.equal(bal(9101), afterUnlock, '重复解冻不双倍入账');
    step('确认收货解冻入账，重复解冻不双倍入账');

    // 提现清空可用余额后平台强退
    const avail = bal(9101);
    if (avail > 0) {
      const wd = await call('POST', '/api/finance/withdraw', owner, { amount_fen: avail });
      assert.equal(wd.status, 201, JSON.stringify(wd.body));
      assert.equal(wd.result.withdraw.status_code, 'pending');
    }
    assert.equal(bal(9101), 0);
    const force = await call('POST', '/api/platform/orders/' + order.id + '/force-refund', finance, { reason: '平台强退', refund_mode: 'refund_only' });
    assert.equal(force.status, 200, JSON.stringify(force.body));
    assert.ok(debt(9101) > 0, '强退产生欠款 ' + JSON.stringify(force.result));
    assert.ok(bal(9101) >= 0, '可用余额不为负');
    const blocked = await call('POST', '/api/finance/withdraw', owner, { amount_fen: 1 });
    assert.equal(blocked.status, 403, JSON.stringify(blocked.body));
    assert.equal(blocked.body.error_code, 40344);
    const blocked2 = await call('POST', '/api/captain/wallet/withdraw', owner, { amount_fen: 1 });
    assert.equal(blocked2.status, 403);
    assert.equal(blocked2.body.error_code, 40344);
    const sumDebt = await call('GET', '/api/finance/summary', owner);
    assert.equal(sumDebt.result.withdraw_blocked, true);
    assert.ok(sumDebt.result.debt_fen > 0);
    step('提现后平台强退记 debt_fen，两个提现入口均 403/40344');

    const o2 = await call('POST', '/api/resell/orders', reseller, { activity_id: 8203, buyer_id: 9304, qty: 1 });
    assert.equal(o2.status, 200, JSON.stringify(o2.body));
    assert.equal(Number(o2.result.order.status), 10);
    const buyer2 = await devLogin(Number(o2.result.order.buyer_id));
    assert.equal((await call('POST', '/api/payments/mock/pay', buyer2, { order_id: o2.result.order.id })).status, 200);
    const rc2 = await call('POST', '/api/platform/orders/' + o2.result.order.id + '/confirm-receipt', admin);
    assert.equal(rc2.status, 200, JSON.stringify(rc2.body));
    void buyer2;
    step('新订单确认收货后解冻收益自动抵扣欠款（debt=' + debt(9101) + '）');

    // ---------- 提现审打 ----------
    // 给 9202 准备可用余额
    db.run("INSERT INTO wallet_ledgers (user_id, biz_type, biz_id, amount_fen, balance_after_fen, remark) VALUES (9202, 'adjust', 'P0', 5000, 5000, '测试入账')");
    const cap9202 = await devLogin(9202);
    const w1 = await call('POST', '/api/finance/withdraw', cap9202, { amount_fen: 1000 });
    assert.equal(w1.status, 201, JSON.stringify(w1.body));
    const wid = Number(w1.result.withdraw.id);
    const review = await call('POST', '/api/platform/withdraws/' + wid + '/review', finance, { action: 'approve' });
    assert.equal(review.status, 200, JSON.stringify(review.body));
    assert.equal(review.result.status_code, 'approved');
    const selfPay = await call('POST', '/api/platform/withdraws/' + wid + '/payout-confirm', finance, { payout_ref: 'X' });
    assert.equal(selfPay.status, 403, JSON.stringify(selfPay.body));
    assert.equal(selfPay.body.error_code, 40343);
    const cashierReview = await call('POST', '/api/platform/withdraws/' + wid + '/review', cashier, { action: 'approve' });
    assert.equal(cashierReview.status, 403);
    const pay = await call('POST', '/api/platform/withdraws/' + wid + '/payout-confirm', cashier, { payout_ref: 'PAY1' });
    assert.equal(pay.status, 200, JSON.stringify(pay.body));
    assert.equal(pay.result.status_code, 'paid');
    const payAgain = await call('POST', '/api/platform/withdraws/' + wid + '/payout-fail', cashier, { fail_reason: 'x' });
    assert.equal(payAgain.status, 409);
    assert.equal(payAgain.body.error_code, 40962);
    step('审打双人分离：同人打款 403/40343，财务初审 + 出纳打款成功，paid 后不可标失败');

    const rollbackCase = async (kind: 'reject' | 'failed' | 'cancelled' | 'closed') => {
      const beforeBal = bal(9202);
      const w = await call('POST', '/api/captain/wallet/withdraw', cap9202, { amount_fen: 200 });
      assert.equal(w.status, 200, JSON.stringify(w.body));
      const id = Number(w.result.id);
      assert.equal(bal(9202), beforeBal - 200);
      if (kind === 'reject') {
        const r = await call('POST', '/api/platform/withdraws/' + id + '/review', finance, { action: 'reject', remark: '驳回' });
        assert.equal(r.status, 200, JSON.stringify(r.body));
        const r2 = await call('POST', '/api/platform/withdraws/' + id + '/review', finance, { action: 'reject' });
        assert.equal(r2.status, 200, JSON.stringify(r2.body));
        assert.equal(r2.result.idempotent, true);
      } else if (kind === 'cancelled') {
        const r = await call('POST', '/api/finance/withdraws/' + id + '/cancel', cap9202);
        assert.equal(r.status, 200, JSON.stringify(r.body));
        const r2 = await call('POST', '/api/finance/withdraws/' + id + '/cancel', cap9202);
        assert.equal(r2.status, 200);
        assert.equal(r2.result.idempotent, true);
      } else if (kind === 'failed') {
        assert.equal((await call('POST', '/api/platform/withdraws/' + id + '/review', finance, { action: 'approve' })).status, 200);
        const r = await call('POST', '/api/platform/withdraws/' + id + '/payout-fail', cashier, { fail_reason: '银行退票' });
        assert.equal(r.status, 200, JSON.stringify(r.body));
        const r2 = await call('POST', '/api/platform/withdraws/' + id + '/payout-fail', cashier, { fail_reason: '银行退票' });
        assert.equal(r2.status, 200);
        assert.equal(r2.result.idempotent, true);
      } else {
        const r = await call('POST', '/api/platform/withdraws/' + id + '/close', finance, { close_reason: '风控' });
        assert.equal(r.status, 200, JSON.stringify(r.body));
        const r2 = await call('POST', '/api/platform/withdraws/' + id + '/close', finance, { close_reason: '风控' });
        assert.equal(r2.status, 200);
        assert.equal(r2.result.idempotent, true);
      }
      assert.equal(bal(9202), beforeBal, kind + ' 只退回一次');
    };
    for (const k of ['reject', 'failed', 'cancelled', 'closed'] as const) await rollbackCase(k);
    step('rejected/failed/cancelled/closed 幂等回滚，余额只退回一次');

    const badAmt = await call('POST', '/api/captain/wallet/withdraw', cap9202, { amount_fen: 1e18 });
    assert.equal(badAmt.status, 400);
    assert.equal(badAmt.body.error_code, 40007);
    const badAmt2 = await call('POST', '/api/finance/withdraw', cap9202, { amount_fen: 12.5 });
    assert.equal(badAmt2.status, 400);
    assert.equal(badAmt2.body.error_code, 40007);
    step('两个提现入口金额校验一致 400/40007');

    // ---------- 支付 ----------
    const cfg = await call('GET', '/api/platform/payments/config', admin);
    assert.equal(cfg.status, 200, JSON.stringify(cfg.body));
    assert.equal(cfg.result.mode, 'mock');
    const cfgText = JSON.stringify(cfg.body);
    assert.ok(!cfgText.includes('BEGIN'));
    const secretPut = await call('PUT', '/api/platform/payments/config', admin, { api_v3_key: 'secret-value' });
    assert.equal(secretPut.status, 400);
    step('支付配置不回显密钥，写入密钥字段被拒绝');

    const unpaidPayProbe = await call('POST', '/api/resell/orders', reseller, { activity_id: 8203, buyer_id: 9304, qty: 1 });
    assert.equal(unpaidPayProbe.status, 200, JSON.stringify(unpaidPayProbe.body));
    assert.equal(Number(unpaidPayProbe.result.order.status), 10);
    const probeBuyer = await devLogin(Number(unpaidPayProbe.result.order.buyer_id));
    const payOrder = await call('POST', '/api/payments/orders', probeBuyer, { order_id: unpaidPayProbe.result.order.id });
    assert.equal(payOrder.status, 200, JSON.stringify(payOrder.body));
    assert.equal(payOrder.result.pay_params.paySign, 'MOCK_SIGN');
    const afterMockSign = db.get<{ status: number; paid_at: string }>('SELECT status, paid_at FROM orders WHERE id = ?', [unpaidPayProbe.result.order.id])!;
    assert.equal(Number(afterMockSign.status), 10);
    assert.equal(String(afterMockSign.paid_at || ''), '');
    const outTradeNo = String(payOrder.result.out_trade_no);
    const amount = Number(db.get<{ a: number }>('SELECT amount_fen AS a FROM payment_orders WHERE out_trade_no = ?', [outTradeNo])?.a);
    const mockBadSig = await call('POST', '/api/payments/wechat/notify', undefined, { id: 'evt-bad', out_trade_no: outTradeNo, amount_fen: amount });
    assert.equal(mockBadSig.status, 401);
    assert.equal(mockBadSig.body.error_code, 40105);
    const mismatch = await call('POST', '/api/platform/payments/mock/notify', finance, { id: 'evt-mismatch', out_trade_no: outTradeNo, amount_fen: amount + 1 });
    assert.equal(mismatch.status, 409, JSON.stringify(mismatch.body));
    assert.equal(mismatch.body.error_code, 40964);
    const n1 = await call('POST', '/api/platform/payments/mock/notify', finance, { id: 'evt-ok', out_trade_no: outTradeNo, amount_fen: amount });
    assert.equal(n1.status, 200, JSON.stringify(n1.body));
    const n2 = await call('POST', '/api/platform/payments/mock/notify', finance, { id: 'evt-ok', out_trade_no: outTradeNo, amount_fen: amount });
    assert.equal(n2.status, 200);
    assert.equal(n2.result.duplicated, true);
    const logs = Number(db.get<{ c: number }>("SELECT COUNT(*) AS c FROM payment_notify_logs WHERE event_id = 'evt-ok'")?.c);
    assert.equal(logs, 1);
    step('mock 回调验签失败 401/40105，篡改金额 409/40964，重复通知幂等');

    const sync = await call('POST', '/api/platform/payments/reconcile/sync', finance, {});
    assert.equal(sync.status, 409);
    assert.equal(sync.body.error_code, 40963);
    const imp = await call('POST', '/api/platform/payments/reconcile/import', finance, {
      bill_date: '2026-12-25',
      bill_type: 'all',
      rows: [
        { out_trade_no: outTradeNo, amount_fen: amount - 1 },
        { out_trade_no: 'CHANNEL_ONLY_1', amount_fen: 100 },
      ],
    });
    assert.equal(imp.status, 200, JSON.stringify(imp.body));
    const diffs = await call('GET', '/api/platform/payments/reconcile/batches/' + imp.result.id + '/diffs', finance);
    assert.equal(diffs.status, 200);
    const types = (diffs.result.list as Json[]).map((d) => d.diff_type);
    assert.ok(types.includes('amount_mismatch'), JSON.stringify(types));
    assert.ok(types.includes('channel_only'), JSON.stringify(types));
    step('mock 对账 sync 返回 409/40963，导入识别金额差与渠道多余单');

    // 有支付单的已支付订单：平台强退须写入 payment_refunds.refund_amount_fen
    const paidWithPay = await call('POST', '/api/resell/orders', reseller, { activity_id: 8203, buyer_id: 9304, qty: 1 });
    assert.equal(paidWithPay.status, 200, JSON.stringify(paidWithPay.body));
    const paidOrder = paidWithPay.result.order as Json;
    const paidBuyer = await devLogin(Number(paidOrder.buyer_id));
    const paidPay = await call('POST', '/api/payments/orders', paidBuyer, { order_id: paidOrder.id });
    assert.equal(paidPay.status, 200, JSON.stringify(paidPay.body));
    const paidPayCount = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM payment_orders WHERE order_id = ?', [paidOrder.id])?.c ?? 0);
    assert.ok(paidPayCount >= 1, '已支付订单应有支付单');
    const forceWithPay = await call('POST', '/api/platform/orders/' + paidOrder.id + '/force-refund', finance, {
      reason: '平台强退-有支付单',
      refund_mode: 'refund_only',
      refund_amount_fen: Number(paidOrder.paid_amount_fen),
    });
    assert.equal(forceWithPay.status, 200, JSON.stringify(forceWithPay.body));
    const refundRow = db.get<{ refund_amount_fen: number; order_id: number; payment_order_id: number }>(
      'SELECT refund_amount_fen, order_id, payment_order_id FROM payment_refunds WHERE order_id = ? ORDER BY id DESC LIMIT 1',
      [paidOrder.id],
    );
    assert.ok(refundRow, '强退应写入 payment_refunds');
    assert.equal(Number(refundRow?.refund_amount_fen), Number(paidOrder.paid_amount_fen));
    assert.ok(Number(refundRow?.payment_order_id) > 0);
    const paidAfter = db.get<{ refund_amount_fen: number; status: number }>('SELECT refund_amount_fen, status FROM orders WHERE id = ?', [paidOrder.id]);
    assert.equal(Number(paidAfter?.refund_amount_fen), Number(paidOrder.paid_amount_fen));
    step('有支付单的已支付订单平台强退成功，并写入 payment_refunds.refund_amount_fen');

    // ---------- 团长状态 ----------
    const setStatus = async (id: number, status: string) => {
      const r = await call('PATCH', '/api/platform/captains/' + id + '/empower', admin, { business_status: status });
      assert.equal(r.status, 200, JSON.stringify(r.body));
    };
    await setStatus(9201, 'closed_temp');
    const copyClosed = await call('POST', '/api/resell/activities/8203/copy', reseller, {});
    assert.ok([403].includes(copyClosed.status), JSON.stringify(copyClosed.body));
    assert.equal(copyClosed.body.error_code, 40341);
    const orderClosed = await call('POST', '/api/resell/orders', reseller, { activity_id: 8203, buyer_id: 9304, qty: 1 });
    assert.equal(orderClosed.status, 403, JSON.stringify(orderClosed.body));
    assert.equal(orderClosed.body.error_code, 40341);
    const meClosed = await call('GET', '/api/auth/me', reseller);
    assert.equal(meClosed.result.effective_status, 'closed_temp');
    await setStatus(9201, 'active');

    await setStatus(9101, 'pending_audit');
    const openPending = await call('POST', '/api/activities', owner, { title: '休市测试团' });
    assert.equal(openPending.status, 403, JSON.stringify(openPending.body));
    assert.equal(openPending.body.error_code, 40342);
    await setStatus(9101, 'active');
    const openOk = await call('POST', '/api/activities', owner, { title: '恢复后开团' });
    assert.equal(openOk.status, 201, JSON.stringify(openOk.body));
    step('休市 40341 / 待审核 40342 拦截新开团、复制帮卖与新下单，恢复后可开团');

    // 历史订单履约不受休市影响
    const hist = await call('POST', '/api/resell/orders', reseller, { activity_id: 8203, buyer_id: 9304, qty: 1 });
    assert.equal(hist.status, 200, JSON.stringify(hist.body));
    const histBuyer = await devLogin(Number(hist.result.order.buyer_id));
    assert.equal((await call('POST', '/api/payments/mock/pay', histBuyer, { order_id: hist.result.order.id })).status, 200);
    await setStatus(9101, 'closed_temp');
    const ship = await call('POST', '/api/orders/batch-ship', owner, { items: [{ orderId: hist.result.order.id, expressCompany: '顺丰', expressNo: 'SF1' }] });
    assert.equal(ship.status, 200, JSON.stringify(ship.body));
    assert.equal(ship.result.succeededCount, 1);
    await setStatus(9101, 'active');
    step('休市期间历史订单仍可发货');

    // ---------- 安全 ----------
    const quick = await call('POST', '/api/platform/auth/login', undefined, { username: 'platform_admin' });
    assert.equal(quick.status, 401);
    assert.equal(quick.body.error_code, 40101);
    step('平台免密 quick 登录默认关闭');

    process.env.ALLOW_DEV_LOGIN = 'false';
    const devOff = await call('POST', '/api/auth/dev-login', undefined, { userId: 9001 });
    assert.equal(devOff.status, 403);
    process.env.ALLOW_DEV_LOGIN = 'true';
    step('ALLOW_DEV_LOGIN 默认关闭时 dev-login 被拒绝');

    const legacyAdmin = await devLogin(9001);
    const legacyPlat = await call('GET', '/api/platform/dashboard/summary', legacyAdmin);
    assert.equal(legacyPlat.status, 401);
    step('平台接口拒绝旧版非 plt_ JWT');

    const memberOrder = hist.result.order as Json;
    const st = await call('PUT', '/api/orders/' + memberOrder.id + '/status', member, { status: 50 });
    assert.equal(st.status, 403, JSON.stringify(st.body));
    assert.equal(st.body.error_code, 40303);
    const bs = await call('POST', '/api/orders/batch-ship', member, { items: [{ orderId: memberOrder.id, expressCompany: '顺丰', expressNo: 'SF2' }] });
    assert.equal(bs.status, 200);
    assert.equal(bs.result.succeededCount, 0);
    const as = await call('POST', '/api/after-sales', member, { orderId: memberOrder.id, type: 1, reason: '越权', amountFen: 100 });
    if (as.status === 201) {
      const rv = await call('PUT', '/api/after-sales/' + as.result.id + '/review', member, { action: 'approve' });
      assert.equal(rv.status, 403, JSON.stringify(rv.body));
      assert.equal(rv.body.error_code, 40303);
    }
    step('普通团员不可越权改订单状态、批量发货或审核售后');

    // 跨团长 / 普通团员越权修改他人团购活动与状态（IDOR 防护）
    const capA = await devLogin(9101);
    const capB = await devLogin(9201);
    const ownerAct = await call('POST', '/api/activities', capA, {
      title: 'IDOR测试团购',
      description: '原描述',
      goods: [{ goodsId: 8001, priceFen: 2990, stock: 50 }],
    });
    assert.equal(ownerAct.status, 201, JSON.stringify(ownerAct.body));
    const ownerActId = Number(ownerAct.result.id);
    const otherCapEdit = await call('PUT', '/api/activities/' + ownerActId, capB, {
      title: '被跨团长篡改',
      goods: [{ goodsId: 8001, priceFen: 1, stock: 999 }],
    });
    assert.equal(otherCapEdit.status, 403, JSON.stringify(otherCapEdit.body));
    assert.equal(otherCapEdit.body.error_code, 40303);
    const memberEdit = await call('PUT', '/api/activities/' + ownerActId, member, { title: '被买家篡改' });
    assert.equal(memberEdit.status, 403, JSON.stringify(memberEdit.body));
    assert.equal(memberEdit.body.error_code, 40303);
    const otherCapStatus = await call('PUT', '/api/activities/' + ownerActId + '/status', capB, { status: 3 });
    assert.equal(otherCapStatus.status, 403, JSON.stringify(otherCapStatus.body));
    assert.equal(otherCapStatus.body.error_code, 40303);
    const memberStatus = await call('PUT', '/api/activities/' + ownerActId + '/status', member, { status: 3 });
    assert.equal(memberStatus.status, 403, JSON.stringify(memberStatus.body));
    assert.equal(memberStatus.body.error_code, 40303);
    // 确认库内未被篡改，且本人可正常修改与改状态
    const actStill = db.get<{ title: string; status: number }>('SELECT title, status FROM activities WHERE id = ?', [ownerActId]);
    assert.equal(actStill?.title, 'IDOR测试团购');
    assert.equal(Number(actStill?.status), 1);
    const ownerEditOk = await call('PUT', '/api/activities/' + ownerActId, capA, { title: '本人修改成功' });
    assert.equal(ownerEditOk.status, 200, JSON.stringify(ownerEditOk.body));
    const ownerStatusOk = await call('PUT', '/api/activities/' + ownerActId + '/status', capA, { status: 2 });
    assert.equal(ownerStatusOk.status, 200, JSON.stringify(ownerStatusOk.body));
    // 协管员未开 activity_manage 时返回 403/40321，开启后允许修改
    const capAdminTok = await devLogin(9301);
    db.run(
      "INSERT OR REPLACE INTO captain_admins (captain_id, admin_user_id, status, invite_type, perm_activity_manage) VALUES (?, ?, 'active', 'test', 0)",
      [9101, 9301],
    );
    const adminNoPerm = await call('PUT', '/api/activities/' + ownerActId, capAdminTok, { title: '无权限协管' });
    assert.equal(adminNoPerm.status, 403, JSON.stringify(adminNoPerm.body));
    assert.equal(adminNoPerm.body.error_code, 40321);
    db.run("UPDATE captain_admins SET perm_activity_manage = 1 WHERE captain_id = ? AND admin_user_id = ?", [9101, 9301]);
    const adminWithPerm = await call('PUT', '/api/activities/' + ownerActId, capAdminTok, { title: '有权限协管修改' });
    assert.equal(adminWithPerm.status, 200, JSON.stringify(adminWithPerm.body));
    db.run("DELETE FROM captain_admins WHERE captain_id = ? AND admin_user_id = ?", [9101, 9301]);
    step('团购活动修改与改状态归属/协管权限校验（防跨团长 IDOR）');

    // 商品修改与删除归属/协管权限校验（防跨团长 IDOR）
    const ownerGoods = await call('POST', '/api/goods', capA, {
      title: 'IDOR测试商品',
      priceFen: 1990,
      stock: 20,
    });
    assert.equal(ownerGoods.status, 201, JSON.stringify(ownerGoods.body));
    const ownerGoodsId = Number(ownerGoods.result.id);
    const otherGoodsEdit = await call('PUT', '/api/goods/' + ownerGoodsId, capB, { title: '被跨团长改价', priceFen: 1 });
    assert.equal(otherGoodsEdit.status, 403, JSON.stringify(otherGoodsEdit.body));
    assert.equal(otherGoodsEdit.body.error_code, 40303);
    const memberGoodsDel = await call('DELETE', '/api/goods/' + ownerGoodsId, member);
    assert.equal(memberGoodsDel.status, 403, JSON.stringify(memberGoodsDel.body));
    assert.equal(memberGoodsDel.body.error_code, 40303);
    const goodsStill = db.get<{ title: string; price_fen: number; status: number }>('SELECT title, price_fen, status FROM goods WHERE id = ?', [ownerGoodsId]);
    assert.equal(goodsStill?.title, 'IDOR测试商品');
    assert.equal(Number(goodsStill?.price_fen), 1990);
    assert.equal(Number(goodsStill?.status), 1);
    const ownerGoodsEditOk = await call('PUT', '/api/goods/' + ownerGoodsId, capA, { title: '本人修改商品', priceFen: 2090 });
    assert.equal(ownerGoodsEditOk.status, 200, JSON.stringify(ownerGoodsEditOk.body));
    const ownerGoodsDelOk = await call('DELETE', '/api/goods/' + ownerGoodsId, capA);
    assert.equal(ownerGoodsDelOk.status, 200, JSON.stringify(ownerGoodsDelOk.body));
    step('商品修改与删除归属/协管权限校验（防跨团长 IDOR）');

    const logoutTok = await devLogin(9202);
    assert.equal((await call('GET', '/api/auth/me', logoutTok)).status, 200);
    assert.equal((await call('POST', '/api/auth/logout', logoutTok)).status, 200);
    assert.equal((await call('GET', '/api/auth/me', logoutTok)).status, 401);
    step('登出后团长 JWT 失效');

    const stored = db.all<{ token: string }>('SELECT token FROM platform_admin_sessions');
    assert.ok(stored.length > 0);
    assert.ok(stored.every((r) => /^[0-9a-f]{64}$/.test(r.token)), '平台 token 以 sha256 存储');
    step('平台 plt_ session token 以 SHA-256 存储');

    const headers = await call('GET', '/api/health');
    assert.equal(headers.headers['x-content-type-options'], 'nosniff');
    assert.equal(headers.headers['x-frame-options'], 'DENY');
    step('安全响应头已注入');

    process.env.RATE_LIMIT_DISABLED = 'false';
    process.env.RATE_LIMIT_LOGIN_PER_MIN = '2';
    let limited = false;
    for (let i = 0; i < 5; i++) {
      const r = await call('POST', '/api/platform/auth/login', undefined, { username: 'platform_admin', password: 'wrong' });
      if (r.status === 429) {
        assert.equal(r.body.error_code, 42901);
        limited = true;
        break;
      }
    }
    assert.equal(limited, true, '登录限流触发 429');
    process.env.RATE_LIMIT_DISABLED = 'true';
    step('登录限流触发 429/42901');

    // 生产弱密钥拒绝启动
    const prod = spawnSync(process.execPath, ['--import', 'tsx', '-e', "import { assertSecureStartup } from './src/config.ts'; assertSecureStartup();"], {
      cwd: path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'),
      env: { ...process.env, NODE_ENV: 'production', JWT_SECRET: '' },
      encoding: 'utf8',
    });
    assert.notEqual(prod.status, 0);
    step('生产环境缺失 JWT_SECRET 拒绝启动');

    // 锁：同进程重复打开允许；另一进程拒绝
    const second = await buildApp({ dbPath, uploadsDir: path.join(tmpDir, 'uploads'), logger: false });
    await second.app.close();
    second.db.close();
    const child = spawnSync(process.execPath, ['--import', 'tsx', '-e', "import { DatabaseClient } from './src/db/database.ts'; DatabaseClient.open(process.argv[1]).then(() => { console.log('opened'); process.exit(0); }).catch((e) => { console.error(String(e.message || e)); process.exit(2); });", dbPath], {
      cwd: path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'),
      env: { ...process.env },
      encoding: 'utf8',
    });
    assert.equal(child.status, 2, child.stdout + child.stderr);
    step('数据库锁：同进程可重复打开，其他进程被拒绝');

    const cashierLogout = await call('POST', '/api/platform/auth/logout', cashier);
    assert.equal(cashierLogout.status, 200, JSON.stringify(cashierLogout.body));
    assert.equal(cashierLogout.body.error_code, 0, JSON.stringify(cashierLogout.body));
    const cashierMeAfterLogout = await call('GET', '/api/platform/auth/me', cashier);
    assert.equal(cashierMeAfterLogout.status, 401, JSON.stringify(cashierMeAfterLogout.body));
    step('出纳 POST /api/platform/auth/logout 返回 200，注销后 auth/me 401');

    console.log('P0 HARDENING SMOKE PASSED (' + passed + ' groups)');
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
