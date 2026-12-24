import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildApp } from '../src/app.js';

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-smoke-'));
  const dbPath = path.join(tmpDir, 'test.sqlite');
  const { app, db } = await buildApp({ dbPath, logger: false });

  try {
    // 1. Health & category seed verification
    const healthRes = await app.inject({ method: 'GET', url: '/api/health' });
    assert.equal(healthRes.statusCode, 200);
    const health = healthRes.json();
    assert.equal(health.success, true);
    assert.equal(health.result.wxAppId, 'wxe46b7dae5491c7ee');
    assert.equal(health.result.counts.pcCategories, 111);
    assert.equal(health.result.counts.supplierCategories, 25);

    // 2. KTT-compatible category APIs
    const l1Res = await app.inject({
      method: 'POST',
      url: '/api/ktt_group/group_query/category/query_goods_first_level_category_list',
      payload: {},
    });
    assert.equal(l1Res.json().result.category_list.length, 102);

    const subRes = await app.inject({
      method: 'POST',
      url: '/api/ktt_group/group_query/category/query_goods_sub_category_by_parent_id',
      payload: { parent_id: 239 },
    });
    assert.ok(subRes.json().result.category_list.length >= 2);

    const searchRes = await app.inject({
      method: 'POST',
      url: '/api/ktt_group/group_query/category/query_goods_category_search',
      payload: { keyword: '衬衫' },
    });
    assert.ok(searchRes.json().result.cat_info_v2_lists.length >= 1);

    const supCatRes = await app.inject({
      method: 'POST',
      url: '/api/purchase/goods/library/supplier/query_cat_list',
      payload: {},
    });
    assert.equal(supCatRes.json().result.category_list.length, 25);

    const libCatRes = await app.inject({
      method: 'GET',
      url: '/api/ktt_group/goods_library/category/query',
    });
    assert.equal(libCatRes.json().result.category_name_list.length, 6);

    // 3. Auth guard & dev login
    const unauthRes = await app.inject({ method: 'GET', url: '/api/auth/me' });
    assert.equal(unauthRes.statusCode, 401);

    const wxMissingCode = await app.inject({ method: 'POST', url: '/api/auth/wx-login', payload: {} });
    assert.equal(wxMissingCode.statusCode, 400);

    const loginRes = await app.inject({
      method: 'POST',
      url: '/api/auth/dev-login',
      payload: { phone: '13800138000' },
    });
    assert.equal(loginRes.statusCode, 200);
    const token = loginRes.json().result.token;
    assert.ok(token);
    const authHeaders = { authorization: `Bearer ${token}` };

    const meRes = await app.inject({ method: 'GET', url: '/api/auth/me', headers: authHeaders });
    assert.equal(meRes.statusCode, 200);
    assert.equal(meRes.json().result.realName, '尹祥');

    // 4. Goods CRUD + write-then-read
    const createGoodsRes = await app.inject({
      method: 'POST',
      url: '/api/goods',
      headers: authHeaders,
      payload: {
        title: '烟台红富士苹果 5斤',
        platformCategoryId: 423,
        platformCategoryPath: '男装 > 衬衫 > 衬衫',
        priceFen: 3990,
        stock: 20,
      },
    });
    assert.equal(createGoodsRes.statusCode, 201);
    const newGoodsId = createGoodsRes.json().result.id;

    const getGoodsRes = await app.inject({ method: 'GET', url: `/api/goods/${newGoodsId}` });
    assert.equal(getGoodsRes.statusCode, 200);
    assert.equal(getGoodsRes.json().result.title, '烟台红富士苹果 5斤');

    // 5. Activity create + read
    const createActRes = await app.inject({
      method: 'POST',
      url: '/api/activities',
      headers: authHeaders,
      payload: {
        title: '周末产地直发团',
        goods: [{ goodsId: newGoodsId, priceFen: 3990, stock: 20 }],
      },
    });
    assert.equal(createActRes.statusCode, 201);
    const newActId = createActRes.json().result.id;

    // 6. Order create -> decrements stock & credits wallet ledger
    const createOrderRes = await app.inject({
      method: 'POST',
      url: '/api/orders',
      headers: authHeaders,
      payload: {
        activityId: newActId,
        receiverName: '林小满',
        receiverPhone: '13900139001',
        receiverAddress: '上海市浦东新区张江路88号',
        items: [{ goodsId: newGoodsId, quantity: 2 }],
      },
    });
    assert.equal(createOrderRes.statusCode, 201);
    assert.equal(createOrderRes.json().result.total_amount_fen, 7980);

    const goodsAfterOrder = await app.inject({ method: 'GET', url: `/api/goods/${newGoodsId}` });
    assert.equal(goodsAfterOrder.json().result.stock, 18);

    // 7. Members list
    const membersRes = await app.inject({ method: 'GET', url: '/api/members', headers: authHeaders });
    assert.equal(membersRes.statusCode, 200);
    assert.ok(membersRes.json().result.total >= 2);

    // 8. Finance summary + withdraw + balance deduction
    const finBefore = await app.inject({ method: 'GET', url: '/api/finance/summary', headers: authHeaders });
    assert.equal(finBefore.statusCode, 200);
    const balBefore = finBefore.json().result.availableBalanceFen;
    assert.equal(balBefore, 198 + 7980);

    const wdRes = await app.inject({
      method: 'POST',
      url: '/api/finance/withdraw',
      headers: authHeaders,
      payload: { amountFen: 100 },
    });
    assert.equal(wdRes.statusCode, 201);
    assert.equal(wdRes.json().result.availableBalanceFen, balBefore - 100);

    console.log('ALL SMOKE TESTS PASSED (health, 5 category APIs, auth, goods CRUD, activities, orders, members, finance/withdraw)');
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
