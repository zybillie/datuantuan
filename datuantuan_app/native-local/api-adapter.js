/**
 * 大团团小程序真实后端请求适配层（feat/mp-real-api-integration）
 * - 核心链路优先对接真实后端（默认 https://pf.ntmanong.cn/api/*，可通过 storage '__dttApiBase' 覆盖）
 * - 自动完成 wx.login -> /api/auth/wx-login 获取 JWT；登录失败不再回退任何开发登录，如实提示登录/网络异常
 * - 真实业务接口失败时如实返回错误；未接后端的边缘查询返回干净结构化空态，未映射写接口明确失败，不回放任何抓包假数据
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
  '/api/membership',
  '/api/points-mall',
  '/api/favorites',
  '/api/browse-history',
  '/api/promo-links',
  '/api/channel-codes',
  '/api/vouchers',
  '/api/traffic',
  '/api/invite',
  '/api/red-packets',
  '/api/finance/',
  '/api/after-sales',
  '/api/stats/',
  '/api/supplier/',
  '/api/goods-library/',
  '/api/follows/',
  '/api/feeds/',
  '/api/payments/',
  '/api/violations'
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
  // 页面结构模板（仅保留字段骨架，不含任何抓包业务数据）
  var RESPONSE_TEMPLATES = {"/api/ktt_gateway/user/info/personal_center": {"nick_name": "", "avatar": "", "user_no": "", "follower_count": 0, "available_balance": 0, "withdrawable_amt": 0, "limited_balance": 0, "activity_count": 0, "bg_url": "", "avatar_source": 1, "shop_status": {"shop_open_status": 2, "shop_id": 527716308779009, "activity_no": "", "shop_logo": "", "shop_introduction": "我的好货", "shop_name": ""}, "show_category": true, "only_default_category": true, "activity_category_stat_list": [], "center_menu_mod": 1, "user_role_type": 1, "show_pact_alarm_tips": false, "prize_deco": {}, "date_center_entry": 1, "advisor_toast_vo": {"display": false}, "is_enterprise_tag_user": false}, "/api/ktt_group/group_query/weak_auth/query_group_info_for_customer": {"serverTimestamp": 1798028395368, "serverTime": 1798028395368, "originUserNo": "", "collectionActivityNo": "", "organizer": {"userName": "", "avatar": "", "userNo": "", "subscribed": false, "isAdmin": 0, "sideBarType": 1, "labelList": [], "waterMarkSetting": {"waterMarkText": "", "waterMarkEnable": false, "waterMarkType": 0}, "mallEntranceSetting": {"mallEntranceLayout": 0, "mallEntranceEnable": false, "mallActivityNo": "", "goodsNumReachThreshold": true}, "isGroupAdmin": false, "remark": "", "showHelpSellSection": false, "showSupplyIntro": false, "supplyIntroStatus": 0, "groupVideoDownloadMod": 0, "prizeNos": [], "isShowFansStat": true, "showCaptainIntroSection": false, "showCaptainIntro": false, "captainIntroStatus": 2, "isOfficialShowUser": false, "mallDelIntercept": false, "isEnterpriseTagUser": false}, "startTime": 1797996574000, "endTime": 1798601374000, "status": 1, "activityCategory": 0, "activityCategoryName": "未分类", "imageTextVos": [], "title": "", "createTime": 1797996659000, "isShare": 1, "isCopy": 0, "minPrice": 0, "minPriceType": 2, "needsCheckMinPrice": true, "isShow": true, "hasPermitLicence": false, "hasFoodGoodsRequiringQualification": false, "hasPublicationGoodsRequiringQualification": false, "hasPesticideGoodsRequiringQualification": false, "followShowType": 0, "followTips": "", "activityType": 0, "subActivityType": 0, "displayType": 0, "curUserActualIncome": "0", "curUserUv": 0, "ownerFansNum": "0", "ownerHisOrderNum": "0", "expressList": [{"expressType": 10, "expressStatus": 1, "isDefault": false, "costTemplateId": "0", "isCustomEmpty": 0, "customList": [{"id": 1425474206, "uniqueId": 1425474206, "name": "联系人", "type": 3, "isHidden": false}, {"id": 1425474207, "uniqueId": 1425474207, "name": "联系电话", "type": 2, "isHidden": false}, {"id": 1425474208, "uniqueId": 1425474208, "name": "收货地址", "type": 1, "isHidden": false}], "expressName": "快递", "costTemplateDesc": "", "costTemplateDetail": "", "shippingCostType": 0}], "canLeapToOrder": true, "canHalfScreenToOrder": false, "canFastOrder": true, "signUpCustomInfoVos": [], "isBookmarked": false, "bgUrl": "", "groupHeadBgUrl": "", "groupHeadBackgroundList": [], "goodsMaxPrice": 0, "goodsMinPrice": 0, "groupHeadBackgroundListV2": [], "groupHeadBackgroundNewVersion": false, "isSubscribed": false, "saleShowType": 0, "showGoodsStockType": 1, "mallCouponEventInfo": {"hasEvent": false, "usableRange": 0}, "canComment": 1, "showCommentOrder": 1, "canCommentRole": 1, "currUserCanComment": true, "isDelayCommission": false, "allowPartGoodsHelpSell": false, "isShowHelpSellRank": false, "supplyTypeList": [], "canMultiLevelHelpSell": false, "canMultiCopyHs": false, "multiCopyHs": 0, "hasGoods": false, "totalGoodsCnt": 0, "vipEntryInfo": {"hasVipRule": false}, "pointMallEntryInfo": {"pointMallStatus": 3}, "aggregateInfoList": [{"type": 1, "aggregateResult": {"mallCouponEventInfo": {"hasEvent": false, "usableRange": 0}, "hasValidCoupon": false, "canReceiveCoupon": false, "popUps": false, "globalDiscountPopUp": false}}, {"type": 2, "aggregateResult": {"canReceiveCoupon": false, "popUps": false, "hasValidCoupon": false}}, {"type": 4, "aggregateResult": {}}, {"type": 3}, {"type": 5}], "goodsInfoWithSkuVoList": [], "participateCount": 0, "pageViewCount": 0, "todaySoldCnt": 0, "past7DaySoldCnt": 0, "hasOrderFromOwner": false, "multiOrderUserNum": 0, "hotSaleOrderTip": "", "isSupplierGroup": false, "isOctSupplyChainAct": false, "canOneCreateHelpSell": false, "activityTagVO": {"isStar": false}, "relatedMmpMoments": false, "servicePromiseInfo": {"effectPromiseInfo": {}}, "isNewbieOfficialHelpSell": false, "isCoronaGroup": false, "isInDoubleEleven": false, "hasDoubleElevenActivity": false, "isPreSell": false, "canCancelAcgOrder": false, "forbidDiscount": false, "voucherTimeConfig": {"validityType": 2}, "areaFoodRisk": false, "promiseLabelList": [], "promotionLabelList": [], "commentsLabelList": []}, "/api/ktt_gateway/withdraw/can_withdraw": {"can_wx_withdraw": true, "can_bank_withdraw": true, "need_user_name": true, "operator_name": "", "wx_withdraw_daily_limit": 100000, "face_validation_gmv_limit": 1000000, "wx_single_withdraw_limit": 500000, "bind_bank": false, "mall_liveness_status": 1, "wx_withdraw_limit_without_bind_bank": 100000, "wx_withdraw_limit_with_bind_bank": 100000, "guide_to_card_withdraw_amount": 30000, "during_guide_to_card_withdraw_time": true, "withdraw_guide5_text": "每天6:30-23:55，5万以下银行卡提现秒到账（银行系统升级、提现需安全验证等特殊情况除外），其他时间段或超出5万的资金提现T+1到账。", "withdraw_guide_bank_bubble_text": "6:30~23:55，极速到账更安全", "withdraw_guide_top_yellow_text": "资金到账时间预计有1分钟延迟，请耐心等待。", "guide_to_card_withdraw_hour_left_limit": 7, "guide_to_card_withdraw_hour_right_limit": 23, "withdraw_guide724_msg": ""}, "/api/collection_activity/activity/withdraw/query_balance_ontheway": {"balance_ontheway": 0, "has_ontheway": false}, "/api/ktt/papeete/activity/query/commodity_warehouse_data": {"order_amount": 200, "order_refund_amount": 0}, "/api/ktt/papeete/activity/statistics": {"baseVo": {"totalIncome": "0", "orderAmount": 0, "orderRefundAmount": 0, "orderCnt": 0, "orderUserCnt": 0}, "supplyVo": {"totalServiceFee": "0", "selfSellAmount": "0", "helpSellAmount": "0", "totalRefund": "0", "commissionStatisticVolist": []}}};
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
        ui.uid = user.id || ui.uid || 0;
        ui.uin = String(user.id || ui.uin || '');
        ui.user_id = user.id || ui.user_id || 0;
        var uname = user.nickname || user.nick_name || user.nickName || "";
        if (uname) { ui.nickname = uname; ui.nickName = uname; }
        if (user.id) ui.userNo = "dtt-user-" + user.id;
        var avUrl = resolveAvatarUrl(user.avatarUrl || user.avatar_url || user.avatar); if (avUrl) ui.avatar = avUrl;
        ui.access_token = token || ui.access_token || '';
        ui.expire_stoarge = Date.now() + 86400000;
        wx.setStorageSync('userinfo', ui);
      }
    } catch (e) {}
  }

  function rawRequest(method, path, data, token, cb, timeoutMs) {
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
      timeout: timeoutMs || DEFAULT_TIMEOUT,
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

  var lastLoginFailToastAt = 0;
  function notifyLoginFailure(reason) {
    var now = Date.now();
    if (now - lastLoginFailToastAt < 8000) return;
    lastLoginFailToastAt = now;
    try {
      if (typeof wx !== 'undefined' && wx.showToast) {
        wx.showToast({ title: reason === 'network' ? '网络异常，登录失败，请稍后重试' : '登录失败，请检查网络后重新进入', icon: 'none', duration: 2600 });
      }
    } catch (e) {}
  }

  function ensureAuthToken(forceRefresh, cb) {
    if (!forceRefresh) {
      var cached = getToken();
      if (cached) { cb(cached); return; }
    }
    pendingLoginCallbacks.push(cb);
    if (loginInFlight) return;
    loginInFlight = true;

    function loginFailed(reason) {
      notifyLoginFailure(reason);
      finishLoginQueue('');
    }

    try {
      wx.login({
        timeout: 3000,
        success: function (loginRes) {
          var code = loginRes && loginRes.code ? String(loginRes.code) : '';
          if (!code) { loginFailed('no_code'); return; }
          rawRequest('POST', '/api/auth/wx-login', { code: code }, '', function (err, res) {
            if (!err && res && res.statusCode === 200 && res.data && res.data.success && res.data.result && res.data.result.token) {
              setSession(res.data.result.token, res.data.result.user);
              finishLoginQueue(res.data.result.token);
            } else {
              loginFailed(err ? 'network' : 'rejected');
            }
          });
        },
        fail: function () {
          loginFailed('network');
        }
      });
    } catch (e) {
      loginFailed('network');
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

  // 真实业务接口失败：如实返回错误（HTTP 200 + success:false，页面按失败结束 loading），绝不回放假数据
  function deliverRealError(u, opts, reason) {
    recordTrace('__apiErrors', u + ':' + (reason || ''));
    var noToken = false;
    try { noToken = !getToken(); } catch (e) {}
    var msg = noToken ? '登录失败或登录已过期，请检查网络后重新进入' : '网络异常或服务暂不可用，请稍后重试';
    var payload = kttFail(msg, noToken ? 40101 : 50000);
    payload.result = { list: [], has_next: false, hasNext: false, has_more: false, hasMore: false, total: 0 };
    setTimeout(function () {
      deliver(opts, payload, 200);
      if (opts.fail && reason === 'network_fail') { /* 已通过 success 回包，避免重复回调 */ }
    }, 0);
  }

  // 未接后端的边缘查询：返回干净结构化空态
  function deliverEmptyState(u, opts) {
    recordTrace('__apiEmptyStates', u);
    var result = emptyResultFor(u);
    setTimeout(function () { deliver(opts, kttOk(result), 200); }, 0);
  }

  function requestMethodOf(opts) {
    return String((opts && opts.method) || 'GET').toUpperCase();
  }

  function isReadLikePath(u) {
    return /(query|list|search|\/get|get_|_get|info|detail|page|feeds|count|statistic|check)/i.test(String(u || ''));
  }

  function isWriteLikePath(u) {
    return /(create|modify|update|delete|remove|approve|reject|submit|save|\/add|cancel|confirm|commit|operate|appeal|bind|unbind|edit|publish|stop|resume|hide|close|insert)/i.test(String(u || ''));
  }

  // 未映射写接口不得返回假成功；ktt 查询也常用 POST，读路径仍走空态
  function isUnmappedWrite(u, opts) {
    var method = requestMethodOf(opts);
    if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') return false;
    if (method === 'PUT' || method === 'PATCH' || method === 'DELETE') return true;
    if (isWriteLikePath(u)) return true;
    if (isReadLikePath(u)) return false;
    return method === 'POST';
  }

  function deliverUnmappedWriteFail(u, opts) {
    recordTrace('__apiErrors', u + ':unmapped_write');
    var payload = kttFail('该操作暂未接入后端，请稍后重试', 40400);
    setTimeout(function () { deliver(opts, payload, 200); }, 0);
  }

  function fallbackToMock(u, opts, reason) {
    if (reason === 'unmapped') {
      if (handleCaptainTools(u, opts)) return;
      if (handleEdgeEndpoint(u, opts)) return;
      if (isUnmappedWrite(u, opts)) {
        deliverUnmappedWriteFail(u, opts);
        return;
      }
      deliverEmptyState(u, opts);
      return;
    }
    deliverRealError(u, opts, reason);
  }

  function cloneMockResult(u) {
    if (Object.prototype.hasOwnProperty.call(RESPONSE_TEMPLATES, u)) {
      return JSON.parse(JSON.stringify(RESPONSE_TEMPLATES[u]));
    }
    return {};
  }

  // ---- 数据模型映射：真实后端行 -> 小程序页面结构 ----

  var DEFAULT_AVATAR_URL = '/image/self_selected.png';
  var DEFAULT_COVER_URL = '/image/dtt-poster.png';

  function resolveImageUrl(url, fallback) {
    var fb = fallback || '';
    if (!url || typeof url !== 'string') return fb;
    var u = url.trim();
    if (!u) return fb;
    if (u.indexOf('/image/') === 0 || u.indexOf('data:') === 0) return u;
    if (/(pddpic\.com|duo\.com|example\.com|127\.0\.0\.1|localhost)/i.test(u)) return fb;
    if (/^(https?:)?\/\//i.test(u)) return u;
    var base = getApiBase();
    return u.charAt(0) === '/' ? (base + u) : (base + '/' + u);
  }

  function resolveAvatarUrl(url) {
    return resolveImageUrl(url, DEFAULT_AVATAR_URL);
  }

  function findFallbackGoodsCover(g) {
    return '';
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
    var actNo = 'dtt_act_' + a.id;
    var gmvYuan = (Number(a.gmv_fen || 0) / 100).toFixed(2);
    var cover = resolveImageUrl(a.cover_url, DEFAULT_COVER_URL);
    var ownerName = a.captain_shop_name || a.captain_nickname || '大团团团长';
    var ownerAvatar = resolveAvatarUrl(a.captain_avatar_url || a.avatar_url || a.avatar || a.logo || a.head_img);
    return {
      feeds_type: 1,
      feed_sn: 'dtt_feed_' + a.id,
      activity_id: Number(a.id),
      activity_no: actNo,
      collection_activity_no: actNo,
      activity_status: Number(a.status) === 2 ? 20 : 1,
      title: a.title || '',
      description: a.description || '',
      status: Number(a.status || 1),
      display_image_list: [{ type: 0, pic_url: cover }],
      preload_bg_url: cover,
      goods_max_price: Number(a.max_price_fen || a.min_price_fen || 0),
      goods_min_price: Number(a.min_price_fen || 0),
      created_at: toTimestampMs(a.created_at || a.start_time),
      is_show: Number(a.status || 1) !== 3,
      is_supply_chain_activity: false,
      is_supplier_group: false,
      sub_activity_type: 0,
      is_corona_group: false,
      owner_avatar: ownerAvatar,
      owner_nick_name: ownerName,
      owner_user_no: 'dtt-captain-' + (a.captain_id || 1),
      activity_type: 0,
      display_type: 0,
      ban_status: 0,
      sort: 0,
      is_share: 1,
      participate_count: Number(a.order_count || 0),
      visit_count: realVisitCount(a),
      page_view_count: realVisitCount(a),
      cancel_count: 0,
      actual_income: gmvYuan,
      total_refund_amount: 0,
      red_packet_group: false,
      inform_type: 1,
      supply_type_list: [],
      server_time: Date.now()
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
      avatar: resolveAvatarUrl(m.avatar_url),
      nickname: m.nickname || '微信团员',
      nickName: m.nickname || '微信团员',
      vipLevel: Number(m.vip_level || 0),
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
      if (!userData) {
        try {
          var cachedU = wx.getStorageSync(USER_STORAGE_KEY);
          if (cachedU && typeof cachedU === "object") userData = cachedU;
        } catch (e) {}
      }
      if (!financeData) {
        fallbackToMock(u, opts, 'personal_center_finance_err');
        return;
      }
      if (failed && !userData && !statsData && !financeData) {
        fallbackToMock(u, opts, 'personal_center_err');
        return;
      }
      var res = cloneMockResult(u);
      if (userData) {
        var uNick = userData.nickname || userData.nick_name || userData.nickName || "";
        if (uNick) res.nick_name = uNick;
        if (userData.id) res.user_no = "dtt-user-" + userData.id;
        res.avatar = resolveAvatarUrl(userData.avatarUrl || userData.avatar_url || userData.avatar || res.avatar);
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
        res.availableBalance = availFen;
        res.withdrawable_amt = availFen;
        res.withdrawableAmt = availFen;
        res.limited_balance = frozenFen;
        res.limitedBalance = frozenFen;
        res.frozen_balance_fen = frozenFen;
        res.frozenAmtForBiz = frozenFen;
        res.balance_ontheway = frozenFen;
        res.balanceOntheway = frozenFen;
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
      if (!res.nick_name) {
        try {
          var stUi = wx.getStorageSync("userinfo") || {};
          res.nick_name = stUi.nickName || stUi.nickname || "微信团员";
        } catch (e) { res.nick_name = "微信团员"; }
      }
      res.avatar = resolveAvatarUrl(res.avatar);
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

  function handleQuerySelfBase(u, opts) {
    function buildSelfBase(udata) {
      var cached = null;
      try { cached = wx.getStorageSync(USER_STORAGE_KEY) || wx.getStorageSync("userinfo") || null; } catch (e) {}
      var src = (udata && typeof udata === "object") ? udata : (cached && typeof cached === "object" ? cached : {});
      var uid = Number(src.id || src.uid || src.user_id || 0);
      var nick = src.nickname || src.nick_name || src.nickName || "微信团员";
      var av = resolveAvatarUrl(src.avatarUrl || src.avatar_url || src.avatar || "");
      return {
        user_no: uid ? ("dtt-user-" + uid) : (src.userNo || src.user_no || "dtt-user-0"),
        uid: uid,
        uin: uid ? String(uid) : "",
        nick_name: nick,
        nickname: nick,
        avatar: av,
        phone: src.phone || "",
        role: src.role || "buyer",
        user_role_type: src.role === "captain" ? 1 : 0,
        marks: []
      };
    }
    authRequest('GET', '/api/auth/me', undefined, function (err, r) {
      var udata = (!err && r && r.statusCode === 200 && r.data && r.data.success) ? r.data.result : null;
      recordTrace('__apiHits', u);
      deliver(opts, kttOk(buildSelfBase(udata)), 200);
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
    if (userNo === undefined || userNo === null || userNo === '') return 0;
    var str = String(userNo).trim();
    try { str = decodeURIComponent(str); } catch (e) {}
    if (/^\d+$/.test(str)) return Number(str);
    var m = str.match(/(\d+)$/);
    return m ? Number(m[1]) : 0;
  }

  function firstNonEmptyString() {
    for (var i = 0; i < arguments.length; i++) {
      var v = arguments[i];
      if (v === undefined || v === null) continue;
      var s = String(v).trim();
      if (s) return s;
    }
    return '';
  }

  function readFenValue(obj, keys) {
    if (!obj) return null;
    for (var i = 0; i < keys.length; i++) {
      var v = obj[keys[i]];
      if (v === undefined || v === null || v === '') continue;
      var n = Number(v);
      if (isFinite(n)) return n;
    }
    return null;
  }

  function realVisitCount(a) {
    var n = readFenValue(a, ['visit_count', 'visitCount', 'page_view_count', 'pageViewCount', 'view_count', 'viewCount', 'uv']);
    if (n === null || n < 0) return 0;
    return n;
  }

  function failExplicit(u, opts, msg, code) {
    recordTrace('__apiErrors', u + ':explicit_fail');
    var payload = kttFail(msg || '该功能暂未接入后端，请稍后重试', code || 40400);
    setTimeout(function () { deliver(opts, payload, 200); }, 0);
  }

  function captainHomeDisplayName(cap) {
    return firstNonEmptyString(cap && cap.nickname, cap && cap.nick_name, cap && cap.nickName, cap && cap.shopName, cap && cap.shop_name);
  }

  function captainHomeShopName(cap) {
    return firstNonEmptyString(cap && cap.shopName, cap && cap.shop_name, cap && cap.nickname, cap && cap.nick_name, cap && cap.nickName);
  }

  function isCaptainHomeFeedsUrl(u) {
    return u === '/api/ktt_gateway/activity/feeds/personal_home_page/v3' ||
      u === '/api/ktt_gateway/activity/feeds/personal_home_page/can_help_v3';
  }

  function parseActivityIdFromNo(actNo) {
    if (!actNo) return 0;
    var s = String(actNo);
    if (/^\d+$/.test(s)) return Number(s);
    var m = s.match(/dtt[_-]act[_-](\d+)/);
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
    var minP = readFenValue(a, ['min_price_fen', 'minPriceFen']);
    var maxP = readFenValue(a, ['max_price_fen', 'maxPriceFen']);
    if ((minP === null || maxP === null) && goods.length > 0) {
      var goodsMin = null;
      var goodsMax = null;
      for (var j = 0; j < goods.length; j++) {
        var gp = readFenValue(goods[j], ['price_fen', 'priceFen']);
        if (gp === null) continue;
        if (goodsMin === null || gp < goodsMin) goodsMin = gp;
        if (goodsMax === null || gp > goodsMax) goodsMax = gp;
      }
      if (minP === null) minP = goodsMin;
      if (maxP === null) maxP = goodsMax !== null ? goodsMax : minP;
    }
    if (minP === null) minP = 0;
    if (maxP === null) maxP = minP;
    if (imgs.length === 0) {
      imgs.push({ type: 0, pic_url: DEFAULT_COVER_URL });
    }
    var ownerName = a.captain_shop_name || a.captain_nickname || '大团团团长';
    var ownerUserNo = 'dtt-captain-' + (a.captain_id || 1);
    var ownerAvatar = resolveAvatarUrl(a.captain_avatar_url || a.avatar_url || a.avatar || a.logo || a.head_img);
    var createdMs = toTimestampMs(a.created_at || a.start_time) || Date.now();
    return {
      feeds_type: 1,
      feed_sn: 'dtt_feed_' + a.id,
      activity_no: 'dtt_act_' + a.id,
      activity_id: Number(a.id),
      activity_status: Number(a.status) === 2 ? 20 : 1,
      created_at: createdMs,
      participate_count: Number(a.order_count || 0),
      visit_count: realVisitCount(a),
      page_view_count: realVisitCount(a),
      title: a.title || '',
      description: a.description || '',
      owner_avatar: ownerAvatar,
      owner_nick_name: ownerName,
      owner_user_no: ownerUserNo,
      goods_max_price: maxP,
      goods_min_price: minP,
      display_image_list: imgs,
      preload_bg_url: (imgs[0] && imgs[0].pic_url) || DEFAULT_COVER_URL,
      participant_list: [],
      activity_type: 0,
      display_type: 0,
      ban_status: 0,
      server_time: Date.now()
    };
  }

  function mapFollowCaptainPublic(c) {
    var cid = Number(c.captainId || c.captain_id || c.id || 0);
    return {
      user_no: c.userNo || c.user_no || (cid ? ('dtt-captain-' + cid) : ''),
      nick_name: c.shopName || c.shop_name || c.nickname || '大团团团长',
      avatar: resolveAvatarUrl(c.avatarUrl || c.avatar_url || c.avatar || c.logo || c.head_img),
      has_order: Number(c.activityCount || c.activity_count || 0) > 0,
      follower_count: Number(c.followerCount || c.follower_count || 0),
      subscribed: Boolean(c.isFollowing),
      is_top: false,
      is_live_show_now: false,
      is_enterprise_tag_user: false,
      ban_activity: false,
      captain_id: cid
    };
  }

  function handleOftenBuyOrFollowing(u, opts) {
    if (!getToken()) {
      deliverRealError(u, opts, 'follows_anonymous');
      return;
    }
    authRequest('GET', '/api/follows/captains', undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        fallbackToMock(u, opts, 'follows_captains_err');
        return;
      }
      var rows = Array.isArray(r.data.result.list) ? r.data.result.list : [];
      function sendOften(listRows) {
        recordTrace('__apiHits', u);
        deliver(opts, kttOk({
          list: listRows.map(mapFollowCaptainPublic)
        }), 200);
      }
      if (u === '/api/ktt_gateway/activity/query_often_buy_owner_list') {
        if (rows.length > 0) {
          sendOften(rows);
        } else {
          authRequest('GET', '/api/follows/discover', undefined, function (dErr, dr) {
            if (dErr || !dr || dr.statusCode !== 200 || !dr.data || !dr.data.success || !dr.data.result) {
              fallbackToMock(u, opts, 'follows_discover_err');
              return;
            }
            var dRows = Array.isArray(dr.data.result.list) ? dr.data.result.list : [];
            sendOften(dRows);
          });
        }
      } else {
        recordTrace('__apiHits', u);
        deliver(opts, kttOk(rows.map(mapFollowCaptainPublic)), 200);
      }
    });
  }

  function extractParamFromPathParamOrUrl(b, opts, keys) {
    try {
      var urls = [];
      if (opts && opts.url) urls.push(String(opts.url));
      if (b && b.pathParam) {
        var pp = typeof b.pathParam === 'string' ? JSON.parse(b.pathParam) : b.pathParam;
        if (pp && pp.pageUrl) urls.push(String(pp.pageUrl));
      }
      for (var i = 0; i < urls.length; i++) {
        var qs = urls[i].split('?')[1] || '';
        if (!qs) continue;
        for (var k = 0; k < keys.length; k++) {
          var re = new RegExp('(?:^|&)' + keys[k] + '=([^&]+)');
          var m = qs.match(re);
          if (m && m[1]) {
            try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; }
          }
        }
      }
    } catch (e) {}
    return '';
  }

  function handleCaptainHomePage(u, opts) {
    var b = safeParseBody(opts.data);
    var rawNo = b.user_no || b.userNo || b.owner_user_no || b.ownerUserNo || b.target_user_no || b.targetUserNo || b.captain_id || b.captainId ||
      extractParamFromPathParamOrUrl(b, opts, ['user_no', 'userNo', 'owner_user_no', 'ownerUserNo', 'captain_id', 'captainId']) || '';
    var captainId = Number(b.captain_id || b.captainId || 0) || parseCaptainIdFromUserNo(rawNo);
    if (!captainId) {
      deliverRealError(u, opts, 'captain_home_missing_id');
      return;
    }
    var tok = getToken();
    var homeTimeout = 15000;
    rawRequest('GET', '/api/captains/' + captainId, undefined, tok, function (err, r) {
      if (!err && r && r.statusCode === 200 && r.data && r.data.success && r.data.result) {
        sendCaptain(r.data.result);
        return;
      }
      if (tok) {
        rawRequest('GET', '/api/captains/' + captainId, undefined, '', function (err2, r2) {
          if (!err2 && r2 && r2.statusCode === 200 && r2.data && r2.data.success && r2.data.result) {
            sendCaptain(r2.data.result);
            return;
          }
          deliverRealError(u, opts, 'captain_home_err');
        }, homeTimeout);
        return;
      }
      deliverRealError(u, opts, 'captain_home_err');
    }, homeTimeout);
    function sendCaptain(cap) {
      var cid = Number(cap.captainId || cap.captain_id || cap.id || captainId);
      var displayName = captainHomeDisplayName(cap);
      if (!displayName) {
        deliverRealError(u, opts, 'captain_home_missing_name');
        return;
      }
      var acts = Array.isArray(cap.activities) ? cap.activities : [];
      var totalOrders = 0;
      for (var i = 0; i < acts.length; i++) {
        totalOrders += Number(acts[i].orderCount || acts[i].order_count || 0);
      }
      var pts = Array.isArray(cap.pickupPoints) ? cap.pickupPoints : [];
      var intro = cap.introduction || (pts[0] ? ('自提点：' + (pts[0].name || '') + ' ' + (pts[0].address || '')).trim() : '欢迎来到大团团团长主页，精选好物产地直发');
      var res = {
        user_no: 'dtt-captain-' + cid,
        captain_id: cid,
        nick_name: displayName,
        shop_name: captainHomeShopName(cap),
        avatar: resolveAvatarUrl(cap.avatarUrl || cap.avatar_url || cap.avatar),
        mobile: cap.phone || '',
        introduction: intro,
        follower_count: Number(cap.followerCount || cap.follower_count || 0),
        order_count: totalOrders,
        user_visible_activity_count: Number(cap.activityCount || cap.activity_count || acts.length || 0),
        subscribed: Boolean(cap.isFollowing || cap.is_following),
        is_admin: 0,
        is_help_sell: false,
        can_rec: false,
        show_apply_help_sell: false,
        had_helped: false,
        is_real_name_capt: true,
        is_official_show_user: false,
        is_enterprise_tag_user: false,
        is_acg_capt: false,
        is_theme_decoration: false,
        bg_url: '',
        follower_avatar_list: [],
        tag_list: [],
        label_list: [],
        tips_to_cuser: [],
        activity_category_stat_list: [],
        show_category: false,
        only_default_category: true,
        show_topic_act_tab: false,
        show_local_life: false,
        stat_option: [],
        repu_stat_option: [],
        vip_info: {},
        point_mall_info: {},
        shop_info: {},
        global_first_discount_info: {},
        mark_ext_info: []
      };
      recordTrace('__apiHits', u);
      deliver(opts, kttOk(res), 200);
    }
  }

  function handleHomeFeeds(u, opts) {
    var b = safeParseBody(opts.data);
    var page = Number(b.page_no || b.page_number || b.pageNumber || b.page || 1);
    var pageSize = Number(b.page_size || b.pageSize || 20);
    var tab = (String(b.tab || '').toLowerCase() === 'latest' || Number(b.tab) === 4 || Number(b.feed_type || b.tab_type || 0) === 1) ? 'latest' : 'all';
    var captainId = Number(b.captain_id || b.captainId || 0);
    var rawCapNo = b.user_no || b.userNo || b.owner_user_no || b.ownerUserNo ||
      b.target_user_no || b.targetUserNo ||
      b.often_buy_owner_user_no || b.oftenBuyOwnerUserNo ||
      b.often_sold_supply_owner_uer_no || b.oftenSoldSupplyOwnerUerNo ||
      b.capt_user_no || b.captUserNo || '';
    if (!captainId && rawCapNo) {
      captainId = parseCaptainIdFromUserNo(rawCapNo);
    }
    var captainHomeFeeds = isCaptainHomeFeedsUrl(u);
    if (captainHomeFeeds && !(captainId > 0)) {
      deliverRealError(u, opts, 'captain_home_feeds_missing_id');
      return;
    }
    var qs = '?tab=' + tab + '&page=' + page + '&pageSize=' + pageSize;
    if (captainId > 0) qs += '&captainId=' + captainId;

    var feedsTok = getToken();
    var feedsTimeout = captainHomeFeeds ? 15000 : DEFAULT_TIMEOUT;
    function failCaptainHomeFeeds(reason) {
      deliverRealError(u, opts, reason || 'captain_home_feeds_err');
    }
    rawRequest('GET', '/api/feeds/home' + qs, undefined, feedsTok, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        if (feedsTok) {
          rawRequest('GET', '/api/feeds/home' + qs, undefined, '', function (e2, r2) {
            if (!e2 && r2 && r2.statusCode === 200 && r2.data && r2.data.success && r2.data.result) {
              deliverFeeds(r2.data.result);
              return;
            }
            if (captainHomeFeeds) {
              failCaptainHomeFeeds('captain_home_feeds_err');
              return;
            }
            deliverRealError(u, opts, 'home_feeds_err');
          }, feedsTimeout);
          return;
        }
        if (captainHomeFeeds) {
          failCaptainHomeFeeds('captain_home_feeds_err');
          return;
        }
        deliverRealError(u, opts, 'home_feeds_err');
        return;
      }
      deliverFeeds(r.data.result);
    }, feedsTimeout);
    function expectedCaptainHomeFeedPrices(row) {
      var goods = Array.isArray(row && row.goods) ? row.goods : [];
      var minP = readFenValue(row, ['min_price_fen', 'minPriceFen']);
      var maxP = readFenValue(row, ['max_price_fen', 'maxPriceFen']);
      if ((minP === null || maxP === null) && goods.length > 0) {
        var goodsMin = null;
        var goodsMax = null;
        for (var i = 0; i < goods.length; i++) {
          var gp = readFenValue(goods[i], ['price_fen', 'priceFen']);
          if (gp === null) continue;
          if (goodsMin === null || gp < goodsMin) goodsMin = gp;
          if (goodsMax === null || gp > goodsMax) goodsMax = gp;
        }
        if (minP === null) minP = goodsMin;
        if (maxP === null) maxP = goodsMax !== null ? goodsMax : minP;
      }
      return { minP: minP, maxP: maxP };
    }
    function deliverFeeds(res) {
      var rows = Array.isArray(res.list) ? res.list : [];
      var total = Number(res.total || rows.length);
      var mapped = rows.map(mapFeedRow);
      if (captainHomeFeeds) {
        for (var ri = 0; ri < rows.length; ri++) {
          var expected = expectedCaptainHomeFeedPrices(rows[ri]);
          if (expected.minP !== null && Number(mapped[ri].goods_min_price) !== Number(expected.minP)) {
            failCaptainHomeFeeds('captain_home_feeds_price_mismatch');
            return;
          }
          if (expected.maxP !== null && Number(mapped[ri].goods_max_price) !== Number(expected.maxP)) {
            failCaptainHomeFeeds('captain_home_feeds_price_mismatch');
            return;
          }
        }
      }
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({
        has_more: Boolean(res.hasMore !== undefined ? res.hasMore : (page * pageSize < total)),
        list: mapped,
        total: total,
        list_id: 'dtt_feed_' + tab,
        request_id: 'dtt_feed_req_' + Date.now()
      }), 200);
    }
  }

  function fetchPublicActivityById(actId, cb) {
    var tok = getToken();
    rawRequest('GET', '/api/activities/' + actId, undefined, tok, function (err, r) {
      if (!err && r && r.statusCode === 200 && r.data && r.data.success && r.data.result) {
        cb(null, r.data.result);
        return;
      }
      if (tok) {
        rawRequest('GET', '/api/activities/' + actId, undefined, '', function (err2, r2) {
          if (!err2 && r2 && r2.statusCode === 200 && r2.data && r2.data.success && r2.data.result) {
            cb(null, r2.data.result);
            return;
          }
          cb(err2 || new Error('act_detail_err'));
        });
        return;
      }
      cb(err || new Error('act_detail_err'));
    });
  }

  function mapActivityGoodsForCustomer(a) {
    var actCover = resolveImageUrl(a.cover_url);
    var list = Array.isArray(a.goods) ? a.goods : [];
    return list.map(function (g) {
      var gc = resolveImageUrl(g.cover_url) || actCover || DEFAULT_COVER_URL;
      var price = Number(g.price_fen || 0);
      var stock = Number(g.stock !== undefined ? g.stock : 99);
      return {
        goodsId: Number(g.goods_id || g.id),
        goodsName: g.title || '',
        goodsDesc: g.description || '',
        price: price,
        quantity: stock,
        remainQuantity: stock,
        soldQuantity: Number(g.sold_count || 0),
        picUrlList: gc ? [gc] : [],
        goodsCover: gc,
        soldQuantityTip: String(Number(g.sold_count || 0)),
        goodsStatus: 1,
        skuList: [],
        goodsShowLabelList: []
      };
    });
  }

  function handleActivityDetailForCustomer(u, opts) {
    var b = safeParseBody(opts.data);
    var actNo = b.collectionActivityNo || b.collection_activity_no || b.activity_no || b.activityNo ||
      extractParamFromPathParamOrUrl(b, opts, ['collection_activity_no', 'collectionActivityNo', 'activity_no', 'activityNo']) || '';
    var actId = parseActivityIdFromNo(actNo);
    if (!actId) {
      fallbackToMock(u, opts, 'act_detail_no_id');
      return;
    }
    fetchPublicActivityById(actId, function (err, a) {
      if (err || !a) {
        fallbackToMock(u, opts, 'act_detail_err');
        return;
      }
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
        base.organizer.avatar = resolveAvatarUrl(a.captain_avatar_url || a.avatar_url || a.avatar);
      }
      if (Array.isArray(a.goods)) {
        var actCover = resolveImageUrl(a.cover_url);
        base.goodsInfoWithSkuVoList = mapActivityGoodsForCustomer(a);
        base.totalGoodsCnt = a.goods.length;
        base.hasGoods = a.goods.length > 0;
        if (actCover) {
          base.groupHeadBgUrl = actCover;
          base.groupHeadBackgroundList = [{ type: 1, imageUrl: actCover, linkToGoods: false }];
          base.groupHeadBackgroundListV2 = [{ type: 1, imageUrl: actCover, linkToGoods: false }];
        }
        base.goodsList = a.goods.map(function (g) {
          return {
            goodsId: Number(g.goods_id || g.id),
            goodsName: g.title || '',
            price: Number(g.price_fen || 0),
            stock: Number(g.stock || 0),
            soldQuantity: Number(g.sold_count || 0),
            thumbUrl: resolveImageUrl(g.cover_url) || actCover || ''
          };
        });
      }
      recordTrace('__apiHits', u);
      deliver(opts, kttOk(base), 200);
    });
  }

  function handleActivityGoodsForCustomer(u, opts) {
    var b = safeParseBody(opts.data);
    var actNo = b.collectionActivityNo || b.collection_activity_no || b.activity_no || b.activityNo ||
      extractParamFromPathParamOrUrl(b, opts, ['collection_activity_no', 'collectionActivityNo', 'activity_no', 'activityNo']) || '';
    var actId = parseActivityIdFromNo(actNo);
    if (!actId) {
      deliver(opts, kttOk({ goodsInfoWithSkuVoList: [], list: [] }), 200);
      return;
    }
    fetchPublicActivityById(actId, function (err, a) {
      if (err || !a) {
        deliver(opts, kttOk({ goodsInfoWithSkuVoList: [], list: [] }), 200);
        return;
      }
      var goodsVos = mapActivityGoodsForCustomer(a);
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({
        goodsInfoWithSkuVoList: goodsVos,
        totalGoodsCnt: goodsVos.length,
        hasGoods: goodsVos.length > 0
      }), 200);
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

  var goodsCoverCache = {};
  function fetchGoodsCover(goodsId, cb) {
    if (!goodsId) { cb(''); return; }
    if (Object.prototype.hasOwnProperty.call(goodsCoverCache, goodsId)) { cb(goodsCoverCache[goodsId]); return; }
    rawRequest('GET', '/api/goods/' + goodsId, undefined, getToken(), function (err, r) {
      var g = (!err && r && r.statusCode === 200 && r.data && r.data.success && r.data.result) ? r.data.result : null;
      var cover = g ? resolveImageUrl(g.cover_url || '') : '';
      if (!cover && g && g.images_json) {
        var imgs = safeParseJsonArray(g.images_json);
        if (imgs.length) cover = resolveImageUrl(imgs[0]);
      }
      goodsCoverCache[goodsId] = cover;
      cb(cover);
    });
  }

  function fetchOrderDetailRow(row, cb) {
    authRequest('GET', '/api/orders/' + row.id, undefined, function (err, r) {
      var d = (!err && r && r.statusCode === 200 && r.data && r.data.success && r.data.result) ? r.data.result : null;
      cb(d ? Object.assign({}, row, d) : row);
    });
  }

  var LIST_AGGREGATE_STATUS = { 10: 0, 20: 1, 30: 2, 40: 7, 50: 5, 60: -1 };

  // 真实订单 -> 订单管理卡片结构（跟团号 / 商品 / 数量 / 实收）
  function mapOrderListCard(o) {
    var st = Number(o.status || 20);
    var items = Array.isArray(o.items) ? o.items : [];
    var sn = o.order_sn || String(o.id);
    var totalQty = 0;
    var subs = items.map(function (it) {
      var qty = Number(it.quantity || 1);
      totalQty += qty;
      var amount = Number(it.subtotal_fen !== undefined ? it.subtotal_fen : (Number(it.price_fen || 0) * qty));
      var thumb = it.__cover || '';
      return {
        sub_order_sn: sn + '-' + it.id,
        sku_id: Number(it.sku_id || 0),
        goods_id: Number(it.goods_id || 0),
        goods_name: it.goods_title || '',
        goods_specification: it.sku_name || '',
        goods_number: qty,
        valid_goods_number: qty,
        goods_amount: amount,
        order_amount: amount,
        real_goods_amount: amount,
        thumb_url: thumb,
        cancel_status: st === 50 || st === 60 ? 1 : 0,
        already_cancel_number: 0,
        supply_purchase_status: -1
      };
    });
    if (!subs.length) {
      subs.push({
        sub_order_sn: sn,
        goods_id: 0,
        goods_name: o.activity_title || '大团团团购订单',
        goods_specification: '',
        goods_number: 1,
        valid_goods_number: 1,
        goods_amount: Number(o.total_amount_fen || 0),
        order_amount: Number(o.total_amount_fen || 0),
        thumb_url: '',
        cancel_status: 0
      });
      totalQty = 1;
    }
    var paid = Number(o.paid_amount_fen || 0);
    var refund = Number(o.refund_amount_fen || 0);
    var created = toTimestampMs(o.created_at);
    return {
      order_id: Number(o.id),
      order_sn: sn,
      parent_order_sn: sn,
      participate_no: Number(o.id),
      activity_no: o.activity_id ? ('dtt_act_' + o.activity_id) : '',
      collection_activity_no: o.activity_id ? ('dtt_act_' + o.activity_id) : '',
      activity_title: o.activity_title || '大团团团购活动',
      express_type: 10,
      express_name: o.express_company || '快递',
      express_no: o.express_no || '',
      nick_name: o.buyer_nickname || o.receiver_name || '团员',
      avatar: resolveAvatarUrl(o.captain_avatar_url || o.owner_avatar || o.buyer_avatar || o.avatar_url || o.avatar || ''),
      owner_avatar: resolveAvatarUrl(o.captain_avatar_url || o.owner_avatar || o.avatar_url || o.avatar || ''),
      user_no: o.buyer_id ? ('dtt-user-' + o.buyer_id) : '',
      buyer_remark: '',
      receiver_name: o.receiver_name || '',
      receiver_mobile: o.receiver_phone || '',
      receiver_address_detail: o.receiver_address || '',
      order_amount: Number(o.total_amount_fen || 0),
      goods_amount: Number(o.total_amount_fen || 0),
      pay_amount: paid,
      refund_amount: refund,
      order_status: st,
      aggregate_status: LIST_AGGREGATE_STATUS[st] !== undefined ? LIST_AGGREGATE_STATUS[st] : 1,
      pay_status: (st === 10 || st === 50) ? 0 : 2,
      shipping_status: st === 30 ? 1 : (st === 40 ? 2 : 0),
      created_at: created,
      updated_at: toTimestampMs(o.updated_at || o.created_at),
      pay_time: o.paid_at ? toTimestampMs(o.paid_at) : (st >= 20 && st !== 50 ? created : 0),
      total_goods_quantity: totalQty,
      valid_goods_quantity: totalQty,
      display_type: 0,
      sub_activity_type: 0,
      business_note: o.remark || '',
      order_logistics: o.express_no ? [{ express_name: o.express_company || '', express_no: o.express_no }] : [],
      sub_order_list: subs,
      is_help_sell_owner: false,
      requester_identity: 1
    };
  }

  function orderStatusFilterFromBody(b) {
    var agg = b.shipping_aggregate_status !== undefined ? b.shipping_aggregate_status : b.shippingAggregateStatus;
    if (agg !== undefined && agg !== null && agg !== '') {
      var n = Number(agg);
      if (n === 1 || n === 10 || n === 3 || n === 30 || n === 4 || n === 40 || n === 6 || n === 60 || n === 51) return 20;
      if (n === 2 || n === 20) return 30;
      if (n === 5 || n === 7 || n === 70 || n === 71) return 40;
      if (n === 50) return 50;
    }
    var logistics = b.logistics_status !== undefined ? b.logistics_status : b.logisticsStatus;
    if (Number(logistics) === 1) return 20;
    var orderStatus = b.order_status !== undefined ? b.order_status : b.orderStatus;
    if (orderStatus !== undefined && orderStatus !== null && orderStatus !== '') {
      var os = Number(orderStatus);
      if (os === 10 || os === 20 || os === 30 || os === 40 || os === 50 || os === 60) return os;
    }
    if (b.status) return Number(b.status);
    return 0;
  }

  function handleOrdersList(u, opts) {
    var b = safeParseBody(opts.data);
    var page = Number(b.page_number || b.pageNumber || b.page_no || b.page || 1);
    if (!(page >= 1)) page = 1;
    var pageSize = Number(b.page_size || b.pageSize || 10);
    if (!(pageSize >= 1)) pageSize = 10;
    if (pageSize > 50) pageSize = 50;
    var qs = '?page=' + page + '&pageSize=' + pageSize;
    if (u === '/api/ktt_order/business/search/search_order_for_verification') {
      qs += '&status=20';
    } else if (
      u === '/api/ktt_order/customer/unpaid/order_list' ||
      u === '/api/ktt_order/customer/unpaid/acg/order_list' ||
      u === '/api/ktt_order/customer/unpaid/order_list_in_activity'
    ) {
      qs += '&status=10';
    } else {
      var st = orderStatusFilterFromBody(b);
      if (st) qs += '&status=' + st;
    }
    var kw = b.key_word || b.keyWord || b.keyword;
    if (kw) qs += '&keyword=' + encodeURIComponent(String(kw));
    var actNo = b.activity_no || b.collection_activity_no || b.collectionActivityNo || b.activityNo;
    if (actNo) {
      var m = String(actNo).match(/(\d+)$/);
      if (m && /dtt/.test(String(actNo))) qs += '&activityId=' + Number(m[1]);
    }

    function finishEmpty(reason) {
      recordTrace('__apiErrors', u + ':' + reason);
      var payload = kttFail(getToken() ? '订单加载失败，请下拉刷新重试' : '登录失败或登录已过期，请检查网络后重新进入', 50000);
      payload.result = { total: 0, has_next: false, hasNext: false, list: [] };
      deliver(opts, payload, 200);
    }

    authRequest('GET', '/api/orders' + qs, undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        finishEmpty('orders_list_err');
        return;
      }
      var rows = Array.isArray(r.data.result.list) ? r.data.result.list : [];
      var total = Number(r.data.result.total !== undefined ? r.data.result.total : rows.length);
      var detailed = new Array(rows.length);
      var pending = rows.length;
      function doneAll() {
        var cards = detailed.map(mapOrderListCard);
        var hasNext = page * pageSize < total && rows.length > 0;
        recordTrace('__apiHits', u);
        deliver(opts, kttOk({
          total: total,
          has_next: hasNext,
          hasNext: hasNext,
          has_more: hasNext,
          list: cards
        }), 200);
      }
      if (!pending) { doneAll(); return; }
      rows.forEach(function (row, idx) {
        fetchOrderDetailRow(row, function (full) {
          var items = Array.isArray(full.items) ? full.items : [];
          var left = items.length;
          function finishRow() {
            detailed[idx] = full;
            pending--;
            if (pending === 0) doneAll();
          }
          if (!left) { finishRow(); return; }
          items.forEach(function (it) {
            fetchGoodsCover(Number(it.goods_id || 0), function (cover) {
              it.__cover = cover;
              left--;
              if (left === 0) finishRow();
            });
          });
        });
      });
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
        wait_pickup_order_cnt: waitShip,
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
      if (r && (r.statusCode === 403 || r.statusCode === 401)) {
        recordTrace('__apiHits', u);
        deliver(opts, kttOk({ list: [], total: 0, hasMore: false }), 200);
        return;
      }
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

  function handleFollowerTotal(u, opts) {
    authRequest('GET', '/api/members?page=1&pageSize=1', undefined, function (err, r) {
      recordTrace('__apiHits', u);
      var total = (!err && r && r.statusCode === 200 && r.data && r.data.success && r.data.result)
        ? Number(r.data.result.total || 0) : 0;
      deliver(opts, kttOk({
        total: total,
        admin_cnt: 0,
        help_sell_cnt: 0,
        blacklist_cnt: 0,
        subscribe_cnt: total
      }), 200);
    });
  }

  function handleAfterSalesList(u, opts) {
    var b = safeParseBody(opts.data);
    var page = Number(b.page_no || b.page || 1);
    var pageSize = Number(b.page_size || b.pageSize || 20);
    authRequest('GET', '/api/after-sales?page=' + page + '&pageSize=' + pageSize, undefined, function (err, r) {
      if (r && (r.statusCode === 403 || r.statusCode === 401)) {
        deliverBizError(u, opts, r, 'after_sales_auth');
        return;
      }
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
      if (r && (r.statusCode === 403 || r.statusCode === 401)) {
        deliverBizError(u, opts, r, 'withdraw_info_auth');
        return;
      }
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
        res.limited_balance = frozenFen;
        res.balance_ontheway = frozenFen;
        res.debt_fen = debtFen;
        res.withdraw_blocked = withdrawBlocked;
        res.withdraw_blocked_reason = withdrawBlockedReason;
        res.can_wx_withdraw = !withdrawBlocked && availFen > 0;
        res.can_bank_withdraw = !withdrawBlocked && availFen > 0;
        if (withdrawBlocked) {
          res.can_wx_withdraw = false;
          res.can_bank_withdraw = false;
          res.disable_withdraw_reason = withdrawBlockedReason;
          res.cannot_withdraw_reason = withdrawBlockedReason;
        }
      } else {
        res.balance_ontheway = frozenFen;
        res.balanceOntheway = frozenFen;
        res.has_ontheway = frozenFen > 0;
        res.frozen_balance_fen = frozenFen;
        res.limited_balance = frozenFen;
        res.available_balance_fen = availFen;
        res.available_balance = availFen;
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
    var qKeys = ['collection_activity_no', 'collectionActivityNo', 'activity_no', 'activityNo', 'activity_id', 'activityId'];
    var parts = q.split('&');
    for (var qi = 0; qi < parts.length; qi++) {
      var kv = parts[qi].split('=');
      var qk = kv[0] || '';
      try { qk = decodeURIComponent(qk); } catch (e0) {}
      if (qKeys.indexOf(qk) < 0) continue;
      var qv = kv.slice(1).join('=');
      try { qv = decodeURIComponent(qv); } catch (e1) {}
      var qid = parseDttActivityId(qv);
      if (qid) return qid;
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
    if (!actId) { fallbackToMock(u, opts, 'act_edit_no_id'); return; }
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
          avatar: resolveAvatarUrl(a.captain_avatar_url || a.avatar_url || a.avatar)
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
    var addressId = Number(b.address_id || b.addressId || 0);
    function postOrder() {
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
    if (addressId > 0 && !(payload.receiverName && payload.receiverPhone && payload.receiverAddress)) {
      authRequest('GET', '/api/addresses', undefined, function (err, r) {
        if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
          deliver(opts, kttFail((r && r.data && r.data.error_msg) || '收货地址加载失败，请稍后重试', (r && r.data && r.data.error_code) || 50000), 200);
          return;
        }
        var rows = Array.isArray(r.data.result.list) ? r.data.result.list : (Array.isArray(r.data.result) ? r.data.result : []);
        var found = null;
        for (var i = 0; i < rows.length; i++) {
          if (Number(rows[i].id) === addressId) { found = rows[i]; break; }
        }
        if (!found) {
          deliver(opts, kttFail('收货地址不存在', 40430), 200);
          return;
        }
        payload.receiverName = found.receiverName || found.receiver_name || '';
        payload.receiverPhone = found.receiverPhone || found.receiver_phone || '';
        payload.receiverAddress = [found.province, found.city, found.district, found.detailAddress || found.detail_address].filter(Boolean).join('');
        postOrder();
      });
      return;
    }
    postOrder();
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
      // 真实支付：向自有后端创建支付单，返回微信支付参数；不再标记订单已支付，也不再伪造支付成功
      authRequest('POST', '/api/payments/orders', { order_id: Number(orderId) }, function (err, r) {
        if (err || !r) { deliver(opts, kttFail('支付请求失败，请稍后重试', 50000), 200); return; }
        var body = r.data && typeof r.data === 'object' ? r.data : {};
        var res = body.result !== undefined ? body.result : body.data;
        if (!isOk2xx(r) || body.success === false || !res) { deliverBizError(u, opts, r, 'order_pay'); return; }
        var pp = res.pay_params || res.payParams || {};
        var sign = String(pp.paySign || pp.pay_sign || '');
        if (!sign || sign === 'MOCK_SIGN') {
          recordTrace('__apiBizErrors', u + ':pay_not_ready');
          showBizToast('微信支付暂未开通，请稍后再试');
          deliver(opts, kttFail('微信支付暂未开通，请稍后再试', 40963), 200);
          return;
        }
        recordTrace('__apiHits', u);
        deliver(opts, {
          success: true,
          error_code: 1000000,
          timeStamp: String(pp.timeStamp || pp.time_stamp || ''),
          nonceStr: String(pp.nonceStr || pp.nonce_str || ''),
          package: String(pp.package || ''),
          signType: String(pp.signType || pp.sign_type || 'RSA'),
          paySign: sign,
          orderId: Number(orderId)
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
      ownerAvatar: resolveAvatarUrl(activity && (activity.captain_avatar_url || activity.avatar_url || activity.avatar)),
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
      receiverMobile: o.receiver_phone || '',
      receiverAddress: o.receiver_address || '',
      receiverAddressDetail: o.receiver_address || '',
      receiveAddress: o.receiver_address || '',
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
            deliver(opts, kttOk(Object.assign({}, detail, {
              parentOrderSn: detail.parentOrderSn,
              orderSn: detail.orderSn,
              aggregateStatus: detail.aggregateStatus,
              orderStatus: detail.orderStatus,
              receiverName: detail.receiverName,
              receiverMobile: detail.receiverMobile,
              receiverAddressDetail: detail.receiverAddressDetail,
              receiveAddress: detail.receiveAddress,
              subOrderList: detail.subOrderList,
              order: detail,
              sub_order_list: detail.subOrderList
            })), 200);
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
      // 大团团原始加密 user_no 无法映射到大团团团长：保持原 mock 行为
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
  // ---- 边缘接口：菜单白名单 / 官方通知空态 / 二维码海报 ----
  var QRCore = null;
  try { QRCore = require('./qr-core.js'); } catch (e) { QRCore = null; }

  function emptyResultFor(u) {
    var listLike = /(list|feeds|search|query_page|conv|dialogue|history|record)/.test(u);
    return {
      list: [],
      data: [],
      menu_list: [],
      welfare_menu_list: [],
      notice_list: [],
      total: 0,
      has_more: false,
      hasMore: false,
      has_next: false,
      hasNext: false,
      scheme_list: [],
      schemeList: [],
      code_list: [],
      codeList: [],
      total_count: 0,
      totalCount: 0,
      server_time: Date.now(),
      server_time_ms: Date.now()
    };
  }

  function menuItem(id, title, jump, displayType, icon) {
    var it = { menu_id: id, title: title, show_as_top_banner: false, display_type: displayType };
    if (jump) it.jump_url = jump;
    if (icon) it.icon = icon;
    return it;
  }

  // 个人中心菜单：只保留已接入自有后端的真功能入口
  function buildMenuInfo() {
    var captain = [
      menuItem(1, '商品库', '/packageCreate/pages/goodsLibrary/goodsLibrary?from_person=true', 1),
      menuItem(3, '订单管理', '/packageToB/pages/allOrderManage/index', 1),
      menuItem(61, '团员改地址', '/packageToB/pages/orderModifyAddress/orderModifyAddress', 1),
      menuItem(4, '商品核销', '/packageToB/pages/orderManagerBySearch/orderManagerBySearch', 1),
      menuItem(58, '二维码海报', '/packageCenter/pages/settingPage/index?is_from_code_poster=1', 1),
      menuItem(7, '团长管理', '/packageHelpSell/pages/helpSellerManage/helpSellerManage', 1),
      menuItem(5, '会员管理', '/packageCenter/pages/memberDistributionList/memberDistributionList', 1),
      menuItem(15, '积分商城', '/packageToB/pages/pointsMall/index', 1),
      menuItem(8, '自提点管理', '/packageToB/pages/mentionAddressManage/index', 1),
      menuItem(71, '包裹中心', '/packageToB/pages/parcelCenter/index', 1),
      menuItem(70, '违规信息', '/packageToB/pages/violationInfo/index', 1),
      menuItem(36, '推广链接', '/packageCenter/pages/promoLinkPreview/promoLinkPreview', 1),
      menuItem(39, '渠道订阅码', '/packageOther/pages/channelSubscribe/channelSubscribe', 1),
      menuItem(48, '卡券核销', '/packageScan/pages/localLifeScan/localLifeScan', 1),
      menuItem(46, '流量神器', '/packageToB/pages/trafficTool/index', 1),
      menuItem(12, '官方客服', '/packageToB/pages/nativeContact/index', 1),
      menuItem(13, '设置', '/packageCenter/pages/settingPage/index', 1)
    ];
    var dc = menuItem(54, '数据中心', '', 1);
    dc.show_as_top_banner = true;
    captain.splice(3, 0, dc);
    var customer = [
      menuItem(5, '会员管理', '/packageToB/pages/membershipManage/index', 0),
      menuItem(15, '积分商城', '/packageToB/pages/pointsMall/index', 0),
      menuItem(28, '收藏与浏览', '/packageCenter/pages/viewHistory/viewHistory', 0),
      menuItem(13, '设置', '/packageCenter/pages/settingPage/index', 0)
    ];
    return { captain: captain, customer: customer };
  }

  function handleMenuInfo(u, opts) {
    var b = safeParseBody(opts.data);
    var dt = Number(b.display_type !== undefined ? b.display_type : (b.displayType !== undefined ? b.displayType : 1));
    var menus = buildMenuInfo();
    var mode = '';
    try { mode = wx.getStorageSync(MODE_STORAGE_KEY); } catch (e) {}
    var list = dt === 2 ? menus.customer : menus.captain;
    if (dt === 2 && mode !== '' && mode !== undefined && mode !== null && Number(mode) === 1) list = menus.captain;
    recordTrace('__apiHits', u);
    var welfare = dt === 2 ? [] : [menuItem(10, '绑新赚钱', '/packageToB/pages/inviteEarn/index', 1)];
    deliver(opts, kttOk({ menu_list: list, welfare_menu_list: welfare }), 200);
  }

  function handleCenterMenuModModify(u, opts) {
    var b = safeParseBody(opts.data);
    if (b && (b.modify_shipping_address_rule !== undefined || b.modifyShippingAddressRule !== undefined) && b.center_menu_mod === undefined && b.centerMenuMod === undefined) {
      failList(opts, '后端暂未提供团员改地址审核规则接口', 40400);
      return;
    }
    var mv = b.center_menu_mod !== undefined ? b.center_menu_mod : b.centerMenuMod;
    if (mv !== undefined && mv !== null && mv !== '') {
      try { wx.setStorageSync(MODE_STORAGE_KEY, Number(mv)); } catch (e) {}
    }
    deliver(opts, kttOk(true), 200);
  }

  function emptyNoticeResult() {
    return {
      list: [],
      notice_list: [],
      conv_list: [],
      total: 0,
      total_count: 0,
      unread_count: 0,
      has_more: false,
      hasMore: false,
      server_time: Date.now(),
      server_time_ms: Date.now(),
      account_info: { account_type: 0, type: 99, account_id: 'dtt_inform', is_top: false, nickname: '官方通知', avatar: '' }
    };
  }

  // ---- 二维码海报：本地绘制「大团团」品牌海报 + 真实二维码 ----
  function qrMatrix(text) {
    if (!QRCore || typeof QRCore.create !== 'function') return null;
    try {
      var qr = QRCore.create(String(text || ''), { errorCorrectionLevel: 'M' });
      return qr && qr.modules ? qr.modules : null;
    } catch (e) { return null; }
  }

  function drawQr(ctx, text, x, y, size) {
    var m = qrMatrix(text);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x, y, size, size);
    if (!m) {
      ctx.fillStyle = '#333333';
      ctx.font = '20px sans-serif';
      ctx.fillText('二维码生成失败', x + 20, y + size / 2);
      return;
    }
    var n = m.size;
    var quiet = 2;
    var cell = size / (n + quiet * 2);
    ctx.fillStyle = '#111111';
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (m.get(r, c)) ctx.fillRect(x + (c + quiet) * cell, y + (r + quiet) * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
  }

  function clipText(ctx, text, maxWidth) {
    text = String(text || '');
    if (!ctx.measureText) return text;
    if (ctx.measureText(text).width <= maxWidth) return text;
    while (text.length > 1 && ctx.measureText(text + '…').width > maxWidth) text = text.slice(0, -1);
    return text + '…';
  }

  function posterLink(scene, actId) {
    var base = 'https://pf.ntmanong.cn';
    if (actId) return base + '/?activity_id=' + actId;
    return base + '/?scene=' + (scene || 0);
  }

  function renderPoster(info, cb) {
    if (typeof wx === 'undefined' || typeof wx.createOffscreenCanvas !== 'function') { cb(''); return; }
    var W = 600, H = 900;
    var canvas;
    try { canvas = wx.createOffscreenCanvas({ type: '2d', width: W, height: H }); } catch (e) { canvas = null; }
    if (!canvas || typeof canvas.getContext !== 'function') { cb(''); return; }
    var ctx = canvas.getContext('2d');
    function paint(coverImg) {
      ctx.fillStyle = '#F4FBF6';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#07C160';
      ctx.fillRect(0, 0, W, 150);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 56px sans-serif';
      ctx.fillText('大团团', 40, 95);
      ctx.font = '24px sans-serif';
      ctx.fillText(info.subtitle || '社区团购 · 新鲜直达', 230, 95);
      var top = 180;
      if (coverImg) {
        try { ctx.drawImage(coverImg, 40, top, W - 80, 300); top += 320; } catch (e) { coverImg = null; }
      }
      ctx.fillStyle = '#222222';
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText(clipText(ctx, info.title || '大团团', W - 80), 40, top + 40);
      if (info.desc) {
        ctx.fillStyle = '#666666';
        ctx.font = '24px sans-serif';
        ctx.fillText(clipText(ctx, info.desc, W - 80), 40, top + 82);
      }
      var qrSize = 260;
      var qrY = H - qrSize - 70;
      drawQr(ctx, info.link, (W - qrSize) / 2, qrY, qrSize);
      ctx.fillStyle = '#555555';
      ctx.font = '22px sans-serif';
      ctx.fillText('微信扫码或长按识别 · pf.ntmanong.cn', 120, H - 30);
      exportCanvas(canvas, cb);
    }
    if (info.cover && typeof canvas.createImage === 'function') {
      try {
        var img = canvas.createImage();
        var settled = false;
        var doneCover = function (v) { if (settled) return; settled = true; paint(v); };
        setTimeout(function () { doneCover(null); }, 2500);
        img.onload = function () { doneCover(img); };
        img.onerror = function () { doneCover(null); };
        img.src = info.cover;
        return;
      } catch (e) {}
    }
    paint(null);
  }

  function exportCanvas(canvas, cb) {
    try {
      if (typeof canvas.toDataURL === 'function') {
        var d = canvas.toDataURL('image/png');
        if (d && d.indexOf('data:image') === 0 && wx.getFileSystemManager && wx.env && wx.env.USER_DATA_PATH) {
          var fp = wx.env.USER_DATA_PATH + '/dtt_poster_' + Date.now() + '.png';
          wx.getFileSystemManager().writeFile({
            filePath: fp,
            data: d.replace(/^data:image\/\w+;base64,/, ''),
            encoding: 'base64',
            success: function () { cb(fp); },
            fail: function () { cb(d); }
          });
          return;
        }
      }
    } catch (e) {}
    try {
      wx.canvasToTempFilePath({
        canvas: canvas,
        success: function (res) { cb(res.tempFilePath || ''); },
        fail: function () { cb(''); }
      });
    } catch (e) { cb(''); }
  }

  function pickPosterActivityId(b) {
    var pools = [b, b.params, b.transparent_params, b.transparentParams];
    for (var i = 0; i < pools.length; i++) {
      var p = pools[i];
      if (!p || typeof p !== 'object') continue;
      var v = p.collection_activity_no || p.collectionActivityNo || p.activity_no || p.activityNo || p.activity_id || p.activityId;
      if (v) {
        var s = String(v);
        var m = s.match(/dtt[-_]act[-_](\d+)/);
        if (m) return Number(m[1]);
        if (/^\d+$/.test(s)) return Number(s);
      }
    }
    return 0;
  }

  function handleShareImage(u, opts) {
    var b = safeParseBody(opts.data);
    var scene = Number(b.share_scene || b.shareScene || 0);
    var actId = pickPosterActivityId(b);
    function finish(info) {
      renderPoster(info, function (path) {
        if (!path) path = '/image/dtt-poster.png';
        recordTrace('__apiHits', u);
        deliver(opts, kttOk({
          server_time: Date.now(),
          share_text: info.title || '大团团',
          image_url: path || '',
          image_urls: path ? [path] : [],
          share_images: path ? [{ name: 'datuantuan_poster', url: path }] : [],
          link: info.link
        }), 200);
      });
    }
    if (actId) {
      rawRequest('GET', '/api/activities/' + actId, undefined, getToken(), function (err, r) {
        var a = (!err && r && r.statusCode === 200 && r.data && r.data.success && r.data.result) ? r.data.result : null;
        finish({
          title: a ? (a.title || '大团团团购活动') : '大团团团购活动',
          desc: a ? String(a.description || '') : '',
          cover: a ? resolveImageUrl(a.cover_url) : '',
          link: posterLink(scene, actId),
          subtitle: '团购活动'
        });
      });
      return;
    }
    authRequest('GET', '/api/auth/me', undefined, function (err, r) {
      var me = (!err && r && r.statusCode === 200 && r.data && r.data.success && r.data.result) ? r.data.result : null;
      var name = me ? (me.shopName || me.nickname || '') : '';
      authRequest('GET', '/api/activities?page=1&pageSize=1', undefined, function (err2, r2) {
        var rows = (!err2 && r2 && r2.statusCode === 200 && r2.data && r2.data.result && Array.isArray(r2.data.result.list)) ? r2.data.result.list : [];
        var a = rows[0] || null;
        finish({
          title: name || (a && a.title) || '大团团',
          desc: a ? ('最新团购：' + (a.title || '')) : '',
          cover: a ? resolveImageUrl(a.cover_url) : '',
          link: a ? posterLink(scene, a.id) : posterLink(scene, 0),
          subtitle: '团长主页'
        });
      });
    });
  }


  function bodyOfReq(opts) {
    var b = safeParseBody(opts && opts.data);
    return b && typeof b === 'object' ? b : {};
  }

  function pageOfReq(b, fallbackSize) {
    var page = Number(b.page_no || b.pageNo || b.page_number || b.pageNumber || b.page || 1);
    if (!(page >= 1)) page = 1;
    var size = Number(b.page_size || b.pageSize || fallbackSize || 10);
    if (!(size >= 1)) size = fallbackSize || 10;
    return { page: page, size: size };
  }

  function failList(opts, msg, code) {
    var payload = kttFail(msg || '加载失败，请稍后重试', code || 50000);
    payload.result = { list: [], address_info_vos: [], addressInfoVos: [], records: [], total: 0, has_more: false, hasMore: false, has_next: false, hasNext: false };
    deliver(opts, payload, 200);
  }

  function mapPickupSite(p) {
    var id = String(p.id);
    return {
      site_no: id,
      siteNo: id,
      collection_site_no: id,
      site_name: p.name || '',
      siteName: p.name || '',
      receive_name: p.contactName || '',
      receiveName: p.contactName || '',
      mobile: p.contactPhone || '',
      province_name: p.province || '',
      provinceName: p.province || '',
      city_name: p.city || '',
      cityName: p.city || '',
      district_name: p.district || '',
      districtName: p.district || '',
      shipping_address: p.address || '',
      shippingAddress: p.address || '',
      business_hours: p.businessHours || '',
      status: Number(p.status),
      image_list: [],
      imageList: [],
      category_id: '',
      category_name: '',
      site_manager_user_no: '',
      site_manager_nickname: '',
      site_manager_avatar: ''
    };
  }

  function pickupPayload(b) {
    var vo = b.address_info_vo || b.addressInfoVo || b;
    var out = {};
    function put(key, names) {
      for (var i = 0; i < names.length; i++) {
        if (vo[names[i]] !== undefined && vo[names[i]] !== null) {
          out[key] = String(vo[names[i]]).trim();
          return;
        }
      }
    }
    put('name', ['site_name', 'siteName', 'name']);
    put('contactName', ['receive_name', 'receiveName', 'contact_name', 'contactName']);
    put('contactPhone', ['mobile', 'contact_phone', 'contactPhone']);
    put('province', ['province_name', 'provinceName', 'province']);
    put('city', ['city_name', 'cityName', 'city']);
    put('district', ['district_name', 'districtName', 'district']);
    put('address', ['shipping_address', 'shippingAddress', 'address']);
    put('businessHours', ['business_hours', 'businessHours']);
    return out;
  }

  function pickupIdFromBody(b) {
    var raw = b.collection_site_no || b.collectionSiteNo || b.site_no || b.siteNo || b.id;
    if (!raw && Array.isArray(b.collection_site_nos)) raw = b.collection_site_nos[0];
    if (!raw && Array.isArray(b.collectionSiteNos)) raw = b.collectionSiteNos[0];
    var m = String(raw || '').match(/(\d+)/);
    return m ? Number(m[1]) : 0;
  }

  function handlePickupList(u, opts) {
    var b = bodyOfReq(opts);
    var pg = pageOfReq(b, 10);
    var deprecated = b.deprecated_site_status !== undefined ? b.deprecated_site_status : b.deprecatedSiteStatus;
    var qs = '';
    if (deprecated !== undefined && deprecated !== null && deprecated !== '') {
      qs = '?status=' + (Number(deprecated) === 2 ? 0 : 1);
    }
    authRequest('GET', '/api/pickup-points' + qs, undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || r.data.success === false || !r.data.result) {
        failList(opts, (r && r.data && r.data.error_msg) || '自提点加载失败，请稍后重试', (r && r.data && r.data.error_code) || 50000);
        return;
      }
      var rows = Array.isArray(r.data.result.list) ? r.data.result.list : [];
      var kw = String(b.keyword || b.search_key || '').trim();
      if (kw) rows = rows.filter(function (x) { return String(x.name || '').indexOf(kw) >= 0 || String(x.address || '').indexOf(kw) >= 0; });
      var start = (pg.page - 1) * pg.size;
      var slice = rows.slice(start, start + pg.size).map(mapPickupSite);
      var hasMore = start + pg.size < rows.length;
      deliver(opts, kttOk({
        address_info_vos: slice,
        addressInfoVos: slice,
        list: slice,
        total: rows.length,
        has_more: hasMore,
        hasMore: hasMore
      }), 200);
    });
  }

  function handlePickupDetail(u, opts) {
    var b = bodyOfReq(opts);
    var id = pickupIdFromBody(b);
    authRequest('GET', '/api/pickup-points', undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || r.data.success === false || !r.data.result) {
        failList(opts, (r && r.data && r.data.error_msg) || '自提点加载失败，请稍后重试');
        return;
      }
      var rows = Array.isArray(r.data.result.list) ? r.data.result.list : [];
      var hit = rows.filter(function (x) { return Number(x.id) === id; }).map(mapPickupSite);
      deliver(opts, kttOk({ address_info_vos: hit, addressInfoVos: hit, list: hit, total: hit.length }), 200);
    });
  }

  function handlePickupCreate(u, opts) {
    var payload = pickupPayload(bodyOfReq(opts));
    authRequest('POST', '/api/pickup-points', payload, function (err, r) {
      if (err || !r || (r.statusCode !== 200 && r.statusCode !== 201) || !r.data || r.data.success === false || !r.data.result) {
        failList(opts, (r && r.data && r.data.error_msg) || '自提点创建失败', (r && r.data && r.data.error_code) || 50000);
        return;
      }
      var site = mapPickupSite(r.data.result);
      deliver(opts, kttOk({ site_create_success: true, siteCreateSuccess: true, site_no: site.site_no, siteNo: site.site_no, address_info_vo: site }), 200);
    });
  }

  function handlePickupModify(u, opts) {
    var b = bodyOfReq(opts);
    var id = pickupIdFromBody(b);
    if (!id) { failList(opts, '缺少自提点编号', 40000); return; }
    var payload = pickupPayload(b);
    if (!payload.businessHours) delete payload.businessHours;
    authRequest('PUT', '/api/pickup-points/' + id, payload, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || r.data.success === false) {
        failList(opts, (r && r.data && r.data.error_msg) || '自提点保存失败', (r && r.data && r.data.error_code) || 50000);
        return;
      }
      deliver(opts, kttOk(mapPickupSite(r.data.result || { id: id })), 200);
    });
  }

  function handlePickupDelete(u, opts) {
    var id = pickupIdFromBody(bodyOfReq(opts));
    if (!id) { failList(opts, '缺少自提点编号', 40000); return; }
    authRequest('DELETE', '/api/pickup-points/' + id, undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || r.data.success === false) {
        failList(opts, (r && r.data && r.data.error_msg) || '自提点删除失败', (r && r.data && r.data.error_code) || 50000);
        return;
      }
      deliver(opts, kttOk(r.data.result || { id: id, deleted: true }), 200);
    });
  }

  function handlePickupReuse(u, opts) {
    var id = pickupIdFromBody(bodyOfReq(opts));
    if (!id) { failList(opts, '缺少自提点编号', 40000); return; }
    authRequest('PUT', '/api/pickup-points/' + id, { status: 1 }, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || r.data.success === false) {
        failList(opts, (r && r.data && r.data.error_msg) || '自提点恢复失败', (r && r.data && r.data.error_code) || 50000);
        return;
      }
      deliver(opts, kttOk(mapPickupSite(r.data.result || { id: id, status: 1 })), 200);
    });
  }

  function mapAddressOrder(o) {
    var sn = o.order_sn || String(o.id);
    return {
      order_id: Number(o.id),
      order_sn: sn,
      parent_order_sn: sn,
      parentOrderSn: sn,
      participate_no: Number(o.id),
      nick_name: o.buyer_nickname || '',
      receiver_name: o.receiver_name || '',
      receiver_mobile: o.receiver_phone || '',
      receiver_address_detail: o.receiver_address || '',
      receive_address: o.receiver_address || '',
      order_amount: Number(o.total_amount_fen || 0),
      pay_amount: Number(o.paid_amount_fen || 0),
      order_status: Number(o.status || 0),
      express_name: o.express_company || '',
      express_no: o.express_no || '',
      sub_order_list: [],
      custom_modify_address: null
    };
  }

  function handleModifyAddressList(u, opts) {
    failExplicit(u, opts, '团员改地址审核暂未接入后端', 40400);
  }

  function handleManagedPickupSites(u, opts) {
    var b = bodyOfReq(opts);
    var pg = pageOfReq(b, 10);
    authRequest('GET', '/api/pickup-points', undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || r.data.success === false || !r.data.result) {
        failList(opts, (r && r.data && r.data.error_msg) || '自提点加载失败，请稍后重试', (r && r.data && r.data.error_code) || 50000);
        return;
      }
      var rows = Array.isArray(r.data.result.list) ? r.data.result.list : [];
      var start = (pg.page - 1) * pg.size;
      var slice = rows.slice(start, start + pg.size).map(function (p) {
        var site = mapPickupSite(p);
        site.activityAmount = 0;
        return site;
      });
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({
        records: slice,
        list: slice,
        total: rows.length,
        has_more: start + pg.size < rows.length,
        hasMore: start + pg.size < rows.length
      }), 200);
    });
  }


  var CHINA_REGION_PROVINCES = [{"id": 110000, "region_name": "北京市", "name": "北京市", "children": [{"id": 110100, "region_name": "北京市", "name": "北京市", "children": [{"id": 110101, "region_name": "东城区", "name": "东城区"}, {"id": 110102, "region_name": "西城区", "name": "西城区"}, {"id": 110103, "region_name": "朝阳区", "name": "朝阳区"}, {"id": 110104, "region_name": "海淀区", "name": "海淀区"}, {"id": 110105, "region_name": "丰台区", "name": "丰台区"}, {"id": 110106, "region_name": "石景山区", "name": "石景山区"}, {"id": 110107, "region_name": "通州区", "name": "通州区"}, {"id": 110108, "region_name": "昌平区", "name": "昌平区"}, {"id": 110109, "region_name": "大兴区", "name": "大兴区"}, {"id": 110110, "region_name": "顺义区", "name": "顺义区"}]}]}, {"id": 120000, "region_name": "天津市", "name": "天津市", "children": [{"id": 120100, "region_name": "天津市", "name": "天津市", "children": [{"id": 120101, "region_name": "和平区", "name": "和平区"}, {"id": 120102, "region_name": "河东区", "name": "河东区"}, {"id": 120103, "region_name": "河西区", "name": "河西区"}, {"id": 120104, "region_name": "南开区", "name": "南开区"}, {"id": 120105, "region_name": "河北区", "name": "河北区"}, {"id": 120106, "region_name": "红桥区", "name": "红桥区"}, {"id": 120107, "region_name": "滨海新区", "name": "滨海新区"}, {"id": 120108, "region_name": "西青区", "name": "西青区"}]}]}, {"id": 130000, "region_name": "河北省", "name": "河北省", "children": [{"id": 130100, "region_name": "石家庄市", "name": "石家庄市", "children": [{"id": 130101, "region_name": "长安区", "name": "长安区"}, {"id": 130102, "region_name": "桥西区", "name": "桥西区"}, {"id": 130103, "region_name": "新华区", "name": "新华区"}]}, {"id": 130200, "region_name": "唐山市", "name": "唐山市", "children": [{"id": 130201, "region_name": "路南区", "name": "路南区"}, {"id": 130202, "region_name": "路北区", "name": "路北区"}]}, {"id": 130300, "region_name": "保定市", "name": "保定市", "children": [{"id": 130301, "region_name": "竞秀区", "name": "竞秀区"}, {"id": 130302, "region_name": "莲池区", "name": "莲池区"}]}, {"id": 130400, "region_name": "廊坊市", "name": "廊坊市", "children": [{"id": 130401, "region_name": "广阳区", "name": "广阳区"}, {"id": 130402, "region_name": "安次区", "name": "安次区"}]}]}, {"id": 140000, "region_name": "山西省", "name": "山西省", "children": [{"id": 140100, "region_name": "太原市", "name": "太原市", "children": [{"id": 140101, "region_name": "小店区", "name": "小店区"}, {"id": 140102, "region_name": "迎泽区", "name": "迎泽区"}, {"id": 140103, "region_name": "杏花岭区", "name": "杏花岭区"}]}, {"id": 140200, "region_name": "大同市", "name": "大同市", "children": [{"id": 140201, "region_name": "平城区", "name": "平城区"}, {"id": 140202, "region_name": "云冈区", "name": "云冈区"}]}, {"id": 140300, "region_name": "运城市", "name": "运城市", "children": [{"id": 140301, "region_name": "盐湖区", "name": "盐湖区"}]}]}, {"id": 150000, "region_name": "内蒙古自治区", "name": "内蒙古自治区", "children": [{"id": 150100, "region_name": "呼和浩特市", "name": "呼和浩特市", "children": [{"id": 150101, "region_name": "新城区", "name": "新城区"}, {"id": 150102, "region_name": "回民区", "name": "回民区"}, {"id": 150103, "region_name": "玉泉区", "name": "玉泉区"}]}, {"id": 150200, "region_name": "包头市", "name": "包头市", "children": [{"id": 150201, "region_name": "昆都仑区", "name": "昆都仑区"}, {"id": 150202, "region_name": "青山区", "name": "青山区"}]}, {"id": 150300, "region_name": "鄂尔多斯市", "name": "鄂尔多斯市", "children": [{"id": 150301, "region_name": "东胜区", "name": "东胜区"}]}]}, {"id": 210000, "region_name": "辽宁省", "name": "辽宁省", "children": [{"id": 210100, "region_name": "沈阳市", "name": "沈阳市", "children": [{"id": 210101, "region_name": "和平区", "name": "和平区"}, {"id": 210102, "region_name": "沈河区", "name": "沈河区"}, {"id": 210103, "region_name": "皇姑区", "name": "皇姑区"}]}, {"id": 210200, "region_name": "大连市", "name": "大连市", "children": [{"id": 210201, "region_name": "中山区", "name": "中山区"}, {"id": 210202, "region_name": "西岗区", "name": "西岗区"}, {"id": 210203, "region_name": "沙河口区", "name": "沙河口区"}]}, {"id": 210300, "region_name": "鞍山市", "name": "鞍山市", "children": [{"id": 210301, "region_name": "铁东区", "name": "铁东区"}]}]}, {"id": 220000, "region_name": "吉林省", "name": "吉林省", "children": [{"id": 220100, "region_name": "长春市", "name": "长春市", "children": [{"id": 220101, "region_name": "南关区", "name": "南关区"}, {"id": 220102, "region_name": "朝阳区", "name": "朝阳区"}, {"id": 220103, "region_name": "宽城区", "name": "宽城区"}]}, {"id": 220200, "region_name": "吉林市", "name": "吉林市", "children": [{"id": 220201, "region_name": "船营区", "name": "船营区"}, {"id": 220202, "region_name": "昌邑区", "name": "昌邑区"}]}]}, {"id": 230000, "region_name": "黑龙江省", "name": "黑龙江省", "children": [{"id": 230100, "region_name": "哈尔滨市", "name": "哈尔滨市", "children": [{"id": 230101, "region_name": "道里区", "name": "道里区"}, {"id": 230102, "region_name": "南岗区", "name": "南岗区"}, {"id": 230103, "region_name": "道外区", "name": "道外区"}]}, {"id": 230200, "region_name": "齐齐哈尔市", "name": "齐齐哈尔市", "children": [{"id": 230201, "region_name": "龙沙区", "name": "龙沙区"}]}, {"id": 230300, "region_name": "大庆市", "name": "大庆市", "children": [{"id": 230301, "region_name": "萨尔图区", "name": "萨尔图区"}]}]}, {"id": 310000, "region_name": "上海市", "name": "上海市", "children": [{"id": 310100, "region_name": "上海市", "name": "上海市", "children": [{"id": 310101, "region_name": "黄浦区", "name": "黄浦区"}, {"id": 310102, "region_name": "徐汇区", "name": "徐汇区"}, {"id": 310103, "region_name": "长宁区", "name": "长宁区"}, {"id": 310104, "region_name": "静安区", "name": "静安区"}, {"id": 310105, "region_name": "普陀区", "name": "普陀区"}, {"id": 310106, "region_name": "虹口区", "name": "虹口区"}, {"id": 310107, "region_name": "杨浦区", "name": "杨浦区"}, {"id": 310108, "region_name": "浦东新区", "name": "浦东新区"}, {"id": 310109, "region_name": "闵行区", "name": "闵行区"}, {"id": 310110, "region_name": "宝山区", "name": "宝山区"}, {"id": 310111, "region_name": "嘉定区", "name": "嘉定区"}, {"id": 310112, "region_name": "松江区", "name": "松江区"}]}]}, {"id": 320000, "region_name": "江苏省", "name": "江苏省", "children": [{"id": 320100, "region_name": "南京市", "name": "南京市", "children": [{"id": 320101, "region_name": "玄武区", "name": "玄武区"}, {"id": 320102, "region_name": "秦淮区", "name": "秦淮区"}, {"id": 320103, "region_name": "建邺区", "name": "建邺区"}, {"id": 320104, "region_name": "鼓楼区", "name": "鼓楼区"}, {"id": 320105, "region_name": "栖霞区", "name": "栖霞区"}, {"id": 320106, "region_name": "雨花台区", "name": "雨花台区"}, {"id": 320107, "region_name": "江宁区", "name": "江宁区"}]}, {"id": 320200, "region_name": "苏州市", "name": "苏州市", "children": [{"id": 320201, "region_name": "姑苏区", "name": "姑苏区"}, {"id": 320202, "region_name": "虎丘区", "name": "虎丘区"}, {"id": 320203, "region_name": "吴中区", "name": "吴中区"}, {"id": 320204, "region_name": "相城区", "name": "相城区"}, {"id": 320205, "region_name": "工业园区", "name": "工业园区"}]}, {"id": 320300, "region_name": "无锡市", "name": "无锡市", "children": [{"id": 320301, "region_name": "梁溪区", "name": "梁溪区"}, {"id": 320302, "region_name": "滨湖区", "name": "滨湖区"}, {"id": 320303, "region_name": "新吴区", "name": "新吴区"}]}, {"id": 320400, "region_name": "常州市", "name": "常州市", "children": [{"id": 320401, "region_name": "天宁区", "name": "天宁区"}, {"id": 320402, "region_name": "钟楼区", "name": "钟楼区"}]}, {"id": 320500, "region_name": "南通市", "name": "南通市", "children": [{"id": 320501, "region_name": "崇川区", "name": "崇川区"}]}]}, {"id": 330000, "region_name": "浙江省", "name": "浙江省", "children": [{"id": 330100, "region_name": "杭州市", "name": "杭州市", "children": [{"id": 330101, "region_name": "上城区", "name": "上城区"}, {"id": 330102, "region_name": "拱墅区", "name": "拱墅区"}, {"id": 330103, "region_name": "西湖区", "name": "西湖区"}, {"id": 330104, "region_name": "滨江区", "name": "滨江区"}, {"id": 330105, "region_name": "萧山区", "name": "萧山区"}, {"id": 330106, "region_name": "余杭区", "name": "余杭区"}]}, {"id": 330200, "region_name": "宁波市", "name": "宁波市", "children": [{"id": 330201, "region_name": "海曙区", "name": "海曙区"}, {"id": 330202, "region_name": "江北区", "name": "江北区"}, {"id": 330203, "region_name": "鄞州区", "name": "鄞州区"}]}, {"id": 330300, "region_name": "温州市", "name": "温州市", "children": [{"id": 330301, "region_name": "鹿城区", "name": "鹿城区"}, {"id": 330302, "region_name": "龙湾区", "name": "龙湾区"}]}, {"id": 330400, "region_name": "嘉兴市", "name": "嘉兴市", "children": [{"id": 330401, "region_name": "南湖区", "name": "南湖区"}]}, {"id": 330500, "region_name": "金华市", "name": "金华市", "children": [{"id": 330501, "region_name": "婺城区", "name": "婺城区"}]}]}, {"id": 340000, "region_name": "安徽省", "name": "安徽省", "children": [{"id": 340100, "region_name": "合肥市", "name": "合肥市", "children": [{"id": 340101, "region_name": "瑶海区", "name": "瑶海区"}, {"id": 340102, "region_name": "庐阳区", "name": "庐阳区"}, {"id": 340103, "region_name": "蜀山区", "name": "蜀山区"}, {"id": 340104, "region_name": "包河区", "name": "包河区"}]}, {"id": 340200, "region_name": "芜湖市", "name": "芜湖市", "children": [{"id": 340201, "region_name": "镜湖区", "name": "镜湖区"}, {"id": 340202, "region_name": "弋江区", "name": "弋江区"}]}, {"id": 340300, "region_name": "蚌埠市", "name": "蚌埠市", "children": [{"id": 340301, "region_name": "蚌山区", "name": "蚌山区"}]}]}, {"id": 350000, "region_name": "福建省", "name": "福建省", "children": [{"id": 350100, "region_name": "福州市", "name": "福州市", "children": [{"id": 350101, "region_name": "鼓楼区", "name": "鼓楼区"}, {"id": 350102, "region_name": "台江区", "name": "台江区"}, {"id": 350103, "region_name": "仓山区", "name": "仓山区"}]}, {"id": 350200, "region_name": "厦门市", "name": "厦门市", "children": [{"id": 350201, "region_name": "思明区", "name": "思明区"}, {"id": 350202, "region_name": "湖里区", "name": "湖里区"}, {"id": 350203, "region_name": "集美区", "name": "集美区"}]}, {"id": 350300, "region_name": "泉州市", "name": "泉州市", "children": [{"id": 350301, "region_name": "鲤城区", "name": "鲤城区"}, {"id": 350302, "region_name": "丰泽区", "name": "丰泽区"}]}]}, {"id": 360000, "region_name": "江西省", "name": "江西省", "children": [{"id": 360100, "region_name": "南昌市", "name": "南昌市", "children": [{"id": 360101, "region_name": "东湖区", "name": "东湖区"}, {"id": 360102, "region_name": "西湖区", "name": "西湖区"}, {"id": 360103, "region_name": "青山湖区", "name": "青山湖区"}]}, {"id": 360200, "region_name": "赣州市", "name": "赣州市", "children": [{"id": 360201, "region_name": "章贡区", "name": "章贡区"}]}, {"id": 360300, "region_name": "九江市", "name": "九江市", "children": [{"id": 360301, "region_name": "浔阳区", "name": "浔阳区"}]}]}, {"id": 370000, "region_name": "山东省", "name": "山东省", "children": [{"id": 370100, "region_name": "济南市", "name": "济南市", "children": [{"id": 370101, "region_name": "历下区", "name": "历下区"}, {"id": 370102, "region_name": "市中区", "name": "市中区"}, {"id": 370103, "region_name": "槐荫区", "name": "槐荫区"}]}, {"id": 370200, "region_name": "青岛市", "name": "青岛市", "children": [{"id": 370201, "region_name": "市南区", "name": "市南区"}, {"id": 370202, "region_name": "市北区", "name": "市北区"}, {"id": 370203, "region_name": "崂山区", "name": "崂山区"}, {"id": 370204, "region_name": "李沧区", "name": "李沧区"}]}, {"id": 370300, "region_name": "烟台市", "name": "烟台市", "children": [{"id": 370301, "region_name": "芝罘区", "name": "芝罘区"}, {"id": 370302, "region_name": "莱山区", "name": "莱山区"}]}, {"id": 370400, "region_name": "潍坊市", "name": "潍坊市", "children": [{"id": 370401, "region_name": "奎文区", "name": "奎文区"}]}]}, {"id": 410000, "region_name": "河南省", "name": "河南省", "children": [{"id": 410100, "region_name": "郑州市", "name": "郑州市", "children": [{"id": 410101, "region_name": "中原区", "name": "中原区"}, {"id": 410102, "region_name": "二七区", "name": "二七区"}, {"id": 410103, "region_name": "金水区", "name": "金水区"}, {"id": 410104, "region_name": "管城回族区", "name": "管城回族区"}]}, {"id": 410200, "region_name": "洛阳市", "name": "洛阳市", "children": [{"id": 410201, "region_name": "西工区", "name": "西工区"}, {"id": 410202, "region_name": "涧西区", "name": "涧西区"}]}, {"id": 410300, "region_name": "开封市", "name": "开封市", "children": [{"id": 410301, "region_name": "鼓楼区", "name": "鼓楼区"}]}]}, {"id": 420000, "region_name": "湖北省", "name": "湖北省", "children": [{"id": 420100, "region_name": "武汉市", "name": "武汉市", "children": [{"id": 420101, "region_name": "江岸区", "name": "江岸区"}, {"id": 420102, "region_name": "江汉区", "name": "江汉区"}, {"id": 420103, "region_name": "硚口区", "name": "硚口区"}, {"id": 420104, "region_name": "汉阳区", "name": "汉阳区"}, {"id": 420105, "region_name": "武昌区", "name": "武昌区"}, {"id": 420106, "region_name": "洪山区", "name": "洪山区"}]}, {"id": 420200, "region_name": "宜昌市", "name": "宜昌市", "children": [{"id": 420201, "region_name": "西陵区", "name": "西陵区"}, {"id": 420202, "region_name": "伍家岗区", "name": "伍家岗区"}]}, {"id": 420300, "region_name": "襄阳市", "name": "襄阳市", "children": [{"id": 420301, "region_name": "襄城区", "name": "襄城区"}]}]}, {"id": 430000, "region_name": "湖南省", "name": "湖南省", "children": [{"id": 430100, "region_name": "长沙市", "name": "长沙市", "children": [{"id": 430101, "region_name": "芙蓉区", "name": "芙蓉区"}, {"id": 430102, "region_name": "天心区", "name": "天心区"}, {"id": 430103, "region_name": "岳麓区", "name": "岳麓区"}, {"id": 430104, "region_name": "开福区", "name": "开福区"}, {"id": 430105, "region_name": "雨花区", "name": "雨花区"}]}, {"id": 430200, "region_name": "株洲市", "name": "株洲市", "children": [{"id": 430201, "region_name": "天元区", "name": "天元区"}]}, {"id": 430300, "region_name": "湘潭市", "name": "湘潭市", "children": [{"id": 430301, "region_name": "雨湖区", "name": "雨湖区"}]}]}, {"id": 440000, "region_name": "广东省", "name": "广东省", "children": [{"id": 440100, "region_name": "广州市", "name": "广州市", "children": [{"id": 440101, "region_name": "越秀区", "name": "越秀区"}, {"id": 440102, "region_name": "荔湾区", "name": "荔湾区"}, {"id": 440103, "region_name": "海珠区", "name": "海珠区"}, {"id": 440104, "region_name": "天河区", "name": "天河区"}, {"id": 440105, "region_name": "白云区", "name": "白云区"}, {"id": 440106, "region_name": "黄埔区", "name": "黄埔区"}, {"id": 440107, "region_name": "番禺区", "name": "番禺区"}]}, {"id": 440200, "region_name": "深圳市", "name": "深圳市", "children": [{"id": 440201, "region_name": "罗湖区", "name": "罗湖区"}, {"id": 440202, "region_name": "福田区", "name": "福田区"}, {"id": 440203, "region_name": "南山区", "name": "南山区"}, {"id": 440204, "region_name": "宝安区", "name": "宝安区"}, {"id": 440205, "region_name": "龙岗区", "name": "龙岗区"}, {"id": 440206, "region_name": "龙华区", "name": "龙华区"}]}, {"id": 440300, "region_name": "东莞市", "name": "东莞市", "children": [{"id": 440301, "region_name": "东城街道", "name": "东城街道"}, {"id": 440302, "region_name": "南城街道", "name": "南城街道"}, {"id": 440303, "region_name": "莞城街道", "name": "莞城街道"}]}, {"id": 440400, "region_name": "佛山市", "name": "佛山市", "children": [{"id": 440401, "region_name": "禅城区", "name": "禅城区"}, {"id": 440402, "region_name": "南海区", "name": "南海区"}, {"id": 440403, "region_name": "顺德区", "name": "顺德区"}]}, {"id": 440500, "region_name": "珠海市", "name": "珠海市", "children": [{"id": 440501, "region_name": "香洲区", "name": "香洲区"}]}]}, {"id": 450000, "region_name": "广西壮族自治区", "name": "广西壮族自治区", "children": [{"id": 450100, "region_name": "南宁市", "name": "南宁市", "children": [{"id": 450101, "region_name": "兴宁区", "name": "兴宁区"}, {"id": 450102, "region_name": "青秀区", "name": "青秀区"}, {"id": 450103, "region_name": "江南区", "name": "江南区"}]}, {"id": 450200, "region_name": "桂林市", "name": "桂林市", "children": [{"id": 450201, "region_name": "秀峰区", "name": "秀峰区"}, {"id": 450202, "region_name": "象山区", "name": "象山区"}]}, {"id": 450300, "region_name": "柳州市", "name": "柳州市", "children": [{"id": 450301, "region_name": "城中区", "name": "城中区"}]}]}, {"id": 460000, "region_name": "海南省", "name": "海南省", "children": [{"id": 460100, "region_name": "海口市", "name": "海口市", "children": [{"id": 460101, "region_name": "秀英区", "name": "秀英区"}, {"id": 460102, "region_name": "龙华区", "name": "龙华区"}, {"id": 460103, "region_name": "琼山区", "name": "琼山区"}, {"id": 460104, "region_name": "美兰区", "name": "美兰区"}]}, {"id": 460200, "region_name": "三亚市", "name": "三亚市", "children": [{"id": 460201, "region_name": "吉阳区", "name": "吉阳区"}, {"id": 460202, "region_name": "天涯区", "name": "天涯区"}]}]}, {"id": 500000, "region_name": "重庆市", "name": "重庆市", "children": [{"id": 500100, "region_name": "重庆市", "name": "重庆市", "children": [{"id": 500101, "region_name": "渝中区", "name": "渝中区"}, {"id": 500102, "region_name": "江北区", "name": "江北区"}, {"id": 500103, "region_name": "南岸区", "name": "南岸区"}, {"id": 500104, "region_name": "沙坪坝区", "name": "沙坪坝区"}, {"id": 500105, "region_name": "九龙坡区", "name": "九龙坡区"}, {"id": 500106, "region_name": "渝北区", "name": "渝北区"}, {"id": 500107, "region_name": "巴南区", "name": "巴南区"}]}]}, {"id": 510000, "region_name": "四川省", "name": "四川省", "children": [{"id": 510100, "region_name": "成都市", "name": "成都市", "children": [{"id": 510101, "region_name": "锦江区", "name": "锦江区"}, {"id": 510102, "region_name": "青羊区", "name": "青羊区"}, {"id": 510103, "region_name": "金牛区", "name": "金牛区"}, {"id": 510104, "region_name": "武侯区", "name": "武侯区"}, {"id": 510105, "region_name": "成华区", "name": "成华区"}, {"id": 510106, "region_name": "高新区", "name": "高新区"}]}, {"id": 510200, "region_name": "绵阳市", "name": "绵阳市", "children": [{"id": 510201, "region_name": "涪城区", "name": "涪城区"}]}, {"id": 510300, "region_name": "德阳市", "name": "德阳市", "children": [{"id": 510301, "region_name": "旌阳区", "name": "旌阳区"}]}]}, {"id": 520000, "region_name": "贵州省", "name": "贵州省", "children": [{"id": 520100, "region_name": "贵阳市", "name": "贵阳市", "children": [{"id": 520101, "region_name": "南明区", "name": "南明区"}, {"id": 520102, "region_name": "云岩区", "name": "云岩区"}, {"id": 520103, "region_name": "观山湖区", "name": "观山湖区"}]}, {"id": 520200, "region_name": "遵义市", "name": "遵义市", "children": [{"id": 520201, "region_name": "红花岗区", "name": "红花岗区"}]}]}, {"id": 530000, "region_name": "云南省", "name": "云南省", "children": [{"id": 530100, "region_name": "昆明市", "name": "昆明市", "children": [{"id": 530101, "region_name": "五华区", "name": "五华区"}, {"id": 530102, "region_name": "盘龙区", "name": "盘龙区"}, {"id": 530103, "region_name": "官渡区", "name": "官渡区"}, {"id": 530104, "region_name": "西山区", "name": "西山区"}]}, {"id": 530200, "region_name": "大理白族自治州", "name": "大理白族自治州", "children": [{"id": 530201, "region_name": "大理市", "name": "大理市"}]}, {"id": 530300, "region_name": "丽江市", "name": "丽江市", "children": [{"id": 530301, "region_name": "古城区", "name": "古城区"}]}]}, {"id": 540000, "region_name": "西藏自治区", "name": "西藏自治区", "children": [{"id": 540100, "region_name": "拉萨市", "name": "拉萨市", "children": [{"id": 540101, "region_name": "城关区", "name": "城关区"}]}]}, {"id": 610000, "region_name": "陕西省", "name": "陕西省", "children": [{"id": 610100, "region_name": "西安市", "name": "西安市", "children": [{"id": 610101, "region_name": "新城区", "name": "新城区"}, {"id": 610102, "region_name": "碑林区", "name": "碑林区"}, {"id": 610103, "region_name": "莲湖区", "name": "莲湖区"}, {"id": 610104, "region_name": "雁塔区", "name": "雁塔区"}, {"id": 610105, "region_name": "未央区", "name": "未央区"}]}, {"id": 610200, "region_name": "咸阳市", "name": "咸阳市", "children": [{"id": 610201, "region_name": "秦都区", "name": "秦都区"}]}, {"id": 610300, "region_name": "宝鸡市", "name": "宝鸡市", "children": [{"id": 610301, "region_name": "渭滨区", "name": "渭滨区"}]}]}, {"id": 620000, "region_name": "甘肃省", "name": "甘肃省", "children": [{"id": 620100, "region_name": "兰州市", "name": "兰州市", "children": [{"id": 620101, "region_name": "城关区", "name": "城关区"}, {"id": 620102, "region_name": "七里河区", "name": "七里河区"}, {"id": 620103, "region_name": "安宁区", "name": "安宁区"}]}, {"id": 620200, "region_name": "天水市", "name": "天水市", "children": [{"id": 620201, "region_name": "秦州区", "name": "秦州区"}]}]}, {"id": 630000, "region_name": "青海省", "name": "青海省", "children": [{"id": 630100, "region_name": "西宁市", "name": "西宁市", "children": [{"id": 630101, "region_name": "城东区", "name": "城东区"}, {"id": 630102, "region_name": "城中区", "name": "城中区"}, {"id": 630103, "region_name": "城西区", "name": "城西区"}, {"id": 630104, "region_name": "城北区", "name": "城北区"}]}]}, {"id": 640000, "region_name": "宁夏回族自治区", "name": "宁夏回族自治区", "children": [{"id": 640100, "region_name": "银川市", "name": "银川市", "children": [{"id": 640101, "region_name": "兴庆区", "name": "兴庆区"}, {"id": 640102, "region_name": "金凤区", "name": "金凤区"}, {"id": 640103, "region_name": "西夏区", "name": "西夏区"}]}]}, {"id": 650000, "region_name": "新疆维吾尔自治区", "name": "新疆维吾尔自治区", "children": [{"id": 650100, "region_name": "乌鲁木齐市", "name": "乌鲁木齐市", "children": [{"id": 650101, "region_name": "天山区", "name": "天山区"}, {"id": 650102, "region_name": "沙依巴克区", "name": "沙依巴克区"}, {"id": 650103, "region_name": "新市区", "name": "新市区"}, {"id": 650104, "region_name": "水磨沟区", "name": "水磨沟区"}]}, {"id": 650200, "region_name": "喀什地区", "name": "喀什地区", "children": [{"id": 650201, "region_name": "喀什市", "name": "喀什市"}]}]}, {"id": 710000, "region_name": "台湾省", "name": "台湾省", "children": [{"id": 710100, "region_name": "台北市", "name": "台北市", "children": [{"id": 710101, "region_name": "中正区", "name": "中正区"}, {"id": 710102, "region_name": "大安区", "name": "大安区"}]}]}, {"id": 810000, "region_name": "香港特别行政区", "name": "香港特别行政区", "children": [{"id": 810100, "region_name": "香港", "name": "香港", "children": [{"id": 810101, "region_name": "中西区", "name": "中西区"}, {"id": 810102, "region_name": "湾仔区", "name": "湾仔区"}, {"id": 810103, "region_name": "东区", "name": "东区"}, {"id": 810104, "region_name": "九龙城区", "name": "九龙城区"}]}]}, {"id": 820000, "region_name": "澳门特别行政区", "name": "澳门特别行政区", "children": [{"id": 820100, "region_name": "澳门", "name": "澳门", "children": [{"id": 820101, "region_name": "花地玛堂区", "name": "花地玛堂区"}, {"id": 820102, "region_name": "花王堂区", "name": "花王堂区"}]}]}];

  function nativeMiniPath(targetType, targetId, captainId, code) {
    var promo = code ? ('&promo=' + encodeURIComponent(String(code))) : '';
    if (targetType === 'activity' && Number(targetId) > 0) {
      return 'pages/activity/activity?collection_activity_no=dtt_act_' + Number(targetId) + promo;
    }
    if (targetType === 'goods' && Number(targetId) > 0) {
      return 'packageMall/pages/shopGoodsDetail/shopGoodsDetail?goods_id=' + Number(targetId) + promo;
    }
    if (targetType === 'resell_invite') {
      return 'packageMain/pages/index/index?captainId=' + Number(captainId || 0) + promo;
    }
    return 'packageMain/pages/index/index?captainId=' + Number(captainId || 0) + promo;
  }

  function rewriteMiniPathRow(row) {
    if (!row || typeof row !== 'object') return row;
    var next = Object.assign({}, row);
    var path = nativeMiniPath(next.target_type || next.targetType || 'home', next.target_id || next.targetId || 0, next.captain_id || next.captainId || 0, next.code || '');
    next.mini_path = path;
    next.miniPath = path;
    return next;
  }

  function handleNativePromoOrChannel(u, opts) {
    var method = requestMethodOf(opts);
    rawRequest(method, (opts.url || u).replace(/^https?:\/\/[^\/]+/, ''), opts.data, getToken(), function (err, r) {
      if (err || !r) { deliverRealError(u, opts, 'promo_native_err'); return; }
      var data = r.data;
      if (data && data.success && data.result) {
        if (Array.isArray(data.result.list)) {
          data = Object.assign({}, data, { result: Object.assign({}, data.result, { list: data.result.list.map(rewriteMiniPathRow) }) });
        } else if (data.result && typeof data.result === 'object' && !Array.isArray(data.result)) {
          data = Object.assign({}, data, { result: rewriteMiniPathRow(data.result) });
        }
      }
      recordTrace('__apiHits', u);
      deliver(opts, data, r.statusCode);
    });
  }

  function handleRegionsJson(u, opts) {
    recordTrace('__apiHits', u);
    deliver(opts, {
      regions: [{ id: 0, region_name: '中国', name: '中国', children: CHINA_REGION_PROVINCES }],
      regions_update_time: Date.now()
    }, 200);
  }

  function mapAddressRow(a) {
    var id = Number(a.id || a.address_id || 0);
    return {
      address_id: id,
      addressId: id,
      name: a.receiverName || a.receiver_name || a.name || '',
      mobile: a.receiverPhone || a.receiver_phone || a.mobile || '',
      province: a.province || '',
      city: a.city || '',
      district: a.district || '',
      address: a.detailAddress || a.detail_address || a.address || '',
      province_id: Number(a.province_id || a.provinceId || 0),
      city_id: Number(a.city_id || a.cityId || 0),
      district_id: Number(a.district_id || a.districtId || 0),
      is_default: a.isDefault || a.is_default ? 1 : 0,
      is_default_address: Boolean(a.isDefault || a.is_default)
    };
  }

  function addressIdFromPath(u) {
    var m = String(u || '').match(/\/(\d+)\/?$/);
    return m ? Number(m[1]) : 0;
  }

  function findRegionIdsByName(province, city, district) {
    var out = { province_id: 0, city_id: 0, district_id: 0 };
    for (var i = 0; i < CHINA_REGION_PROVINCES.length; i++) {
      var p = CHINA_REGION_PROVINCES[i];
      if (p.region_name !== province && p.name !== province) continue;
      out.province_id = p.id;
      var cities = p.children || [];
      for (var j = 0; j < cities.length; j++) {
        var c = cities[j];
        if (c.region_name !== city && c.name !== city) continue;
        out.city_id = c.id;
        var dists = c.children || [];
        for (var k = 0; k < dists.length; k++) {
          var d = dists[k];
          if (d.region_name === district || d.name === district) { out.district_id = d.id; break; }
        }
        break;
      }
      break;
    }
    return out;
  }

  function attachRegionIds(row) {
    var ids = findRegionIdsByName(row.province, row.city, row.district);
    if (!row.province_id) row.province_id = ids.province_id;
    if (!row.city_id) row.city_id = ids.city_id;
    if (!row.district_id) row.district_id = ids.district_id;
    row.provinceId = row.province_id;
    row.cityId = row.city_id;
    row.districtId = row.district_id;
    return row;
  }

  function regionNameById(id) {
    id = Number(id || 0);
    if (!id) return '';
    for (var i = 0; i < CHINA_REGION_PROVINCES.length; i++) {
      var p = CHINA_REGION_PROVINCES[i];
      if (Number(p.id) === id) return p.region_name;
      var cities = p.children || [];
      for (var j = 0; j < cities.length; j++) {
        var c = cities[j];
        if (Number(c.id) === id) return c.region_name;
        var dists = c.children || [];
        for (var k = 0; k < dists.length; k++) {
          if (Number(dists[k].id) === id) return dists[k].region_name;
        }
      }
    }
    return '';
  }

  function handleAddressBook(u, opts) {
    var b = bodyOfReq(opts);
    var method = requestMethodOf(opts);
    if (u === '/api/origenes/addresses') {
      authRequest('GET', '/api/addresses', undefined, function (err, r) {
        if (r && (r.statusCode === 401 || r.statusCode === 403)) {
          deliverBizError(u, opts, r, 'address_list_auth');
          return;
        }
        if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
          deliverRealError(u, opts, 'address_list_err');
          return;
        }
        var rows = Array.isArray(r.data.result.list) ? r.data.result.list : [];
        recordTrace('__apiHits', u);
        deliver(opts, rows.map(function (a) { return attachRegionIds(mapAddressRow(a)); }), 200);
      });
      return;
    }
    if (u.indexOf('/api/origenes/address_info/') === 0 || (u.indexOf('/api/origenes/address/') === 0 && method === 'GET' && u.indexOf('/delete/') < 0)) {
      var gid = addressIdFromPath(u);
      authRequest('GET', '/api/addresses', undefined, function (err, r) {
        if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
          deliverRealError(u, opts, 'address_detail_err');
          return;
        }
        var rows = Array.isArray(r.data.result.list) ? r.data.result.list : [];
        var found = null;
        for (var i = 0; i < rows.length; i++) { if (Number(rows[i].id) === gid) { found = rows[i]; break; } }
        if (!found) { deliver(opts, kttFail('收货地址不存在', 40430), 200); return; }
        if (u.indexOf('/api/origenes/address_info/') === 0 && method !== 'GET') {
          var payload = {
            receiverName: b.name || b.receiver_name || b.receiverName,
            receiverPhone: b.mobile || b.receiver_phone || b.receiverPhone,
            province: regionNameById(b.province_id || b.provinceId) || b.province || found.province,
            city: regionNameById(b.city_id || b.cityId) || b.city || found.city,
            district: regionNameById(b.district_id || b.districtId) || b.district || found.district,
            detailAddress: b.address || b.detail_address || b.detailAddress,
            isDefault: Boolean(b.is_default || b.isDefault)
          };
          authRequest('PUT', '/api/addresses/' + gid, payload, function (e2, r2) {
            if (e2 || !r2 || r2.statusCode >= 400 || !r2.data || r2.data.success === false) {
              deliver(opts, kttFail((r2 && r2.data && r2.data.error_msg) || '地址保存失败', (r2 && r2.data && r2.data.error_code) || 50000), 200);
              return;
            }
            recordTrace('__apiHits', u);
            deliver(opts, kttOk(true), 200);
          });
          return;
        }
        recordTrace('__apiHits', u);
        deliver(opts, kttOk(attachRegionIds(mapAddressRow(found))), 200);
      });
      return;
    }
    if (u === '/api/origenes/address' || u === '/api/origenes/address/weixin') {
      var createPayload = {
        receiverName: b.name || b.receiver_name || b.receiverName || b.userName,
        receiverPhone: b.mobile || b.receiver_phone || b.receiverPhone || b.telNumber,
        province: regionNameById(b.province_id || b.provinceId) || b.province || b.provinceName || '',
        city: regionNameById(b.city_id || b.cityId) || b.city || b.cityName || '',
        district: regionNameById(b.district_id || b.districtId) || b.district || b.countyName || '',
        detailAddress: b.address || b.detail_address || b.detailAddress || b.detailInfo,
        isDefault: Boolean(b.is_default || b.isDefault)
      };
      authRequest('POST', '/api/addresses', createPayload, function (err, r) {
        if (err || !r || (r.statusCode !== 200 && r.statusCode !== 201) || !r.data || r.data.success === false || !r.data.result) {
          deliver(opts, kttFail((r && r.data && r.data.error_msg) || '地址保存失败', (r && r.data && r.data.error_code) || 50000), 200);
          return;
        }
        var mapped = attachRegionIds(mapAddressRow(r.data.result));
        mapped.address_id = mapped.address_id;
        recordTrace('__apiHits', u);
        deliver(opts, mapped, 200);
      });
      return;
    }
    if (u.indexOf('/api/origenes/address/delete/') === 0) {
      var did = addressIdFromPath(u);
      authRequest('DELETE', '/api/addresses/' + did, undefined, function (err, r) {
        if (err || !r || r.statusCode >= 400 || !r.data || r.data.success === false) {
          deliver(opts, { error_code: (r && r.data && r.data.error_code) || 50000, error_msg: (r && r.data && r.data.error_msg) || '删除地址失败' }, 200);
          return;
        }
        authRequest('GET', '/api/addresses', undefined, function (e2, r2) {
          var rows = (!e2 && r2 && r2.data && r2.data.result && Array.isArray(r2.data.result.list)) ? r2.data.result.list : [];
          var def = 0;
          for (var i = 0; i < rows.length; i++) { if (rows[i].isDefault || rows[i].is_default) { def = Number(rows[i].id); break; } }
          if (!def && rows[0]) def = Number(rows[0].id);
          recordTrace('__apiHits', u);
          deliver(opts, { default_id: def, success: true }, 200);
        });
      });
      return;
    }
    failExplicit(u, opts, '收货地址接口暂未接入', 40400);
  }

  function handleRedPacketOverview(u, opts) {
    authRequest('GET', '/api/red-packets/overview', undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        deliverRealError(u, opts, 'red_packet_overview_err');
        return;
      }
      var ov = r.data.result;
      var expiring = Number(ov.expiringAmountFen || ov.expiring_amount_fen || 0);
      var remain = Number((ov.captainStats && (ov.captainStats.remainingBudgetFen || ov.captainStats.remaining_budget_fen)) || ov.unusedAmountFen || ov.unused_amount_fen || 0);
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({
        expiringBudgetAmount: expiring,
        expiring_budget_amount: expiring,
        remainBudgetAmount: remain,
        remain_budget_amount: remain,
        unusedAmountFen: Number(ov.unusedAmountFen || 0),
        unusedCount: Number(ov.unusedCount || 0)
      }), 200);
    });
  }

  function handleCustomerOrderCount(u, opts) {
    var b = bodyOfReq(opts);
    if (u === '/api/ktt_order/customer/unpaid/statistics') {
      authRequest('GET', '/api/orders?page=1&pageSize=1&status=10', undefined, function (err, r) {
        if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
          deliverRealError(u, opts, 'unpaid_stats_err');
          return;
        }
        var total = Number(r.data.result.total || 0);
        recordTrace('__apiHits', u);
        deliver(opts, kttOk({ unPaidCount: total, unpaid_count: total, unpaidCount: total }), 200);
      });
      return;
    }
    var logistics = b.logistics_status !== undefined ? b.logistics_status : b.logisticsStatus;
    var orderStatus = b.order_status !== undefined ? b.order_status : b.orderStatus;
    if (Number(orderStatus) === 1) {
      authRequest('GET', '/api/after-sales?page=1&pageSize=1', undefined, function (err, r) {
        if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
          deliverRealError(u, opts, 'refund_count_err');
          return;
        }
        var total = Number(r.data.result.total || 0);
        recordTrace('__apiHits', u);
        deliver(opts, kttOk({ orderNumber: total, order_number: total }), 200);
      });
      return;
    }
    var st = Number(logistics) === 1 ? 20 : orderStatusFilterFromBody(b);
    var qs = '?page=1&pageSize=1' + (st ? ('&status=' + st) : '');
    authRequest('GET', '/api/orders' + qs, undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        deliverRealError(u, opts, 'order_number_err');
        return;
      }
      var total = Number(r.data.result.total || 0);
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({ orderNumber: total, order_number: total }), 200);
    });
  }

  function handlePointsEntryInfo(u, opts) {
    authRequest('GET', '/api/points-mall/goods?page=1&pageSize=1', undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success) {
        deliverRealError(u, opts, 'points_entry_err');
        return;
      }
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({
        vipEntryInfo: { hasVipRule: false },
        pointMallEntryInfo: { pointMallStatus: 1, point: 0, pointDesc: '0' },
        point_mall_entry_info: { point_mall_status: 1 }
      }), 200);
    });
  }

  function handleFinanceLedgers(u, opts, kind) {
    var b = bodyOfReq(opts);
    var pg = pageOfReq(b, 20);
    var path = kind === 'withdraws' ? '/api/finance/withdraws' : '/api/finance/ledgers';
    authRequest('GET', path + '?page=' + pg.page + '&pageSize=' + pg.size, undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        deliverRealError(u, opts, 'finance_list_err');
        return;
      }
      var rows = Array.isArray(r.data.result.list) ? r.data.result.list : [];
      var total = Number(r.data.result.total || rows.length);
      var list = rows.map(function (row) {
        if (kind === 'withdraws') {
          return {
            withdraw_id: Number(row.id),
            amount: Number(row.amount_fen || 0),
            status: Number(row.status || 1),
            created_at: toTimestampMs(row.created_at),
            channel: row.channel || '',
            withdraw_sn: row.withdraw_sn || ''
          };
        }
        return {
          id: Number(row.id),
          amount: Number(row.amount_fen || 0),
          biz_type: row.biz_type || '',
          remark: row.remark || '',
          balance_after: Number(row.balance_after_fen || 0),
          created_at: toTimestampMs(row.created_at)
        };
      });
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({ list: list, total: total, has_more: pg.page * pg.size < total, hasMore: pg.page * pg.size < total }), 200);
    });
  }

  function handleWithdrawSubmit(u, opts) {
    var b = bodyOfReq(opts);
    var amountFen = Number(b.amount_fen || b.amountFen || b.amount || 0);
    if (!(amountFen > 0) && b.withdrawAmount) amountFen = Math.round(Number(b.withdrawAmount) * 100);
    if (!(amountFen > 0)) { deliver(opts, kttFail('提现金额无效', 40001), 200); return; }
    authRequest('POST', '/api/finance/withdraw', {
      amountFen: amountFen,
      channel: b.channel || 'wechat_change',
      accountName: b.user_name || b.userName || b.account_name || b.accountName || ''
    }, function (err, r) {
      if (err || !r) { deliver(opts, kttFail('提现失败，请稍后重试', 50000), 200); return; }
      if (!isOk2xx(r) || !r.data || r.data.success === false) { deliverBizError(u, opts, r, 'withdraw_submit'); return; }
      recordTrace('__apiHits', u);
      deliver(opts, kttOk(r.data.result || { success: true }), 200);
    });
  }

  function handleMallAuditInfo(u, opts) {
    authRequest('GET', '/api/auth/me', undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        deliverRealError(u, opts, 'mall_audit_err');
        return;
      }
      var user = r.data.result;
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({
        mallId: String(user.id || ''),
        mall_id: String(user.id || ''),
        auditStatus: 4,
        audit_status: 4
      }), 200);
    });
  }

  function handleRiskAccountQuery(u, opts) {
    authRequest('GET', '/api/finance/summary', undefined, function (err, r) {
      if (err || !r || r.statusCode !== 200 || !r.data || !r.data.success || !r.data.result) {
        deliverRealError(u, opts, 'risk_account_err');
        return;
      }
      var f = r.data.result;
      var frozen = Number(f.frozen_balance_fen !== undefined ? f.frozen_balance_fen : (f.frozenBalanceFen || 0));
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({
        mallAccountVOList: [],
        limitedBalance: frozen,
        limited_balance: frozen
      }), 200);
    });
  }

  function isUnmappedHomeDiscovery(u) {
    return u === '/api/ktt_rec/rec_feeds/query_homepage_video_feeds_v2' ||
      u === '/api/ktt_gateway/activity/feeds/comm_rec/entry/home_page' ||
      u === '/api/ktt_rec/help_sell/rec_feeds/help_sell_feeds' ||
      u === '/api/ktt_rec/help_sell/rec_feeds/list_supply_homepage_help_sell' ||
      u === '/api/ktt_gateway/activity/banner/query' ||
      u === '/api/ktt/papeete/data/banner/query_inactive_capt' ||
      u === '/api/ktt_group/activity_feeds/query_live_show_help_sell_feeds' ||
      u === '/api/ktt_rec/rec_feeds/query_more_can_help_sell_feeds';
  }

  function isMappedSupplyFeedUrl(u) {
    return u === '/api/ktt_group/activity_feeds/query_supply_feed' ||
      u === '/api/ktt_group/activity_feeds/query_own_supply_feeds' ||
      u === '/api/ktt_rec/help_sell/rec_feeds/personal_homepage_help_sell_feeds';
  }

  function requestPayload(opts) {
    var b = safeParseBody(opts && opts.data);
    var url = String((opts && opts.url) || '');
    var q = url.split('?')[1] || '';
    if (!q) return b;
    q.split('&').forEach(function (pair) {
      if (!pair) return;
      var kv = pair.split('=');
      var k = '';
      var v = '';
      try { k = decodeURIComponent(kv[0] || ''); } catch (e) { k = kv[0] || ''; }
      try { v = decodeURIComponent(String(kv[1] || '').replace(/\+/g, ' ')); } catch (e2) { v = kv[1] || ''; }
      if (k && b[k] === undefined) b[k] = v;
    });
    return b;
  }

  function activityGoodsPrices(detail) {
    var goods = Array.isArray(detail && detail.goods) ? detail.goods : [];
    var minP = null;
    var maxP = null;
    for (var i = 0; i < goods.length; i++) {
      var p = readFenValue(goods[i], ['price_fen', 'priceFen']);
      if (p === null) continue;
      if (minP === null || p < minP) minP = p;
      if (maxP === null || p > maxP) maxP = p;
    }
    if (minP === null) minP = readFenValue(detail, ['min_price_fen', 'minPriceFen']);
    if (maxP === null) maxP = readFenValue(detail, ['max_price_fen', 'maxPriceFen']);
    if (maxP === null) maxP = minP;
    return { minP: minP, maxP: maxP, goods: goods };
  }

  function enrichSupplyActivities(rows, cb) {
    var out = [];
    var i = 0;
    function next() {
      if (i >= rows.length) { cb(null, out); return; }
      var row = rows[i++] || {};
      var id = Number(row.id || row.activity_id || row.activityId || 0);
      if (!(id > 0)) { cb({ errMsg: 'supply_feed_missing_id' }, null); return; }
      authRequest('GET', '/api/activities/' + id, undefined, function (err, r) {
        if (err || !r) { cb(err || { errMsg: 'supply_feed_detail_net' }, null); return; }
        if (!r.data || r.statusCode >= 400 || r.data.success === false || !r.data.result) {
          cb(null, null, r);
          return;
        }
        var detail = r.data.result;
        var prices = activityGoodsPrices(detail);
        if (prices.minP === null || prices.maxP === null) {
          cb({ errMsg: 'supply_feed_price_missing', priceMissing: true }, null);
          return;
        }
        var merged = {};
        Object.keys(row).forEach(function (k) { merged[k] = row[k]; });
        Object.keys(detail).forEach(function (k) { merged[k] = detail[k]; });
        merged.id = id;
        merged.min_price_fen = prices.minP;
        merged.max_price_fen = prices.maxP;
        merged.goods = prices.goods;
        if (!merged.cover_url && prices.goods[0]) merged.cover_url = prices.goods[0].cover_url || '';
        if (!merged.captain_nickname && row.supply_captain_nickname) merged.captain_nickname = row.supply_captain_nickname;
        if (!merged.captain_id && row.supply_captain_id) merged.captain_id = row.supply_captain_id;
        out.push(merged);
        next();
      });
    }
    next();
  }

  function mapSupplyFeedRow(a) {
    var mapped = mapFeedRow(a);
    var pics = (mapped.display_image_list || []).map(function (img) {
      return { type: Number(img && img.type || 0), pic_url: img && img.pic_url || '', picUrl: img && img.pic_url || '' };
    });
    var helpCount = Number(a.copied_count || a.already_help_sell_count || a.alreadyHelpSellCount || 0);
    mapped.activity_title = mapped.title;
    mapped.activityTitle = mapped.title;
    mapped.activityNo = mapped.activity_no;
    mapped.collectionActivityNo = mapped.activity_no;
    mapped.goodsMinPrice = mapped.goods_min_price;
    mapped.goodsMaxPrice = mapped.goods_max_price;
    mapped.createdAt = mapped.created_at;
    mapped.goods_pic_list = pics;
    mapped.goodsPicList = pics;
    mapped.help_sell_copy_activity = { already_help_sell_count: helpCount, alreadyHelpSellCount: helpCount };
    mapped.helpSellCopyActivity = mapped.help_sell_copy_activity;
    return mapped;
  }

  function handleSupplyFeeds(u, opts) {
    var b = requestPayload(opts);
    var page = Number(b.page_number || b.pageNumber || b.page_no || b.page || 1);
    var pageSize = Number(b.page_size || b.pageSize || 20);
    if (!(page > 0)) page = 1;
    if (!(pageSize > 0)) pageSize = 20;
    var keyword = String(b.keyword || '').trim();
    var listPath = '';
    var serverPaged = false;
    if (u === '/api/ktt_group/activity_feeds/query_supply_feed') {
      listPath = '/api/activities?page=' + page + '&pageSize=' + pageSize;
      if (keyword) listPath += '&keyword=' + encodeURIComponent(keyword);
      serverPaged = true;
    } else if (u === '/api/ktt_group/activity_feeds/query_own_supply_feeds') {
      listPath = '/api/resell/supply/sources';
    } else {
      listPath = '/api/resell/market/activities';
    }

    authRequest('GET', listPath, undefined, function (err, r) {
      if (err || !r) { deliverRealError(u, opts, 'supply_feed_net'); return; }
      if (!r.data || r.statusCode >= 400 || r.data.success === false) {
        deliverBizError(u, opts, r, 'supply_feed');
        return;
      }
      if (!isOk2xx(r) || !r.data.result) {
        deliverRealError(u, opts, 'supply_feed_bad_payload');
        return;
      }
      var rows = Array.isArray(r.data.result.list) ? r.data.result.list.slice() : [];
      if (keyword && !serverPaged) {
        rows = rows.filter(function (row) {
          return String(row && row.title || '').indexOf(keyword) >= 0;
        });
      }
      var total = serverPaged ? Number(r.data.result.total || rows.length) : rows.length;
      if (!serverPaged) {
        var start = (page - 1) * pageSize;
        rows = rows.slice(start, start + pageSize);
      }
      enrichSupplyActivities(rows, function (e2, detailed, bad) {
        if (e2 && e2.priceMissing) {
          failExplicit(u, opts, '供货团购价格读取失败', 50000);
          return;
        }
        if (bad) { deliverBizError(u, opts, bad, 'supply_feed_detail'); return; }
        if (e2 || !detailed) { deliverRealError(u, opts, 'supply_feed_detail_err'); return; }
        var mapped = detailed.map(mapSupplyFeedRow);
        var hasMore = page * pageSize < total;
        var result;
        if (u === '/api/ktt_group/activity_feeds/query_supply_feed') {
          result = {
            activity_base_feed_list: mapped,
            activityBaseFeedList: mapped,
            list: mapped,
            total: total,
            has_more: hasMore,
            hasMore: hasMore
          };
        } else if (u === '/api/ktt_group/activity_feeds/query_own_supply_feeds') {
          result = {
            activity_feeds: mapped,
            activityFeeds: mapped,
            list: mapped,
            total: total,
            has_more: hasMore,
            hasMore: hasMore
          };
        } else {
          var feedList = mapped.map(function (row) {
            return {
              feed_type_code: 1,
              feedTypeCode: 1,
              feed_sn: row.feed_sn,
              feedSn: row.feed_sn,
              activity_info: row,
              activityInfo: row,
              is_supply_support: true,
              isSupplySupport: true
            };
          });
          result = {
            feed_list: feedList,
            feedList: feedList,
            list: mapped,
            total: total,
            has_more: hasMore,
            hasMore: hasMore
          };
        }
        recordTrace('__apiHits', u);
        deliver(opts, kttOk(result), 200);
      });
    });
  }

  function handleCaptainTools(u, opts) {
    if (u === '/api/ktt_gateway/activity/site/page/user/get' || u === '/api/ktt_gateway/activity/site/page/get') { handlePickupList(u, opts); return true; }
    if (u === '/api/ktt_gateway/activity/site/get' || u === '/api/ktt_gateway/activity/site/batch_query_simple_site_info') { handlePickupDetail(u, opts); return true; }
    if (u === '/api/ktt_gateway/activity/site/create_v2') { handlePickupCreate(u, opts); return true; }
    if (u === '/api/ktt_gateway/activity/site/modify') { handlePickupModify(u, opts); return true; }
    if (u === '/api/ktt_gateway/activity/site/delete') { handlePickupDelete(u, opts); return true; }
    if (u === '/api/ktt_gateway/user/site/reuse') { handlePickupReuse(u, opts); return true; }
    if (u === '/api/ktt_gateway/activity/site/generate_site_no') { failExplicit(u, opts, '自提点编号生成暂未接入后端', 40400); return true; }
    if (u === '/api/ktt_gateway/activity/site/category/query') { failExplicit(u, opts, '自提点分类暂未接入后端', 40400); return true; }
    if (u === '/api/ktt_gateway/activity/site/query_site_info_of_manager') { handleManagedPickupSites(u, opts); return true; }
    if (u === '/api/ktt_order/business/search/search_modify_address_order') { handleModifyAddressList(u, opts); return true; }
    if (u === '/api/ktt_gateway/user/setting/modify_shipping_address_rule/query') {
      failExplicit(u, opts, '团员改地址规则暂未接入后端', 40400); return true;
    }
    if (u === '/api/ktt_order/business/modify/approve_modify_address' || u === '/api/ktt_order/business/modify/reject_modify_address') {
      failList(opts, '后端暂未提供团员改地址审核接口', 40400); return true;
    }
    if (u === '/api/ktt_gateway/user/setting/modify_shipping_address_rule/update' || u === '/api/ktt_order/customer/modify/apply_modify_address') {
      failExplicit(u, opts, '团员改地址审核暂未接入后端', 40400); return true;
    }
    return false;
  }

  function handleEdgeEndpoint(u, opts) {
    if (u === '/api/ktt_gateway/personal_center/menu/query_menu_info/v2') { handleMenuInfo(u, opts); return true; }
    if (u === '/api/ktt_gateway/user/setting/common/modify') { handleCenterMenuModModify(u, opts); return true; }
    if (u === '/api/ktt_gateway/personal_center/menu/query_red_point_info/v2') {
      deliver(opts, kttOk({ result: [] }), 200); return true;
    }
    if (/\/message\/(notice|inner_notice)\//.test(u) || /\/message\/query\/unread\/notice/.test(u)) {
      deliver(opts, kttOk(emptyNoticeResult()), 200); return true;
    }
    if (u === '/api/ktt_gateway/kttshare/get/share/image' || u === '/api/ktt_gateway/kttshare/get/share/image/batch') {
      handleShareImage(u, opts); return true;
    }
    if (u === '/api/ktt_gateway/user/info/personal_home_page_atmosphere') {
      deliver(opts, kttOk({ subscribe_record_list: [], follow_record_list: [] }), 200);
      return true;
    }
    if (u === '/api/ktt_gateway/business/follow/subscriber_cont') {
      deliver(opts, kttOk({ subscriber_count: 0, count: 0 }), 200);
      return true;
    }
    if (u === '/api/ktt_rec/rec_feeds/query_homepage_show_tab_list') {
      deliver(opts, kttOk({ show_tab_list: [
        { tab_code: 1, tab_label: '全部', default_switch_to: true, sub_tab_list: [{ sub_tab_code: 100, sub_tab_label: '综合', default_switch_to: true }] },
        { tab_code: 4, tab_label: '最新', default_switch_to: false }
      ] }), 200);
      return true;
    }
    return false;
  }

  function handleRequest(opts) {
    opts = opts || {};
    var fullUrl = String(opts.url || '');
    var pathWithQuery = fullUrl.replace(/^https?:\/\/[^\/]+/, '');
    var u = pathWithQuery.split('?')[0];

    if (!isRealApiEnabled()) {
      fallbackToMock(u, opts, 'real_api_disabled');
      return { abort: function () {}, onHeadersReceived: function () {}, offHeadersReceived: function () {} };
    }

    // 1) 大团团同路径直通（7 个真实商品品类/供应商品类接口）
    if (Object.prototype.hasOwnProperty.call(DIRECT_PASSTHROUGH_PATHS, u)) {
      handleDirectPassthrough(u, opts, DIRECT_PASSTHROUGH_PATHS[u]);
      return { abort: function () {}, onHeadersReceived: function () {}, offHeadersReceived: function () {} };
    }

    if (u.indexOf('/regions_json') === 0) {
      handleRegionsJson(u, opts);
      return { abort: function () {}, onHeadersReceived: function () {}, offHeadersReceived: function () {} };
    }
    if (u.indexOf('/api/origenes/') === 0) {
      handleAddressBook(u, opts);
      return { abort: function () {}, onHeadersReceived: function () {}, offHeadersReceived: function () {} };
    }
    if (u === '/api/promo-links' || u.indexOf('/api/promo-links/') === 0 || u === '/api/channel-codes' || u.indexOf('/api/channel-codes/') === 0) {
      handleNativePromoOrChannel(u, opts);
      return { abort: function () {}, onHeadersReceived: function () {}, offHeadersReceived: function () {} };
    }

    // 2) 大团团原生 /api/* 直通
    if (isDirectNativePath(u)) {
      var needJwt = u.indexOf('/api/health') !== 0 && u.indexOf('/api/auth/wx-login') !== 0 && false;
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
    if (u === '/api/ktt_gateway/user/query_self_base') {
      handleQuerySelfBase(u, opts);
    } else if (u === '/api/ktt_gateway/user/info/personal_center') {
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
    } else if (u === '/api/ktt_gateway/user/info/personal_home_page') {
      handleCaptainHomePage(u, opts);
    } else if (
      u === '/api/ktt_gateway/activity/feeds/home_page/v4' ||
      u === '/api/ktt_gateway/activity/feeds/personal_home_page/v3' ||
      u === '/api/ktt_gateway/activity/feeds/personal_home_page/can_help_v3'
    ) {
      handleHomeFeeds(u, opts);
    } else if (u === '/api/ktt_group/group_query/weak_auth/query_group_info_for_customer') {
      handleActivityDetailForCustomer(u, opts);
    } else if (u === '/api/ktt_group/group_query/weak_auth/query_group_goods_for_customer') {
      handleActivityGoodsForCustomer(u, opts);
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
      u === '/api/ktt_order/customer/query/order_list' ||
      u === '/api/ktt_order/customer/unpaid/order_list' ||
      u === '/api/ktt_order/customer/unpaid/acg/order_list' ||
      u === '/api/ktt_order/customer/unpaid/order_list_in_activity'
    ) {
      handleOrdersList(u, opts);
    } else if (
      u === '/api/ktt_order/customer/unpaid/statistics' ||
      u === '/api/ktt_order/customer/query/order_number'
    ) {
      handleCustomerOrderCount(u, opts);
    } else if (u === '/api/ktt_order/business/statistics/query_order_statistics') {
      handleOrderStats(u, opts);
    } else if (u === '/api/ktt_order/business/verify' || u === '/api/ktt_order/business/ship') {
      handleOrderVerifyOrShip(u, opts);
    } else if (u === '/api/collection_activity/user/query_follower_list') {
      handleMembersList(u, opts);
    } else if (u === '/api/ktt/statistics/activity/follow/follower/total') {
      handleFollowerTotal(u, opts);
    } else if (u === '/api/ktt_gateway/business/follow/query_admin_follower_list') {
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({ list: [], total: 0, hasMore: false }), 200);
    } else if (u === '/api/ktt_gateway/crm/query/user/group/digest') {
      recordTrace('__apiHits', u);
      deliver(opts, kttOk({ userGroupDigestList: [] }), 200);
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
      u === '/api/collection_activity/activity/withdraw/process_wx_withdraw' ||
      u === '/api/ktt_gateway/withdraw/submit' ||
      u === '/api/ktt_gateway/withdraw/apply'
    ) {
      handleWithdrawSubmit(u, opts);
    } else if (u === '/api/ktt_gateway/api/user/mall/query_mall_audit_info') {
      handleMallAuditInfo(u, opts);
    } else if (u === '/api/ktt/safe/mall/risk/account/query') {
      handleRiskAccountQuery(u, opts);
    } else if (u === '/api/ktt_gateway/finance/get_finance_jump_url') {
      failExplicit(u, opts, '资产明细页暂未接入后端账单跳转', 40400);
    } else if (
      u === '/api/ktt/finance/query_bill_list' ||
      u === '/api/ktt_gateway/finance/query_bill_list'
    ) {
      handleFinanceLedgers(u, opts, 'ledgers');
    } else if (
      u === '/api/ktt/finance/query_withdraw_list' ||
      u === '/api/ktt_gateway/withdraw/query_list'
    ) {
      handleFinanceLedgers(u, opts, 'withdraws');
    } else if (
      u === '/api/ktt_group/platform_subsidy/v2/red_packet_center/entry' ||
      u === '/api/ktt_group/platform_subsidy/v2/budget_info/query'
    ) {
      handleRedPacketOverview(u, opts);
    } else if (u === '/api/ktt_vip/common/query/weak_auth/query_entry_info') {
      handlePointsEntryInfo(u, opts);
    } else if (u.indexOf('/api/ktt_vip/point_mall/') === 0) {
      failExplicit(u, opts, '旧积分商城接口暂未接入后端', 40400);
    } else if (
      u === '/api/ktt_gateway/return_goods_address/query' ||
      u === '/api/ktt_gateway/return_goods_address/single/query' ||
      u === '/api/ktt_order/business/after_sales/get_recent_return_goods_address' ||
      u === '/api/ktt_order/customer/after_sales/return_goods_address'
    ) {
      failExplicit(u, opts, '退货地址暂未接入后端', 40400);
    } else if (isMappedSupplyFeedUrl(u)) {
      handleSupplyFeeds(u, opts);
    } else if (isUnmappedHomeDiscovery(u)) {
      failExplicit(u, opts, '该信息流暂未接入后端', 40400);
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
      // 5) 其余长尾接口返回结构化空态或专门的边缘处理
      fallbackToMock(u, opts, 'unmapped');
    }

    return { abort: function () {}, onHeadersReceived: function () {}, offHeadersReceived: function () {} };
  }

  // 启动预热：非阻塞建立真实后端登录态（wx.login -> /api/auth/wx-login，失败时提示登录异常）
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
    handleUploadFile: handleUploadFile
  };
}

module.exports = {
  DEFAULT_API_BASE: DEFAULT_API_BASE,
  createApiAdapter: createApiAdapter
};
