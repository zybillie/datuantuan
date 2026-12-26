import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildApp } from '../src/app.js';

process.env.ALLOW_DEV_LOGIN = 'true';
process.env.RATE_LIMIT_DISABLED = 'true';

type Json = Record<string, any>;

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-address-audit-'));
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

  const placeOrder = async (token: string, activityId: number, goodsId: number, address: string) => {
    const created = await call('POST', '/api/orders', token, {
      activityId,
      receiverName: '原收件人',
      receiverPhone: '13900001111',
      receiverAddress: address,
      items: [{ goodsId, quantity: 1 }],
    });
    assert.equal(created.status, 201, JSON.stringify(created.body));
    return created.result as Json;
  };

  try {
    const capA = await login(9101);
    const capB = await login(9102);
    const member = await login(9304);

    const goodsA = await call('POST', '/api/goods', capA, { title: '团长A改地址苹果', priceFen: 1990, stock: 30 });
    assert.equal(goodsA.status, 201, JSON.stringify(goodsA.body));
    const goodsAId = Number(goodsA.result.id);
    const actA = await call('POST', '/api/activities', capA, {
      title: '团长A改地址团',
      goods: [{ goodsId: goodsAId, priceFen: 1990, stock: 30 }],
    });
    assert.equal(actA.status, 201, JSON.stringify(actA.body));
    const actAId = Number(actA.result.id);

    const goodsB = await call('POST', '/api/goods', capB, { title: '团长B改地址橙子', priceFen: 2590, stock: 30 });
    assert.equal(goodsB.status, 201, JSON.stringify(goodsB.body));
    const goodsBId = Number(goodsB.result.id);
    const actB = await call('POST', '/api/activities', capB, {
      title: '团长B改地址团',
      goods: [{ goodsId: goodsBId, priceFen: 2590, stock: 30 }],
    });
    assert.equal(actB.status, 201, JSON.stringify(actB.body));
    const actBId = Number(actB.result.id);

    const unauthRule = await call('GET', '/api/address-audit/rule');
    assert.equal(unauthRule.status, 401, '未登录不能读取审核规则');
    const unauthList = await call('GET', '/api/address-audit/requests');
    assert.equal(unauthList.status, 401, '未登录不能查询改地址申请');
    const memberRule = await call('GET', '/api/address-audit/rule', member);
    assert.equal(memberRule.status, 403, '团员不能读取团长审核规则');

    const defaultRule = await call('GET', '/api/address-audit/rule', capA);
    assert.equal(defaultRule.status, 200, JSON.stringify(defaultRule.body));
    assert.equal(Number(defaultRule.result.rule), 2);

    const saveRule = await call('PUT', '/api/address-audit/rule', capA, { rule: 2 });
    assert.equal(saveRule.status, 200, JSON.stringify(saveRule.body));
    assert.equal(Number(saveRule.result.rule), 2);
    const readRule = await call('GET', '/api/address-audit/rule', capA);
    assert.equal(Number(readRule.result.modify_shipping_address_rule), 2);

    const orderApprove = await placeOrder(member, actAId, goodsAId, '上海市浦东新区原地址1号');
    const orderApproveId = Number(orderApprove.id);
    const originalApproveAddr = String(orderApprove.receiver_address);

    const submitApprove = await call('POST', `/api/orders/${orderApproveId}/address-change`, member, {
      receiverName: '新收件人甲',
      receiverPhone: '13900002222',
      receiverAddress: '北京市朝阳区新地址88号',
      remark: '搬家',
    });
    assert.equal(submitApprove.status, 201, JSON.stringify(submitApprove.body));
    assert.equal(Number(submitApprove.result.request.status), 0);
    assert.equal(submitApprove.result.autoApproved, false);
    const approveReqId = Number(submitApprove.result.request.id);

    const pendingList = await call('GET', '/api/address-audit/requests?status=pending', capA);
    assert.equal(pendingList.status, 200, JSON.stringify(pendingList.body));
    const pendingIds = ((pendingList.result.list || []) as Json[]).map((r) => Number(r.id));
    assert.ok(pendingIds.includes(approveReqId), '团长A应看到待审核申请');
    assert.ok(Number(pendingList.result.pendingCount) >= 1);

    const allList = await call('GET', '/api/address-audit/requests?status=all', capA);
    assert.equal(allList.status, 200);
    assert.ok(((allList.result.list || []) as Json[]).some((r) => Number(r.id) === approveReqId));

    const unauthApprove = await call('POST', `/api/address-audit/requests/${approveReqId}/approve`);
    assert.equal(unauthApprove.status, 401, '未登录不能审核');

    const capBApprove = await call('POST', `/api/address-audit/requests/${approveReqId}/approve`, capB);
    assert.equal(capBApprove.status, 403, '团长B不能审团长A的申请');
    const stillOriginal = await call('GET', `/api/orders/${orderApproveId}`, capA);
    assert.equal(String(stillOriginal.result.receiver_address), originalApproveAddr);

    const capBList = await call('GET', '/api/address-audit/requests?status=all', capB);
    assert.equal(capBList.status, 200, JSON.stringify(capBList.body));
    const capBIds = ((capBList.result.list || []) as Json[]).map((r) => Number(r.id));
    assert.equal(capBIds.includes(approveReqId), false, '团长B不能看到团长A的申请');

    const approved = await call('POST', `/api/address-audit/requests/${approveReqId}/approve`, capA);
    assert.equal(approved.status, 200, JSON.stringify(approved.body));
    assert.equal(Number(approved.result.request.status), 1);
    assert.equal(String(approved.result.order.receiver_name), '新收件人甲');
    assert.equal(String(approved.result.order.receiver_phone), '13900002222');
    assert.equal(String(approved.result.order.receiver_address), '北京市朝阳区新地址88号');

    const orderAfterApprove = await call('GET', `/api/orders/${orderApproveId}`, member);
    assert.equal(orderAfterApprove.status, 200);
    assert.equal(String(orderAfterApprove.result.receiver_address), '北京市朝阳区新地址88号');
    assert.equal(String(orderAfterApprove.result.receiver_name), '新收件人甲');

    const approvedList = await call('GET', '/api/address-audit/requests?status=approved', capA);
    assert.ok(((approvedList.result.list || []) as Json[]).some((r) => Number(r.id) === approveReqId));

    const orderReject = await placeOrder(member, actAId, goodsAId, '上海市徐汇区原地址2号');
    const orderRejectId = Number(orderReject.id);
    const originalRejectAddr = String(orderReject.receiver_address);
    const originalRejectName = String(orderReject.receiver_name);
    const originalRejectPhone = String(orderReject.receiver_phone);

    const submitReject = await call('POST', `/api/orders/${orderRejectId}/address-change`, member, {
      receiverName: '新收件人乙',
      receiverPhone: '13900003333',
      province: '广东省',
      city: '深圳市',
      district: '南山区',
      detailAddress: '科技园路1号',
    });
    assert.equal(submitReject.status, 201, JSON.stringify(submitReject.body));
    const rejectReqId = Number(submitReject.result.request.id);

    const rejected = await call('PUT', `/api/address-audit/requests/${rejectReqId}/reject`, capA, {
      reason: '地址无法配送',
    });
    assert.equal(rejected.status, 200, JSON.stringify(rejected.body));
    assert.equal(Number(rejected.result.request.status), 2);
    assert.equal(String(rejected.result.order.receiver_address), originalRejectAddr);
    assert.equal(String(rejected.result.order.receiver_name), originalRejectName);
    assert.equal(String(rejected.result.order.receiver_phone), originalRejectPhone);

    const orderAfterReject = await call('GET', `/api/orders/${orderRejectId}`, capA);
    assert.equal(String(orderAfterReject.result.receiver_address), originalRejectAddr);
    assert.equal(String(orderAfterReject.result.receiver_name), originalRejectName);

    const rejectedList = await call('GET', '/api/address-audit/requests?status=rejected', capA);
    assert.ok(((rejectedList.result.list || []) as Json[]).some((r) => Number(r.id) === rejectReqId));

    const orderB = await placeOrder(member, actBId, goodsBId, '杭州市西湖区原地址3号');
    await call('PUT', '/api/address-audit/rule', capB, { rule: 2 });
    const submitB = await call('POST', `/api/orders/${Number(orderB.id)}/address-change`, member, {
      receiverName: '团长B新地址',
      receiverPhone: '13900004444',
      receiverAddress: '杭州市余杭区新地址9号',
    });
    assert.equal(submitB.status, 201, JSON.stringify(submitB.body));
    const reqBId = Number(submitB.result.request.id);

    const capAOnB = await call('POST', `/api/address-audit/requests/${reqBId}/approve`, capA);
    assert.equal(capAOnB.status, 403, '团长A不能审团长B的申请');
    const orderBAfter = db.get<{ receiver_address: string }>('SELECT receiver_address FROM orders WHERE id = ?', [
      Number(orderB.id),
    ]);
    assert.equal(String(orderBAfter?.receiver_address), '杭州市西湖区原地址3号');

    const capAListAfterB = await call('GET', '/api/address-audit/requests?status=all', capA);
    const capAIds = ((capAListAfterB.result.list || []) as Json[]).map((r) => Number(r.id));
    assert.equal(capAIds.includes(reqBId), false, '团长A列表不得出现团长B的申请');

    const forbid = await call('PUT', '/api/address-audit/rule', capA, { rule: 0 });
    assert.equal(forbid.status, 200);
    const blockedOrder = await placeOrder(member, actAId, goodsAId, '上海市静安区原地址4号');
    const blocked = await call('POST', `/api/orders/${Number(blockedOrder.id)}/address-change`, member, {
      receiverName: '不应成功',
      receiverPhone: '13900005555',
      receiverAddress: '不应写入的地址',
    });
    assert.equal(blocked.status, 409, '规则为不可修改时应拒绝提交');

    await call('PUT', '/api/address-audit/rule', capA, { rule: 1 });
    const autoOrder = await placeOrder(member, actAId, goodsAId, '上海市黄浦区原地址5号');
    const autoSubmit = await call('POST', `/api/orders/${Number(autoOrder.id)}/address-change`, member, {
      receiverName: '自动通过收件人',
      receiverPhone: '13900006666',
      receiverAddress: '上海市黄浦区自动通过地址',
    });
    assert.equal(autoSubmit.status, 201, JSON.stringify(autoSubmit.body));
    assert.equal(autoSubmit.result.autoApproved, true);
    assert.equal(Number(autoSubmit.result.request.status), 1);
    const autoOrderAfter = await call('GET', `/api/orders/${Number(autoOrder.id)}`, capA);
    assert.equal(String(autoOrderAfter.result.receiver_address), '上海市黄浦区自动通过地址');

    console.log('address-audit smoke tests passed');
  } finally {
    await app.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
