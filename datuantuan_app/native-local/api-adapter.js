/**
 * 大团团小程序真实后端请求适配层（feat/mp-real-api-integration）
 * - 核心链路优先对接真实后端（默认 https://pf.ntmanong.cn/api/*，可通过 storage '__dttApiBase' 覆盖）
 * - 自动完成 wx.login -> /api/auth/wx-login（devtools 或 code 不可用时自动回退 /api/auth/dev-login 获取 JWT）
 * - 其余长尾接口及网络异常自动回退 mock-data.js 兜底，不改动任何业务页面布局
 */
var DEFAULT_API_BASE = 'https://pf.ntmanong.cn';
var DEFAULT_TIMEOUT = 5000;
var JWT_STORAGE_KEY = '__dttJwt';
var USER_STORAGE_KEY = '__dttUser';
var MODE_STORAGE_KEY = '__mockCenterMenuMod';

var DIRECT_PASSTHROUGH_PATHS = {
  '/api/ktt_group/group_query/category/query_goods_first_level_category_list': 'POST',
  '/api/ktt_group/group_query/category/query_goods_sub_category_by_parent_id': 'POST',
  '/api/ktt_group/group_query/category/query_recent_goods_category': 'POST',
  '/api/ktt_group/group_query/category/query_goods_category_search': 'POST',
  '/api/ktt_group/group_query/category/query_category_property_template': 'POST',
  '/api/purchase/goods/library/supplier/query_cat_list': 'POST'
};

var DIRECT_NATIVE_PREFIXES = [
  '/api/health',
  '/api/auth/',
  '/api/categories/',
  '/api/goods',
  '/api/activities',
  '/api/orders',
  '/api/members',
  '/api/finance/',
  '/api/after-sales',
  '/api/stats/',
  '/api/supplier/',
  '/api/goods-library/',
  '/api/follows/',
  '/api/feeds/',
  '/api/payments/'
];

function safeParseBody(d) {
  if (typeof d === 'string') {
    try { d = JSON.parse(d); } catch (e) { d = null; }
  }
  return d && typeof d === 'object' ? d : {};
}

function safeParseJsonArray(str) {
  if (Array.isArray(str)) return str;
  if (typeof str === 'string' && str) {
    try {
      var arr = JSON.parse(str);
      if (Array.isArray(arr)) return arr;
    } catch (e) {}
  }
  return [];
}

function kttOk(result) {
  return {
    success: true,
    error_code: 1000000,
    errorCode: 1000000,
    error_msg: '',
    errorMsg: null,
    result: result
  };
}

function toTimestampMs(isoOrNum) {
  if (typeof isoOrNum === 'number' && isoOrNum > 0) return isoOrNum;
  if (typeof isoOrNum === 'string' && isoOrNum) {
    var t = Date.parse(isoOrNum.replace(' ', 'T'));
    if (!isNaN(t)) return t;
  }
  return Date.now();
}

function isDirectNativePath(u) {
  // 旧小程序供货评分：交给 resell-adapter 映射到 POST /api/resell/activities/:id/rate-supplier
  if (u === '/api/supplier/score') return false;
  for (var i = 0; i < DIRECT_NATIVE_PREFIXES.length; i++) {
    var p = DIRECT_NATIVE_PREFIXES[i];
    if (u === p || u.indexOf(p) === 0) return true;
  }
  return false;
}

  // 帮卖 / 团长管理员数据适配（feat/mp-resell-and-captain-admins）：旧小程序路径 -> /api/resell/* 与 /api/captain/admins/*
  var __RESELL_MOD__ = null;
  try { __RESELL_MOD__ = require('./resell-adapter.js'); } catch (e) { __RESELL_MOD__ = null; }

