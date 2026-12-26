import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildApp } from '../src/app.js';

process.env.ALLOW_DEV_LOGIN = 'true';
process.env.RATE_LIMIT_DISABLED = 'true';

type Json = Record<string, any>;

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-member-remark-'));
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

  const login = async (userId: number) => {
    const r = await call('POST', '/api/auth/dev-login', undefined, { userId });
    assert.equal(r.status, 200, 'dev-login ' + userId);
    return String(r.result.token);
  };

  try {
    db.run(`INSERT OR IGNORE INTO users (id, openid, role, nickname, phone) VALUES
      (501, 'remark_cap_a', 'captain', '团长A', '13800000501'),
      (502, 'remark_cap_b', 'captain', '团长B', '13800000502'),
      (601, 'remark_buyer_a', 'member', '买家A', '13800000601'),
      (602, 'remark_buyer_b', 'member', '买家B', '13800000602'),
      (603, 'remark_buyer_shared', 'member', '共享团员', '13800000603'),
      (9001, 'remark_admin', 'admin', '平台超管', '13800009001')`);
    db.run(`INSERT OR IGNORE INTO captain_follows (follower_id, captain_id, visit_count) VALUES
      (601, 501, 1),
      (602, 502, 1),
      (603, 501, 1),
      (603, 502, 1)`);

    const capA = await login(501);
    const capB = await login(502);
    const buyerA = await login(601);
    const admin = await login(9001);

    const anon = await call('PUT', '/api/members/601/remark', undefined, { remark: '未登录' });
    assert.equal(anon.status, 401);

    const buyerWrite = await call('PUT', '/api/members/601/remark', buyerA, { remark: '买家越权' });
    assert.equal(buyerWrite.status, 403);

    const adminWrite = await call('PUT', '/api/members/601/remark', admin, { remark: '超管代写' });
    assert.equal(adminWrite.status, 403);

    const crossWrite = await call('PUT', '/api/members/601/remark', capB, { remark: '跨团备注' });
    assert.equal(crossWrite.status, 403);

    const missing = await call('PUT', '/api/members/6999/remark', capA, { remark: '不存在' });
    assert.equal(missing.status, 404);

    const badId = await call('PUT', '/api/members/abc/remark', capA, { remark: '非法ID' });
    assert.equal(badId.status, 400);

    const missingBody = await call('PUT', '/api/members/601/remark', capA, {});
    assert.equal(missingBody.status, 400);

    const tooLong = await call('PUT', '/api/members/601/remark', capA, { remark: '一二三四五六七八九十一二三四五六七八九十一二三四五六七八九十一二三四五六七八九十一二三四五六七八九十X' });
    assert.equal(tooLong.status, 400);

    const saved = await call('PUT', '/api/members/601/remark', capA, { remark: '  老顾客爱吃草莓  ' });
    assert.equal(saved.status, 200, JSON.stringify(saved.body));
    assert.equal(saved.result.remark, '老顾客爱吃草莓');

    const listA = await call('GET', '/api/members?page=1&pageSize=100', capA);
    assert.equal(listA.status, 200, JSON.stringify(listA.body));
    const rowA = ((listA.result.list || []) as Json[]).find((row) => Number(row.id) === 601);
    assert.ok(rowA, '团长A应能看到自己的团员');
    assert.equal(rowA.remark, '老顾客爱吃草莓');

    const detailA = await call('GET', '/api/members/601', capA);
    assert.equal(detailA.status, 200, JSON.stringify(detailA.body));
    assert.equal(detailA.result.remark, '老顾客爱吃草莓');

    const keywordHit = await call('GET', '/api/members?keyword=' + encodeURIComponent('爱吃草莓'), capA);
    assert.equal(keywordHit.status, 200);
    assert.equal(((keywordHit.result.list || []) as Json[]).some((row) => Number(row.id) === 601), true);

    const listB = await call('GET', '/api/members?page=1&pageSize=100', capB);
    assert.equal(listB.status, 200);
    const sharedOnB = ((listB.result.list || []) as Json[]).find((row) => Number(row.id) === 603);
    assert.ok(sharedOnB, '共享团员应出现在团长B列表');
    assert.equal(sharedOnB.remark, '');
    assert.equal(((listB.result.list || []) as Json[]).some((row) => Number(row.id) === 601), false);

    const sharedWriteB = await call('POST', '/api/members/603/remark', capB, { remark: 'B团备注' });
    assert.equal(sharedWriteB.status, 200, JSON.stringify(sharedWriteB.body));
    const sharedWriteA = await call('PUT', '/api/members/603/remark', capA, { remark: 'A团备注' });
    assert.equal(sharedWriteA.status, 200, JSON.stringify(sharedWriteA.body));

    const detailSharedA = await call('GET', '/api/members/603', capA);
    const detailSharedB = await call('GET', '/api/members/603', capB);
    assert.equal(detailSharedA.result.remark, 'A团备注');
    assert.equal(detailSharedB.result.remark, 'B团备注');

    await app.close();
    ({ app, db } = await buildApp({ dbPath, uploadsDir, logger: false }));
    const capAReload = await login(501);
    const persisted = await call('GET', '/api/members/601', capAReload);
    assert.equal(persisted.status, 200, JSON.stringify(persisted.body));
    assert.equal(persisted.result.remark, '老顾客爱吃草莓');
    const persistedList = await call('GET', '/api/members?page=1&pageSize=100', capAReload);
    const persistedRow = ((persistedList.result.list || []) as Json[]).find((row) => Number(row.id) === 601);
    assert.equal(persistedRow?.remark, '老顾客爱吃草莓');

    const cleared = await call('PUT', '/api/members/601/remark', capAReload, { remark: '   ' });
    assert.equal(cleared.status, 200, JSON.stringify(cleared.body));
    assert.equal(cleared.result.remark, '');
    const afterClear = await call('GET', '/api/members/601', capAReload);
    assert.equal(afterClear.result.remark, '');

    console.log('member-remark smoke tests passed');
  } finally {
    await app.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
