$gwx5_XC_12 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx5_XC_12 || [];
        function gz$gwx5_XC_12_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'show']],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'activityFeedList']], [3, 'length']],
                        [[7], [3, 'showEmptyList']]
                    ]
                ]);
                Z([3, 'hot-feeds external-class']);
                Z([[7], [3, 'customHotFeedsHeader']]);
                Z([3, 'header']);
                Z([[7], [3, 'inAllFollowerGray']]);
                Z([[6], [[7], [3, 'activityFeedList']], [3, 'length']]);
                Z([3, 'loadHotFeeds']);
                Z([[7], [3, 'hasMoreHotFeeds']]);
                Z([[7], [3, 'isLoadingHotFeeds']]);
                Z([3, 'transparent']);
                Z([3, '没有更多团购了']);
                Z([1, 250]);
                Z([3, 'hotFeedsActivity']);
                Z([[7], [3, 'activityFeedList']]);
                Z([3, 'index']);
                Z([3, 'navToGroupDetail']);
                Z([3, 'aby']);
                Z([[7], [3, 'index']]);
                Z([3, 'fb']);
                Z([[6], [[7], [3, 'hotFeedsActivity']], [3, 'activityNo']]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'hotFeedsActivity']], [3, 'subActivityType']],
                        [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'LOTTERY']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'hotFeedsActivity']], [3, 'subActivityType']],
                        [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'SIGN_UP']]
                    ]
                ]);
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
                Z(z[14]);
                Z([3, 'ab_']);
                Z([3, 'ab-']);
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
                Z([[7], [3, 'showEmptyList']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1);
            return __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1;
        }
        function gz$gwx5_XC_12_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx5_XC_12_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'gk']);
                Z([3, 'bkc']);
                Z([3, 'be0']);
                Z([[6], [[7], [3, 'ACTION_PROP']], [3, 'PAY_SUCCESS_RECOMMEND']]);
                Z([3, 'bj8']);
                Z([3, 'aspectFill']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/c698']]]);
                Z([
                    a,
                    [3, 'margin-top: '],
                    [
                        [2, '-'],
                        [[7], [3, 'statusBarHeight']],
                        [1, 28]
                    ],
                    [3, 'px']
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'subscribeInfo']],
                    [[7], [3, 'showSubscribeBtn']]
                ]);
                Z([3, 'bj9']);
                Z([3, 'h']);
                Z(z[6]);
                Z([[6], [[7], [3, 'subscribeInfo']], [3, 'avatar']]);
                Z([3, '9926157']);
                Z([3, 'g3']);
                Z(z[15]);
                Z([1, false]);
                Z(z[6]);
                Z([1, 88]);
                Z([[6], [[7], [3, 'userInfo']], [3, 'avatar']]);
                Z([[7], [3, 'orderInfo']]);
                Z([3, 'bka']);
                Z([3, 'fj']);
                Z(z[17]);
                Z(z[6]);
                Z(z[19]);
                Z([[6], [[7], [3, 'orderInfo']], [3, 'thumbUrl']]);
                Z([3, 'bkb']);
                Z(z[17]);
                Z(z[6]);
                Z([1, 44]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/2d05.png.slim.png']);
                Z([[7], [3, 'collectionActivityNo']]);
                Z([[7], [3, 'TRACKING_INFO']]);
                Z(z[33]);
                Z([[6], [[7], [3, 'REC_SCENE_KEY']], [3, 'paySuccess']]);
                Z([3, 'onSubscribeChange']);
                Z([3, 'follow']);
                Z([[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']]);
                Z([3, '0']);
            })(__WXML_GLOBAL__.ops_cached.$gwx5_XC_12_2);
            return __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx5_XC_12 = z;
        __WXML_GLOBAL__.ops_init.$gwx5_XC_12 = true;
        var x = ['./pages/$/c4.wxml', './pages/paySuccessRecommend/paySuccessRecommend.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx5_XC_12_1();
            var oTXB = _v();
            _(r, oTXB);
            if (_oz(z, 0, e, s, gg)) {
                oTXB.wxVkey = 1;
                var xUXB = _n('v');
                _rz(z, xUXB, 'class', 1, e, s, gg);
                var oVXB = _v();
                _(xUXB, oVXB);
                if (_oz(z, 2, e, s, gg)) {
                    oVXB.wxVkey = 1;
                    var cXXB = _n('slot');
                    _rz(z, cXXB, 'name', 3, e, s, gg);
                    _(oVXB, cXXB);
                } else if (_oz(z, 4, e, s, gg)) {
                    oVXB.wxVkey = 2;
                } else {
                    oVXB.wxVkey = 3;
                }
                var fWXB = _v();
                _(xUXB, fWXB);
                if (_oz(z, 5, e, s, gg)) {
                    fWXB.wxVkey = 1;
                    var hYXB = _mz(z, 's', ['bind:loadMore', 6, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                    var oZXB = _v();
                    _(hYXB, oZXB);
                    var c1XB = function (l3XB, o2XB, a4XB, gg) {
                        var e6XB = _mz(z, 'v', ['bindtap', 15, 'class', 1, 'data-index', 2], [], l3XB, o2XB, gg);
                        var b7XB = _mz(z, 'e', ['bind:onImpr', 18, 'data-activity-no', 1], [], l3XB, o2XB, gg);
                        var o8XB = _v();
                        _(b7XB, o8XB);
                        if (_oz(z, 20, l3XB, o2XB, gg)) {
                            o8XB.wxVkey = 1;
                        }
                        var x9XB = _v();
                        _(b7XB, x9XB);
                        if (_oz(z, 21, l3XB, o2XB, gg)) {
                            x9XB.wxVkey = 1;
                            var fAYB = _v();
                            _(x9XB, fAYB);
                            if (_oz(z, 22, l3XB, o2XB, gg)) {
                                fAYB.wxVkey = 1;
                            }
                            fAYB.wxXCkey = 1;
                        }
                        var o0XB = _v();
                        _(b7XB, o0XB);
                        if (_oz(z, 23, l3XB, o2XB, gg)) {
                            o0XB.wxVkey = 1;
                            var cBYB = _v();
                            _(o0XB, cBYB);
                            var hCYB = function (cEYB, oDYB, oFYB, gg) {
                                var aHYB = _n('v');
                                _rz(z, aHYB, 'class', 26, cEYB, oDYB, gg);
                                var eJYB = _mz(z, 'j', ['externalClass', 27, 'mode', 1, 'src', 2], [], cEYB, oDYB, gg);
                                _(aHYB, eJYB);
                                var tIYB = _v();
                                _(aHYB, tIYB);
                                if (_oz(z, 30, cEYB, oDYB, gg)) {
                                    tIYB.wxVkey = 1;
                                }
                                tIYB.wxXCkey = 1;
                                _(oFYB, aHYB);
                                return oFYB;
                            };
                            cBYB.wxXCkey = 4;
                            _2z(z, 24, hCYB, l3XB, o2XB, gg, cBYB, 'item', 'index', 'index');
                        }
                        o8XB.wxXCkey = 1;
                        x9XB.wxXCkey = 1;
                        o0XB.wxXCkey = 1;
                        o0XB.wxXCkey = 3;
                        _(e6XB, b7XB);
                        _(a4XB, e6XB);
                        return a4XB;
                    };
                    oZXB.wxXCkey = 4;
                    _2z(z, 13, c1XB, e, s, gg, oZXB, 'hotFeedsActivity', 'index', 'index');
                    _(fWXB, hYXB);
                } else if (_oz(z, 31, e, s, gg)) {
                    fWXB.wxVkey = 2;
                }
                oVXB.wxXCkey = 1;
                fWXB.wxXCkey = 1;
                fWXB.wxXCkey = 3;
                _(oTXB, xUXB);
            }
            oTXB.wxXCkey = 1;
            oTXB.wxXCkey = 3;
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
            var z = gz$gwx5_XC_12_2();
            var oLYB = _n('r');
            _rz(z, oLYB, 'style', 0, e, s, gg);
            var oNYB = _n('el');
            oNYB.attr['usePlace'] = true;
            _(oLYB, oNYB);
            var fOYB = _n('v');
            _rz(z, fOYB, 'class', 1, e, s, gg);
            var oRYB = _mz(z, 'cs', ['refresh', -1, 'containerClass', 2, 'externalClass', 1, 'publicNumber', 2], [], e, s, gg);
            _(fOYB, oRYB);
            var cSYB = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 5, 'mode', 1, 'src', 2, 'style', 3], [], e, s, gg);
            _(fOYB, cSYB);
            var cPYB = _v();
            _(fOYB, cPYB);
            if (_oz(z, 9, e, s, gg)) {
                cPYB.wxVkey = 1;
                var oTYB = _n('v');
                _rz(z, oTYB, 'class', 10, e, s, gg);
                var lUYB = _mz(z, 'g', ['externalClass', 11, 'mode', 1, 'src', 2], [], e, s, gg);
                _(oTYB, lUYB);
                var aVYB = _mz(z, 'e', ['useNew', -1, 'log', 14], [], e, s, gg);
                _(oTYB, aVYB);
                _(cPYB, oTYB);
            } else {
                cPYB.wxVkey = 2;
                var tWYB = _n('j');
                _rz(z, tWYB, 'externalClass', 15, e, s, gg);
                var eXYB = _mz(z, 'g', ['externalClass', 16, 'lazyLoad', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], e, s, gg);
                _(tWYB, eXYB);
                _(cPYB, tWYB);
            }
            var hQYB = _v();
            _(fOYB, hQYB);
            if (_oz(z, 21, e, s, gg)) {
                hQYB.wxVkey = 1;
                var bYYB = _n('v');
                _rz(z, bYYB, 'class', 22, e, s, gg);
                var oZYB = _mz(z, 'g', ['externalClass', 23, 'lazyLoad', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], e, s, gg);
                _(bYYB, oZYB);
                var x1YB = _mz(z, 'g', ['externalClass', 28, 'lazyLoad', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], e, s, gg);
                _(bYYB, x1YB);
                _(hQYB, bYYB);
            }
            cPYB.wxXCkey = 1;
            cPYB.wxXCkey = 3;
            cPYB.wxXCkey = 3;
            hQYB.wxXCkey = 1;
            hQYB.wxXCkey = 3;
            _(oLYB, fOYB);
            var xMYB = _v();
            _(oLYB, xMYB);
            if (_oz(z, 33, e, s, gg)) {
                xMYB.wxVkey = 1;
                var o2YB = _mz(z, 'f6', ['showEmptyList', -1, 'TRACKING_INFO', 34, 'collectionActivityNo', 1, 'recSceneKey', 2], [], e, s, gg);
                _(xMYB, o2YB);
            }
            var f3YB = _mz(z, 'bp', ['bind:onSubscribeChange', 37, 'id', 1, 'locationSubscribeMessage', 2, 'useExternal', 3], [], e, s, gg);
            _(oLYB, f3YB);
            xMYB.wxXCkey = 1;
            xMYB.wxXCkey = 3;
            _(r, oLYB);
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
                g = '$gwx5_XC_12';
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
    $gwx5_XC_12();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['pages/$/c4.wxml'] = [$gwx5_XC_12, './pages/$/c4.wxml'];
} else {
    __wxAppCode__['pages/$/c4.wxml'] = $gwx5_XC_12('./pages/$/c4.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['pages/paySuccessRecommend/paySuccessRecommend.wxml'] = [$gwx5_XC_12, './pages/paySuccessRecommend/paySuccessRecommend.wxml'];
} else {
    __wxAppCode__['pages/paySuccessRecommend/paySuccessRecommend.wxml'] = $gwx5_XC_12('./pages/paySuccessRecommend/paySuccessRecommend.wxml');
}
__wxRoute = 'pages/$/c4';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'pages/$/c4.js';
define(
    'pages/$/c4.js',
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

        var e = require('../../c');
        var t = require('c5');
        (0, e.p)({
            externalClasses: ['external-class'],
            options: {
                multipleSlots: true
            },
            b: [t.b],
            p: {
                show: [2, true],
                customLoad: [2, false],
                customHotFeedsHeader: [2, false],
                TRACKING_INFO: [3, {}],
                collectionActivityNo: [0, ''],
                ownerUserNo: [0, ''],
                showEmptyList: [2, false],
                recSceneKey: [0, '']
            },
            d: {},
            lifetimes: {
                attached: (0, e._)(function () {
                    var that = this;
                    return (0, e.D)(function () {
                        if (!that.customLoad) {
                            return (0, e.f)(that.reloadHotFeeds(), function (e) {
                                that.t('loaded', e);
                            });
                        }
                    });
                })
            },
            m: {}
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'pages/$/c4.js'
    }
);
require('./pages/$/c4.js');
__wxRoute = 'pages/paySuccessRecommend/paySuccessRecommend';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'pages/paySuccessRecommend/paySuccessRecommend.js';
define(
    'pages/paySuccessRecommend/paySuccessRecommend.js',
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

        var e = require('../../@babel/runtime/w');
        var t = require('../../c');
        var r = require('../$/a5');
        var a = require('../$/j2');
        var o = require('../$/c5');
        var { statusBarHeight: s } = (0, t.H)();
        (0, r.p)({
            pageProperties: t.kg,
            behaviors: [
                (0, t.bI)({
                    mapState: {
                        userInfo: t.bL
                    }
                })
            ],
            data: {
                REC_SCENE_KEY: o.R,
                TRACKING_INFO: {
                    HOT_FEED_ITEM_IMPR: 9935321,
                    HOT_FEED_ITEM_CLICK: 9935321
                },
                statusBarHeight: s,
                $gray: {
                    locationSubscribeMessage: false
                },
                showSubscribeBtn: true,
                ACTION_PROP: t.bJ
            },
            followComponent: null,
            onLoad() {
                this.$showLoading();
                this.queryConfig();
                var { collection_activity_no: e } = this.$query || {};
                this.setData({
                    collectionActivityNo: e
                });
            },
            onShow() {
                if (this.$hasShow) {
                    this.queryConfig();
                }
            },
            reportShareOrder(t) {
                if (t) {
                    try {
                        this.$baseRequest(
                            e(
                                e({}, a.s),
                                {},
                                {
                                    data: {
                                        ticket: t,
                                        clickShare: true
                                    }
                                }
                            )
                        );
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                        console.error(t);
                    }
                }
            },
            onShareAppMessage() {
                var { collection_activity_no: r, parent_order_sn: a } = this.$query || {};
                var o = t.kg.page_sn + '_paysuccess_rec';
                var s = {
                    title: t.gj,
                    imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/5e51.png.slim.png',
                    path: t.L.activity,
                    params: {
                        collection_activity_no: r,
                        parent_order_sn: a,
                        _x_ref_share_src: o
                    }
                };
                var i = this.$shareInfoMessageMap[4];
                if (null == i ? void 0 : i.imageUrl) {
                    var n = i.params.checkoutTicket;
                    this.reportShareOrder(n);
                    return this.$share({
                        type: 4,
                        defaultShareInfo: s,
                        extUrlParams: {
                            _x_ref_share_src: o,
                            checkoutTicket: n
                        }
                    });
                }
                return e(
                    e(
                        {},
                        this.v({
                            defaultShareInfo: s
                        })
                    ),
                    {},
                    {
                        promise: this.$prepareShare(
                            {
                                cardMsgFromServer: {
                                    shareScene: 4,
                                    path: t.L.activity,
                                    params: {
                                        collection_activity_no: r,
                                        parent_order_sn: a,
                                        paramsFromServer: [
                                            {
                                                checkoutTicket: 'ticket'
                                            }
                                        ]
                                    },
                                    collectionActivityNo: r,
                                    parentOrderSn: a
                                }
                            },
                            4
                        ).then((e) => {
                            var t;
                            var { nextMessage: r } = e;
                            var a = null === (t = null == r ? void 0 : r.params) || void 0 === t ? void 0 : t.checkoutTicket;
                            var i = this.$shareInfoMessageMap[4];
                            if (null == i ? void 0 : i.params) {
                                delete i.params.paramsFromServer;
                                this.setData({
                                    '$shareInfoMessageMap.4': i
                                });
                            }
                            this.reportShareOrder(a);
                            return this.$share({
                                type: 4,
                                defaultShareInfo: s,
                                extUrlParams: {
                                    _x_ref_share_src: o,
                                    checkoutTicket: a
                                }
                            });
                        })
                    }
                );
            },
            queryConfig: (0, t._)(function () {
                var that = this;
                return (0, t.n)(
                    (0, t.o)(
                        function () {
                            return (0, t.A)(t.F, function (r) {
                                var { startActivityAllAccept: a } = r;
                                var { parent_order_sn: o, collection_activity_no: s, cost_amount: i, display_type: n, owner_user_no: c } = that.$query || {};
                                return (0, t.f)(
                                    that.$baseRequest({
                                        url: '/api/ktt_gameplay/order/suc/pop/content/query',
                                        $e: true,
                                        $c: true,
                                        $s: true,
                                        data: {
                                            parentOrderSn: o,
                                            activityNo: s,
                                            extraParams: {
                                                displayType: n,
                                                ownerUserNo: c,
                                                costAmount: i,
                                                noSubscribeStartActivity: a ? void 0 : '1'
                                            }
                                        }
                                    }),
                                    function (t) {
                                        var { result: r } = t || {};
                                        var { orderSucPopContents: a } = r || {};
                                        if (a && a.length > 0) {
                                            var o = {};
                                            a.forEach((e) => {
                                                var { scene: t, content: r } = e || {};
                                                if ('kttUserSubscribe' === t) {
                                                    var { ownerInfo: a } = r || {};
                                                    o.subscribeInfo = a;
                                                } else {
                                                    'kttMessage' === t ? (o.kttMessage = r) : 'kttOrderInfo' === t && (o.orderInfo = r);
                                                }
                                            });
                                            if (Object.keys(o).length > 0) {
                                                that.setData(o);
                                            }
                                        }
                                    }
                                );
                            });
                        },
                        function (e) {
                            console.error(e);
                        }
                    ),
                    function () {
                        that.$hideLoading();
                    }
                );
            }),
            handleSubscribe() {
                this.$click({
                    page_el_sn: '9926157'
                });
                var { $gray: e } = this || {};
                if (!e.locationSubscribeMessage) {
                    return this.onSubscribeChange();
                }
                this.followComponent || (this.followComponent = this.zpSelectComponent('#follow'));
                if (this.followComponent) {
                    this.followComponent.setData({
                        isFollow: true,
                        hasFollow: true
                    });
                    this.followComponent.handleFollow();
                }
            },
            onSubscribeChange() {
                this.setData({
                    showSubscribeBtn: false
                });
            },
            shareToGroup() {
                this.$click({
                    page_el_sn: '9926158'
                });
            },
            goToOrderDetail() {
                this.$click({
                    page_el_sn: '9926159'
                });
                var { parent_order_sn: e } = this.$query || {};
                (0, t.O)({
                    url: t.L.orderDetail,
                    params: {
                        order_sn: e
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'pages/paySuccessRecommend/paySuccessRecommend.js'
    }
);
require('./pages/paySuccessRecommend/paySuccessRecommend.js');
