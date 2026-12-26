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
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-pickup-category-'));
  const dbPath = path.join(tmpDir, 'test.sqlite');
  const uploadsDir = path.join(tmpDir, 'uploads');
  let { app, db } = await buildApp({ dbPath, uploadsDir, logger: false });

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

  const login = async (payload: Record<string, unknown>) => {
    const r = await call('POST', '/api/auth/dev-login', undefined, payload);
    assert.equal(r.status, 200, 'dev-login ' + JSON.stringify(payload));
    return { token: String(r.result.token), userId: Number(r.result.user?.id ?? 0) };
  };

  try {
    const capALogin = await login({ phone: '13800138000' });
    const capA = capALogin.token;
    const capBLogin = await login({ phone: '13800138002', role: 'captain', nickname: '团长B' });
    const capB = capBLogin.token;
    const memberLogin = await login({ phone: '13900139001', role: 'member' });
    const member = memberLogin.token;

    const unauthList = await call('GET', '/api/pickup-point-categories');
    assert.equal(unauthList.status, 401);

    const memberList = await call('GET', '/api/pickup-point-categories', member);
    assert.equal(memberList.status, 403);

    const initial = await call('GET', '/api/pickup-point-categories', capA);
    assert.equal(initial.status, 200, JSON.stringify(initial.body));
    assert.ok(Array.isArray(initial.result.list));
    assert.ok(initial.result.names.includes('未分类'));
    assert.equal(initial.result.list[0].name, '未分类');
    assert.equal(initial.result.list[0].isSysDefault, true);

    const createdCat = await call('POST', '/api/pickup-point-categories', capA, { name: '水果自提' });
    assert.equal(createdCat.status, 201, JSON.stringify(createdCat.body));
    assert.equal(createdCat.result.name, '水果自提');
    const fruitId = Number(createdCat.result.id);
    assert.ok(fruitId > 0);

    const dupCat = await call('POST', '/api/pickup-point-categories', capA, { categoryName: '水果自提' });
    assert.equal(dupCat.status, 400);

    const reservedCat = await call('POST', '/api/pickup-point-categories', capA, { name: '全部' });
    assert.equal(reservedCat.status, 400);

    const capBList = await call('GET', '/api/pickup-point-categories', capB);
    assert.equal(capBList.status, 200);
    assert.equal(
      (capBList.result.list as Json[]).some((row) => Number(row.id) === fruitId || row.name === '水果自提'),
      false,
      '团长 B 不能看到团长 A 的分类',
    );

    const crossUpdate = await call('PUT', `/api/pickup-point-categories/${fruitId}`, capB, { name: '越权改名' });
    assert.equal(crossUpdate.status, 403);

    const crossDelete = await call('DELETE', `/api/pickup-point-categories/${fruitId}`, capB);
    assert.equal(crossDelete.status, 403);

    const catsBeforeReject = await call('GET', '/api/pickup-point-categories', capA);
    assert.equal(catsBeforeReject.status, 200);
    const namesBeforeReject = [...(catsBeforeReject.result.names as string[])];

    const rejectMissingName = await call('POST', '/api/pickup-points', capA, {
      address: '测试路1号',
      category: '拒绝后不应落库分类',
    });
    assert.equal(rejectMissingName.status, 400);
    const catsAfterMissingName = await call('GET', '/api/pickup-point-categories', capA);
    assert.deepEqual(catsAfterMissingName.result.names, namesBeforeReject);
    assert.equal((catsAfterMissingName.result.names as string[]).includes('拒绝后不应落库分类'), false);

    const rejectMissingAddress = await call('POST', '/api/pickup-points', capA, {
      name: '缺地址自提点',
      category: '拒绝后不应落库分类',
    });
    assert.equal(rejectMissingAddress.status, 400);
    const catsAfterMissingAddress = await call('GET', '/api/pickup-point-categories', capA);
    assert.deepEqual(catsAfterMissingAddress.result.names, namesBeforeReject);
    assert.equal((catsAfterMissingAddress.result.names as string[]).includes('拒绝后不应落库分类'), false);

    const pickupCreate = await call('POST', '/api/pickup-points', capA, {
      name: '分类落库自提点',
      contactName: '测试联系人',
      contactPhone: '13800138111',
      province: '上海市',
      city: '上海市',
      district: '浦东新区',
      address: '测试路1号',
      category: '水果自提',
    });
    assert.equal(pickupCreate.status, 201, JSON.stringify(pickupCreate.body));
    assert.equal(pickupCreate.result.category, '水果自提');
    const pickupId = Number(pickupCreate.result.id);

    const pickupReload = await call('GET', '/api/pickup-points', capA);
    assert.equal(pickupReload.status, 200);
    const savedPoint = (pickupReload.result.list as Json[]).find((row) => Number(row.id) === pickupId);
    assert.ok(savedPoint, '保存后的自提点应能重新查出');
    assert.equal(savedPoint?.category, '水果自提');

    const pickupUpdate = await call('PUT', `/api/pickup-points/${pickupId}`, capA, { category: '社区团' });
    assert.equal(pickupUpdate.status, 200, JSON.stringify(pickupUpdate.body));
    assert.equal(pickupUpdate.result.category, '社区团');

    const afterAssign = await call('GET', '/api/pickup-point-categories', capA);
    assert.ok(afterAssign.result.names.includes('社区团'), '保存自提点分类时应自动落库新分类');

    const renamed = await call('PUT', `/api/pickup-point-categories/${afterAssign.result.list.find((row: Json) => row.name === '社区团').id}`, capA, {
      name: '社区驿站',
    });
    assert.equal(renamed.status, 200, JSON.stringify(renamed.body));
    const afterRenamePoint = await call('GET', '/api/pickup-points', capA);
    const renamedPoint = (afterRenamePoint.result.list as Json[]).find((row) => Number(row.id) === pickupId);
    assert.equal(renamedPoint?.category, '社区驿站');

    const bulk = await call('PUT', '/api/pickup-point-categories', capA, {
      names: ['未分类', '水果自提', '社区驿站', '冷链柜'],
    });
    assert.equal(bulk.status, 200, JSON.stringify(bulk.body));
    assert.deepEqual(bulk.result.names, ['未分类', '水果自提', '社区驿站', '冷链柜']);

    await app.close();
    db.close();

    ({ app, db } = await buildApp({ dbPath, uploadsDir, logger: false }));
    const capAAgain = (await login({ phone: '13800138000' })).token;
    const persistedCats = await call('GET', '/api/pickup-point-categories', capAAgain);
    assert.equal(persistedCats.status, 200, JSON.stringify(persistedCats.body));
    assert.deepEqual(persistedCats.result.names, ['未分类', '水果自提', '社区驿站', '冷链柜']);

    const persistedPoints = await call('GET', '/api/pickup-points', capAAgain);
    const persistedPoint = (persistedPoints.result.list as Json[]).find((row) => Number(row.id) === pickupId);
    assert.equal(persistedPoint?.category, '社区驿站');

    const community = (persistedCats.result.list as Json[]).find((row) => row.name === '社区驿站');
    assert.ok(community);
    const deleted = await call('DELETE', `/api/pickup-point-categories/${community!.id}`, capAAgain);
    assert.equal(deleted.status, 200, JSON.stringify(deleted.body));

    const afterDeleteCats = await call('GET', '/api/pickup-point-categories', capAAgain);
    assert.equal(afterDeleteCats.result.names.includes('社区驿站'), false);
    const afterDeletePoints = await call('GET', '/api/pickup-points', capAAgain);
    const resetPoint = (afterDeletePoints.result.list as Json[]).find((row) => Number(row.id) === pickupId);
    assert.equal(resetPoint?.category, '未分类');

    const defaultCat = (afterDeleteCats.result.list as Json[]).find((row) => row.name === '未分类');
    const deleteDefault = await call('DELETE', `/api/pickup-point-categories/${defaultCat!.id}`, capAAgain);
    assert.equal(deleteDefault.status, 400);

    const capBCreate = await call('POST', '/api/pickup-point-categories', capB, { name: '团长B分类' });
    assert.equal(capBCreate.status, 201);
    const capASeesB = await call('GET', '/api/pickup-point-categories', capAAgain);
    assert.equal(capASeesB.result.names.includes('团长B分类'), false);

    const stealAssign = await call('PUT', `/api/pickup-points/${pickupId}`, capAAgain, {
      categoryId: capBCreate.result.id,
    });
    assert.equal(stealAssign.status, 403);

    console.log('pickup-category smoke tests passed');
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
