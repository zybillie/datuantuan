$gwx7_XC_33 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_33 || [];
        function gz$gwx7_XC_33_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_33_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_33_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_33_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'title']],
                    [[7], [3, 'title']],
                    [
                        [2, '?:'],
                        [[7], [3, 'isOnlyMention']],
                        [
                            [2, '+'],
                            [1, '选择'],
                            [[7], [3, 'siteLabel']]
                        ],
                        [1, '选择物流方式']
                    ]
                ]);
                Z([3, 'ge7']);
                Z([3, 'body']);
                Z([[7], [3, 'isSecondStep']]);
                Z([3, 'tab-container']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isSecondStep']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isOnlyMention']]
                    ]
                ]);
                Z([[7], [3, 'showExpressList']]);
                Z([3, 'index']);
                Z([3, 'selectExpress']);
                Z([3, 'y_']);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'orderCnt']],
                    [1, 0]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'selectExpress']], [3, 'expressType']],
                    [[6], [[7], [3, 'item']], [3, 'expressType']]
                ]);
                Z([3, 'ge_']);
                Z([3, 'handleSearch']);
                Z([3, 'ge-']);
                Z([a, [3, '搜索'], [[7], [3, 'siteLabel']], [3, '名称']]);
                Z([3, 'color: #9C9C9C']);
                Z([3, 'loadMoreSite']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#fff']);
                Z([a, [3, '仅展示已有订单的'], z[18][2]]);
                Z([1, 100]);
                Z([[7], [3, 'mentionAddressList']]);
                Z(z[9]);
                Z([3, 'changeSite']);
                Z([3, 'ads']);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'item']], [3, 'orderCnt']],
                        [1, 0]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'helpSellUserNo']]
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'selectExpress']], [3, 'siteNo']],
                    [[6], [[7], [3, 'item']], [3, 'siteNo']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_33_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_33_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_33 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_33 = true;
        var x = ['./packageToB/a/k/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_33_1();
            var aTFB = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var tUFB = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var eVFB = _v();
            _(tUFB, eVFB);
            if (_oz(z, 5, e, s, gg)) {
                eVFB.wxVkey = 1;
            }
            var bWFB = _n('v');
            _rz(z, bWFB, 'class', 6, e, s, gg);
            var oXFB = _v();
            _(bWFB, oXFB);
            if (_oz(z, 7, e, s, gg)) {
                oXFB.wxVkey = 1;
                var xYFB = _v();
                _(oXFB, xYFB);
                var oZFB = function (c2FB, f1FB, h3FB, gg) {
                    var c5FB = _mz(z, 'v', ['bindtap', 10, 'class', 1, 'data-express', 2], [], c2FB, f1FB, gg);
                    var o6FB = _v();
                    _(c5FB, o6FB);
                    if (_oz(z, 13, c2FB, f1FB, gg)) {
                        o6FB.wxVkey = 1;
                    }
                    var l7FB = _v();
                    _(c5FB, l7FB);
                    if (_oz(z, 14, c2FB, f1FB, gg)) {
                        l7FB.wxVkey = 1;
                    }
                    o6FB.wxXCkey = 1;
                    l7FB.wxXCkey = 1;
                    _(h3FB, c5FB);
                    return h3FB;
                };
                xYFB.wxXCkey = 2;
                _2z(z, 8, oZFB, e, s, gg, xYFB, 'item', 'index', 'index');
            } else {
                oXFB.wxVkey = 2;
                var a8FB = _n('v');
                _rz(z, a8FB, 'class', 15, e, s, gg);
                var t9FB = _mz(z, 'eg', ['bind:onSearch', 16, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3], [], e, s, gg);
                _(a8FB, t9FB);
                var e0FB = _mz(z, 's', ['bind:loadMore', 20, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var bAGB = _v();
                _(e0FB, bAGB);
                var oBGB = function (oDGB, xCGB, fEGB, gg) {
                    var hGGB = _mz(z, 'v', ['bind:tap', 28, 'class', 1, 'data-index', 2], [], oDGB, xCGB, gg);
                    var oHGB = _v();
                    _(hGGB, oHGB);
                    if (_oz(z, 31, oDGB, xCGB, gg)) {
                        oHGB.wxVkey = 1;
                    }
                    var cIGB = _v();
                    _(hGGB, cIGB);
                    if (_oz(z, 32, oDGB, xCGB, gg)) {
                        cIGB.wxVkey = 1;
                    }
                    oHGB.wxXCkey = 1;
                    cIGB.wxXCkey = 1;
                    _(fEGB, hGGB);
                    return fEGB;
                };
                bAGB.wxXCkey = 2;
                _2z(z, 26, oBGB, e, s, gg, bAGB, 'item', 'index', 'index');
                _(a8FB, e0FB);
                _(oXFB, a8FB);
            }
            oXFB.wxXCkey = 1;
            oXFB.wxXCkey = 3;
            _(tUFB, bWFB);
            eVFB.wxXCkey = 1;
            _(aTFB, tUFB);
            _(r, aTFB);
            return r;
        };
        e_[x[0]] = {
            f: m0,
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
                g = '$gwx7_XC_33';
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
    $gwx7_XC_33();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/a/k/a.wxml'] = [$gwx7_XC_33, './packageToB/a/k/a.wxml'];
} else {
    __wxAppCode__['packageToB/a/k/a.wxml'] = $gwx7_XC_33('./packageToB/a/k/a.wxml');
}
__wxRoute = 'packageToB/a/k/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/a/k/a.js';
define(
    'packageToB/a/k/a.js',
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
        var t = require('../../c');
        (0, e.p)({
            p: {
                activityNo: [
                    0,
                    '',
                    function () {
                        if (this.fetched) {
                            this.initData();
                        } else {
                            this.fetched = true;
                        }
                    }
                ],
                helpSellActivityNo: [
                    0,
                    '',
                    function () {
                        this.initData();
                    }
                ],
                helpSellUserNo: [
                    0,
                    '',
                    function () {
                        this.initData();
                    }
                ],
                show: [2, false],
                showSiteCancelNumber: [2, false],
                selectExpress: [
                    3,
                    {
                        expressType: '',
                        expressName: '全部物流方式'
                    }
                ],
                expressList: [4, []],
                isCommunity: Boolean,
                title: String
            },
            d: {
                show: false,
                hasMore: false,
                searchKey: '',
                isLoading: false,
                isOnlyMention: false,
                noMentionExpress: false,
                isSecondStep: false,
                showExpressList: [],
                mentionAddressList: [],
                siteLabel: '自提点'
            },
            lifetimes: {
                attached() {
                    this.currentUserNo = this.$getCurrentProxyUserNo() || (0, e.ae)();
                },
                ready() {
                    var { isCommunity: e } = this;
                    this.s({
                        siteLabel: e ? '小区' : '自提点'
                    });
                    this.ahG();
                }
            },
            m: {
                move() {},
                close() {
                    this.t('close');
                },
                ahG() {
                    var { expressList: t } = this;
                    var s = t.find((t) => t.expressType === e.bE.mention);
                    this.s({
                        showExpressList: [
                            {
                                expressName: '全部物流方式',
                                expressType: ''
                            }
                        ].concat(t),
                        isOnlyMention: s && 1 === t.length,
                        noMentionExpress: !!s
                    });
                    if (s) {
                        this.initSiteData();
                    }
                },
                refresh() {
                    this.s({
                        isSecondStep: false
                    });
                },
                getListHelper() {
                    this.listHelper ||
                        (this.listHelper = new e.ap({
                            uniqueKey: 'siteNo'
                        }));
                    return this.listHelper;
                },
                initData: (0, e.bV)(function () {
                    this.s({
                        isSecondStep: false
                    });
                    this.initExpressData();
                    this.initSiteData();
                }),
                initExpressData: (0, e._)(function () {
                    var that = this;
                    var { activityNo: i, helpSellActivityNo: a, helpSellUserNo: n, showExpressList: r } = that;
                    var o = n === that.currentUserNo;
                    var h = {
                        activity_no: a || i,
                        share_help_sell_no: o ? '0' : n,
                        filter_help_sell: i === a || o ? 1 : 0
                    };
                    return (0, e.G)(
                        (0, e.o)(function () {
                            return (0, e.f)(
                                (0, t.c)({
                                    data: h
                                }),
                                function (e) {
                                    var { expressStatsList: t = [] } = e || {};
                                    var i = r.map((e) => {
                                        var s = t.find((t) => t.expressType === e.expressType);
                                        e.orderCnt = s ? s.orderCnt : 0;
                                        return e;
                                    });
                                    that.s({
                                        showExpressList: i
                                    });
                                }
                            );
                        }, e.q)
                    );
                }),
                initSiteData: (0, e._)(function () {
                    var that = this;
                    var s = [
                        {
                            siteName: '全部' + that.siteLabel,
                            siteNo: ''
                        }
                    ];
                    var i = that.getListHelper();
                    i.reset();
                    that.pageNumber = 1;
                    return (0, e.n)(
                        (0, e.o)(function () {
                            return (0, e.f)(that.ahH(), function (e) {
                                that.pageNumber++;
                                var a = i.formatListData(e);
                                s = s.concat(a);
                            });
                        }, e.q),
                        function () {
                            that.s({
                                mentionAddressList: s,
                                hasMore: s.length > 1
                            });
                        }
                    );
                }),
                loadMoreSite: (0, e._)(function () {
                    var that = this;
                    var { isLoading: s, hasMore: i } = that;
                    if (!s && i) {
                        that.s({
                            isLoading: true
                        });
                        var a = that.getListHelper();
                        var { mentionAddressList: n = [] } = that;
                        return (0, e.G)(
                            (0, e.o)(
                                function () {
                                    return (0, e.f)(that.ahH(), function (e) {
                                        if (e && e.length > 0) {
                                            that.pageNumber++;
                                            var s = a.formatListData(e);
                                            that.s({
                                                mentionAddressList: n.concat(s),
                                                hasMore: true
                                            });
                                        } else {
                                            that.s({
                                                hasMore: false
                                            });
                                        }
                                        that.s({
                                            isLoading: false
                                        });
                                    });
                                },
                                function () {
                                    that.s({
                                        isLoading: false,
                                        hasMore: false
                                    });
                                }
                            )
                        );
                    }
                }),
                ahH: (0, e._)(function () {
                    var { activityNo: s, searchKey: i, helpSellActivityNo: a, showSiteCancelNumber: n } = this;
                    var r = {
                        page: this.pageNumber,
                        size: 10,
                        activity_no: a || s,
                        site_name: i,
                        filter_help_sell: !!a
                    };
                    if (n) {
                        r.aggregate_cancel = true;
                    }
                    return (0, e.f)(
                        (0, t.g)({
                            data: r
                        }),
                        function (e) {
                            return (0, t.f)((e || {}).siteStatsList || []);
                        }
                    );
                }),
                changeSite(t) {
                    var { index: s } = (0, e.g)(t);
                    var { mentionAddressList: i } = this;
                    var a = i[s];
                    if (a) {
                        var n = {
                            displayName: a.siteName,
                            expressType: e.bE.mention,
                            siteNo: a.siteNo
                        };
                        this.t('change', n);
                        this.close();
                    }
                },
                handleSearch: (0, e.bV)(function (t) {
                    var { value: s } = (0, e.g)(t);
                    if (s !== this.searchKey) {
                        this.s(
                            {
                                searchKey: s
                            },
                            () => {
                                this.initSiteData();
                            }
                        );
                    }
                }, 1000),
                selectExpress(t) {
                    var { express: s } = (0, e.g)(t);
                    if (s.expressType !== e.bE.mention) {
                        var i = {
                            displayName: s.expressName,
                            expressType: s.expressType,
                            siteNo: ''
                        };
                        this.t('change', i);
                        this.close();
                    } else {
                        this.selectMention();
                    }
                },
                selectMention() {
                    this.s({
                        isSecondStep: true
                    });
                },
                ahI() {
                    this.s({
                        isSecondStep: false
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/a/k/a.js'
    }
);
require('./packageToB/a/k/a.js');
