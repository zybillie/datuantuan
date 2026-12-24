$gwx7_XC_25 = (function (
    _,
    _v,
    _n,
    _p,
    _s,
    _wp,
    _wl,
    $gwn,
    $gwl,
    $gwh,
    wh,
    $gstack,
    $gwrt,
    gra,
    grb,
    TestTest,
    wfor,
    _ca,
    _da,
    _r,
    _rz,
    _o,
    _oz,
    _1,
    _1z,
    _2,
    _2z,
    _m,
    _mz,
    nv_getDate,
    nv_getRegExp,
    nv_console,
    nv_parseInt,
    nv_parseFloat,
    nv_isNaN,
    nv_isFinite,
    nv_decodeURI,
    nv_decodeURIComponent,
    nv_encodeURI,
    nv_encodeURIComponent,
    $gdc,
    nv_JSON,
    _af,
    _gv,
    _ai,
    _grp,
    _gd,
    _gapi,
    $ixc,
    _ic,
    _w,
    _ev,
    _tsd
) {
    return function (path, global) {
        if (typeof global === 'undefined') {
            if (typeof __GWX_GLOBAL__ === 'undefined') {
                global = {};
            } else {
                global = __GWX_GLOBAL__;
            }
        }
        if (typeof __WXML_GLOBAL__ === 'undefined') {
            __WXML_GLOBAL__ = {};
        }
        __WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
        var e_ = {};
        if (typeof global.entrys === 'undefined') {
            global.entrys = {};
        }
        e_ = global.entrys;
        var d_ = {};
        if (typeof global.defines === 'undefined') {
            global.defines = {};
        }
        d_ = global.defines;
        var f_ = {};
        if (typeof global.modules === 'undefined') {
            global.modules = {};
        }
        f_ = global.modules || {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_25 || [];
        function gz$gwx7_XC_25_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_25_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_25_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_25_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'hasActivity']]);
                Z([3, 'gd0']);
                Z([3, 'handleImpr']);
                Z([3, 'navToGroupDetail']);
                Z([3, 'gd5']);
                Z([3, 'gd8']);
                Z([[6], [[7], [3, 'hotFeedsOrganizer']], [3, 'avatar']]);
                Z([[6], [[7], [3, 'hotFeedsOrganizer']], [3, 'avatarFrame']]);
                Z([3, 'gd9']);
                Z(z[7]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'hotFeedsActivity']], [3, 'discountInfoList']], [3, 'length']],
                    [[6], [[7], [3, 'hotFeedsActivity']], [3, 'redPacketGroup']]
                ]);
                Z([[6], [[7], [3, 'hotFeedsActivity']], [3, 'redPacketGroup']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'hotFeedsActivity']], [3, 'goodsPicList']],
                    [[6], [[6], [[7], [3, 'hotFeedsActivity']], [3, 'goodsPicList']], [3, 'length']]
                ]);
                Z([[6], [[7], [3, 'hotFeedsActivity']], [3, 'goodsPicList']]);
                Z([3, 'index']);
                Z([3, 'gef']);
                Z([3, 'geg']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'picUrl']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'img']], [3, 'type']],
                        [[6], [[7], [3, 'feedsImgDisplayType']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[7], [3, 'img']], [3, 'picUrl']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_25_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_25_1;
        }
        function gz$gwx7_XC_25_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_25_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_25_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_25_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '物流管理']);
                Z([3, 'gbc']);
                Z([3, 'ghy']);
                Z([3, 'gmd']);
                Z([[6], [[7], [3, 'shipCompanyInfo']], [3, 'logoUrl']]);
                Z([[7], [3, 'courierMobile']]);
                Z([[7], [3, 'finishLoading']]);
                Z([[6], [[7], [3, 'logisticsInfoList']], [3, 'length']]);
                Z([[7], [3, 'logisticsInfoList']]);
                Z([3, 'index']);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'foldLogistics']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [1, 0]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!=='],
                        [
                            [2, '-'],
                            [[6], [[7], [3, 'logisticsInfoList']], [3, 'length']],
                            [1, 1]
                        ],
                        [[7], [3, 'index']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'foldLogistics']]
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [1, 1]
                    ],
                    [1, '物流信息尚未更新'],
                    [1, '暂不支持快递公司的查询']
                ]);
                Z([[7], [3, 'activityNo']]);
                Z(z[14]);
                Z([[7], [3, 'tracking']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_25_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_25_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_25 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_25 = true;
        var x = ['./packageToB/a/b/a.wxml', './packageToB/pages/logisticsList/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_25_1();
            var o68 = _v();
            _(r, o68);
            if (_oz(z, 0, e, s, gg)) {
                o68.wxVkey = 1;
                var x78 = _n('v');
                _rz(z, x78, 'class', 1, e, s, gg);
                var o88 = _n('e');
                _rz(z, o88, 'bind:onImpr', 2, e, s, gg);
                _(x78, o88);
                var f98 = _mz(z, 'v', ['bindtap', 3, 'class', 1], [], e, s, gg);
                var oB9 = _n('v');
                _rz(z, oB9, 'class', 5, e, s, gg);
                var oD9 = _n('g');
                _rz(z, oD9, 'src', 6, e, s, gg);
                _(oB9, oD9);
                var cC9 = _v();
                _(oB9, cC9);
                if (_oz(z, 7, e, s, gg)) {
                    cC9.wxVkey = 1;
                    var lE9 = _mz(z, 'g', ['externalClass', 8, 'src', 1], [], e, s, gg);
                    _(cC9, lE9);
                }
                cC9.wxXCkey = 1;
                cC9.wxXCkey = 3;
                _(f98, oB9);
                var c08 = _v();
                _(f98, c08);
                if (_oz(z, 10, e, s, gg)) {
                    c08.wxVkey = 1;
                    var aF9 = _v();
                    _(c08, aF9);
                    if (_oz(z, 11, e, s, gg)) {
                        aF9.wxVkey = 1;
                    }
                    aF9.wxXCkey = 1;
                }
                var hA9 = _v();
                _(f98, hA9);
                if (_oz(z, 12, e, s, gg)) {
                    hA9.wxVkey = 1;
                    var tG9 = _v();
                    _(hA9, tG9);
                    var eH9 = function (oJ9, bI9, xK9, gg) {
                        var fM9 = _n('v');
                        _rz(z, fM9, 'class', 15, oJ9, bI9, gg);
                        var hO9 = _mz(z, 'g', ['externalClass', 16, 'mode', 1, 'src', 2], [], oJ9, bI9, gg);
                        _(fM9, hO9);
                        var cN9 = _v();
                        _(fM9, cN9);
                        if (_oz(z, 19, oJ9, bI9, gg)) {
                            cN9.wxVkey = 1;
                        }
                        cN9.wxXCkey = 1;
                        _(xK9, fM9);
                        return xK9;
                    };
                    tG9.wxXCkey = 4;
                    _2z(z, 13, eH9, e, s, gg, tG9, 'item', 'index', 'index');
                }
                c08.wxXCkey = 1;
                hA9.wxXCkey = 1;
                hA9.wxXCkey = 3;
                _(x78, f98);
                _(o68, x78);
            }
            o68.wxXCkey = 1;
            o68.wxXCkey = 3;
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_25_2();
            var cQ9 = _n('r');
            _rz(z, cQ9, 'style', 0, e, s, gg);
            var oR9 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cQ9, oR9);
            var lS9 = _n('v');
            _rz(z, lS9, 'class', 2, e, s, gg);
            var eV9 = _n('v');
            _rz(z, eV9, 'class', 3, e, s, gg);
            var oX9 = _mz(z, 'g', ['externalClass', 4, 'src', 1], [], e, s, gg);
            _(eV9, oX9);
            var bW9 = _v();
            _(eV9, bW9);
            if (_oz(z, 6, e, s, gg)) {
                bW9.wxVkey = 1;
            }
            bW9.wxXCkey = 1;
            _(lS9, eV9);
            var aT9 = _v();
            _(lS9, aT9);
            if (_oz(z, 7, e, s, gg)) {
                aT9.wxVkey = 1;
                var xY9 = _v();
                _(aT9, xY9);
                if (_oz(z, 8, e, s, gg)) {
                    xY9.wxVkey = 1;
                    var oZ9 = _v();
                    _(xY9, oZ9);
                    var f19 = function (h39, c29, o49, gg) {
                        var o69 = _v();
                        _(o49, o69);
                        if (_oz(z, 11, h39, c29, gg)) {
                            o69.wxVkey = 1;
                            var l79 = _v();
                            _(o69, l79);
                            if (_oz(z, 12, h39, c29, gg)) {
                                l79.wxVkey = 1;
                            }
                            l79.wxXCkey = 1;
                        }
                        o69.wxXCkey = 1;
                        return o49;
                    };
                    oZ9.wxXCkey = 2;
                    _2z(z, 9, f19, e, s, gg, oZ9, 'item', 'index', 'index');
                } else {
                    xY9.wxVkey = 2;
                    var a89 = _n('bw');
                    _rz(z, a89, 'hintText', 13, e, s, gg);
                    _(xY9, a89);
                }
                xY9.wxXCkey = 1;
                xY9.wxXCkey = 3;
            }
            var tU9 = _v();
            _(lS9, tU9);
            if (_oz(z, 14, e, s, gg)) {
                tU9.wxVkey = 1;
                var t99 = _mz(z, 't5', ['activityNo', 15, 'trackingData', 1], [], e, s, gg);
                _(tU9, t99);
            }
            aT9.wxXCkey = 1;
            aT9.wxXCkey = 3;
            tU9.wxXCkey = 1;
            tU9.wxXCkey = 3;
            _(cQ9, lS9);
            var e09 = _n('an');
            _rz(z, e09, 'id', 17, e, s, gg);
            _(cQ9, e09);
            var bA0 = _n('t');
            _(cQ9, bA0);
            _(r, cQ9);
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        if (path && e_[path]) {
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx7_XC_25';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                try {
                    main(env, {}, root, global);
                    _tsd(root);
                } catch (err) {
                    console.log('CatchClause', err);
                    console.log('CatchClause', err);
                    console.log(err);
                }
                g = '';
                return root;
            };
        }
    };
})(
    __g.a,
    __g.b,
    __g.c,
    __g.d,
    __g.e,
    __g.f,
    __g.g,
    __g.h,
    __g.i,
    __g.j,
    __g.k,
    __g.l,
    __g.m,
    __g.n,
    __g.o,
    __g.p,
    __g.q,
    __g.r,
    __g.s,
    __g.t,
    __g.u,
    __g.v,
    __g.w,
    __g.x,
    __g.y,
    __g.z,
    __g.A,
    __g.B,
    __g.C,
    __g.D,
    __g.E,
    __g.F,
    __g.G,
    __g.H,
    __g.I,
    __g.J,
    __g.K,
    __g.L,
    __g.M,
    __g.N,
    __g.O,
    __g.P,
    __g.Q,
    __g.R,
    __g.S,
    __g.T,
    __g.U,
    __g.V,
    __g.W,
    __g.X,
    __g.Y,
    __g.Z,
    __g.aa
);
if (__vd_version_info__.delayedGwx || false) {
    $gwx7_XC_25();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/a/b/a.wxml'] = [$gwx7_XC_25, './packageToB/a/b/a.wxml'];
} else {
    __wxAppCode__['packageToB/a/b/a.wxml'] = $gwx7_XC_25('./packageToB/a/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/logisticsList/index.wxml'] = [$gwx7_XC_25, './packageToB/pages/logisticsList/index.wxml'];
} else {
    __wxAppCode__['packageToB/pages/logisticsList/index.wxml'] = $gwx7_XC_25('./packageToB/pages/logisticsList/index.wxml');
}
__wxRoute = 'packageToB/a/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/a/b/a.js';
define(
    'packageToB/a/b/a.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        var t = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var i = {
            url: '/api/ktt_group/activity_feeds/query_hot_feeds',
            $c: true,
            $s: true
        };
        var e = (t) => {
            var { min: i, max: e } = t;
            return i === e ? a.N.price(i, 100) : a.N.price(i, 100) + '-' + a.N.price(e, 100);
        };
        (0, a.p)({
            p: {
                activityNo: String,
                trackingData: [3, {}]
            },
            d: {
                FEEDS_IMG_DISPLAY_TYPE: a.a0,
                hasActivity: false,
                hotFeedsOrganizer: {
                    avatar: '',
                    avatarFrame: '',
                    userName: '',
                    userNo: ''
                },
                hotFeedsActivity: {
                    activityNo: '',
                    activityStatus: a.M.DOING,
                    visitCount: 0,
                    participateCount: 0,
                    activityTitle: '',
                    goodsPriceRange: 0,
                    redPacketGroup: false,
                    discountInfoList: [],
                    goodsPicList: []
                }
            },
            lifetimes: {
                attached() {
                    this.loadHotFeeds();
                }
            },
            m: {
                loadHotFeeds: (0, a._)(function () {
                    var that = this;
                    return (0, a.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, i),
                                    {},
                                    {
                                        noErrorToast: true,
                                        data: {
                                            currentActivityNo: that.activityNo
                                        }
                                    }
                                )
                            )
                            .catch(a.e),
                        function (t) {
                            if (t && t.success) {
                                var { organizer: i, activity: o } = t.result || {};
                                var s = !!Object.keys(t.result || {}).length;
                                that.s({
                                    hasActivity: s
                                });
                                if (s) {
                                    var { avatar: c, avatarFrame: n, userName: v, userNo: u } = i || {};
                                    var {
                                        activityNo: d,
                                        displayType: p,
                                        activityStatus: y,
                                        visitCount: l = 0,
                                        participateCount: g = 0,
                                        activityTitle: h,
                                        goodsMinPrice: m = 0,
                                        goodsMaxPrice: N = 0,
                                        redPacketGroup: _,
                                        promoInfo: k,
                                        mallCouponEventVo: f,
                                        goodsPicList: F = []
                                    } = o || {};
                                    that.s({
                                        hotFeedsOrganizer: {
                                            avatar: c,
                                            avatarFrame: n,
                                            userName: v,
                                            userNo: u
                                        },
                                        hotFeedsActivity: {
                                            activityNo: d,
                                            displayType: p,
                                            activityStatus: y,
                                            visitCount: l,
                                            participateCount: g,
                                            activityTitle: h,
                                            goodsPriceRange: e({
                                                min: m,
                                                max: N
                                            }),
                                            redPacketGroup: _,
                                            discountInfoList: (0, a.jr)({
                                                promoInfo: k,
                                                mallCouponEventVo: f
                                            }),
                                            goodsPicList: F
                                        }
                                    });
                                }
                            }
                        }
                    );
                }),
                na() {
                    var { trackingData: t } = this;
                    this.$click({
                        page_el_sn: t.captainBtn
                    });
                    var i = (0, a.k)(this.hotFeedsOrganizer, 'userNo');
                    if (i) {
                        (0, a.O)({
                            url: a.L.captain,
                            params: {
                                user_no: i
                            }
                        });
                    }
                },
                navToGroupDetail() {
                    var { trackingData: t } = this;
                    this.$click({
                        page_el_sn: t.activityBlock
                    });
                    var { activityNo: i, displayType: e } = this.hotFeedsActivity || {};
                    if (i) {
                        (0, a.bK)(i, {
                            displayType: e
                        });
                    }
                },
                handleImpr() {
                    var { trackingData: t } = this;
                    this.$impr({
                        page_el_sn: t.activityRecommendationBlock
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/a/b/a.js'
    }
);
require('./packageToB/a/b/a.js');
__wxRoute = 'packageToB/pages/logisticsList/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/logisticsList/index.js';
define(
    'packageToB/pages/logisticsList/index.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        var i = require('../../../@babel/runtime/w');
        var o = require('../../../c');
        var t = require('../../$/a5');
        var r = require('../../c');
        require('../../../n/bh/a');
        var a = (0, o.u)('wx/31ea');
        var e = /^(https|http)?:\/\/.+/;
        (0, t.p)({
            pageProperties: r.aZ,
            data: {
                logisticsInfoList: [],
                shipCompanyInfo: {},
                status: 0,
                companyName: '',
                shippingNo: '',
                finishLoading: false,
                orderSn: '',
                activityNo: '',
                foldLogistics: true,
                tracking: {
                    captainBtn: 5268768,
                    activityBlock: 5268769,
                    activityRecommendationBlock: 5268767
                },
                courier: '',
                courierMobile: ''
            },
            onLoad(i) {
                var { order_no: o = '', logistics_id: t = '', is_b: r = 0, logistics_biz_sn: a = '' } = i || {};
                this.setData({
                    orderSn: o
                });
                this.getLogisticTrace({
                    orderSn: o,
                    logisticsId: t,
                    logisticsBizSn: a,
                    isB: r
                });
                this.getOrderInfo();
            },
            copyTransportNum() {
                (0, o.P)({
                    data: this.shippingNo
                });
            },
            getLogisticTrace: (0, o._)(function (i) {
                var { orderSn: t, logisticsId: s, logisticsBizSn: n, isB: c } = i;
                var that = this;
                return (0, o.f)(
                    (c ? r.a$ : r.b0)({
                        data: {
                            orderSn: t,
                            logisticsId: s,
                            logisticsBizSn: n
                        }
                    }),
                    function (i) {
                        var { trackNo: t, shippingCompany: r, status: s = 2, shipVo: n = {}, expressTraceVolist: c = [] } = i || {};
                        var { phone: d = '', logoUrl: p = '' } = n || {};
                        var u = (0, o.k)(i, 'courier');
                        var h = (0, o.k)(i, 'courierMobile');
                        var g = e.test(p || '') ? p : a;
                        that.setData({
                            finishLoading: true,
                            status: s,
                            companyName: r,
                            shippingNo: t,
                            logisticsInfoList: (c || []).map((i) => ((i.fmtOperationTime = (i.operationTime || '').replace(/-/g, '/')), i)),
                            shipCompanyInfo: {
                                phone: d,
                                logoUrl: g
                            },
                            courier: u,
                            courierMobile: h
                        });
                    }
                );
            }),
            getOrderInfo: (0, o._)(function () {
                var that = this;
                var { orderSn: a } = that;
                return (0, o.G)(
                    (0, o.o)(function () {
                        return (0, o.f)(
                            that.$baseRequest(
                                i(
                                    i({}, r.a_),
                                    {},
                                    {
                                        data: {
                                            parentOrderSn: a
                                        },
                                        noErrorToast: true
                                    }
                                )
                            ),
                            function (i) {
                                var {
                                    result: { activityNo: o }
                                } = i;
                                that.setData({
                                    activityNo: o
                                });
                            }
                        );
                    }, o.q)
                );
            }),
            call() {
                var { shipCompanyInfo: i } = this;
                if (i.phone) {
                    uni.makePhoneCall({
                        phoneNumber: i.phone
                    });
                }
            },
            gotoOrderDetail() {
                var { orderSn: i } = this;
                (0, o.O)({
                    url: o.L.orderDetail,
                    params: {
                        order_sn: i
                    }
                });
            },
            handleFoldLogistics() {
                this.setData({
                    foldLogistics: !this.foldLogistics
                });
            },
            callUp: (0, o._)(function () {
                var that = this;
                return (0, o.f)(
                    that.$showModal({
                        title: '确定拨打电话：' + that.courierMobile + '吗？',
                        confirmText: '确认',
                        cancelText: '取消'
                    }),
                    function (o) {
                        if ((null == o ? void 0 : o.confirm) && that.courierMobile) {
                            uni.makePhoneCall({
                                phoneNumber: that.courierMobile
                            });
                        }
                    }
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/logisticsList/index.js'
    }
);
require('./packageToB/pages/logisticsList/index.js');