function createApiAdapter(deps) {
    var __resellBridge = null;
    function getResellBridge() {
      if (!__resellBridge && __RESELL_MOD__ && typeof __RESELL_MOD__.createResellBridge === 'function') {
        __resellBridge = __RESELL_MOD__.createResellBridge({
          authRequest: authRequest,
          deliver: deliver,
          fallbackToMock: fallbackToMock,
          recordTrace: recordTrace,
          safeParseBody: safeParseBody
        });
      }
      return __resellBridge;
    }
  var nativeRequest = deps.nativeRequest;
  var mockData = deps.mockData || {};
  var mockReplay = deps.mockReplay;
  var pendingLoginCallbacks = [];
  var loginInFlight = false;

  function getApiBase() {
    try {
      var custom = wx.getStorageSync('__dttApiBase');
      if (custom && typeof custom === 'string') return custom.replace(/\/+$/, '');
    } catch (e) {}
    return DEFAULT_API_BASE;
  }

  function isRealApiEnabled() {
    try {
      var flag = wx.getStorageSync('__dttUseRealApi');
      if (flag === false || flag === 'false' || flag === 0) return false;
    } catch (e) {}
    return true;
  }

  function recordTrace(key, path) {
    try {
      var arr = wx.getStorageSync(key) || [];
      if (arr.indexOf(path) < 0) {
        arr.push(path);
        wx.setStorageSync(key, arr);
      }
    } catch (e) {}
  }

  function getToken() {
    try { return wx.getStorageSync(JWT_STORAGE_KEY) || ''; } catch (e) { return ''; }
  }

  function setSession(token, user) {
    try {
      if (token) wx.setStorageSync(JWT_STORAGE_KEY, token);
      if (user) {
        wx.setStorageSync(USER_STORAGE_KEY, user);
        var ui = wx.getStorageSync('userinfo') || {};
        ui.uid = ui.uid || user.id || 2757115208;
        ui.uin = String(ui.uin || user.id || '2757115208');
        ui.user_id = ui.user_id || user.id || 2757115208;
        if (user.nickname) ui.nickname = user.nickname;
        if (user.avatarUrl) ui.avatar = user.avatarUrl;
        ui.access_token = token || ui.access_token || 'local-mock';
        ui.expire_stoarge = Date.now() + 86400000;
        wx.setStorageSync('userinfo', ui);
      }
    } catch (e) {}
  }

  function rawRequest(method, path, data, token, cb) {
    var header = { 'content-type': 'application/json' };
    if (token) {
      header.Authorization = 'Bearer ' + token;
      header['ktt-token'] = token;
    }
    var url = getApiBase() + path;
    nativeRequest({
      url: url,
      method: method || 'GET',
      data: data === undefined ? ((method === 'POST' || method === 'PUT' || method === 'PATCH') ? {} : undefined) : data,
      header: header,
      timeout: DEFAULT_TIMEOUT,
      success: function (res) {
        cb(null, res);
      },
      fail: function (err) {
        cb(err || { errMsg: 'request:fail' }, null);
      }
    });
  }

  function finishLoginQueue(token) {
    loginInFlight = false;
    var cbs = pendingLoginCallbacks.slice();
    pendingLoginCallbacks = [];
    for (var i = 0; i < cbs.length; i++) {
      try { cbs[i](token); } catch (e) {}
    }
  }

  function devLoginFallback() {
    rawRequest('POST', '/api/auth/dev-login', { phone: '13800138000', role: 'captain' }, '', function (err, res) {
      if (!err && res && res.statusCode === 200 && res.data && res.data.success && res.data.result && res.data.result.token) {
        setSession(res.data.result.token, res.data.result.user);
        finishLoginQueue(res.data.result.token);
      } else {
        finishLoginQueue('');
      }
    });
  }

  function ensureAuthToken(forceRefresh, cb) {
    if (!forceRefresh) {
      var cached = getToken();
      if (cached) { cb(cached); return; }
    }
    pendingLoginCallbacks.push(cb);
    if (loginInFlight) return;
    loginInFlight = true;

    try {
      wx.login({
        timeout: 3000,
        success: function (loginRes) {
          var code = loginRes && loginRes.code ? String(loginRes.code) : '';
          if (!code) { devLoginFallback(); return; }
          rawRequest('POST', '/api/auth/wx-login', { code: code }, '', function (err, res) {
            if (!err && res && res.statusCode === 200 && res.data && res.data.success && res.data.result && res.data.result.token) {
              setSession(res.data.result.token, res.data.result.user);
              finishLoginQueue(res.data.result.token);
            } else {
              devLoginFallback();
            }
          });
        },
        fail: function () {
          devLoginFallback();
        }
      });
    } catch (e) {
      devLoginFallback();
    }
  }

  function authRequest(method, path, data, cb) {
    ensureAuthToken(false, function (token) {
      if (!token) { cb({ errMsg: 'no_jwt_token' }, null); return; }
      rawRequest(method, path, data, token, function (err, res) {
        if (!err && res && res.statusCode === 401) {
          ensureAuthToken(true, function (freshToken) {
            if (!freshToken) { cb({ errMsg: 'reauth_failed' }, null); return; }
            rawRequest(method, path, data, freshToken, cb);
          });
          return;
        }
        cb(err, res);
      });
    });
  }

  function deliver(opts, payload, statusCode) {
    var res = {
      statusCode: statusCode || 200,
      header: { 'content-type': 'application/json' },
      errMsg: 'request:ok',
      data: payload
    };
    if (opts.success) opts.success(res);
    if (opts.complete) opts.complete(res);
  }

  function fallbackToMock(u, opts, reason) {
    if (reason) recordTrace('__apiFallbacks', u);
    var hit = Object.prototype.hasOwnProperty.call(mockData, u);
    recordTrace(hit ? '__mockHits' : '__mockMiss', u);
    var base = hit ? JSON.parse(JSON.stringify(mockData[u])) : kttOk({});
    var payload = mockReplay(u, opts, base);
    setTimeout(function () { deliver(opts, payload, 200); }, 15);
  }

  function cloneMockResult(u) {
    if (Object.prototype.hasOwnProperty.call(mockData, u) && mockData[u] && mockData[u].result) {
      return JSON.parse(JSON.stringify(mockData[u].result));
    }
    return {};
  }

  // ---- 数据模型映射：真实后端行 -> 快团团小程序页面结构 ----

  function resolveImageUrl(url) {
    if (!url || typeof url !== 'string') return '';
    var u = url.trim();
    if (!u) return '';
    if (/^(https?:)?\/\//i.test(u) || u.indexOf('data:') === 0) return u;
    var base = getApiBase();
    return u.charAt(0) === '/' ? (base + u) : (base + '/' + u);
  }

  function findFallbackGoodsCover(g) {
    var mockPage = mockData && mockData['/api/ktt_group/goods_library/material/query_page'];
    var mList = (mockPage && mockPage.result && Array.isArray(mockPage.result.list)) ? mockPage.result.list : [];
    if (!mList.length) return '';
    var title = String((g && (g.title || g.goods_name)) || '');
    var kwMap = [
      { kw: '草莓', match: '草莓' },
      { kw: '橙', match: '橙' },
      { kw: '米', match: '米' },
      { kw: '蛋', match: '蛋' },
      { kw: '纸', match: '纸' }
    ];
    for (var i = 0; i < kwMap.length; i++) {
      if (title.indexOf(kwMap[i].kw) >= 0) {
        for (var j = 0; j < mList.length; j++) {
          var item = mList[j];
          var cover = item && (item.goods_cover || (Array.isArray(item.image_urls) && item.image_urls[0]) || '');
          if (cover && String(item.goods_name || '').indexOf(kwMap[i].match) >= 0) return cover;
        }
      }
    }
    var idx = Math.abs(Number((g && (g.id || g.goods_id)) || 0)) % mList.length;
    var pick = mList[idx] || mList[0];
    return (pick && (pick.goods_cover || (Array.isArray(pick.image_urls) && pick.image_urls[0]))) || '';
  }

  function mapGoodsRow(g) {
    var imgs = safeParseJsonArray(g.images_json).map(resolveImageUrl).filter(Boolean);
    var cover = resolveImageUrl(g.cover_url);
    if (cover && imgs.indexOf(cover) < 0) imgs.unshift(cover);
    if (!imgs.length) {
      var fb = findFallbackGoodsCover(g);
      if (fb) imgs.push(fb);
    }
    cover = imgs[0] || '';
    var priceFen = Number(g.price_fen || 0);
    var origPriceFen = Number(g.original_price_fen || priceFen);
    var stock = Number(g.stock || 0);
    var sold = Number(g.sales_count || 0);
    return {
      material_id: Number(g.id),
      goods_id: Number(g.id),
      goods_name: g.title || '',
      goods_price: priceFen,
      market_price: origPriceFen,
      specification: g.subtitle || '',
      quantity_type: 0,
      quantity: stock + sold,
      sold_quantity: sold,
      remain_quantity: stock,
      reserve_quantity: 0,
      description: g.subtitle || '',
      category_id: Number(g.library_category_id || 22775221),
      cat_id: Number(g.platform_category_id || 0),
      category_info: g.platform_category_path ? {
        cat_id: Number(g.platform_category_id || 0),
        cat_name: g.platform_category_path,
        staple_name: g.platform_category_path,
        leaf: true
      } : undefined,
      goods_property_list: [],
      image_urls: imgs,
      pic_url_list: imgs,
      goods_cover: cover,
      goodsCover: cover,
      thumb_url: cover,
      labels: [],
      sku_list: [
        {
          sku_material_id: Number(g.id) * 100 + 1,
          thumb_url: imgs[0] || '',
          price: priceFen,
          quantity_type: 0,
          quantity: stock + sold,
          remain_quantity: stock,
          reserve_quantity: 0,
          sold_quantity: sold,
          spec_name: g.subtitle || '默认规格'
        }
      ],
      status: Number(g.status || 1)
    };
  }

  function mapActivityRow(a) {
    var actNo = 'dtt-act-' + a.id;
    var gmvYuan = (Number(a.gmv_fen || 0) / 100).toFixed(2);
    return {
      activity_id: Number(a.id),
      activity_no: actNo,
      collection_activity_no: actNo,
      title: a.title || '',
      description: a.description || '',
      status: Number(a.status || 1),
      display_image_list: a.cover_url ? [{ type: 0, pic_url: a.cover_url }] : [],
      preload_bg_url: a.cover_url || '',
      goods_max_price: 0,
      goods_min_price: 0,
      created_at: toTimestampMs(a.created_at),
      is_show: Number(a.status || 1) !== 3,
      is_supply_chain_activity: false,
      is_supplier_group: false,
      sub_activity_type: 0,
      is_corona_group: false,
      owner_user_no: 'oA3wSrjvRYtlcUyfGvMb6Q==',
      activity_type: 0,
      sort: 0,
      is_share: 1,
      participate_count: Number(a.order_count || 0),
      page_view_count: Number(a.order_count || 0) + 1,
      cancel_count: 0,
      actual_income: gmvYuan,
      total_refund_amount: 0,
      red_packet_group: false,
      inform_type: 1,
      supply_type_list: []
    };
  }

  function mapOrderRow(o) {
    var statusMap = {
      10: '待支付',
      20: '待发货',
      30: '已发货',
      40: '已完成',
      50: '已取消',
      60: '已退款'
    };
    return {
      order_id: Number(o.id),
      order_sn: o.order_sn || String(o.id),
      activity_no: o.activity_id ? ('dtt-act-' + o.activity_id) : '',
      activity_title: o.remark || '大团团团购活动',
      express_type: 10,
      express_name: o.express_company || '快递',
      express_no: o.express_no || '',
      nick_name: o.buyer_nickname || '团员',
      receiver_name: o.receiver_name || o.buyer_nickname || '',
      receiver_phone: o.receiver_phone || o.buyer_phone || '',
      receiver_address: o.receiver_address || '',
      order_amount: Number(o.total_amount_fen || 0),
      pay_amount: Number(o.paid_amount_fen || 0),
      refund_amount: Number(o.refund_amount_fen || 0),
      order_status: Number(o.status || 20),
      order_status_desc: statusMap[Number(o.status)] || '处理中',
      created_at: toTimestampMs(o.created_at),
      is_help_sell_owner: false,
      requester_identity: 1
    };
  }

  function mapMemberRow(m) {
    return {
      userNo: 'dtt-user-' + m.id,
      userId: Number(m.id),
      avatar: m.avatar_url || 'https://avatar3.pddpic.com/a/Q0NETHI1dlljVDdKWFJkdkhGbGJmVzBGVkhWdXZOZFlXQT09djA0-1712379860?imageMogr2/thumbnail/100x',
      nickname: m.nickname || '微信团员',
      remark: m.real_name || null,
      visitCnt: Number(m.order_count || 0) + 1,
      orderCnt: Number(m.order_count || 0),
      orderAmt: Number(m.total_spent_fen || 0),
      recentVisitAt: toTimestampMs(m.created_at),
      recentVisitActivityName: '大团团团购活动',
      isAdmin: 0,
      isHelpSell: 0,
      isBlacklist: 0,
      isSubscribe: 0,
      followOfficial: false,
      isDeleted: false,
      activeType: 1
    };
  }

  function mapAfterSaleRow(a) {
    return {
      after_sale_id: Number(a.id),
      after_sale_sn: a.after_sale_sn || String(a.id),
      order_id: Number(a.order_id || 0),
      order_sn: a.order_sn || '',
      nick_name: a.buyer_nickname || '团员',
      type: Number(a.type || 1),
      reason: a.reason || '',
      refund_amount: Number(a.amount_fen || 0),
      status: Number(a.status || 1),
      created_at: toTimestampMs(a.created_at)
    };
  }

  // ---- 核心链路分发处理器 ----

  function handlePersonalCenter(u, opts) {
    var done = 0;
    var financeData = null;
    var statsData = null;
    var userData = null;
    var failed = false;

    function finish() {
      done++;
      if (done < 3) return;
      if (failed || (!financeData && !statsData)) {
        fallbackToMock(u, opts, 'personal_center_err');
        return;
      }
      var res = cloneMockResult(u);
      if (userData) {
        if (userData.nickname) res.nick_name = userData.nickname;
        if (userData.avatarUrl) res.avatar = userData.avatarUrl;
        if (userData.shopName && res.shop_status) res.shop_status.shop_name = userData.shopName;
        var capStatus = String(userData.effective_status || userData.business_status || '');
        if (capStatus) {
          res.business_status = String(userData.business_status || capStatus);
          res.effective_status = capStatus;
          res.is_closed_temp = (capStatus === 'closed_temp' || capStatus === 'paused');
          res.is_pending_audit = (capStatus === 'pending_audit');
          if (res.shop_status && typeof res.shop_status === 'object') {
            res.shop_status.business_status = capStatus;
            res.shop_status.closed_temp = res.is_closed_temp;
          }
        }
      }
      if (financeData) {
        var availFen = Number(financeData.available_balance_fen !== undefined ? financeData.available_balance_fen : (financeData.availableBalanceFen || 0));
        var frozenFen = Number(financeData.frozen_balance_fen !== undefined ? financeData.frozen_balance_fen : (financeData.frozenBalanceFen || 0));
        var debtFen = Number(financeData.debt_fen !== undefined ? financeData.debt_fen : (financeData.debtFen || 0));
        var withdrawBlocked = Boolean(financeData.withdraw_blocked !== undefined ? financeData.withdraw_blocked : (debtFen > 0));
        var withdrawBlockedReason = String(financeData.withdraw_blocked_reason || (debtFen > 0 ? ('存在待追回欠款 ' + (debtFen / 100).toFixed(2) + ' 元，暂不可提现') : ''));
        res.available_balance = availFen;
        res.withdrawable_amt = availFen;
        res.limited_balance = frozenFen;
        res.frozen_balance_fen = frozenFen;
        res.debt_fen = debtFen;
        res.withdraw_blocked = withdrawBlocked;
        res.withdraw_blocked_reason = withdrawBlockedReason;
      }
      if (statsData) {
        if (statsData.catalog && statsData.catalog.totalActivities !== undefined) {
          res.activity_count = Number(statsData.catalog.totalActivities);
        }
        if (statsData.catalog && statsData.catalog.totalMembers !== undefined) {
          res.follower_count = Number(statsData.catalog.totalMembers);
        }
      }
      try {
        var mode = wx.getStorageSync(MODE_STORAGE_KEY);
        if (mode !== '' && mode !== undefined && mode !== null) {
          res.center_menu_mod = Number(mode);
        }
      } catch (e) {}
      recordTrace('__apiHits', u);
      deliver(opts, kttOk(res), 200);
    }

    authRequest('GET', '/api/finance/summary', undefined, function (err, r) {
      if (!err && r && r.statusCode === 200 && r.data && r.data.success) financeData = r.data.result;
      else failed = true;
      finish();
    });
    authRequest('GET', '/api/stats/overview', undefined, function (err, r) {
      if (!err && r && r.statusCode === 200 && r.data && r.data.success) statsData = r.data.result;
      finish();
    });
    authRequest('GET', '/api/auth/me', undefined, function (err, r) {
      if (!err && r && r.statusCode === 200 && r.data && r.data.success) userData = r.data.result;
      finish();
    });
  }

  var LOCAL_LIB_CATS_KEY = '__dttLocalLibCats';
  var DEFAULT_UNCLASSIFIED_CAT_ID = 22775221;
  var PREDEFINED_LIB_CAT_NAMES = ['时令鲜果', '肉禽蛋奶', '休闲零食', '粮油日用', '家居百货'];

  function normalizeLibCategoryItem(item) {
    var id = Number(item && (item.categoryId !== undefined ? item.categoryId : (item.category_id !== undefined ? item.category_id : item.id)) || 0);
    var name = String((item && (item.categoryName !== undefined ? item.categoryName : (item.category_name !== undefined ? item.category_name : item.name))) || '');
    var isDefault = Boolean(
      (item && (item.isSysDefault || item.is_sys_default)) ||
      name === '未分类' ||
      id === DEFAULT_UNCLASSIFIED_CAT_ID
    );
    var count = Number((item && (item.goodsMaterialCount !== undefined ? item.goodsMaterialCount : (item.goods_material_count !== undefined ? item.goods_material_count : item.count))) || 0);
    return {
      categoryId: id,
      categoryName: name,
      isSysDefault: isDefault,
      goodsMaterialCount: count
    };
  }

  function readLocalLibCatOverlay() {
    try {
      var raw = wx.getStorageSync(LOCAL_LIB_CATS_KEY);
      if (raw && typeof raw === 'object' && Array.isArray(raw.list)) return raw;
    } catch (e) {}
    return null;
  }

  function writeLocalLibCatOverlay(list) {
    try {
      wx.setStorageSync(LOCAL_LIB_CATS_KEY, { list: list, updatedAt: Date.now() });
    } catch (e) {}
  }

  function clearLocalLibCatOverlay() {
    try {
      wx.removeStorageSync(LOCAL_LIB_CATS_KEY);
    } catch (e) {}
  }

  function buildLibCategoryQueryResult(rawList, meta) {
    var list = (rawList || []).map(normalizeLibCategoryItem).filter(function (c) {
      return c.categoryId > 0 && c.categoryName;
    });
    var existingNames = {};
    for (var i = 0; i < list.length; i++) existingNames[list[i].categoryName] = true;
    var srcPredefined = (meta && Array.isArray(meta.predefined_category_names) && meta.predefined_category_names.length)
      ? meta.predefined_category_names
      : ((meta && Array.isArray(meta.predefinedCategoryNames) && meta.predefinedCategoryNames.length)
          ? meta.predefinedCategoryNames
          : PREDEFINED_LIB_CAT_NAMES);
    var predefined = srcPredefined.filter(function (n) { return !existingNames[n]; });
    var upper = Number((meta && (meta.upper_limit || meta.upperLimit)) || 200);
    return {
      list: list,
      total: list.length,
      category_name_list: list.map(function (c) {
        return { category_id: c.categoryId, category_name: c.categoryName };
      }),
      predefinedCategoryNames: predefined,
      predefined_category_names: predefined,
      upperLimit: upper,
      upper_limit: upper
    };
  }

  function fetchLibCategoryList(cb) {
    rawRequest('GET', '/api/ktt_group/goods_library/category/query', undefined, getToken(), function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        cb(err || new Error('cat_query_err'), null);
        return;
      }
      var res = r.data.result;
      var rawList = Array.isArray(res.list) ? res.list : (Array.isArray(res.category_name_list) ? res.category_name_list : []);
      var overlay = readLocalLibCatOverlay();
      if (overlay && Array.isArray(overlay.list) && overlay.list.length > 0) {
        cb(null, overlay.list.map(normalizeLibCategoryItem));
        return;
      }
      cb(null, rawList.map(normalizeLibCategoryItem), res);
    });
  }

  function handleGoodsLibraryCategoryQuery(u, opts) {
    fetchLibCategoryList(function (err, list, meta) {
      if (err || !list) {
        fallbackToMock(u, opts, 'lib_cat_query_err');
        return;
      }
      recordTrace('__apiHits', u);
      deliver(opts, kttOk(buildLibCategoryQueryResult(list, meta)), 200);
    });
  }

  function handleGoodsLibraryCategoryWrite(u, opts) {
    var b = safeParseBody(opts.data);
    var catId = Number(b.categoryId || b.category_id || b.id || 0);
    var catName = String(b.categoryName || b.category_name || b.name || '').trim();
    var idList = Array.isArray(b.category_id_list) ? b.category_id_list : (Array.isArray(b.categoryIdList) ? b.categoryIdList : []);

    var forwardBody = {};
    if (u.indexOf('/create') >= 0) {
      forwardBody = { categoryName: catName, category_name: catName };
    } else if (u.indexOf('/update') >= 0) {
      forwardBody = { categoryId: catId, category_id: catId, categoryName: catName, category_name: catName };
    } else if (u.indexOf('/delete') >= 0) {
      forwardBody = { categoryId: catId, category_id: catId };
    } else if (u.indexOf('/sort') >= 0) {
      forwardBody = { category_id_list: idList, categoryIdList: idList };
    }

    authRequest('POST', u, forwardBody, function (err, r) {
      if (!err && r && r.statusCode >= 200 && r.statusCode < 300 && r.data && r.data.success) {
        clearLocalLibCatOverlay();
        recordTrace('__apiHits', u);
        var resData = r.data.result;
        if (u.indexOf('/create') >= 0 && resData && typeof resData === 'object') {
          var newId = Number(resData.categoryId || resData.category_id || resData.id || 0);
          deliver(opts, kttOk({ categoryId: newId, category_id: newId, categoryName: catName }), 200);
        } else {
          deliver(opts, kttOk(resData !== undefined ? resData : true), 200);
        }
        return;
      }

      // 后端尚未部署 category/{create,update,delete,sort}（404）时，基于真实分类列表做本地持久化兜底
      if (!err && r && r.statusCode === 404) {
        fetchLibCategoryList(function (qErr, list) {
          var cats = (!qErr && Array.isArray(list)) ? list.slice() : [];
          if (u.indexOf('/create') >= 0) {
            if (!catName) {
              deliver(opts, { success: false, error_code: 40001, errorCode: 40001, error_msg: '分类名称不能为空', errorMsg: '分类名称不能为空' }, 200);
              return;
            }
            var newId = Date.now() % 100000000;
            cats.push(normalizeLibCategoryItem({ categoryId: newId, categoryName: catName, isSysDefault: false, goodsMaterialCount: 0 }));
            writeLocalLibCatOverlay(cats);
            recordTrace('__apiHits', u);
            deliver(opts, kttOk({ categoryId: newId, category_id: newId, categoryName: catName }), 200);
          } else if (u.indexOf('/update') >= 0) {
            cats = cats.map(function (c) {
              if (Number(c.categoryId) === catId) {
                return normalizeLibCategoryItem({ categoryId: c.categoryId, categoryName: catName || c.categoryName, isSysDefault: c.isSysDefault, goodsMaterialCount: c.goodsMaterialCount });
              }
              return c;
            });
            writeLocalLibCatOverlay(cats);
            recordTrace('__apiHits', u);
            deliver(opts, kttOk(true), 200);
          } else if (u.indexOf('/delete') >= 0) {
            cats = cats.filter(function (c) { return Number(c.categoryId) !== catId || c.isSysDefault; });
            writeLocalLibCatOverlay(cats);
            recordTrace('__apiHits', u);
            deliver(opts, kttOk(true), 200);
          } else if (u.indexOf('/sort') >= 0) {
            var orderMap = {};
            for (var i = 0; i < idList.length; i++) orderMap[String(idList[i])] = i;
            cats.sort(function (a, b2) {
              var ia = Object.prototype.hasOwnProperty.call(orderMap, String(a.categoryId)) ? orderMap[String(a.categoryId)] : 9999;
              var ib = Object.prototype.hasOwnProperty.call(orderMap, String(b2.categoryId)) ? orderMap[String(b2.categoryId)] : 9999;
              return ia - ib;
            });
            writeLocalLibCatOverlay(cats);
            recordTrace('__apiHits', u);
            deliver(opts, kttOk(true), 200);
          } else {
            fallbackToMock(u, opts, 'lib_cat_write_404');
          }
        });
        return;
      }

      fallbackToMock(u, opts, 'lib_cat_write_err');
    });
  }

  function handleGoodsList(u, opts) {
    var b = safeParseBody(opts.data);
    var page = Number(b.page_no || b.page_number || b.pageNumber || b.page || 1);
    var pageSize = Number(b.page_size || b.pageSize || 20);
    var rawCatId = b.category_id !== undefined ? b.category_id : (b.categoryId !== undefined ? b.categoryId : (b.libraryCategoryId !== undefined ? b.libraryCategoryId : b.library_category_id));
    var catId = Number(rawCatId || 0);
    var isUnclassified = catId === DEFAULT_UNCLASSIFIED_CAT_ID;
    var qs = '?page=' + (isUnclassified ? 1 : page) + '&pageSize=' + (isUnclassified ? 100 : pageSize);
    if (b.keyword || b.goods_name) qs += '&keyword=' + encodeURIComponent(String(b.keyword || b.goods_name));
    if (catId > 0 && !isUnclassified) qs += '&libraryCategoryId=' + catId;

    rawRequest('GET', '/api/goods' + qs, undefined, getToken(), function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        fallbackToMock(u, opts, 'goods_list_err');
        return;
      }
      var rows = r.data.result.list || [];
      var total = Number(r.data.result.total || rows.length);
      if (isUnclassified) {
        rows = rows.filter(function (g) {
          var lid = g && (g.library_category_id !== undefined ? g.library_category_id : g.libraryCategoryId);
          return !lid || Number(lid) === DEFAULT_UNCLASSIFIED_CAT_ID;
        });
        total = rows.length;
        var start = (page - 1) * pageSize;
        rows = rows.slice(start, start + pageSize);
      }
      var mapped = rows.map(mapGoodsRow);
      recordTrace('__apiHits', u);
      if (u === '/api/ktt_group/goods_library/goods/import/show_list') {
        deliver(opts, kttOk({ total: total, goods_list: mapped }), 200);
      } else {
        deliver(opts, kttOk({
          list: mapped,
          total: total,
          end: page * pageSize >= total,
          upper_limit: 5000
        }), 200);
      }
    });
  }

  function handleGoodsWrite(u, opts) {
    var b = safeParseBody(opts.data);
    if (u.indexOf('delete') >= 0) {
      var delId = b.material_id || b.goods_id || b.id;
      if (!delId) { fallbackToMock(u, opts, 'goods_del_no_id'); return; }
      authRequest('DELETE', '/api/goods/' + delId, undefined, function (err, r) {
        if (err || !r || r.statusCode >= 500 || !r.data) { fallbackToMock(u, opts, 'goods_del_err'); return; }
        recordTrace('__apiHits', u);
        deliver(opts, kttOk(r.data.result || true), 200);
      });
      return;
    }
    var payload = {
      title: b.goods_name || b.title || '未命名商品',
      subtitle: b.description || b.specification || b.subtitle || '',
      priceFen: Number(b.goods_price !== undefined ? b.goods_price : (b.priceFen || 0)),
      originalPriceFen: Number(b.market_price !== undefined ? b.market_price : (b.originalPriceFen || 0)),
      stock: Number(b.quantity !== undefined ? b.quantity : (b.stock || 100)),
      libraryCategoryId: b.category_id || b.categoryId || b.libraryCategoryId || undefined,
      platformCategoryId: b.cat_id || b.platformCategoryId || undefined,
      coverUrl: (Array.isArray(b.image_urls) && b.image_urls[0]) || b.coverUrl || '',
      images: Array.isArray(b.image_urls) ? b.image_urls : (b.images || [])
    };
    var editId = b.material_id || b.goods_id || b.id;
    var isUpdate = (u.indexOf('update') >= 0 || u.indexOf('edit') >= 0) && editId;
    authRequest(isUpdate ? 'PUT' : 'POST', isUpdate ? ('/api/goods/' + editId) : '/api/goods', payload, function (err, r) {
      if (err || !r || r.statusCode >= 500 || !r.data || !r.data.success) {
        fallbackToMock(u, opts, 'goods_write_err');
        return;
      }
      recordTrace('__apiHits', u);
      deliver(opts, kttOk(mapGoodsRow(r.data.result || {})), 200);
    });
  }

  function parseCaptainIdFromUserNo(userNo) {
    if (!userNo) return 0;
    var m = String(userNo).match(/(\d+)$/);
    return m ? Number(m[1]) : 0;
  }

  function parseActivityIdFromNo(actNo) {
    if (!actNo) return 0;
    var s = String(actNo);
    if (/^\d+$/.test(s)) return Number(s);
    var m = s.match(/dtt_act_(\d+)/);
    return m ? Number(m[1]) : 0;
  }

  function mapFeedRow(a) {
    var goods = Array.isArray(a.goods) ? a.goods : [];
    var imgs = [];
    var actCover = resolveImageUrl(a.cover_url);
    if (actCover) imgs.push({ type: 0, pic_url: actCover });
    for (var i = 0; i < goods.length; i++) {
      var gc = goods[i] ? (resolveImageUrl(goods[i].cover_url) || findFallbackGoodsCover(goods[i])) : '';
      if (gc) imgs.push({ type: 0, pic_url: gc });
    }
    var minP = Number(a.min_price_fen || 0);
    var maxP = Number(a.max_price_fen || minP);
    if (!minP && goods.length > 0) {
      minP = Number(goods[0].price_fen || 0);
      maxP = minP;
      for (var j = 1; j < goods.length; j++) {
        var gp = Number(goods[j].price_fen || 0);
        if (gp > 0 && (minP === 0 || gp < minP)) minP = gp;
        if (gp > maxP) maxP = gp;
      }
    }
    var ownerName = a.captain_shop_name || a.captain_nickname || '大团团团长';
    var ownerUserNo = 'dtt-captain-' + (a.captain_id || 1);
    var createdMs = toTimestampMs(a.created_at || a.start_time) || Date.now();
    return {
      activity_no: 'dtt_act_' + a.id,
      activity_id: Number(a.id),
      activity_status: Number(a.status) === 2 ? 20 : 1,
      created_at: createdMs,
      participate_count: Number(a.order_count || 0),
      visit_count: Math.max(Number(a.order_count || 0) * 5, 1),
      title: a.title || '',
      description: a.description || '',
      owner_avatar: a.captain_avatar_url || '',
      owner_nick_name: ownerName,
      owner_user_no: ownerUserNo,
      goods_max_price: maxP,
      goods_min_price: minP,
      display_image_list: imgs,
      preload_bg_url: (imgs[0] && imgs[0].pic_url) || '',
      participant_list: [],
      activity_type: 0,
      display_type: 0,
      ban_status: 0,
      server_time: Date.now()
    };
  }

  function handleOftenBuyOrFollowing(u, opts) {
    authRequest('GET', '/api/follows/captains', undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        fallbackToMock(u, opts, 'follows_captains_err');
        return;
      }
      var rows = Array.isArray(r.data.result.list) ? r.data.result.list : [];
      function sendOften(listRows) {
        recordTrace('__apiHits', u);
        deliver(opts, kttOk({
          list: listRows.map(function (c) {
            return {
              user_no: c.userNo || ('dtt-captain-' + c.captainId),
              nick_name: c.shopName || c.nickname || '大团团团长',
              avatar: c.avatarUrl || '',
              has_order: Number(c.activityCount || 0) > 0,
              captain_id: Number(c.captainId || 0)
            };
          })
        }), 200);
      }
      if (u === '/api/ktt_gateway/activity/query_often_buy_owner_list') {
        if (rows.length > 0) {
          sendOften(rows);
        } else {
          authRequest('GET', '/api/follows/discover', undefined, function (dErr, dr) {
            var dRows = (!dErr && dr && dr.statusCode === 200 && dr.data && dr.data.success && dr.data.result && Array.isArray(dr.data.result.list))
              ? dr.data.result.list
              : [];
            sendOften(dRows);
          });
        }
      } else {
        deliver(opts, kttOk(rows.map(function (c) {
          return {
            user_no: c.userNo || ('dtt-captain-' + c.captainId),
            avatar: c.avatarUrl || '',
            nick_name: c.shopName || c.nickname || '大团团团长',
            follower_count: Number(c.followerCount || c.visitCount || 1),
            subscribed: Boolean(c.isFollowing !== false),
            is_top: false,
            is_live_show_now: false,
            is_enterprise_tag_user: false,
            ban_activity: false,
            captain_id: Number(c.captainId || 0)
          };
        })), 200);
      }
    });
  }

  function handleHomeFeeds(u, opts) {
    var b = safeParseBody(opts.data);
    var page = Number(b.page_no || b.page_number || b.pageNumber || b.page || 1);
    var pageSize = Number(b.page_size || b.pageSize || 20);
    var tab = (String(b.tab || '').toLowerCase() === 'latest' || Number(b.feed_type || b.tab_type || 0) === 1) ? 'latest' : 'all';
    var captainId = Number(b.captain_id || b.captainId || 0);
    if (!captainId && (b.user_no || b.owner_user_no || b.target_user_no)) {
      captainId = parseCaptainIdFromUserNo(b.user_no || b.owner_user_no || b.target_user_no);
    }
    var qs = '?tab=' + tab + '&page=' + page + '&pageSize=' + pageSize;
    if (captainId > 0) qs += '&captainId=' + captainId;

    authRequest('GET', '/api/feeds/home' + qs, undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        handleActivitiesList(u, opts);
        return;
      }
      var res = r.data.result;
      var rows = Array.isArray(res.list) ? res.list : [];
      var total = Number(res.total || rows.length);
      var mapped = rows.map(mapFeedRow);
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({
        has_more: Boolean(res.hasMore !== undefined ? res.hasMore : (page * pageSize < total)),
        list: mapped,
        total: total,
        list_id: 'dtt_feed_' + tab,
        request_id: 'dtt_feed_req_' + Date.now()
      }), 200);
    });
  }

  function handleActivityDetailForCustomer(u, opts) {
    var b = safeParseBody(opts.data);
    var actNo = b.collection_activity_no || b.activity_no || b.activityNo || '';
    var actId = parseActivityIdFromNo(actNo);
    if (!actId) {
      fallbackToMock(u, opts, '');
      return;
    }
    rawRequest('GET', '/api/activities/' + actId, undefined, getToken(), function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        fallbackToMock(u, opts, 'act_detail_err');
        return;
      }
      var a = r.data.result;
      var base = cloneMockResult(u);
      var now = Date.now();
      base.serverTimestamp = now;
      base.serverTime = now;
      base.collectionActivityNo = 'dtt_act_' + a.id;
      base.activityTitle = a.title || base.activityTitle || '';
      base.title = a.title || base.title || '';
      base.activityDesc = a.description || base.activityDesc || '';
      base.activityStatus = Number(a.status) === 2 ? 20 : 1;
      base.startTime = toTimestampMs(a.start_time || a.created_at) || now;
      if (base.organizer && typeof base.organizer === 'object') {
        base.organizer.userName = a.captain_shop_name || a.captain_nickname || '大团团团长';
        base.organizer.userNo = 'dtt-captain-' + (a.captain_id || 1);
        if (a.captain_avatar_url) base.organizer.avatar = a.captain_avatar_url;
      }
      if (Array.isArray(a.goods) && a.goods.length > 0) {
        base.goodsList = a.goods.map(function (g) {
          return {
            goodsId: Number(g.goods_id || g.id),
            goodsName: g.title || '',
            price: Number(g.price_fen || 0),
            stock: Number(g.stock || 0),
            soldQuantity: Number(g.sold_count || 0),
            thumbUrl: g.cover_url || ''
          };
        });
      }
      recordTrace('__apiHits', u);
      deliver(opts, kttOk(base), 200);
    });
  }

  function handleActivitiesList(u, opts) {
    var b = safeParseBody(opts.data);
    var page = Number(b.page_no || b.page || 1);
    var pageSize = Number(b.page_size || b.pageSize || 20);
    rawRequest('GET', '/api/activities?page=' + page + '&pageSize=' + pageSize, undefined, getToken(), function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        fallbackToMock(u, opts, 'activities_list_err');
        return;
      }
      var rows = r.data.result.list || [];
      var total = Number(r.data.result.total || rows.length);
      var mapped = rows.map(mapActivityRow);
      recordTrace('__apiHits', u);
      if (u === '/api/ktt_group/activity_feeds/query_for_personal_center_old') {
        deliver(opts, kttOk({ activity_feeds: mapped, total: total }), 200);
      } else if (u === '/api/ktt_group/activity_query/list_activity') {
        deliver(opts, kttOk(mapped), 200);
      } else {
        deliver(opts, kttOk({
          has_more: page * pageSize < total,
          list: mapped,
          total: total,
          list_id: 'dtt_real_list',
          request_id: 'dtt_req_' + Date.now()
        }), 200);
      }
    });
  }

  function handleOrdersList(u, opts) {
    var b = safeParseBody(opts.data);
    var page = Number(b.page_no || b.page || 1);
    var pageSize = Number(b.page_size || b.pageSize || 20);
    var qs = '?page=' + page + '&pageSize=' + pageSize;
    if (u === '/api/ktt_order/business/search/search_order_for_verification') {
      qs += '&status=20';
    } else if (b.status) {
      qs += '&status=' + Number(b.status);
    }
    if (b.keyword) qs += '&keyword=' + encodeURIComponent(String(b.keyword));

    authRequest('GET', '/api/orders' + qs, undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        fallbackToMock(u, opts, 'orders_list_err');
        return;
      }
      var rows = r.data.result.list || [];
      var total = Number(r.data.result.total || rows.length);
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({
        total: total,
        has_next: page * pageSize < total,
        list: rows.map(mapOrderRow)
      }), 200);
    });
  }

  function handleOrderStats(u, opts) {
    authRequest('GET', '/api/orders?page=1&pageSize=100', undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        fallbackToMock(u, opts, 'order_stats_err');
        return;
      }
      var rows = r.data.result.list || [];
      var waitShip = 0;
      for (var i = 0; i < rows.length; i++) {
        if (Number(rows[i].status) === 20) waitShip++;
      }
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({
        has_wait_picking_up_order: waitShip > 0,
        wait_pickup_order_cnt: 0,
        wait_ship_order_cnt: waitShip,
        has_fulfill_banner: false
      }), 200);
    });
  }

  function handleOrderVerifyOrShip(u, opts) {
    var b = safeParseBody(opts.data);
    var orderId = b.order_id || b.orderId || b.id;
    if (!orderId) { fallbackToMock(u, opts, 'order_status_no_id'); return; }
    var targetStatus = u.indexOf('verify') >= 0 ? 40 : (Number(b.status) || 30);
    authRequest('PUT', '/api/orders/' + orderId + '/status', {
      status: targetStatus,
      expressCompany: b.express_company || b.expressCompany || '',
      expressNo: b.express_no || b.expressNo || ''
    }, function (err, r) {
      if (err || !r || r.statusCode >= 500 || !r.data || !r.data.success) {
        fallbackToMock(u, opts, 'order_status_err');
        return;
      }
      recordTrace('__apiHits', u);
      deliver(opts, kttOk(mapOrderRow(r.data.result || {})), 200);
    });
  }

  function handleMembersList(u, opts) {
    var b = safeParseBody(opts.data);
    var page = Number(b.page_no || b.page || 1);
    var pageSize = Number(b.page_size || b.pageSize || 20);
    authRequest('GET', '/api/members?page=' + page + '&pageSize=' + pageSize, undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        fallbackToMock(u, opts, 'members_list_err');
        return;
      }
      var rows = r.data.result.list || [];
      var total = Number(r.data.result.total || rows.length);
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({
        list: rows.map(mapMemberRow),
        total: total,
        hasMore: page * pageSize < total
      }), 200);
    });
  }

  function handleAfterSalesList(u, opts) {
    var b = safeParseBody(opts.data);
    var page = Number(b.page_no || b.page || 1);
    var pageSize = Number(b.page_size || b.pageSize || 20);
    authRequest('GET', '/api/after-sales?page=' + page + '&pageSize=' + pageSize, undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        fallbackToMock(u, opts, 'after_sales_err');
        return;
      }
      var rows = r.data.result.list || [];
      var total = Number(r.data.result.total || rows.length);
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({
        total: total,
        has_next: page * pageSize < total,
        list: rows.map(mapAfterSaleRow)
      }), 200);
    });
  }

  function handleWithdrawInfo(u, opts) {
    authRequest('GET', '/api/finance/summary', undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        fallbackToMock(u, opts, 'withdraw_info_err');
        return;
      }
      var f = r.data.result;
      var availFen = Number(f.available_balance_fen !== undefined ? f.available_balance_fen : (f.availableBalanceFen || 0));
      var frozenFen = Number(f.frozen_balance_fen !== undefined ? f.frozen_balance_fen : (f.frozenBalanceFen || 0));
      var debtFen = Number(f.debt_fen !== undefined ? f.debt_fen : (f.debtFen || 0));
      var withdrawBlocked = Boolean(f.withdraw_blocked !== undefined ? f.withdraw_blocked : (debtFen > 0));
      var withdrawBlockedReason = String(f.withdraw_blocked_reason || (debtFen > 0 ? ('存在待追回欠款 ' + (debtFen / 100).toFixed(2) + ' 元，暂不可提现') : ''));
      var res = cloneMockResult(u);
      if (u === '/api/ktt_gateway/withdraw/can_withdraw') {
        if (f.accountRealName) res.operator_name = f.accountRealName;
        res.available_balance = availFen;
        res.withdrawable_amt = availFen;
        res.frozen_balance_fen = frozenFen;
        res.debt_fen = debtFen;
        res.withdraw_blocked = withdrawBlocked;
        res.withdraw_blocked_reason = withdrawBlockedReason;
        if (withdrawBlocked) {
          res.can_wx_withdraw = false;
          res.can_bank_withdraw = false;
          res.disable_withdraw_reason = withdrawBlockedReason;
          res.cannot_withdraw_reason = withdrawBlockedReason;
        }
      } else {
        res.balance_ontheway = frozenFen;
        res.has_ontheway = frozenFen > 0;
        res.frozen_balance_fen = frozenFen;
        res.available_balance_fen = availFen;
        res.debt_fen = debtFen;
        res.withdraw_blocked = withdrawBlocked;
        res.withdraw_blocked_reason = withdrawBlockedReason;
      }
      recordTrace('__apiHits', u);
      deliver(opts, kttOk(res), 200);
    });
  }

  function handleWithdrawCancel(u, opts) {
    var b = safeParseBody(opts.data);
    var wid = Number(b.withdraw_id || b.withdrawId || b.id || 0);
    if (!wid) {
      var q = String(opts.url || '').split('?')[1] || '';
      var m = q.match(/(?:withdraw_id|withdrawId|id)=(d+)/);
      if (m) wid = Number(m[1]);
    }
    if (!wid) { deliver(opts, kttFail('缺少提现单号', 40001), 200); return; }
    authRequest('POST', '/api/finance/withdraws/' + wid + '/cancel', {}, function (err, r) {
      if (err || !r) { deliver(opts, kttFail('撤销提现失败，请稍后重试', 50000), 200); return; }
      if (!isOk2xx(r) || !r.data.success) { deliverBizError(u, opts, r, 'withdraw_cancel'); return; }
      recordTrace('__apiHits', u);
      deliver(opts, kttOk(r.data.result || { id: wid, status_code: 'cancelled' }), 200);
    });
  }

  function handleStatsOverview(u, opts) {
    authRequest('GET', '/api/stats/overview', undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        fallbackToMock(u, opts, 'stats_overview_err');
        return;
      }
      var st = r.data.result;
      var res = cloneMockResult(u);
      if (u === '/api/ktt/papeete/activity/query/commodity_warehouse_data') {
        res.order_amount = Number((st.orders && st.orders.gmvFen) || 0);
        res.order_refund_amount = Number((st.orders && st.orders.refundAmountFen) || 0);
      } else if (u === '/api/ktt/papeete/activity/statistics') {
        res.baseVo = Object.assign({}, res.baseVo || {}, {
          orderAmount: Number((st.orders && st.orders.gmvFen) || 0),
          orderCount: Number((st.orders && st.orders.totalOrders) || 0),
          refundAmount: Number((st.orders && st.orders.refundAmountFen) || 0),
          netIncome: Number((st.orders && st.orders.netRevenueFen) || 0)
        });
      }
      recordTrace('__apiHits', u);
      deliver(opts, kttOk(res), 200);
    });
  }

  // ======================================================================
  // 核心写链路（feat/mp-core-order-activity-write-apis）
  // 发团/编辑/上下架、团购详情、买家下单/支付/取消/确认收货、关注/取关、图片上传
  // ======================================================================
  var ACTIVITY_STATUS_ONGOING = 1;
  var ACTIVITY_STATUS_ENDED = 2;
  var ACTIVITY_STATUS_DRAFT = 3;
  var ORDER_STATUS_PAID = 20;
  var ORDER_STATUS_COMPLETED = 40;
  var ORDER_STATUS_CANCELLED = 50;
  var orderSnToId = {};
  var pendingPayOrderId = 0;
  var pendingPayOrderSn = '';

  function isOk2xx(r) {
    return !!(r && r.statusCode >= 200 && r.statusCode < 300 && r.data && typeof r.data === 'object');
  }

  function kttFail(msg, code) {
    return {
      success: false,
      error_code: code || 4000000,
      errorCode: code || 4000000,
      error_msg: msg || '操作失败',
      errorMsg: msg || '操作失败',
      result: null
    };
  }

  function showBizToast(msg) {
    if (!msg) return;
    try {
      if (typeof wx !== 'undefined' && wx.showToast) {
        wx.showToast({ title: String(msg).slice(0, 30), icon: 'none', duration: 2600 });
      }
    } catch (e) {}
  }

  function friendlyBizMessage(code, rawMsg) {
    var c = Number(code || 0);
    if (c === 40341) return rawMsg || '该团长已休市，暂不可开团或接受新订单';
    if (c === 40342) return rawMsg || '团长资料待平台审核，暂不可开团或接单';
    if (c === 40344) return rawMsg || '存在待追回欠款，暂不可提现';
    if (c === 40962) return rawMsg || '提现单当前状态不允许该操作';
    if (c === 40963) return rawMsg || '当前支付模式不支持该操作';
    if (c === 40964) return rawMsg || '支付金额与订单金额不一致';
    if (c === 42901) return rawMsg || '请求过于频繁，请稍后再试';
    return rawMsg || '操作失败';
  }

  function deliverBizError(u, opts, r, tag) {
    var d = (r && r.data) || {};
    var code = Number(d.error_code || (r && r.statusCode) || 4000000);
    var msg = friendlyBizMessage(code, d.error_msg || d.message || '');
    recordTrace('__apiBizErrors', u + ':' + tag + ':' + code);
    if (
      code === 40341 || code === 40342 || code === 40344 ||
      code === 40962 || code === 40963 || code === 40964 ||
      code === 42901 || code === 40303 || code === 40320 || code === 40321
    ) {
      showBizToast(msg);
    }
    deliver(opts, kttFail(msg, code), 200);
  }

  function parseDttActivityId(v) {
    if (v === undefined || v === null || v === '') return 0;
    var s = String(v);
    if (/^\d+$/.test(s)) return Number(s);
    var m = s.match(/dtt[-_]act[-_](\d+)/);
    return m ? Number(m[1]) : 0;
  }

  function pickActivityId(b, opts) {
    var keys = ['collection_activity_no', 'collectionActivityNo', 'activity_no', 'activityNo', 'activity_id', 'activityId', 'id'];
    for (var i = 0; i < keys.length; i++) {
      var id = parseDttActivityId(b[keys[i]]);
      if (id) return id;
    }
    var q = String((opts && opts.url) || '').split('?')[1] || '';
    var m = q.match(/(?:collection_activity_no|activity_no|activityNo)=([^&]+)/);
    if (m) {
      try { return parseDttActivityId(decodeURIComponent(m[1])); } catch (e) { return parseDttActivityId(m[1]); }
    }
    return 0;
  }

  function toIsoTime(v) {
    if (v === undefined || v === null || v === '') return '';
    var n = Number(v);
    if (!isNaN(n) && n > 0) {
      if (n < 1e11) n = n * 1000;
      return new Date(n).toISOString();
    }
    var t = Date.parse(String(v).replace(/-/g, '/'));
    return isNaN(t) ? String(v) : new Date(t).toISOString();
  }

  function extractActivityGoods(b) {
    var list = b.goods_list || b.goodsList || b.goods_info_with_sku_vo_list || b.goodsInfoWithSkuVoList || b.goods;
    if (!Array.isArray(list)) return null;
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var g = list[i] || {};
      var gid = Number(g.goods_id || g.goodsId || g.material_id || g.materialId || g.foreign_goods_id || g.foreignGoodsId || 0);
      if (!gid) continue;
      var skus = g.sku_list || g.skuList || [];
      var sku0 = (Array.isArray(skus) && skus[0]) || {};
      var price = sku0.price !== undefined ? sku0.price : (sku0.group_price !== undefined ? sku0.group_price : (g.price !== undefined ? g.price : g.price_fen));
      var stock = 0;
      if (Array.isArray(skus)) {
        for (var j = 0; j < skus.length; j++) stock += Number((skus[j] && (skus[j].total_quantity !== undefined ? skus[j].total_quantity : skus[j].totalQuantity)) || 0);
      }
      if (!stock) stock = Number(g.stock || g.quantity || 0);
      out.push({
        goodsId: gid,
        priceFen: Math.max(0, Math.round(Number(price) || 0)),
        limitPerUser: Math.max(0, Number(g.limit_buy || g.limitBuy || 0)),
        stock: Math.max(0, stock)
      });
    }
    return out;
  }

  function extractActivityCover(b) {
    var bg = b.bg_url || b.bgUrl || b.cover_url || b.coverUrl || '';
    if (bg) return resolveImageUrl(String(bg));
    var list = b.goods_list || b.goodsList || [];
    for (var i = 0; i < list.length; i++) {
      var imgs = list[i] && (list[i].goods_image_url_list || list[i].goodsImageUrlList);
      if (Array.isArray(imgs) && imgs[0]) return resolveImageUrl(String(imgs[0]));
    }
    return '';
  }

  function extractActivityDesc(b) {
    if (b.description !== undefined) return String(b.description || '');
    var vos = b.image_text_vos || b.imageTextVos;
    if (Array.isArray(vos)) {
      var texts = [];
      for (var i = 0; i < vos.length; i++) {
        var v = vos[i] || {};
        var t = v.content !== undefined ? v.content : v.text;
        if (typeof t === 'string' && t.trim() && Number(v.type || 0) === 0) texts.push(t.trim());
      }
      if (texts.length) return texts.join('\n');
    }
    return undefined;
  }

  function buildActivityCommitResult(a) {
    var goods = Array.isArray(a.goods) ? a.goods : [];
    var no = 'dtt_act_' + a.id;
    return {
      collection_activity_no: no,
      collectionActivityNo: no,
      activity_no: no,
      activityNo: no,
      activity_id: Number(a.id),
      status: Number(a.status || 1),
      goods_commit_list: goods.map(function (g) {
        return { goods_id: Number(g.goods_id), goodsId: Number(g.goods_id), goods_name: g.title || '', goodsName: g.title || '', check_status: 2, checkStatus: 2 };
      }),
      goodsCommitList: goods.map(function (g) {
        return { goodsId: Number(g.goods_id), goodsName: g.title || '', checkStatus: 2 };
      }),
      alter_activity_commit_id: '',
      alterActivityCommitId: '',
      is_need_crime_reminder: false,
      isNeedCrimeReminder: false
    };
  }

  function handleGenerateActivityNo(u, opts) {
    recordTrace('__apiHits', u);
    deliver(opts, kttOk('dtt_new_' + Date.now()), 200);
  }

  function handleActivityCreate(u, opts) {
    var b = safeParseBody(opts.data);
    var title = String(b.title || '').trim();
    if (!title) { deliver(opts, kttFail('团购活动标题不能为空', 40003), 200); return; }
    var payload = { title: title, status: b.save_preview || b.savePreview ? ACTIVITY_STATUS_DRAFT : ACTIVITY_STATUS_ONGOING };
    var desc = extractActivityDesc(b);
    if (desc !== undefined) payload.description = desc;
    var cover = extractActivityCover(b);
    if (cover) payload.coverUrl = cover;
    var endIso = toIsoTime(b.end_time || b.endTime);
    if (endIso) payload.endTime = endIso;
    var goods = extractActivityGoods(b);
    if (goods && goods.length) payload.goods = goods;
    authRequest('POST', '/api/activities', payload, function (err, r) {
      if (err || !r) { fallbackToMock(u, opts, 'act_create_net'); return; }
      if (!isOk2xx(r) || !r.data.success || !r.data.result) { deliverBizError(u, opts, r, 'act_create'); return; }
      recordTrace('__apiHits', u);
      deliver(opts, kttOk(buildActivityCommitResult(r.data.result)), 200);
    });
  }

  function handleActivityModify(u, opts) {
    var b = safeParseBody(opts.data);
    var actId = pickActivityId(b, opts);
    if (!actId) { fallbackToMock(u, opts, 'act_modify_no_id'); return; }
    var payload = {};
    if (b.title !== undefined) payload.title = String(b.title || '').trim();
    var desc = extractActivityDesc(b);
    if (desc !== undefined) payload.description = desc;
    var cover = extractActivityCover(b);
    if (cover) payload.coverUrl = cover;
    var endIso = toIsoTime(b.end_time || b.endTime);
    if (endIso) payload.endTime = endIso;
    var goods = extractActivityGoods(b);
    if (goods) payload.goods = goods;
    if (b.is_restart || b.isRestart) payload.status = ACTIVITY_STATUS_ONGOING;
    else if (b.save_preview || b.savePreview) payload.status = ACTIVITY_STATUS_DRAFT;
    authRequest('PUT', '/api/activities/' + actId, payload, function (err, r) {
      if (err || !r) { fallbackToMock(u, opts, 'act_modify_net'); return; }
      if (!isOk2xx(r) || !r.data.success || !r.data.result) { deliverBizError(u, opts, r, 'act_modify'); return; }
      recordTrace('__apiHits', u);
      deliver(opts, kttOk(buildActivityCommitResult(r.data.result)), 200);
    });
  }

  function handleActivityOperateStatus(u, opts) {
    var b = safeParseBody(opts.data);
    var actId = pickActivityId(b, opts);
    if (!actId && Array.isArray(b.collection_activity_no_list) && b.collection_activity_no_list.length) {
      actId = parseDttActivityId(b.collection_activity_no_list[0]);
    }
    if (!actId) { fallbackToMock(u, opts, 'act_status_no_id'); return; }
    var target = ACTIVITY_STATUS_ONGOING;
    if (u === '/api/ktt_group/activity_operate/stop') target = ACTIVITY_STATUS_ENDED;
    else if (u === '/api/ktt_group/activity_operate/hide' || /\/delete$|real_delete$/.test(u)) target = ACTIVITY_STATUS_DRAFT;
    authRequest('PUT', '/api/activities/' + actId + '/status', { status: target }, function (err, r) {
      if (err || !r) { fallbackToMock(u, opts, 'act_status_net'); return; }
      if (!isOk2xx(r) || !r.data.success) { deliverBizError(u, opts, r, 'act_status'); return; }
      recordTrace('__apiHits', u);
      var res = kttOk(true);
      res.activity_status = target;
      res.collection_activity_no = 'dtt_act_' + actId;
      deliver(opts, res, 200);
    });
  }

  // 发布/编辑后前端轮询商品审核状态：真实后端同步落库，直接返回全部「审核通过」
  function handleActivityCommitStatus(u, opts) {
    var b = safeParseBody(opts.data);
    var actId = pickActivityId(b, opts);
    function reply(goods) {
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({
        goods_error_list: goods.map(function (g) { return { goods_id: Number(g.goods_id), goodsId: Number(g.goods_id), check_status: 2, checkStatus: 2 }; }),
        goodsErrorList: goods.map(function (g) { return { goodsId: Number(g.goods_id), checkStatus: 2 }; }),
        goods_modify_result: 0,
        goodsModifyResult: 0,
        restart_response: { is_success: true, isSuccess: true },
        restartResponse: { isSuccess: true }
      }), 200);
    }
    if (!actId) { reply([]); return; }
    rawRequest('GET', '/api/activities/' + actId, undefined, getToken(), function (err, r) {
      var goods = (!err && isOk2xx(r) && r.data.result && Array.isArray(r.data.result.goods)) ? r.data.result.goods : [];
      reply(goods);
    });
  }

  function mapActivityStatusForPage(st) {
    st = Number(st || 1);
    if (st === 2) return 20;
    if (st === 3) return -10;
    return 1;
  }

  function fetchActivityDetail(actId, cb) {
    rawRequest('GET', '/api/activities/' + actId, undefined, getToken(), function (err, r) {
      if (err || !r) { cb({ net: true }); return; }
      if (r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) { cb({ status: r.statusCode, data: r.data }); return; }
      cb(null, r.data.result);
    });
  }

  // 团长编辑页回显：/api/ktt_group/group_query/v2/query_edit_page_for_business
  function handleActivityEditPageForBusiness(u, opts) {
    var b = safeParseBody(opts.data);
    var actId = pickActivityId(b, opts);
    if (!actId) { fallbackToMock(u, opts, ''); return; }
    fetchActivityDetail(actId, function (err, a) {
      if (err) {
        if (err.net) { fallbackToMock(u, opts, 'act_edit_net'); return; }
        deliverBizError(u, opts, { statusCode: err.status, data: err.data }, 'act_edit');
        return;
      }
      var goods = Array.isArray(a.goods) ? a.goods : [];
      var cover = resolveImageUrl(a.cover_url);
      var now = Date.now();
      var startMs = toTimestampMs(a.start_time || a.created_at) || now;
      var endMs = a.end_time ? toTimestampMs(a.end_time) : (startMs + 7 * 86400000);
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({
        collectionActivityNo: 'dtt_act_' + a.id,
        title: a.title || '',
        status: mapActivityStatusForPage(a.status),
        activityType: 0,
        subActivityType: 0,
        bgUrl: cover,
        startTime: String(startMs),
        endTime: String(endMs),
        serverTime: now,
        imageTextVos: a.description ? [{ type: 0, content: a.description }] : [],
        goodsInfoWithSkuVoList: goods.map(function (g) {
          var gc = resolveImageUrl(g.cover_url) || cover || findFallbackGoodsCover({ id: g.goods_id, title: g.title });
          var price = Number(g.price_fen || 0);
          var stock = Number(g.stock || 0);
          return {
            goodsId: Number(g.goods_id),
            goodsName: g.title || '',
            goodsDesc: '',
            categoryName: '未分类',
            goodsImageUrlList: gc ? [gc] : [],
            goodsStatus: 1,
            skuList: [{
              skuId: Number(g.goods_id) * 100 + 1,
              price: price,
              groupPrice: price,
              totalQuantity: stock,
              quantity: stock,
              remainQuantity: stock,
              soldQuantity: Number(g.sold_count || 0),
              quantityType: 0,
              thumbUrl: gc || '',
              specIdList: [],
              isOnSale: 1
            }]
          };
        }),
        expressList: [],
        organizer: {
          userName: a.captain_shop_name || a.captain_nickname || '大团团团长',
          userNo: 'dtt-captain-' + (a.captain_id || 1),
          avatar: a.captain_avatar_url || ''
        }
      }), 200);
    });
  }

  // ---- 订单 ----
  function extractOrderItems(b) {
    var list = b.order_goods_list || b.orderGoodsList || b.items || b.goods_list || b.goodsList;
    var out = [];
    if (Array.isArray(list)) {
      for (var i = 0; i < list.length; i++) {
        var it = list[i] || {};
        var gid = Number(it.goods_id || it.goodsId || 0);
        if (!gid) continue;
        var row = { goodsId: gid, quantity: Math.max(1, Math.floor(Number(it.goods_num || it.goodsNum || it.goods_number || it.goodsNumber || it.quantity || 1))) };
        var sid = Number(it.sku_id || it.skuId || 0);
        if (sid) row.skuId = sid;
        out.push(row);
      }
    }
    if (!out.length && (b.goods_id || b.goodsId)) {
      out.push({ goodsId: Number(b.goods_id || b.goodsId), quantity: Math.max(1, Math.floor(Number(b.goods_number || b.goodsNumber || 1))) });
    }
    return out;
  }

  function rememberOrder(o) {
    if (o && o.id && o.order_sn) orderSnToId[String(o.order_sn)] = Number(o.id);
  }

  function resolveOrderId(b, opts, cb) {
    var direct = b.order_id || b.orderId || b.id;
    if (direct && /^\d+$/.test(String(direct))) { cb(Number(direct)); return; }
    var keys = ['parent_order_sn', 'parentOrderSn', 'order_sn', 'orderSn', 'pay_sn', 'paySn'];
    var sn = '';
    for (var i = 0; i < keys.length && !sn; i++) { if (b[keys[i]]) sn = String(b[keys[i]]); }
    if (!sn && Array.isArray(b.parent_order_sn_list) && b.parent_order_sn_list.length) sn = String(b.parent_order_sn_list[0]);
    if (!sn) {
      var q = String((opts && opts.url) || '').split('?')[1] || '';
      var m = q.match(/(?:parent_order_sn|order_sn|parentOrderSn|orderSn)=([^&]+)/);
      if (m) sn = decodeURIComponent(m[1]);
    }
    if (!sn && direct) sn = String(direct);
    if (!sn) { cb(0); return; }
    if (orderSnToId[sn]) { cb(orderSnToId[sn]); return; }
    if (/^\d+$/.test(sn)) {
      // 纯数字：优先按后端订单 id 处理，查不到再按 order_sn 检索
      authRequest('GET', '/api/orders/' + sn, undefined, function (err, r) {
        if (!err && isOk2xx(r) && r.data.success && r.data.result) { rememberOrder(r.data.result); cb(Number(r.data.result.id)); return; }
        lookupOrderBySn(sn, cb);
      });
      return;
    }
    lookupOrderBySn(sn, cb);
  }

  function lookupOrderBySn(sn, cb) {
    authRequest('GET', '/api/orders?page=1&pageSize=50&keyword=' + encodeURIComponent(sn), undefined, function (err, r) {
      var rows = (!err && isOk2xx(r) && r.data.result && Array.isArray(r.data.result.list)) ? r.data.result.list : [];
      for (var i = 0; i < rows.length; i++) {
        rememberOrder(rows[i]);
        if (String(rows[i].order_sn) === sn || String(rows[i].id) === sn) { cb(Number(rows[i].id)); return; }
      }
      cb(0);
    });
  }

  function handleOrderCreate(u, opts) {
    var b = safeParseBody(opts.data);
    var items = extractOrderItems(b);
    if (!items.length) { deliver(opts, kttFail('下单商品明细不能为空', 40005), 200); return; }
    var payload = { items: items };
    var actId = pickActivityId(b, opts);
    if (actId) payload.activityId = actId;
    if (b.receiver_name || b.receiverName) payload.receiverName = String(b.receiver_name || b.receiverName);
    if (b.receiver_phone || b.receiverPhone) payload.receiverPhone = String(b.receiver_phone || b.receiverPhone);
    if (b.receiver_address || b.receiverAddress) payload.receiverAddress = String(b.receiver_address || b.receiverAddress);
    var memo = b.buyer_memo || b.buyerMemo || b.remark;
    if (memo) payload.remark = String(memo);
    authRequest('POST', '/api/orders', payload, function (err, r) {
      if (err || !r) { fallbackToMock(u, opts, 'order_create_net'); return; }
      if (!isOk2xx(r) || !r.data.success || !r.data.result) { deliverBizError(u, opts, r, 'order_create'); return; }
      var o = r.data.result;
      rememberOrder(o);
      pendingPayOrderId = Number(o.id);
      pendingPayOrderSn = String(o.order_sn || o.id);
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({
        type: 1,
        order_sn: pendingPayOrderSn,
        orderSn: pendingPayOrderSn,
        pay_sn: pendingPayOrderSn,
        paySn: pendingPayOrderSn,
        parent_order_sn: pendingPayOrderSn,
        parentOrderSn: pendingPayOrderSn,
        parent_order_sn_list: [pendingPayOrderSn],
        parentOrderSnList: [pendingPayOrderSn],
        parent_detail_list: [],
        parentDetailList: [],
        has_failed_sub_order: false,
        hasFailedSubOrder: false,
        order_id: Number(o.id),
        orderId: Number(o.id),
        order_status: Number(o.status || ORDER_STATUS_PAID),
        pay_amount: Number(o.paid_amount_fen || o.total_amount_fen || 0)
      }), 200);
    });
  }

  // 订单状态流转：优先尝试任务约定的 POST /api/orders/:id/{pay|cancel|confirm}，
  // 线上后端尚未提供该路由（404）时回退到已上线的 PUT /api/orders/:id/status
  function isRouteNotFound404(r) {
    return !!(r && r.statusCode === 404 && r.data && r.data.message && /not found/i.test(String(r.data.message)));
  }

  function transitionOrder(orderId, action, targetStatus, cb) {
    var primaryPath = action === 'confirm'
      ? ('/api/orders/' + orderId + '/confirm-receipt')
      : ('/api/orders/' + orderId + '/' + action);
    authRequest('POST', primaryPath, {}, function (err, r) {
      if (!err && isRouteNotFound404(r)) {
        if (action === 'confirm') {
          authRequest('POST', '/api/orders/' + orderId + '/confirm', {}, function (err2, r2) {
            if (!err2 && isRouteNotFound404(r2)) {
              authRequest('PUT', '/api/orders/' + orderId + '/status', { status: targetStatus }, cb);
              return;
            }
            cb(err2, r2);
          });
          return;
        }
        authRequest('PUT', '/api/orders/' + orderId + '/status', { status: targetStatus }, cb);
        return;
      }
      cb(err, r);
    });
  }

  function handleOrderPayPrepay(u, opts) {
    var b = safeParseBody(opts.data);
    if (!b.order_sn && !b.parent_order_sn && !b.orderSn && !b.parentOrderSn) {
      var q = String(opts.url || '').split('?')[1] || '';
      var m = q.match(/(?:order_sn|parent_order_sn)=([^&]+)/);
      if (m) b.order_sn = decodeURIComponent(m[1]);
    }
    resolveOrderId(b, opts, function (orderId) {
      if (!orderId) orderId = pendingPayOrderId;
      if (!orderId) { deliver(opts, kttFail('订单不存在', 40404), 200); return; }
      transitionOrder(orderId, 'pay', ORDER_STATUS_PAID, function (err, r) {
        if (err || !r) { deliver(opts, kttFail('支付请求失败，请稍后重试', 50000), 200); return; }
        if (!isOk2xx(r) || !r.data.success) { deliverBizError(u, opts, r, 'order_pay'); return; }
        var o = r.data.result || {};
        rememberOrder(o);
        recordTrace('__apiHits', u);
        // 模拟支付：返回 wx.requestPayment 参数，并打上 __dttSimulatedPay 标记，由 app.js 直接回调支付成功
        deliver(opts, {
          success: true,
          error_code: 1000000,
          timeStamp: String(Math.floor(Date.now() / 1000)),
          nonceStr: 'dtt' + Date.now(),
          package: 'prepay_id=dtt_simulated_' + orderId,
          signType: 'MD5',
          paySign: 'DTT_SIMULATED_PAY',
          __dttSimulatedPay: true,
          orderId: Number(orderId),
          orderSn: o.order_sn || pendingPayOrderSn || String(orderId),
          orderStatus: Number(o.status || ORDER_STATUS_PAID)
        }, 200);
      });
    });
  }

  function handleOrderAfterPayment(u, opts) {
    var b = safeParseBody(opts.data);
    resolveOrderId(b, opts, function (orderId) {
      if (!orderId) { deliver(opts, kttOk({ success: false }), 200); return; }
      authRequest('GET', '/api/orders/' + orderId, undefined, function (err, r) {
        var st = (!err && isOk2xx(r) && r.data.result) ? Number(r.data.result.status) : 0;
        recordTrace('__apiHits', u);
        deliver(opts, kttOk({ success: st >= 20 && st <= 40, order_status: st, orderStatus: st }), 200);
      });
    });
  }

  function handleOrderCancelOrConfirm(u, opts, action, targetStatus) {
    var b = safeParseBody(opts.data);
    resolveOrderId(b, opts, function (orderId) {
      if (!orderId) { fallbackToMock(u, opts, 'order_' + action + '_no_id'); return; }
      transitionOrder(orderId, action, targetStatus, function (err, r) {
        if (err || !r) { fallbackToMock(u, opts, 'order_' + action + '_net'); return; }
        if (!isOk2xx(r) || !r.data.success) { deliverBizError(u, opts, r, 'order_' + action); return; }
        rememberOrder(r.data.result);
        recordTrace('__apiHits', u);
        deliver(opts, kttOk(true), 200);
      });
    });
  }

  var CUSTOMER_ORDER_STATUS = {
    10: { aggregate: 0, pay: 0, shipping: 0, cancel: 0, desc: '待支付' },
    20: { aggregate: 1, pay: 1, shipping: 0, cancel: 0, desc: '待发货' },
    30: { aggregate: 2, pay: 1, shipping: 1, cancel: 0, desc: '已发货' },
    40: { aggregate: 3, pay: 1, shipping: 2, cancel: 0, desc: '已完成' },
    50: { aggregate: 4, pay: 0, shipping: 0, cancel: 1, desc: '已取消' },
    60: { aggregate: 5, pay: 1, shipping: 0, cancel: 0, desc: '已退款' }
  };

  function mapCustomerOrderDetail(o, activity) {
    var st = Number(o.status || 20);
    var cs = CUSTOMER_ORDER_STATUS[st] || CUSTOMER_ORDER_STATUS[20];
    var items = Array.isArray(o.items) ? o.items : [];
    var actNo = o.activity_id ? ('dtt_act_' + o.activity_id) : '';
    return {
      parentOrderSn: o.order_sn || String(o.id),
      orderSn: o.order_sn || String(o.id),
      orderId: Number(o.id),
      activityNo: actNo,
      collectionActivityNo: actNo,
      activityTitle: (activity && activity.title) || '大团团团购活动',
      title: (activity && activity.title) || '大团团团购活动',
      activityStatus: activity ? mapActivityStatusForPage(activity.status) : 1,
      activityShareable: true,
      ownerNickName: (activity && (activity.captain_shop_name || activity.captain_nickname)) || '大团团团长',
      ownerUserNo: 'dtt-captain-' + ((activity && activity.captain_id) || o.captain_id || 1),
      ownerAvatar: (activity && activity.captain_avatar_url) || '',
      orderStatus: st,
      aggregateStatus: cs.aggregate,
      payStatus: cs.pay,
      shippingStatus: cs.shipping,
      cancelStatus: cs.cancel,
      orderStatusDesc: cs.desc,
      displayType: 0,
      expressType: 10,
      orderAmount: Number(o.total_amount_fen || 0),
      payAmount: Number(o.paid_amount_fen || 0),
      shippingAmount: 0,
      discountAmount: 0,
      refundAmount: Number(o.refund_amount_fen || 0),
      receiverName: o.receiver_name || '',
      receiverPhone: o.receiver_phone || '',
      receiverAddress: o.receiver_address || '',
      buyerMemo: o.remark || '',
      expressCompany: o.express_company || '',
      expressNo: o.express_no || '',
      createdAt: toTimestampMs(o.created_at),
      payTime: o.paid_at ? toTimestampMs(o.paid_at) : 0,
      afterSalesStatus: 0,
      subOrderList: items.map(function (it) {
        return {
          subOrderSn: (o.order_sn || String(o.id)) + '-' + it.id,
          goodsId: Number(it.goods_id),
          skuId: Number(it.sku_id || 0),
          goodsName: it.goods_title || '',
          skuName: it.sku_name || '',
          goodsPrice: Number(it.price_fen || 0),
          goodsNum: Number(it.quantity || 1),
          goodsNumber: Number(it.quantity || 1),
          subtotalAmount: Number(it.subtotal_fen || 0),
          thumbUrl: ''
        };
      })
    };
  }

  function handleOrderDetail(u, opts) {
    var b = safeParseBody(opts.data);
    resolveOrderId(b, opts, function (orderId) {
      if (!orderId) { fallbackToMock(u, opts, 'order_detail_no_id'); return; }
      authRequest('GET', '/api/orders/' + orderId, undefined, function (err, r) {
        if (err || !r) { fallbackToMock(u, opts, 'order_detail_net'); return; }
        if (!isOk2xx(r) || !r.data.success || !r.data.result) { deliverBizError(u, opts, r, 'order_detail'); return; }
        var o = r.data.result;
        rememberOrder(o);
        function done(activity) {
          recordTrace('__apiHits', u);
          var detail = mapCustomerOrderDetail(o, activity);
          if (u === '/api/ktt_order/business/query/order_detail') {
            deliver(opts, kttOk(Object.assign({}, mapOrderRow(o), { order: detail, sub_order_list: detail.subOrderList })), 200);
          } else {
            deliver(opts, kttOk({ order: detail }), 200);
          }
        }
        if (o.activity_id) {
          fetchActivityDetail(Number(o.activity_id), function (aErr, a) { done(aErr ? null : a); });
        } else {
          done(null);
        }
      });
    });
  }

  // ---- 关注 / 取关团长 ----
  function pickCaptainId(b) {
    if (b && b.data && typeof b.data === 'object' && !Array.isArray(b.data)) b = Object.assign({}, b, b.data);
    var keys = ['captain_id', 'captainId', 'owner_user_no', 'ownerUserNo', 'user_no', 'userNo', 'follow_user_no', 'followUserNo', 'target_user_no', 'group_owner_user_no'];
    for (var i = 0; i < keys.length; i++) {
      var v = b[keys[i]];
      if (v === undefined || v === null || v === '') continue;
      var s = String(v);
      var m = s.match(/dtt-captain-(\d+)/);
      if (m) return Number(m[1]);
      if (/^\d+$/.test(s) && s.length < 12) return Number(s);
    }
    return 0;
  }

  function handleFollowCaptain(u, opts, forceUnfollow) {
    var b = safeParseBody(opts.data);
    var captainId = pickCaptainId(b);
    var unfollow = forceUnfollow || Number(b.type) === 2 || b.follow === false || b.is_follow === false;
    if (!captainId) {
      // 快团团原始加密 user_no 无法映射到大团团团长：保持原 mock 行为
      fallbackToMock(u, opts, 'follow_no_captain');
      return;
    }
    authRequest(unfollow ? 'DELETE' : 'POST', '/api/follows/' + captainId, undefined, function (err, r) {
      if (err || !r) { fallbackToMock(u, opts, 'follow_net'); return; }
      if (!isOk2xx(r) || !r.data.success) { deliverBizError(u, opts, r, 'follow'); return; }
      var res = r.data.result || {};
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({
        success: true,
        is_following: !unfollow,
        isFollowing: !unfollow,
        subscribed: !unfollow,
        captain_id: captainId,
        follower_count: Number(res.followerCount || 0)
      }), 200);
    });
  }

  // ---- 图片上传 ----
  function handleUploadSignature(u, opts) {
    recordTrace('__apiHits', u);
    var res = kttOk({ signature: 'dtt-upload' });
    res.signature = 'dtt-upload';
    deliver(opts, res, 200);
  }

  function handleImageTransform(u, opts) {
    var b = safeParseBody(opts.data);
    var origins = b.image_urls || b.imageUrls || b.url_list || b.urlList || [];
    var processed = b.processed_temp_urls || b.processedTempUrls || [];
    if (!Array.isArray(origins)) origins = [];
    if (!Array.isArray(processed)) processed = [];
    origins = origins.map(resolveImageUrl);
    processed = processed.map(resolveImageUrl);
    recordTrace('__apiHits', u);
    deliver(opts, kttOk({
      uploadSuccessList: origins,
      upload_success_list: origins,
      processedUrls: processed.length ? processed : origins,
      resultList: origins.map(function () { return { pass: true, hide: false }; })
    }), 200);
  }

  function extractUploadedUrl(body) {
    if (!body || typeof body !== 'object') return '';
    var cands = [body.result, body.data, body];
    for (var i = 0; i < cands.length; i++) {
      var c = cands[i];
      if (typeof c === 'string' && c) return c;
      if (c && typeof c === 'object') {
        var v = c.url || c.image_url || c.imageUrl || c.file_url || c.fileUrl;
        if (typeof v === 'string' && v) return v;
      }
    }
    return '';
  }

  function isImageUpload(opts) {
    var url = String(opts.url || '');
    if (/general_file|upload_part|upload_init|upload_complete|\.xlsx|\.xls|\.csv/i.test(url)) return false;
    if (/store_image|upload\/image|\/image\b|galerie|pddpic/i.test(url)) return true;
    if (String(opts.name || '') === 'image') return true;
    return /\.(png|jpe?g|gif|webp|bmp)(\?|$)/i.test(String(opts.filePath || ''));
  }

  function fakeUploadTask() {
    return { abort: function () {}, onProgressUpdate: function () {}, offProgressUpdate: function () {} };
  }

  function handleUploadFile(opts) {
    opts = opts || {};
    var nativeUploadFile = deps.nativeUploadFile;
    function passThrough() {
      if (typeof nativeUploadFile === 'function') return nativeUploadFile(opts);
      var fail = { errMsg: 'uploadFile:fail native uploadFile unavailable' };
      setTimeout(function () { if (opts.fail) opts.fail(fail); if (opts.complete) opts.complete(fail); }, 0);
      return fakeUploadTask();
    }
    if (!isRealApiEnabled() || !isImageUpload(opts) || !opts.filePath) return passThrough();

    var done = false;
    function finish(kind, res) {
      if (done) return;
      done = true;
      if (kind === 'success' && opts.success) opts.success(res);
      if (kind === 'fail' && opts.fail) opts.fail(res);
      if (opts.complete) opts.complete(res);
    }
    ensureAuthToken(false, function (token) {
      var header = Object.assign({}, opts.header || {});
      delete header['content-type'];
      delete header['Content-Type'];
      if (token) {
        header.Authorization = 'Bearer ' + token;
        header['ktt-token'] = token;
      }
      var target = getApiBase() + '/api/upload/image';
      var task = (typeof nativeUploadFile === 'function' ? nativeUploadFile : null);
      if (!task) { finish('fail', { errMsg: 'uploadFile:fail native uploadFile unavailable' }); return; }
      task({
        url: target,
        filePath: opts.filePath,
        name: 'file',
        formData: {},
        header: header,
        timeout: opts.timeout || 30000,
        success: function (res) {
          var body = res && res.data;
          if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = null; } }
          var url = extractUploadedUrl(body);
          if (!res || res.statusCode < 200 || res.statusCode >= 300 || !url) {
            recordTrace('__apiFallbacks', 'wx.uploadFile:' + ((res && res.statusCode) || 0));
            finish('fail', { errMsg: 'uploadFile:fail upload api ' + ((res && res.statusCode) || 'error'), statusCode: res && res.statusCode, data: res && res.data });
            return;
          }
          url = resolveImageUrl(url);
          recordTrace('__apiHits', 'wx.uploadFile');
          var src = (body && typeof body === 'object') ? body : {};
          var out = {
            url: url,
            width: Number(src.width || (src.result && src.result.width) || 0),
            height: Number(src.height || (src.result && src.result.height) || 0),
            success: true,
            result: { url: url }
          };
          finish('success', { statusCode: 200, data: JSON.stringify(out), errMsg: 'uploadFile:ok' });
        },
        fail: function (err) {
          finish('fail', err || { errMsg: 'uploadFile:fail' });
        }
      });
    });
    return fakeUploadTask();
  }

  function isSimulatedPayParams(opts) {
    return !!(opts && (opts.__dttSimulatedPay || opts.paySign === 'DTT_SIMULATED_PAY'));
  }

  function handleDirectPassthrough(u, opts, forcedMethod) {
    var method = forcedMethod || opts.method || 'POST';
    rawRequest(method, u, opts.data, getToken(), function (err, r) {
      if (err || !r || r.statusCode >= 500 || !r.data) {
        fallbackToMock(u, opts, 'passthrough_err');
        return;
      }
      var body = r.data;
      if (body && typeof body === 'object' && body.success && (body.error_code === 0 || body.error_code === undefined)) {
        body = Object.assign({}, body, { error_code: 1000000, errorCode: 1000000 });
      }
      recordTrace('__apiHits', u);
      deliver(opts, body, r.statusCode);
    });
  }

  // 主入口：拦截 wx.request
  function handleRequest(opts) {
    opts = opts || {};
    var fullUrl = String(opts.url || '');
    var pathWithQuery = fullUrl.replace(/^https?:\/\/[^\/]+/, '');
    var u = pathWithQuery.split('?')[0];

    if (!isRealApiEnabled()) {
      fallbackToMock(u, opts, '');
      return { abort: function () {}, onHeadersReceived: function () {}, offHeadersReceived: function () {} };
    }

    // 1) 快团团同路径直通（7 个真实商品品类/供应商品类接口）
    if (Object.prototype.hasOwnProperty.call(DIRECT_PASSTHROUGH_PATHS, u)) {
      handleDirectPassthrough(u, opts, DIRECT_PASSTHROUGH_PATHS[u]);
      return { abort: function () {}, onHeadersReceived: function () {}, offHeadersReceived: function () {} };
    }

    // 2) 大团团原生 /api/* 直通
    if (isDirectNativePath(u)) {
      var needJwt = u.indexOf('/api/health') !== 0 && u.indexOf('/api/auth/wx-login') !== 0 && u.indexOf('/api/auth/dev-login') !== 0;
      if (needJwt) {
        authRequest(opts.method || 'GET', pathWithQuery, opts.data, function (err, r) {
          if (err || !r) { fallbackToMock(u, opts, 'native_api_err'); return; }
          if (u === '/api/auth/logout' && r.statusCode >= 200 && r.statusCode < 300) {
            try { wx.removeStorageSync(JWT_STORAGE_KEY); wx.removeStorageSync(USER_STORAGE_KEY); } catch (e) {}
          }
          recordTrace('__apiHits', u);
          deliver(opts, r.data, r.statusCode);
        });
      } else {
        rawRequest(opts.method || 'GET', pathWithQuery, opts.data, getToken(), function (err, r) {
          if (err || !r) { fallbackToMock(u, opts, 'native_pub_err'); return; }
          recordTrace('__apiHits', u);
          deliver(opts, r.data, r.statusCode);
        });
      }
      return { abort: function () {}, onHeadersReceived: function () {}, offHeadersReceived: function () {} };
    }

    // 3) 核心业务链路映射 -> 真实后端 /api/*
    if (u === '/api/ktt_gateway/user/info/personal_center') {
      handlePersonalCenter(u, opts);
    } else if (u === '/api/ktt_group/goods_library/category/query') {
      handleGoodsLibraryCategoryQuery(u, opts);
    } else if (
      u === '/api/ktt_group/goods_library/category/create' ||
      u === '/api/ktt_group/goods_library/category/update' ||
      u === '/api/ktt_group/goods_library/category/delete' ||
      u === '/api/ktt_group/goods_library/category/sort'
    ) {
      handleGoodsLibraryCategoryWrite(u, opts);
    } else if (u === '/api/ktt_group/goods_library/material/query_page' || u === '/api/ktt_group/goods_library/goods/import/show_list') {
      handleGoodsList(u, opts);
    } else if (
      u === '/api/ktt_group/goods_library/material/create' ||
      u === '/api/ktt_group/goods_library/material/save' ||
      u === '/api/ktt_group/goods_library/material/add' ||
      u === '/api/ktt_group/goods_library/material/update' ||
      u === '/api/ktt_group/goods_library/material/edit' ||
      u === '/api/ktt_group/goods_library/material/delete'
    ) {
      handleGoodsWrite(u, opts);
    } else if (
      u === '/api/ktt_gateway/activity/query_often_buy_owner_list' ||
      u === '/api/ktt_gateway/business/follow/list_following'
    ) {
      handleOftenBuyOrFollowing(u, opts);
    } else if (
      u === '/api/ktt_gateway/activity/feeds/home_page/v4' ||
      u === '/api/ktt_gateway/activity/feeds/personal_home_page/v3'
    ) {
      handleHomeFeeds(u, opts);
    } else if (u === '/api/ktt_group/group_query/weak_auth/query_group_info_for_customer') {
      handleActivityDetailForCustomer(u, opts);
    } else if (
      u === '/api/ktt_group/activity_feeds/query_for_personal_center_old' ||
      u === '/api/ktt_group/activity_query/list_activity'
    ) {
      handleActivitiesList(u, opts);
    } else if (
      u === '/api/ktt_order/business/search/search_all_order' ||
      u === '/api/ktt_order/business/search/group_order_list' ||
      u === '/api/ktt_order/business/search/search_order_in_activity' ||
      u === '/api/ktt_order/business/search/search_order_for_verification' ||
      u === '/api/ktt_order/customer/query/order_list'
    ) {
      handleOrdersList(u, opts);
    } else if (u === '/api/ktt_order/business/statistics/query_order_statistics') {
      handleOrderStats(u, opts);
    } else if (u === '/api/ktt_order/business/verify' || u === '/api/ktt_order/business/ship') {
      handleOrderVerifyOrShip(u, opts);
    } else if (u === '/api/collection_activity/user/query_follower_list') {
      handleMembersList(u, opts);
    } else if (
      u === '/api/ktt_order/business/after_sales/list' ||
      u === '/api/ktt_order/business/after_sales/list_in_activity'
    ) {
      handleAfterSalesList(u, opts);
    } else if (
      u === '/api/ktt_gateway/withdraw/can_withdraw' ||
      u === '/api/collection_activity/activity/withdraw/query_balance_ontheway'
    ) {
      handleWithdrawInfo(u, opts);
    } else if (
      u === '/api/ktt_gateway/withdraw/cancel' ||
      u === '/api/collection_activity/activity/withdraw/cancel'
    ) {
      handleWithdrawCancel(u, opts);
    } else if (
      u === '/api/ktt/papeete/activity/query/commodity_warehouse_data' ||
      u === '/api/ktt/papeete/activity/statistics'
    ) {
      handleStatsOverview(u, opts);
    // ---- 核心写链路：发团 / 编辑 / 上下架 ----
    } else if (u === '/api/ktt_group/activity_operate/generate_activity_no') {
      handleGenerateActivityNo(u, opts);
    } else if (u === '/api/ktt_group/activity_operate/create') {
      handleActivityCreate(u, opts);
    } else if (u === '/api/ktt_group/activity_operate/modify') {
      handleActivityModify(u, opts);
    } else if (u === '/api/ktt_group/activity_operate/query_status') {
      handleActivityCommitStatus(u, opts);
    } else if (
      u === '/api/ktt_group/activity_operate/stop' ||
      u === '/api/ktt_group/activity/group/resume' ||
      u === '/api/ktt_group/activity_operate/hide' ||
      u === '/api/ktt_group/activity/group/delete'
    ) {
      handleActivityOperateStatus(u, opts);
    } else if (u === '/api/ktt_group/group_query/v2/query_edit_page_for_business') {
      handleActivityEditPageForBusiness(u, opts);
    // ---- 核心写链路：下单 / 支付 / 取消 / 确认收货 / 订单详情 ----
    } else if (
      u === '/api/ktt_order_core/customer/ordering/create_order' ||
      u === '/api/ktt_order_core/customer/ordering/create_free_order'
    ) {
      handleOrderCreate(u, opts);
    } else if (u === '/api/vancouver/cart/prepay' || u === '/order/prepay') {
      handleOrderPayPrepay(u, opts);
    } else if (u === '/api/ktt_order/customer/query/order_after_payment') {
      handleOrderAfterPayment(u, opts);
    } else if (u === '/api/ktt_order_core/customer/modify/close') {
      handleOrderCancelOrConfirm(u, opts, 'cancel', ORDER_STATUS_CANCELLED);
    } else if (
      u === '/api/ktt_order/customer/logistics/receipt' ||
      u === '/api/ktt_order/customer/logistics/batch_receipt'
    ) {
      handleOrderCancelOrConfirm(u, opts, 'confirm', ORDER_STATUS_COMPLETED);
    } else if (
      u === '/api/ktt_order/customer/query/order' ||
      u === '/api/ktt_order/customer/unpaid/order_detail' ||
      u === '/api/ktt_order/business/query/order_detail'
    ) {
      handleOrderDetail(u, opts);
    // ---- 关注 / 取关团长 ----
    } else if (u === '/api/ktt/customer/subscribe/business' || u === '/api/ktt/customer/create_follow_relation') {
      handleFollowCaptain(u, opts, false);
    } else if (u === '/api/collection_activity/user/follow/unfollow') {
      handleFollowCaptain(u, opts, true);
    // ---- 图片上传前置签名 / 上传后风控转换 ----
    } else if (u === '/galerie/business/get_signature' || u === '/image/signature') {
      handleUploadSignature(u, opts);
    } else if (u === '/api/ktt_gateway/avi/activity_image/transform') {
      handleImageTransform(u, opts);
    } else if ((function () {
      // 4) 帮卖 / 团长管理员：映射到真实后端 /api/resell/* 与 /api/captain/admins/*
      var bridge = getResellBridge();
      return !!(bridge && bridge.tryHandle(u, opts));
    })()) {
      // 已由 resell-adapter 处理
    } else {
      // 5) 其余长尾接口自动回退 mock-data.js 兜底
      fallbackToMock(u, opts, '');
    }

    return { abort: function () {}, onHeadersReceived: function () {}, offHeadersReceived: function () {} };
  }

  // 启动预热：非阻塞建立真实后端登录态（wx.login -> /api/auth/wx-login，失败回退 dev-login）
  if (isRealApiEnabled()) {
    setTimeout(function () {
      ensureAuthToken(false, function () {});
    }, 50);
  }

  return {
    handleRequest: handleRequest,
    ensureAuthToken: ensureAuthToken,
    getApiBase: getApiBase,
    isRealApiEnabled: isRealApiEnabled,
    handleUploadFile: handleUploadFile,
    isSimulatedPayParams: isSimulatedPayParams
  };
}

module.exports = {
  DEFAULT_API_BASE: DEFAULT_API_BASE,
  createApiAdapter: createApiAdapter
};
