import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildApp } from '../src/app.js';

process.env.ALLOW_DEV_LOGIN = 'true';
process.env.RATE_LIMIT_DISABLED = 'true';

type Json = Record<string, any>;

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-activity-visibility-'));
  const { app, db } = await buildApp({
    dbPath: path.join(tmpDir, 'test.sqlite'),
    uploadsDir: path.join(tmpDir, 'uploads'),
    logger: false,
  });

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
    const capA = await login(9101);
    const capB = await login(9102);
    const reseller = await login(9201);
    const member = await login(9304);

    const goodsA = await call('POST', '/api/goods', capA, { title: '可见性苹果', priceFen: 3990, stock: 20 });
    assert.equal(goodsA.status, 201);
    const goodsAId = Number(goodsA.result.id);
    const goodsB = await call('POST', '/api/goods', capB, { title: '可见性橙子', priceFen: 4590, stock: 18 });
    assert.equal(goodsB.status, 201);
    const goodsBId = Number(goodsB.result.id);

    const publicAct = await call('POST', '/api/activities', capA, {
      title: '团长A公开在售团-可见性',
      goods: [{ goodsId: goodsAId, priceFen: 3990, stock: 20 }],
    });
    assert.equal(publicAct.status, 201);
    const publicActId = Number(publicAct.result.id);

    const offlineAct = await call('POST', '/api/activities', capA, {
      title: '团长A已下架已审核团',
      goods: [{ goodsId: goodsAId, priceFen: 3990, stock: 20 }],
    });
    assert.equal(offlineAct.status, 201);
    const offlineActId = Number(offlineAct.result.id);
    db.run("UPDATE activities SET status = 4, audit_status = 'approved' WHERE id = ?", [offlineActId]);

    const anonActs = await call('GET', '/api/activities?page=1&pageSize=200');
    assert.equal(anonActs.status, 200);
    const anonActIds = ((anonActs.result.list || []) as Json[]).map((a) => Number(a.id));
    assert.ok(anonActIds.includes(publicActId), '公开列表应包含已审核在售团');
    assert.equal(anonActIds.includes(offlineActId), false, 'status=4 且已审核的活动不得出现在公开列表');
    for (const row of (anonActs.result.list || []) as Json[]) {
      assert.notEqual(Number(row.status), 4, '公开列表不得返回已下架活动');
    }

    const memberActs = await call('GET', '/api/activities?page=1&pageSize=200', member);
    const memberActIds = ((memberActs.result.list || []) as Json[]).map((a) => Number(a.id));
    assert.equal(memberActIds.includes(offlineActId), false, '团员列表不得包含已下架活动');

    const offlineDetail = await call('GET', '/api/activities/' + offlineActId);
    assert.equal(offlineDetail.status, 404, '未登录不得查看已下架活动详情');
    const memberOfflineDetail = await call('GET', '/api/activities/' + offlineActId, member);
    assert.equal(memberOfflineDetail.status, 404, '团员不得查看已下架活动详情');

    const capAActs = await call('GET', '/api/activities?page=1&pageSize=200', capA);
    const capAActIds = ((capAActs.result.list || []) as Json[]).map((a) => Number(a.id));
    assert.ok(capAActIds.includes(offlineActId), '所属团长管理列表仍应看到自己的已下架团');

    const pendingSupply = await call('POST', '/api/activities', capA, {
      title: '团长A待审供货团',
      goods: [{ goodsId: goodsAId, priceFen: 3990, stock: 20 }],
    });
    assert.equal(pendingSupply.status, 201);
    const pendingSupplyId = Number(pendingSupply.result.id);
    db.run(
      "UPDATE activities SET is_supply_source = 1, supply_captain_id = 9101, status = 1, audit_status = 'pending' WHERE id = ?",
      [pendingSupplyId],
    );

    const approvedSupply = await call('POST', '/api/activities', capA, {
      title: '团长A已审供货团',
      goods: [{ goodsId: goodsAId, priceFen: 3990, stock: 20 }],
    });
    assert.equal(approvedSupply.status, 201);
    const approvedSupplyId = Number(approvedSupply.result.id);
    db.run(
      "UPDATE activities SET is_supply_source = 1, supply_captain_id = 9101, status = 1, audit_status = 'approved' WHERE id = ?",
      [approvedSupplyId],
    );

    const market = await call('GET', '/api/resell/market/activities', reseller);
    assert.equal(market.status, 200, JSON.stringify(market.body));
    const marketIds = ((market.result.list || []) as Json[]).map((a) => Number(a.id));
    assert.ok(marketIds.includes(approvedSupplyId), '已审核供货团应出现在帮卖市场');
    assert.equal(marketIds.includes(pendingSupplyId), false, '待审供货团不得出现在帮卖市场');
    assert.equal(marketIds.includes(8209), false, '种子待审核团不得出现在帮卖市场');

    await call('POST', '/api/follows/9101', member);
    const followBefore = await call('GET', '/api/follows/captains?limit=50', member);
    const followRowBefore = ((followBefore.result.list || []) as Json[]).find((r) => Number(r.captainId) === 9101);
    assert.ok(followRowBefore, '团员应能看到已关注团长');
    assert.ok(String(followRowBefore.latestActivityTitle || ''), '关注列表应展示公开活动标题');

    const pendingTitle = await call('POST', '/api/activities', capA, {
      title: 'LEAK-PENDING-TITLE',
      goods: [{ goodsId: goodsAId, priceFen: 3990, stock: 20 }],
    });
    db.run("UPDATE activities SET audit_status = 'pending' WHERE id = ?", [Number(pendingTitle.result.id)]);

    const hiddenTitle = await call('POST', '/api/activities', capA, {
      title: 'LEAK-HIDDEN-TITLE（隐藏）',
      goods: [{ goodsId: goodsAId, priceFen: 3990, stock: 20 }],
    });
    db.run("UPDATE activities SET activity_type = 'evaluation' WHERE id = ?", [Number(hiddenTitle.result.id)]);

    const draftTitle = await call('POST', '/api/activities', capA, {
      title: 'LEAK-DRAFT-TITLE',
      status: 0,
      goods: [{ goodsId: goodsAId, priceFen: 3990, stock: 20 }],
    });
    assert.equal(Number(draftTitle.result.status), 0);

    const offlineTitle = await call('POST', '/api/activities', capA, {
      title: 'LEAK-OFFLINE-TITLE',
      goods: [{ goodsId: goodsAId, priceFen: 3990, stock: 20 }],
    });
    db.run("UPDATE activities SET status = 4, audit_status = 'approved' WHERE id = ?", [Number(offlineTitle.result.id)]);

    const follows = await call('GET', '/api/follows/captains?limit=50', member);
    assert.equal(follows.status, 200);
    const followRow = ((follows.result.list || []) as Json[]).find((r) => Number(r.captainId) === 9101);
    assert.ok(followRow);
    const leakedTitles = ['LEAK-PENDING-TITLE', 'LEAK-HIDDEN-TITLE（隐藏）', 'LEAK-DRAFT-TITLE', 'LEAK-OFFLINE-TITLE'];
    assert.equal(
      leakedTitles.includes(String(followRow.latestActivityTitle || '')),
      false,
      '关注列表不得暴露待审、隐藏、草稿或已下架标题: ' + followRow.latestActivityTitle,
    );
    assert.equal(String(followRow.latestActivityTitle || '').includes('隐藏'), false);
    assert.equal(String(followRow.latestActivityTitle || '').includes('LEAK-'), false);

    const fallback = await call('GET', '/api/follows/captains?followerId=999999&limit=50');
    assert.equal(fallback.status, 200);
    for (const row of (fallback.result.list || []) as Json[]) {
      const title = String(row.latestActivityTitle || '');
      assert.equal(leakedTitles.includes(title), false, '公开兜底关注列表不得暴露非公开标题: ' + title);
      assert.equal(title.includes('LEAK-'), false);
    }

    const extraB = await call('POST', '/api/activities', capB, {
      title: '团长B进行中团-可见性',
      goods: [{ goodsId: goodsBId, priceFen: 4590, stock: 18 }],
    });
    assert.equal(extraB.status, 201);

    const statsA = await call('GET', '/api/stats/overview', capA);
    const statsB = await call('GET', '/api/stats/overview', capB);
    assert.equal(statsA.status, 200);
    assert.equal(statsB.status, 200);
    const ownA = Number(
      db.get<{ c: number }>('SELECT COUNT(*) AS c FROM activities WHERE status = 1 AND captain_id = 9101')?.c ?? 0,
    );
    const ownB = Number(
      db.get<{ c: number }>('SELECT COUNT(*) AS c FROM activities WHERE status = 1 AND captain_id = 9102')?.c ?? 0,
    );
    const siteOngoing = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM activities WHERE status = 1')?.c ?? 0);
    assert.equal(Number(statsA.result.catalog.ongoingActivitiesCount), ownA, '团长A概览进行中团数只能统计自己的');
    assert.equal(Number(statsB.result.catalog.ongoingActivitiesCount), ownB, '团长B概览进行中团数只能统计自己的');
    assert.notEqual(ownA, siteOngoing, '夹具应保证全站进行中团数大于团长A自己的数量');
    assert.notEqual(
      Number(statsA.result.catalog.ongoingActivitiesCount),
      siteOngoing,
      '团长概览不得返回全站进行中团数',
    );

    console.log('activity-visibility smoke tests passed');
  } finally {
    await app.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
