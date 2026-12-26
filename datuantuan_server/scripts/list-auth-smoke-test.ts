import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildApp } from '../src/app.js';

process.env.ALLOW_DEV_LOGIN = 'true';
process.env.RATE_LIMIT_DISABLED = 'true';

type Json = Record<string, any>;

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-list-auth-'));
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
    assert.equal(r.status, 200, 'dev-login ' + userId);
    return String(r.result.token);
  };

  const hasSensitivePrice = (row: Json) =>
    Object.prototype.hasOwnProperty.call(row, 'cost_price_fen') ||
    Object.prototype.hasOwnProperty.call(row, 'min_price_fen');

  try {
    const capA = await login(9101);
    const capB = await login(9102);
    const member = await login(9304);
    const adminLogin = await call('POST', '/api/platform/auth/login', undefined, {
      username: 'platform_admin',
      password: 'admin123',
    });
    assert.equal(adminLogin.status, 200, JSON.stringify(adminLogin.body));
    const admin = String(adminLogin.result.token);

    const goodsA = await call('POST', '/api/goods', capA, { title: '团长A自建苹果', priceFen: 3990, stock: 20 });
    assert.equal(goodsA.status, 201);
    const goodsAId = Number(goodsA.result.id);
    db.run('UPDATE goods SET cost_price_fen = 1800, min_price_fen = 2990 WHERE id = ?', [goodsAId]);

    const goodsB = await call('POST', '/api/goods', capB, { title: '团长B自建橙子', priceFen: 4590, stock: 18 });
    assert.equal(goodsB.status, 201);
    const goodsBId = Number(goodsB.result.id);

    const pendingAct = await call('POST', '/api/activities', capA, { title: '团长A待审核团', goods: [{ goodsId: goodsAId, priceFen: 3990, stock: 20 }] });
    assert.equal(pendingAct.status, 201);
    const pendingActId = Number(pendingAct.result.id);
    db.run("UPDATE activities SET audit_status = 'pending' WHERE id = ?", [pendingActId]);

    const hiddenAct = await call('POST', '/api/activities', capA, { title: '团长A隐藏测评团', goods: [{ goodsId: goodsAId, priceFen: 3990, stock: 20 }] });
    assert.equal(hiddenAct.status, 201);
    const hiddenActId = Number(hiddenAct.result.id);
    db.run("UPDATE activities SET activity_type = 'evaluation', title = '团长A隐藏测评团（隐藏）' WHERE id = ?", [hiddenActId]);

    const draftAct = await call('POST', '/api/activities', capA, {
      title: '团长A草稿团',
      status: 0,
      goods: [{ goodsId: goodsAId, priceFen: 3990, stock: 20 }],
    });
    assert.equal(draftAct.status, 201);
    const draftActId = Number(draftAct.result.id);
    assert.equal(Number(draftAct.result.status), 0, '草稿活动创建后 status 应为 0');

    const schemaDraftAct = await call('POST', '/api/activities', capA, {
      title: '团长A草稿团-status3',
      status: 3,
      goods: [{ goodsId: goodsAId, priceFen: 3990, stock: 20 }],
    });
    assert.equal(schemaDraftAct.status, 201);
    const schemaDraftActId = Number(schemaDraftAct.result.id);

    const publicAct = await call('POST', '/api/activities', capA, { title: '团长A公开在售团', goods: [{ goodsId: goodsAId, priceFen: 3990, stock: 20 }] });
    assert.equal(publicAct.status, 201);
    const publicActId = Number(publicAct.result.id);

    const otherAct = await call('POST', '/api/activities', capB, { title: '团长B公开在售团', goods: [{ goodsId: goodsBId, priceFen: 4590, stock: 18 }] });
    assert.equal(otherAct.status, 201);
    const otherActId = Number(otherAct.result.id);

    const anonGoods = await call('GET', '/api/goods?page=1&pageSize=100');
    assert.equal(anonGoods.status, 200);
    const anonGoodsList = (anonGoods.result.list || []) as Json[];
    assert.ok(anonGoodsList.length > 0, '公开商品列表应仍可浏览');
    for (const row of anonGoodsList) {
      assert.equal(hasSensitivePrice(row), false, '未登录商品列表不得返回成本价或最低控价: ' + JSON.stringify(row));
      assert.equal(Object.prototype.hasOwnProperty.call(row, 'supplier_id'), false);
      assert.notEqual(row.source_type, 'platform_supply');
      assert.notEqual(row.source_type, 'supplier');
      assert.equal(Number(row.status), 1);
    }
    assert.equal(
      anonGoodsList.some((g) => Number(g.id) === 8101 || Number(g.id) === 8121),
      false,
      '总部货盘和供货商商品不得出现在公开/管理商品列表',
    );

    const anonGoodsDetail = await call('GET', '/api/goods/' + goodsAId);
    assert.equal(anonGoodsDetail.status, 200);
    assert.equal(hasSensitivePrice(anonGoodsDetail.result), false);

    const memberGoods = await call('GET', '/api/goods?page=1&pageSize=100', member);
    assert.equal(memberGoods.status, 200);
    for (const row of (memberGoods.result.list || []) as Json[]) {
      assert.equal(hasSensitivePrice(row), false);
    }

    const capAGoods = await call('GET', '/api/goods?page=1&pageSize=100', capA);
    assert.equal(capAGoods.status, 200);
    const capAGoodsIds = ((capAGoods.result.list || []) as Json[]).map((g) => Number(g.id));
    assert.ok(capAGoodsIds.includes(goodsAId), '团长A应看到自己的商品');
    assert.equal(capAGoodsIds.includes(goodsBId), false, '团长A不得看到团长B的管理商品');
    assert.equal(capAGoodsIds.includes(8101), false, '团长管理列表不得混入总部货盘');
    for (const row of (capAGoods.result.list || []) as Json[]) {
      assert.equal(Number(row.captain_id), 9101);
      assert.equal(Object.prototype.hasOwnProperty.call(row, 'cost_price_fen'), false, '团长管理列表不得返回成本价');
    }

    const capBGoods = await call('GET', '/api/goods?page=1&pageSize=100', capB);
    const capBGoodsIds = ((capBGoods.result.list || []) as Json[]).map((g) => Number(g.id));
    assert.ok(capBGoodsIds.includes(goodsBId));
    assert.equal(capBGoodsIds.includes(goodsAId), false, '团长B不得看到团长A的管理商品');

    const anonActs = await call('GET', '/api/activities?page=1&pageSize=100');
    assert.equal(anonActs.status, 200);
    const anonActList = (anonActs.result.list || []) as Json[];
    const anonActIds = anonActList.map((a) => Number(a.id));
    assert.ok(anonActIds.includes(publicActId), '公开列表应包含已审核在售团');
    assert.equal(anonActIds.includes(pendingActId), false, '待审核团不得出现在公开列表');
    assert.equal(anonActIds.includes(hiddenActId), false, '隐藏团不得出现在公开列表');
    assert.equal(anonActIds.includes(draftActId), false, '未登录列表不得包含草稿团');
    assert.equal(anonActIds.includes(schemaDraftActId), false, '未登录列表不得包含 status=3 草稿团');
    assert.equal(anonActIds.includes(8209), false, '种子待审核团不得出现在公开列表');
    assert.equal(anonActIds.includes(8205), false, '种子隐藏团不得出现在公开列表');
    for (const row of anonActList) {
      assert.notEqual(String(row.audit_status || 'approved'), 'pending');
      assert.equal(String(row.title || '').includes('隐藏'), false);
      assert.notEqual(Number(row.status), 0, '未登录列表不得返回草稿状态活动');
      assert.notEqual(Number(row.status), 3, '未登录列表不得返回草稿状态活动');
    }

    const pendingDetail = await call('GET', '/api/activities/' + pendingActId);
    assert.equal(pendingDetail.status, 404);
    const hiddenDetail = await call('GET', '/api/activities/' + hiddenActId);
    assert.equal(hiddenDetail.status, 404);
    const anonDraftDetail = await call('GET', '/api/activities/' + draftActId);
    assert.equal(anonDraftDetail.status, 404, '未登录不得查看草稿详情');
    const anonSchemaDraftDetail = await call('GET', '/api/activities/' + schemaDraftActId);
    assert.equal(anonSchemaDraftDetail.status, 404, '未登录不得查看 status=3 草稿详情');

    const memberActs = await call('GET', '/api/activities?page=1&pageSize=100', member);
    assert.equal(memberActs.status, 200);
    const memberActIds = ((memberActs.result.list || []) as Json[]).map((a) => Number(a.id));
    assert.ok(memberActIds.includes(publicActId), '团员列表应包含已审核在售团');
    assert.equal(memberActIds.includes(draftActId), false, '团员列表不得包含草稿团');
    assert.equal(memberActIds.includes(schemaDraftActId), false, '团员列表不得包含 status=3 草稿团');
    const memberDraftDetail = await call('GET', '/api/activities/' + draftActId, member);
    assert.equal(memberDraftDetail.status, 404, '团员不得查看草稿详情');
    const memberSchemaDraftDetail = await call('GET', '/api/activities/' + schemaDraftActId, member);
    assert.equal(memberSchemaDraftDetail.status, 404, '团员不得查看 status=3 草稿详情');

    const capAActs = await call('GET', '/api/activities?page=1&pageSize=100', capA);
    assert.equal(capAActs.status, 200);
    const capAActIds = ((capAActs.result.list || []) as Json[]).map((a) => Number(a.id));
    assert.ok(capAActIds.includes(publicActId));
    assert.ok(capAActIds.includes(pendingActId), '团长管理列表应能看到自己的待审核团');
    assert.ok(capAActIds.includes(hiddenActId), '团长管理列表应能看到自己的隐藏团');
    assert.ok(capAActIds.includes(draftActId), '所属团长应能看到自己的草稿团');
    assert.ok(capAActIds.includes(schemaDraftActId), '所属团长应能看到自己的 status=3 草稿团');
    assert.equal(capAActIds.includes(otherActId), false, '团长A不得看到团长B的管理团购');
    for (const row of (capAActs.result.list || []) as Json[]) {
      assert.equal(Number(row.captain_id), 9101);
    }
    const capADraftDetail = await call('GET', '/api/activities/' + draftActId, capA);
    assert.equal(capADraftDetail.status, 200, '所属团长应能查看自己的草稿详情');
    assert.equal(Number(capADraftDetail.result.id), draftActId);
    assert.equal(Number(capADraftDetail.result.status), 0);
    const capASchemaDraftDetail = await call('GET', '/api/activities/' + schemaDraftActId, capA);
    assert.equal(capASchemaDraftDetail.status, 200, '所属团长应能查看自己的 status=3 草稿详情');

    const capBActs = await call('GET', '/api/activities?page=1&pageSize=100', capB);
    const capBActIds = ((capBActs.result.list || []) as Json[]).map((a) => Number(a.id));
    assert.ok(capBActIds.includes(otherActId));
    assert.equal(capBActIds.includes(publicActId), false, '团长B不得看到团长A的管理团购');
    assert.equal(capBActIds.includes(draftActId), false, '团长B不得看到团长A的草稿团');
    const capBDraftDetail = await call('GET', '/api/activities/' + draftActId, capB);
    assert.equal(capBDraftDetail.status, 404, '团长B不得查看团长A的草稿详情');

    const anonCatalog = await call('GET', '/api/goods/catalog?page=1&pageSize=100');
    assert.equal(anonCatalog.status, 401);

    const memberCatalog = await call('GET', '/api/goods/catalog?page=1&pageSize=100', member);
    assert.equal(memberCatalog.status, 403);

    const catalog = await call('GET', '/api/goods/catalog?page=1&pageSize=100', capA);
    assert.equal(catalog.status, 200, JSON.stringify(catalog.body));
    const catalogList = (catalog.result.list || []) as Json[];
    assert.ok(catalogList.length > 0, '选品列表应返回总部货盘或供货商商品');
    assert.ok(catalogList.some((g) => Number(g.id) === 8101 || g.source_type === 'platform_supply'));
    for (const row of catalogList) {
      assert.equal(Object.prototype.hasOwnProperty.call(row, 'cost_price_fen'), false, '选品列表不得返回成本价');
      assert.ok(row.source_type === 'platform_supply' || row.source_type === 'supplier');
    }

    const adminGoods = await call('GET', '/api/goods?page=1&pageSize=100', admin);
    assert.equal(adminGoods.status, 200, JSON.stringify(adminGoods.body));
    const adminGoodsIds = ((adminGoods.result.list || []) as Json[]).map((g) => Number(g.id));
    assert.ok(adminGoodsIds.includes(goodsAId) && adminGoodsIds.includes(goodsBId), '平台管理员可看全部管理商品');

    console.log('list-auth smoke tests passed');
  } finally {
    await app.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
