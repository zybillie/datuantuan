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
    const firstSupplierCatId = supCatRes.json().result.category_list[0].category_id;

    const libCatRes = await app.inject({
      method: 'GET',
      url: '/api/ktt_group/goods_library/category/query',
    });
    assert.equal(libCatRes.json().result.category_name_list.length, 6);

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

    const updateSupGoodsRes = await app.inject({
      method: 'PUT',
      url: `/api/supplier/goods/${supGoodsId}`,
      headers: authHeaders,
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
    const createSettleRes = await app.inject({
      method: 'POST',
      url: '/api/supplier/settlements',
      headers: authHeaders,
      payload: { periodStart: '2026-01-01', periodEnd: '2026-12-31' },
    });
    assert.equal(createSettleRes.statusCode, 201);
    const settleId = createSettleRes.json().result.id;
    assert.equal(createSettleRes.json().result.order_count, 1);
    assert.equal(createSettleRes.json().result.amount_fen, 7480);

    // Verify empty body with Content-Type: application/json does not fail with FST_ERR_CTP_EMPTY_JSON_BODY
    const settleDoneRes = await app.inject({
      method: 'PUT',
      url: `/api/supplier/settlements/${settleId}/settle`,
      headers: { ...authHeaders, 'content-type': 'application/json' },
      payload: '',
    });
    assert.equal(settleDoneRes.statusCode, 200);
    assert.equal(settleDoneRes.json().result.status, 2);

    const listSettleRes = await app.inject({
      method: 'GET',
      url: '/api/supplier/settlements',
      headers: authHeaders,
    });
    assert.equal(listSettleRes.statusCode, 200);
    assert.equal(listSettleRes.json().result.summary.settledAmountFen, 7480);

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

    const emptyFeedRes = await app.inject({
      method: 'GET',
      url: '/api/feeds/home',
      headers: memberHeaders,
    });
    assert.equal(emptyFeedRes.statusCode, 200);
    assert.equal(emptyFeedRes.json().result.total, 0);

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

    // Upload image + pickup-points CRUD
    const png = Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
      'base64',
    );
    const boundary = '----dttSmokeBoundary7f3a';
    const multipartBody = Buffer.concat([
      Buffer.from(
        `--${boundary}\r\nContent-Disposition: form-data; name="file"; filename="smoke.png"\r\nContent-Type: image/png\r\n\r\n`,
      ),
      png,
      Buffer.from(`\r\n--${boundary}--\r\n`),
    ]);
    const unauthUpload = await app.inject({
      method: 'POST',
      url: '/api/upload/image',
      headers: { 'content-type': `multipart/form-data; boundary=${boundary}` },
      payload: multipartBody,
    });
    assert.equal(unauthUpload.statusCode, 401);
    const uploadRes = await app.inject({
      method: 'POST',
      url: '/api/upload/image',
      headers: { ...authHeaders, 'content-type': `multipart/form-data; boundary=${boundary}` },
      payload: multipartBody,
    });
    assert.equal(uploadRes.statusCode, 201);
    const uploadedUrl = String(uploadRes.json().result.url || '');
    assert.ok(uploadedUrl.startsWith('/api/uploads/'));
    const uploadedFile = await app.inject({ method: 'GET', url: uploadedUrl });
    assert.equal(uploadedFile.statusCode, 200);

    const pickupListRes = await app.inject({
      method: 'GET',
      url: '/api/pickup-points?page=1&pageSize=20',
      headers: authHeaders,
    });
    assert.equal(pickupListRes.statusCode, 200);
    assert.ok(Number(pickupListRes.json().result.total) >= 1);

    const createdPickup = await app.inject({
      method: 'POST',
      url: '/api/pickup-points',
      headers: authHeaders,
      payload: {
        name: '烟测自提点',
        location: '江苏省/南通市/崇川区',
        address: '烟测路 1 号',
        contactName: '测试联系人',
        contactPhone: '13800000000',
        category: '未分类',
        imageUrl: uploadedUrl,
      },
    });
    assert.equal(createdPickup.statusCode, 201);
    const pickupId = createdPickup.json().result.id as number;
    assert.equal(createdPickup.json().result.imageUrl, uploadedUrl);

    const updatedPickup = await app.inject({
      method: 'PUT',
      url: `/api/pickup-points/${pickupId}`,
      headers: authHeaders,
      payload: { name: '烟测自提点-改', leaderName: '陈团长', status: 1 },
    });
    assert.equal(updatedPickup.statusCode, 200);
    assert.equal(updatedPickup.json().result.name, '烟测自提点-改');
    assert.equal(updatedPickup.json().result.leaderName, '陈团长');

    const deletedPickup = await app.inject({
      method: 'DELETE',
      url: `/api/pickup-points/${pickupId}`,
      headers: authHeaders,
    });
    assert.equal(deletedPickup.statusCode, 200);
    const pickupAfterDelete = await app.inject({
      method: 'GET',
      url: `/api/pickup-points/${pickupId}`,
      headers: authHeaders,
    });
    assert.equal(pickupAfterDelete.statusCode, 200);
    assert.equal(Number(pickupAfterDelete.json().result.status), 0);

    const restoredPickup = await app.inject({
      method: 'PUT',
      url: `/api/pickup-points/${pickupId}`,
      headers: authHeaders,
      payload: { status: 1 },
    });
    assert.equal(Number(restoredPickup.json().result.status), 1);

    console.log(
      'ALL SMOKE TESTS PASSED (health, categories, goods-library custom categories, auth/multi-account, follows/home-feed, goods, activities, orders, members, finance/withdraw, batch-ship, after-sales+refund, stats/overview, supplier goods & settlements, upload/image, pickup-points)',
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
