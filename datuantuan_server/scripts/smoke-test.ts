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

    console.log(
      'ALL SMOKE TESTS PASSED (health, 5 category APIs, auth, goods, activities, orders, members, finance/withdraw, batch-ship, after-sales+refund, stats/overview, supplier goods & settlements)',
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
