import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildApp } from '../src/app.js';

process.env.ALLOW_DEV_LOGIN = 'true';

let stepNo = 0;
function okStep(msg: string): void {
  stepNo += 1;
  console.log(`  ok ${stepNo} - ${msg}`);
}

async function main() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-wave1-p0-'));
  const dbPath = path.join(tmpDir, 'test.sqlite');
  const uploadsDir = path.join(tmpDir, 'uploads');
  const { app, db } = await buildApp({ dbPath, uploadsDir, logger: false });

  try {
    // Seed 2 captains (capA = 501, capB = 502) and 2 buyers (buyerA = 601, buyerB = 602) + 1 admin (9001)
    db.run(`INSERT OR IGNORE INTO users (id, openid, role, nickname, phone) VALUES
      (501, 'cap_a_openid', 'captain', '团长A', '13800000501'),
      (502, 'cap_b_openid', 'captain', '团长B', '13800000502'),
      (601, 'buyer_a_openid', 'member', '买家A', '13800000601'),
      (602, 'buyer_b_openid', 'member', '买家B', '13800000602'),
      (701, 'sup_a_openid', 'supplier', '供货商A', '13800000701'),
      (702, 'sup_b_openid', 'supplier', '供货商B', '13800000702'),
      (9001, 'admin_openid', 'admin', '平台超管', '13800009001')`);

    const login = async (userId: number) => {
      const r = await app.inject({ method: 'POST', url: '/api/auth/dev-login', payload: { userId } });
      assert.equal(r.statusCode, 200);
      return { authorization: `Bearer ${r.json().result.token}` };
    };

    const hCapA = await login(501);
    const hCapB = await login(502);
    const hBuyerA = await login(601);
    const hBuyerB = await login(602);
    const hSupA = await login(701);
    const hSupB = await login(702);
    const hAdmin = await login(9001);

    // 1. Goods price bounds (POST & PUT)
    for (const badPrice of [-100, 0, 10.5, 999999999999]) {
      const r = await app.inject({
        method: 'POST',
        url: '/api/goods',
        headers: hCapA,
        payload: { title: '非法价格商品', priceFen: badPrice, stock: 10 },
      });
      assert.equal(r.statusCode, 400, `POST /api/goods priceFen=${badPrice} should be 400`);
    }
    const gRes = await app.inject({
      method: 'POST',
      url: '/api/goods',
      headers: hCapA,
      payload: {
        title: '烟台红富士苹果',
        priceFen: 2990,
        stock: 20,
        coverImage: 'https://pf.ntmanong.cn/uploads/demo.png',
        skus: [{ skuName: '5斤精装', priceFen: 3990, stock: 5 }],
      },
    });
    assert.equal(gRes.statusCode, 201);
    const goodsId = gRes.json().result.id;
    const skuRow = db.get<{ id: number }>('SELECT id FROM goods_skus WHERE goods_id = ? LIMIT 1', [goodsId]);
    assert.ok(skuRow?.id, 'SKU should be created');

    const badPut = await app.inject({
      method: 'PUT',
      url: `/api/goods/${goodsId}`,
      headers: hCapA,
      payload: { priceFen: -50 },
    });
    assert.equal(badPut.statusCode, 400);
    okStep('POST/PUT /api/goods 严格校验 priceFen 正整数上下限');

    // Create activity for capA (NOT captain 1)
    const actRes = await app.inject({
      method: 'POST',
      url: '/api/activities',
      headers: hCapA,
      payload: {
        title: '团长A周五鲜果团',
        goods: [{ goodsId, priceFen: 2990, stock: 10 }],
      },
    });
    assert.equal(actRes.statusCode, 201);
    const actId = actRes.json().result.id;

    // 2. Order quantity validation (negative, 0, decimal)
    for (const badQty of [-5, 0, 0.5]) {
      const r = await app.inject({
        method: 'POST',
        url: '/api/orders',
        headers: hBuyerA,
        payload: {
          activityId: actId,
          items: [{ goodsId, skuId: skuRow.id, quantity: badQty }],
        },
      });
      assert.equal(r.statusCode, 400, `quantity=${badQty} should be 400`);
    }
    okStep('POST /api/orders 拦截 quantity=-5 / 0 / 0.5 返回 400');

    // 3. Valid order: captainId != 1, SKU price & SKU stock + goods stock + activity_goods stock/sold_count sync
    const ordRes = await app.inject({
      method: 'POST',
      url: '/api/orders',
      headers: hBuyerA,
      payload: {
        activityId: actId,
        buyerName: '买家A实名',
        buyerPhone: '13800000601',
        buyerAddress: '南通市崇川区隐私地址88号',
        items: [{ goodsId, skuId: skuRow.id, quantity: 2 }],
      },
    });
    assert.equal(ordRes.statusCode, 201);
    const order = ordRes.json().result;
    assert.equal(order.captain_id, 501, 'captain_id must be activity captain 501, not 1');
    assert.equal(order.total_amount_fen, 7980, 'total_amount_fen must use SKU price 3990 * 2');
    const skuAfter = db.get<{ stock: number }>('SELECT stock FROM goods_skus WHERE id = ?', [skuRow.id]);
    const agAfter = db.get<{ stock: number; sold_count: number }>(
      'SELECT stock, sold_count FROM activity_goods WHERE activity_id = ? AND goods_id = ?',
      [actId, goodsId],
    );
    assert.equal(skuAfter?.stock, 3, 'SKU stock deducted 5 -> 3');
    assert.equal(agAfter?.stock, 8, 'activity_goods.stock deducted 10 -> 8');
    assert.equal(agAfter?.sold_count, 2, 'activity_goods.sold_count incremented 0 -> 2');
    okStep('POST /api/orders 动态归属 captainId=501、校验扣减 SKU 库存并同步 activity_goods 库存与销量');

    // 4. Orders IDOR + enriched fields for mini-program
    const buyerBList = await app.inject({ method: 'GET', url: '/api/orders', headers: hBuyerB });
    assert.equal(buyerBList.statusCode, 200);
    assert.equal(buyerBList.json().result.list.some((o: any) => o.id === order.id), false);
    const buyerBDetail = await app.inject({ method: 'GET', url: `/api/orders/${order.id}`, headers: hBuyerB });
    assert.equal(buyerBDetail.statusCode, 403);
    const capBDetail = await app.inject({ method: 'GET', url: `/api/orders/${order.id}`, headers: hCapB });
    assert.equal(capBDetail.statusCode, 403);
    const capAList = await app.inject({ method: 'GET', url: '/api/orders', headers: hCapA });
    assert.equal(capAList.statusCode, 200);
    const found = capAList.json().result.list.find((o: any) => o.id === order.id);
    assert.ok(found, 'captain A sees own order');
    assert.equal(found.goods_title, '烟台红富士苹果');
    assert.equal(found.total_quantity, 2);
    assert.ok(Array.isArray(found.items) && found.items.length === 1);
    okStep('GET /api/orders & /:id 跨用户/跨团长 IDOR 返回 403，且列表附带 items/goods_title/total_quantity');

    // 5. Members IDOR
    assert.equal((await app.inject({ method: 'GET', url: '/api/members', headers: hBuyerB })).statusCode, 403);
    assert.equal((await app.inject({ method: 'GET', url: '/api/members/601', headers: hBuyerB })).statusCode, 403);
    assert.equal((await app.inject({ method: 'GET', url: '/api/members/601', headers: hCapB })).statusCode, 403);
    assert.equal((await app.inject({ method: 'GET', url: '/api/members/601', headers: hCapA })).statusCode, 200);
    okStep('GET /api/members & /:id 拦截普通买家与跨团长越权，仅允许归属团长读取');

    // 6. Stats overview & After-sales IDOR + unified refund (never negative)
    assert.equal((await app.inject({ method: 'GET', url: '/api/stats/overview', headers: hBuyerB })).statusCode, 403);
    assert.equal((await app.inject({ method: 'GET', url: '/api/stats/overview', headers: hCapA })).statusCode, 200);
    const buyerBAs = await app.inject({
      method: 'POST',
      url: '/api/after-sales',
      headers: hBuyerB,
      payload: { orderId: order.id, reason: '越权申请' },
    });
    assert.equal(buyerBAs.statusCode, 403);
    const buyerAAs = await app.inject({
      method: 'POST',
      url: '/api/after-sales',
      headers: hBuyerA,
      payload: { orderId: order.id, reason: '商品轻微碰伤', refundAmountFen: 7980 },
    });
    assert.equal(buyerAAs.statusCode, 201);
    const asId = buyerAAs.json().result.id;
    assert.equal((await app.inject({ method: 'GET', url: `/api/after-sales/${asId}`, headers: hBuyerB })).statusCode, 403);
    assert.equal((await app.inject({ method: 'GET', url: `/api/after-sales/${asId}`, headers: hCapB })).statusCode, 403);
    // Simulate order funds already unfrozen & withdrawn (frozen=0, available=0) -> approving refund must return 409 and never go negative
    db.run("DELETE FROM wallet_ledgers WHERE user_id = 501"); db.run("DELETE FROM wallet_freeze_records WHERE beneficiary_user_id = 501");
    const revInsufficient = await app.inject({
      method: 'PUT',
      url: `/api/after-sales/${asId}/review`,
      headers: hCapA,
      payload: { action: 'approve' },
    });
    assert.equal(revInsufficient.statusCode, 409);
    const capABal = db.get<{ bal: number }>(
      "SELECT COALESCE(SUM(amount_fen), 0) AS bal FROM wallet_ledgers WHERE user_id = 501",
    );
    assert.ok((capABal?.bal ?? 0) >= 0, 'wallet balance must never go negative');
    okStep('stats/overview & after-sales IDOR 封口，且售后审核余额不足返回 409 绝不扣负');

    // 7. Supplier isolation & anti self-approve/self-settle
    assert.equal((await app.inject({ method: 'GET', url: '/api/supplier/goods', headers: hCapA })).statusCode, 403);
    assert.equal((await app.inject({
      method: 'POST',
      url: '/api/supplier/goods',
      headers: hCapA,
      payload: { title: '团长不得写入供应商商品', supplyPriceFen: 1500, stock: 50 },
    })).statusCode, 403);
    const supCreate = await app.inject({
      method: 'POST',
      url: '/api/supplier/goods',
      headers: hSupA,
      payload: { title: '供应商A专属货', supplyPriceFen: 1500, stock: 50 },
    });
    assert.equal(supCreate.statusCode, 201);
    const supGid = supCreate.json().result.id;
    assert.equal((await app.inject({ method: 'PUT', url: `/api/supplier/goods/${supGid}`, headers: hCapA, payload: { stock: 1 } })).statusCode, 403);
    assert.equal((await app.inject({ method: 'PUT', url: `/api/supplier/goods/${supGid}`, headers: hSupB, payload: { stock: 1 } })).statusCode, 403);
    assert.equal((await app.inject({ method: 'PUT', url: `/api/supplier/goods/${supGid}`, headers: hSupA, payload: { auditStatus: 2 } })).statusCode, 403);
    assert.equal((await app.inject({ method: 'PUT', url: `/api/supplier/goods/${supGid}`, headers: hAdmin, payload: { auditStatus: 2 } })).statusCode, 200);
    const supBList = await app.inject({ method: 'GET', url: '/api/supplier/goods', headers: hSupB });
    assert.equal(supBList.statusCode, 200);
    assert.equal(supBList.json().result.list.some((g: any) => g.id === supGid), false);
    okStep('供应商商品隔离 + 禁止供应商自审 auditStatus=2，管理员可审核，团长不可调用供应商商品接口');

    // 8. Categories requireCaptain + captain_id ownership
    assert.equal((await app.inject({ method: 'POST', url: '/api/goods-library/categories', headers: hBuyerA, payload: { name: '恶意分类' } })).statusCode, 403);
    const catA = await app.inject({ method: 'POST', url: '/api/goods-library/categories', headers: hCapA, payload: { name: '团长A果蔬' } });
    assert.equal(catA.statusCode, 201);
    const catId = catA.json().result.id;
    assert.equal((await app.inject({ method: 'PUT', url: `/api/goods-library/categories/${catId}`, headers: hCapB, payload: { name: '篡改' } })).statusCode, 403);
    assert.equal((await app.inject({ method: 'DELETE', url: `/api/goods-library/categories/${catId}`, headers: hCapB })).statusCode, 403);
    okStep('分类写操作强制 requireCaptain 且校验 captain_id 归属');

    // 9. Resell after-sale ownership check
    const badResellAs = await app.inject({
      method: 'POST',
      url: '/api/resell/after-sales',
      headers: hBuyerB,
      payload: { order_id: order.id, type: 'refund_only', refund_amount_fen: 100 },
    });
    assert.equal(badResellAs.statusCode, 403);
    okStep('POST /api/resell/after-sales 拦截非订单归属人返回 403');

    // 10. Upload strict magic-byte check
    const fakePngBase64 = 'data:image/png;base64,' + Buffer.from('<script>alert(1)</script>').toString('base64');
    const badUpload = await app.inject({
      method: 'POST',
      url: '/api/upload/image',
      headers: hCapA,
      payload: { dataUrl: fakePngBase64 },
    });
    assert.equal(badUpload.statusCode, 400);
    assert.equal(badUpload.json().error_code, 40023);
    // Valid minimal 1x1 PNG
    const validPng =
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
    const goodUpload = await app.inject({
      method: 'POST',
      url: '/api/upload/image',
      headers: hCapA,
      payload: { dataUrl: validPng },
    });
    assert.equal(goodUpload.statusCode, 201);
    okStep('POST /api/upload/image 拦截伪造 PNG 头的脚本载荷 (400/40023)，合法 PNG 正常放行 (201)');

    // 11. Official notices endpoint (own brand 大团团, no ktt fake notices)
    const noticeRes = await app.inject({ method: 'GET', url: '/api/notices/official' });
    assert.equal(noticeRes.statusCode, 200);
    assert.equal(noticeRes.json().result.brand, '大团团');
    assert.deepEqual(noticeRes.json().result.list, []);
    okStep('GET /api/notices/official 返回自有「大团团」官方通知（默认空态，无快团团假通知）');

    console.log(`\nWAVE 1 P0 LAUNCH SMOKE PASSED (${stepNo} groups)`);
  } finally {
    await app.close();
    db.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
