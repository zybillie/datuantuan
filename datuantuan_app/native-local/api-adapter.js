/**
 * 大团团小程序真实后端请求适配层（feat/mp-real-api-integration）
 * - 核心链路优先对接真实后端（默认 http://10.0.0.12:18330/api/*，可通过 storage '__dttApiBase' 覆盖）
 * - 自动完成 wx.login -> /api/auth/wx-login（devtools 或 code 不可用时自动回退 /api/auth/dev-login 获取 JWT）
 * - 其余长尾接口及网络异常自动回退 mock-data.js 兜底，不改动任何业务页面布局
 */
var DEFAULT_API_BASE = 'http://10.0.0.12:18330';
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
  '/api/ktt_group/goods_library/category/query': 'GET',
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
  '/api/supplier/'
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
  for (var i = 0; i < DIRECT_NATIVE_PREFIXES.length; i++) {
    var p = DIRECT_NATIVE_PREFIXES[i];
    if (u === p || u.indexOf(p) === 0) return true;
  }
  return false;
}

function createApiAdapter(deps) {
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

  function mapGoodsRow(g) {
    var imgs = safeParseJsonArray(g.images_json);
    if (g.cover_url && imgs.indexOf(g.cover_url) < 0) imgs.unshift(g.cover_url);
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
      thumb_url: imgs[0] || '',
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
      }
      if (financeData) {
        res.available_balance = Number(financeData.availableBalanceFen || 0);
        res.withdrawable_amt = Number(financeData.availableBalanceFen || 0);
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

  function handleGoodsList(u, opts) {
    var b = safeParseBody(opts.data);
    var page = Number(b.page_no || b.page || 1);
    var pageSize = Number(b.page_size || b.pageSize || 20);
    var qs = '?page=' + page + '&pageSize=' + pageSize;
    if (b.keyword || b.goods_name) qs += '&keyword=' + encodeURIComponent(String(b.keyword || b.goods_name));
    if (b.category_id && Number(b.category_id) > 0) qs += '&libraryCategoryId=' + Number(b.category_id);

    rawRequest('GET', '/api/goods' + qs, undefined, getToken(), function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        fallbackToMock(u, opts, 'goods_list_err');
        return;
      }
      var rows = r.data.result.list || [];
      var total = Number(r.data.result.total || rows.length);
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
      libraryCategoryId: b.category_id || b.libraryCategoryId || undefined,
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
      var res = cloneMockResult(u);
      if (u === '/api/ktt_gateway/withdraw/can_withdraw') {
        if (f.accountRealName) res.operator_name = f.accountRealName;
        res.available_balance = Number(f.availableBalanceFen || 0);
        res.withdrawable_amt = Number(f.availableBalanceFen || 0);
      } else {
        res.balance_ontheway = 0;
        res.has_ontheway = false;
      }
      recordTrace('__apiHits', u);
      deliver(opts, kttOk(res), 200);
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
      u === '/api/ktt_group/activity_feeds/query_for_personal_center_old' ||
      u === '/api/ktt_gateway/activity/feeds/home_page/v4' ||
      u === '/api/ktt_gateway/activity/feeds/personal_home_page/v3' ||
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
      u === '/api/ktt/papeete/activity/query/commodity_warehouse_data' ||
      u === '/api/ktt/papeete/activity/statistics'
    ) {
      handleStatsOverview(u, opts);
    } else {
      // 4) 其余长尾接口自动回退 mock-data.js 兜底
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
    isRealApiEnabled: isRealApiEnabled
  };
}

module.exports = {
  DEFAULT_API_BASE: DEFAULT_API_BASE,
  createApiAdapter: createApiAdapter
};
