import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildApp } from '../src/app.js';
import { syncSupplierChannelGoodsFromOrders } from '../src/services/supplier-channel-goods.js';

process.env.ALLOW_DEV_LOGIN = 'true';
process.env.RATE_LIMIT_DISABLED = 'true';
process.env.PLATFORM_DEMO_SEED = 'false';

type Json = Record<string, any>;

const COST_KEYS = [
  'cost_price_fen',
  'costPriceFen',
  'cost_price',
  'costPrice',
  'cost_amount_fen',
  'costAmountFen',
  'min_price_fen',
  'minPriceFen',
];

function assertNoCost(payload: unknown, label: string) {
  const raw = JSON.stringify(payload);
  for (const key of COST_KEYS) {
    assert.equal(raw.includes(`"${key}"`), false, `${label} 不得返回成本相关字段 ${key}`);
  }
}

function assertChannelGoodsShape(row: Json, label: string) {
  assert.ok(row.leader, `${label} 缺少开团团长`);
  assert.ok(row.channelGoods, `${label} 缺少渠道商品`);
  assert.ok(row.libraryGoods, `${label} 缺少商品库商品`);
  assert.ok(row.libraryStatus, `${label} 缺少商品库状态`);
  assert.ok(row.spec || row.channelSpec, `${label} 缺少规格`);
  assert.equal(
    row.channelPriceFen === null || typeof row.channelPriceFen === 'number',
    true,
    `${label} 缺少渠道供货价`,
  );
  assert.equal(
    row.supplyPriceFen === null || typeof row.supplyPriceFen === 'number',
    true,
    `${label} 缺少 supplyPriceFen`,
  );
  assert.equal(typeof row.supplyPriceAvailable, 'boolean', `${label} 缺少供货价可用标记`);
  assertNoCost(row, label);
}

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-channel-goods-'));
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

  try {
    db.run(
      `INSERT INTO users (id, openid, role, nickname, shop_name, phone, status)
       VALUES
         (9601, 'sup_channel_9601', 'supplier', '渠道供应商甲', '渠道供应商甲', '13700009601', 1),
         (9602, 'sup_channel_9602', 'supplier', '渠道供应商乙', '渠道供应商乙', '13700009602', 1),
         (9603, 'sup_channel_9603', 'supplier', '空渠道供应商', '空渠道供应商', '13700009603', 1),
         (9611, 'cap_channel_9611', 'captain', '开团团长甲', '开团团长甲店', '13700009611', 1),
         (9612, 'cap_channel_9612', 'captain', '开团团长乙', '开团团长乙店', '13700009612', 1),
         (9621, 'mem_channel_9621', 'member', '普通团员', '', '13700009621', 1),
         (9001, 'admin_channel_9001', 'admin', '平台管理员', '', '13700009001', 1)`,
    );

    const unauth = await call('GET', '/api/supplier/channel-goods');
    assert.equal(unauth.status, 401);

    const member = await login(9621);
    const captain = await login(9611);
    const admin = await login(9001);
    const supplierA = await login(9601);
    const supplierB = await login(9602);
    const supplierEmpty = await login(9603);

    for (const [token, label] of [
      [member, 'member'],
      [captain, 'captain'],
      [admin, 'admin'],
    ] as const) {
      const denied = await call('GET', '/api/supplier/channel-goods', token);
      assert.equal(denied.status, 403, `${label} 不得读取渠道商品`);
    }

    const emptyList = await call('GET', '/api/supplier/channel-goods', supplierEmpty);
    assert.equal(emptyList.status, 200);
    assert.equal(emptyList.result.total, 0);
    assert.deepEqual(emptyList.result.list, []);
    assertNoCost(emptyList.body, 'empty list');

    db.run(
      `INSERT INTO goods (id, captain_id, title, price_fen, original_price_fen, stock, status, source_type, supplier_id, audit_status, cost_price_fen, min_price_fen)
       VALUES
         (9701, 9601, '供应商甲·红富士苹果 10斤', 4590, 5590, 100, 1, 'supplier', 9601, 'approved', 2800, 3990),
         (9702, 9602, '供应商乙·压榨花生油 5L', 12900, 14900, 80, 1, 'supplier', 9602, 'approved', 9000, 11900)`,
    );
    db.run(
      `INSERT INTO goods_skus (goods_id, sku_name, price_fen, stock, sku_code)
       VALUES (9701, '10斤家庭装', 4590, 100, 'SKU-9701'), (9702, '5L桶装', 12900, 80, 'SKU-9702')`,
    );
    db.run(
      `INSERT INTO supplier_goods (id, supplier_id, title, supply_price_fen, retail_price_fen, stock, audit_status)
       VALUES
         (97011, 9601, '供应商甲·红富士苹果 10斤', 3600, 4590, 100, 2),
         (97021, 9602, '供应商乙·压榨花生油 5L', 9800, 12900, 80, 2)`,
    );

    const insertOrder = (
      sn: string,
      captainId: number,
      goodsId: number,
      title: string,
      sku: string,
      priceFen: number,
    ) => {
      const res = db.run(
        `INSERT INTO orders (order_sn, captain_id, buyer_id, buyer_nickname, paid_amount_fen, total_amount_fen, status)
         VALUES (?, ?, 9621, '普通团员', ?, ?, 20)`,
        [sn, captainId, priceFen, priceFen],
      );
      db.run(
        `INSERT INTO order_items (order_id, goods_id, goods_title, sku_name, price_fen, quantity, subtotal_fen)
         VALUES (?, ?, ?, ?, ?, 1, ?)`,
        [res.lastInsertRowid, goodsId, title, sku, priceFen, priceFen],
      );
    };
    insertOrder('CG-PO-A-1', 9611, 9701, '供应商甲·红富士苹果 10斤', '10斤家庭装', 4590);
    insertOrder('CG-PO-B-1', 9612, 9702, '供应商乙·压榨花生油 5L', '5L桶装', 12900);
    syncSupplierChannelGoodsFromOrders(db);

    const beforeB = db.all<Record<string, unknown>>(
      'SELECT id, supplier_id, supply_price_fen, updated_at FROM supplier_channel_goods WHERE supplier_id = 9602 ORDER BY id',
    );
    const beforeCount = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM supplier_channel_goods')?.c ?? 0);

    const listA = await call('GET', '/api/supplier/channel-goods', supplierA);
    assert.equal(listA.status, 200, JSON.stringify(listA.body));
    assert.equal(listA.result.total, 1);
    assert.equal(listA.result.list.length, 1);
    const rowA = listA.result.list[0] as Json;
    assertChannelGoodsShape(rowA, 'supplier A');
    assert.equal(rowA.supplierId, 9601);
    assert.equal(rowA.captainId, 9611);
    assert.equal(rowA.leader, '开团团长甲店');
    assert.equal(rowA.channelGoods, '供应商甲·红富士苹果 10斤');
    assert.equal(rowA.libraryGoods, '供应商甲·红富士苹果 10斤');
    assert.equal(rowA.libraryStatus, '在售');
    assert.equal(rowA.spec, '10斤家庭装');
    assert.equal(rowA.channelPriceFen, 3600);
    assert.equal(rowA.supplyPriceAvailable, true);
    assert.notEqual(rowA.channelPriceFen, 2800, '渠道供货价不得回落为成本价');
    assert.notEqual(rowA.channelPriceFen, 3990, '渠道供货价不得回落为控价');
    assertNoCost(listA.body, 'supplier A list');

    const afterAGetB = db.all<Record<string, unknown>>(
      'SELECT id, supplier_id, supply_price_fen, updated_at FROM supplier_channel_goods WHERE supplier_id = 9602 ORDER BY id',
    );
    assert.deepEqual(afterAGetB, beforeB, '供应商甲读取渠道商品不得改写供应商乙的数据');
    assert.equal(
      Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM supplier_channel_goods')?.c ?? 0),
      beforeCount,
      'GET 渠道商品不得写入数据库',
    );

    const listB = await call('GET', '/api/supplier/channel-goods', supplierB);
    assert.equal(listB.status, 200);
    assert.equal(listB.result.total, 1);
    const rowB = listB.result.list[0] as Json;
    assertChannelGoodsShape(rowB, 'supplier B');
    assert.equal(rowB.supplierId, 9602);
    assert.equal(rowB.channelPriceFen, 9800);
    assert.equal(
      listA.result.list.some((r: Json) => Number(r.supplierId) === 9602 || Number(r.id) === Number(rowB.id)),
      false,
      '供应商甲不得看到供应商乙的渠道商品',
    );
    assert.equal(
      listB.result.list.some((r: Json) => Number(r.supplierId) === 9601 || Number(r.id) === Number(rowA.id)),
      false,
      '供应商乙不得看到供应商甲的渠道商品',
    );

    const steal = await call('GET', `/api/supplier/channel-goods/${rowB.id}`, supplierA);
    assert.equal(steal.status, 404);
    const ownDetail = await call('GET', `/api/supplier/channel-goods/${rowA.id}`, supplierA);
    assert.equal(ownDetail.status, 200);
    assertChannelGoodsShape(ownDetail.result, 'supplier A detail');
    assertNoCost(ownDetail.body, 'supplier A detail');

    const filtered = await call(
      'GET',
      '/api/supplier/channel-goods?channelName=' + encodeURIComponent('红富士') + '&captainId=9611',
      supplierA,
    );
    assert.equal(filtered.status, 200);
    assert.equal(filtered.result.total, 1);

    const miss = await call('GET', '/api/supplier/channel-goods?channelName=' + encodeURIComponent('不存在的商品'), supplierA);
    assert.equal(miss.status, 200);
    assert.equal(miss.result.total, 0);
    assert.deepEqual(miss.result.list, []);

    const stillEmpty = await call('GET', '/api/supplier/channel-goods', supplierEmpty);
    assert.equal(stillEmpty.result.total, 0);
    assert.deepEqual(stillEmpty.result.list, []);

    const captainSteal = await call('GET', `/api/supplier/channel-goods/${rowA.id}`, captain);
    assert.equal(captainSteal.status, 403);

    db.run('UPDATE supplier_goods SET supply_price_fen = 3700 WHERE id = 97011');
    const refreshed = await call('GET', '/api/supplier/channel-goods', supplierA);
    assert.equal(refreshed.status, 200);
    assert.equal(refreshed.result.list[0].channelPriceFen, 3700, '商品库供货价变更后应返回新价格');

    db.run(
      `INSERT INTO goods (id, captain_id, title, price_fen, original_price_fen, stock, status, source_type, supplier_id, audit_status, cost_price_fen, min_price_fen)
       VALUES (9703, 9601, '供应商甲·无商品库供货价苹果', 4590, 5590, 40, 1, 'supplier', 9601, 'approved', 2800, 3990)`,
    );
    insertOrder('CG-PO-A-2', 9611, 9703, '供应商甲·无商品库供货价苹果', '默认规格', 4590);
    const missingPrice = await call(
      'GET',
      '/api/supplier/channel-goods?channelName=' + encodeURIComponent('无商品库供货价'),
      supplierA,
    );
    assert.equal(missingPrice.status, 200);
    assert.equal(missingPrice.result.total, 1);
    const missingRow = missingPrice.result.list[0] as Json;
    assertChannelGoodsShape(missingRow, 'missing supply price');
    assert.equal(missingRow.channelPriceFen, null);
    assert.equal(missingRow.supplyPriceFen, null);
    assert.equal(missingRow.channelSupplyPriceFen, null);
    assert.equal(missingRow.supplyPriceAvailable, false);
    assert.notEqual(missingRow.channelPriceFen, 3990);
    assert.notEqual(missingRow.channelPriceFen, 2800);
    assertNoCost(missingPrice.body, 'missing supply price');

    db.run(
      `INSERT INTO users (id, openid, role, nickname, shop_name, phone, status)
       VALUES
         (9604, 'sup_channel_9604', 'supplier', '渠道供应商丙', '渠道供应商丙', '13700009604', 1),
         (9613, 'cap_channel_9613', 'captain', '开团团长丙', '开团团长丙店', '13700009613', 1)`,
    );
    db.run(
      `INSERT INTO goods (id, captain_id, title, price_fen, original_price_fen, stock, status, source_type, supplier_id, audit_status, cost_price_fen, min_price_fen)
       VALUES (9704, 9613, '供应商丙·运行中新下单苹果', 4590, 5590, 30, 1, 'supplier', 9604, 'approved', 2800, 3990)`,
    );
    db.run(
      `INSERT INTO goods_skus (goods_id, sku_name, price_fen, stock, sku_code)
       VALUES (9704, '运行中规格', 4590, 30, 'SKU-9704')`,
    );
    const sku9704 = db.get<{ id: number }>('SELECT id FROM goods_skus WHERE goods_id = 9704 LIMIT 1');
    assert.ok(sku9704?.id);
    const memberOrder = await call('POST', '/api/orders', member, {
      captainId: 9613,
      receiverName: '普通团员',
      receiverPhone: '13700009621',
      receiverAddress: '测试地址',
      items: [{ goodsId: 9704, skuId: sku9704!.id, quantity: 1 }],
    });
    assert.equal(memberOrder.status, 201, JSON.stringify(memberOrder.body));

    const supplierC = await login(9604);
    const liveList = await call('GET', '/api/supplier/channel-goods', supplierC);
    assert.equal(liveList.status, 200, JSON.stringify(liveList.body));
    assert.equal(liveList.result.total, 1);
    const liveRow = liveList.result.list[0] as Json;
    assertChannelGoodsShape(liveRow, 'post-boot order');
    assert.equal(typeof liveRow.id, 'number');
    assert.ok(Number(liveRow.id) > 0, '运行中新下单后渠道商品必须立刻有 id');
    assert.ok(String(liveRow.createdAt || '').length > 0, '运行中新下单后 createdAt 不能为空');
    assert.equal(liveRow.captainId, 9613);
    assert.equal(liveRow.spec, '运行中规格');
    const liveDetail = await call('GET', `/api/supplier/channel-goods/${liveRow.id}`, supplierC);
    assert.equal(liveDetail.status, 200, JSON.stringify(liveDetail.body));
    assert.equal(liveDetail.result.id, liveRow.id);
    assert.equal(liveDetail.result.channelGoods, '供应商丙·运行中新下单苹果');
    assertNoCost(liveDetail.body, 'post-boot detail');

    console.log('CHANNEL GOODS SMOKE TESTS PASSED');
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
