$gwx14_XC_1 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_1 || [];
        function gz$gwx14_XC_1_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[8], 'activity_no', [[6], [[7], [3, 'item']], [3, 'activityNo']]]);
                Z([[7], [3, 'log']]);
                Z([3, 'no']);
                Z([3, 'te']);
                Z([3, 'gk']);
                Z([3, 'tf']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsUrl']]);
                Z([3, 'tg']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'tagList']], [3, 'length']]);
                Z([[6], [[7], [3, 'item']], [3, 'tagList']]);
                Z([3, 'goods']);
                Z([3, 'bottom-part']);
                Z([3, 'tj']);
                Z(z[6]);
                Z([[6], [[7], [3, 'item']], [3, 'ownerAvatar']]);
                Z([[6], [[7], [3, 'item']], [3, 'participateCount']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1;
        }
        function gz$gwx14_XC_1_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'item']);
                Z([[7], [3, 'tabs']]);
                Z([3, 'index']);
                Z([3, 'onTap']);
                Z([
                    a,
                    [3, 'tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'activeTab']],
                            [[6], [[7], [3, 'item']], [3, 'tabKey']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'log']]);
                Z([[6], [[7], [3, 'item']], [3, 'tabKey']]);
                Z(z[5]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeTab']],
                    [[6], [[7], [3, 'item']], [3, 'tabKey']]
                ]);
                Z([[7], [3, 'isFixedSticky']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_2);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_2;
        }
        function gz$gwx14_XC_1_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([1, false]);
                Z(z[1]);
                Z([3, '本周好物推荐']);
                Z([3, 'gk']);
                Z([[7], [3, 'activeTab']]);
                Z([3, 'onTabChange']);
                Z([[7], [3, 'TABS']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'hasMore']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'loading']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'feedsList']], [3, 'length']]
                    ]
                ]);
                Z([3, '暂无团购']);
                Z([3, 'onLoadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '#fff']);
                Z([3, 'item']);
                Z([[7], [3, 'feedsList']]);
                Z([3, 'index']);
                Z([3, '9961498']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([3, '9964568']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_3);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_1 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_1 = true;
        var x = ['./packageToC/$/b5.wxml', './packageToC/$/mi.wxml', './packageToC/pages/weeklyRecommend/weeklyRecommend.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_1_1();
            var o6F = _mz(z, 'e', ['useNew', -1, 'extParams', 0, 'log', 1], [], e, s, gg);
            var x7F = _mz(z, 'v', ['bind:tap', 2, 'class', 1], [], e, s, gg);
            var o8F = _n('v');
            _rz(z, o8F, 'class', 4, e, s, gg);
            var f9F = _mz(z, 'g', ['externalClass', 5, 'mode', 1, 'src', 2], [], e, s, gg);
            _(o8F, f9F);
            var c0F = _n('v');
            _rz(z, c0F, 'class', 8, e, s, gg);
            var hAG = _v();
            _(c0F, hAG);
            if (_oz(z, 9, e, s, gg)) {
                hAG.wxVkey = 1;
                var oBG = _mz(z, 'bt', ['tagList', 10, 'tagScene', 1], [], e, s, gg);
                _(hAG, oBG);
            }
            var cCG = _n('v');
            _rz(z, cCG, 'class', 12, e, s, gg);
            var lEG = _mz(z, 'g', ['externalClass', 13, 'mode', 1, 'src', 2], [], e, s, gg);
            _(cCG, lEG);
            var oDG = _v();
            _(cCG, oDG);
            if (_oz(z, 16, e, s, gg)) {
                oDG.wxVkey = 1;
            }
            oDG.wxXCkey = 1;
            _(c0F, cCG);
            hAG.wxXCkey = 1;
            hAG.wxXCkey = 3;
            _(o8F, c0F);
            _(x7F, o8F);
            _(o6F, x7F);
            _(r, o6F);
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
            var z = gz$gwx14_XC_1_2();
            var eHG = _v();
            _(r, eHG);
            var bIG = function (xKG, oJG, oLG, gg) {
                var cNG = _mz(z, 'v', ['bind:tap', 3, 'class', 1, 'data-log', 2, 'data-tab-key', 3], [], xKG, oJG, gg);
                var hOG = _mz(z, 'e', ['useNew', -1, 'log', 7], [], xKG, oJG, gg);
                var oPG = _v();
                _(hOG, oPG);
                if (_oz(z, 8, xKG, oJG, gg)) {
                    oPG.wxVkey = 1;
                }
                oPG.wxXCkey = 1;
                _(cNG, hOG);
                _(oLG, cNG);
                return oLG;
            };
            eHG.wxXCkey = 4;
            _2z(z, 1, bIG, e, s, gg, eHG, 'item', 'index', 'index');
            var tGG = _v();
            _(r, tGG);
            if (_oz(z, 9, e, s, gg)) {
                tGG.wxVkey = 1;
            }
            tGG.wxXCkey = 1;
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[2]] = {};
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_1_3();
            var oRG = _n('r');
            _rz(z, oRG, 'style', 0, e, s, gg);
            var lSG = _mz(z, 'el', ['immersiveBack', -1, 'noHideTitleWithTop', 1, 'showHeader', 1, 'title', 2], [], e, s, gg);
            _(oRG, lSG);
            var aTG = _n('v');
            _rz(z, aTG, 'class', 4, e, s, gg);
            var eVG = _mz(z, 'pj', ['activeTab', 5, 'bind:onTabChange', 1, 'tabs', 2], [], e, s, gg);
            _(aTG, eVG);
            var tUG = _v();
            _(aTG, tUG);
            if (_oz(z, 8, e, s, gg)) {
                tUG.wxVkey = 1;
                var bWG = _n('bw');
                _rz(z, bWG, 'hintText', 9, e, s, gg);
                _(tUG, bWG);
            } else {
                tUG.wxVkey = 2;
                var oXG = _mz(z, 's', ['bind:loadMore', 10, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3], [], e, s, gg);
                var xYG = _v();
                _(oXG, xYG);
                var oZG = function (c2G, f1G, h3G, gg) {
                    var c5G = _mz(z, 'h0', ['btnLog', 17, 'idx', 1, 'item', 2, 'log', 3], [], c2G, f1G, gg);
                    _(h3G, c5G);
                    return h3G;
                };
                xYG.wxXCkey = 4;
                _2z(z, 15, oZG, e, s, gg, xYG, 'item', 'index', 'index');
                _(tUG, oXG);
            }
            tUG.wxXCkey = 1;
            tUG.wxXCkey = 3;
            tUG.wxXCkey = 3;
            _(oRG, aTG);
            _(r, oRG);
            return r;
        };
        e_[x[2]] = {
            f: m2,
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
                g = '$gwx14_XC_1';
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
    $gwx14_XC_1();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/b5.wxml'] = [$gwx14_XC_1, './packageToC/$/b5.wxml'];
} else {
    __wxAppCode__['packageToC/$/b5.wxml'] = $gwx14_XC_1('./packageToC/$/b5.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/mi.wxml'] = [$gwx14_XC_1, './packageToC/$/mi.wxml'];
} else {
    __wxAppCode__['packageToC/$/mi.wxml'] = $gwx14_XC_1('./packageToC/$/mi.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/weeklyRecommend/weeklyRecommend.wxml'] = [$gwx14_XC_1, './packageToC/pages/weeklyRecommend/weeklyRecommend.wxml'];
} else {
    __wxAppCode__['packageToC/pages/weeklyRecommend/weeklyRecommend.wxml'] = $gwx14_XC_1('./packageToC/pages/weeklyRecommend/weeklyRecommend.wxml');
}
__wxRoute = 'packageToC/$/b5';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/$/b5.js';
define(
    'packageToC/$/b5.js',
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

        var t = require('../../c');
        (0, t.p)({
            p: {
                idx: [1, 0],
                item: [3, {}],
                log: [0, ''],
                btnLog: [0, '']
            },
            m: {
                no() {
                    var { item: i, log: a } = this || {};
                    var { activityNo: o } = i || {};
                    if (o) {
                        if (a) {
                            this.$click({
                                page_el_sn: a,
                                extParams: {
                                    activity_no: o
                                }
                            });
                        }
                        (0, t.bK)(o);
                    }
                },
                np() {
                    var { item: i, btnLog: a } = this || {};
                    var { activityNo: o } = i || {};
                    if (o) {
                        if (a) {
                            this.$click({
                                page_el_sn: a,
                                extParams: {
                                    activity_no: o
                                }
                            });
                        }
                        (0, t.bK)(o, {
                            activityParams: {
                                scroll_to_goods_or_open_sku: '1'
                            }
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/$/b5.js'
    }
);
require('./packageToC/$/b5.js');
__wxRoute = 'packageToC/$/mi';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/$/mi.js';
define(
    'packageToC/$/mi.js',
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
        var { navBarHeight: i } = (0, e.H)();
        (0, e.p)({
            externalClasses: ['external-class'],
            p: {
                tabs: [4, []],
                activeTab: [0, '']
            },
            d: {
                navBarHeight: i || 64,
                isFixedSticky: false
            },
            intersectionObserver: void 0,
            lifetimes: {
                attached() {
                    this.oF();
                },
                detached() {
                    var e;
                    var i;
                    null === (i = null === (e = this.intersectionObserver) || void 0 === e ? void 0 : e.disconnect) || void 0 === i || i.call(e);
                }
            },
            m: {
                oF() {
                    this.intersectionObserver = this.createIntersectionObserver({});
                    this.intersectionObserver
                        .relativeToViewport({
                            top: -i
                        })
                        .observe('.observer-line', (e) => {
                            var { intersectionRatio: i } = e || {};
                            0 === i
                                ? this.s({
                                      isFixedSticky: true
                                  })
                                : this.s({
                                      isFixedSticky: false
                                  });
                        });
                },
                onTap(i) {
                    var { tabKey: t, log: s } = (0, e.g)(i);
                    var { activeTab: r } = this || {};
                    if (r !== t) {
                        if (s) {
                            this.$click({
                                page_el_sn: s
                            });
                        }
                        this.t('onTabChange', {
                            tabKey: t
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/$/mi.js'
    }
);
require('./packageToC/$/mi.js');
__wxRoute = 'packageToC/pages/weeklyRecommend/weeklyRecommend';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/weeklyRecommend/weeklyRecommend.js';
define(
    'packageToC/pages/weeklyRecommend/weeklyRecommend.js',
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

        var e = require('../../../c');
        var t = [
            {
                tabKey: 'weekly',
                tabName: '本周热卖',
                log: '9961495'
            },
            {
                tabKey: 'daily',
                tabName: '今日上新',
                log: '9961496'
            }
        ];
        (0, e.f_)({
            pageProperties: {
                page_sn: 139771,
                page_name: 'ktt_c_push'
            },
            initProperties: {
                pageNumber: 1,
                requestId: '',
                listId: ''
            },
            data: {
                TABS: t,
                activeTab: t[0].tabKey,
                hasMore: true,
                loading: false,
                feedsList: []
            },
            methods: {
                onLoad() {
                    (0, e.g2)();
                },
                onLoadMore: (0, e._)(function () {
                    var that = this;
                    var { hasMore: a, loading: i, feedsList: s, activeTab: r } = that || {};
                    if (a && !i) {
                        that.s({
                            loading: true
                        });
                        return (0, e.G)(
                            (0, e.o)(
                                function () {
                                    return (0, e.f)(
                                        that.$baseRequest({
                                            url: '/api/ktt_rec/customer/recommend/wechat_post_activity_feeds',
                                            $s: true,
                                            $c: true,
                                            $e: true,
                                            data: {
                                                pageNumber: that.pageNumber,
                                                pageSize: 10,
                                                sortType: 'weekly' === r ? 0 : 1,
                                                listId: that.listId,
                                                previousRequestId: that.requestId
                                            }
                                        }),
                                        function (a) {
                                            var { hasMore: i, list: r, listId: o, requestId: d } = (null == a ? void 0 : a.result) || {};
                                            var n = (r || []).map((t) =>
                                                ((t) => {
                                                    var {
                                                        activityNo: a,
                                                        displayImageList: i,
                                                        title: s,
                                                        goodsMinPrice: r,
                                                        goodsMaxPrice: o,
                                                        ownerAvatar: d,
                                                        ownerNickName: n,
                                                        participateCount: l,
                                                        feedsLabelInfo: c
                                                    } = t || {};
                                                    var { picUrl: u } = (null == i ? void 0 : i[0]) || {};
                                                    var { overPriceLabelList: g } = c || {};
                                                    return {
                                                        activityNo: a,
                                                        title: s,
                                                        goodsUrl: u,
                                                        goodsMinPrice: e.N.price(r || 0, 100),
                                                        goodsMaxPrice: e.N.price(o || 0, 100),
                                                        ownerAvatar: d,
                                                        ownerNickName: n,
                                                        participateCount: l ? e.N.sales(l) : '',
                                                        tagList: g || []
                                                    };
                                                })(t)
                                            );
                                            that.listId = o;
                                            that.requestId = d;
                                            that.pageNumber += 1;
                                            that.s({
                                                hasMore: !!i,
                                                loading: false,
                                                feedsList: [...s, ...n]
                                            });
                                        }
                                    );
                                },
                                function (e) {
                                    console.error(e);
                                    that.s({
                                        hasMore: false,
                                        loading: false
                                    });
                                }
                            )
                        );
                    }
                }),
                onTabChange(t) {
                    var { tabKey: a } = (0, e.g)(t);
                    var { activeTab: i } = this || {};
                    if (i !== a) {
                        this.pageNumber = 1;
                        this.requestId = '';
                        this.listId = '';
                        this.s({
                            activeTab: a,
                            hasMore: true,
                            loading: false,
                            feedsList: []
                        });
                    }
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/weeklyRecommend/weeklyRecommend.js'
    }
);
require('./packageToC/pages/weeklyRecommend/weeklyRecommend.js');
