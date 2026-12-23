$gwx7_XC_84 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_84 || [];
        function gz$gwx7_XC_84_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_84_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_84_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_84_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '合并订单']);
                Z([3, 'vc']);
                Z([[6], [[7], [3, 'listData']], [3, 'length']]);
                Z([3, 'Vc']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'gmu']);
                Z([3, 'handleSelect']);
                Z([3, 'fo']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'select']]);
                Z([3, 'g3']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'subIndex']);
                Z([3, 'orderItem']);
                Z([[6], [[7], [3, 'item']], [3, 'orderList']]);
                Z(z[12]);
                Z([3, 'left']);
                Z(z[14]);
                Z([[7], [3, 'subIndex']]);
                Z([[6], [[7], [3, 'orderItem']], [3, 'select']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'firstLoaded']],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, '暂无订单']);
                Z([3, 'order']);
                Z(z[3]);
                Z([3, 'ha']);
                Z([3, 'handleSelectAll']);
                Z([3, 'azs']);
                Z([[7], [3, 'selectAll']]);
                Z([[7], [3, 'showRulesDialog']]);
                Z([3, 'close']);
                Z([3, 'inner']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_84_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_84_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_84 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_84 = true;
        var x = ['./packageToB/pages/makeGoodsMergeOrder/makeGoodsMergeOrder.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_84_1();
            var oLJC = _n('r');
            _rz(z, oLJC, 'style', 0, e, s, gg);
            var fOJC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oLJC, fOJC);
            var cPJC = _n('v');
            _rz(z, cPJC, 'class', 2, e, s, gg);
            var hQJC = _v();
            _(cPJC, hQJC);
            if (_oz(z, 3, e, s, gg)) {
                hQJC.wxVkey = 1;
                var oRJC = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var cSJC = _v();
                _(oRJC, cSJC);
                var oTJC = function (aVJC, lUJC, tWJC, gg) {
                    var bYJC = _n('v');
                    _rz(z, bYJC, 'class', 11, aVJC, lUJC, gg);
                    var oZJC = _mz(z, 'v', ['bind:tap', 12, 'class', 1, 'data-idx', 2], [], aVJC, lUJC, gg);
                    var x1JC = _n('m');
                    _rz(z, x1JC, 'select', 15, aVJC, lUJC, gg);
                    _(oZJC, x1JC);
                    var o2JC = _mz(z, 'g', ['externalClass', 16, 'src', 1], [], aVJC, lUJC, gg);
                    _(oZJC, o2JC);
                    _(bYJC, oZJC);
                    var f3JC = _v();
                    _(bYJC, f3JC);
                    var c4JC = function (o6JC, h5JC, c7JC, gg) {
                        var l9JC = _mz(z, 'v', ['bind:tap', 21, 'class', 1, 'data-idx', 2, 'data-sub-idx', 3], [], o6JC, h5JC, gg);
                        var a0JC = _n('m');
                        _rz(z, a0JC, 'select', 25, o6JC, h5JC, gg);
                        _(l9JC, a0JC);
                        _(c7JC, l9JC);
                        return c7JC;
                    };
                    f3JC.wxXCkey = 4;
                    _2z(z, 20, c4JC, aVJC, lUJC, gg, f3JC, 'orderItem', 'subIndex', '');
                    _(tWJC, bYJC);
                    return tWJC;
                };
                cSJC.wxXCkey = 4;
                _2z(z, 9, oTJC, e, s, gg, cSJC, 'item', 'index', 'index');
                _(hQJC, oRJC);
            } else if (_oz(z, 26, e, s, gg)) {
                hQJC.wxVkey = 2;
                var tAKC = _mz(z, 'bw', ['hintText', 27, 'type', 1], [], e, s, gg);
                _(hQJC, tAKC);
            }
            hQJC.wxXCkey = 1;
            hQJC.wxXCkey = 3;
            hQJC.wxXCkey = 3;
            _(oLJC, cPJC);
            var xMJC = _v();
            _(oLJC, xMJC);
            if (_oz(z, 29, e, s, gg)) {
                xMJC.wxVkey = 1;
                var eBKC = _n('v');
                _rz(z, eBKC, 'class', 30, e, s, gg);
                var bCKC = _mz(z, 'v', ['bindtap', 31, 'class', 1], [], e, s, gg);
                var oDKC = _n('m');
                _rz(z, oDKC, 'select', 33, e, s, gg);
                _(bCKC, oDKC);
                _(eBKC, bCKC);
                var xEKC = _n('t');
                _(eBKC, xEKC);
                _(xMJC, eBKC);
            }
            var oNJC = _v();
            _(oLJC, oNJC);
            if (_oz(z, 34, e, s, gg)) {
                oNJC.wxVkey = 1;
                var oFKC = _mz(z, 'c', ['bind:close', 35, 'closeType', 1], [], e, s, gg);
                _(oNJC, oFKC);
            }
            xMJC.wxXCkey = 1;
            xMJC.wxXCkey = 3;
            oNJC.wxXCkey = 1;
            oNJC.wxXCkey = 3;
            _(r, oLJC);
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
                g = '$gwx7_XC_84';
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
    $gwx7_XC_84();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/makeGoodsMergeOrder/makeGoodsMergeOrder.wxml'] = [$gwx7_XC_84, './packageToB/pages/makeGoodsMergeOrder/makeGoodsMergeOrder.wxml'];
} else {
    __wxAppCode__['packageToB/pages/makeGoodsMergeOrder/makeGoodsMergeOrder.wxml'] = $gwx7_XC_84('./packageToB/pages/makeGoodsMergeOrder/makeGoodsMergeOrder.wxml');
}
__wxRoute = 'packageToB/pages/makeGoodsMergeOrder/makeGoodsMergeOrder';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/makeGoodsMergeOrder/makeGoodsMergeOrder.js';
define(
    'packageToB/pages/makeGoodsMergeOrder/makeGoodsMergeOrder.js',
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

        var e = require('../../../@babel/runtime/a');
        var t = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var s = require('../../c');
        var r = [
            {
                tabKey: 0,
                desc: '未支付'
            },
            {
                tabKey: 1,
                desc: '已支付'
            }
        ];
        (0, a.f_)({
            pageProperties: s.b1,
            behaviors: [a.Z],
            data: {
                activeTabKey: r[0].tabKey,
                TAB_LIST: r,
                TAB_KEY: {
                    UNPAID: 'unpaid',
                    PAID: 'paid'
                },
                hasMore: false,
                isLoading: true,
                orderList: [],
                listData: [],
                queryType: 0,
                selectTotalCnt: 0,
                selectAll: false,
                showRulesDialog: false
            },
            initProperties: {
                transactionId: null,
                transactionType: null,
                listHelper: null,
                pageNumber: 1
            },
            methods: {
                onSignIn() {
                    this.reloadList();
                },
                handleTabChange(e) {
                    var { tabKey: t } = (0, a.g)(e);
                    var { queryType: s } = this;
                    if (s !== t) {
                        this.s({
                            queryType: t,
                            firstLoaded: false
                        });
                        this.reloadList();
                    }
                },
                Vb() {
                    this.s({
                        showRulesDialog: true
                    });
                },
                goToOrderDetail(e) {
                    var { orderSn: t } = (0, a.g)(e);
                    (0, a.O)({
                        url: a.L.orderDetailB,
                        params: {
                            order_sn: t
                        }
                    });
                },
                close() {
                    this.s({
                        showRulesDialog: false
                    });
                },
                reloadList: (0, a._)(function () {
                    var that = this;
                    that.pageNumber = 1;
                    that.s({
                        listData: [],
                        selectTotalCnt: 0,
                        selectAll: false
                    });
                    return (0, a.a8)(that.Vc());
                }),
                Vc: (0, a._)(function () {
                    var that = this;
                    var { activity_no: r } = that.$query;
                    var i = 1 === that.pageNumber;
                    return (0, a.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, s.b2),
                                    {},
                                    {
                                        data: {
                                            pageSize: 10,
                                            pageNumber: that.pageNumber++,
                                            payStatus: that.queryType,
                                            activityNo: r
                                        }
                                    }
                                )
                            )
                            .catch(a.e),
                        function (t) {
                            var s = (0, a.k)(t, 'result.list') || [];
                            var r = (0, a.k)(t, 'result.hasNext') || false;
                            that.s({
                                firstLoaded: true,
                                listData: (i ? [] : that.listData).concat(s),
                                hasMore: r,
                                isLoading: false
                            });
                        }
                    );
                }),
                Vd: (0, a._)(function () {
                    var that = this;
                    if (that.selectTotalCnt < 2) {
                        return that.$showToast({
                            title: '请选择2个及以上'
                        });
                    }
                    var { listData: r } = that;
                    var i = [];
                    r.forEach((e) => {
                        var { orderList: t } = e;
                        var a = [];
                        t.forEach((e) => {
                            if (e.select) {
                                a.push(e.parentOrderSn);
                            }
                        });
                        if (a.length > 0) {
                            i.push(a);
                        }
                    });
                    return (0, a.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, s.b3),
                                    {},
                                    {
                                        data: {
                                            parentOrderSnList: i
                                        }
                                    }
                                )
                            )
                            .catch(a.e),
                        function (t) {
                            return (0, a.D)(function () {
                                if (null == t ? void 0 : t.success) {
                                    that.$showLoading({
                                        title: '正在合并'
                                    });
                                    return (0, a.f)((0, a.cP)(12000), function () {
                                        that.$hideLoading();
                                        that.$showToast({
                                            title: '合并成功'
                                        });
                                        that.reloadList();
                                    });
                                }
                            });
                        }
                    );
                }),
                getListHelper(e, t) {
                    if (void 0 === e) {
                        e = false;
                    }
                    if (void 0 === t) {
                        t = 'parentOrderSn';
                    }
                    (!e && this.listHelper) ||
                        (this.listHelper = new a.ap({
                            uniqueKey: t
                        }));
                    return this.listHelper;
                },
                handleSelect(t) {
                    var { idx: s, subIdx: r } = (0, a.g)(t);
                    var { listData: i, selectTotalCnt: l } = this;
                    var o = l;
                    if (void 0 === r) {
                        var n = !i[s].select;
                        var { orderList: c } = i[s];
                        c.forEach((e) => {
                            !e.select && n ? o++ : e.select && !n && o--;
                            e.select = n;
                        });
                        this.s(e(e(e({}, 'listData[' + s + '].select', !i[s].select), 'listData[' + s + '].orderList', c), 'selectTotalCnt', o));
                    } else {
                        var d = !i[s].orderList[r].select;
                        d ? o++ : o--;
                        this.s(e(e({}, 'listData[' + s + '].orderList[' + r + '].select', d), 'selectTotalCnt', o));
                    }
                },
                handleSelectAll() {
                    var { listData: e, selectAll: t } = this;
                    var a = !t;
                    var s = 0;
                    e.forEach((e) => {
                        e.select = a;
                        var { orderList: t } = e;
                        t.forEach((e) => {
                            e.select = a;
                            if (a) {
                                s++;
                            }
                        });
                    });
                    this.s({
                        listData: e,
                        selectAll: a,
                        selectTotalCnt: s
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/makeGoodsMergeOrder/makeGoodsMergeOrder.js'
    }
);
require('./packageToB/pages/makeGoodsMergeOrder/makeGoodsMergeOrder.js');
