/**
 * 大团团小程序 — 帮卖 / 团长管理员 数据适配（feat/mp-resell-and-captain-admins）
 * - 把逆向小程序既有的大团团帮卖/管理员接口路径映射到真实后端 /api/resell/* 与 /api/captain/admins/*
 * - 仅做请求/响应数据转换，不改动任何页面 WXML/WXSS 布局与样式
 * - 错误码兜底：40310 赋能关闭（保留入口并提示「暂无权限，请联系平台开通」）、
 *   40320/40321 团长管理员硬隔离 / 权限开关未开启、40903 退款佣金扣回余额不足、40901 龙虎榜单期生效冲突
 * - 网络异常时如实返回错误，不回放任何抓包假数据
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.__DTT_RESELL_ADAPTER__ = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var EMPOWER_DISABLED_MSG = '暂无权限，请联系平台开通';
  var INSUFFICIENT_BALANCE_MSG = '帮卖团长余额不足，无法扣回佣金';
  var PERMS = ['home_manage', 'biz_data', 'order_manage', 'activity_manage', 'resell_data', 'group_manage'];
  var PERM_LABELS = {
    home_manage: '主页管理',
    biz_data: '经营数据',
    order_manage: '订单管理',
    activity_manage: '活动管理',
    resell_data: '帮卖数据',
    group_manage: '团购管理'
  };
  // 旧版管理员权限码 -> 6 项权限码（尽力映射；未知码忽略）
  var LEGACY_PERM_MAP = {
    home_manage: 'home_manage', homepage_management: 'home_manage', home_page_management: 'home_manage', shop_management: 'home_manage',
    biz_data: 'biz_data', business_data: 'biz_data', data_center: 'biz_data', statistics: 'biz_data',
    order_manage: 'order_manage', order_management: 'order_manage', cancel_order_refund: 'order_manage', goods_verification: 'order_manage', cancel_goods_verification: 'order_manage',
    activity_manage: 'activity_manage', activity_management: 'activity_manage',
    resell_data: 'resell_data', help_sell_data: 'resell_data', helpsell_data: 'resell_data',
    group_manage: 'group_manage', group_management: 'group_manage'
  };

  function snakeToCamel(s) { return String(s).replace(/_([a-z0-9])/g, function (_, c) { return c.toUpperCase(); }); }
  function camelToSnake(s) { return String(s).replace(/[A-Z]/g, function (c) { return '_' + c.toLowerCase(); }); }

  // 递归补齐 snake_case / camelCase 双份键名，兼容页面是否开启 convertToCamel
  function dualKeys(v, depth) {
    depth = depth || 0;
    if (depth > 8 || v === null || typeof v !== 'object') return v;
    if (Array.isArray(v)) return v.map(function (x) { return dualKeys(x, depth + 1); });
    var out = {};
    Object.keys(v).forEach(function (k) {
      var val = dualKeys(v[k], depth + 1);
      out[k] = val;
      var c = snakeToCamel(k);
      if (!(c in out)) out[c] = val;
      var s = camelToSnake(k);
      if (!(s in out)) out[s] = val;
    });
    return out;
  }

  function pick(obj) {
    if (!obj || typeof obj !== 'object') return undefined;
    for (var i = 1; i < arguments.length; i++) {
      var k = arguments[i];
      if (obj[k] !== undefined && obj[k] !== null && obj[k] !== '') return obj[k];
      var c = snakeToCamel(k);
      if (obj[c] !== undefined && obj[c] !== null && obj[c] !== '') return obj[c];
      var s = camelToSnake(k);
      if (obj[s] !== undefined && obj[s] !== null && obj[s] !== '') return obj[s];
    }
    return undefined;
  }

  function parseId(v) {
    if (v === undefined || v === null || v === '') return 0;
    var s = String(v);
    if (/^\d+$/.test(s)) return Number(s);
    var m = s.match(/(\d+)$/);
    return m ? Number(m[1]) : 0;
  }

  function userNoOf(id) { return 'dtt-user-' + Number(id || 0); }
  function captainNoOf(id) { return 'dtt-captain-' + Number(id || 0); }

  function tsOf(v) {
    if (typeof v === 'number' && v > 0) return v;
    if (typeof v === 'string' && v) {
      var t = Date.parse(v.replace(' ', 'T'));
      if (!isNaN(t)) return t;
    }
    return 0;
  }

  function num(v, d) { var n = Number(v); return isFinite(n) ? n : (d || 0); }
  function yuan(fen) { return (num(fen) / 100).toFixed(2); }

  function kttOk(result) {
    return { success: true, error_code: 1000000, errorCode: 1000000, error_msg: '', errorMsg: null, result: result };
  }
  function kttFail(msg, code, result) {
    return { success: false, error_code: code || 4000000, errorCode: code || 4000000, error_msg: msg || '操作失败', errorMsg: msg || '操作失败', result: result === undefined ? null : result };
  }

  function bodyOf(opts, safeParseBody) {
    var b = safeParseBody ? safeParseBody(opts && opts.data) : (opts && opts.data);
    if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
    if (!b || typeof b !== 'object') b = {};
    if (b.data && typeof b.data === 'object' && !Array.isArray(b.data)) b = Object.assign({}, b, b.data);
    return b;
  }

  function queryOf(opts) {
    var url = String((opts && opts.url) || '');
    var q = {};
    var i = url.indexOf('?');
    if (i < 0) return q;
    url.slice(i + 1).split('&').forEach(function (kv) {
      if (!kv) return;
      var p = kv.split('=');
      try { q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); } catch (e) { q[p[0]] = p[1] || ''; }
    });
    return q;
  }

  function pageParams(b, q) {
    var page = num(pick(b, 'page', 'page_no', 'page_number', 'page_num', 'pull_id') || pick(q, 'page'), 1);
    if (page < 1) page = 1;
    var size = num(pick(b, 'size', 'page_size', 'pageSize') || pick(q, 'pageSize', 'page_size'), 20);
    if (size < 1) size = 20;
    if (size > 100) size = 100;
    return { page: page, size: size };
  }

  // ---------------------------------------------------------------------------
  // 路由表：旧小程序路径 -> 目标真实接口（用于文档、测试与运行时分发）
  // ---------------------------------------------------------------------------
  var ROUTE_TABLE = [
    // 1. 管理员与 6 项权限
    { group: 'captain_admins', mp: '/api/ktt/statistics/activity/follow/follower/list', target: 'GET /api/members + GET /api/captain/admins + GET /api/resell/supply/captains', handler: 'followerList' },
    { group: 'captain_admins', mp: '/api/collection_activity/user/query_follower_list', target: 'GET /api/members + GET /api/captain/admins + GET /api/resell/supply/captains', handler: 'memberList' },
    { group: 'captain_admins', mp: '/api/ktt/statistics/activity/follow/follower/total', target: 'GET /api/members + GET /api/captain/admins + GET /api/resell/supply/captains', handler: 'followerTotal' },
    { group: 'captain_admins', mp: '/api/ktt_gateway/business/statistics/follower/detail', target: 'GET /api/captain/admins + GET /api/resell/supply/captains', handler: 'followerDetail' },
    { group: 'captain_admins', mp: '/api/ktt/business/follower/admin', target: 'POST /api/captain/admins | DELETE /api/captain/admins/:id', handler: 'setAdmin' },
    { group: 'captain_admins', mp: '/api/ktt_gateway/user_permission/owner_query_follower_permission', target: 'GET /api/captain/admins', handler: 'permQuery' },
    { group: 'captain_admins', mp: '/api/ktt_gateway/user_permission/update', target: 'PATCH /api/captain/admins/:id', handler: 'permUpdate' },
    { group: 'captain_admins', mp: '/api/ktt_gateway/business/follow/query_admin_follower_list', target: 'GET /api/captain/admins', handler: 'adminList' },
    { group: 'captain_admins', mp: '/api/ktt/business/follower/admin/proxy', target: 'GET /api/captain/admins/me', handler: 'adminProxy' },
    { group: 'captain_admins', mp: '/api/ktt_gateway/admin/proxy_by_permission/list', target: 'GET /api/captain/admins/me', handler: 'adminProxy' },
    // 2. 供货团长设置与帮卖团长治理
    { group: 'supply_manage', mp: '/api/ktt/business/follower/help_sell', target: 'POST /api/resell/supply/captains/:id/audit', handler: 'setHelpSell' },
    { group: 'supply_manage', mp: '/api/ktt/business/follower/help_sell/quit', target: 'POST /api/resell/supply/captains/:id/audit (remove)', handler: 'quitHelpSell' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/rec_help_sell/page_query_supply_owner', target: 'GET /api/resell/supply/captains', handler: 'supplyOwnerList' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/help_sell/query_help_sell_by_condition', target: 'GET /api/resell/supply/captains', handler: 'supplyOwnerList' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/business/statistics/help_sell/layer/manage', target: 'GET /api/resell/supply/captains', handler: 'layerManage' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/user/rec/help_sell_cfg_info', target: 'GET /api/resell/supply/settings + GET /api/resell/supply/captains?audit_status=pending', handler: 'cfgInfo' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/help_sell/modify_owner_audit_switch', target: 'PUT /api/resell/supply/settings', handler: 'auditSwitch' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/rec_help_sell/page_query_audit_rec_help_sell', target: 'GET /api/resell/supply/captains?audit_status=pending', handler: 'auditList' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/rec_help_sell/page_query_audit_owner', target: 'GET /api/resell/supply/captains?audit_status=pending', handler: 'auditList' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/rec_help_sell/owner_audit', target: 'POST /api/resell/supply/captains/:id/audit', handler: 'auditOne' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/rec_help_sell/batch_audit', target: 'POST /api/resell/supply/captains/:id/audit (batch)', handler: 'auditBatch' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/follower_group/query_group_overview', target: 'GET /api/resell/supply/groups', handler: 'groupOverview' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/follower_group/page_query_group_follower', target: 'GET /api/resell/supply/captains?group_id=', handler: 'groupFollowers' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/follower_group/create', target: 'POST /api/resell/supply/groups', handler: 'groupCreate' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/follower_group/modify', target: 'PUT /api/resell/supply/groups/:id', handler: 'groupModify' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/follower_group/delete', target: 'DELETE /api/resell/supply/groups/:id', handler: 'groupDelete' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/dedicated_help_sell/query_owner', target: 'GET /api/resell/supply/captains', handler: 'exclusiveList' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/dedicated_help_sell/page_query_op_record', target: 'GET /api/resell/supply/captains', handler: 'exclusiveList' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/business/statistics/supply_comm/stat', target: 'GET /api/resell/my/commissions + GET /api/resell/supply/settings', handler: 'commStat' },
    { group: 'supply_manage', mp: '/api/ktt/papeete/commission_briefly', target: 'GET /api/resell/my/commissions', handler: 'commissionBriefly' },
    { group: 'supply_manage', mp: '/api/ktt/papeete/commission_pre_out', target: 'GET /api/resell/my/commissions (pending_manual)', handler: 'commissionPreOut' },
    { group: 'supply_manage', mp: '/api/ktt/papeete/commission_list', target: 'GET /api/resell/my/commissions (settled)', handler: 'commissionList' },
    { group: 'supply_manage', mp: '/api/ktt_group/activity_operate/dispatch_commission', target: 'POST /api/resell/commissions/payout-manual', handler: 'dispatchCommission' },
    { group: 'supply_manage', mp: '/api/ktt/papeete/commission/query_commission_detail', target: 'GET /api/resell/my/commissions', handler: 'commissionDetail' },
    { group: 'supply_manage', mp: '/api/ktt/papeete/query_help_sell_commission_overview', target: 'GET /api/resell/my/commissions', handler: 'commissionOverview' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/rec_help_sell/help_sell/comm/supply_page', target: 'GET /api/resell/supply/sources', handler: 'supplySources' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/rec_help_sell/query_rec_help_sell_comm/list', target: 'GET /api/resell/supply/captains (referrer)', handler: 'referralList' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/rec_help_sell/query_rec_commission_overview', target: 'GET /api/resell/supply/settings + GET /api/resell/my/commissions', handler: 'referralOverview' },
    { group: 'supply_manage', mp: '/api/ktt/papeete/statistics/activity/help_sell/detail', target: 'GET /api/resell/supply/captains + GET /api/resell/activities/:id/config', handler: 'activityHelpSellDetail' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/business/statistics/supply/detail', target: 'GET /api/resell/relations', handler: 'supplyDetail' },
    { group: 'supply_manage', mp: '/api/ktt_group/group_query/query_group_help_sell_info', target: 'GET /api/resell/activities/:id/config', handler: 'activityConfig' },
    { group: 'supply_manage', mp: '/api/ktt_gateway/help_sell/ban_activity', target: 'GET /api/resell/activities/:id/config', handler: 'activityConfigReadOnly' },
    // 3. 一键帮卖（复制 / 分享）与售后
    { group: 'resell_side', mp: '/api/ktt_rec/rec_feeds/query_can_hsell_activity_show_tab_list', target: 'GET /api/resell/market/activities', handler: 'marketTabs' },
    { group: 'resell_side', mp: '/api/ktt_gateway/help_sell/my_help_sell_list', target: 'GET /api/resell/relations (as_supply)', handler: 'myHelpSellList' },
    { group: 'resell_side', mp: '/api/ktt_group/activity_operate/one_click_create_help_sell', target: 'POST /api/resell/activities/:id/copy', handler: 'copyHelpSell' },
    { group: 'resell_side', mp: '/api/ktt_group/activity_operate/batch_one_click_create_help_sell', target: 'POST /api/resell/activities/:id/copy (batch)', handler: 'copyHelpSellBatch' },
    { group: 'resell_side', mp: '/api/ktt_group/activity_operate/create_help_sell_activity', target: 'POST /api/resell/activities/:id/copy (copy)', handler: 'copyHelpSell' },
    { group: 'resell_side', mp: '/api/ktt_group/activity_operate/create_help_sell_share_activity', target: 'POST /api/resell/activities/:id/copy (share)', handler: 'copyHelpSellShare' },
    { group: 'resell_side', mp: '/api/ktt_group/activity_operate/modify_help_sell_activity', target: 'POST /api/resell/commission/quote (控价校验)', handler: 'modifyHelpSell' },
    { group: 'resell_side', mp: '/api/ktt_order/business/refund/voluntary_refund', target: 'POST /api/resell/orders/:id/refund', handler: 'refund' },
    { group: 'resell_side', mp: '/api/ktt_order/business/refund/approve_refund', target: 'POST /api/resell/after-sales/:id/audit', handler: 'afterSaleAudit' },
    { group: 'resell_side', mp: '/api/ktt_order/customer/after_sales/apply', target: 'POST /api/resell/after-sales', handler: 'afterSaleApply' },
    { group: 'resell_side', mp: '/api/supplier/score', target: 'POST /api/resell/activities/:id/rate-supplier', handler: 'rateSupplier' },
    { group: 'resell_side', mp: '/api/ktt_gateway/business/statistics/supply_reputation/data/v2', target: 'GET /api/resell/reputation', handler: 'reputation' },
    // 4. 帮卖龙虎榜
    { group: 'leaderboard', mp: '/api/ktt/papeete/help_sell/ranklist', target: 'GET /api/resell/leaderboards + GET /api/resell/leaderboards/:id/ranking', handler: 'rankList' },
    { group: 'leaderboard', mp: '/api/ktt_gameplay/dragon_tiger_billboard/page_query/by_supplier', target: 'GET /api/resell/leaderboards', handler: 'leaderboardList' },
    { group: 'leaderboard', mp: '/api/ktt_gameplay/dragon_tiger_billboard/page_query/by_seller', target: 'GET /api/resell/leaderboards', handler: 'leaderboardList' },
    { group: 'leaderboard', mp: '/api/ktt_gameplay/dragon_tiger_billboard/detail/by_supplier', target: 'GET /api/resell/leaderboards/:id/ranking', handler: 'leaderboardDetail' },
    { group: 'leaderboard', mp: '/api/ktt_gameplay/dragon_tiger_billboard/detail/by_seller', target: 'GET /api/resell/leaderboards/:id/ranking', handler: 'leaderboardDetail' },
    { group: 'leaderboard', mp: '/api/ktt_gameplay/dragon_tiger_billboard/page_query/reward_user', target: 'GET /api/resell/leaderboards/:id/ranking', handler: 'leaderboardDetail' },
    { group: 'leaderboard', mp: '/api/ktt_gameplay/dragon_tiger_billboard/create', target: 'POST /api/resell/leaderboards', handler: 'leaderboardCreate' },
    { group: 'leaderboard', mp: '/api/ktt_gameplay/dragon_tiger_billboard/update', target: 'PUT /api/resell/leaderboards/:id', handler: 'leaderboardUpdate' },
    { group: 'leaderboard', mp: '/api/ktt_gameplay/helpsell/award/query_award_act_progress_overview', target: 'GET /api/resell/leaderboards', handler: 'awardOverview' },
    { group: 'leaderboard', mp: '/api/ktt_gateway/helpsell/award/query_award_act_progress_overview', target: 'GET /api/resell/leaderboards', handler: 'awardOverview' },
    // 5. 赋能状态
    { group: 'empowerment', mp: '/api/ktt_gateway/help_sell/query_rela_cnt_with_limit', target: 'GET /api/resell/empowerment + GET /api/resell/relations', handler: 'relaCnt' }
  ];

  var ROUTE_INDEX = {};
  ROUTE_TABLE.forEach(function (r) { ROUTE_INDEX[r.mp] = r; });

  function resolveRoute(u) {
    if (ROUTE_INDEX[u]) return ROUTE_INDEX[u];
    if (u === '/api/resell' || u.indexOf('/api/resell/') === 0 || u.indexOf('/api/captain/admins') === 0 || u.indexOf('/api/captain/') === 0) {
      return { group: 'native', mp: u, target: 'passthrough', handler: 'nativePassthrough' };
    }
    return null;
  }

  // ---------------------------------------------------------------------------
  function createResellBridge(deps) {
    var authRequest = deps.authRequest;
    var deliver = deps.deliver;
    var fallbackToMock = deps.fallbackToMock;
    var recordTrace = deps.recordTrace || function () {};
    var safeParseBody = deps.safeParseBody;
    var toastFn = deps.toast;

    // 团长管理员代运营：透传当前代理的团长 captain_id（query / body / storage '__dttCaptainId'），后端据此做第三层权限校验
    var captainScope = 0;
    function detectCaptainScope(opts) {
      var q = queryOf(opts);
      var b = bodyOf(opts, safeParseBody);
      var v = q.captain_id || q.captainId || b.__captain_id || b.proxy_captain_id || 0;
      if (!v) { try { if (typeof wx !== 'undefined' && wx && wx.getStorageSync) v = wx.getStorageSync('__dttCaptainId') || 0; } catch (e) {} }
      captainScope = parseId(v) || 0;
    }
    function withCaptain(method, path, data) {
      if (!captainScope) return { path: path, data: data };
      if (path.indexOf('captain_id=') < 0) path += (path.indexOf('?') >= 0 ? '&' : '?') + 'captain_id=' + captainScope;
      return { path: path, data: data };
    }

    function toast(msg) {
      try {
        if (typeof toastFn === 'function') { toastFn(msg); return; }
        if (typeof wx !== 'undefined' && wx && typeof wx.showToast === 'function') wx.showToast({ title: msg, icon: 'none', duration: 2500 });
      } catch (e) {}
    }

    function call(method, path, data, cb) {
      var scoped = withCaptain(method, path, data);
      path = scoped.path;
      authRequest(method, path, data, function (err, r) {
        if (err || !r || !r.statusCode) { cb({ network: true, err: err }); return; }
        var d = r.data;
        if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { d = null; } }
        cb(null, { status: r.statusCode, body: d && typeof d === 'object' ? d : {} });
      });
    }

    function resultOf(resp) {
      var b = resp.body || {};
      if (b.result !== undefined && b.result !== null) return b.result;
      if (b.data !== undefined && b.data !== null) return b.data;
      return {};
    }
    function isOk(resp) { return resp && resp.status >= 200 && resp.status < 300 && resp.body && resp.body.success !== false; }

    function friendlyMessage(resp) {
      var b = (resp && resp.body) || {};
      var code = num(b.error_code);
      var msg = b.error_msg || b.message || '';
      if (code === 40310) return msg || EMPOWER_DISABLED_MSG;
      if (code === 40320) return msg || '该操作仅限团长本人执行，团长管理员无权操作';
      if (code === 40321) {
        var m = String(msg).match(/：\s*([a-z_]+)/);
        var label = m && PERM_LABELS[m[1]] ? '「' + PERM_LABELS[m[1]] + '」' : '';
        return '团长管理员未开启' + label + '权限，请联系团长开通';
      }
      if (code === 40341) return msg || '该团长已休市，暂不可开团或接受新订单';
      if (code === 40342) return msg || '团长待平台审核，暂不可开团或接受新订单';
      if (code === 40344) return msg || '存在待追回欠款，暂不可提现';
      if (code === 40903) return msg || INSUFFICIENT_BALANCE_MSG;
      if (code === 40962) return msg || '提现单当前状态不允许该操作';
      if (code === 42901) return msg || '请求过于频繁，请稍后再试';
      if (resp && resp.status === 401) return msg || '请先登录';
      return msg || '操作失败，请稍后重试';
    }

    // 业务失败：以 HTTP 200 + success:false 回给页面（页面按 error_msg 提示），并对权限类错误主动 toast
    function deliverError(u, opts, resp, tag) {
      var b = (resp && resp.body) || {};
      var code = num(b.error_code) || (resp && resp.status) || 4000000;
      var msg = friendlyMessage(resp);
      recordTrace('__apiBizErrors', u + ':' + (tag || '') + ':' + code);
      if (
        code === 40310 || code === 40320 || code === 40321 || code === 40303 ||
        code === 40341 || code === 40342 || code === 40344 ||
        code === 40903 || code === 40962 || code === 42901
      ) toast(msg);
      var result = b.result && typeof b.result === 'object' ? dualKeys(b.result) : null;
      if (code === 40310 && !result) result = { allowed: false, entry_mode: 'keep_and_prompt', message: msg };
      deliver(opts, kttFail(msg, code, result), 200);
    }

    function deliverOk(u, opts, result) {
      recordTrace('__apiHits', u);
      deliver(opts, kttOk(dualKeys(result === undefined ? {} : result)), 200);
    }

    function netFallback(u, opts, tag) { fallbackToMock(u, opts, tag || 'resell_net_err'); }

    // 拉取全部帮卖关系（供货侧）
    function fetchRelations(cb) {
      call('GET', '/api/resell/supply/captains?page=1&pageSize=100', undefined, function (e, r) {
        if (e) { cb(e); return; }
        if (!isOk(r)) { cb(null, null, r); return; }
        var res = resultOf(r);
        cb(null, res.list || [], r);
      });
    }
    function fetchAdmins(cb) {
      call('GET', '/api/captain/admins', undefined, function (e, r) {
        if (e) { cb(e); return; }
        if (!isOk(r)) { cb(null, null, r); return; }
        cb(null, resultOf(r).list || [], r);
      });
    }
    function findRelationByUser(list, uid) {
      for (var i = 0; i < (list || []).length; i++) if (num(list[i].resell_captain_id) === uid) return list[i];
      return null;
    }
    function findAdminByUser(list, uid) {
      for (var i = 0; i < (list || []).length; i++) if (num(list[i].admin_user_id) === uid && list[i].status !== 'revoked') return list[i];
      return null;
    }

    function relationRow(r) {
      var gmv = num(r.net_resell_gmv_fen);
      return {
        relation_id: num(r.id),
        user_no: captainNoOf(r.resell_captain_id),
        user_id: num(r.resell_captain_id),
        nick_name: r.resell_captain_nickname || '帮卖团长',
        nickname: r.resell_captain_nickname || '帮卖团长',
        avatar: '',
        remark: '',
        group_id: num(r.group_id),
        group_name: r.group_name || '',
        audit_status: r.audit_status,
        help_sell_order_amt: gmv,
        help_sell_order_amount: gmv,
        help_sell_refund_amt: num(r.resell_refund_fen),
        gross_resell_gmv_fen: num(r.gross_resell_gmv_fen),
        exclusive_commission_rate_bp: num(r.exclusive_commission_rate_bp),
        exclusive_commission_fen: num(r.exclusive_commission_fen),
        ext_supply_rate: num(r.exclusive_commission_rate_bp) * 10,
        commission_rate: num(r.exclusive_commission_rate_bp) * 10,
        referrer_captain_id: num(r.referrer_captain_id),
        is_dedicated: num(r.exclusive_commission_rate_bp) > 0 || num(r.exclusive_commission_fen) > 0,
        is_help_sell: r.audit_status === 'approved' ? 1 : 0,
        last_create_activity_time: 0,
        apply_time: tsOf(r.created_at),
        created_at: r.created_at
      };
    }

    // ======================= handlers =======================
    var H = {};

    function buildFollowerRows(members, admins, relations) {
      var adminIds = {};
      (admins || []).forEach(function (a) { if (a.status === 'active' || a.status === 'invited') adminIds[num(a.admin_user_id)] = a; });
      var relBy = {};
      (relations || []).forEach(function (r) { relBy[num(r.resell_captain_id)] = r; });
      return (members || []).map(function (m) {
        var id = num(m.id);
        var rel = relBy[id];
        return {
          user_no: userNoOf(id),
          userNo: userNoOf(id),
          user_id: id,
          avatar: m.avatar_url || '',
          nickname: m.nickname || '微信团员',
          nick_name: m.nickname || '微信团员',
          remark: m.real_name || null,
          visit_cnt: num(m.order_count) + 1,
          order_cnt: num(m.order_count),
          order_amt: num(m.total_spent_fen),
          recent_visit_at: tsOf(m.created_at) || Date.now(),
          recent_visit_activity_name: '',
          is_admin: adminIds[id] ? 1 : 0,
          is_help_sell: rel && rel.audit_status === 'approved' ? 1 : 0,
          is_blacklist: 0,
          is_subscribe: 0,
          follow_official: false,
          is_deleted: false,
          active_type: 1,
          is_dedicated: false
        };
      });
    }

    function loadFollowerContext(cb) {
      call('GET', '/api/members?page=1&pageSize=100', undefined, function (e, mr) {
        if (e) { cb(e); return; }
        if (!isOk(mr)) { cb(null, null, mr); return; }
        var members = resultOf(mr).list || [];
        var total = num(resultOf(mr).total, members.length);
        fetchAdmins(function (e2, admins) {
          if (e2) { cb(e2); return; }
          fetchRelations(function (e3, rels) {
            if (e3) { cb(e3); return; }
            cb(null, { members: members, total: total, admins: admins || [], relations: rels || [] });
          });
        });
      });
    }

    function followerListCommon(u, opts, camelTop) {
      var b = Object.assign({}, queryOf(opts), bodyOf(opts, safeParseBody));
      var pp = pageParams(b, {});
      var kw = String(pick(b, 'search_key_word', 'keyword', 'search_value') || '').trim();
      loadFollowerContext(function (e, ctx, bad) {
        if (e) { netFallback(u, opts, 'follower_list_net'); return; }
        if (!ctx) { if (bad && (bad.status === 403 || bad.status === 401)) { deliverOk(u, opts, { list: [], total: 0, has_more: false, nx_pull_id: 0, next_pull_id: 0 }); return; } deliverError(u, opts, bad, 'follower_list'); return; }
        var rows = buildFollowerRows(ctx.members, ctx.admins, ctx.relations);
        if (kw) rows = rows.filter(function (r) { return String(r.nickname).indexOf(kw) >= 0; });
        var start = (pp.page - 1) * pp.size;
        var slice = rows.slice(start, start + pp.size);
        var hasMore = start + pp.size < rows.length;
        deliverOk(u, opts, {
          list: slice,
          total: rows.length,
          has_more: hasMore,
          nx_pull_id: hasMore ? pp.page + 1 : 0,
          next_pull_id: hasMore ? pp.page + 1 : 0
        });
      });
    }
    H.followerList = function (u, opts) { followerListCommon(u, opts); };
    H.memberList = function (u, opts) { followerListCommon(u, opts); };

    H.followerTotal = function (u, opts) {
      loadFollowerContext(function (e, ctx, bad) {
        if (e) { netFallback(u, opts, 'follower_total_net'); return; }
        if (!ctx) { if (bad && (bad.status === 403 || bad.status === 401)) { var emptyP = dualKeys({ supply_cnt: 0, help_sell_cnt: 0, blacklist_cnt: 0, total: 0, subscribe_cnt: 0, admin_cnt: 0, server_time: Math.floor(Date.now() / 1000) }); recordTrace('__apiHits', u); deliver(opts, Object.assign({ success: true, error_code: 1000000, errorCode: 1000000, result: emptyP }, emptyP), 200); return; } deliverError(u, opts, bad, 'follower_total'); return; }
        var adminCnt = ctx.admins.filter(function (a) { return a.status === 'active'; }).length;
        var hs = ctx.relations.filter(function (r) { return r.audit_status === 'approved'; }).length;
        var payload = dualKeys({ supply_cnt: 0, help_sell_cnt: hs, blacklist_cnt: 0, total: ctx.total, subscribe_cnt: 0, admin_cnt: adminCnt, server_time: Math.floor(Date.now() / 1000) });
        // 该旧接口返回体本身即数据（无 result 包裹）
        recordTrace('__apiHits', u);
        deliver(opts, Object.assign({ success: true, error_code: 1000000, errorCode: 1000000, result: payload }, payload), 200);
      });
    };

    H.followerDetail = function (u, opts) {
      var b = Object.assign({}, queryOf(opts), bodyOf(opts, safeParseBody));
      var uid = parseId(pick(b, 'user_no', 'userNo', 'follower_user_no'));
      loadFollowerContext(function (e, ctx, bad) {
        if (e) { netFallback(u, opts, 'follower_detail_net'); return; }
        if (!ctx) { deliverError(u, opts, bad, 'follower_detail'); return; }
        var rows = buildFollowerRows(ctx.members, ctx.admins, ctx.relations);
        var row = null;
        for (var i = 0; i < rows.length; i++) if (rows[i].user_id === uid) row = rows[i];
        var admin = findAdminByUser(ctx.admins, uid);
        var rel = findRelationByUser(ctx.relations, uid);
        var info = {
          user_no: userNoOf(uid),
          avatar: row ? row.avatar : '',
          nick_name: row ? row.nickname : ((admin && admin.admin_nickname) || (rel && rel.resell_captain_nickname) || ''),
          from_remark: '',
          is_deleted: 0,
          is_admin: admin ? 1 : 0,
          is_help_sell: rel && rel.audit_status === 'approved' ? 1 : 0,
          is_blacklist: 0,
          subscribed: 0,
          is_visitor_self: false,
          extra_supply_rate: rel ? num(rel.exclusive_commission_rate_bp) * 10 : 0,
          be_help_sell_source_str: '',
          rec_user_no: rel && num(rel.referrer_captain_id) ? captainNoOf(rel.referrer_captain_id) : '',
          is_dedicated: false,
          admin_auth_cnt: admin ? PERMS.filter(function (p) { return num(admin['perm_' + p]) === 1; }).length : 0
        };
        deliverOk(u, opts, {
          user_no: userNoOf(uid),
          follower_info: info,
          follow_stat_info: { order_amount: row ? row.order_amt : 0, order_amount_back: 0, order_cnt: row ? row.order_cnt : 0, visit_cnt: row ? row.visit_cnt : 0, bring_user_cnt: 0 },
          point_mall_info: { point_mall_status: 0, point: '0' },
          comm_label: []
        });
      });
    };

    H.setAdmin = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var uid = parseId(pick(b, 'user_no', 'follower_user_no', 'admin_user_id', 'user_id'));
      var opRaw = pick(b, 'op', 'operate_type', 'type', 'is_admin');
      var enable = !(opRaw === 0 || opRaw === '0' || opRaw === false || opRaw === 'false');
      if (!uid) { deliver(opts, kttFail('缺少团员信息', 40001), 200); return; }
      if (enable) {
        var payload = { admin_user_id: uid, status: 'active', invite_type: 'member_select' };
        PERMS.forEach(function (p) { payload['perm_' + p] = 1; });
        // 若已存在则保留原权限
        fetchAdmins(function (e, admins) {
          if (e) { netFallback(u, opts, 'set_admin_net'); return; }
          var exist = null;
          (admins || []).forEach(function (a) { if (num(a.admin_user_id) === uid) exist = a; });
          if (exist) PERMS.forEach(function (p) { payload['perm_' + p] = num(exist['perm_' + p]); });
          if (exist && !PERMS.some(function (p) { return payload['perm_' + p] === 1; })) PERMS.forEach(function (p) { payload['perm_' + p] = 1; });
          call('POST', '/api/captain/admins', payload, function (e2, r) {
            if (e2) { netFallback(u, opts, 'set_admin_net'); return; }
            if (!isOk(r)) { deliverError(u, opts, r, 'set_admin'); return; }
            deliverOk(u, opts, Object.assign({ success: true }, resultOf(r)));
          });
        });
        return;
      }
      fetchAdmins(function (e, admins, bad) {
        if (e) { netFallback(u, opts, 'unset_admin_net'); return; }
        if (!admins) { deliverError(u, opts, bad, 'unset_admin'); return; }
        var target = null;
        admins.forEach(function (a) { if (num(a.admin_user_id) === uid && a.status !== 'revoked') target = a; });
        if (!target) { deliverOk(u, opts, { success: true, revoked: false }); return; }
        call('DELETE', '/api/captain/admins/' + num(target.id), undefined, function (e2, r) {
          if (e2) { netFallback(u, opts, 'unset_admin_net'); return; }
          if (!isOk(r)) { deliverError(u, opts, r, 'unset_admin'); return; }
          deliverOk(u, opts, Object.assign({ success: true, revoked: true }, resultOf(r)));
        });
      });
    };

    function permVolist(admin) {
      return PERMS.map(function (p) {
        return {
          permission_code: 'perm_' + p,
          permission_key: p,
          module_name: PERM_LABELS[p],
          permission_desc: PERM_LABELS[p],
          permission_name: PERM_LABELS[p],
          selected: admin ? num(admin['perm_' + p]) === 1 : false
        };
      });
    }

    H.permQuery = function (u, opts) {
      var b = Object.assign({}, queryOf(opts), bodyOf(opts, safeParseBody));
      var uid = parseId(pick(b, 'follower_user_no', 'user_no', 'admin_user_no'));
      fetchAdmins(function (e, admins, bad) {
        if (e) { netFallback(u, opts, 'perm_query_net'); return; }
        if (!admins) { deliverError(u, opts, bad, 'perm_query'); return; }
        var admin = null;
        admins.forEach(function (a) { if (num(a.admin_user_id) === uid && a.status !== 'revoked') admin = a; });
        deliverOk(u, opts, { permission_volist: permVolist(admin), admin_id: admin ? num(admin.id) : 0, is_admin: !!admin });
      });
    };

    function permsFromCodes(b) {
      var out = {};
      var touched = false;
      PERMS.forEach(function (p) {
        var v = b['perm_' + p] !== undefined ? b['perm_' + p] : b[p];
        if (v !== undefined) { out['perm_' + p] = num(v) ? 1 : 0; touched = true; }
      });
      var list = pick(b, 'permission_code_list', 'permission_list', 'perm_code_list');
      if (typeof list === 'string') { try { list = JSON.parse(list); } catch (e) { list = list.split(','); } }
      if (Array.isArray(list)) {
        touched = true;
        PERMS.forEach(function (p) { if (out['perm_' + p] === undefined) out['perm_' + p] = 0; });
        list.forEach(function (c) {
          var key = typeof c === 'object' && c ? (c.permission_code || c.permissionCode || c.code) : c;
          var mapped = LEGACY_PERM_MAP[String(key || '').replace(/^perm_/, '')] || LEGACY_PERM_MAP[String(key || '')];
          if (mapped) out['perm_' + mapped] = 1;
        });
      }
      return touched ? out : null;
    }

    H.permUpdate = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var uid = parseId(pick(b, 'follower_user_no', 'user_no', 'admin_user_no'));
      fetchAdmins(function (e, admins, bad) {
        if (e) { netFallback(u, opts, 'perm_update_net'); return; }
        if (!admins) { deliverError(u, opts, bad, 'perm_update'); return; }
        var admin = null;
        admins.forEach(function (a) { if ((num(a.admin_user_id) === uid || num(a.id) === uid) && a.status !== 'revoked') admin = a; });
        if (!admin) { deliver(opts, kttFail('该团员还不是管理员', 40404), 200); return; }
        var perms = permsFromCodes(b) || {};
        if (b.status !== undefined) perms.status = b.status;
        call('PATCH', '/api/captain/admins/' + num(admin.id), perms, function (e2, r) {
          if (e2) { netFallback(u, opts, 'perm_update_net'); return; }
          if (!isOk(r)) { deliverError(u, opts, r, 'perm_update'); return; }
          deliverOk(u, opts, Object.assign({ success: true, permission_volist: permVolist(resultOf(r)) }, resultOf(r)));
        });
      });
    };

    H.adminList = function (u, opts) {
      fetchAdmins(function (e, admins, bad) {
        if (e) { netFallback(u, opts, 'admin_list_net'); return; }
        if (!admins) { if (bad && (bad.status === 403 || bad.status === 401)) { deliverOk(u, opts, { list: [], total: 0, has_more: false }); return; } deliverError(u, opts, bad, 'admin_list'); return; }
        var list = admins.filter(function (a) { return a.status !== 'revoked'; }).map(function (a) {
          return {
            admin_id: num(a.id),
            user_no: userNoOf(a.admin_user_id),
            user_id: num(a.admin_user_id),
            nick_name: a.admin_nickname || '',
            nickname: a.admin_nickname || '',
            avatar: a.admin_avatar || '',
            status: a.status,
            is_admin: 1,
            enabled_perms: a.enabled_perms || PERMS.filter(function (p) { return num(a['perm_' + p]) === 1; })
          };
        });
        deliverOk(u, opts, { list: list, follower_list: list, total: list.length });
      });
    };

    H.adminProxy = function (u, opts) {
      call('GET', '/api/captain/admins/me', undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'admin_proxy_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'admin_proxy'); return; }
        var me = resultOf(r);
        deliverOk(u, opts, Object.assign({ list: [], proxy_info_by_permission_volist: [], server_time: Math.floor(Date.now() / 1000) }, me));
      });
    };

    // ---------- 帮卖关系 ----------
    function auditRelation(u, opts, uid, action, cb) {
      fetchRelations(function (e, rels, bad) {
        if (e) { cb(e); return; }
        if (!rels) { cb(null, null, bad); return; }
        var rel = findRelationByUser(rels, uid);
        if (!rel) { cb(null, null, { status: 404, body: { error_code: 40404, error_msg: '帮卖关系不存在' } }); return; }
        call('POST', '/api/resell/supply/captains/' + num(rel.id) + '/audit', { action: action }, function (e2, r) {
          if (e2) { cb(e2); return; }
          if (!isOk(r)) { cb(null, null, r); return; }
          cb(null, resultOf(r), r);
        });
      });
    }

    H.setHelpSell = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var uid = parseId(pick(b, 'user_no', 'follower_user_no'));
      var opRaw = pick(b, 'op', 'operate_type');
      var enable = !(opRaw === 0 || opRaw === '0' || opRaw === false);
      if (!uid) { deliver(opts, kttFail('缺少团员信息', 40001), 200); return; }
      auditRelation(u, opts, uid, enable ? 'approve' : 'remove', function (e, res, bad) {
        if (e) { netFallback(u, opts, 'set_helpsell_net'); return; }
        if (!res) { deliverError(u, opts, bad, 'set_helpsell'); return; }
        deliverOk(u, opts, Object.assign({ success: true, server_time: Math.floor(Date.now() / 1000) }, res));
      });
    };

    H.quitHelpSell = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var uid = parseId(pick(b, 'user_no', 'help_sell_user_no', 'supply_user_no'));
      // 供货团长解除某帮卖团长：按帮卖团长 user_no 查关系
      fetchRelations(function (e, rels, bad) {
        if (e) { netFallback(u, opts, 'quit_net'); return; }
        var rel = rels ? findRelationByUser(rels, uid) : null;
        if (rel) {
          call('POST', '/api/resell/supply/captains/' + num(rel.id) + '/audit', { action: 'remove' }, function (e2, r) {
            if (e2) { netFallback(u, opts, 'quit_net'); return; }
            if (!isOk(r)) { deliverError(u, opts, r, 'quit'); return; }
            deliverOk(u, opts, Object.assign({ success: true, server_time: Math.floor(Date.now() / 1000), serverTime: Math.floor(Date.now() / 1000) }, resultOf(r)));
          });
          return;
        }
        if (!rels && bad && bad.status !== 403) { deliverError(u, opts, bad, 'quit'); return; }
        if (!rels && bad && num(bad.body && bad.body.error_code) !== 40321) { deliverError(u, opts, bad, 'quit'); return; }
        // 帮卖团长主动退出：后端 v1 未提供帮卖侧退出接口，明确提示而不伪造成功
        var msg = '暂不支持在小程序退出帮卖，请联系供货团长处理';
        toast(msg);
        deliver(opts, kttFail(msg, 40009), 200);
      });
    };

    function supplyOwnerListCommon(u, opts, key, extraFilter) {
      var b = Object.assign({}, queryOf(opts), bodyOf(opts, safeParseBody));
      var pp = pageParams(b, {});
      var qs = '?page=' + pp.page + '&pageSize=' + pp.size;
      var st = pick(b, 'audit_status');
      if (st) qs += '&audit_status=' + encodeURIComponent(st);
      var gid = pick(b, 'group_id');
      if (gid !== undefined && num(gid) > 0) qs += '&group_id=' + num(gid);
      call('GET', '/api/resell/supply/captains' + qs, undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'supply_owner_net'); return; }
        if (!isOk(r)) { if (r && (r.status === 403 || r.status === 401)) { var emptyOut = { total: 0, has_more: false, list: [] }; emptyOut[key] = []; deliverOk(u, opts, emptyOut); return; } deliverError(u, opts, r, 'supply_owner'); return; }
        var res = resultOf(r);
        var rows = (res.list || []).map(relationRow);
        if (extraFilter) rows = rows.filter(extraFilter);
        var kw = String(pick(b, 'keyword', 'keywords', 'search_key_word') || '').trim();
        if (kw) rows = rows.filter(function (x) { return String(x.nick_name).indexOf(kw) >= 0; });
        var total = num(res.total, rows.length);
        var out = { total: total, has_more: pp.page * pp.size < total, list: rows };
        out[key] = rows;
        deliverOk(u, opts, out);
      });
    }
    // 「我的供货团长」：当前团长作为帮卖方所对接的供货团长，取 /api/resell/relations 的 as_resell
    H.supplyOwnerList = function (u, opts) {
      if (u !== '/api/ktt_gateway/rec_help_sell/page_query_supply_owner') {
        supplyOwnerListCommon(u, opts, 'supply_owner_info_volist', function (x) { return x.audit_status === 'approved'; });
        return;
      }
      var b = Object.assign({}, queryOf(opts), bodyOf(opts, safeParseBody));
      call('GET', '/api/resell/relations', undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'supply_owner_net'); return; }
        if (!isOk(r)) { if (r && (r.status === 403 || r.status === 401)) { deliverOk(u, opts, { total: 0, has_more: false, list: [], supply_owner_info_volist: [] }); return; } deliverError(u, opts, r, 'supply_owner'); return; }
        var rel = resultOf(r);
        var src = Array.isArray(rel.as_resell) ? rel.as_resell : ((rel.as_resell && rel.as_resell.list) || []);
        var kw = String(pick(b, 'keyword', 'keywords', 'nickname_keyword', 'search_key_word') || '').trim();
        var rows = src.filter(function (x) { return !x.audit_status || x.audit_status === 'approved'; }).map(function (x) {
          var row = relationRow(x);
          row.user_no = captainNoOf(x.supply_captain_id);
          row.user_id = num(x.supply_captain_id);
          row.nick_name = x.supply_captain_nickname || '供货团长';
          row.nickname = row.nick_name;
          return row;
        });
        if (kw) rows = rows.filter(function (x) { return String(x.nick_name).indexOf(kw) >= 0; });
        deliverOk(u, opts, { total: rows.length, has_more: false, list: rows, supply_owner_info_volist: rows });
      });
    };
    H.exclusiveList = function (u, opts) { supplyOwnerListCommon(u, opts, 'dedicated_help_sell_volist', function (x) { return x.audit_status === 'approved'; }); };
    H.referralList = function (u, opts) { supplyOwnerListCommon(u, opts, 'rec_help_sell_comm_volist', function (x) { return x.referrer_captain_id > 0; }); };

    H.layerManage = function (u, opts) {
      fetchRelations(function (e, rels, bad) {
        if (e) { netFallback(u, opts, 'layer_net'); return; }
        if (!rels) { if (bad && (bad.status === 403 || bad.status === 401)) { deliverOk(u, opts, { help_sell_layer_manage_stat_vo: { eff_help_sell_cnt: 0, wom_lvl: 0, has_data: false, ngtive_scr_rto: 0 } }); return; } deliverError(u, opts, bad, 'layer'); return; }
        var eff = rels.filter(function (r) { return r.audit_status === 'approved'; }).length;
        deliverOk(u, opts, { help_sell_layer_manage_stat_vo: { eff_help_sell_cnt: eff, wom_lvl: 0, has_data: eff > 0, ngtive_scr_rto: 0 } });
      });
    };

    H.cfgInfo = function (u, opts) {
      call('GET', '/api/resell/supply/settings', undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'cfg_net'); return; }
        if (!isOk(r)) {
          // 非供货团长或赋能未开启时不弹「暂无权限」，按默认配置返回，保证团长管理页可正常展示列表
          if (r && (r.status === 403)) {
            deliverOk(u, opts, { wait_audit_cnt: 0, audit_switch: 0, referral_enabled: 0, rec_commission_rate: 0 });
            return;
          }
          deliverError(u, opts, r, 'cfg'); return;
        }
        var s = resultOf(r);
        call('GET', '/api/resell/supply/captains?audit_status=pending&page=1&pageSize=1', undefined, function (e2, pr) {
          var wait = !e2 && pr && isOk(pr) ? num(resultOf(pr).total) : 0;
          deliverOk(u, opts, Object.assign({}, s, {
            wait_audit_cnt: wait,
            audit_switch: num(s.require_audit),
            referral_enabled: num(s.referral_enabled),
            rec_commission_rate: num(s.referral_rate_bp) * 10
          }));
        });
      });
    };

    H.auditSwitch = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var op = pick(b, 'op', 'audit_switch', 'require_audit');
      call('PUT', '/api/resell/supply/settings', { require_audit: num(op) ? 1 : 0 }, function (e, r) {
        if (e) { netFallback(u, opts, 'audit_switch_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'audit_switch'); return; }
        deliverOk(u, opts, Object.assign({ success: true }, resultOf(r)));
      });
    };

    H.auditList = function (u, opts) {
      var b = Object.assign({}, queryOf(opts), bodyOf(opts, safeParseBody));
      var pp = pageParams(b, {});
      call('GET', '/api/resell/supply/captains?audit_status=pending&page=' + pp.page + '&pageSize=' + pp.size, undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'audit_list_net'); return; }
        if (!isOk(r)) { if (r && (r.status === 403 || r.status === 401)) { deliverOk(u, opts, { recommend_help_sell_info_volist: [], list: [], total: 0 }); return; } deliverError(u, opts, r, 'audit_list'); return; }
        var res = resultOf(r);
        var kw = String(pick(b, 'keywords', 'keyword') || '').trim();
        var rows = (res.list || []).map(function (x) {
          var row = relationRow(x);
          row.follower_cnt = 0;
          row.activity_cnt = 0;
          row.follow_activity_cnt = 0;
          row.recommend_user_no = num(x.referrer_captain_id) ? captainNoOf(x.referrer_captain_id) : '';
          return row;
        });
        if (kw) rows = rows.filter(function (x) { return String(x.nick_name).indexOf(kw) >= 0; });
        deliverOk(u, opts, { recommend_help_sell_info_volist: rows, list: rows, total: num(res.total, rows.length) });
      });
    };

    function auditActionOf(b) {
      var t = pick(b, 'operate_type', 'audit_status', 'action', 'type');
      if (t === 2 || t === '2' || t === 'reject' || t === 'rejected') return 'reject';
      if (t === 'remove' || t === 'block') return 'remove';
      return 'approve';
    }

    H.auditOne = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var uid = parseId(pick(b, 'user_no', 'help_sell_user_no'));
      auditRelation(u, opts, uid, auditActionOf(b), function (e, res, bad) {
        if (e) { netFallback(u, opts, 'audit_net'); return; }
        if (!res) { deliverError(u, opts, bad, 'audit'); return; }
        deliverOk(u, opts, Object.assign({ success: true }, res));
      });
    };

    H.auditBatch = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var list = pick(b, 'user_no_list', 'user_nos') || [];
      if (typeof list === 'string') { try { list = JSON.parse(list); } catch (e) { list = []; } }
      var action = auditActionOf(b);
      fetchRelations(function (e, rels, bad) {
        if (e) { netFallback(u, opts, 'batch_audit_net'); return; }
        if (!rels) { deliverError(u, opts, bad, 'batch_audit'); return; }
        var resultMap = {};
        var i = 0;
        var firstErr = null;
        (function next() {
          if (i >= list.length) {
            if (firstErr && Object.keys(resultMap).every(function (k) { return !resultMap[k].isSuccess; })) { deliverError(u, opts, firstErr, 'batch_audit'); return; }
            deliverOk(u, opts, { success: true, result_map: resultMap });
            return;
          }
          var uno = list[i++];
          var rel = findRelationByUser(rels, parseId(uno));
          if (!rel) { resultMap[uno] = { is_success: false, isSuccess: false, error_msg: '帮卖关系不存在' }; next(); return; }
          call('POST', '/api/resell/supply/captains/' + num(rel.id) + '/audit', { action: action }, function (e2, r) {
            if (e2) { resultMap[uno] = { is_success: false, isSuccess: false, error_msg: '网络异常' }; next(); return; }
            var ok = isOk(r);
            if (!ok && !firstErr) firstErr = r;
            resultMap[uno] = { is_success: ok, isSuccess: ok, error_msg: ok ? '' : friendlyMessage(r) };
            next();
          });
        })();
      });
    };

    // ---------- 分组 ----------
    H.groupOverview = function (u, opts) {
      call('GET', '/api/resell/supply/groups', undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'group_net'); return; }
        if (!isOk(r)) { if (r && (r.status === 403 || r.status === 401)) { deliverOk(u, opts, { owner_group_volist: [], list: [], total: 0 }); return; } deliverError(u, opts, r, 'group'); return; }
        var res = resultOf(r);
        var rows = (res.list || []).map(function (g) {
          return { group_id: num(g.id), id: num(g.id), group_name: g.name || '', name: g.name || '', total: num(g.member_count), member_count: num(g.member_count) };
        });
        deliverOk(u, opts, { owner_group_volist: rows, list: rows, total: rows.length });
      });
    };

    H.groupFollowers = function (u, opts) {
      var b = Object.assign({}, queryOf(opts), bodyOf(opts, safeParseBody));
      var pp = pageParams(b, {});
      var gid = num(pick(b, 'group_id'), -1);
      var qs = '?page=' + pp.page + '&pageSize=' + pp.size + (gid > 0 ? '&group_id=' + gid : '');
      call('GET', '/api/resell/supply/captains' + qs, undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'group_follower_net'); return; }
        if (!isOk(r)) { if (r && (r.status === 403 || r.status === 401)) { deliverOk(u, opts, { list: [], total: 0, has_more: false }); return; } deliverError(u, opts, r, 'group_follower'); return; }
        var res = resultOf(r);
        var rows = (res.list || []).filter(function (x) {
          if (x.audit_status !== 'approved') return false;
          if (gid === -1 || gid === 0) return num(x.group_id) === 0 || gid === -1;
          return true;
        }).map(relationRow);
        if (gid === -1) rows = (res.list || []).filter(function (x) { return x.audit_status === 'approved'; }).map(relationRow);
        deliverOk(u, opts, { help_sell_info_volist: rows, list: rows, total: gid > 0 ? num(res.total, rows.length) : rows.length });
      });
    };

    H.groupCreate = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var name = String(pick(b, 'group_name', 'name') || '').trim();
      call('POST', '/api/resell/supply/groups', { name: name }, function (e, r) {
        if (e) { netFallback(u, opts, 'group_create_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'group_create'); return; }
        var g = resultOf(r);
        var addList = pick(b, 'user_no_list', 'add_user_no_list') || [];
        var out = Object.assign({ success: true, group_id: num(g.id) }, g);
        if (Array.isArray(addList) && addList.length) out.member_assign_supported = false;
        deliverOk(u, opts, out);
      });
    };

    H.groupModify = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var gid = num(pick(b, 'group_id', 'id'));
      var name = pick(b, 'group_name', 'name');
      if (name === undefined) {
        // 仅调整成员：后端 v1 团长侧暂无成员分组调整接口
        deliverOk(u, opts, { success: true, member_assign_supported: false });
        return;
      }
      call('PUT', '/api/resell/supply/groups/' + gid, { name: String(name) }, function (e, r) {
        if (e) { netFallback(u, opts, 'group_modify_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'group_modify'); return; }
        deliverOk(u, opts, Object.assign({ success: true }, resultOf(r)));
      });
    };

    H.groupDelete = function (u, opts) {
      var b = Object.assign({}, queryOf(opts), bodyOf(opts, safeParseBody));
      var gid = num(pick(b, 'group_id', 'id'));
      call('DELETE', '/api/resell/supply/groups/' + gid, undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'group_delete_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'group_delete'); return; }
        deliverOk(u, opts, { success: true, deleted: true });
      });
    };

    // ---------- 佣金 ----------
    function fetchCommissions(b, cb) {
      var pp = pageParams(b, {});
      call('GET', '/api/resell/my/commissions?page=' + pp.page + '&pageSize=' + pp.size, undefined, function (e, r) {
        if (e) { cb(e); return; }
        if (!isOk(r)) { cb(null, null, r); return; }
        cb(null, resultOf(r), r, pp);
      });
    }
    function commissionRow(c) {
      return {
        record_id: num(c.id),
        id: num(c.id),
        order_id: num(c.order_id),
        order_sn: c.order_sn || '',
        activity_id: num(c.activity_id),
        activity_no: String(num(c.activity_id)),
        user_no: captainNoOf(c.beneficiary_user_id),
        commission_kind: c.commission_kind,
        commission: num(c.amount_fen),
        commission_amount: num(c.amount_fen),
        total_commission: yuan(c.amount_fen),
        gross_amount_fen: num(c.gross_amount_fen),
        reversed_amount_fen: num(c.reversed_amount_fen),
        status: c.status,
        payout_mode: c.payout_mode,
        commission_time: tsOf(c.settled_at || c.created_at),
        created_at: c.created_at
      };
    }
    function activityFilter(rows, b) {
      var aid = parseId(pick(b, 'activity_no', 'collection_activity_no', 'activity_id'));
      if (!aid) return rows;
      var f = rows.filter(function (c) { return num(c.activity_id) === aid; });
      return f;
    }

    H.commissionBriefly = function (u, opts) {
      var b = Object.assign({}, queryOf(opts), bodyOf(opts, safeParseBody));
      fetchCommissions({ page: 1, size: 100 }, function (e, res, bad) {
        if (e) { netFallback(u, opts, 'commission_net'); return; }
        if (!res) { deliverError(u, opts, bad, 'commission'); return; }
        var rows = activityFilter(res.list || [], b);
        var sum = res.summary || {};
        var frozen = num(sum.frozen);
        var settleable = num(sum.settleable);
        var settled = num(sum.settled) + settleable;
        var pending = Math.max(num(sum.pending), frozen);
        if (parseId(pick(b, 'activity_no', 'collection_activity_no'))) {
          settled = 0; pending = 0; frozen = 0; settleable = 0;
          rows.forEach(function (c) {
            var net = num(c.amount_fen) - num(c.reversed_amount_fen);
            if (c.status === 'settled') settled += net;
            else if (c.status === 'settleable') { settleable += net; settled += net; }
            else if (c.status === 'frozen') { frozen += num(c.amount_fen); pending += num(c.amount_fen); }
            else if (c.status === 'pending_manual') pending += num(c.amount_fen);
          });
        }
        var pendingCnt = rows.filter(function (c) { return c.status === 'pending_manual' || c.status === 'frozen'; }).length;
        var detail = [
          { commission_type: 1, pre_commission_amount: yuan(pending), actual_commission: yuan(settled) },
          { commission_type: 5, pre_commission_amount: '0.00', actual_commission: '0.00' }
        ];
        deliverOk(u, opts, {
          total_commission: { actual_commission: yuan(settled), pre_commission_cnt: pendingCnt, pre_commission_amount: yuan(pending), commission: yuan(settled + pending), pre_commission_uid_cnt: pendingCnt },
          commission_detail_list: detail,
          frozen_fen: frozen,
          settleable_fen: settleable,
          settled_fen: num(sum.settled),
          summary: sum,
          wallet_balance_fen: num(res.wallet_balance_fen)
        });
      });
    };

    H.commissionPreOut = function (u, opts) {
      var b = Object.assign({}, queryOf(opts), bodyOf(opts, safeParseBody));
      fetchCommissions(Object.assign({}, b, { size: 100 }), function (e, res, bad) {
        if (e) { netFallback(u, opts, 'commission_net'); return; }
        if (!res) { deliverError(u, opts, bad, 'commission'); return; }
        var rows = activityFilter(res.list || [], b).filter(function (c) { return c.status === 'pending_manual' || c.status === 'frozen'; });
        var byUser = {};
        rows.forEach(function (c) {
          var k = num(c.beneficiary_user_id);
          if (!byUser[k]) byUser[k] = { user_no: captainNoOf(k), nick_name: '', nickname: '', avatar: '', total_commission: 0, total_fen: 0, record_ids: [], selected: false };
          byUser[k].total_fen += num(c.amount_fen);
          byUser[k].record_ids.push(num(c.id));
        });
        var list = Object.keys(byUser).map(function (k) { byUser[k].total_commission = yuan(byUser[k].total_fen); return byUser[k]; });
        var payload = kttOk(dualKeys({ pre_out_list: list, list: list, total: list.length }));
        payload.preOutList = dualKeys(list);
        payload.pre_out_list = payload.preOutList;
        recordTrace('__apiHits', u);
        deliver(opts, payload, 200);
      });
    };

    H.commissionList = function (u, opts) {
      var b = Object.assign({}, queryOf(opts), bodyOf(opts, safeParseBody));
      fetchCommissions(b, function (e, res, bad) {
        if (e) { netFallback(u, opts, 'commission_net'); return; }
        if (!res) { deliverError(u, opts, bad, 'commission'); return; }
        var rows = activityFilter(res.list || [], b).filter(function (c) { return c.status === 'settled' || c.status === 'settleable'; }).map(commissionRow);
        var payload = kttOk(dualKeys({ commission_list: rows, list: rows, total: num(res.total, rows.length) }));
        payload.commissionList = dualKeys(rows);
        recordTrace('__apiHits', u);
        deliver(opts, payload, 200);
      });
    };

    H.dispatchCommission = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var ids = pick(b, 'record_ids');
      var aid = parseId(pick(b, 'activity_no', 'collection_activity_no', 'activity_id'));
      var userNos = pick(b, 'user_no_list', 'user_nos');
      function pay(recordIds) {
        if (!recordIds.length) {
          var payload = kttOk(dualKeys({ success: true, paid_record_ids: [], count: 0 }));
          payload.success = true;
          recordTrace('__apiHits', u);
          deliver(opts, payload, 200);
          return;
        }
        call('POST', '/api/resell/commissions/payout-manual', { record_ids: recordIds }, function (e, r) {
          if (e) { netFallback(u, opts, 'payout_net'); return; }
          if (!isOk(r)) {
            deliverError(u, opts, r, 'payout');
            return;
          }
          var payload = kttOk(dualKeys(Object.assign({ success: true }, resultOf(r))));
          payload.success = true;
          recordTrace('__apiHits', u);
          deliver(opts, payload, 200);
        });
      }
      if (Array.isArray(ids) && ids.length) { pay(ids.map(num)); return; }
      call('GET', '/api/resell/my/commissions?page=1&pageSize=100', undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'payout_net'); return; }
        // 供货团长视角 my/commissions 只含本人收益；手动发放记录以 supply_captain_id 归属，后端按 supply_captain_id 校验
        var rows = (!isOk(r) ? [] : (resultOf(r).list || []));
        var proceed = function (all) {
          var pend = all.filter(function (c) { return c.status === 'pending_manual'; });
          if (aid) pend = pend.filter(function (c) { return num(c.activity_id) === aid; });
          if (Array.isArray(userNos) && userNos.length) {
            var set = {};
            userNos.forEach(function (x) { set[parseId(x)] = 1; });
            pend = pend.filter(function (c) { return set[num(c.beneficiary_user_id)]; });
          }
          pay(pend.map(function (c) { return num(c.id); }));
        };
        proceed(rows);
      });
    };

    H.commissionDetail = function (u, opts) {
      var b = Object.assign({}, queryOf(opts), bodyOf(opts, safeParseBody));
      fetchCommissions(Object.assign({}, b, { size: 100 }), function (e, res, bad) {
        if (e) { netFallback(u, opts, 'commission_net'); return; }
        if (!res) { deliverError(u, opts, bad, 'commission'); return; }
        var uid = parseId(pick(b, 'user_no'));
        var rows = activityFilter(res.list || [], b).filter(function (c) { return !uid || num(c.beneficiary_user_id) === uid || num(c.supply_captain_id) === uid; });
        var list = rows.map(function (c) {
          var row = commissionRow(c);
          row.order_amount = num(c.gross_amount_fen);
          row.help_commission = num(c.amount_fen);
          row.extra_commission = 0;
          row.bonus_amount = 0;
          row.order_cnt = 1;
          return row;
        });
        deliverOk(u, opts, { order_commission_detail_vo_list: list, site_info_vo_list: [], list: list, total: list.length, has_more: false });
      });
    };

    H.commissionOverview = function (u, opts) {
      var b = Object.assign({}, queryOf(opts), bodyOf(opts, safeParseBody));
      fetchCommissions({ page: 1, size: 100 }, function (e, res, bad) {
        if (e) { netFallback(u, opts, 'commission_net'); return; }
        if (!res) { deliverError(u, opts, bad, 'commission'); return; }
        var uid = parseId(pick(b, 'user_no'));
        var rows = (res.list || []).filter(function (c) { return !uid || num(c.beneficiary_user_id) === uid; });
        var total = 0, cnt = 0;
        rows.forEach(function (c) { total += num(c.amount_fen) - num(c.reversed_amount_fen); cnt++; });
        deliverOk(u, opts, { commission_amount: total, help_commission: total, order_cnt: cnt, commission_rate_range: '', summary: res.summary || {} });
      });
    };

    H.commStat = function (u, opts) {
      fetchCommissions({ page: 1, size: 100 }, function (e, res, bad) {
        if (e) { netFallback(u, opts, 'comm_stat_net'); return; }
        if (!res) { if (bad && (bad.status === 403 || bad.status === 401)) { deliverOk(u, opts, { is_promoter: false, help_sell_comm_in: 0, ext_supply_comm_in: 0, rec_help_sell_comm_in: 0 }); return; } deliverError(u, opts, bad, 'comm_stat'); return; }
        var sum = res.summary || {};
        var total = num(sum.settled) + num(sum.settleable) + Math.max(num(sum.pending), num(sum.frozen));
        var referral = 0;
        (res.list || []).forEach(function (c) { if (c.commission_kind === 'referral_bonus') referral += num(c.amount_fen); });
        call('GET', '/api/resell/supply/settings', undefined, function (e2, sr) {
          var s = !e2 && sr && isOk(sr) ? resultOf(sr) : {};
          deliverOk(u, opts, {
            commission_total: { ext_supply_comm_in: 0, rec_help_sell_comm_in: referral, help_sell_comm_in: total },
            help_sell_comm_detail: { help_commission: total, help_sell_order_amount: 0, order_cnt: (res.list || []).length },
            ext_supply_comm_detail: { max_ext_supply_rate: 0, min_ext_supply_rate: 0 },
            rec_comm_detail: { max_rec_help_sell_comm_rate: num(s.referral_rate_bp) * 10, min_rec_help_sell_comm_rate: num(s.referral_rate_bp) * 10, rec_help_sell_tot_cnt: 0 },
            is_promoter: num(s.referral_enabled) === 1
          });
        });
      });
    };

    H.referralOverview = function (u, opts) {
      call('GET', '/api/resell/supply/settings', undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'referral_net'); return; }
        if (!isOk(r)) { if (r && (r.status === 403 || r.status === 401)) { deliverOk(u, opts, { rec_commission_rate: 0, recommend_commission_order_amt: 0, list: [], total: 0 }); return; } deliverError(u, opts, r, 'referral'); return; }
        var s = resultOf(r);
        fetchRelations(function (e2, rels) {
          var cnt = (rels || []).filter(function (x) { return num(x.referrer_captain_id) > 0; }).length;
          deliverOk(u, opts, { recommend_commission_out: 0, recommend_commission_order_amt: 0, recommend_user_cnt: cnt, rec_commission_rate: num(s.referral_rate_bp) * 10, referral_enabled: num(s.referral_enabled) });
        });
      });
    };

    H.supplySources = function (u, opts) {
      call('GET', '/api/resell/supply/sources', undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'sources_net'); return; }
        if (!isOk(r)) { if (r && (r.status === 403 || r.status === 401)) { deliverOk(u, opts, { list: [], total: 0, has_more: false }); return; } deliverError(u, opts, r, 'sources'); return; }
        var res = resultOf(r);
        var rows = (res.list || []).map(function (a) {
          return { activity_no: String(num(a.id)), activity_id: num(a.id), title: a.title || '', activity_title: a.title || '', pic_url: a.cover_url || '', resell_mode: a.config_resell_mode || a.resell_mode || '', commission_type: a.commission_type || '', commission_rate_bp: num(a.commission_rate_bp), min_price_fen: num(a.min_price_fen), status: num(a.status) };
        });
        deliverOk(u, opts, { list: rows, supply_activity_volist: rows, total: rows.length });
      });
    };

    function activityIdFrom(b, q) {
      return parseId(pick(b, 'activity_no', 'collection_activity_no', 'activity_id', 'supply_activity_no', 'parent_activity_no', 'id') || pick(q, 'activity_no', 'collection_activity_no', 'activity_id'));
    }

    H.activityHelpSellDetail = function (u, opts) {
      var q = queryOf(opts);
      var b = Object.assign({}, q, bodyOf(opts, safeParseBody));
      var aid = activityIdFrom(b, q);
      fetchRelations(function (e, rels, bad) {
        if (e) { netFallback(u, opts, 'hs_detail_net'); return; }
        if (!rels) { deliverError(u, opts, bad, 'hs_detail'); return; }
        var rows = rels.filter(function (x) { return x.audit_status === 'approved'; }).map(function (x) {
          var row = relationRow(x);
          row.help_sell_commission = 0;
          row.pre_help_sell_commission = 0;
          row.help_sell_at = tsOf(x.created_at);
          return row;
        });
        var totalAmt = rows.reduce(function (s, x) { return s + num(x.help_sell_order_amt); }, 0);
        var done = function (cfg) {
          deliverOk(u, opts, { list: rows, help_sell_detail_volist: rows, total: rows.length, help_sell_total_order_amt: totalAmt, is_designate_help_sell: cfg ? num(cfg.allow_all_captains) === 0 : false, resell_config: cfg || null });
        };
        if (!aid) { done(null); return; }
        call('GET', '/api/resell/activities/' + aid + '/config', undefined, function (e2, cr) { done(!e2 && cr && isOk(cr) ? resultOf(cr) : null); });
      });
    };

    H.supplyDetail = function (u, opts) {
      var b = Object.assign({}, queryOf(opts), bodyOf(opts, safeParseBody));
      var uid = parseId(pick(b, 'user_no', 'supply_user_no', 'owner_user_no'));
      call('GET', '/api/resell/relations', undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'supply_detail_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'supply_detail'); return; }
        var res = resultOf(r);
        var asResell = res.as_resell || [];
        var rel = null;
        asResell.forEach(function (x) { if (!uid || num(x.supply_captain_id) === uid) rel = rel || x; });
        var info = {
          user_no: rel ? captainNoOf(rel.supply_captain_id) : (uid ? captainNoOf(uid) : ''),
          nickname: rel ? rel.supply_captain_nickname || '' : '',
          avatar: '',
          ext_supply_rate: rel ? num(rel.exclusive_commission_rate_bp) * 10 : 0,
          is_dedicated: false,
          audit_status: rel ? rel.audit_status : ''
        };
        deliverOk(u, opts, { supply_user_info: info, user_info: info, stat_info: {}, relation: rel });
      });
    };

    H.activityConfig = function (u, opts) {
      var q = queryOf(opts);
      var b = Object.assign({}, q, bodyOf(opts, safeParseBody));
      var aid = activityIdFrom(b, q);
      if (!aid) { netFallback(u, opts, 'activity_config_no_id'); return; }
      call('GET', '/api/resell/activities/' + aid + '/config', undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'activity_config_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'activity_config'); return; }
        var c = resultOf(r);
        deliverOk(u, opts, Object.assign({}, c, {
          help_sell_type: c.resell_mode === 'share' ? 2 : 1,
          is_share_help_sell: c.resell_mode === 'share',
          commission_rate: num(c.commission_rate_bp) * 10,
          min_price: num(c.min_price_fen)
        }));
      });
    };
    H.activityConfigReadOnly = function (u, opts) { H.activityConfig(u, opts); };

    // ---------- 帮卖团长侧 ----------
    H.marketTabs = function (u, opts) {
      call('GET', '/api/resell/market/activities', undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'market_net'); return; }
        if (!isOk(r)) {
          if (r && r.status === 403) { deliverOk(u, opts, { list: [], feed_list: [], total: 0, has_more: false }); return; }
          deliverError(u, opts, r, 'market'); return;
        }
        var mk = resultOf(r);
        var mlist = (mk.list || []).map(function (a) {
          return {
            activity_no: 'dtt_act_' + num(a.id),
            collection_activity_no: 'dtt_act_' + num(a.id),
            title: a.title || '',
            cover_url: a.cover_url || '',
            supply_user_no: captainNoOf(a.supply_captain_id),
            supply_nick_name: a.supply_captain_nickname || '',
            commission_rate: num(a.commission_rate_bp) * 10,
            status: num(a.status)
          };
        });
        deliverOk(u, opts, { list: mlist, feed_list: mlist, total: mlist.length, has_more: false });
      });
    };

    H.myHelpSellList = function (u, opts) {
      // 供货团长「我的帮卖团长」列表：取 as_supply（帮卖自己货的团长），不是 as_resell
      call('GET', '/api/resell/relations', undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'my_helpsell_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'my_helpsell'); return; }
        var rel = resultOf(r);
        var src = ((rel.as_supply && rel.as_supply.list) || (Array.isArray(rel.as_supply) ? rel.as_supply : []) || []);
        var b = bodyOf(opts, safeParseBody);
        var kw = String(pick(b, 'nickname_keyword', 'nicknameKeyword', 'keyword') || '');
        var rows = src.filter(function (x) { return x.audit_status === 'approved'; }).map(function (x) {
          var row = relationRow(x);
          row.help_sell_amount = num(x.net_resell_gmv_fen);
          row.follower_cnt = num(x.follower_cnt);
          return row;
        });
        if (kw) rows = rows.filter(function (x) { return String(x.nick_name).indexOf(kw) >= 0; });
        deliverOk(u, opts, { help_sell_list_info_volist: rows, list: rows, total: rows.length });
      });
    };

    function copyOne(b, mode, cb) {
      var aid = parseId(pick(b, 'supply_activity_no', 'activity_no', 'collection_activity_no', 'parent_activity_no', 'activity_id', 'source_activity_no'));
      if (!aid) { cb(null, null, { status: 400, body: { error_code: 40001, error_msg: '缺少供货团购信息' } }); return; }
      var payload = { resell_mode: mode };
      if (b.title !== undefined) payload.title = b.title;
      if (b.description !== undefined) payload.description = b.description;
      var goods = pick(b, 'goods_ids', 'goods_id_list');
      if (Array.isArray(goods)) payload.goods_ids = goods.map(num);
      var prices = pick(b, 'prices', 'goods_price_map');
      if (prices && typeof prices === 'object') payload.prices = prices;
      if (b.sync_parent_updates !== undefined) payload.sync_parent_updates = b.sync_parent_updates;
      call('POST', '/api/resell/activities/' + aid + '/copy', payload, function (e, r) {
        if (e) { cb(e); return; }
        if (!isOk(r)) { cb(null, null, r); return; }
        cb(null, resultOf(r), r);
      });
    }
    function copyResult(res) {
      var a = res.activity || {};
      return Object.assign({}, res, {
        success: true,
        activity_no: String(num(a.id)),
        collection_activity_no: String(num(a.id)),
        activity_id: num(a.id),
        help_sell_activity_no: String(num(a.id))
      });
    }
    function copyHandler(mode) {
      return function (u, opts) {
        var b = bodyOf(opts, safeParseBody);
        var m = mode || (pick(b, 'resell_mode', 'help_sell_type') === 'share' || num(pick(b, 'help_sell_type')) === 2 ? 'share' : 'copy');
        copyOne(b, m, function (e, res, bad) {
          if (e) { netFallback(u, opts, 'copy_net'); return; }
          if (!res) { deliverError(u, opts, bad, 'copy'); return; }
          deliverOk(u, opts, copyResult(res));
        });
      };
    }
    H.copyHelpSell = copyHandler(null);
    H.copyHelpSellShare = copyHandler('share');
    H.copyHelpSellBatch = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var nos = pick(b, 'activity_no_list', 'supply_activity_no_list', 'collection_activity_no_list') || [];
      if (!Array.isArray(nos) || !nos.length) { H.copyHelpSell(u, opts); return; }
      var out = [];
      var i = 0;
      var firstBad = null;
      (function next() {
        if (i >= nos.length) {
          if (!out.length && firstBad) { deliverError(u, opts, firstBad, 'copy_batch'); return; }
          deliverOk(u, opts, { success: true, list: out, activity_no_list: out.map(function (x) { return x.activity_no; }) });
          return;
        }
        var no = nos[i++];
        copyOne(Object.assign({}, b, { activity_no: no }), 'copy', function (e, res, bad) {
          if (e) { firstBad = firstBad || { status: 0, body: {} }; next(); return; }
          if (!res) { firstBad = firstBad || bad; next(); return; }
          out.push(copyResult(res));
          next();
        });
      })();
    };

    H.modifyHelpSell = function (u, opts) {
      // 复制帮卖编辑：自由定价时校验售价 >= 最低控价（后端 quote 接口执行同一校验）
      var b = bodyOf(opts, safeParseBody);
      var aid = parseId(pick(b, 'activity_no', 'collection_activity_no', 'activity_id'));
      var price = pick(b, 'resell_price_fen', 'price_fen');
      call('POST', '/api/resell/commission/quote', { activity_id: aid, resell_price_fen: price !== undefined ? num(price) : undefined, order_amount_fen: num(pick(b, 'order_amount_fen')) }, function (e, r) {
        if (e) { netFallback(u, opts, 'modify_hs_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'modify_hs'); return; }
        deliverOk(u, opts, Object.assign({ success: true }, resultOf(r)));
      });
    };

    // ---------- 售后 / 退款 ----------
    H.refund = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var oid = pick(b, 'order_id', 'order_sn', 'parent_order_sn', 'sub_order_sn');
      if (oid === undefined) { netFallback(u, opts, 'refund_no_id'); return; }
      var mode = pick(b, 'refund_mode');
      if (!mode) mode = /cancel/.test(u) ? 'cancel_and_refund' : 'refund_only';
      var amount = pick(b, 'amount_fen', 'refund_amount_fen', 'refund_amount');
      call('POST', '/api/resell/orders/' + encodeURIComponent(String(oid)) + '/refund', { refund_mode: mode, amount_fen: amount !== undefined ? num(amount) : 0 }, function (e, r) {
        if (e) { netFallback(u, opts, 'refund_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'refund'); return; }
        deliverOk(u, opts, Object.assign({ success: true }, resultOf(r)));
      });
    };

    H.afterSaleAudit = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var id = num(pick(b, 'after_sales_id', 'after_sale_id', 'after_sales_no', 'id'));
      if (!id) {
        // 无售后单 id 时按订单直接退款
        H.refund(u, opts);
        return;
      }
      var action = pick(b, 'action');
      if (!action) action = (pick(b, 'operate_type', 'approve') === 2 || pick(b, 'operate_type') === 'reject') ? 'reject' : 'approve';
      var body = { action: action };
      var mode = pick(b, 'refund_mode');
      if (mode) body.refund_mode = mode;
      call('POST', '/api/resell/after-sales/' + id + '/audit', body, function (e, r) {
        if (e) { netFallback(u, opts, 'as_audit_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'as_audit'); return; }
        deliverOk(u, opts, Object.assign({ success: true }, resultOf(r)));
      });
    };

    H.afterSaleApply = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var oid = parseId(pick(b, 'order_id', 'order_sn'));
      if (!oid) { netFallback(u, opts, 'as_apply_no_id'); return; }
      call('POST', '/api/resell/after-sales', { order_id: oid, refund_mode: pick(b, 'refund_mode') || 'refund_only', reason: pick(b, 'reason') || '', amount_fen: num(pick(b, 'amount_fen', 'refund_amount')), applicant_type: pick(b, 'applicant_type') || 'buyer' }, function (e, r) {
        if (e) { netFallback(u, opts, 'as_apply_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'as_apply'); return; }
        deliverOk(u, opts, Object.assign({ success: true }, resultOf(r)));
      });
    };

    H.rateSupplier = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var aid = parseId(pick(b, 'activity_no', 'collection_activity_no', 'activity_id'));
      if (!aid) { netFallback(u, opts, 'rate_no_id'); return; }
      call('POST', '/api/resell/activities/' + aid + '/rate-supplier', { score: num(pick(b, 'score', 'star'), 5), comment: pick(b, 'comment', 'content') || '' }, function (e, r) {
        if (e) { netFallback(u, opts, 'rate_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'rate'); return; }
        deliverOk(u, opts, Object.assign({ success: true }, resultOf(r) || {}));
      });
    };

    H.reputation = function (u, opts) {
      call('GET', '/api/resell/reputation', undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'reputation_net'); return; }
        if (!isOk(r)) {
          // 口碑为附属展示数据：权限不足时返回空数据，避免页面报错，不弹窗打扰
          if (r.status === 403) { deliverOk(u, opts, {}); return; }
          deliverError(u, opts, r, 'reputation');
          return;
        }
        var rep = resultOf(r) || {};
        var snap = (rep.snapshots || [])[0] || {};
        var profile = rep.profile || {};
        deliverOk(u, opts, {
          profile: profile,
          snapshots: rep.snapshots || [],
          reputation_level: profile.reputation_level || snap.reputation_level || '',
          resell_total_fen: num(snap.resell_total_fen),
          resell_captain_count: num(snap.resell_captain_count),
          ship_72h_rate: num(snap.ship_72h_rate),
          aftersale_rate: num(snap.aftersale_rate),
          comment_count: num(snap.comment_count),
          bad_comment_rate: num(snap.bad_comment_rate),
          snapshot_date: snap.snapshot_date || ''
        });
      });
    };

    // ---------- 龙虎榜 ----------
    function pickLeaderboard(list, aid) {
      var active = null, any = null;
      (list || []).forEach(function (l) {
        if (!any) any = l;
        if (l.status === 'active' && !active) active = l;
      });
      return active || any;
    }
    function rankingRows(rk) {
      return ((rk && rk.ranking) || []).map(function (x) {
        return {
          rank_no: num(x.rank_no),
          user_no: captainNoOf(x.resell_captain_id),
          user_id: num(x.resell_captain_id),
          nick_name: x.nickname || '',
          nickname: x.nickname || '',
          avatar: x.avatar_url || '',
          sell_amount: num(x.gross_resell_gmv_fen),
          refund_amount: num(x.refund_amount_fen),
          net_amount: num(x.net_resell_gmv_fen),
          commission: num(x.reward_amount_fen),
          order_count: num(x.order_count),
          matched_tier: num(x.matched_tier),
          reward_desc: x.reward_desc || '',
          reward_amount_fen: num(x.reward_amount_fen),
          reward_status: x.reward_status
        };
      });
    }
    function loadRanking(u, opts, cb) {
      var q = queryOf(opts);
      var b = Object.assign({}, q, bodyOf(opts, safeParseBody));
      var lbId = num(pick(b, 'leaderboard_id', 'billboard_id', 'award_act_id'));
      var aid = parseId(pick(b, 'activity_no', 'collection_activity_no'));
      if (lbId) {
        call('GET', '/api/resell/leaderboards/' + lbId + '/ranking', undefined, function (e, r) {
          if (e) { cb(e); return; }
          if (!isOk(r)) { cb(null, null, r); return; }
          cb(null, resultOf(r), r, b);
        });
        return;
      }
      call('GET', '/api/resell/leaderboards', undefined, function (e, r) {
        if (e) { cb(e); return; }
        if (!isOk(r)) { cb(null, null, r); return; }
        var lb = pickLeaderboard(resultOf(r).list || [], aid);
        if (!lb) { cb(null, { leaderboard: null, ranking: [], tiers: [] }, r, b); return; }
        call('GET', '/api/resell/leaderboards/' + num(lb.id) + '/ranking', undefined, function (e2, rr) {
          if (e2) { cb(e2); return; }
          if (!isOk(rr)) { cb(null, null, rr); return; }
          cb(null, resultOf(rr), rr, b);
        });
      });
    }

    H.rankList = function (u, opts) {
      loadRanking(u, opts, function (e, rk, bad, b) {
        if (e) { netFallback(u, opts, 'rank_net'); return; }
        if (!rk) { deliverError(u, opts, bad, 'rank'); return; }
        var pp = pageParams(b || {}, {});
        var rows = rankingRows(rk);
        var start = (pp.page - 1) * pp.size;
        var slice = rows.slice(start, start + pp.size);
        deliverOk(u, opts, {
          list: slice,
          total: rows.length,
          leaderboard: rk.leaderboard || null,
          tiers: rk.tiers || [],
          reward_wechat_id: rk.reward_wechat_id || (rk.leaderboard && rk.leaderboard.reward_wechat_id) || '',
          participant_count: num(rk.participant_count, rows.length)
        });
      });
    };
    H.leaderboardDetail = function (u, opts) { H.rankList(u, opts); };

    H.leaderboardList = function (u, opts) {
      call('GET', '/api/resell/leaderboards', undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'lb_list_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'lb_list'); return; }
        var res = resultOf(r);
        var rows = (res.list || []).map(function (l) {
          return Object.assign({}, l, { leaderboard_id: num(l.id), billboard_id: num(l.id), award_act_id: num(l.id), activity_name: l.title });
        });
        deliverOk(u, opts, { list: rows, award_activity_process_volist: rows, total: rows.length });
      });
    };

    function tiersFromBody(b) {
      var tiers = pick(b, 'tiers', 'reward_tiers', 'tier_list');
      if (!Array.isArray(tiers)) return undefined;
      return tiers.map(function (t, i) {
        return {
          tier_no: num(pick(t, 'tier_no'), i + 1),
          threshold_amount_fen: num(pick(t, 'threshold_amount_fen', 'threshold_amount', 'threshold')),
          threshold_order_count: num(pick(t, 'threshold_order_count')),
          reward_desc: String(pick(t, 'reward_desc', 'reward', 'desc') || ''),
          reward_amount_fen: num(pick(t, 'reward_amount_fen', 'reward_amount'))
        };
      });
    }

    H.leaderboardCreate = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var payload = {
        title: String(pick(b, 'title', 'name', 'activity_name') || ''),
        start_time: pick(b, 'start_time') || '',
        end_time: pick(b, 'end_time') || '',
        reward_wechat_id: pick(b, 'reward_wechat_id', 'wechat_id') || '',
        status: pick(b, 'status') || 'active'
      };
      var tiers = tiersFromBody(b);
      if (tiers) payload.tiers = tiers;
      call('POST', '/api/resell/leaderboards', payload, function (e, r) {
        if (e) { netFallback(u, opts, 'lb_create_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'lb_create'); return; }
        deliverOk(u, opts, Object.assign({ success: true }, resultOf(r)));
      });
    };

    H.leaderboardUpdate = function (u, opts) {
      var b = bodyOf(opts, safeParseBody);
      var id = num(pick(b, 'leaderboard_id', 'billboard_id', 'award_act_id', 'id'));
      var payload = {};
      ['title', 'reward_wechat_id', 'status'].forEach(function (k) { var v = pick(b, k); if (v !== undefined) payload[k] = v; });
      var tiers = tiersFromBody(b);
      if (tiers) payload.tiers = tiers;
      call('PUT', '/api/resell/leaderboards/' + id, payload, function (e, r) {
        if (e) { netFallback(u, opts, 'lb_update_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'lb_update'); return; }
        deliverOk(u, opts, Object.assign({ success: true }, resultOf(r)));
      });
    };

    H.awardOverview = function (u, opts) {
      call('GET', '/api/resell/leaderboards', undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'award_net'); return; }
        if (!isOk(r)) {
          if (r.status === 403 && num(r.body.error_code) !== 40310) { deliverOk(u, opts, { show: false, prohibit: false }); return; }
          deliverError(u, opts, r, 'award');
          return;
        }
        var active = null;
        (resultOf(r).list || []).forEach(function (l) { if (l.status === 'active' && !active) active = l; });
        deliverOk(u, opts, { show: !!active, prohibit: false, award_act_id: active ? num(active.id) : 0, leaderboard: active });
      });
    };

    H.relaCnt = function (u, opts) {
      call('GET', '/api/resell/empowerment', undefined, function (e, r) {
        if (e) { netFallback(u, opts, 'empower_net'); return; }
        if (!isOk(r)) { deliverError(u, opts, r, 'empower'); return; }
        var emp = resultOf(r);
        call('GET', '/api/resell/relations', undefined, function (e2, rr) {
          var rel = !e2 && rr && isOk(rr) ? resultOf(rr) : {};
          var supplyCnt = rel.as_supply && rel.as_supply.total !== undefined ? num(rel.as_supply.total) : ((rel.as_supply && rel.as_supply.list) || []).length;
          deliverOk(u, opts, { help_sell_cnt: supplyCnt, supply_cnt: (rel.as_resell || []).length, empowerment: emp, entry_mode: emp.entry_mode || 'keep_and_prompt' });
        });
      });
    };

    H.nativePassthrough = function (u, opts) {
      var method = String(opts.method || 'GET').toUpperCase();
      var pathWithQuery = String(opts.url || '').replace(/^https?:\/\/[^\/]+/, '');
      call(method, pathWithQuery, opts.data, function (e, r) {
        if (e) { netFallback(u, opts, 'native_resell_net'); return; }
        recordTrace(isOk(r) ? '__apiHits' : '__apiBizErrors', u);
        var body = r.body || {};
        if (body.success && (body.error_code === 0 || body.error_code === undefined)) body = Object.assign({}, body, { error_code: 1000000, errorCode: 1000000 });
        if (!isOk(r) && r.status !== 401) {
          deliverError(u, opts, r, 'native');
          return;
        }
        deliver(opts, body, r.status);
      });
    };

    function tryHandle(u, opts) {
      var route = resolveRoute(u);
      if (!route) return false;
      detectCaptainScope(opts || {});
      var fn = H[route.handler];
      if (typeof fn !== 'function') return false;
      try {
        fn(u, opts || {}, route);
      } catch (err) {
        try { fallbackToMock(u, opts, 'resell_exception'); } catch (e2) {}
      }
      return true;
    }

    return { tryHandle: tryHandle, resolveRoute: resolveRoute, handlers: H };
  }

  return {
    createResellBridge: createResellBridge,
    ROUTE_TABLE: ROUTE_TABLE,
    resolveRoute: resolveRoute,
    dualKeys: dualKeys,
    EMPOWER_DISABLED_MSG: EMPOWER_DISABLED_MSG,
    INSUFFICIENT_BALANCE_MSG: INSUFFICIENT_BALANCE_MSG
  };
});
