$gwx8_XC_15 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_15 || [];
        function gz$gwx8_XC_15_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1;
        }
        function gz$gwx8_XC_15_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '余额详情']);
                Z([3, 'br1']);
                Z([3, 'EY']);
                Z([
                    a,
                    [3, 'a1f '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isIncomeTab']],
                        [1, ''],
                        [1, 'a0l']
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'hasExpiredAmount']],
                    [[7], [3, 'isIncomeTab']]
                ]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'isIncomeLoading']],
                    [[7], [3, 'isValidLoading']]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isIncomeTab']],
                    [1, '没有更多了~'],
                    [1, '仅展示最近一年领取的红包~']
                ]);
                Z([3, '#f0f0f0']);
                Z([1, 200]);
                Z([[7], [3, 'isIncomeTab']]);
                Z([3, '5397090']);
                Z([3, '5397106']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_15 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_15 = true;
        var x = ['./packageCenter/$/dd.wxml', './packageCenter/pages/redPacketDetail/redPacketDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_15_1();
            var cPDB = _n('slot');
            _(r, cPDB);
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
            var z = gz$gwx8_XC_15_2();
            var oRDB = _n('r');
            _rz(z, oRDB, 'style', 0, e, s, gg);
            var cSDB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oRDB, cSDB);
            var oTDB = _n('v');
            _rz(z, oTDB, 'class', 2, e, s, gg);
            var lUDB = _mz(z, 'v', ['bindtap', 3, 'class', 1], [], e, s, gg);
            var aVDB = _v();
            _(lUDB, aVDB);
            if (_oz(z, 5, e, s, gg)) {
                aVDB.wxVkey = 1;
            }
            aVDB.wxXCkey = 1;
            _(oTDB, lUDB);
            var tWDB = _mz(z, 's', ['bind:loadMore', 6, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'observerBgColor', 4, 'rootMargin', 5], [], e, s, gg);
            var eXDB = _v();
            _(tWDB, eXDB);
            if (_oz(z, 12, e, s, gg)) {
                eXDB.wxVkey = 1;
                var bYDB = _n('ku');
                _rz(z, bYDB, 'log', 13, e, s, gg);
                _(eXDB, bYDB);
            } else {
                eXDB.wxVkey = 2;
                var oZDB = _n('ku');
                _rz(z, oZDB, 'log', 14, e, s, gg);
                _(eXDB, oZDB);
            }
            eXDB.wxXCkey = 1;
            eXDB.wxXCkey = 3;
            eXDB.wxXCkey = 3;
            _(oTDB, tWDB);
            _(oRDB, oTDB);
            var x1DB = _n('t');
            _(oRDB, x1DB);
            _(r, oRDB);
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
                g = '$gwx8_XC_15';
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
    $gwx8_XC_15();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/dd.wxml'] = [$gwx8_XC_15, './packageCenter/$/dd.wxml'];
} else {
    __wxAppCode__['packageCenter/$/dd.wxml'] = $gwx8_XC_15('./packageCenter/$/dd.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/redPacketDetail/redPacketDetail.wxml'] = [$gwx8_XC_15, './packageCenter/pages/redPacketDetail/redPacketDetail.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/redPacketDetail/redPacketDetail.wxml'] = $gwx8_XC_15('./packageCenter/pages/redPacketDetail/redPacketDetail.wxml');
}
__wxRoute = 'packageCenter/$/dd';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/$/dd.js';
define(
    'packageCenter/$/dd.js',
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
        (0, t.p)({
            externalClasses: ['v-class'],
            options: {
                virtualHost: true
            },
            retachListener: void 0,
            hasObserve: false,
            observer: void 0,
            p: {
                style: [0, ''],
                rootBottom: [1, 0],
                rootTop: [
                    1,
                    0,
                    function (e, t) {
                        if (e !== t && this.longObserver) {
                            this.retachObserver();
                        }
                    }
                ],
                log: [0, ''],
                intersectionRatio: [1, 0.7],
                extParams: [3, {}],
                needObserve: [2, true],
                longObserver: [2, false],
                leaveObserver: [2, false]
            },
            impr: false,
            m: {
                pV(t) {
                    if (this.pW(t)) {
                        if (!this.impr) {
                            var { log: r, longObserver: s, leaveObserver: i } = this;
                            if (r) {
                                this.$impr({
                                    page_el_sn: r,
                                    extParams: this.extParams
                                });
                            } else {
                                this.t('onImpr', e({}, this.extParams));
                            }
                            this.impr = true;
                            !this.observer || s || i || this.observer.disconnect();
                        }
                        this.t('onEnter');
                    } else {
                        if (this.impr && this.leaveObserver && this.observer) {
                            this.observer.disconnect();
                        }
                        this.t('onLeave');
                    }
                },
                pW(e) {
                    return e.intersectionRatio >= this.intersectionRatio;
                },
                retachObserver() {
                    this.pX();
                    var { intersectionRatio: e } = this;
                    this.observer = this.createIntersectionObserver({
                        thresholds: [e]
                    });
                    this.observer
                        .relativeToViewport({
                            bottom: (0, t.I)(this.rootBottom),
                            top: (0, t.I)(this.rootTop)
                        })
                        .observe('.observer', (e) => this.pV(e));
                },
                pX() {
                    if (this.observer) {
                        this.observer.disconnect();
                        this.observer = null;
                        this.impr = false;
                    }
                }
            },
            attached() {
                if (this.$currentPage && (0, t.cZ)('/' + this.$currentPage.route)) {
                    this.retachListener = t.J.listen(272, () => {
                        if (this.needObserve && this.$currentPage && this.$currentPage.$visible) {
                            this.retachObserver();
                            this.hasObserve = true;
                        }
                    });
                }
                if (this.needObserve && !this.hasObserve) {
                    this.retachObserver();
                }
            },
            detached() {
                this.pX();
                if (this.retachListener) {
                    this.retachListener();
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/$/dd.js'
    }
);
require('./packageCenter/$/dd.js');
__wxRoute = 'packageCenter/pages/redPacketDetail/redPacketDetail';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/redPacketDetail/redPacketDetail.js';
define(
    'packageCenter/pages/redPacketDetail/redPacketDetail.js',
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

        var e = require('../../../@babel/runtime/w');
        var i = require('../../../c');
        var a = require('../../c');
        var { navBarHeight: t = 0 } = (0, i.H)();
        (0, i.f_)({
            pageProperties: a.cL,
            initProperties: {
                pageNumber: 1
            },
            data: {
                navBarHeight: t,
                isIncomeTab: true,
                typeList: [
                    {
                        type: 0,
                        name: '全部',
                        tracking: 5397087
                    },
                    {
                        type: 1,
                        name: '收入',
                        tracking: 5397088
                    },
                    {
                        type: 2,
                        name: '支出',
                        tracking: 5397089
                    }
                ],
                typeTab: 0,
                incomeList: [],
                hasMore: false,
                isIncomeLoading: false,
                isValidLoading: false,
                validList: [],
                hasExpiredAmount: false
            },
            methods: {
                onSign() {
                    var { is_valid_tab: e } = this.$query;
                    if (e) {
                        this.EY();
                    } else {
                        this.EX();
                    }
                    this.EV();
                },
                EV: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(that.$baseRequest(i.hb).catch(i.e), function (i) {
                        if (null == i ? void 0 : i.result) {
                            var { expiringBudgetAmount: a } = i.result;
                            that.s({
                                hasExpiredAmount: !!a
                            });
                        }
                    });
                }),
                EW() {
                    var { isIncomeTab: e } = this;
                    e ||
                        ((this.pageNumber = 1),
                        this.s({
                            isIncomeTab: true
                        }),
                        this.$impr({
                            page_el_sn: 5397087
                        }),
                        this.EX());
                },
                changeTabType(e) {
                    var { type: a, tracking: t } = (0, i.g)(e);
                    var { typeTab: s } = this;
                    if (a !== s) {
                        this.$click({
                            page_el_sn: t
                        });
                        this.s({
                            typeTab: a,
                            isIncomeLoading: false
                        });
                        this.pageNumber = 1;
                        this.EX();
                    }
                },
                EX: (0, i._)(function () {
                    var that = this;
                    var s = that.pageNumber;
                    var n = 1 === s;
                    if (!that.isIncomeLoading) {
                        that.s({
                            isIncomeLoading: true
                        });
                        if (n) {
                            (0, i.i)({
                                title: '加载中...',
                                mask: true
                            });
                        }
                        var { typeTab: r, incomeList: o } = that;
                        return (0, i.f)(
                            that
                                .$baseRequest(
                                    e(
                                        e({}, a.cM),
                                        {},
                                        {
                                            data: {
                                                page_number: s,
                                                page_size: 20,
                                                type: r
                                            }
                                        }
                                    )
                                )
                                .catch(i.e),
                            function (e) {
                                that.s({
                                    isIncomeLoading: false
                                });
                                if (n) {
                                    (0, i.j)();
                                }
                                if (e && e.result) {
                                    that.pageNumber++;
                                    var { detailList: a, total: s } = e.result;
                                    var r = n ? a : o.concat(a);
                                    that.s({
                                        hasMore: r.length < s,
                                        incomeList: r
                                    });
                                }
                            }
                        );
                    }
                }),
                loadMore() {
                    var { isIncomeTab: e } = this;
                    e ? this.EX() : this.EZ();
                },
                EY() {
                    var { isIncomeTab: e } = this;
                    if (e) {
                        this.pageNumber = 1;
                        this.s({
                            isIncomeTab: false
                        });
                        this.EZ();
                    }
                },
                EZ: (0, i._)(function () {
                    var that = this;
                    var s = that.pageNumber;
                    var n = 1 === s;
                    if (!that.isValidLoading) {
                        that.s({
                            isValidLoading: true
                        });
                        if (n) {
                            (0, i.i)({
                                title: '加载中...',
                                mask: true
                            });
                        }
                        var { validList: r } = that;
                        return (0, i.f)(
                            that
                                .$baseRequest(
                                    e(
                                        e({}, a.cN),
                                        {},
                                        {
                                            data: {
                                                page_number: s,
                                                page_size: 20
                                            }
                                        }
                                    )
                                )
                                .catch(i.e),
                            function (e) {
                                that.s({
                                    isValidLoading: false
                                });
                                if (n) {
                                    (0, i.j)();
                                }
                                if (e && e.result) {
                                    that.pageNumber++;
                                    var { budgetValidityDetailList: a, total: s } = e.result;
                                    var o = (a || []).map(
                                        (e) => (
                                            (e.budgetRemainAmountYuan = i.N.price(e.budgetRemainAmount, 100)),
                                            (e.isExpired = 2 === e.budgetStatus),
                                            (e.expireTimeDesc = i.N.formatTime(e.expireTime / 1000, 'YYYY/MM/dd hh:mm')),
                                            e
                                        )
                                    );
                                    var u = n ? o : r.concat(o);
                                    that.s({
                                        hasMore: u.length < s,
                                        validList: u
                                    });
                                }
                            }
                        );
                    }
                }),
                qq() {
                    (0, i.dy)();
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/redPacketDetail/redPacketDetail.js'
    }
);
require('./packageCenter/pages/redPacketDetail/redPacketDetail.js');
