import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildApp } from '../src/app.js';

process.env.ALLOW_DEV_LOGIN = 'true';
process.env.RATE_LIMIT_DISABLED = 'true';

type Json = Record<string, any>;

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-supplier-goods-role-'));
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
      (501, 'cap_role_openid', 'captain', '团长角色', '13800000501'),
      (601, 'member_role_openid', 'member', '团员角色', '13800000601'),
      (9401, 'sup_role_a', 'supplier', '供货商A', '13700009401'),
      (9402, 'sup_role_b', 'supplier', '供货商B', '13700009402'),
      (9001, 'admin_role_openid', 'admin', '平台超管', '13800009001')`);

    const captain = await login(501);
    const member = await login(601);
    const supplierA = await login(9401);
    const supplierB = await login(9402);
    const admin = await login(9001);

    const unauth = await call('GET', '/api/supplier/goods');
    assert.equal(unauth.status, 401);

    for (const token of [captain, member]) {
      const list = await call('GET', '/api/supplier/goods', token);
      assert.equal(list.status, 403, 'non-supplier list must be 403');
      assert.equal(list.body.error_code, 40302);

      const create = await call('POST', '/api/supplier/goods', token, {
        title: '越权写入供应商商品',
        supplyPriceFen: 1500,
        stock: 8,
      });
      assert.equal(create.status, 403, 'non-supplier create must be 403');
      assert.equal(create.body.error_code, 40302);
    }

    const created = await call('POST', '/api/supplier/goods', supplierA, {
      title: '供货商A自有货',
      supplyPriceFen: 1800,
      retailPriceFen: 2600,
      stock: 20,
    });
    assert.equal(created.status, 201, JSON.stringify(created.body));
    const goodsId = Number(created.result.id);
    assert.equal(Number(created.result.supplier_id), 9401);

    const captainDetail = await call('GET', '/api/supplier/goods/' + goodsId, captain);
    assert.equal(captainDetail.status, 403);
    const captainPut = await call('PUT', '/api/supplier/goods/' + goodsId, captain, { stock: 1 });
    assert.equal(captainPut.status, 403);

    const listA = await call('GET', '/api/supplier/goods', supplierA);
    assert.equal(listA.status, 200);
    assert.equal(
      ((listA.result.list || []) as Json[]).some((g) => Number(g.id) === goodsId),
      true,
      '供货商A应看到自己的商品',
    );

    const detailA = await call('GET', '/api/supplier/goods/' + goodsId, supplierA);
    assert.equal(detailA.status, 200);
    assert.equal(detailA.result.title, '供货商A自有货');

    const updateA = await call('PUT', '/api/supplier/goods/' + goodsId, supplierA, { stock: 16 });
    assert.equal(updateA.status, 200);
    assert.equal(Number(updateA.result.stock), 16);

    const selfAudit = await call('PUT', '/api/supplier/goods/' + goodsId, supplierA, { auditStatus: 2 });
    assert.equal(selfAudit.status, 403);

    const listB = await call('GET', '/api/supplier/goods', supplierB);
    assert.equal(listB.status, 200);
    assert.equal(
      ((listB.result.list || []) as Json[]).some((g) => Number(g.id) === goodsId),
      false,
      '供货商B不得看到供货商A的商品',
    );

    const detailB = await call('GET', '/api/supplier/goods/' + goodsId, supplierB);
    assert.equal(detailB.status, 403);
    assert.equal(detailB.body.error_code, 40303);

    const updateB = await call('PUT', '/api/supplier/goods/' + goodsId, supplierB, { stock: 1 });
    assert.equal(updateB.status, 403);
    assert.equal(updateB.body.error_code, 40303);

    const createdB = await call('POST', '/api/supplier/goods', supplierB, {
      title: '供货商B自有货',
      supplyPriceFen: 2200,
      stock: 9,
    });
    assert.equal(createdB.status, 201);
    assert.equal(Number(createdB.result.supplier_id), 9402);

    const adminAudit = await call('PUT', '/api/supplier/goods/' + goodsId, admin, { auditStatus: 2 });
    assert.equal(adminAudit.status, 200, JSON.stringify(adminAudit.body));
    assert.equal(Number(adminAudit.result.audit_status), 2);

    const adminList = await call('GET', '/api/supplier/goods', admin);
    assert.equal(adminList.status, 200);
    const adminIds = ((adminList.result.list || []) as Json[]).map((g) => Number(g.id));
    assert.ok(adminIds.includes(goodsId) && adminIds.includes(Number(createdB.result.id)));

    const leftover = db.get<{ stock: number; supplier_id: number }>(
      'SELECT stock, supplier_id FROM supplier_goods WHERE id = ?',
      [goodsId],
    );
    assert.equal(Number(leftover?.stock), 16);
    assert.equal(Number(leftover?.supplier_id), 9401);

    console.log('supplier-goods-role smoke tests passed');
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
