import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildApp } from '../src/app.js';

// 既有回归冒烟基于原始种子基线运行；平台端 v1 演示数据由 scripts/platform-smoke-test.ts 单独覆盖
process.env.PLATFORM_DEMO_SEED = 'false';

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-smoke-'));
  const dbPath = path.join(tmpDir, 'test.sqlite');
  const uploadsDir = path.join(tmpDir, 'uploads');
  const { app, db } = await buildApp({ dbPath, uploadsDir, logger: false });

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
    const firstSupplierCatId = supCatRes.json().result.category_list[0].category_id;

    const libCatUnauthRes = await app.inject({
      method: 'GET',
      url: '/api/ktt_group/goods_library/category/query',
    });
    assert.equal(libCatUnauthRes.statusCode, 401);
    const libCatRestUnauthRes = await app.inject({
      method: 'GET',
      url: '/api/goods-library/categories',
    });
    assert.equal(libCatRestUnauthRes.statusCode, 401);

    // 3. Auth guard & dev login
    const unauthRes = await app.inject({ method: 'GET', url: '/api/auth/me' });
    assert.equal(unauthRes.statusCode, 401);
    const unauthStats = await app.inject({ method: 'GET', url: '/api/stats/overview' });
    assert.equal(unauthStats.statusCode, 401);
    const unauthSup = await app.inject({ method: 'GET', url: '/api/supplier/goods' });
    assert.equal(unauthSup.statusCode, 401);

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

    const libCatRes = await app.inject({
      method: 'GET',
      url: '/api/ktt_group/goods_library/category/query',
      headers: authHeaders,
    });
    assert.equal(libCatRes.statusCode, 200);
    assert.equal(libCatRes.json().result.category_name_list.length, 6);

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
    const orderId1 = createOrderRes.json().result.id;
    assert.equal(createOrderRes.json().result.total_amount_fen, 7980);

    const goodsAfterOrder = await app.inject({ method: 'GET', url: `/api/goods/${newGoodsId}` });
    assert.equal(goodsAfterOrder.json().result.stock, 18);

    // 7. Members list
    const membersRes = await app.inject({ method: 'GET', url: '/api/members', headers: authHeaders });
    assert.equal(membersRes.statusCode, 200);
    assert.ok(membersRes.json().result.total >= 2);

    // 8. Finance summary + withdraw + balance deduction
    // 冻结账期默认开启：支付后收入冻结，确认收货解冻后才进入可提现余额
    {
      const frozenSummary = await app.inject({ method: 'GET', url: '/api/finance/summary', headers: authHeaders });
      assert.equal(frozenSummary.json().result.availableBalanceFen, 198);
      assert.equal(frozenSummary.json().result.frozen_balance_fen, 7980);
      const receipt = await app.inject({ method: 'POST', url: `/api/orders/${orderId1}/confirm-receipt`, headers: authHeaders });
      assert.equal(receipt.statusCode, 200, JSON.stringify(receipt.json()));
    }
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
    const balAfterWithdraw = wdRes.json().result.availableBalanceFen;
    assert.equal(balAfterWithdraw, balBefore - 100);

    // 9. PC Ops: Batch ship
    const batchShipRes = await app.inject({
      method: 'POST',
      url: '/api/orders/batch-ship',
      headers: authHeaders,
      payload: {
        items: [
          { orderId: orderId1, expressCompany: '顺丰速运', expressNo: 'SF1000000001' },
          { orderId: 999999, expressCompany: '顺丰速运', expressNo: 'SF9999999999' },
        ],
      },
    });
    assert.equal(batchShipRes.statusCode, 200);
    assert.equal(batchShipRes.json().result.succeededCount, 1);
    assert.equal(batchShipRes.json().result.failedCount, 1);

    const orderAfterShip = await app.inject({
      method: 'GET',
      url: `/api/orders/${orderId1}`,
      headers: authHeaders,
    });
    assert.equal(orderAfterShip.json().result.status, 30);
    assert.equal(orderAfterShip.json().result.express_no, 'SF1000000001');

    // 10. PC Ops: After-sales create + duplicate guard + approve (wallet deduct & order refund update)
    const createAsRes = await app.inject({
      method: 'POST',
      url: '/api/after-sales',
      headers: authHeaders,
      payload: {
        orderId: orderId1,
        type: 1,
        reason: '果品轻微磕碰申请部分退款',
        amountFen: 500,
      },
    });
    assert.equal(createAsRes.statusCode, 201);
    const asId1 = createAsRes.json().result.id;

    const dupAsRes = await app.inject({
      method: 'POST',
      url: '/api/after-sales',
      headers: authHeaders,
      payload: { orderId: orderId1, type: 1, reason: '重复申请', amountFen: 500 },
    });
    assert.equal(dupAsRes.statusCode, 409);

    const listAsRes = await app.inject({
      method: 'GET',
      url: `/api/after-sales?orderId=${orderId1}`,
      headers: authHeaders,
    });
    assert.equal(listAsRes.statusCode, 200);
    assert.equal(listAsRes.json().result.total, 1);

    const approveAsRes = await app.inject({
      method: 'PUT',
      url: `/api/after-sales/${asId1}/review`,
      headers: authHeaders,
      payload: { action: 'approve', remark: '核实同意退款5元' },
    });
    assert.equal(approveAsRes.statusCode, 200);
    assert.equal(approveAsRes.json().result.afterSale.status, 4);
    assert.equal(approveAsRes.json().result.order.refund_amount_fen, 500);
    assert.equal(approveAsRes.json().result.walletBalanceAfterFen, balAfterWithdraw - 500);

    // 11. PC Ops: Stats overview real aggregation
    const statsRes = await app.inject({
      method: 'GET',
      url: '/api/stats/overview',
      headers: authHeaders,
    });
    assert.equal(statsRes.statusCode, 200);
    const stats = statsRes.json().result;
    assert.equal(stats.orders.totalOrders, 1);
    assert.equal(stats.orders.shippedCount, 1);
    assert.equal(stats.orders.gmvFen, 7980);
    assert.equal(stats.orders.refundAmountFen, 500);
    assert.equal(stats.orders.netRevenueFen, 7480);
    assert.equal(stats.finance.refundDeductFen, 500);
    assert.equal(stats.afterSales.completedCount, 1);
    assert.ok(stats.topGoods.length >= 1);

    // 12. Supplier Goods CRUD + category check + audit status update
    const badCatSupRes = await app.inject({
      method: 'POST',
      url: '/api/supplier/goods',
      headers: authHeaders,
      payload: { categoryId: 99999999, title: '非法品类测试', supplyPriceFen: 1000 },
    });
    assert.equal(badCatSupRes.statusCode, 400);

    const createSupGoodsRes = await app.inject({
      method: 'POST',
      url: '/api/supplier/goods',
      headers: authHeaders,
      payload: {
        categoryId: firstSupplierCatId,
        title: '产地直供丹东红颜草莓 3斤',
        supplyPriceFen: 4800,
        retailPriceFen: 6800,
        stock: 150,
        properties: [{ key: '产地', value: '辽宁丹东' }],
      },
    });
    assert.equal(createSupGoodsRes.statusCode, 201);
    const supGoodsId = createSupGoodsRes.json().result.id;
    assert.equal(createSupGoodsRes.json().result.audit_status, 1);

    const selfAuditRes = await app.inject({
      method: 'PUT',
      url: `/api/supplier/goods/${supGoodsId}`,
      headers: authHeaders,
      payload: { auditStatus: 2, stock: 120 },
    });
    assert.equal(selfAuditRes.statusCode, 403);
    db.run("INSERT OR IGNORE INTO users (id, openid, role, nickname) VALUES (9001, 'admin_smoke', 'admin', '平台测试管理员')");
    const adminLoginRes = await app.inject({
      method: 'POST',
      url: '/api/auth/dev-login',
      payload: { userId: 9001 },
    });
    assert.equal(adminLoginRes.statusCode, 200);
    const adminHeaders = { authorization: `Bearer ${adminLoginRes.json().result.token}` };
    const updateSupGoodsRes = await app.inject({
      method: 'PUT',
      url: `/api/supplier/goods/${supGoodsId}`,
      headers: adminHeaders,
      payload: { auditStatus: 2, stock: 120 },
    });
    assert.equal(updateSupGoodsRes.statusCode, 200);
    assert.equal(updateSupGoodsRes.json().result.audit_status, 2);
    assert.equal(updateSupGoodsRes.json().result.stock, 120);

    const listSupGoodsRes = await app.inject({
      method: 'GET',
      url: '/api/supplier/goods?auditStatus=2',
      headers: authHeaders,
    });
    assert.equal(listSupGoodsRes.statusCode, 200);
    assert.equal(listSupGoodsRes.json().result.total, 1);

    // 13. Supplier Settlements auto-aggregate + settle lifecycle
    db.run("INSERT OR IGNORE INTO users (id, openid, role, nickname, phone) VALUES (9401, 'supplier_smoke', 'supplier', '冒烟供货商', '13700009401')");
    const supplierLoginRes = await app.inject({
      method: 'POST',
      url: '/api/auth/dev-login',
      payload: { userId: 9401 },
    });
    assert.equal(supplierLoginRes.statusCode, 200);
    const supplierHeaders = { authorization: `Bearer ${supplierLoginRes.json().result.token}` };

    const captainSettleListRes = await app.inject({
      method: 'GET',
      url: '/api/supplier/settlements',
      headers: authHeaders,
    });
    assert.equal(captainSettleListRes.statusCode, 403);
    assert.equal(captainSettleListRes.json().error_code, 40302);
    const captainSettleCreateRes = await app.inject({
      method: 'POST',
      url: '/api/supplier/settlements',
      headers: authHeaders,
      payload: { periodStart: '2026-01-01', periodEnd: '2026-12-31' },
    });
    assert.equal(captainSettleCreateRes.statusCode, 403);
    assert.equal(captainSettleCreateRes.json().error_code, 40302);

    const createSettleRes = await app.inject({
      method: 'POST',
      url: '/api/supplier/settlements',
      headers: supplierHeaders,
      payload: { periodStart: '2026-01-01', periodEnd: '2026-12-31' },
    });
    assert.equal(createSettleRes.statusCode, 201);
    const settleId = createSettleRes.json().result.id;
    assert.equal(createSettleRes.json().result.order_count, 1);
    assert.equal(createSettleRes.json().result.amount_fen, 7480);
    assert.equal(createSettleRes.json().result.supplier_id, 9401);

    // Verify empty body with Content-Type: application/json does not fail with FST_ERR_CTP_EMPTY_JSON_BODY
    const selfSettleRes = await app.inject({
      method: 'PUT',
      url: `/api/supplier/settlements/${settleId}/settle`,
      headers: { ...supplierHeaders, 'content-type': 'application/json' },
      payload: '',
    });
    assert.equal(selfSettleRes.statusCode, 403);
    const settleDoneRes = await app.inject({
      method: 'PUT',
      url: `/api/supplier/settlements/${settleId}/settle`,
      headers: { ...adminHeaders, 'content-type': 'application/json' },
      payload: '',
    });
    assert.equal(settleDoneRes.statusCode, 200);
    assert.equal(settleDoneRes.json().result.status, 2);

    const listSettleRes = await app.inject({
      method: 'GET',
      url: '/api/supplier/settlements',
      headers: supplierHeaders,
    });
    assert.equal(listSettleRes.statusCode, 200);
    assert.equal(listSettleRes.json().result.summary.settledAmountFen, 7480);
    assert.equal(
      (listSettleRes.json().result.list || []).every((row: { supplier_id: number }) => Number(row.supplier_id) === 9401),
      true,
    );

    // 14. PUT /api/activities/:id full/partial edit
    const editActRes = await app.inject({
      method: 'PUT',
      url: `/api/activities/${newActId}`,
      headers: authHeaders,
      payload: {
        title: '周末精选生鲜水果团（已更新）',
        description: '更新后的活动说明',
        endTime: '2026-12-31 23:59:59',
        status: 2,
      },
    });
    assert.equal(editActRes.statusCode, 200);
    assert.equal(editActRes.json().result.title, '周末精选生鲜水果团（已更新）');
    assert.equal(editActRes.json().result.end_time, '2026-12-31 23:59:59');
    assert.equal(editActRes.json().result.status, 2);

    const badTitleActRes = await app.inject({
      method: 'PUT',
      url: `/api/activities/${newActId}`,
      headers: authHeaders,
      payload: { title: '   ' },
    });
    assert.equal(badTitleActRes.statusCode, 400);

    const missingActRes = await app.inject({
      method: 'PUT',
      url: '/api/activities/999999',
      headers: authHeaders,
      payload: { title: '不存在活动' },
    });
    assert.equal(missingActRes.statusCode, 404);

    // 15. Goods Library Custom Categories (KTT + REST CRUD, sort, goods filter, delete fallback)
    const kttLibCatRes = await app.inject({
      method: 'GET',
      url: '/api/ktt_group/goods_library/category/query?is_show_goods_count=true',
      headers: authHeaders,
    });
    assert.equal(kttLibCatRes.statusCode, 200);
    const kttLibBody = kttLibCatRes.json().result;
    assert.ok(Array.isArray(kttLibBody.list) && kttLibBody.list.length >= 6);
    assert.ok(Array.isArray(kttLibBody.predefined_category_names) && kttLibBody.predefined_category_names.length > 0);
    assert.equal(kttLibBody.upper_limit, 200);
    const freshFruitCat = kttLibBody.list.find((c: { category_name: string }) => c.category_name === '时令鲜果');
    assert.ok(freshFruitCat && freshFruitCat.goods_material_count >= 1);

    const kttCreateCatRes = await app.inject({
      method: 'POST',
      url: '/api/ktt_group/goods_library/category/create',
      headers: authHeaders,
      payload: { categoryName: '应季烘焙' },
    });
    assert.equal(kttCreateCatRes.statusCode, 200);
    const createdLibCatId = Number(kttCreateCatRes.json().result.category_id);
    assert.ok(createdLibCatId > 0);

    const kttUpdateCatRes = await app.inject({
      method: 'POST',
      url: '/api/ktt_group/goods_library/category/update',
      headers: authHeaders,
      payload: { categoryId: createdLibCatId, categoryName: '现烤烘焙' },
    });
    assert.equal(kttUpdateCatRes.statusCode, 200);
    assert.equal(kttUpdateCatRes.json().result.category_name, '现烤烘焙');

    const catGoodsRes = await app.inject({
      method: 'POST',
      url: '/api/goods',
      headers: authHeaders,
      payload: { title: '现烤黄油可颂', priceFen: 2990, stock: 30, libraryCategoryId: createdLibCatId },
    });
    assert.equal(catGoodsRes.statusCode, 201);
    const catGoodsId = Number(catGoodsRes.json().result.id);

    const filterByCatRes = await app.inject({
      method: 'GET',
      url: `/api/goods?libraryCategoryId=${createdLibCatId}`,
    });
    assert.equal(filterByCatRes.statusCode, 200);
    assert.equal(filterByCatRes.json().result.total, 1);

    const kttSortCatRes = await app.inject({
      method: 'POST',
      url: '/api/ktt_group/goods_library/category/sort',
      headers: authHeaders,
      payload: { category_id_list: [createdLibCatId, freshFruitCat.category_id] },
    });
    assert.equal(kttSortCatRes.statusCode, 200);
    assert.equal(kttSortCatRes.json().result.list[0].category_id, createdLibCatId);

    // Deleting custom category reassigns its goods to system default 未分类 (22775221)
    const kttDelCatRes = await app.inject({
      method: 'POST',
      url: '/api/ktt_group/goods_library/category/delete',
      headers: authHeaders,
      payload: { categoryId: createdLibCatId },
    });
    assert.equal(kttDelCatRes.statusCode, 200);
    const movedGoodsRes = await app.inject({ method: 'GET', url: `/api/goods/${catGoodsId}` });
    assert.equal(movedGoodsRes.json().result.library_category_id, 22775221);

    // System default category cannot be deleted
    const delDefaultCatRes = await app.inject({
      method: 'DELETE',
      url: '/api/goods-library/categories/22775221',
      headers: authHeaders,
    });
    assert.equal(delDefaultCatRes.statusCode, 400);

    // 16. Multi-account switching + Captain Follow/Unfollow + Home Feed
    const testAccountsRes = await app.inject({ method: 'GET', url: '/api/auth/test-accounts' });
    assert.equal(testAccountsRes.statusCode, 200);
    assert.ok(testAccountsRes.json().result.list.length >= 2);

    const memberLoginRes = await app.inject({
      method: 'POST',
      url: '/api/auth/dev-login',
      payload: { role: 'member' },
    });
    assert.equal(memberLoginRes.statusCode, 200);
    assert.equal(memberLoginRes.json().result.user.role, 'member');
    const memberHeaders = { authorization: `Bearer ${memberLoginRes.json().result.token}` };

    const followedCapsRes = await app.inject({
      method: 'GET',
      url: '/api/follows/captains',
      headers: memberHeaders,
    });
    assert.equal(followedCapsRes.statusCode, 200);
    assert.ok(followedCapsRes.json().result.list.some((c: { captainId: number }) => c.captainId === 1));

    const homeFeedRes = await app.inject({
      method: 'GET',
      url: '/api/feeds/home?tab=latest',
      headers: memberHeaders,
    });
    assert.equal(homeFeedRes.statusCode, 200);
    assert.ok(homeFeedRes.json().result.total >= 1);
    assert.equal(homeFeedRes.json().result.list[0].captain_id, 1);

    const unfollowRes = await app.inject({
      method: 'DELETE',
      url: '/api/follows/1',
      headers: memberHeaders,
    });
    assert.equal(unfollowRes.statusCode, 200);
    assert.equal(unfollowRes.json().result.isFollowing, false);

    const fallbackFeedRes = await app.inject({
      method: 'GET',
      url: '/api/feeds/home',
      headers: memberHeaders,
    });
    assert.equal(fallbackFeedRes.statusCode, 200);
    assert.equal(fallbackFeedRes.json().result.followedCaptainCount, 0);
    assert.equal(fallbackFeedRes.json().result.fallbackPublic, true);
    assert.ok(fallbackFeedRes.json().result.total >= 1);

    const refollowRes = await app.inject({
      method: 'POST',
      url: '/api/follows/1',
      headers: memberHeaders,
    });
    assert.equal(refollowRes.statusCode, 200);
    assert.equal(refollowRes.json().result.isFollowing, true);

    // 17. Seed goods HTTPS images & POST/PUT coverUrl/cover_url/images/images_json
    const seedGoodsRes = await app.inject({ method: 'GET', url: '/api/goods' });
    assert.equal(seedGoodsRes.statusCode, 200);
    const seedGoodsList = seedGoodsRes.json().result.list as Array<{ id: number; cover_url: string; images_json: string }>;
    const seed1 = seedGoodsList.find((g) => g.id === 1);
    const seed2 = seedGoodsList.find((g) => g.id === 2);
    assert(seed1 && seed1.cover_url.startsWith('https://'), 'seed goods #1 should have https cover_url');
    assert(seed2 && seed2.cover_url.startsWith('https://'), 'seed goods #2 should have https cover_url');
    assert(JSON.parse(seed1.images_json).length >= 1, 'seed goods #1 should have non-empty images_json');
    assert(JSON.parse(seed2.images_json).length >= 1, 'seed goods #2 should have non-empty images_json');

    const imgUrlA = 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=800&q=80';
    const imgUrlB = 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=800&q=80';
    const createImgGoods = await app.inject({
      method: 'POST',
      url: '/api/goods',
      headers: authHeaders,
      payload: {
        title: '图片读写测试商品',
        priceFen: 1990,
        stock: 10,
        cover_url: imgUrlA,
        images_json: JSON.stringify([imgUrlA]),
      },
    });
    assert.equal(createImgGoods.statusCode, 201);
    const imgGoodsId = createImgGoods.json().result.id as number;
    assert.equal(createImgGoods.json().result.cover_url, imgUrlA);
    assert.deepEqual(JSON.parse(createImgGoods.json().result.images_json), [imgUrlA]);

    const updateCamelImg = await app.inject({
      method: 'PUT',
      url: `/api/goods/${imgGoodsId}`,
      headers: authHeaders,
      payload: {
        coverUrl: imgUrlB,
        images: [imgUrlB, imgUrlA],
      },
    });
    assert.equal(updateCamelImg.statusCode, 200);
    assert.equal(updateCamelImg.json().result.cover_url, imgUrlB);
    assert.deepEqual(JSON.parse(updateCamelImg.json().result.images_json), [imgUrlB, imgUrlA]);

    const updateSnakeImg = await app.inject({
      method: 'PUT',
      url: `/api/goods/${imgGoodsId}`,
      headers: authHeaders,
      payload: {
        cover_url: imgUrlA,
        images_json: JSON.stringify([imgUrlA, imgUrlB]),
      },
    });
    assert.equal(updateSnakeImg.statusCode, 200);
    assert.equal(updateSnakeImg.json().result.cover_url, imgUrlA);
    assert.deepEqual(JSON.parse(updateSnakeImg.json().result.images_json), [imgUrlA, imgUrlB]);

    const delImgGoods = await app.inject({
      method: 'DELETE',
      url: `/api/goods/${imgGoodsId}`,
      headers: authHeaders,
    });
    assert.equal(delImgGoods.statusCode, 200);

    // 18. Image upload (multipart/form-data + JSON dataUrl/base64 + MIME/5MB guards) & GET /uploads/:filename
    const tinyPng = Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
      'base64',
    );
    const jsonUploadRes = await app.inject({
      method: 'POST',
      url: '/api/upload/image',
      headers: authHeaders,
      payload: {
        dataUrl: `data:image/png;base64,${tinyPng.toString('base64')}`,
        filename: 'pixel.png',
      },
    });
    assert.equal(jsonUploadRes.statusCode, 201);
    const jsonUploadData = jsonUploadRes.json().result;
    assert.ok(String(jsonUploadData.url).startsWith('/uploads/'));
    assert.ok(String(jsonUploadData.fullUrl).endsWith(jsonUploadData.url));

    const staticFetch1 = await app.inject({ method: 'GET', url: jsonUploadData.url });
    assert.equal(staticFetch1.statusCode, 200);
    assert.equal(staticFetch1.headers['content-type'], 'image/png');
    assert.equal(Buffer.compare(staticFetch1.rawPayload, tinyPng), 0);

    // Multipart upload
    const boundary = '----DttSmokeBoundary7MA4YWxkTrZu0gW';
    const mpHeader = Buffer.from(
      `--${boundary}\r\nContent-Disposition: form-data; name="file"; filename="mp.png"\r\nContent-Type: image/png\r\n\r\n`,
      'utf8',
    );
    const mpFooter = Buffer.from(`\r\n--${boundary}--\r\n`, 'utf8');
    const mpBody = Buffer.concat([mpHeader, tinyPng, mpFooter]);
    const mpUploadRes = await app.inject({
      method: 'POST',
      url: '/api/upload/image',
      headers: {
        ...authHeaders,
        'content-type': `multipart/form-data; boundary=${boundary}`,
      },
      payload: mpBody,
    });
    assert.equal(mpUploadRes.statusCode, 201);
    const mpUrl = mpUploadRes.json().result.url;
    const staticFetch2 = await app.inject({ method: 'GET', url: mpUrl });
    assert.equal(staticFetch2.statusCode, 200);
    assert.equal(Buffer.compare(staticFetch2.rawPayload, tinyPng), 0);

    // Non-image MIME guard -> 400
    const badMimeRes = await app.inject({
      method: 'POST',
      url: '/api/upload/image',
      headers: authHeaders,
      payload: { dataUrl: 'data:text/plain;base64,aGVsbG8=', filename: 'bad.txt' },
    });
    assert.equal(badMimeRes.statusCode, 400);

    // >5MB size guard -> 400
    const hugeBuf = Buffer.alloc(5 * 1024 * 1024 + 64, 0x41);
    tinyPng.copy(hugeBuf, 0, 0, 8);
    const hugeRes = await app.inject({
      method: 'POST',
      url: '/api/upload/image',
      headers: authHeaders,
      payload: { base64: hugeBuf.toString('base64'), mimeType: 'image/png', filename: 'huge.png' },
    });
    assert.equal(hugeRes.statusCode, 400);

    // Missing static file -> 404
    const missingStatic = await app.inject({ method: 'GET', url: '/uploads/nonexistent_file.png' });
    assert.equal(missingStatic.statusCode, 404);

    // 19. Addresses CRUD (user isolation + default toggle) & Pickup Points CRUD (2 seeds + captain isolation)
    const addrCreate1 = await app.inject({
      method: 'POST',
      url: '/api/addresses',
      headers: memberHeaders,
      payload: {
        receiverName: '林小满',
        receiverPhone: '13900139001',
        province: '上海市',
        city: '上海市',
        district: '浦东新区',
        detailAddress: '陆家嘴环路100号1号楼',
      },
    });
    assert.equal(addrCreate1.statusCode, 201);
    const addrId1 = addrCreate1.json().result.id;
    assert.equal(addrCreate1.json().result.isDefault, true);

    const addrCreate2 = await app.inject({
      method: 'POST',
      url: '/api/addresses',
      headers: memberHeaders,
      payload: {
        receiverName: '林小满公司',
        receiverPhone: '13900139001',
        province: '上海市',
        city: '上海市',
        district: '静安区',
        detailAddress: '南京西路1266号',
        isDefault: true,
      },
    });
    assert.equal(addrCreate2.statusCode, 201);
    const addrId2 = addrCreate2.json().result.id;
    assert.equal(addrCreate2.json().result.isDefault, true);

    // Captain A must not see member B's addresses
    const captainAddrList = await app.inject({
      method: 'GET',
      url: '/api/addresses',
      headers: authHeaders,
    });
    assert.equal(captainAddrList.statusCode, 200);
    assert.equal(captainAddrList.json().result.total, 0);

    // Update address 1 back to default
    const addrUpdate1 = await app.inject({
      method: 'PUT',
      url: `/api/addresses/${addrId1}`,
      headers: memberHeaders,
      payload: { detailAddress: '陆家嘴环路100号2号楼', isDefault: true },
    });
    assert.equal(addrUpdate1.statusCode, 200);
    assert.equal(addrUpdate1.json().result.isDefault, true);
    assert.equal(addrUpdate1.json().result.detailAddress, '陆家嘴环路100号2号楼');

    // Delete default address 1 -> address 2 auto-promoted to default
    const addrDel1 = await app.inject({
      method: 'DELETE',
      url: `/api/addresses/${addrId1}`,
      headers: memberHeaders,
    });
    assert.equal(addrDel1.statusCode, 200);
    const memberAddrAfterDel = await app.inject({
      method: 'GET',
      url: '/api/addresses',
      headers: memberHeaders,
    });
    assert.equal(memberAddrAfterDel.json().result.total, 1);
    assert.equal(memberAddrAfterDel.json().result.list[0].id, addrId2);
    assert.equal(memberAddrAfterDel.json().result.list[0].isDefault, true);

    // Pickup points: 2 seeded for captain 1. Unauthenticated manage list must not default to captain 1.
    const pickupAnonManage = await app.inject({ method: 'GET', url: '/api/pickup-points' });
    assert.equal(pickupAnonManage.statusCode, 401);
    const pickupListRes = await app.inject({ method: 'GET', url: '/api/pickup-points?captainId=1' });
    assert.equal(pickupListRes.statusCode, 200);
    assert.ok(pickupListRes.json().result.total >= 2);
    const pickupPublicRow = pickupListRes.json().result.list[0];
    assert.equal(Object.prototype.hasOwnProperty.call(pickupPublicRow, 'status'), false);
    assert.equal(Object.prototype.hasOwnProperty.call(pickupPublicRow, 'createdAt'), false);
    assert.equal(Object.prototype.hasOwnProperty.call(pickupPublicRow, 'captainId'), false);

    const pickupCreate = await app.inject({
      method: 'POST',
      url: '/api/pickup-points',
      headers: authHeaders,
      payload: {
        name: '世纪公园北门自提点',
        contactName: '张师傅',
        contactPhone: '13800138999',
        province: '上海市',
        city: '上海市',
        district: '浦东新区',
        address: '锦绣路1001号北门便利店',
        businessHours: '08:00-22:00',
      },
    });
    assert.equal(pickupCreate.statusCode, 201);
    const pickupId = pickupCreate.json().result.id;

    // Member B cannot modify captain A's pickup point
    const pickupCrossUpdate = await app.inject({
      method: 'PUT',
      url: `/api/pickup-points/${pickupId}`,
      headers: memberHeaders,
      payload: { name: '非法越权修改' },
    });
    assert.equal(pickupCrossUpdate.statusCode, 403);

    const pickupUpdate = await app.inject({
      method: 'PUT',
      url: `/api/pickup-points/${pickupId}`,
      headers: authHeaders,
      payload: { businessHours: '07:30-22:30' },
    });
    assert.equal(pickupUpdate.statusCode, 200);
    assert.equal(pickupUpdate.json().result.businessHours, '07:30-22:30');

    const pickupDel = await app.inject({
      method: 'DELETE',
      url: `/api/pickup-points/${pickupId}`,
      headers: authHeaders,
    });
    assert.equal(pickupDel.statusCode, 200);

    // 20. PUT /api/auth/profile & GET /api/captains/:id
    const profileRes = await app.inject({
      method: 'PUT',
      url: '/api/auth/profile',
      headers: memberHeaders,
      payload: {
        nickname: '林小满_新昵称',
        avatarUrl: jsonUploadData.url,
        phone: '13900139088',
      },
    });
    assert.equal(profileRes.statusCode, 200);
    assert.equal(profileRes.json().result.nickname, '林小满_新昵称');
    assert.equal(profileRes.json().result.avatarUrl, jsonUploadData.url);
    assert.equal(profileRes.json().result.phone, '13900139088');

    const captainProfileRes = await app.inject({
      method: 'GET',
      url: '/api/captains/1',
      headers: memberHeaders,
    });
    assert.equal(captainProfileRes.statusCode, 200);
    const capData = captainProfileRes.json().result;
    assert.equal(capData.captainId, 1);
    assert.ok(capData.followerCount >= 1);
    assert.equal(typeof capData.isFollowing, 'boolean');
    assert.ok(Array.isArray(capData.activities) && capData.activities.length >= 1);
    assert.ok(Array.isArray(capData.pickupPoints) && capData.pickupPoints.length >= 2);

    // 21. Buyer-initiated POST /api/after-sales & POST /api/finance/withdraw insufficient balance -> 400
    const buyerOrderCreate = await app.inject({
      method: 'POST',
      url: '/api/orders',
      headers: memberHeaders,
      payload: {
        activityId: capData.activities[0].id,
        buyerNickname: '林小满_新昵称',
        buyerPhone: '13900139088',
        items: [{ goodsId: capData.activities[0].goods[0].id, quantity: 1 }],
      },
    });
    assert.equal(buyerOrderCreate.statusCode, 201);
    const buyerOrderId = buyerOrderCreate.json().result.id;

    const buyerAsRes = await app.inject({
      method: 'POST',
      url: '/api/after-sales',
      headers: memberHeaders,
      payload: {
        orderId: buyerOrderId,
        type: 2,
        reason: '买家申请退货退款测试',
      },
    });
    assert.equal(buyerAsRes.statusCode, 201);
    assert.equal(buyerAsRes.json().result.status, 1);

    const overWithdrawRes = await app.inject({
      method: 'POST',
      url: '/api/finance/withdraw',
      headers: authHeaders,
      payload: { amountFen: 999999999 },
    });
    assert.equal(overWithdrawRes.statusCode, 400);

    // 22. Violations list (2 seeds) + appeal status transition
    const vioListRes = await app.inject({
      method: 'GET',
      url: '/api/violations',
      headers: authHeaders,
    });
    assert.equal(vioListRes.statusCode, 200);
    assert.ok(vioListRes.json().result.total >= 2);
    const firstVioId = vioListRes.json().result.list[0].id;

    const vioAppealRes = await app.inject({
      method: 'POST',
      url: `/api/violations/${firstVioId}/appeal`,
      headers: authHeaders,
      payload: {
        appealReason: '已替换合规主图并补充检测报告',
        appealEvidence: [jsonUploadData.url],
      },
    });
    assert.equal(vioAppealRes.statusCode, 200);
    assert.equal(vioAppealRes.json().result.status, 2);
    assert.equal(vioAppealRes.json().result.appealEvidence.length, 1);

    // Duplicate appeal while already appealing -> 409
    const vioDupAppeal = await app.inject({
      method: 'POST',
      url: `/api/violations/${firstVioId}/appeal`,
      headers: authHeaders,
      payload: { appealReason: '重复提交' },
    });
    assert.equal(vioDupAppeal.statusCode, 409);

    // 23. Shop profile & license GET/PUT persistence
    const shopGetRes = await app.inject({
      method: 'GET',
      url: '/api/shop/profile',
      headers: authHeaders,
    });
    assert.equal(shopGetRes.statusCode, 200);
    assert.ok(shopGetRes.json().result.shopName.length > 0);

    const shopPutRes = await app.inject({
      method: 'PUT',
      url: '/api/shop/profile',
      headers: authHeaders,
      payload: {
        shopName: '大团团严选旗舰店',
        intro: '产地直发，次日达社区自提',
        logoUrl: jsonUploadData.url,
        servicePhone: '400-800-1833',
        licenseNo: '91310115MA1K99999X',
        licenseImageUrl: jsonUploadData.url,
        licenseStatus: 2,
      },
    });
    assert.equal(shopPutRes.statusCode, 200);
    assert.equal(shopPutRes.json().result.shopName, '大团团严选旗舰店');
    assert.equal(shopPutRes.json().result.servicePhone, '400-800-1833');

    // 24. Distribution routes CRUD (2 seeds + captain isolation) & Verifications query
    const routeListRes = await app.inject({
      method: 'GET',
      url: '/api/distribution-routes',
      headers: authHeaders,
    });
    assert.equal(routeListRes.statusCode, 200);
    assert.ok(routeListRes.json().result.total >= 2);

    const routeCreateRes = await app.inject({
      method: 'POST',
      url: '/api/distribution-routes',
      headers: authHeaders,
      payload: {
        name: '徐汇-静安晚班补货线',
        driverName: '赵师傅',
        driverPhone: '13800138333',
        vehicleNo: '沪A·D7777',
        pickupPointIds: [1],
        stops: ['阳光花园东门自提点'],
        scheduleTime: '17:30',
      },
    });
    assert.equal(routeCreateRes.statusCode, 201);
    const createdRouteId = routeCreateRes.json().result.id;

    // Member B is blocked with 403 on captain-only distribution routes
    const routeCrossEdit = await app.inject({
      method: 'PUT',
      url: `/api/distribution-routes/${createdRouteId}`,
      headers: memberHeaders,
      payload: { name: '越权修改' },
    });
    assert.equal(routeCrossEdit.statusCode, 403);
    assert.equal(routeCrossEdit.json().error_code, 40302);

    const routeUpdateRes = await app.inject({
      method: 'PUT',
      url: `/api/distribution-routes/${createdRouteId}`,
      headers: authHeaders,
      payload: { scheduleTime: '18:00', remark: '已调整晚班发车时间' },
    });
    assert.equal(routeUpdateRes.statusCode, 200);
    assert.equal(routeUpdateRes.json().result.scheduleTime, '18:00');

    const routeDelRes = await app.inject({
      method: 'DELETE',
      url: `/api/distribution-routes/${createdRouteId}`,
      headers: authHeaders,
    });
    assert.equal(routeDelRes.statusCode, 200);

    // Verifications query by code/phone/status
    const verifyListRes = await app.inject({
      method: 'GET',
      url: '/api/verifications?verifyCode=HX',
      headers: authHeaders,
    });
    assert.equal(verifyListRes.statusCode, 200);
    assert.ok(verifyListRes.json().result.total >= 1);

    // 25. Batch refund tasks POST & GET
    const brtOrderRes = await app.inject({
      method: 'POST',
      url: '/api/orders',
      headers: memberHeaders,
      payload: {
        activityId: capData.activities[0].id,
        buyerNickname: '批量退款买家',
        buyerPhone: '13900139099',
        items: [{ goodsId: capData.activities[0].goods[0].id, quantity: 1 }],
      },
    });
    assert.equal(brtOrderRes.statusCode, 201);
    const brtOrderId = brtOrderRes.json().result.id;

    const brtListBefore = await app.inject({
      method: 'GET',
      url: '/api/orders/batch-refund-tasks',
      headers: authHeaders,
    });
    const brtCountBefore = brtListBefore.json().result.total;

    // Non-existent orderIds must be rejected with 400 and create no task
    const brtInvalidRes = await app.inject({
      method: 'POST',
      url: '/api/orders/batch-refund-tasks',
      headers: authHeaders,
      payload: { reason: '无效订单测试', orderIds: [999999] },
    });
    assert.equal(brtInvalidRes.statusCode, 400);
    assert.equal(brtInvalidRes.json().error_code, 40055);

    // Mixed valid + non-existent orderIds must also be rejected with 400 and create no task
    const brtMixedInvalidRes = await app.inject({
      method: 'POST',
      url: '/api/orders/batch-refund-tasks',
      headers: authHeaders,
      payload: {
        reason: '混合无效订单测试',
        items: [
          { orderId: brtOrderId, amountFen: 200 },
          { orderId: 999999, amountFen: 100 },
        ],
      },
    });
    assert.equal(brtMixedInvalidRes.statusCode, 400);
    assert.equal(brtMixedInvalidRes.json().error_code, 40055);

    // Verify no invalid task was persisted
    const brtListAfterInvalid = await app.inject({
      method: 'GET',
      url: '/api/orders/batch-refund-tasks',
      headers: authHeaders,
    });
    assert.equal(brtListAfterInvalid.json().result.total, brtCountBefore);

    // Other captain's order must be rejected with 400 (code 40056)
    const otherCaptainLogin = await app.inject({
      method: 'POST',
      url: '/api/auth/dev-login',
      payload: { phone: '13800138999', role: 'captain', nickname: '二号团长' },
    });
    assert.equal(otherCaptainLogin.statusCode, 200);
    const otherCaptainHeaders = { Authorization: `Bearer ${otherCaptainLogin.json().result.token}` };
    const brtCrossCaptainRes = await app.inject({
      method: 'POST',
      url: '/api/orders/batch-refund-tasks',
      headers: otherCaptainHeaders,
      payload: { reason: '跨团长越权退款', orderIds: [brtOrderId] },
    });
    assert.equal(brtCrossCaptainRes.statusCode, 400);
    assert.equal(brtCrossCaptainRes.json().error_code, 40056);

    // Valid owned order succeeds with 201
    const brtCreateRes = await app.inject({
      method: 'POST',
      url: '/api/orders/batch-refund-tasks',
      headers: authHeaders,
      payload: {
        reason: '缺货批量退款测试',
        items: [{ orderId: brtOrderId, amountFen: 200 }],
      },
    });
    assert.equal(brtCreateRes.statusCode, 201);
    assert.equal(brtCreateRes.json().result.succeededCount, 1);
    assert.equal(brtCreateRes.json().result.failedCount, 0);
    assert.equal(brtCreateRes.json().result.totalRefundFen, 200);

    const brtListRes = await app.inject({
      method: 'GET',
      url: '/api/orders/batch-refund-tasks',
      headers: authHeaders,
    });
    assert.equal(brtListRes.statusCode, 200);
    assert.ok(brtListRes.json().result.total >= 1);

    // 26. Supplier return addresses CRUD + aftersale settings + purchase orders
    const supAddrList1 = await app.inject({
      method: 'GET',
      url: '/api/supplier/return-addresses',
      headers: authHeaders,
    });
    assert.equal(supAddrList1.statusCode, 200);
    assert.ok(supAddrList1.json().result.total >= 1);

    const supAddrCreate = await app.inject({
      method: 'POST',
      url: '/api/supplier/return-addresses',
      headers: authHeaders,
      payload: {
        receiverName: '华南退货中心',
        receiverPhone: '13800138777',
        province: '广东省',
        city: '广州市',
        district: '白云区',
        detailAddress: '物流大道88号2号仓',
        isDefault: true,
      },
    });
    assert.equal(supAddrCreate.statusCode, 201);
    const supAddrId = supAddrCreate.json().result.id;
    assert.equal(supAddrCreate.json().result.isDefault, true);

    const supAddrUpdate = await app.inject({
      method: 'PUT',
      url: `/api/supplier/return-addresses/${supAddrId}`,
      headers: authHeaders,
      payload: { detailAddress: '物流大道88号3号仓' },
    });
    assert.equal(supAddrUpdate.statusCode, 200);
    assert.equal(supAddrUpdate.json().result.detailAddress, '物流大道88号3号仓');

    const supAddrDel = await app.inject({
      method: 'DELETE',
      url: `/api/supplier/return-addresses/${supAddrId}`,
      headers: authHeaders,
    });
    assert.equal(supAddrDel.statusCode, 200);

    const supSetGet = await app.inject({
      method: 'GET',
      url: '/api/supplier/aftersale-settings',
      headers: authHeaders,
    });
    assert.equal(supSetGet.statusCode, 200);

    const supSetPut = await app.inject({
      method: 'PUT',
      url: '/api/supplier/aftersale-settings',
      headers: authHeaders,
      payload: {
        autoApproveRefundOnly: true,
        autoApproveLimitFen: 10000,
        allowBuyerReturnDays: 15,
        returnShippingPayer: 'supplier',
        contactName: '陈经理',
        contactPhone: '13800138669',
      },
    });
    assert.equal(supSetPut.statusCode, 200);
    assert.equal(supSetPut.json().result.autoApproveLimitFen, 10000);
    assert.equal(supSetPut.json().result.returnShippingPayer, 'supplier');

    const captainPoRes = await app.inject({
      method: 'GET',
      url: '/api/supplier/purchase-orders',
      headers: authHeaders,
    });
    assert.equal(captainPoRes.statusCode, 403);
    assert.equal(captainPoRes.json().error_code, 40302);

    const adminPoRes = await app.inject({
      method: 'GET',
      url: '/api/supplier/purchase-orders',
      headers: adminHeaders,
    });
    assert.equal(adminPoRes.statusCode, 403);
    assert.equal(adminPoRes.json().error_code, 40302);

    // 27. Role guard: normal member (role="member") must receive 403 across all 19 PC captain & supplier endpoints
    const memberForbiddenChecks: Array<{ method: 'GET' | 'POST' | 'PUT' | 'DELETE'; url: string; payload?: Record<string, unknown> }> = [
      { method: 'GET', url: '/api/violations' },
      { method: 'POST', url: '/api/violations/1/appeal', payload: { appealReason: '越权申诉' } },
      { method: 'GET', url: '/api/shop/profile' },
      { method: 'PUT', url: '/api/shop/profile', payload: { shopName: '越权改店名' } },
      { method: 'GET', url: '/api/distribution-routes' },
      { method: 'POST', url: '/api/distribution-routes', payload: { name: '越权路线' } },
      { method: 'PUT', url: '/api/distribution-routes/1', payload: { name: '越权路线' } },
      { method: 'DELETE', url: '/api/distribution-routes/1' },
      { method: 'GET', url: '/api/verifications' },
      { method: 'POST', url: '/api/verifications/1/verify' },
      { method: 'GET', url: '/api/orders/batch-refund-tasks' },
      { method: 'POST', url: '/api/orders/batch-refund-tasks', payload: { orderIds: [brtOrderId] } },
      { method: 'GET', url: '/api/supplier/return-addresses' },
      { method: 'POST', url: '/api/supplier/return-addresses', payload: { receiverName: '越权', receiverPhone: '13900000000', detailAddress: '越权地址' } },
      { method: 'PUT', url: '/api/supplier/return-addresses/1', payload: { detailAddress: '越权修改' } },
      { method: 'DELETE', url: '/api/supplier/return-addresses/1' },
      { method: 'GET', url: '/api/supplier/aftersale-settings' },
      { method: 'PUT', url: '/api/supplier/aftersale-settings', payload: { autoApproveLimitFen: 1 } },
      { method: 'GET', url: '/api/supplier/purchase-orders' },
      { method: 'POST', url: '/api/supplier/purchase-orders/1/ship', payload: { expressCompany: '顺丰速运', expressNo: 'SF000' } },
    ];
    for (const chk of memberForbiddenChecks) {
      const r = await app.inject({
        method: chk.method,
        url: chk.url,
        headers: memberHeaders,
        payload: chk.payload,
      });
      assert.equal(r.statusCode, 403, `Expected 403 for member on ${chk.method} ${chk.url}, got ${r.statusCode}`);
      assert.equal(r.json().error_code, 40302);
    }

    // 28. Supplier purchase orders: isolation by goods.supplier_id + ship persistence
    const supplierALogin = await app.inject({
      method: 'POST',
      url: '/api/auth/dev-login',
      payload: { phone: '13700002001', role: 'supplier', nickname: '隔离供应商A' },
    });
    assert.equal(supplierALogin.statusCode, 200);
    const supplierAHeaders = { authorization: `Bearer ${supplierALogin.json().result.token}` };
    const supplierAId = Number(supplierALogin.json().result.user.id);

    const supplierBLogin = await app.inject({
      method: 'POST',
      url: '/api/auth/dev-login',
      payload: { phone: '13700002002', role: 'supplier', nickname: '隔离供应商B' },
    });
    assert.equal(supplierBLogin.statusCode, 200);
    const supplierBHeaders = { authorization: `Bearer ${supplierBLogin.json().result.token}` };
    const supplierBId = Number(supplierBLogin.json().result.user.id);
    assert.notEqual(supplierAId, supplierBId);

    async function createSupplierPendingOrder(opts: {
      supplierId: number;
      title: string;
      retailFen: number;
      supplyFen: number;
      receiverName: string;
      receiverPhone: string;
      receiverAddress: string;
    }) {
      const goodsRes = await app.inject({
        method: 'POST',
        url: '/api/goods',
        headers: authHeaders,
        payload: {
          title: opts.title,
          platformCategoryId: 423,
          platformCategoryPath: '男装 > 衬衫 > 衬衫',
          priceFen: opts.retailFen,
          stock: 20,
        },
      });
      assert.equal(goodsRes.statusCode, 201);
      const goodsId = Number(goodsRes.json().result.id);
      db.run(
        "UPDATE goods SET supplier_id = ?, source_type = 'supplier', cost_price_fen = ?, captain_id = 1 WHERE id = ?",
        [opts.supplierId, opts.supplyFen, goodsId],
      );
      const actRes = await app.inject({
        method: 'POST',
        url: '/api/activities',
        headers: authHeaders,
        payload: {
          title: `${opts.title}团`,
          goods: [{ goodsId, priceFen: opts.retailFen, stock: 20 }],
        },
      });
      assert.equal(actRes.statusCode, 201);
      const orderRes = await app.inject({
        method: 'POST',
        url: '/api/orders',
        headers: memberHeaders,
        payload: {
          activityId: actRes.json().result.id,
          receiverName: opts.receiverName,
          receiverPhone: opts.receiverPhone,
          receiverAddress: opts.receiverAddress,
          items: [{ goodsId, quantity: 2 }],
        },
      });
      assert.equal(orderRes.statusCode, 201, JSON.stringify(orderRes.json()));
      return { goodsId, orderId: Number(orderRes.json().result.id), paidFen: Number(orderRes.json().result.paid_amount_fen || orderRes.json().result.total_amount_fen) };
    }

    const poA = await createSupplierPendingOrder({
      supplierId: supplierAId,
      title: '供应商A隔离红富士',
      retailFen: 10000,
      supplyFen: 6200,
      receiverName: '张三丰',
      receiverPhone: '13900139001',
      receiverAddress: '上海市浦东新区张江路88号',
    });
    const poB = await createSupplierPendingOrder({
      supplierId: supplierBId,
      title: '供应商B隔离花生油',
      retailFen: 8000,
      supplyFen: 5100,
      receiverName: '李四娘',
      receiverPhone: '13900139002',
      receiverAddress: '杭州市西湖区文一路9号',
    });

    const listA = await app.inject({
      method: 'GET',
      url: '/api/supplier/purchase-orders',
      headers: supplierAHeaders,
    });
    assert.equal(listA.statusCode, 200);
    const listARows = listA.json().result.list as Array<Record<string, unknown>>;
    assert.equal(listARows.some((row) => Number(row.orderId) === poA.orderId), true);
    assert.equal(listARows.some((row) => Number(row.orderId) === poB.orderId), false);
    const rowA = listARows.find((row) => Number(row.orderId) === poA.orderId)!;
    assert.equal(rowA.receiverName, '张三丰');
    assert.equal(rowA.receiverPhone, '13900139001');
    assert.equal(rowA.receiverAddress, '上海市浦东新区张江路88号');
    assert.equal(Number(rowA.supplyAmountFen), 12400);
    assert.notEqual(Number(rowA.supplyAmountFen), Math.round(Number(rowA.retailAmountFen) * 0.78));
    assert.equal(Number(listA.json().result.summary.totalSupplyFen) >= 12400, true);

    const listB = await app.inject({
      method: 'GET',
      url: '/api/supplier/purchase-orders',
      headers: supplierBHeaders,
    });
    assert.equal(listB.statusCode, 200);
    const listBRows = listB.json().result.list as Array<Record<string, unknown>>;
    assert.equal(listBRows.some((row) => Number(row.orderId) === poB.orderId), true);
    assert.equal(listBRows.some((row) => Number(row.orderId) === poA.orderId), false);
    const rowB = listBRows.find((row) => Number(row.orderId) === poB.orderId)!;
    assert.equal(Number(rowB.supplyAmountFen), 10200);

    const shipMissing = await app.inject({
      method: 'POST',
      url: `/api/supplier/purchase-orders/${poA.orderId}/ship`,
      headers: supplierAHeaders,
      payload: { expressCompany: '顺丰速运' },
    });
    assert.equal(shipMissing.statusCode, 400);

    const shipCross = await app.inject({
      method: 'POST',
      url: `/api/supplier/purchase-orders/${poA.orderId}/ship`,
      headers: supplierBHeaders,
      payload: { expressCompany: '顺丰速运', expressNo: 'SFB0001' },
    });
    assert.equal(shipCross.statusCode, 403);

    const shipA = await app.inject({
      method: 'POST',
      url: `/api/supplier/purchase-orders/${poA.orderId}/ship`,
      headers: supplierAHeaders,
      payload: { expressCompany: '顺丰速运', expressNo: 'SFA88880001' },
    });
    assert.equal(shipA.statusCode, 200, JSON.stringify(shipA.json()));
    assert.equal(shipA.json().result.status, 30);
    assert.equal(shipA.json().result.expressCompany, '顺丰速运');
    assert.equal(shipA.json().result.expressNo, 'SFA88880001');

    const shippedRow = db.get<{ status: number; express_company: string; express_no: string }>(
      'SELECT status, express_company, express_no FROM orders WHERE id = ?',
      [poA.orderId],
    );
    assert.equal(Number(shippedRow?.status), 30);
    assert.equal(String(shippedRow?.express_company), '顺丰速运');
    assert.equal(String(shippedRow?.express_no), 'SFA88880001');

    const listAAfterShip = await app.inject({
      method: 'GET',
      url: '/api/supplier/purchase-orders?status=30',
      headers: supplierAHeaders,
    });
    assert.equal(listAAfterShip.statusCode, 200);
    const shippedView = (listAAfterShip.json().result.list as Array<Record<string, unknown>>).find(
      (row) => Number(row.orderId) === poA.orderId,
    );
    assert.ok(shippedView);
    assert.equal(Number(shippedView?.status), 30);
    assert.equal(shippedView?.expressCompany, '顺丰速运');
    assert.equal(shippedView?.expressNo, 'SFA88880001');
    assert.equal(shippedView?.receiverPhone, '139****9001');
    assert.notEqual(shippedView?.receiverAddress, '上海市浦东新区张江路88号');

    db.run('UPDATE orders SET refund_amount_fen = ? WHERE id = ?', [Math.round(poB.paidFen / 2), poB.orderId]);
    const listBAfterRefund = await app.inject({
      method: 'GET',
      url: '/api/supplier/purchase-orders',
      headers: supplierBHeaders,
    });
    const refundedB = (listBAfterRefund.json().result.list as Array<Record<string, unknown>>).find(
      (row) => Number(row.orderId) === poB.orderId,
    );
    assert.ok(refundedB);
    assert.equal(Number(refundedB?.supplyAmountFen), 5100);
    assert.equal(Number(refundedB?.refundAmountFen), Math.round(poB.paidFen / 2));

    {
      // 29. Supplier batch refund: isolate by current supplier goods, reject invalid orders, real refund + task
      const supplierALogin = await app.inject({
        method: 'POST',
        url: '/api/auth/dev-login',
        payload: { phone: '13700009491', role: 'supplier', nickname: '批量退款供货商A' },
      });
      assert.equal(supplierALogin.statusCode, 200);
      const supplierAId = Number(supplierALogin.json().result.user.id);
      const supplierAHeaders = { authorization: `Bearer ${supplierALogin.json().result.token}` };
      const supplierBLogin = await app.inject({
        method: 'POST',
        url: '/api/auth/dev-login',
        payload: { phone: '13700009492', role: 'supplier', nickname: '批量退款供货商B' },
      });
      assert.equal(supplierBLogin.statusCode, 200);
      const supplierBId = Number(supplierBLogin.json().result.user.id);
      const supplierBHeaders = { authorization: `Bearer ${supplierBLogin.json().result.token}` };

      const insertSupplierGoods = (supplierId: number, title: string, priceFen: number) => {
        const res = db.run(
          `INSERT INTO goods (captain_id, title, price_fen, original_price_fen, stock, status, source_type, supplier_id)
           VALUES (?, ?, ?, ?, 50, 1, 'supplier', ?)`,
          [1, title, priceFen, priceFen, supplierId],
        );
        return Number(res.lastInsertRowid);
      };
      const goodsA1 = insertSupplierGoods(supplierAId, '供货商A苹果', 3100);
      const goodsA2 = insertSupplierGoods(supplierAId, '供货商A橙子', 2800);
      const goodsB1 = insertSupplierGoods(supplierBId, '供货商B花生油', 4500);

      const actARes = await app.inject({
        method: 'POST',
        url: '/api/activities',
        headers: authHeaders,
        payload: {
          title: '供货商批量退款测试团',
          goods: [
            { goodsId: goodsA1, priceFen: 3100, stock: 20 },
            { goodsId: goodsA2, priceFen: 2800, stock: 20 },
            { goodsId: goodsB1, priceFen: 4500, stock: 20 },
          ],
        },
      });
      assert.equal(actARes.statusCode, 201, JSON.stringify(actARes.json()));
      const supplierActId = actARes.json().result.id;

      const createSupplierOrder = async (goodsId: number, nickname: string) => {
        const created = await app.inject({
          method: 'POST',
          url: '/api/orders',
          headers: memberHeaders,
          payload: {
            activityId: supplierActId,
            buyerNickname: nickname,
            items: [{ goodsId, quantity: 1 }],
          },
        });
        assert.equal(created.statusCode, 201, JSON.stringify(created.json()));
        return created.json().result as { id: number; order_sn: string; paid_amount_fen: number };
      };
      const orderA1 = await createSupplierOrder(goodsA1, '供货商A买家1');
      const orderA2 = await createSupplierOrder(goodsA2, '供货商A买家2');
      const orderA3 = await createSupplierOrder(goodsA1, '供货商A买家3');
      const orderA4 = await createSupplierOrder(goodsA2, '供货商A买家4');
      const orderB1 = await createSupplierOrder(goodsB1, '供货商B买家1');
      const captainOwnOrderId = brtOrderId;

      const snapshotOrders = () =>
        db.all<{ id: number; refund_amount_fen: number; status: number }>(
          'SELECT id, refund_amount_fen, status FROM orders ORDER BY id',
        );
      const snapshotTasks = () => Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM batch_refund_tasks')?.c ?? 0);

      const listA = await app.inject({
        method: 'GET',
        url: '/api/supplier/batch-refund-orders',
        headers: supplierAHeaders,
      });
      assert.equal(listA.statusCode, 200, JSON.stringify(listA.json()));
      const listAIds = (listA.json().result.list as Array<{ orderId: number }>).map((r) => r.orderId);
      assert.ok(listAIds.includes(orderA1.id));
      assert.ok(listAIds.includes(orderA2.id));
      assert.ok(listAIds.includes(orderA3.id));
      assert.ok(listAIds.includes(orderA4.id));
      assert.equal(listAIds.includes(orderB1.id), false);
      assert.equal(listAIds.includes(captainOwnOrderId), false);

      const listB = await app.inject({
        method: 'GET',
        url: '/api/supplier/batch-refund',
        headers: supplierBHeaders,
      });
      assert.equal(listB.statusCode, 200);
      const listBIds = (listB.json().result.list as Array<{ orderId: number }>).map((r) => r.orderId);
      assert.ok(listBIds.includes(orderB1.id));
      assert.equal(listBIds.includes(orderA1.id), false);

      const captainListDenied = await app.inject({
        method: 'GET',
        url: '/api/supplier/batch-refund-orders',
        headers: authHeaders,
      });
      assert.equal(captainListDenied.statusCode, 403);

      const beforeRejectOrders = snapshotOrders();
      const beforeRejectTasks = snapshotTasks();
      const rejectCases: Array<{ headers: Record<string, string>; url: string; payload: Record<string, unknown> }> = [
        { headers: supplierAHeaders, url: '/api/supplier/batch-refund', payload: { confirmed: true, order_ids: [999999] } },
        { headers: supplierAHeaders, url: '/api/supplier/batch-refund', payload: { confirmed: true, order_ids: [orderB1.id] } },
        { headers: supplierAHeaders, url: '/api/supplier/batch-refund', payload: { confirmed: true, order_ids: [captainOwnOrderId] } },
        {
          headers: supplierAHeaders,
          url: '/api/supplier/batch-refund',
          payload: { confirmed: true, order_ids: [orderA1.id, 999999] },
        },
        { headers: authHeaders, url: '/api/captain/supplier/batch-refund', payload: { confirmed: true, order_ids: [999999] } },
        { headers: authHeaders, url: '/api/captain/supplier/batch-refund', payload: { confirmed: true, order_ids: [orderA1.id] } },
        { headers: supplierAHeaders, url: '/api/captain/supplier/batch-refund', payload: { confirmed: true, order_ids: [orderA1.id] } },
      ];
      for (const cse of rejectCases) {
        const rejected = await app.inject({
          method: 'POST',
          url: cse.url,
          headers: cse.headers,
          payload: cse.payload,
        });
        assert.ok(rejected.statusCode >= 400, `${cse.url} should reject ${JSON.stringify(cse.payload)} got ${rejected.statusCode} ${JSON.stringify(rejected.json())}`);
        assert.notEqual(rejected.json().result?.accepted, true);
      }
      assert.deepEqual(snapshotOrders(), beforeRejectOrders);
      assert.equal(snapshotTasks(), beforeRejectTasks);

      const beforePartialOrders = snapshotOrders();
      const beforePartialTasks = snapshotTasks();
      for (const badAmount of [0, -5, 1.5, '100', 999999]) {
        const badPartial = await app.inject({
          method: 'POST',
          url: '/api/supplier/batch-refund',
          headers: supplierAHeaders,
          payload: { confirmed: true, items: [{ orderId: orderA2.id, amountFen: badAmount }] },
        });
        assert.ok(badPartial.statusCode >= 400, `invalid amountFen ${JSON.stringify(badAmount)} got ${badPartial.statusCode}`);
        assert.notEqual(badPartial.json().result?.accepted, true);
      }
      assert.deepEqual(snapshotOrders(), beforePartialOrders);
      assert.equal(snapshotTasks(), beforePartialTasks);

      const unknownAmount = await app.inject({
        method: 'POST',
        url: '/api/supplier/batch-refund',
        headers: supplierAHeaders,
        payload: { confirmed: true, items: [{ orderId: orderA2.id, amount: 100 }] },
      });
      assert.ok(unknownAmount.statusCode >= 400, JSON.stringify(unknownAmount.json()));
      const duplicateOrders = await app.inject({
        method: 'POST',
        url: '/api/supplier/batch-refund',
        headers: supplierAHeaders,
        payload: {
          confirmed: true,
          items: [
            { orderId: orderA2.id, amountFen: 100 },
            { orderId: orderA2.id, amountFen: 200 },
          ],
        },
      });
      assert.ok(duplicateOrders.statusCode >= 400, JSON.stringify(duplicateOrders.json()));
      const mixedRefs = await app.inject({
        method: 'POST',
        url: '/api/supplier/batch-refund',
        headers: supplierAHeaders,
        payload: {
          confirmed: true,
          items: [{ orderId: orderA2.id, amountFen: 100 }],
          order_ids: [orderA1.id],
        },
      });
      assert.ok(mixedRefs.statusCode >= 400, JSON.stringify(mixedRefs.json()));
      const missingAlias = await app.inject({
        method: 'POST',
        url: '/api/supplier/batch-refund',
        headers: supplierAHeaders,
        payload: { confirmed: true, order_ids: [orderA3.id, orderA4.id], orderIds: [orderA3.id] },
      });
      assert.ok(missingAlias.statusCode >= 400, JSON.stringify(missingAlias.json()));
      const extraAlias = await app.inject({
        method: 'POST',
        url: '/api/supplier/batch-refund',
        headers: supplierAHeaders,
        payload: { confirmed: true, order_ids: [orderA3.id], orderIds: [orderA3.id, orderA4.id] },
      });
      assert.ok(extraAlias.statusCode >= 400, JSON.stringify(extraAlias.json()));
      const sameAmountDup = await app.inject({
        method: 'POST',
        url: '/api/supplier/batch-refund',
        headers: supplierAHeaders,
        payload: {
          confirmed: true,
          items: [
            { orderId: orderA3.id, amountFen: 100 },
            { orderId: orderA3.id, amountFen: 100 },
          ],
        },
      });
      assert.ok(sameAmountDup.statusCode >= 400, JSON.stringify(sameAmountDup.json()));
      assert.deepEqual(snapshotOrders(), beforePartialOrders);
      assert.equal(snapshotTasks(), beforePartialTasks);

      const reversedAlias = await app.inject({
        method: 'POST',
        url: '/api/supplier/batch-refund',
        headers: supplierAHeaders,
        payload: { confirmed: true, order_ids: [orderA3.id, orderA4.id], orderIds: [orderA4.id, orderA3.id] },
      });
      assert.equal(reversedAlias.statusCode, 200, JSON.stringify(reversedAlias.json()));
      assert.equal(reversedAlias.json().result.order_ids.length, 2);
      const refundedA3 = db.get<{ refund_amount_fen: number; paid_amount_fen: number; status: number }>(
        'SELECT refund_amount_fen, paid_amount_fen, status FROM orders WHERE id = ?',
        [orderA3.id],
      )!;
      const refundedA4 = db.get<{ refund_amount_fen: number; paid_amount_fen: number; status: number }>(
        'SELECT refund_amount_fen, paid_amount_fen, status FROM orders WHERE id = ?',
        [orderA4.id],
      )!;
      assert.equal(refundedA3.refund_amount_fen, refundedA3.paid_amount_fen);
      assert.equal(refundedA4.refund_amount_fen, refundedA4.paid_amount_fen);
      assert.equal(refundedA3.status, 60);
      assert.equal(refundedA4.status, 60);

      const partialRefund = await app.inject({
        method: 'POST',
        url: '/api/supplier/batch-refund',
        headers: supplierAHeaders,
        payload: { confirmed: true, items: [{ orderId: orderA2.id, amountFen: 100 }], reason: '部分退款' },
      });
      assert.equal(partialRefund.statusCode, 200, JSON.stringify(partialRefund.json()));
      assert.equal(partialRefund.json().result.refunded, true);
      assert.equal(partialRefund.json().result.total_refund_fen, 100);
      const partialA2 = db.get<{ refund_amount_fen: number; status: number; paid_amount_fen: number }>(
        'SELECT refund_amount_fen, status, paid_amount_fen FROM orders WHERE id = ?',
        [orderA2.id],
      )!;
      assert.equal(partialA2.refund_amount_fen, 100);
      assert.notEqual(partialA2.refund_amount_fen, partialA2.paid_amount_fen);
      assert.notEqual(partialA2.status, 60);

      const captainPathSupplier = await app.inject({
        method: 'POST',
        url: '/api/captain/supplier/batch-refund',
        headers: supplierAHeaders,
        payload: { confirmed: true, order_ids: [orderA1.id] },
      });
      assert.equal(captainPathSupplier.statusCode, 403);

      const successRefund = await app.inject({
        method: 'POST',
        url: '/api/supplier/batch-refund',
        headers: supplierAHeaders,
        payload: { confirmed: true, order_ids: [orderA1.id], orderIds: [orderA1.id], reason: '供货商缺货批量退款' },
      });
      assert.equal(successRefund.statusCode, 200, JSON.stringify(successRefund.json()));
      assert.equal(successRefund.json().result.refunded, true);
      assert.notEqual(successRefund.json().result.accepted, true);
      assert.ok(successRefund.json().result.task?.id);
      const refundedA1 = db.get<{ refund_amount_fen: number; status: number; paid_amount_fen: number }>(
        'SELECT refund_amount_fen, status, paid_amount_fen FROM orders WHERE id = ?',
        [orderA1.id],
      )!;
      assert.equal(refundedA1.refund_amount_fen, refundedA1.paid_amount_fen);
      assert.equal(refundedA1.status, 60);
      const untouchedA2 = db.get<{ refund_amount_fen: number }>('SELECT refund_amount_fen FROM orders WHERE id = ?', [orderA2.id])!;
      assert.equal(untouchedA2.refund_amount_fen, 100);
      const taskRow = db.get<{ supplier_id: number; succeeded_count: number }>(
        'SELECT supplier_id, succeeded_count FROM batch_refund_tasks WHERE id = ?',
        [successRefund.json().result.task.id],
      )!;
      assert.equal(Number(taskRow.supplier_id), supplierAId);
      assert.equal(Number(taskRow.succeeded_count), 1);

      const alreadyRefunded = await app.inject({
        method: 'POST',
        url: '/api/supplier/batch-refund',
        headers: supplierAHeaders,
        payload: { confirmed: true, order_ids: [orderA1.id] },
      });
      assert.equal(alreadyRefunded.statusCode, 400);
      const afterSecond = db.get<{ refund_amount_fen: number }>('SELECT refund_amount_fen FROM orders WHERE id = ?', [orderA1.id])!;
      assert.equal(afterSecond.refund_amount_fen, refundedA1.refund_amount_fen);

      const remainA2 = db.get<{ paid_amount_fen: number; refund_amount_fen: number }>(
        'SELECT paid_amount_fen, refund_amount_fen FROM orders WHERE id = ?',
        [orderA2.id],
      )!;
      const remainingRefund = await app.inject({
        method: 'POST',
        url: '/api/supplier/batch-refund',
        headers: supplierAHeaders,
        payload: {
          confirmed: true,
          items: [{ orderId: orderA2.id, amountFen: remainA2.paid_amount_fen - remainA2.refund_amount_fen }],
        },
      });
      assert.equal(remainingRefund.statusCode, 200, JSON.stringify(remainingRefund.json()));
      const afterRemain = db.get<{ refund_amount_fen: number; status: number; paid_amount_fen: number }>(
        'SELECT refund_amount_fen, status, paid_amount_fen FROM orders WHERE id = ?',
        [orderA2.id],
      )!;
      assert.equal(afterRemain.refund_amount_fen, afterRemain.paid_amount_fen);
      assert.equal(afterRemain.status, 60);

      const memberDenied = await app.inject({
        method: 'POST',
        url: '/api/supplier/batch-refund',
        headers: memberHeaders,
        payload: { confirmed: true, order_ids: [orderA1.id] },
      });
      assert.equal(memberDenied.statusCode, 403);

    }

    console.log(
      'ALL SMOKE TESTS PASSED (all 29 sections including supplier purchase-order isolation, shipping, and supplier batch-refund isolation)',
    );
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
