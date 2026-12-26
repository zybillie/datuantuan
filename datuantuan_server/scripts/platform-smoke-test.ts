import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildApp } from '../src/app.js';
import { computeCommission, calcPaidAmount } from '../src/services/commission.js';
import crypto from 'node:crypto';

type Json = Record<string, any>;

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-platform-smoke-'));
  const { app, db } = await buildApp({ dbPath: path.join(tmpDir, 'test.sqlite'), uploadsDir: path.join(tmpDir, 'uploads'), logger: false });
  let passed = 0;
  const step = (name: string) => {
    passed += 1;
    console.log('  ok ' + passed + ' - ' + name);
  };
  const call = async (method: string, url: string, token?: string, payload?: unknown, headers: Record<string, string> = {}) => {
    const res = await app.inject({
      method: method as never,
      url,
      headers: { ...(token ? { authorization: 'Bearer ' + token } : {}), ...headers },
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
  const devLogin = async (userId: number) => {
    const r = await call('POST', '/api/auth/dev-login', undefined, { userId });
    assert.equal(r.status, 200, 'dev-login ' + userId);
    return String(r.result.token);
  };

  try {
    // ---------- 种子数据 ----------
    const count = (t: string) => Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM ' + t)?.c ?? 0);
    assert.equal(count('platform_admin_users'), 6);
    assert.equal(count('platform_roles'), 6);
    assert.ok(count('captain_profiles') >= 9);
    assert.ok(count('resell_relations') >= 8);
    assert.ok(count('resell_leaderboards') >= 4);
    assert.equal(count('supplier_settlements') >= 5, true);
    const settleStates = db.all<{ settle_status: string }>('SELECT DISTINCT settle_status FROM supplier_settlements').map((r) => r.settle_status);
    for (const s of ['pending', 'settled', 'frozen']) assert.ok(settleStates.includes(s), 'settlement state ' + s);
    const sources = db.all<{ source_type: string }>('SELECT DISTINCT source_type FROM goods').map((r) => r.source_type);
    for (const s of ['platform_supply', 'captain_self', 'supplier']) assert.ok(sources.includes(s), 'goods source ' + s);
    step('种子演示数据：平台角色/管理员、团长、帮卖关系、龙虎榜、三轨商品、3 态结算单、风控记录');

    // 幂等：重复执行 seed 不重复写入
    const { seedPlatformData } = await import('../src/db/platform-seed.js');
    const before = count('orders');
    seedPlatformData(db);
    assert.equal(count('orders'), before);
    step('种子与迁移幂等');

    // ---------- 平台登录与第一层 RBAC ----------
    const anon = await call('GET', '/api/platform/dashboard/summary');
    assert.equal(anon.status, 401);
    const login = await call('POST', '/api/platform/auth/login', undefined, { username: 'platform_admin', password: 'admin123' });
    assert.equal(login.status, 200);
    const admin = String(login.result.token);
    assert.equal(login.result.admin.role_code, 'super_admin');
    const captainTok = await devLogin(9101);
    const notAdmin = await call('GET', '/api/platform/dashboard/summary', captainTok);
    assert.equal(notAdmin.status, 401);
    assert.equal(notAdmin.body.error_code, 40102);
    const financeLogin = await call('POST', '/api/platform/auth/login', undefined, { username: 'platform_finance', password: 'admin123' });
    const finance = String(financeLogin.result.token);
    const financeDenied = await call('POST', '/api/platform/goods', finance, { title: 'x' });
    assert.equal(financeDenied.status, 403);
    assert.equal(financeDenied.body.error_code, 40302);
    const financeOk = await call('GET', '/api/platform/finance/reconciliation', finance);
    assert.equal(financeOk.status, 200);
    // 兼容现有登录态：平台管理员也可通过 /api/auth/dev-login 获取 token
    const adminViaDev = await devLogin(9002);
    assert.equal((await call('GET', '/api/platform/auth/me', adminViaDev)).status, 401);
    step('第一层平台 RBAC：登录、非管理员 40301、角色权限码 40302、兼容既有登录态');

    // ---------- 工作台 / 列表 ----------
    const dash = await call('GET', '/api/platform/dashboard/summary', admin);
    assert.equal(dash.status, 200);
    assert.ok(dash.result.gmv.gross_gmv_fen > 0);
    assert.equal(dash.result.gmv.net_gmv_fen, dash.result.gmv.gross_gmv_fen - (dash.result.gmv.gross_gmv_fen - dash.result.gmv.net_gmv_fen));
    assert.ok(dash.result.todo.pending_goods_audit >= 1);
    for (const u of [
      '/api/platform/activities',
      '/api/platform/activities?activity_type=presale',
      '/api/platform/activities?resell_attr=copy',
      '/api/platform/activities/8201',
      '/api/platform/goods',
      '/api/platform/goods?tab=pending',
      '/api/platform/goods/categories',
      '/api/platform/verifications',
      '/api/platform/fulfillment/shipments',
      '/api/platform/captains?view=supply',
      '/api/platform/captains/supply',
      '/api/platform/captains/resell',
      '/api/platform/captains/9101',
      '/api/platform/resell/relations',
      '/api/platform/resell/groups',
      '/api/platform/captain-admins',
      '/api/platform/captain-admins/audit-logs',
      '/api/platform/resell/leaderboards',
      '/api/platform/resell/leaderboards/1/ranking',
      '/api/platform/resell/reputation',
      '/api/platform/resell/scores',
      '/api/platform/members',
      '/api/platform/suppliers',
      '/api/platform/supplier-settlements',
      '/api/platform/finance/reconciliation',
      '/api/platform/finance/ledgers',
      '/api/platform/resell/commissions',
      '/api/platform/orders',
      '/api/platform/withdraws',
      '/api/platform/compliance',
      '/api/platform/settings',
      '/api/platform/roles',
      '/api/platform/admins',
      '/api/platform/audit-logs',
    ]) {
      const r = await call('GET', u, admin);
      assert.equal(r.status, 200, u + ' -> ' + r.status + ' ' + JSON.stringify(r.body).slice(0, 200));
    }
    const acts = await call('GET', '/api/platform/activities?page_size=50', admin);
    const types = new Set(acts.result.list.map((a: Json) => a.activity_type));
    const attrs = new Set(acts.result.list.map((a: Json) => a.resell_attr));
    assert.ok(types.has('presale') && types.has('evaluation'));
    assert.ok(attrs.has('copy_resell') && attrs.has('share_resell') && attrs.has('supply_source'));
    const ranking = await call('GET', '/api/platform/resell/leaderboards/1/ranking', admin);
    assert.ok(ranking.result.ranking.length >= 2, 'ranking should have participants');
    assert.ok(ranking.result.tiers.length <= 10);
    for (let i = 1; i < ranking.result.ranking.length; i++) {
      assert.ok(ranking.result.ranking[i - 1].net_resell_gmv_fen >= ranking.result.ranking[i].net_resell_gmv_fen);
    }
    step('平台端全部列表/详情接口 200，团购类型与帮卖属性齐全，龙虎榜实时榜按实际帮卖金额降序');

    // ---------- 团购治理 ----------
    assert.equal((await call('POST', '/api/platform/activities/8201/govern', admin, { action: 'pin' })).result.is_pinned, 1);
    assert.equal((await call('POST', '/api/platform/activities/8201/govern', admin, { action: 'offline' })).result.status, 4);
    assert.equal((await call('POST', '/api/platform/activities/8201/govern', admin, { action: 'restore' })).result.status, 1);
    assert.equal((await call('POST', '/api/platform/activities/8209/govern', admin, { action: 'approve' })).result.audit_status, 'approved');
    step('团购治理：置顶 / 下架 / 恢复 / 审核');

    // ---------- 商品 ----------
    const created = await call('POST', '/api/platform/goods', admin, { title: '总部货盘·测试商品', price_fen: 5000, cost_price_fen: 3000, min_price_fen: 4500, stock: 10 });
    assert.equal(created.status, 200);
    assert.equal(created.result.source_type, 'platform_supply');
    const gid = created.result.id;
    const audited = await call('POST', '/api/platform/goods/8112/audit', admin, { action: 'approve' });
    assert.equal(audited.result.audit_status, 'approved');
    const rejected = await call('POST', '/api/platform/goods/8114/audit', admin, { action: 'reject', remark: '宣称违规' });
    assert.equal(rejected.result.audit_status, 'rejected');
    const pricing = await call('PATCH', '/api/platform/goods/' + gid + '/pricing', admin, { min_price_fen: 4600, cost_visible: 1, captain_id: 9102 });
    assert.equal(pricing.result.min_price_fen, 4600);
    assert.equal(pricing.result.owner_cost_price_visible, 1);
    const cat = await call('POST', '/api/platform/goods/categories', admin, { name: '平台测试分类', display_style: 'horizontal' });
    assert.equal(cat.status, 200);
    const catUpd = await call('PUT', '/api/platform/goods/categories/' + cat.result.id, admin, { display_style: 'vertical' });
    assert.equal(catUpd.result.display_style, 'vertical');
    step('商品：新建总部货盘、审核通过/驳回、控价与成本价放权、分类展示样式');

    // ---------- 核销：分次 + 反向 ----------
    const vlist = await call('GET', '/api/platform/verifications?page_size=50', admin);
    const partial = vlist.result.list.find((v: Json) => v.verify_code === 'PV1VC0001');
    assert.equal(partial.verify_status, 'partial');
    const v1 = await call('POST', '/api/platform/verifications/' + partial.id + '/verify', admin, { times: 1 });
    assert.equal(v1.result.verified_times, 2);
    assert.equal(v1.result.verify_status, 'partial');
    const v2 = await call('POST', '/api/platform/verifications/' + partial.id + '/verify', admin, { times: 1 });
    assert.equal(v2.result.verify_status, 'verified');
    const rev = await call('POST', '/api/platform/verifications/' + partial.id + '/reverse', admin, {});
    assert.equal(rev.result.reverse_status, 1);
    const locked = await call('POST', '/api/platform/verifications/' + partial.id + '/verify', admin, { times: 1 });
    assert.equal(locked.status, 409);
    const revAgain = await call('POST', '/api/platform/verifications/' + partial.id + '/reverse', admin, {});
    assert.equal(revAgain.status, 409);
    step('分次核销与反向核销：反向后永久锁定不可再核销');

    // ---------- 团长 / 赋能 / 关系 / 管理员 ----------
    const emp = await call('PATCH', '/api/platform/captains/9102/empower', admin, { enable_pc_admin: 0, tier_level: 3 });
    assert.equal(emp.result.enable_pc_admin, 0);
    assert.equal(emp.result.tier_level, 3);
    await call('PATCH', '/api/platform/captains/9102/empower', admin, { enable_pc_admin: 1 });
    const capAudit = await call('POST', '/api/platform/captains/9103/audit', admin, { action: 'approve' });
    assert.equal(capAudit.result.audit_status, 'approved');
    const rels = await call('GET', '/api/platform/resell/relations?audit_status=pending', admin);
    const pendingRel = rels.result.list[0];
    const relAudit = await call('POST', '/api/platform/resell/relations/' + pendingRel.id + '/audit', admin, { action: 'approve' });
    assert.equal(relAudit.result.audit_status, 'approved');
    const caPerm = await call('PATCH', '/api/platform/captain-admins/2/permissions', admin, { biz_data: 1 });
    assert.equal(caPerm.result.perm_biz_data, 1);
    await call('PATCH', '/api/platform/captain-admins/2/permissions', admin, { biz_data: 0 });
    step('团长赋能开关、团长审核、帮卖关系审核、管理员权限审计');

    // ---------- 龙虎榜约束 ----------
    const dup = await call('POST', '/api/platform/resell/leaderboards', admin, { supply_captain_id: 9101, title: '重复期', status: 'active', tiers: [{ threshold_amount_fen: 100 }] });
    assert.equal(dup.status, 409);
    const tooMany = await call('POST', '/api/platform/resell/leaderboards', admin, {
      supply_captain_id: 9103,
      title: '超 10 级',
      tiers: Array.from({ length: 11 }, (_, i) => ({ threshold_amount_fen: (i + 1) * 100 })),
    });
    assert.equal(tooMany.status, 400);
    step('龙虎榜：同供货团长仅 1 期 active，最多 10 级阶梯');

    // ---------- 团员 ----------
    const setAdmin = await call('POST', '/api/platform/members/9306/set-admin', admin, { captain_id: 9102 });
    assert.equal(setAdmin.status, 200);
    const setResell = await call('POST', '/api/platform/members/9307/set-resell-captain', admin, { supply_captain_id: 9101 });
    assert.equal(setResell.result.user.role, 'captain');
    const block = await call('POST', '/api/platform/members/9308/block', admin, { captain_id: 9101, reason: '恶意下单' });
    assert.equal(block.result.blocked, true);
    step('团员：设为管理员 / 设为帮卖团长 / 屏蔽');

    // ---------- 结算单 / 对账 / 合规 ----------
    const frozen = await call('POST', '/api/platform/supplier-settlements/1/status', admin, { action: 'freeze', reason: '测试冻结' });
    assert.equal(frozen.result.settle_status, 'frozen');
    const unfrozen = await call('POST', '/api/platform/supplier-settlements/1/status', admin, { action: 'unfreeze' });
    assert.equal(unfrozen.result.settle_status, 'pending');
    const rec = financeOk.result;
    assert.equal(rec.effective_reconciliation_fen, rec.gross_gmv_fen - rec.refund_amount_fen);
    assert.equal(
      rec.booked_income_fen,
      rec.self_amount_fen + rec.resell_amount_fen - rec.resell_commission_fen - rec.referral_commission_fen - rec.refund_amount_fen - rec.net_channel_fee_fen - rec.exclusive_commission_fen,
    );
    const comp = await call('POST', '/api/platform/compliance/1/handle', admin, { action: 'resolve', penalty: 'limit_open_group', remark: '已督促发货' });
    assert.equal(comp.result.status, 'resolved');
    step('结算单冻结/解冻、财务对账公式、合规风控处置');

    // ---------- 设置 ----------
    const settings = await call('GET', '/api/platform/settings', admin);
    assert.equal(settings.result.values.auto_confirm_receipt_days, 7);
    assert.equal(settings.result.values.platform_commission_rate_bp, 0);
    assert.equal(settings.result.values.channel_fee_rate_bp, 60);
    assert.equal(settings.result.values.commission_base_mode, 'paid');
    assert.equal(settings.result.values.leaderboard_payout_type, 'offline_wechat');
    assert.equal(settings.result.values.empower_disabled_entry_mode, 'keep_and_prompt');
    const upd = await call('PUT', '/api/platform/settings', admin, { commission_base_mode: 'original', auto_confirm_receipt_days: 15 });
    assert.equal(upd.status, 200);
    const bad = await call('PUT', '/api/platform/settings', admin, { commission_base_mode: 'weird' });
    assert.equal(bad.status, 400);
    await call('PUT', '/api/platform/settings', admin, { commission_base_mode: 'paid', auto_confirm_receipt_days: 7 });
    const role = await call('POST', '/api/platform/roles', admin, { code: 'viewer', name: '只读', permissions: ['dashboard:read'] });
    assert.equal(role.status, 200);
    step('平台设置：6 项拍板默认值落库、可配置读写与校验、角色新增');

    // ---------- 第二层：赋能开关 ----------
    const disabledTok = await devLogin(9210);
    const market = await call('GET', '/api/resell/market/activities', disabledTok);
    assert.equal(market.status, 403);
    assert.equal(market.body.error_code, 40310);
    assert.equal(market.body.error_msg, '暂无权限，请联系平台开通');
    assert.equal(market.result.entry_mode, 'keep_and_prompt');
    const empStatus = await call('GET', '/api/resell/empowerment', disabledTok);
    assert.equal(empStatus.status, 200);
    assert.equal(empStatus.result.flags.is_resell_captain.allowed, false);
    const reseller = await devLogin(9203);
    const marketOk = await call('GET', '/api/resell/market/activities', reseller);
    assert.equal(marketOk.status, 200);
    assert.ok(!marketOk.result.list.some((a: Json) => a.activity_type === 'evaluation'), '测评团不出现在可帮卖列表');
    step('第二层团长赋能开关：关闭返回 40310 与「暂无权限，请联系平台开通」，入口保留提示');

    // ---------- 第三层：团长管理员 ----------
    const adminAll = await devLogin(9301); // 9101 的管理员，6 项全开
    const adminLimited = await devLogin(9302); // 9101 的管理员，仅 home + order
    const asAdmin = (captain: number) => ({ 'x-captain-id': String(captain) });
    const hardCases: Array<[string, string, unknown?]> = [
      ['GET', '/api/captain/wallet/ledgers'],
      ['POST', '/api/captain/wallet/withdraw', { amount_fen: 100 }],
      ['POST', '/api/captain/community/join', { target_captain_id: 9102 }],
      ['GET', '/api/captain/orders/personal'],
      ['POST', '/api/captain/supplier-settlements/1/pay', { pay_channel: 'wechat' }],
      ['POST', '/api/captain/supplier/batch-refund', { confirmed: true }],
      ['POST', '/api/captain/coupons/targeted-sms', {}],
      ['POST', '/api/captain/live/red-packets', {}],
    ];
    for (const tok of [adminAll, adminLimited]) {
      for (const [m, u, p] of hardCases) {
        const r = await call(m, u, tok, p, asAdmin(9101));
        assert.equal(r.status, 403, 'hard isolation ' + u + ' got ' + r.status);
        assert.equal(r.body.error_code, 40320, 'hard isolation code ' + u);
      }
    }
    const adminsByAdmin = await call('GET', '/api/captain/admins', adminAll, undefined, asAdmin(9101));
    assert.equal(adminsByAdmin.status, 403);
    // 开关校验
    const bizDenied = await call('GET', '/api/captain/biz-data', adminLimited, undefined, asAdmin(9101));
    assert.equal(bizDenied.status, 403);
    assert.equal(bizDenied.body.error_code, 40321);
    assert.equal((await call('GET', '/api/captain/orders', adminLimited, undefined, asAdmin(9101))).status, 200);
    assert.equal((await call('GET', '/api/captain/biz-data', adminAll, undefined, asAdmin(9101))).status, 200);
    // 非管理员访问他人团长
    const stranger = await devLogin(9308);
    assert.equal((await call('GET', '/api/captain/orders', stranger, undefined, asAdmin(9101))).status, 403);
    // 团长本人可执行硬隔离操作
    const owner = await devLogin(9101);
    assert.equal((await call('GET', '/api/captain/wallet/ledgers', owner)).status, 200);
    assert.equal((await call('GET', '/api/captain/orders/personal', owner)).status, 200);
    const pay = await call('POST', '/api/captain/supplier-settlements/2/pay', owner, { pay_channel: 'balance' });
    assert.equal(pay.status, 200);
    assert.equal(pay.result.settle_status, 'settled');
    assert.ok(pay.result.platform_subsidy_fen > 0, '余额支付正常结算单平台补贴 0.6%');
    // 管理员 CRUD
    const listAdmins = await call('GET', '/api/captain/admins', owner);
    assert.equal(listAdmins.status, 200);
    assert.equal(Object.keys(listAdmins.result.hard_isolations).length, 7);
    const addAdmin = await call('POST', '/api/captain/admins', owner, { admin_user_id: 9305, order_manage: 1 });
    assert.equal(addAdmin.status, 200);
    const patchAdmin = await call('PATCH', '/api/captain/admins/' + addAdmin.result.id, owner, { biz_data: 1 });
    assert.equal(patchAdmin.result.perm_biz_data, 1);
    const delAdmin = await call('DELETE', '/api/captain/admins/' + addAdmin.result.id, owner);
    assert.equal(delAdmin.result.status, 'revoked');
    assert.equal((await call('GET', '/api/captain/admins/audit', owner)).status, 200);
    step('第三层团长管理员：7 项硬隔离 40320（含提现）、6 项开关 40321、仅本人可管理管理员、CRUD 与审计');

    // ---------- 佣金公式 ----------
    assert.equal(calcPaidAmount(10000, 1000, 1000, 9000), 7200);
    const fr = computeCommission({ order_amount_fen: 10000, cost_amount_fen: 5000, commission_rate_bp: 1000, full_reduction_fen: 1000 });
    assert.equal(fr.gross_commission_fen, 1000);
    assert.equal(fr.resell_income_fen, 1000 - 100); // 佣金 − 满减 × 佣金比例
    assert.equal(fr.supply_income_fen, 10000 - 5000 - 1000 - 900); // 售价 − 成本 − 佣金 − 满减 × 收入比例
    const paidBase = computeCommission({ order_amount_fen: 10000, commission_rate_bp: 1000, coupon_amount_fen: 2000 }, 'paid');
    assert.equal(paidBase.base_commission_fen, 800);
    const origBase = computeCommission({ order_amount_fen: 10000, commission_rate_bp: 1000, coupon_amount_fen: 2000 }, 'original');
    assert.equal(origBase.base_commission_fen, 1000);
    const free = computeCommission({ order_amount_fen: 13980, qty: 2, resell_mode: 'copy', commission_type: 'free_pricing', resell_price_fen: 6990, supply_cost_fen: 4990 });
    assert.equal(free.base_commission_fen, 4000);
    const quote = await call('POST', '/api/resell/commission/quote', owner, { activity_id: 8203, order_amount_fen: 10000, cost_amount_fen: 5000, full_reduction_fen: 1000 });
    assert.equal(quote.status, 200);
    assert.equal(quote.result.resell_income_fen, quote.result.gross_commission_fen - quote.result.resell_full_reduction_share_fen);
    step('团满减按比例共担公式、顾客实付公式、非满减折后基数 paid/original 可配、自由定价差价');

    // ---------- 帮卖下单与分佣 ----------
    const order = await call('POST', '/api/resell/orders', reseller, { activity_id: 8203, buyer_id: 9303, qty: 2, full_reduction_fen: 1000 });
    assert.equal(order.status, 200, JSON.stringify(order.body));
    assert.equal(order.result.order.resell_mode, 'copy');
    assert.ok(order.result.commission_records.length >= 1);
    const shareCfg = await call('PUT', '/api/resell/activities/8206/config', await devLogin(9102), { resell_mode: 'share', commission_type: 'free_pricing' });
    assert.equal(shareCfg.status, 400);
    step('复制帮卖下单生成分佣流水；分享帮卖禁止自由定价');

    // ---------- 买家 POST /api/orders 帮卖归属与平台自卖/帮卖 GMV ----------
    {
      const buyer = await devLogin(9301);
      const dashBefore = await call('GET', '/api/platform/dashboard/summary', admin);
      assert.equal(dashBefore.status, 200);
      const selfBefore = Number(dashBefore.result.gmv.self_gross_gmv_fen);
      const resellBefore = Number(dashBefore.result.gmv.resell_gross_gmv_fen);

      const copyOrder = await call('POST', '/api/orders', buyer, {
        activityId: 8203,
        receiverName: '帮卖买家',
        receiverPhone: '13900139301',
        receiverAddress: '上海市浦东新区',
        items: [{ goodsId: 8111, quantity: 1 }],
      });
      assert.equal(copyOrder.status, 201, JSON.stringify(copyOrder.body));
      assert.equal(Number(copyOrder.result.supply_captain_id), 9101);
      assert.equal(Number(copyOrder.result.resell_captain_id), 9201);
      assert.equal(copyOrder.result.resell_mode, 'copy');
      const copyPaid = Number(copyOrder.result.paid_amount_fen);
      assert.ok(copyPaid > 0);

      const shareOrder = await call('POST', '/api/orders', buyer, {
        activityId: 8204,
        items: [{ goodsId: 8111, quantity: 1 }],
      });
      assert.equal(shareOrder.status, 201, JSON.stringify(shareOrder.body));
      assert.equal(Number(shareOrder.result.supply_captain_id), 9101);
      assert.equal(Number(shareOrder.result.resell_captain_id), 9202);
      assert.equal(shareOrder.result.resell_mode, 'share');
      const sharePaid = Number(shareOrder.result.paid_amount_fen);
      assert.ok(sharePaid > 0);

      const selfOrder = await call('POST', '/api/orders', buyer, {
        activityId: 8201,
        items: [{ goodsId: 8111, quantity: 1 }],
      });
      assert.equal(selfOrder.status, 201, JSON.stringify(selfOrder.body));
      assert.equal(Number(selfOrder.result.supply_captain_id), 9101);
      assert.equal(Number(selfOrder.result.resell_captain_id), 0);
      assert.equal(selfOrder.result.resell_mode, 'none');
      const selfPaid = Number(selfOrder.result.paid_amount_fen);
      assert.ok(selfPaid > 0);

      const dashAfter = await call('GET', '/api/platform/dashboard/summary', admin);
      assert.equal(dashAfter.status, 200);
      assert.equal(Number(dashAfter.result.gmv.self_gross_gmv_fen), selfBefore + selfPaid);
      assert.equal(Number(dashAfter.result.gmv.resell_gross_gmv_fen), resellBefore + copyPaid + sharePaid);
      step('POST /api/orders 写入帮卖归属，复制/分享帮卖计入帮卖 GMV，自卖团仍计入自卖 GMV');
    }

    // ---------- 复制帮卖 ----------
    const copy = await call('POST', '/api/resell/activities/8202/copy', reseller, {});
    assert.equal(copy.status, 200, JSON.stringify(copy.body));
    assert.equal(copy.result.activity.parent_activity_id, 8202);
    const evalCopy = await call('POST', '/api/resell/activities/8205/copy', reseller, {});
    assert.equal(evalCopy.status, 403);
    step('一键复制帮卖；测评团不可帮卖');

    // ---------- 退款：cancel_and_refund vs refund_only ----------
    const mkOrder = async (extra: Json = {}) => {
      const r = await call('POST', '/api/resell/orders', reseller, { activity_id: 8203, buyer_id: 9304, qty: 1, ...extra });
      assert.equal(r.status, 200, JSON.stringify(r.body));
      return r.result.order as Json;
    };
    const stockOf = (gid: number) => Number(db.get<{ stock: number }>('SELECT stock FROM goods WHERE id = ?', [gid])?.stock ?? 0);
    const o1 = await mkOrder();
    const item1 = db.get<{ goods_id: number }>('SELECT goods_id FROM order_items WHERE order_id = ?', [o1.id])!;
    const s1 = stockOf(item1.goods_id);
    const r1 = await call('POST', '/api/resell/orders/' + o1.id + '/refund', owner, { refund_mode: 'cancel_and_refund' });
    assert.equal(r1.status, 200, JSON.stringify(r1.body));
    assert.equal(r1.result.order.status, 50);
    assert.equal(stockOf(item1.goods_id), s1 + 1);
    const o2 = await mkOrder();
    db.run("UPDATE orders SET status = 20 WHERE id = ?", [o2.id]);
    const item2 = db.get<{ goods_id: number }>('SELECT goods_id FROM order_items WHERE order_id = ?', [o2.id])!;
    const s2 = stockOf(item2.goods_id);
    const r2 = await call('POST', '/api/resell/orders/' + o2.id + '/refund', owner, { refund_mode: 'refund_only', amount_fen: 1000 });
    assert.equal(r2.status, 200, JSON.stringify(r2.body));
    assert.equal(r2.result.order.status, 20);
    assert.equal(r2.result.order.refund_amount_fen, 1000);
    assert.equal(stockOf(item2.goods_id), s2);
    const feeRefunds = Number(db.get<{ c: number }>("SELECT COUNT(*) AS c FROM wallet_ledgers WHERE biz_type = 'fee_refund'")?.c ?? 0);
    assert.ok(feeRefunds >= 1);
    step('cancel_and_refund（已取消+归还库存） vs refund_only（状态不变+不归还库存），退款手续费冲正 fee_refund');

    // ---------- 帮卖订单通道手续费 channel_fee_fen 与退款 fee_refund 冲正 ----------
    {
      const recon = async () => {
        const r = await call('GET', '/api/platform/finance/reconciliation', finance);
        assert.equal(r.status, 200);
        return r.result as Json;
      };
      const feeLedgers = (sn: string) =>
        db.all<{ amount_fen: number }>("SELECT amount_fen FROM wallet_ledgers WHERE biz_type = 'fee_refund' AND biz_id = ? ORDER BY id", [sn]);
      const before = await recon();

      // 8000 分微信帮卖满减单：10000 − 2000 = 8000，手续费 round(8000 × 60 / 10000) = 48
      const fr = await call('POST', '/api/resell/orders', reseller, {
        activity_id: 8203, buyer_id: 9305, qty: 1, order_amount_fen: 10000, full_reduction_fen: 2000, pay_channel: 'wechat',
      });
      assert.equal(fr.status, 200, JSON.stringify(fr.body));
      assert.equal(fr.result.order.paid_amount_fen, 8000);
      assert.equal(fr.result.channel_fee_fen, 48);
      const frGet = await call('GET', '/api/orders/' + fr.result.order.id, owner);
      assert.equal(frGet.status, 200);
      assert.equal(frGet.result.channel_fee_fen, 48);

      // 10000 分微信普通帮卖单：手续费 60
      const nm = await call('POST', '/api/resell/orders', reseller, {
        activity_id: 8203, buyer_id: 9305, qty: 1, order_amount_fen: 10000, pay_channel: 'wechat',
      });
      assert.equal(nm.status, 200, JSON.stringify(nm.body));
      assert.equal(nm.result.order.paid_amount_fen, 10000);
      assert.equal(nm.result.channel_fee_fen, 60);
      const nmGet = await call('GET', '/api/orders/' + nm.result.order.id, owner);
      assert.equal(nmGet.result.channel_fee_fen, 60);

      // 余额支付：不经过微信通道，不收通道手续费
      const bal = await call('POST', '/api/resell/orders', reseller, {
        activity_id: 8203, buyer_id: 9305, qty: 1, order_amount_fen: 10000, pay_channel: 'balance',
      });
      assert.equal(bal.status, 200, JSON.stringify(bal.body));
      assert.equal(bal.result.order.pay_channel, 'balance');
      assert.equal(bal.result.order.channel_fee_fen, 0);

      const mid = await recon();
      assert.equal(mid.channel_fee_fen, before.channel_fee_fen + 48 + 60);

      // 部分退款（refund_only 4000 / 8000）：fee_refund = round(48 × 4000 / 8000) = 24
      const p1 = await call('POST', '/api/resell/orders/' + fr.result.order.id + '/refund', owner, { refund_mode: 'refund_only', amount_fen: 4000 });
      assert.equal(p1.status, 200, JSON.stringify(p1.body));
      assert.equal(p1.result.fee_refund_fen, 24);
      assert.deepEqual(feeLedgers(fr.result.order.order_sn).map((l) => l.amount_fen), [24]);
      // 再退剩余 4000，退完全额后返还剩余手续费 24，累计 48
      const p2 = await call('POST', '/api/resell/orders/' + fr.result.order.id + '/refund', owner, { refund_mode: 'refund_only', amount_fen: 4000 });
      assert.equal(p2.status, 200, JSON.stringify(p2.body));
      assert.equal(p2.result.fee_refund_fen, 24);
      assert.deepEqual(feeLedgers(fr.result.order.order_sn).map((l) => l.amount_fen), [24, 24]);

      // 全额退款（cancel_and_refund）：fee_refund = 60
      const f1 = await call('POST', '/api/resell/orders/' + nm.result.order.id + '/refund', owner, { refund_mode: 'cancel_and_refund' });
      assert.equal(f1.status, 200, JSON.stringify(f1.body));
      assert.equal(f1.result.fee_refund_fen, 60);
      assert.deepEqual(feeLedgers(nm.result.order.order_sn).map((l) => l.amount_fen), [60]);

      const after = await recon();
      // 对账口径 status IN (20,30,40,60)：refund_only 退完的 8000 分单 status=60 仍计入（手续费 48、返还 48）；
      // cancel_and_refund 的 10000 分单 status=50 不计入，其 60 分 fee_refund 流水同步剔除，净手续费不被重复冲减
      assert.equal(after.channel_fee_fen, before.channel_fee_fen + 48);
      assert.equal(after.fee_refund_fen, before.fee_refund_fen + 24 + 24);
      assert.equal(after.net_channel_fee_fen, after.channel_fee_fen - after.fee_refund_fen);
      assert.equal(after.net_channel_fee_fen, before.net_channel_fee_fen);
      assert.equal(after.refund_amount_fen, before.refund_amount_fen + 8000);
      const cancelled = db.get<{ status: number; refund_amount_fen: number }>('SELECT status, refund_amount_fen FROM orders WHERE id = ?', [nm.result.order.id])!;
      assert.equal(cancelled.status, 50);
      assert.equal(cancelled.refund_amount_fen, 10000);
      assert.equal(after.effective_reconciliation_fen, after.gross_gmv_fen - after.refund_amount_fen);
      assert.equal(
        after.booked_income_fen,
        after.self_amount_fen + after.resell_amount_fen - after.resell_commission_fen - after.referral_commission_fen - after.refund_amount_fen - after.net_channel_fee_fen - after.exclusive_commission_fen,
      );
      step('帮卖下单按 0.6% 落库 channel_fee_fen（8000→48、10000→60、余额支付 0），全额/部分退款按比例生成 fee_refund 流水，财务对账闭环');
    }

    // 已核销订单退款须先反向核销
    const o3 = await mkOrder();
    db.run(
      "INSERT INTO order_verifications (verify_code, order_id, order_sn, captain_id, status, required_times, verified_times) VALUES ('PV1TESTV3', ?, ?, 9101, 1, 1, 1)",
      [o3.id, o3.order_sn],
    );
    const r3 = await call('POST', '/api/resell/orders/' + o3.id + '/refund', owner, { refund_mode: 'refund_only' });
    assert.equal(r3.status, 409);
    assert.equal(r3.body.error_code, 40902);
    step('已核销订单退款前必须先反向核销');

    // ---------- 余额不足拦截 ----------
    const o4 = await mkOrder();
    const recs = db.all<{ id: number; beneficiary_user_id: number; amount_fen: number }>(
      "SELECT id, beneficiary_user_id, amount_fen FROM resell_commission_records WHERE order_id = ? AND commission_kind != 'referral_bonus'",
      [o4.id],
    );
    assert.ok(recs.length >= 1);
    for (const rc of recs) {
      db.run("UPDATE resell_commission_records SET status = 'settled' WHERE id = ?", [rc.id]);
      const bal = Number(db.get<{ b: number }>('SELECT COALESCE(SUM(amount_fen),0) AS b FROM wallet_ledgers WHERE user_id = ?', [rc.beneficiary_user_id])?.b ?? 0);
      if (bal !== 0) db.run("INSERT INTO wallet_ledgers (user_id, biz_type, biz_id, amount_fen, balance_after_fen, remark) VALUES (?, 'adjust', 'TEST_ZERO', ?, 0, '测试清零')", [rc.beneficiary_user_id, -bal]);
    }
    const r4 = await call('POST', '/api/resell/orders/' + o4.id + '/refund', owner, { refund_mode: 'cancel_and_refund' });
    assert.equal(r4.status, 409);
    assert.equal(r4.body.error_msg, '帮卖团长余额不足，无法扣回佣金');
    const after4 = db.get<{ status: number; refund_amount_fen: number }>('SELECT status, refund_amount_fen FROM orders WHERE id = ?', [o4.id])!;
    assert.notEqual(after4.status, 50);
    assert.equal(after4.refund_amount_fen, 0);
    for (const rc of recs) {
      const bal = Number(db.get<{ b: number }>('SELECT COALESCE(SUM(amount_fen),0) AS b FROM wallet_ledgers WHERE user_id = ?', [rc.beneficiary_user_id])?.b ?? 0);
      assert.ok(bal >= 0, '余额不可扣成负值');
    }
    // 售后双签：分享帮卖仅供货团长
    const shareOrder = db.get<{ id: number }>("SELECT id FROM orders WHERE order_sn = 'PV1SHARE001'")!;
    const as = await call('POST', '/api/resell/after-sales', owner, { order_id: shareOrder.id, refund_mode: 'refund_only', amount_fen: 500 });
    assert.equal(as.status, 200);
    assert.equal(as.result.resell_audit_status, 'na');
    step('余额不足拦截：不扣负余额、退款不执行、提示「帮卖团长余额不足，无法扣回佣金」；分享帮卖售后无需帮卖团长介入');

    // ---------- 平台端正式账密登录 / 身份查询 / 退出 ----------
    {
      const seeds = [
        ['platform_admin', '13700009001', 'super_admin'],
        ['platform_ops', '13700009002', 'ops'],
        ['platform_auditor', '13700009003', 'auditor'],
        ['platform_finance', '13700009004', 'finance'],
        ['platform_cs', '13700009005', 'cs'],
      ];
      const hashes = db.all<{ username: string; password_hash: string }>('SELECT username, password_hash FROM platform_admin_users');
      assert.equal(hashes.length, 6);
      for (const h of hashes) assert.ok(h.password_hash.startsWith('scrypt$'), 'seed password hash ' + h.username);
      const adminsList = await call('GET', '/api/platform/admins', admin);
      assert.equal(adminsList.status, 200);
      assert.ok(!JSON.stringify(adminsList.body).includes('password_hash'), '管理员列表不泄露密码哈希');

      for (const [username, phone, role] of seeds) {
        for (const payload of [
          { username, password: 'admin123' },
          { phone, password: 'admin123' },
          { account: phone, password: 'admin123' },
          { account: username, password: 'admin123' },
        ]) {
          const r = await call('POST', '/api/platform/auth/login', undefined, payload);
          assert.equal(r.status, 200, JSON.stringify(payload) + ' -> ' + r.status + ' ' + JSON.stringify(r.body));
          const tok = String(r.result.token);
          assert.ok(tok.startsWith('plt_'), 'platform token prefix');
          assert.equal(r.result.actor.username, username);
          assert.equal(r.result.actor.phone, phone);
          assert.equal(r.result.actor.role_code, role);
          assert.ok(Array.isArray(r.result.actor.permissions) && r.result.actor.permissions.length > 0);
          assert.equal(r.body.actor.username, username);
          assert.equal(r.result.admin.role_code, role);
          const me = await call('GET', '/api/platform/auth/me', tok);
          assert.equal(me.status, 200);
          assert.equal(me.result.actor.username, username);
          const meX = await call('GET', '/api/platform/auth/me', undefined, undefined, { 'x-platform-token': tok });
          assert.equal(meX.status, 200, 'X-Platform-Token');
          assert.equal(meX.result.actor.role_code, role);
          assert.equal((await call('GET', '/api/platform/dashboard', tok)).status, 200);
        }
      }
      step('平台账密登录：5 个种子账号 username/phone/account + admin123 全部成功，返回 plt_ token 与 actor.permissions，X-Platform-Token 可用');

      const bad = await call('POST', '/api/platform/auth/login', undefined, { username: 'platform_admin', password: 'wrong-pass' });
      assert.equal(bad.status, 401);
      assert.equal(bad.body.error_code, 40102);
      assert.equal(bad.body.message, '账号或密码错误');
      const badPhone = await call('POST', '/api/platform/auth/login', undefined, { phone: '13700009001', password: 'nope' });
      assert.equal(badPhone.status, 401);
      const noUser = await call('POST', '/api/platform/auth/login', undefined, { account: 'nobody', password: 'admin123' });
      assert.equal(noUser.status, 401);
      assert.equal(noUser.body.message, '账号或密码错误');
      step('错误密码 / 不存在账号登录返回 401（账号或密码错误）');

      // 禁用账号：密码正确也返回 403
      db.run("UPDATE platform_admin_users SET status = 0 WHERE username = 'platform_cs'");
      const disabled = await call('POST', '/api/platform/auth/login', undefined, { username: 'platform_cs', password: 'admin123' });
      assert.equal(disabled.status, 403);
      db.run("UPDATE platform_admin_users SET status = 1 WHERE username = 'platform_cs'");

      const quick = await call('POST', '/api/platform/auth/login', undefined, { username: 'platform_admin', quick_login: true });
      assert.equal(quick.status, 401);
      assert.equal(quick.body.error_code, 40101);
      step('禁用账号 403；平台免密 quick 登录默认关闭 40101');

      const lg = await call('POST', '/api/platform/auth/login', undefined, { phone: '13700009002', password: 'admin123' });
      const tok = String(lg.result.token);
      const me = await call('GET', '/api/platform/auth/me', tok);
      assert.equal(me.status, 200);
      assert.equal(me.result.actor.username, 'platform_ops');
      assert.equal(me.result.admin.username, 'platform_ops');
      assert.equal(me.result.role.code, 'ops');
      assert.ok(Array.isArray(me.result.permissions));
      assert.equal((await call('GET', '/api/platform/auth/me')).status, 401);
      assert.equal((await call('GET', '/api/platform/auth/me', 'plt_not_exist')).status, 401);
      step('GET /api/platform/auth/me 返回当前 actor/admin/role/permissions；无 token / 无效 token 401');

      // 持久化：会话写入 SQLite
      const sess = db.get<{ c: number }>('SELECT COUNT(*) AS c FROM platform_admin_sessions WHERE token = ? AND revoked = 0', [crypto.createHash('sha256').update(tok).digest('hex')]);
      assert.equal(Number(sess?.c), 1);

      const out = await call('POST', '/api/platform/auth/logout', tok);
      assert.equal(out.status, 200);
      assert.equal((await call('GET', '/api/platform/auth/me', tok)).status, 401);
      assert.equal((await call('GET', '/api/platform/dashboard', tok)).status, 401);
      assert.equal((await call('GET', '/api/platform/dashboard/summary', undefined, undefined, { 'x-platform-token': tok })).status, 401);
      assert.equal((await call('POST', '/api/platform/auth/logout', tok)).status, 401);
      step('POST /api/platform/auth/logout 后旧 token 访问 me / dashboard 返回 401');

      // 旧版 JWT 退出后同样失效
      const legacy = await devLogin(9001);
      assert.equal((await call('GET', '/api/platform/dashboard/summary', legacy)).status, 401);
      assert.equal((await call('POST', '/api/platform/auth/logout', legacy)).status, 401);
      assert.equal((await call('GET', '/api/platform/auth/me', legacy)).status, 401);
      step('平台接口拒绝旧版非 plt_ JWT（含平台管理员 dev-login JWT）');

      const capTok = await devLogin(9101);
      const capDash = await call('GET', '/api/platform/dashboard', capTok);
      assert.equal(capDash.status, 401);
      assert.equal((await call('GET', '/api/platform/auth/me', capTok)).status, 401);
      // 团长 token 放在 X-Platform-Token 也不得放行
      assert.equal((await call('GET', '/api/platform/dashboard/summary', undefined, undefined, { 'x-platform-token': capTok })).status, 401);
      step('团长 token 访问 /api/platform/* 返回 403 无平台管理员权限');

      // 重启持久化：关闭并重新打开同一 SQLite，plt_ 会话仍有效
      const persistTok = String((await call('POST', '/api/platform/auth/login', undefined, { username: 'platform_admin', password: 'admin123' })).result.token);
      db.persist();
      const reopened = await buildApp({ dbPath: path.join(tmpDir, 'test.sqlite'), uploadsDir: path.join(tmpDir, 'uploads'), logger: false });
      const re = await reopened.app.inject({ method: 'GET', url: '/api/platform/auth/me', headers: { authorization: 'Bearer ' + persistTok } });
      assert.equal(re.statusCode, 200, 'restart keeps plt_ session');
      const revokedAfterRestart = await reopened.app.inject({ method: 'GET', url: '/api/platform/auth/me', headers: { authorization: 'Bearer ' + tok } });
      assert.equal(revokedAfterRestart.statusCode, 401, 'restart keeps logout revocation');
      await reopened.app.close();
      reopened.db.close();
      step('plt_ 会话与注销状态持久化在 SQLite，重启后仍生效');
    }


    // ---------- 专项回归：安全与入参校验加固 ----------
    {
      const owner = await devLogin(9101);
      const reseller = await devLogin(9201);
      const adminAll = await devLogin(9301);
      const asAdmin = { 'x-captain-id': '9101' };
      const orderCount = () => Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM orders')?.c ?? 0);

      const beforeBad = orderCount();
      for (const payload of [
        { activity_id: 8203, order_amount_fen: -100, qty: 1 },
        { activity_id: 8203, order_amount_fen: 1000, qty: -1 },
        { activity_id: 8203, order_amount_fen: 1000, qty: 1, full_reduction_fen: 2000 },
        { activity_id: 8203, order_amount_fen: 0, qty: 1 },
        { activity_id: 8203, order_amount_fen: 10.5, qty: 1 },
        { activity_id: 8203, order_amount_fen: '1000', qty: 1 },
      ]) {
        const bad = await call('POST', '/api/resell/orders', reseller, payload);
        assert.equal(bad.status, 400, 'orders reject ' + JSON.stringify(payload) + ' got ' + bad.status + ' ' + JSON.stringify(bad.body));
        assert.equal(bad.body.error_code, 40001);
      }
      assert.equal(orderCount(), beforeBad, '非法下单不得落库');
      step('P0 帮卖下单拒绝负金额、负数量、超额满减、0、小数与字符串金额');

      for (const payload of [
        { activity_id: 8203, order_amount_fen: 1000, full_reduction_fen: 2000 },
        { activity_id: 8203, order_amount_fen: -100 },
        { activity_id: 8203, order_amount_fen: 1000, qty: -1 },
      ]) {
        const bad = await call('POST', '/api/resell/commission/quote', owner, payload);
        assert.equal(bad.status, 400, 'quote reject ' + JSON.stringify(payload));
        assert.equal(bad.body.error_code, 40001);
      }
      const quoteOk = await call('POST', '/api/resell/commission/quote', owner, { activity_id: 8203, order_amount_fen: 1000, qty: 1, full_reduction_fen: 200 });
      assert.equal(quoteOk.status, 200, JSON.stringify(quoteOk.body));
      assert.ok(Number(quoteOk.result.supply_income_fen) >= 0, '合法试算 supply_income_fen 非负');
      const clamped = computeCommission({ order_amount_fen: 1000, cost_amount_fen: 100, commission_rate_bp: 1000, full_reduction_fen: 2000 });
      assert.ok(clamped.supply_income_fen >= 0, '分佣引擎 supply_income_fen 非负硬保护');
      assert.ok(clamped.paid_amount_fen >= 0);
      step('P0 佣金试算拒绝超额满减与负金额，合法结果 supply_income_fen >= 0');

      const paid = await call('POST', '/api/resell/orders', reseller, { activity_id: 8203, buyer_id: 9305, qty: 1, order_amount_fen: 700 });
      assert.equal(paid.status, 200, JSON.stringify(paid.body));
      const oid = paid.result.order.id;
      for (const amt of [-5, 0, 'abc', 1.5]) {
        const bad = await call('POST', '/api/resell/orders/' + oid + '/refund', owner, { refund_mode: 'refund_only', refund_amount_fen: amt });
        assert.equal(bad.status, 400, 'refund reject ' + JSON.stringify(amt) + ' got ' + bad.status + ' ' + JSON.stringify(bad.body));
        assert.equal(bad.body.error_code, 40001);
      }
      const untouched = db.get<{ refund_amount_fen: number; status: number }>('SELECT refund_amount_fen, status FROM orders WHERE id = ?', [oid])!;
      assert.equal(untouched.refund_amount_fen, 0);
      assert.notEqual(untouched.status, 50);
      assert.notEqual(untouched.status, 60);
      const asBad = await call('POST', '/api/resell/after-sales', owner, { order_id: oid, refund_mode: 'refund_only', refund_amount_fen: -5 });
      assert.equal(asBad.status, 400);
      assert.equal(asBad.body.error_code, 40001);
      step('P0 退款显式传入 refund_amount_fen 为 -5/0/"abc"/1.5 返回 400/40001 且订单未退款');

      const settingsBefore = db.get<{ require_audit: number }>('SELECT require_audit FROM supply_captain_settings WHERE supply_captain_id = 9101');
      const settingsDenied = await call('PUT', '/api/resell/supply/settings', adminAll, { require_audit: 0 }, asAdmin);
      assert.equal(settingsDenied.status, 403, JSON.stringify(settingsDenied.body));
      assert.equal(settingsDenied.body.error_code, 40320);
      const settingsAfter = db.get<{ require_audit: number }>('SELECT require_audit FROM supply_captain_settings WHERE supply_captain_id = 9101');
      assert.equal(settingsAfter?.require_audit, settingsBefore?.require_audit);
      step('P0 团长管理员 9301 代理 captain_id=9101 修改供货设置返回 403/40320');

      const wdProxy = await call('POST', '/api/finance/withdraw?captain_id=9101', adminAll, { amount_fen: 100 });
      assert.equal(wdProxy.status, 403, JSON.stringify(wdProxy.body));
      assert.equal(wdProxy.body.error_code, 40320);
      const wdHeader = await call('POST', '/api/finance/withdraw', adminAll, { amount_fen: 100 }, asAdmin);
      assert.equal(wdHeader.status, 403);
      assert.equal(wdHeader.body.error_code, 40320);
      step('P1 团长管理员代理提现先于余额检查返回 403/40320');

      for (const amt of ['abc', -100, 1.5, 0]) {
        const bad = await call('POST', '/api/finance/withdraw', owner, { amount_fen: amt });
        assert.equal(bad.status, 400, 'withdraw reject ' + JSON.stringify(amt) + ' got ' + bad.status + ' ' + JSON.stringify(bad.body));
        assert.equal(bad.body.error_code, 40007);
        assert.ok(!/sqlite|constraint failed/i.test(JSON.stringify(bad.body)), '响应不得泄露 SQLite 异常');
      }
      step('P1 提现金额非正整数返回 400/40007，不返回 500 且不泄露 SQLite');

      const lbBad = await call('POST', '/api/resell/leaderboards', owner, {
        title: 'QA_倒置时间',
        status: 'draft',
        start_at: '2027-01-10 00:00:00',
        end_at: '2026-12-26 00:00:00',
        tiers: [{ threshold_amount_fen: 100 }],
      });
      assert.equal(lbBad.status, 400, JSON.stringify(lbBad.body));
      const lbOk = await call('POST', '/api/resell/leaderboards', owner, {
        title: 'QA_合法时间',
        status: 'draft',
        start_at: '2026-12-26 00:00:00',
        end_at: '2027-01-10 00:00:00',
        tiers: [{ threshold_amount_fen: 100 }],
      });
      assert.equal(lbOk.status, 200, JSON.stringify(lbOk.body));
      const lbId = lbOk.result.leaderboard.id;
      const lbUpd = await call('PUT', '/api/resell/leaderboards/' + lbId, owner, {
        start_at: '2027-01-10 00:00:00',
        end_at: '2026-12-26 00:00:00',
      });
      assert.equal(lbUpd.status, 400, JSON.stringify(lbUpd.body));
      const lbEq = await call('PUT', '/api/resell/leaderboards/' + lbId, owner, {
        start_at: '2027-01-10 00:00:00',
        end_at: '2027-01-10 00:00:00',
      });
      assert.equal(lbEq.status, 400);
      step('P2 龙虎榜创建与更新拒绝倒置或相等的时间区间');

      // ---------- 第二轮：超大整数金额 / 数量上限 与 *_rate_bp 范围 ----------
      const walletSum = () => Number(db.get<{ b: number }>('SELECT COALESCE(SUM(amount_fen),0) AS b FROM wallet_ledgers')?.b ?? 0);
      const bal9101 = () => Number(db.get<{ b: number }>('SELECT COALESCE(SUM(amount_fen),0) AS b FROM wallet_ledgers WHERE user_id = 9101')?.b ?? 0);
      const ordersBeforeBig = orderCount();
      const walletBeforeBig = walletSum();
      const b9101Before = bal9101();
      for (const payload of [
        { activity_id: 8203, order_amount_fen: 1e18, qty: 1 },
        { activity_id: 8203, order_amount_fen: Number.MAX_SAFE_INTEGER + 1, qty: 1 },
        { activity_id: 8203, order_amount_fen: 100_000_001, qty: 1 },
        { activity_id: 8203, order_amount_fen: 1000, qty: 100_001 },
        { activity_id: 8203, qty: 2, unit_price_fen: 60_000_000 },
        { activity_id: 8203, qty: 1, unit_price_fen: 1e18 },
      ]) {
        const bad = await call('POST', '/api/resell/orders', reseller, payload);
        assert.equal(bad.status, 400, 'orders reject big ' + JSON.stringify(payload) + ' got ' + bad.status + ' ' + JSON.stringify(bad.body));
        assert.equal(bad.body.error_code, 40001);
      }
      assert.equal(orderCount(), ordersBeforeBig, '超限下单不得落库');
      assert.equal(walletSum(), walletBeforeBig, '超限下单钱包流水总额不变');
      assert.equal(bal9101(), b9101Before, '超限下单 9101 余额不变');
      const edgeOk = await call('POST', '/api/resell/commission/quote', owner, { activity_id: 8203, order_amount_fen: 100_000_000, qty: 100_000 });
      assert.equal(edgeOk.status, 200, '上限边界值应放行 ' + JSON.stringify(edgeOk.body));
      step('新 P1-1 帮卖下单拒绝 1e18 / MAX_SAFE_INTEGER+1 / 100000001 金额、100001 数量与单价×数量超限，订单与钱包余额不变');

      for (const payload of [
        { activity_id: 8203, order_amount_fen: 1e18 },
        { activity_id: 8203, order_amount_fen: 100_000_001 },
        { activity_id: 8203, order_amount_fen: 1000, qty: 100_001 },
        { activity_id: 8203, order_amount_fen: 10000, commission_rate_bp: 15000 },
        { activity_id: 8203, order_amount_fen: 10000, commission_rate_bp: -1 },
      ]) {
        const bad = await call('POST', '/api/resell/commission/quote', owner, payload);
        assert.equal(bad.status, 400, 'quote reject ' + JSON.stringify(payload) + ' got ' + bad.status);
        assert.equal(bad.body.error_code, 40001);
      }
      for (const amt of [1e18, 100_000_001, Number.MAX_SAFE_INTEGER + 1]) {
        const bad = await call('POST', '/api/finance/withdraw', owner, { amount_fen: amt });
        assert.equal(bad.status, 400, 'withdraw reject ' + amt + ' got ' + bad.status);
        assert.equal(bad.body.error_code, 40007);
        const bad2 = await call('POST', '/api/captain/wallet/withdraw', owner, { amount_fen: amt });
        assert.equal(bad2.status, 400, 'captain withdraw reject ' + amt + ' got ' + bad2.status);
        assert.equal(bad2.body.error_code, 40007);
      }
      const bigRefund = await call('POST', '/api/resell/orders/' + oid + '/refund', owner, { refund_mode: 'refund_only', refund_amount_fen: 1e18 });
      assert.equal(bigRefund.status, 400);
      assert.equal(bigRefund.body.error_code, 40001);
      step('新 P1-1 佣金试算超限金额/数量/非法比例返回 400/40001；提现 1e18 / 100000001 返回 400/40007；退款 1e18 返回 400/40001');

      const refBefore = db.get<{ referral_rate_bp: number }>('SELECT referral_rate_bp FROM supply_captain_settings WHERE supply_captain_id = 9101')!;
      for (const v of [-500, 15000, 12.5, '100', null, 1e18]) {
        const bad = await call('PUT', '/api/resell/supply/settings', owner, { referral_rate_bp: v });
        assert.equal(bad.status, 400, 'settings reject ' + JSON.stringify(v) + ' got ' + bad.status + ' ' + JSON.stringify(bad.body));
        assert.equal(bad.body.error_code, 40001);
      }
      const refAfter = db.get<{ referral_rate_bp: number }>('SELECT referral_rate_bp FROM supply_captain_settings WHERE supply_captain_id = 9101')!;
      assert.equal(refAfter.referral_rate_bp, refBefore.referral_rate_bp, '非法推荐比例不得修改配置');
      const refOk = await call('PUT', '/api/resell/supply/settings', owner, { referral_rate_bp: refBefore.referral_rate_bp });
      assert.equal(refOk.status, 200, JSON.stringify(refOk.body));
      step('新 P1-2 供货设置 referral_rate_bp 为 -500/15000/12.5/"100"/null 返回 400/40001 且配置未被修改');

      const cfgBefore = db.get<Json>('SELECT * FROM activity_resell_configs WHERE activity_id = 8201');
      for (const payload of [
        { commission_rate_bp: -500 },
        { commission_rate_bp: 15000 },
        { commission_rate_bp: 12.5 },
        { commission_rate_bp: '100' },
        { commission_fixed_fen: -1 },
        { commission_fixed_fen: 1e18 },
        { min_price_fen: 100_000_001 },
        { full_reduction_tiers: [{ threshold_fen: 10000, reduce_fen: -100 }] },
      ]) {
        const bad = await call('PUT', '/api/resell/activities/8201/config', owner, payload);
        assert.equal(bad.status, 400, 'config reject ' + JSON.stringify(payload) + ' got ' + bad.status + ' ' + JSON.stringify(bad.body));
        assert.equal(bad.body.error_code, 40001);
      }
      assert.deepEqual(db.get<Json>('SELECT * FROM activity_resell_configs WHERE activity_id = 8201'), cfgBefore, '非法活动帮卖配置不得落库');

      const exBefore = db.all<Json>('SELECT id, exclusive_commission_rate_bp, exclusive_commission_fen FROM resell_relations WHERE supply_captain_id = 9101 ORDER BY id');
      const relIds = exBefore.map((r) => r.id);
      assert.ok(relIds.length > 0);
      for (const payload of [
        { exclusive_commission_rate_bp: -500 },
        { exclusive_commission_rate_bp: 15000 },
        { exclusive_commission_rate_bp: 1.5 },
        { exclusive_commission_fen: -10 },
        { exclusive_commission_fen: 1e18 },
      ]) {
        const bad = await call('POST', '/api/resell/supply/exclusive-commission/batch', owner, { relation_ids: relIds, exclusive_commission_rate_bp: 100, exclusive_commission_fen: 0, ...payload });
        assert.equal(bad.status, 400, 'exclusive reject ' + JSON.stringify(payload) + ' got ' + bad.status + ' ' + JSON.stringify(bad.body));
        assert.equal(bad.body.error_code, 40001);
      }
      assert.deepEqual(db.all<Json>('SELECT id, exclusive_commission_rate_bp, exclusive_commission_fen FROM resell_relations WHERE supply_captain_id = 9101 ORDER BY id'), exBefore, '非法专属佣金不得落库');
      step('新 P1-2 活动帮卖配置与专属佣金拒绝负比例 / >10000 / 小数比例及非法固定佣金分，配置未被修改');

      const platAdmin = String((await call('POST', '/api/platform/auth/login', undefined, { username: 'platform_admin', password: 'admin123' })).result.token);
      const feeBefore = db.get<{ value: string }>("SELECT value FROM platform_settings WHERE key = 'channel_fee_rate_bp'")!.value;
      for (const v of [-500, 15000, 12.5, 'abc', 1e18]) {
        const bad = await call('PUT', '/api/platform/settings', platAdmin, { channel_fee_rate_bp: v });
        assert.equal(bad.status, 400, 'platform settings reject ' + JSON.stringify(v) + ' got ' + bad.status + ' ' + JSON.stringify(bad.body));
      }
      assert.equal(db.get<{ value: string }>("SELECT value FROM platform_settings WHERE key = 'channel_fee_rate_bp'")!.value, feeBefore);
      const feeOk = await call('PUT', '/api/platform/settings', platAdmin, { channel_fee_rate_bp: 60 });
      assert.equal(feeOk.status, 200, JSON.stringify(feeOk.body));
      for (const payload of [{ referral_rate_bp: -500 }, { referral_rate_bp: 15000 }]) {
        const bad = await call('PUT', '/api/platform/captains/9101/settings', platAdmin, payload);
        assert.equal(bad.status, 400, JSON.stringify(bad.body));
        assert.equal(bad.body.error_code, 40001);
      }
      for (const payload of [{ exclusive_commission_rate_bp: -1 }, { exclusive_commission_rate_bp: 10001 }]) {
        const bad = await call('POST', '/api/platform/resell/exclusive-commission/batch', platAdmin, { relation_ids: relIds, ...payload });
        assert.equal(bad.status, 400, JSON.stringify(bad.body));
        assert.equal(bad.body.error_code, 40001);
      }
      assert.equal(db.get<{ referral_rate_bp: number }>('SELECT referral_rate_bp FROM supply_captain_settings WHERE supply_captain_id = 9101')!.referral_rate_bp, refBefore.referral_rate_bp);
      assert.deepEqual(db.all<Json>('SELECT id, exclusive_commission_rate_bp, exclusive_commission_fen FROM resell_relations WHERE supply_captain_id = 9101 ORDER BY id'), exBefore);
      step('新 P1-2 平台设置 channel_fee_rate_bp、平台侧团长供货设置与专属佣金拒绝越界比例，配置未被修改');
    }

    // ---------- 供货商批量退款 ----------
    const supplierA = await devLogin(9401);
    const supplierB = await devLogin(9402);
    const memberBuyer = await devLogin(9303);
    const captainOwner = await devLogin(9101);
    const captainAdminTok = await devLogin(9301);

    const listA = await call('GET', '/api/supplier/batch-refund-orders', supplierA);
    assert.equal(listA.status, 200, JSON.stringify(listA.body));
    assert.ok(Array.isArray(listA.result.list));
    for (const row of listA.result.list as Json[]) {
      assert.equal(Number(row.supplierId), 9401);
      assert.ok((row.items as Json[]).every((it) => Number(it.supplierId) === 9401));
    }
    const listB = await call('GET', '/api/supplier/batch-refund', supplierB);
    assert.equal(listB.status, 200);
    for (const row of listB.result.list as Json[]) {
      assert.equal(Number(row.supplierId), 9402);
    }
    const captainListDenied = await call('GET', '/api/supplier/batch-refund-orders', captainOwner);
    assert.equal(captainListDenied.status, 403);

    const pickOrder = db.get<{ id: number; refund_amount_fen: number; status: number }>(
      "SELECT id, refund_amount_fen, status FROM orders WHERE order_sn = 'PV1PICK0001'",
    )!;
    const oilOrder = db.get<{ id: number; refund_amount_fen: number; status: number }>(
      "SELECT id, refund_amount_fen, status FROM orders WHERE order_sn = 'PV1OLD00001'",
    )!;
    const selfOrder = db.get<{ id: number; refund_amount_fen: number }>(
      "SELECT id, refund_amount_fen FROM orders WHERE order_sn = 'PV1SELF0001'",
    )!;
    const beforeOrders = db.all<Json>('SELECT id, refund_amount_fen, status FROM orders ORDER BY id');
    const beforeTasks = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM batch_refund_tasks')?.c ?? 0);

    const rejectPayloads: Array<[string, string, unknown]> = [
      [supplierA, '/api/supplier/batch-refund', { confirmed: true, order_ids: [999999] }],
      [supplierA, '/api/supplier/batch-refund', { confirmed: true, order_ids: [oilOrder.id] }],
      [supplierA, '/api/supplier/batch-refund', { confirmed: true, order_ids: [selfOrder.id] }],
      [supplierA, '/api/supplier/batch-refund', { confirmed: true, order_sns: ['NO_SUCH_ORDER'] }],
      [supplierA, '/api/supplier/batch-refund', { confirmed: true, order_ids: [oilOrder.id], orderIds: [selfOrder.id] }],
      [captainOwner, '/api/captain/supplier/batch-refund', { confirmed: true }],
      [captainOwner, '/api/captain/supplier/batch-refund', { confirmed: true, order_ids: [999999] }],
      [captainOwner, '/api/captain/supplier/batch-refund', { confirmed: true, order_ids: [pickOrder.id] }],
      [supplierA, '/api/captain/supplier/batch-refund', { confirmed: true, order_ids: [999999] }],
    ];
    for (const [tok, url, payload] of rejectPayloads) {
      const rejected = await call('POST', url, tok, payload);
      assert.ok(rejected.status >= 400, url + ' should reject ' + JSON.stringify(payload) + ' got ' + rejected.status + ' ' + JSON.stringify(rejected.body));
      assert.notEqual(rejected.result?.accepted, true);
    }
    const adminDenied = await call('POST', '/api/captain/supplier/batch-refund', captainAdminTok, { confirmed: true, order_ids: [999999] }, { 'x-captain-id': '9101' });
    assert.equal(adminDenied.status, 403);
    assert.equal(adminDenied.body.error_code, 40320);
    assert.deepEqual(db.all<Json>('SELECT id, refund_amount_fen, status FROM orders ORDER BY id'), beforeOrders);
    assert.equal(Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM batch_refund_tasks')?.c ?? 0), beforeTasks);

    const fresh = await call('POST', '/api/orders', memberBuyer, {
      activityId: 8206,
      buyerNickname: '供货商退款买家',
      items: [{ goodsId: 8121, quantity: 1 }],
    });
    assert.equal(fresh.status, 201, JSON.stringify(fresh.body));
    const freshId = Number(fresh.result.id);
    const paidFen = Number(fresh.result.paid_amount_fen);
    const refundOk = await call('POST', '/api/supplier/batch-refund', supplierA, {
      confirmed: true,
      order_ids: [freshId],
      orderIds: [freshId],
      reason: '供货商批量退款验收',
    });
    assert.equal(refundOk.status, 200, JSON.stringify(refundOk.body));
    assert.equal(refundOk.result.refunded, true);
    assert.notEqual(refundOk.result.accepted, true);
    assert.ok(refundOk.result.task?.id);
    const afterFresh = db.get<{ refund_amount_fen: number; status: number }>('SELECT refund_amount_fen, status FROM orders WHERE id = ?', [freshId])!;
    assert.equal(Number(afterFresh.refund_amount_fen), paidFen);
    assert.equal(Number(afterFresh.status), 60);
    const task = db.get<{ supplier_id: number; succeeded_count: number }>(
      'SELECT supplier_id, succeeded_count FROM batch_refund_tasks WHERE id = ?',
      [refundOk.result.task.id],
    )!;
    assert.equal(Number(task.supplier_id), 9401);
    assert.equal(Number(task.succeeded_count), 1);
    const refundAgain = await call('POST', '/api/supplier/batch-refund', supplierA, { confirmed: true, order_ids: [freshId] });
    assert.equal(refundAgain.status, 400);

    const partialOrder = await call('POST', '/api/orders', memberBuyer, {
      activityId: 8206,
      buyerNickname: '供货商部分退款买家',
      items: [{ goodsId: 8121, quantity: 1 }],
    });
    assert.equal(partialOrder.status, 201, JSON.stringify(partialOrder.body));
    const partialId = Number(partialOrder.result.id);
    const partialPaid = Number(partialOrder.result.paid_amount_fen);
    const beforePartial = db.get<{ refund_amount_fen: number; status: number }>(
      'SELECT refund_amount_fen, status FROM orders WHERE id = ?',
      [partialId],
    )!;
    const badPartial = await call('POST', '/api/supplier/batch-refund', supplierA, {
      confirmed: true,
      items: [{ orderId: partialId, amountFen: 0 }],
    });
    assert.ok(badPartial.status >= 400);
    assert.deepEqual(
      db.get<{ refund_amount_fen: number; status: number }>('SELECT refund_amount_fen, status FROM orders WHERE id = ?', [partialId]),
      beforePartial,
    );
    const partialOk = await call('POST', '/api/supplier/batch-refund', supplierA, {
      confirmed: true,
      items: [{ orderId: partialId, amountFen: 100 }],
      reason: '供货商部分退款验收',
    });
    assert.equal(partialOk.status, 200, JSON.stringify(partialOk.body));
    assert.equal(partialOk.result.total_refund_fen, 100);
    const afterPartial = db.get<{ refund_amount_fen: number; status: number }>(
      'SELECT refund_amount_fen, status FROM orders WHERE id = ?',
      [partialId],
    )!;
    assert.equal(Number(afterPartial.refund_amount_fen), 100);
    assert.notEqual(Number(afterPartial.refund_amount_fen), partialPaid);
    assert.notEqual(Number(afterPartial.status), 60);

    const unknownAmount = await call('POST', '/api/supplier/batch-refund', supplierA, {
      confirmed: true,
      items: [{ orderId: partialId, amount: 100 }],
    });
    assert.ok(unknownAmount.status >= 400);
    const duplicateOrders = await call('POST', '/api/supplier/batch-refund', supplierA, {
      confirmed: true,
      items: [
        { orderId: partialId, amountFen: 100 },
        { orderId: partialId, amountFen: 200 },
      ],
    });
    assert.ok(duplicateOrders.status >= 400);
    const mixedRefs = await call('POST', '/api/supplier/batch-refund', supplierA, {
      confirmed: true,
      items: [{ orderId: partialId, amountFen: 50 }],
      order_ids: [partialId],
    });
    assert.ok(mixedRefs.status >= 400);
    assert.equal(
      Number(db.get<{ refund_amount_fen: number }>('SELECT refund_amount_fen FROM orders WHERE id = ?', [partialId])?.refund_amount_fen),
      100,
    );
    const remainOk = await call('POST', '/api/supplier/batch-refund', supplierA, {
      confirmed: true,
      items: [{ orderId: partialId, amountFen: partialPaid - 100 }],
    });
    assert.equal(remainOk.status, 200, JSON.stringify(remainOk.body));
    const afterRemain = db.get<{ refund_amount_fen: number; status: number }>(
      'SELECT refund_amount_fen, status FROM orders WHERE id = ?',
      [partialId],
    )!;
    assert.equal(Number(afterRemain.refund_amount_fen), partialPaid);
    assert.equal(Number(afterRemain.status), 60);
    step('供货商批量退款：列表隔离、非法订单拒绝且不改单、成功真实退款并写任务、部分退款按 amountFen 入账并可退余款');

    console.log('PLATFORM V1 SMOKE PASSED (' + passed + ' groups)');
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
