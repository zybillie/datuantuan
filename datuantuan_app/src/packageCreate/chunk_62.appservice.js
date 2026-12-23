$gwx10_XC_59 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_59 || [];
        function gz$gwx10_XC_59_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_59_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_59_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_59_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '立享免单']);
                Z([3, 'vc']);
                Z([[6], [[7], [3, 'listData']], [3, 'length']]);
                Z([3, '9667003']);
                Z([3, 'loadMoreList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 300]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([[6], [[7], [3, 'item']], [3, 'activityNo']]);
                Z([3, 'handleToCreate']);
                Z([3, '创建活动']);
                Z([3, 'confirm']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_59_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_59_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_59 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_59 = true;
        var x = ['./packageCreate/pages/luckyOrderList/luckyOrderList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_59_1();
            var hEAC = _n('r');
            _rz(z, hEAC, 'style', 0, e, s, gg);
            var oFAC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(hEAC, oFAC);
            var cGAC = _n('v');
            _rz(z, cGAC, 'class', 2, e, s, gg);
            var oHAC = _v();
            _(cGAC, oHAC);
            if (_oz(z, 3, e, s, gg)) {
                oHAC.wxVkey = 1;
                var lIAC = _n('e');
                _rz(z, lIAC, 'log', 4, e, s, gg);
                _(oHAC, lIAC);
            }
            var aJAC = _mz(z, 's', ['bind:loadMore', 5, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
            var tKAC = _v();
            _(aJAC, tKAC);
            var eLAC = function (oNAC, bMAC, xOAC, gg) {
                var fQAC = _v();
                _(xOAC, fQAC);
                if (_oz(z, 12, oNAC, bMAC, gg)) {
                    fQAC.wxVkey = 1;
                }
                fQAC.wxXCkey = 1;
                return xOAC;
            };
            tKAC.wxXCkey = 2;
            _2z(z, 10, eLAC, e, s, gg, tKAC, 'item', 'index', 'index');
            _(cGAC, aJAC);
            var cRAC = _mz(z, 'hw', ['bind:confirm', 13, 'okText', 1, 'type', 2], [], e, s, gg);
            _(cGAC, cRAC);
            oHAC.wxXCkey = 1;
            oHAC.wxXCkey = 3;
            _(hEAC, cGAC);
            _(r, hEAC);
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
                g = '$gwx10_XC_59';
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
    $gwx10_XC_59();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/luckyOrderList/luckyOrderList.wxml'] = [$gwx10_XC_59, './packageCreate/pages/luckyOrderList/luckyOrderList.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/luckyOrderList/luckyOrderList.wxml'] = $gwx10_XC_59('./packageCreate/pages/luckyOrderList/luckyOrderList.wxml');
}
__wxRoute = 'packageCreate/pages/luckyOrderList/luckyOrderList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/luckyOrderList/luckyOrderList.js';
define(
    'packageCreate/pages/luckyOrderList/luckyOrderList.js',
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

        Object.defineProperty(exports, '__esModule', {
            value: true
        });
        exports.OrderFreeListModel = void 0;
        var e = require('../../../@babel/runtime/a');
        var t = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var s = require('../../c');
        function i(e) {
            var {
                activityNo: t,
                activityTitle: s,
                endTime: i,
                status: r,
                inviteConfig: { couponPack: o },
                assistConfig: l,
                assistOrderFreeSn: d
            } = e;
            var { couponPackAmount: n, totalRewards: c, sentRewards: h } = o || {};
            var { assistCnt: u, assistType: _ } = l;
            var p = (0, a.am)() || Date.now();
            return {
                activityNo: t,
                activityTitle: s,
                endTime: a.N.formatTime(i / 1000, 'YYYY/MM/dd hh:mm:ss'),
                couponPackAmount: a.N.price(n, 100),
                totalRewards: c,
                status: r,
                assistCnt: u,
                assistType: _,
                assistOrderFreeSn: d,
                isEnd: p >= i,
                hasReceived: h >= c
            };
        }
        class r extends a.B {
            constructor(e) {
                if (void 0 === e) {
                    e = {};
                }
                super({
                    requestConfig: t(
                        {
                            url: '/api/ktt_gameplay/assist_order_free/bis/base_info/page_query',
                            $c: true
                        },
                        e
                    ),
                    pageSizeKey: 'size',
                    pageNumberKey: 'page',
                    pageSize: 20,
                    name: 'OrderFreeListModel'
                });
                this.total = 0;
            }
            formatList(e) {
                var { baseInfoList: t, total: a } = e;
                this.total = a;
                return (t || []).map(i);
            }
        }
        exports.OrderFreeListModel = r;
        (0, a.f_)({
            pageProperties: s.d3,
            behaviors: [],
            initProperties: {
                orderFreeListModel: null
            },
            data: {
                hasMore: false,
                isLoading: true,
                listData: [],
                total: 0
            },
            methods: {
                onSign() {
                    this.loadMoreData();
                },
                getModel() {
                    this.orderFreeListModel || (this.orderFreeListModel = new r());
                    return this.orderFreeListModel;
                },
                loadMoreData() {
                    var e = this.getModel();
                    this.s({
                        isLoading: true
                    });
                    e.getNextPage()
                        .then((t) => {
                            var { hasMore: a, list: s = [], pageNumber: i, abort: r } = t;
                            if (!r) {
                                var o = {
                                    hasMore: a,
                                    isLoading: false,
                                    listData: 1 === i ? s : this.listData.concat(s)
                                };
                                if (1 === i) {
                                    Object.assign(o, {
                                        total: e.total
                                    });
                                }
                                this.s(o);
                            }
                        })
                        .catch(() => {
                            this.s({
                                isLoading: false,
                                hasMore: false
                            });
                        });
                },
                handleToDetail(e) {
                    this.$click({
                        page_el_sn: 9667006
                    });
                    var { index: t } = (0, a.g)(e);
                    var { listData: s } = this;
                    var { assistOrderFreeSn: i } = s[t] || {};
                    this.$addNextShowCallback(() => {
                        this.lE(i, t);
                    });
                    (0, a.O)({
                        url: a.L.luckyOrderDetail,
                        params: {
                            assist_order_free_sn: i
                        }
                    });
                },
                lE: (0, a._)(function (s, r) {
                    var that = this;
                    return (0, a.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gameplay/assist_order_free/bis/base_info/detail_query',
                                $c: true,
                                data: {
                                    assist_order_free_sn: s
                                }
                            })
                            .catch(a.e),
                        function (a) {
                            if (null == a ? void 0 : a.result) {
                                var { assistOrderFreeBaseInfoVo: l } = a.result;
                                that.s(
                                    e(
                                        {},
                                        'listData[' + r + ']',
                                        t(
                                            t({}, i(l)),
                                            {},
                                            {
                                                assistOrderFreeSn: s
                                            }
                                        )
                                    )
                                );
                            }
                        }
                    );
                }),
                GZ(e) {
                    this.$click({
                        page_el_sn: 9667007
                    });
                    var { index: t } = (0, a.g)(e);
                    var { listData: s } = this;
                    var { activityNo: i, assistOrderFreeSn: r } = s[t] || {};
                    this.$addNextShowCallback(() => {
                        this.lE(r, t);
                    });
                    (0, a.O)({
                        url: a.L.chainDetail,
                        params: {
                            collection_activity_no: i
                        }
                    });
                },
                handleToCreate() {
                    this.$click({
                        page_el_sn: 9667009
                    });
                    this.$addNextShowCallback(() => {
                        this.getModel().reset();
                        this.loadMoreData();
                    });
                    (0, a.O)({
                        url: a.L.createChain
                    });
                },
                G0() {
                    this.$click({
                        page_el_sn: 9667004
                    });
                    (0, a.T)({
                        pageName: 'ktt_lucky_order_intr'
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/luckyOrderList/luckyOrderList.js'
    }
);
require('./packageCreate/pages/luckyOrderList/luckyOrderList.js');
