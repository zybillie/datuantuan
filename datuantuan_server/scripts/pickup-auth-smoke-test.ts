import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildApp } from '../src/app.js';

process.env.ALLOW_DEV_LOGIN = 'true';
process.env.RATE_LIMIT_DISABLED = 'true';

type Json = Record<string, any>;

const MANAGEMENT_FIELDS = ['captainId', 'status', 'createdAt', 'updatedAt'] as const;

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-pickup-auth-'));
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

  const login = async (payload: Record<string, unknown>) => {
    const r = await call('POST', '/api/auth/dev-login', undefined, payload);
    assert.equal(r.status, 200, 'dev-login ' + JSON.stringify(payload));
    return String(r.result.token);
  };

  const hasManagementField = (row: Json) =>
    MANAGEMENT_FIELDS.some((field) => Object.prototype.hasOwnProperty.call(row, field));

  try {
    db.run(
      `INSERT INTO users (id, openid, role, nickname, phone, real_name, shop_name)
       VALUES (4, 'captain_seed_openid_004', 'captain', '第二团长', '13800138004', '第二团长', '第二精选店')`,
    );

    const capA = await login({ phone: '13800138000' });
    const capB = await login({ userId: 4 });
    const member = await login({ role: 'member' });

    const anonManage = await call('GET', '/api/pickup-points');
    assert.equal(anonManage.status, 401, '未登录不得默认拿到团长管理自提点');
    assert.equal(anonManage.result, null);

    const memberManage = await call('GET', '/api/pickup-points', member);
    assert.equal(memberManage.status, 403, '团员不得读取团长管理自提点');

    const publicList = await call('GET', '/api/pickup-points?captainId=1');
    assert.equal(publicList.status, 200);
    assert.equal(Number(publicList.result.captainId), 1);
    assert.ok(Number(publicList.result.total) >= 2);
    for (const row of (publicList.result.list || []) as Json[]) {
      assert.equal(hasManagementField(row), false, '公开自提点不得返回管理字段: ' + JSON.stringify(row));
      assert.ok(row.id);
      assert.ok(row.name);
      assert.ok(row.address);
    }

    const memberPublic = await call('GET', '/api/pickup-points?captainId=1', member);
    assert.equal(memberPublic.status, 200);
    for (const row of (memberPublic.result.list || []) as Json[]) {
      assert.equal(hasManagementField(row), false);
    }

    const capAList = await call('GET', '/api/pickup-points', capA);
    assert.equal(capAList.status, 200);
    assert.equal(Number(capAList.result.captainId), 1);
    assert.ok(Number(capAList.result.total) >= 2);
    const capAIds = ((capAList.result.list || []) as Json[]).map((row) => Number(row.id));
    for (const row of (capAList.result.list || []) as Json[]) {
      assert.equal(Number(row.captainId), 1);
      assert.equal(hasManagementField(row), true);
    }

    const capAOther = await call('GET', '/api/pickup-points?captainId=4', capA);
    assert.equal(capAOther.status, 403, '团长不得读取其他团长的管理自提点');

    const createdB = await call('POST', '/api/pickup-points', capB, {
      name: '第二团长自提点',
      contactName: '李店长',
      contactPhone: '13800138004',
      address: '测试路二号',
    });
    assert.equal(createdB.status, 201, JSON.stringify(createdB.body));
    const pointBId = Number(createdB.result.id);
    assert.equal(Number(createdB.result.captainId), 4);

    const capBList = await call('GET', '/api/pickup-points', capB);
    assert.equal(capBList.status, 200);
    const capBIds = ((capBList.result.list || []) as Json[]).map((row) => Number(row.id));
    assert.ok(capBIds.includes(pointBId), '团长B应看到自己的自提点');
    for (const id of capAIds) {
      assert.equal(capBIds.includes(id), false, '团长B不得看到团长A的管理自提点');
    }

    const capAAfterB = await call('GET', '/api/pickup-points', capA);
    const capAIdsAfterB = ((capAAfterB.result.list || []) as Json[]).map((row) => Number(row.id));
    assert.equal(capAIdsAfterB.includes(pointBId), false, '团长A不得看到团长B的管理自提点');

    const memberCreate = await call('POST', '/api/pickup-points', member, {
      name: '团员越权自提点',
      address: '测试路1号',
    });
    assert.equal(memberCreate.status, 403);

    const anonCreate = await call('POST', '/api/pickup-points', undefined, {
      name: '未登录自提点',
      address: '测试路0号',
    });
    assert.equal(anonCreate.status, 401);

    const crossUpdate = await call('PUT', '/api/pickup-points/' + pointBId, capA, { name: '越权修改' });
    assert.equal(crossUpdate.status, 404);

    const crossDelete = await call('DELETE', '/api/pickup-points/' + pointBId, capA);
    assert.equal(crossDelete.status, 404);

    const ownUpdate = await call('PUT', '/api/pickup-points/' + pointBId, capB, { businessHours: '10:00-20:00' });
    assert.equal(ownUpdate.status, 200);
    assert.equal(ownUpdate.result.businessHours, '10:00-20:00');

    const disabled = await call('PUT', '/api/pickup-points/' + pointBId, capB, { status: 0 });
    assert.equal(disabled.status, 200);
    const publicAfterDisable = await call('GET', '/api/pickup-points?captainId=4');
    assert.equal(
      ((publicAfterDisable.result.list || []) as Json[]).some((row) => Number(row.id) === pointBId),
      false,
      '公开列表不得返回已停用自提点',
    );
    const manageAfterDisable = await call('GET', '/api/pickup-points', capB);
    assert.equal(
      ((manageAfterDisable.result.list || []) as Json[]).some((row) => Number(row.id) === pointBId),
      true,
      '团长管理列表应仍能看到自己的停用自提点',
    );

    const invalidToken = await call('GET', '/api/pickup-points', 'not-a-valid-token');
    assert.equal(invalidToken.status, 401);

    console.log('pickup-auth smoke tests passed');
  } finally {
    await app.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
