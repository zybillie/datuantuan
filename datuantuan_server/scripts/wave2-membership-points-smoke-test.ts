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
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-wave2-mp-'));
  const dbPath = path.join(tmpDir, 'test.sqlite');
  const uploadsDir = path.join(tmpDir, 'uploads');
  const { app, db } = await buildApp({ dbPath, uploadsDir, logger: false });

  try {
    db.run(`INSERT OR IGNORE INTO users (id, openid, role, nickname, phone) VALUES
      (701, 'w2_cap_a', 'captain', '团长A', '13800000701'),
      (702, 'w2_cap_b', 'captain', '团长B', '13800000702'),
      (801, 'w2_buyer_1', 'member', '团员1', '13800000801'),
      (802, 'w2_buyer_2', 'member', '团员2', '13800000802'),
      (9002, 'w2_admin', 'admin', '平台超管', '13800009002')`);

    const login = async (userId: number) => {
      const r = await app.inject({ method: 'POST', url: '/api/auth/dev-login', payload: { userId } });
      assert.equal(r.statusCode, 200);
      return { authorization: `Bearer ${r.json().result.token}` };
    };

    const hCapA = await login(701);
    const hCapB = await login(702);
    const hBuyer1 = await login(801);
    const hBuyer2 = await login(802);

    // 1. 会员等级 CRUD + 跨团长 IDOR 防护
    const lv1Res = await app.inject({
      method: 'POST',
      url: '/api/membership/levels',
      headers: hCapA,
      payload: { levelNo: 1, name: '普通会员', minGrowth: 0, pointsRate: 1.0, benefitsDesc: '基础积分' },
    });
    assert.equal(lv1Res.statusCode, 200);
    const lv1Id = lv1Res.json().result.id;

    const lv2Res = await app.inject({
      method: 'POST',
      url: '/api/membership/levels',
      headers: hCapA,
      payload: { levelNo: 2, name: '黄金会员', minGrowth: 50, pointsRate: 2.0, discountRate: 0.95, benefitsDesc: '双倍积分' },
    });
    assert.equal(lv2Res.statusCode, 200);
    const lv2Id = lv2Res.json().result.id;

    const lvTmpRes = await app.inject({
      method: 'POST',
      url: '/api/membership/levels',
      headers: hCapA,
      payload: { levelNo: 3, name: '临时等级', minGrowth: 500, pointsRate: 3.0 },
    });
    assert.equal(lvTmpRes.statusCode, 200);
    const lvTmpId = lvTmpRes.json().result.id;

    const lvPut = await app.inject({
      method: 'PUT',
      url: `/api/membership/levels/${lv2Id}`,
      headers: hCapA,
      payload: { name: '黄金VIP', minGrowth: 50, pointsRate: 2.0 },
    });
    assert.equal(lvPut.statusCode, 200);
    assert.equal(lvPut.json().result.name, '黄金VIP');

    // 团长 B 越权改/删团长 A 等级 -> 403，列表看不到团长 A 等级
    assert.equal(
      (await app.inject({ method: 'PUT', url: `/api/membership/levels/${lv1Id}`, headers: hCapB, payload: { name: '篡改' } })).statusCode,
      403,
    );
    assert.equal(
      (await app.inject({ method: 'DELETE', url: `/api/membership/levels/${lvTmpId}`, headers: hCapB })).statusCode,
      403,
    );
    const capBLevels = await app.inject({ method: 'GET', url: '/api/membership/levels', headers: hCapB });
    assert.equal(capBLevels.statusCode, 200);
    assert.equal(capBLevels.json().result.list.length, 0);

    // 团长 A 删除临时等级
    assert.equal(
      (await app.inject({ method: 'DELETE', url: `/api/membership/levels/${lvTmpId}`, headers: hCapA })).statusCode,
      200,
    );
    okStep('会员等级 CRUD 与跨团长 IDOR 隔离通过');

    // 2. 订单确认收货自动累计成长值并发放积分 + 幂等防重
    const gRes = await app.inject({
      method: 'POST',
      url: '/api/goods',
      headers: hCapA,
      payload: { title: '大团团礼盒', priceFen: 6000, stock: 50 },
    });
    assert.equal(gRes.statusCode, 201);
    const goodsId = gRes.json().result.id;

    const actRes = await app.inject({
      method: 'POST',
      url: '/api/activities',
      headers: hCapA,
      payload: { title: '会员积分测试团', goods: [{ goodsId, priceFen: 6000, stock: 50 }] },
    });
    assert.equal(actRes.statusCode, 201);
    const actId = actRes.json().result.id;

    // 订单 1：60 元（6000 分），确认收货 -> 60 成长值 + 60 积分，自动升为 黄金VIP
    const o1Res = await app.inject({
      method: 'POST',
      url: '/api/orders',
      headers: hBuyer1,
      payload: { activityId: actId, items: [{ goodsId, quantity: 1 }], buyerName: '团员1', buyerPhone: '13800000801' },
    });
    assert.equal(o1Res.statusCode, 201);
    const o1Id = o1Res.json().result.id;
    db.run("UPDATE orders SET status = 30, paid_amount_fen = 6000, paid_at = datetime('now'), shipped_at = datetime('now') WHERE id = ?", [o1Id]);

    const c1 = await app.inject({ method: 'POST', url: `/api/orders/${o1Id}/confirm-receipt`, headers: hBuyer1 });
    assert.equal(c1.statusCode, 200);
    assert.equal(c1.json().result.membership_reward.awarded, true);
    assert.equal(c1.json().result.membership_reward.pointsEarned, 60);
    assert.equal(c1.json().result.membership_reward.growthEarned, 60);
    assert.equal(c1.json().result.membership_reward.levelName, '黄金VIP');

    // 重复确认收货 -> 幂等不重复发积分
    const c1Dup = await app.inject({ method: 'POST', url: `/api/orders/${o1Id}/confirm-receipt`, headers: hBuyer1 });
    assert.equal(c1Dup.statusCode, 200);
    assert.equal(c1Dup.json().result.membership_reward.awarded, false);

    // 订单 2：20 元（2000 分），此时已是 黄金VIP（2.0x）-> 20 成长值 + 40 积分，总计 80 成长值 / 100 积分
    const g2Res = await app.inject({
      method: 'POST',
      url: '/api/goods',
      headers: hCapA,
      payload: { title: '大团团小食', priceFen: 2000, stock: 50 },
    });
    assert.equal(g2Res.statusCode, 201);
    const g2Id = g2Res.json().result.id;
    const act2Res = await app.inject({
      method: 'POST',
      url: '/api/activities',
      headers: hCapA,
      payload: { title: '双倍积分团', goods: [{ goodsId: g2Id, priceFen: 2000, stock: 50 }] },
    });
    assert.equal(act2Res.statusCode, 201);
    const o2Res = await app.inject({
      method: 'POST',
      url: '/api/orders',
      headers: hBuyer1,
      payload: { activityId: act2Res.json().result.id, items: [{ goodsId: g2Id, quantity: 1 }], buyerName: '团员1', buyerPhone: '13800000801' },
    });
    assert.equal(o2Res.statusCode, 201);
    const o2Id = o2Res.json().result.id;
    db.run("UPDATE orders SET status = 30, paid_amount_fen = 2000, paid_at = datetime('now'), shipped_at = datetime('now') WHERE id = ?", [o2Id]);
    const c2 = await app.inject({ method: 'POST', url: `/api/orders/${o2Id}/confirm-receipt`, headers: hBuyer1 });
    assert.equal(c2.statusCode, 200);
    assert.equal(c2.json().result.membership_reward.pointsEarned, 40);
    assert.equal(c2.json().result.membership_reward.growthEarned, 20);

    const meRes = await app.inject({ method: 'GET', url: '/api/membership/me?captainId=701', headers: hBuyer1 });
    assert.equal(meRes.statusCode, 200);
    assert.equal(meRes.json().result.account.points_balance, 100);
    assert.equal(meRes.json().result.account.growth_value, 80);
    assert.equal(meRes.json().result.account.level_name, '黄金VIP');
    assert.equal(meRes.json().result.ledgers.total, 2);
    okStep('订单确认收货自动累计成长值、按等级倍率发积分与幂等防重通过');

    // 3. 团长调积分记流水 + 防负积分 + 跨团长 IDOR
    const capAMembers = await app.inject({ method: 'GET', url: '/api/membership/members', headers: hCapA });
    assert.equal(capAMembers.statusCode, 200);
    assert.equal(capAMembers.json().result.list.some((m: any) => m.user_id === 801 && m.points_balance === 100), true);

    const capBMembers = await app.inject({ method: 'GET', url: '/api/membership/members', headers: hCapB });
    assert.equal(capBMembers.statusCode, 200);
    assert.equal(capBMembers.json().result.list.length, 0);

    // 团长 B 尝试给团长 A 的团员 801 调积分 -> 403
    const crossAdj = await app.inject({
      method: 'POST',
      url: '/api/membership/members/801/points',
      headers: hCapB,
      payload: { delta: 50, remark: '越权加分' },
    });
    assert.equal(crossAdj.statusCode, 403);

    // 团长 A +50 -> 150, -30 -> 120
    const addPts = await app.inject({
      method: 'POST',
      url: '/api/membership/members/801/points',
      headers: hCapA,
      payload: { delta: 50, remark: '活动奖励' },
    });
    assert.equal(addPts.statusCode, 200);
    assert.equal(addPts.json().result.account.points_balance, 150);

    const subPts = await app.inject({
      method: 'POST',
      url: '/api/membership/members/801/points',
      headers: hCapA,
      payload: { delta: -30, remark: '手工核减' },
    });
    assert.equal(subPts.statusCode, 200);
    assert.equal(subPts.json().result.account.points_balance, 120);

    // 尝试扣成负数（-999）-> 409 且余额仍为 120
    const negPts = await app.inject({
      method: 'POST',
      url: '/api/membership/members/801/points',
      headers: hCapA,
      payload: { delta: -999, remark: '测试超扣' },
    });
    assert.equal(negPts.statusCode, 409);
    const meAfterNeg = await app.inject({ method: 'GET', url: '/api/membership/me?captainId=701', headers: hBuyer1 });
    assert.equal(meAfterNeg.json().result.account.points_balance, 120);
    okStep('团长调积分记流水、防负积分与跨团长 IDOR 防护通过');

    // 4. 积分商城商品 CRUD + 跨团长隔离
    const pg1Res = await app.inject({
      method: 'POST',
      url: '/api/points-mall/goods',
      headers: hCapA,
      payload: { title: '定制帆布袋', pointsPrice: 50, marketPriceFen: 3900, stock: 2, limitPerUser: 10, fulfillType: 'express' },
    });
    assert.equal(pg1Res.statusCode, 200);
    const pg1Id = pg1Res.json().result.id;

    const pg2Res = await app.inject({
      method: 'POST',
      url: '/api/points-mall/goods',
      headers: hCapA,
      payload: { title: '门店免费饮品券', pointsPrice: 40, stock: 1, fulfillType: 'verify' },
    });
    assert.equal(pg2Res.statusCode, 200);
    const pg2Id = pg2Res.json().result.id;

    // 团长 B 越权改/删团长 A 商品 -> 403
    assert.equal(
      (await app.inject({ method: 'PUT', url: `/api/points-mall/goods/${pg1Id}`, headers: hCapB, payload: { title: '篡改' } })).statusCode,
      403,
    );
    assert.equal(
      (await app.inject({ method: 'DELETE', url: `/api/points-mall/goods/${pg1Id}`, headers: hCapB })).statusCode,
      403,
    );

    // 买家未传 captainId 时只能看到关联团长上架商品；关联团长无上架商品时不得回落到全站商品
    const buyerGoods = await app.inject({ method: 'GET', url: '/api/points-mall/goods?page=1&pageSize=50', headers: hBuyer1 });
    assert.equal(buyerGoods.statusCode, 200);
    const buyerGoodsList = buyerGoods.json().result.list as Array<{ captain_id: number; id: number }>;
    assert.equal(buyerGoodsList.length > 0, true);
    assert.equal(buyerGoodsList.every((g) => Number(g.captain_id) === 701), true);

    const pgBRes = await app.inject({
      method: 'POST',
      url: '/api/points-mall/goods',
      headers: hCapB,
      payload: { title: '团长B积分商品', pointsPrice: 10, stock: 3, fulfillType: 'express' },
    });
    assert.equal(pgBRes.statusCode, 200);
    const pgBId = pgBRes.json().result.id;

    db.run(`INSERT OR IGNORE INTO users (id, openid, role, nickname, phone) VALUES
      (803, 'w2_buyer_iso', 'member', '隔离团员', '13800000803')`);
    db.run(
      `INSERT INTO member_accounts (captain_id, user_id, points_balance, growth_value)
       VALUES (701, 803, 80, 0)`,
    );
    const loginIso = await app.inject({ method: 'POST', url: '/api/auth/dev-login', payload: { userId: 803 } });
    assert.equal(loginIso.statusCode, 200);
    const hBuyerIso = { authorization: `Bearer ${loginIso.json().result.token}` };

    db.run('UPDATE points_goods SET status = 0 WHERE captain_id = 701');
    const isoEmpty = await app.inject({
      method: 'GET',
      url: '/api/points-mall/goods?page=1&pageSize=50',
      headers: hBuyerIso,
    });
    assert.equal(isoEmpty.statusCode, 200);
    assert.equal(isoEmpty.json().result.total, 0);
    assert.equal(
      (isoEmpty.json().result.list as Array<{ id: number }>).some((g) => Number(g.id) === pgBId),
      false,
    );
    db.run('UPDATE points_goods SET status = 1 WHERE id IN (?, ?)', [pg1Id, pg2Id]);

    const isoOwn = await app.inject({
      method: 'GET',
      url: '/api/points-mall/goods?page=1&pageSize=50',
      headers: hBuyerIso,
    });
    assert.equal(isoOwn.statusCode, 200);
    const isoOwnList = isoOwn.json().result.list as Array<{ captain_id: number; id: number }>;
    assert.equal(isoOwnList.every((g) => Number(g.captain_id) === 701), true);
    assert.equal(isoOwnList.some((g) => Number(g.id) === pgBId), false);

    const unboundBuyerGoods = await app.inject({
      method: 'GET',
      url: '/api/points-mall/goods?page=1&pageSize=50',
      headers: hBuyer2,
    });
    assert.equal(unboundBuyerGoods.statusCode, 200);
    assert.equal(unboundBuyerGoods.json().result.total, 0);
    okStep('积分商城商品 CRUD 与跨团长隔离通过');

    // 5. 积分兑换原子扣库存与积分：防超兑、防负积分
    const po1Res = await app.inject({
      method: 'POST',
      url: '/api/points-mall/orders',
      headers: hBuyer1,
      payload: { goodsId: pg1Id, quantity: 1, receiverName: '团员1', receiverPhone: '13800000801', receiverAddress: '上海徐汇区' },
    });
    assert.equal(po1Res.statusCode, 200);
    const po1Id = po1Res.json().result.order.id;
    assert.equal(po1Res.json().result.points_balance_after, 70);

    // 快递兑换缺少收货人/电话/地址 -> 400，且不扣库存与积分
    const missingAddr = await app.inject({
      method: 'POST',
      url: '/api/points-mall/orders',
      headers: hBuyer1,
      payload: { goodsId: pg1Id, quantity: 1 },
    });
    assert.equal(missingAddr.statusCode, 400);
    assert.equal(db.get<{ stock: number }>('SELECT stock FROM points_goods WHERE id = ?', [pg1Id])?.stock, 1);
    assert.equal(
      db.get<{ points_balance: number }>('SELECT points_balance FROM member_accounts WHERE captain_id = 701 AND user_id = 801')?.points_balance,
      70,
    );
    const missingPhone = await app.inject({
      method: 'POST',
      url: '/api/points-mall/orders',
      headers: hBuyer1,
      payload: { goodsId: pg1Id, quantity: 1, receiverName: '团员1', receiverAddress: '上海徐汇区' },
    });
    assert.equal(missingPhone.statusCode, 400);

    // 库存仅剩 1，尝试兑换 2 -> 409 防超兑，余额仍 70、库存仍 1
    const overStock = await app.inject({
      method: 'POST',
      url: '/api/points-mall/orders',
      headers: hBuyer1,
      payload: {
        goodsId: pg1Id,
        quantity: 2,
        receiverName: '团员1',
        receiverPhone: '13800000801',
        receiverAddress: '上海徐汇区',
      },
    });
    assert.equal(overStock.statusCode, 409);
    assert.equal(db.get<{ stock: number }>('SELECT stock FROM points_goods WHERE id = ?', [pg1Id])?.stock, 1);

    // 再兑 1 件商品1 -> 剩余积分 20，库存 0
    const po2Res = await app.inject({
      method: 'POST',
      url: '/api/points-mall/orders',
      headers: hBuyer1,
      payload: {
        goodsId: pg1Id,
        quantity: 1,
        receiverName: '团员1',
        receiverPhone: '13800000801',
        receiverAddress: '上海徐汇区',
      },
    });
    assert.equal(po2Res.statusCode, 200);
    const po2Id = po2Res.json().result.order.id;
    assert.equal(po2Res.json().result.points_balance_after, 20);
    assert.equal(db.get<{ stock: number }>('SELECT stock FROM points_goods WHERE id = ?', [pg1Id])?.stock, 0);

    // 积分仅剩 20，尝试兑换需 40 积分的商品2 -> 409 积分不足，且商品2库存原子回滚仍为 1
    const lowPts = await app.inject({
      method: 'POST',
      url: '/api/points-mall/orders',
      headers: hBuyer1,
      payload: { goodsId: pg2Id, quantity: 1 },
    });
    assert.equal(lowPts.statusCode, 409);
    assert.equal(db.get<{ stock: number }>('SELECT stock FROM points_goods WHERE id = ?', [pg2Id])?.stock, 1);
    assert.equal(
      db.get<{ points_balance: number }>('SELECT points_balance FROM member_accounts WHERE captain_id = 701 AND user_id = 801')?.points_balance,
      20,
    );
    okStep('积分兑换原子事务：防超库存、防负积分与失败回滚通过');

    // 6. 发货 / 核销 / 取消原子退回 + 跨角色/跨团长 IDOR 防护
    // 团长 B 看不到团长 A 订单，且无法 ship/verify/cancel -> 403
    const capBOrders = await app.inject({ method: 'GET', url: '/api/points-mall/orders', headers: hCapB });
    assert.equal(capBOrders.statusCode, 200);
    assert.equal(capBOrders.json().result.list.length, 0);

    assert.equal(
      (await app.inject({ method: 'PUT', url: `/api/points-mall/orders/${po1Id}/ship`, headers: hCapB, payload: { expressCompany: '顺丰', expressNo: 'SF1' } })).statusCode,
      403,
    );
    assert.equal(
      (await app.inject({ method: 'PUT', url: `/api/points-mall/orders/${po1Id}/verify`, headers: hCapB })).statusCode,
      403,
    );
    assert.equal(
      (await app.inject({ method: 'POST', url: `/api/points-mall/orders/${po1Id}/cancel`, headers: hCapB })).statusCode,
      403,
    );
    // 买家 2 越权取消买家 1 订单 -> 403
    assert.equal(
      (await app.inject({ method: 'POST', url: `/api/points-mall/orders/${po2Id}/cancel`, headers: hBuyer2 })).statusCode,
      403,
    );

    // 发货缺少快递公司或运单号 -> 400，订单仍待发货
    const shipEmpty = await app.inject({
      method: 'PUT',
      url: `/api/points-mall/orders/${po1Id}/ship`,
      headers: hCapA,
      payload: {},
    });
    assert.equal(shipEmpty.statusCode, 400);
    const shipNoCompany = await app.inject({
      method: 'PUT',
      url: `/api/points-mall/orders/${po1Id}/ship`,
      headers: hCapA,
      payload: { expressNo: 'SF123456789' },
    });
    assert.equal(shipNoCompany.statusCode, 400);
    const shipNoNo = await app.inject({
      method: 'PUT',
      url: `/api/points-mall/orders/${po1Id}/ship`,
      headers: hCapA,
      payload: { expressCompany: '顺丰速运' },
    });
    assert.equal(shipNoNo.statusCode, 400);
    assert.equal(db.get<{ status: string }>('SELECT status FROM points_orders WHERE id = ?', [po1Id])?.status, 'pending_ship');

    // 团长 A 发货 po1 -> shipped；买家尝试取消已发货订单 -> 409；团长 A 核销 po1 -> verified
    const ship1 = await app.inject({
      method: 'PUT',
      url: `/api/points-mall/orders/${po1Id}/ship`,
      headers: hCapA,
      payload: { expressCompany: '顺丰速运', expressNo: 'SF123456789' },
    });
    assert.equal(ship1.statusCode, 200);
    assert.equal(ship1.json().result.status, 'shipped');

    assert.equal(
      (await app.inject({ method: 'POST', url: `/api/points-mall/orders/${po1Id}/cancel`, headers: hBuyer1 })).statusCode,
      409,
    );

    const verify1 = await app.inject({
      method: 'PUT',
      url: `/api/points-mall/orders/${po1Id}/verify`,
      headers: hCapA,
    });
    assert.equal(verify1.statusCode, 200);
    assert.equal(verify1.json().result.status, 'verified');

    // 买家 1 取消待发货订单 po2 -> 积分 20 -> 70，库存 0 -> 1；重复取消 -> 409 不重复退回
    const cancel2 = await app.inject({
      method: 'POST',
      url: `/api/points-mall/orders/${po2Id}/cancel`,
      headers: hBuyer1,
      payload: { reason: '暂时不需要了' },
    });
    assert.equal(cancel2.statusCode, 200);
    assert.equal(cancel2.json().result.order.status, 'cancelled');
    assert.equal(cancel2.json().result.refunded_points, 50);
    assert.equal(cancel2.json().result.points_balance_after, 70);
    assert.equal(db.get<{ stock: number }>('SELECT stock FROM points_goods WHERE id = ?', [pg1Id])?.stock, 1);

    const cancel2Dup = await app.inject({
      method: 'POST',
      url: `/api/points-mall/orders/${po2Id}/cancel`,
      headers: hBuyer1,
    });
    assert.equal(cancel2Dup.statusCode, 409);
    assert.equal(
      db.get<{ points_balance: number }>('SELECT points_balance FROM member_accounts WHERE captain_id = 701 AND user_id = 801')?.points_balance,
      70,
    );

    // 用退回的 70 积分兑换核销类商品2（40 积分），测试错核销码 400 + 正确核销码 200
    const po3Res = await app.inject({
      method: 'POST',
      url: '/api/points-mall/orders',
      headers: hBuyer1,
      payload: { goodsId: pg2Id, quantity: 1 },
    });
    assert.equal(po3Res.statusCode, 200);
    const po3 = po3Res.json().result.order;
    assert.ok(po3.verify_code && po3.verify_code.length === 8);
    assert.equal(po3Res.json().result.points_balance_after, 30);

    assert.equal(
      (await app.inject({ method: 'PUT', url: `/api/points-mall/orders/${po3.id}/verify`, headers: hCapA, payload: {} })).statusCode,
      400,
    );
    assert.equal(
      (await app.inject({ method: 'PUT', url: `/api/points-mall/orders/${po3.id}/verify`, headers: hCapA, payload: { verifyCode: '00000000' } })).statusCode,
      400,
    );
    assert.equal(db.get<{ status: string }>('SELECT status FROM points_orders WHERE id = ?', [po3.id])?.status, 'pending_ship');
    const verify3 = await app.inject({
      method: 'PUT',
      url: `/api/points-mall/orders/${po3.id}/verify`,
      headers: hCapA,
      payload: { verifyCode: po3.verify_code },
    });
    assert.equal(verify3.statusCode, 200);
    assert.equal(verify3.json().result.status, 'verified');

    okStep('积分订单发货、核销码校验、取消原子退积分与库存、防重退与跨团长 IDOR 防护全部通过');

    // 7. 收藏与浏览（严格按 user_id 隔离、足迹去重更新、单删与清空）
    const fav1 = await app.inject({
      method: 'POST',
      url: '/api/favorites',
      headers: hBuyer1,
      payload: { targetType: 'goods', targetId: goodsId },
    });
    assert.equal(fav1.statusCode, 200);
    const fav1Id = fav1.json().result.id;
    assert.equal(fav1.json().result.title, '大团团礼盒');

    const fav1Dup = await app.inject({
      method: 'POST',
      url: '/api/favorites',
      headers: hBuyer1,
      payload: { targetType: 'goods', targetId: goodsId },
    });
    assert.equal(fav1Dup.statusCode, 200);
    assert.equal(fav1Dup.json().result.id, fav1Id);

    assert.equal((await app.inject({ method: 'GET', url: '/api/favorites', headers: hBuyer2 })).json().result.total, 0);
    assert.equal((await app.inject({ method: 'DELETE', url: `/api/favorites/${fav1Id}`, headers: hBuyer2 })).statusCode, 403);
    assert.equal((await app.inject({ method: 'DELETE', url: `/api/favorites/${fav1Id}`, headers: hBuyer1 })).statusCode, 200);

    const bh1 = await app.inject({
      method: 'POST',
      url: '/api/browse-history',
      headers: hBuyer1,
      payload: { targetType: 'activity', targetId: actId },
    });
    assert.equal(bh1.statusCode, 200);
    const bh1Id = bh1.json().result.id;
    const bh1Again = await app.inject({
      method: 'POST',
      url: '/api/browse-history',
      headers: hBuyer1,
      payload: { targetType: 'activity', targetId: actId },
    });
    assert.equal(bh1Again.statusCode, 200);
    assert.equal(bh1Again.json().result.id, bh1Id);
    assert.equal(bh1Again.json().result.view_count, 2);

    const bh2 = await app.inject({
      method: 'POST',
      url: '/api/browse-history',
      headers: hBuyer1,
      payload: { targetType: 'goods', targetId: goodsId },
    });
    assert.equal(bh2.statusCode, 200);
    assert.equal((await app.inject({ method: 'GET', url: '/api/browse-history', headers: hBuyer1 })).json().result.total, 2);
    assert.equal((await app.inject({ method: 'DELETE', url: `/api/browse-history?id=${bh1Id}`, headers: hBuyer2 })).statusCode, 403);
    assert.equal((await app.inject({ method: 'DELETE', url: `/api/browse-history?id=${bh1Id}`, headers: hBuyer1 })).statusCode, 200);
    assert.equal((await app.inject({ method: 'DELETE', url: '/api/browse-history', headers: hBuyer1 })).statusCode, 200);
    assert.equal((await app.inject({ method: 'GET', url: '/api/browse-history', headers: hBuyer1 })).json().result.total, 0);
    okStep('收藏与浏览记录 CRUD、去重计数、单删/清空与跨用户 IDOR 防护通过');

    // 8. 推广链接（按 captain_id 严格隔离、自有域名链接、resolve 累加点击数）
    const plRes = await app.inject({
      method: 'POST',
      url: '/api/promo-links',
      headers: hCapA,
      payload: { targetType: 'activity', targetId: actId },
    });
    assert.equal(plRes.statusCode, 200);
    const pl = plRes.json().result;
    assert.ok(pl.share_url.startsWith('https://pf.ntmanong.cn/p/'));
    assert.ok(pl.mini_path.includes(`id=${actId}`));

    const resolved1 = await app.inject({ method: 'GET', url: `/api/promo-links/resolve/${pl.code}` });
    assert.equal(resolved1.statusCode, 200);
    assert.equal(resolved1.json().result.click_count, 1);

    assert.equal((await app.inject({ method: 'GET', url: '/api/promo-links', headers: hCapB })).json().result.total, 0);
    assert.equal((await app.inject({ method: 'DELETE', url: `/api/promo-links/${pl.id}`, headers: hCapB })).statusCode, 403);
    assert.equal((await app.inject({ method: 'DELETE', url: `/api/promo-links/${pl.id}`, headers: hCapA })).statusCode, 200);
    okStep('推广链接生成、自有域名解析点击计数与跨团长 IDOR 防护通过');

    // 9. 渠道订阅码（按 captain_id 严格隔离、扫码归因与自动关注团长）
    const ccRes = await app.inject({
      method: 'POST',
      url: '/api/channel-codes',
      headers: hCapA,
      payload: { name: '线下海报A', channelTag: 'poster_a' },
    });
    assert.equal(ccRes.statusCode, 200);
    const cc = ccRes.json().result;
    assert.ok(cc.share_url.startsWith('https://pf.ntmanong.cn/c/'));

    const sub1 = await app.inject({
      method: 'POST',
      url: `/api/channel-codes/${cc.code}/subscribe`,
      headers: hBuyer2,
    });
    assert.equal(sub1.statusCode, 200);
    assert.equal(sub1.json().result.followed, true);
    assert.equal(sub1.json().result.newly_subscribed, true);
    assert.equal(sub1.json().result.channel.scan_count, 1);
    assert.equal(sub1.json().result.channel.subscribe_count, 1);

    const sub2 = await app.inject({
      method: 'POST',
      url: `/api/channel-codes/${cc.code}/subscribe`,
      headers: hBuyer2,
    });
    assert.equal(sub2.statusCode, 200);
    assert.equal(sub2.json().result.channel.scan_count, 2);
    assert.equal(sub2.json().result.channel.subscribe_count, 1);

    const followHit = db.get<{ id: number }>('SELECT id FROM captain_follows WHERE follower_id = 802 AND captain_id = 701');
    assert.ok(followHit?.id);

    assert.equal((await app.inject({ method: 'GET', url: '/api/channel-codes', headers: hCapB })).json().result.total, 0);
    assert.equal((await app.inject({ method: 'DELETE', url: `/api/channel-codes/${cc.id}`, headers: hCapB })).statusCode, 403);
    assert.equal((await app.inject({ method: 'DELETE', url: `/api/channel-codes/${cc.id}`, headers: hCapA })).statusCode, 200);
    okStep('渠道订阅码创建、扫码归因幂等计数、自动关注团长与跨团长 IDOR 防护通过');

    // 10. 卡券核销（按 captain_id 严格隔离、防跨团长核销 403、防重复核销 409、防过期核销 409、核销日志）
    const v1Res = await app.inject({
      method: 'POST',
      url: '/api/vouchers',
      headers: hCapA,
      payload: { title: '满50减10体验券', voucherType: 'discount', faceValueFen: 1000, userId: 801, expiresAt: '2099-12-31 23:59:59' },
    });
    assert.equal(v1Res.statusCode, 200);
    const v1 = v1Res.json().result;
    assert.ok(v1.code.startsWith('VCH'));

    const vExpRes = await app.inject({
      method: 'POST',
      url: '/api/vouchers',
      headers: hCapA,
      payload: { title: '已过期测试券', expiresAt: '2020-01-01 00:00:00' },
    });
    assert.equal(vExpRes.statusCode, 200);
    assert.equal(
      (await app.inject({ method: 'POST', url: '/api/vouchers/verify', headers: hCapA, payload: { code: vExpRes.json().result.code } })).statusCode,
      409,
    );

    assert.equal((await app.inject({ method: 'GET', url: '/api/vouchers', headers: hBuyer1 })).json().result.total, 1);
    assert.equal((await app.inject({ method: 'GET', url: '/api/vouchers', headers: hBuyer2 })).json().result.total, 0);

    assert.equal(
      (await app.inject({ method: 'POST', url: '/api/vouchers/verify', headers: hCapB, payload: { code: v1.code } })).statusCode,
      403,
    );

    const vfy1 = await app.inject({
      method: 'POST',
      url: '/api/vouchers/verify',
      headers: hCapA,
      payload: { code: v1.code, remark: '到店扫码核销' },
    });
    assert.equal(vfy1.statusCode, 200);
    assert.equal(vfy1.json().result.voucher.status, 'verified');
    assert.equal(vfy1.json().result.voucher.verified_by, 701);

    assert.equal(
      (await app.inject({ method: 'POST', url: '/api/vouchers/verify', headers: hCapA, payload: { code: v1.code } })).statusCode,
      409,
    );

    assert.equal((await app.inject({ method: 'GET', url: '/api/vouchers/logs', headers: hCapA })).json().result.total, 1);
    assert.equal((await app.inject({ method: 'GET', url: '/api/vouchers/logs', headers: hCapB })).json().result.total, 0);
    okStep('卡券发放、有效期校验、原子核销防重 409、核销日志与跨团长 IDOR 防护通过');

    // 11. 流量神器（浏览/分享/点击统计、自动推进任务、防重复领取 409 与跨团长 IDOR 403）
    const tasksA0 = await app.inject({ method: 'GET', url: '/api/traffic/tasks', headers: hCapA });
    assert.equal(tasksA0.statusCode, 200);
    assert.ok(tasksA0.json().result.total >= 3);
    const shareTask = tasksA0.json().result.list.find((t: { task_key: string }) => t.task_key === 'share_activity_3');
    assert.ok(shareTask);

    // 未达成前不可领取 -> 409
    assert.equal((await app.inject({ method: 'POST', url: `/api/traffic/tasks/${shareTask.id}/claim`, headers: hCapA })).statusCode, 409);

    // 上报 3 次分享事件 + 1 次浏览事件
    for (let i = 0; i < 3; i++) {
      const ev = await app.inject({
        method: 'POST',
        url: '/api/traffic/events',
        headers: hBuyer1,
        payload: { captainId: 701, activityId: actId, eventType: 'share', channel: 'wechat_group' },
      });
      assert.equal(ev.statusCode, 200);
    }
    assert.equal(
      (await app.inject({
        method: 'POST',
        url: '/api/traffic/events',
        headers: hBuyer2,
        payload: { activityId: actId, eventType: 'view', channel: 'poster' },
      })).statusCode,
      200,
    );

    const ovA = await app.inject({ method: 'GET', url: '/api/traffic/overview?days=7', headers: hCapA });
    assert.equal(ovA.statusCode, 200);
    assert.equal(ovA.json().result.shares, 3);
    assert.equal(ovA.json().result.views, 1);

    // 团长 B 看不到团长 A 的流量数据，且越权领团长 A 的任务 -> 403
    const ovB = await app.inject({ method: 'GET', url: '/api/traffic/overview?days=7', headers: hCapB });
    assert.equal(ovB.json().result.shares, 0);
    assert.equal((await app.inject({ method: 'POST', url: `/api/traffic/tasks/${shareTask.id}/claim`, headers: hCapB })).statusCode, 403);

    // 团长 A 正常领取 -> 200，重复领取 -> 409
    const claim1 = await app.inject({ method: 'POST', url: `/api/traffic/tasks/${shareTask.id}/claim`, headers: hCapA });
    assert.equal(claim1.statusCode, 200);
    assert.equal(claim1.json().result.status, 'claimed');
    assert.equal((await app.inject({ method: 'POST', url: `/api/traffic/tasks/${shareTask.id}/claim`, headers: hCapA })).statusCode, 409);
    okStep('流量神器统计、事件自动推任务、领取防重 409 与跨团长 IDOR 防护通过');

    // 12. 绑新赚钱（邀请码绑定、防自绑 400、防重绑 409、首单结算入账与幂等防重）
    const invSum = await app.inject({ method: 'GET', url: '/api/invite/summary', headers: hCapA });
    assert.equal(invSum.statusCode, 200);
    const invCode = invSum.json().result.inviteCode;
    assert.ok(invCode.startsWith('INV'));

    // 自绑拦截 -> 400
    assert.equal(
      (await app.inject({ method: 'POST', url: '/api/invite/bind', headers: hCapA, payload: { inviteCode: invCode } })).statusCode,
      400,
    );

    // 买家 2 绑定团长 A -> 200，重复绑定 -> 409
    const bindOk = await app.inject({ method: 'POST', url: '/api/invite/bind', headers: hBuyer2, payload: { inviteCode: invCode } });
    assert.equal(bindOk.statusCode, 200);
    assert.equal(
      (await app.inject({ method: 'POST', url: '/api/invite/bind', headers: hBuyer2, payload: { inviteCode: invCode } })).statusCode,
      409,
    );

    // 写入一笔买家 2 的已完成订单，触发首单结算
    const oInv = db.run(
      `INSERT INTO orders (order_sn, activity_id, buyer_id, captain_id, total_amount_fen, status, paid_at)
       VALUES ('ORD_INV_001', ?, 802, 701, 6800, 40, datetime('now'))`,
      [actId],
    );
    const invOrderId = Number(oInv.lastInsertRowid);
    // 团长 B 越权结算 -> 403
    assert.equal(
      (await app.inject({ method: 'POST', url: '/api/invite/settle-order', headers: hCapB, payload: { orderId: invOrderId } })).statusCode,
      403,
    );
    // 团长 A 结算 -> settled=true, amountFen=500；重复结算幂等 settled=false
    const st1 = await app.inject({ method: 'POST', url: '/api/invite/settle-order', headers: hCapA, payload: { orderId: invOrderId } });
    assert.equal(st1.statusCode, 200);
    assert.equal(st1.json().result.settled, true);
    assert.equal(st1.json().result.amountFen, 500);
    const st2 = await app.inject({ method: 'POST', url: '/api/invite/settle-order', headers: hCapA, payload: { orderId: invOrderId } });
    assert.equal(st2.json().result.settled, false);

    // 团长 A 查记录与收益有 1 条，团长 B 为 0 条
    assert.equal((await app.inject({ method: 'GET', url: '/api/invite/records', headers: hCapA })).json().result.total, 1);
    assert.equal((await app.inject({ method: 'GET', url: '/api/invite/rewards', headers: hCapA })).json().result.total, 1);
    assert.equal((await app.inject({ method: 'GET', url: '/api/invite/records', headers: hCapB })).json().result.total, 0);
    okStep('绑新赚钱邀请绑定、防自绑/防重绑、首单奖励幂等结算与记录隔离通过');

    // 13. 红包中心（团长发包、买家原子领取防超领 409、防重复超限 409、满减门槛校验 400、原子核销防重 409 与跨用户 IDOR 403）
    const rpCampRes = await app.inject({
      method: 'POST',
      url: '/api/red-packets/campaigns',
      headers: hCapA,
      payload: {
        title: '满30减5专享红包',
        packetType: 'full_reduction',
        amountFen: 500,
        minOrderFen: 3000,
        totalQuantity: 1,
        perUserLimit: 1,
        expiresAt: '2099-12-31 23:59:59',
      },
    });
    assert.equal(rpCampRes.statusCode, 200);
    const rpCampId = rpCampRes.json().result.id;

    // 团长 B 越权修改团长 A 红包活动 -> 403
    assert.equal(
      (await app.inject({ method: 'PATCH', url: `/api/red-packets/campaigns/${rpCampId}`, headers: hCapB, payload: { status: 'paused' } })).statusCode,
      403,
    );

    // 买家 1 领取 -> 200，重复领取 -> 409（超限），买家 2 领取 -> 409（已领完）
    const rpClaim1 = await app.inject({ method: 'POST', url: `/api/red-packets/campaigns/${rpCampId}/claim`, headers: hBuyer1 });
    assert.equal(rpClaim1.statusCode, 200);
    const rpId = rpClaim1.json().result.id;
    assert.equal((await app.inject({ method: 'POST', url: `/api/red-packets/campaigns/${rpCampId}/claim`, headers: hBuyer1 })).statusCode, 409);
    assert.equal((await app.inject({ method: 'POST', url: `/api/red-packets/campaigns/${rpCampId}/claim`, headers: hBuyer2 })).statusCode, 409);

    // 买家 2 看不到且不能核销买家 1 红包 -> 403
    assert.equal((await app.inject({ method: 'GET', url: '/api/red-packets/my', headers: hBuyer2 })).json().result.total, 0);
    assert.equal(
      (await app.inject({
        method: 'POST',
        url: '/api/red-packets/redeem',
        headers: hBuyer2,
        payload: { redPacketId: rpId, orderId: 9991, orderAmountFen: 5000 },
      })).statusCode,
      403,
    );

    // 未满门槛 -> 400
    assert.equal(
      (await app.inject({
        method: 'POST',
        url: '/api/red-packets/redeem',
        headers: hBuyer1,
        payload: { redPacketId: rpId, orderId: 9991, orderAmountFen: 2000 },
      })).statusCode,
      400,
    );

    // 正常核销 -> 200，重复核销 -> 409
    const rpRedeem = await app.inject({
      method: 'POST',
      url: '/api/red-packets/redeem',
      headers: hBuyer1,
      payload: { redPacketId: rpId, orderId: 9991, orderAmountFen: 5000 },
    });
    assert.equal(rpRedeem.statusCode, 200);
    assert.equal(rpRedeem.json().result.discountFen, 500);
    assert.equal(
      (await app.inject({
        method: 'POST',
        url: '/api/red-packets/redeem',
        headers: hBuyer1,
        payload: { redPacketId: rpId, orderId: 9992, orderAmountFen: 5000 },
      })).statusCode,
      409,
    );
    okStep('红包中心发包、原子领取防超领/防重领 409、门槛校验 400、核销防重 409 与 IDOR 防护通过');


    console.log(`\nWave 2 membership & points mall smoke test PASSED (${stepNo}/${stepNo} checks).`);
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
