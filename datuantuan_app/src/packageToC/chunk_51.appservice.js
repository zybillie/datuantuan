$gwx14_XC_47 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_47 || [];
        function gz$gwx14_XC_47_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_47_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_47_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_47_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleSelect']);
                Z([3, 'ads']);
                Z([[7], [3, 'disabled']]);
                Z([[7], [3, 'selected']]);
                Z([3, 'adq']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showOrderStatus']],
                    [
                        [2, '||'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'aggregateStatus']],
                            [[6], [[7], [3, 'ORDER_STATUS']], [3, 'RECEIVED']]
                        ],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'aggregateStatus']],
                            [[6], [[7], [3, 'ORDER_STATUS']], [3, 'CANCEL']]
                        ]
                    ]
                ]);
                Z([3, 'br_']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'subOrderList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'fgs']);
                Z([
                    [9],
                    [[9], [[8], 'subOrderItem', [[6], [[7], [3, 'subOrderList']], [1, 0]]], [[8], 'item', [[7], [3, 'item']]]],
                    [[8], 'SHIPPING_STATUS', [[7], [3, 'SHIPPING_STATUS']]]
                ]);
                Z([3, 'goodsImg']);
                Z([[6], [[6], [[7], [3, 'subOrderList']], [1, 0]], [3, 'goodsSpecification']]);
                Z([3, 'order']);
                Z([[7], [3, 'subOrderList']]);
                Z([3, 'index']);
                Z([3, 'amd']);
                Z([[9], [[9], [[8], 'subOrderItem', [[7], [3, 'order']]], [[8], 'item', [[7], [3, 'item']]]], [[8], 'SHIPPING_STATUS', [[7], [3, 'SHIPPING_STATUS']]]]);
                Z(z[10]);
                Z([[6], [[7], [3, 'order']], [3, 'goodsSpecification']]);
                Z(z[10]);
                Z([3, 'alb']);
                Z([1, 100]);
                Z([[6], [[7], [3, 'subOrderItem']], [3, 'thumbUrl']]);
                Z([[6], [[7], [3, 'subOrderItem']], [3, 'isGift']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_47_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_47_1;
        }
        function gz$gwx14_XC_47_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_47_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_47_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_47_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '订单收货确认']);
                Z([[7], [3, 'captainInfo']]);
                Z([3, 'g5w']);
                Z([[6], [[7], [3, 'captainInfo']], [3, 'avatar']]);
                Z(z[4]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'captainInfo']], [3, 'nickname']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'mainOrderInfo']], [3, 'parentOrderSn']],
                    [[6], [[7], [3, 'orderList']], [3, 'length']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'mainOrderInfo']],
                    [[6], [[7], [3, 'mainOrderInfo']], [3, 'parentOrderSn']]
                ]);
                Z([3, 'Z6']);
                Z([[7], [3, 'mainOrderInfo']]);
                Z([[6], [[7], [3, 'selectMap']], [[6], [[7], [3, 'mainOrderInfo']], [3, 'parentOrderSn']]]);
                Z([[6], [[7], [3, 'orderList']], [3, 'length']]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'orderList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'loadOrderList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([1, 300]);
                Z([[7], [3, 'orderList']]);
                Z([3, 'parentOrderSn']);
                Z(z[10]);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'selectMap']], [[6], [[7], [3, 'item']], [3, 'parentOrderSn']]]);
                Z([3, 'fe']);
                Z([3, 'handleSelectAll']);
                Z([3, 'b-c']);
                Z([[7], [3, 'selectedAll']]);
                Z([[6], [[7], [3, 'tracking']], [3, 'batchBtn']]);
                Z([3, 'orderReceiveModal']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_47_2);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_47_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_47 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_47 = true;
        var x = ['./packageToC/pages/orderReceiveConfirm/a/a.wxml', './packageToC/pages/orderReceiveConfirm/orderReceiveConfirm.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['goodsImg'] = function (e, s, r, gg) {
            var z = gz$gwx14_XC_47_1();
            var b = x[0] + ':goodsImg';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageToC/pages/orderReceiveConfirm/a/a.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 20, e, s, gg);
                var oD = _n('j');
                var fE = _mz(z, 'g', ['quality', 21, 'src', 1], [], e, s, gg);
                _(oD, fE);
                _(oB, oD);
                var xC = _v();
                _(oB, xC);
                if (_oz(z, 23, e, s, gg)) {
                    xC.wxVkey = 1;
                }
                xC.wxXCkey = 1;
                _(r, oB);
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_47_1();
            var xAAC = _mz(z, 'v', ['bindtap', 0, 'class', 1], [], e, s, gg);
            var oBAC = _mz(z, 'm', ['disabled', 2, 'select', 1], [], e, s, gg);
            _(xAAC, oBAC);
            var fCAC = _n('v');
            _rz(z, fCAC, 'class', 4, e, s, gg);
            var cDAC = _v();
            _(fCAC, cDAC);
            if (_oz(z, 5, e, s, gg)) {
                cDAC.wxVkey = 1;
            }
            var hEAC = _n('v');
            _rz(z, hEAC, 'class', 6, e, s, gg);
            var oFAC = _v();
            _(hEAC, oFAC);
            if (_oz(z, 7, e, s, gg)) {
                oFAC.wxVkey = 1;
                var cGAC = _n('v');
                _rz(z, cGAC, 'class', 8, e, s, gg);
                var lIAC = _v();
                _(cGAC, lIAC);
                var aJAC = _oz(z, 10, e, s, gg);
                var tKAC = _gd(x[0], aJAC, e_, d_);
                if (tKAC) {
                    var eLAC = _1z(z, 9, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    lIAC.wxXCkey = 3;
                    tKAC(eLAC, eLAC, lIAC, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(aJAC, x[0], 1, 722);
                }
                var oHAC = _v();
                _(cGAC, oHAC);
                if (_oz(z, 11, e, s, gg)) {
                    oHAC.wxVkey = 1;
                }
                oHAC.wxXCkey = 1;
                _(oFAC, cGAC);
            } else {
                oFAC.wxVkey = 2;
                var bMAC = _v();
                _(oFAC, bMAC);
                var oNAC = function (oPAC, xOAC, fQAC, gg) {
                    var hSAC = _n('v');
                    _rz(z, hSAC, 'class', 15, oPAC, xOAC, gg);
                    var cUAC = _v();
                    _(hSAC, cUAC);
                    var oVAC = _oz(z, 17, oPAC, xOAC, gg);
                    var lWAC = _gd(x[0], oVAC, e_, d_);
                    if (lWAC) {
                        var aXAC = _1z(z, 16, oPAC, xOAC, gg) || {};
                        var cur_globalf = gg.f;
                        cUAC.wxXCkey = 3;
                        lWAC(aXAC, aXAC, cUAC, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(oVAC, x[0], 1, 1126);
                    }
                    var oTAC = _v();
                    _(hSAC, oTAC);
                    if (_oz(z, 18, oPAC, xOAC, gg)) {
                        oTAC.wxVkey = 1;
                    }
                    oTAC.wxXCkey = 1;
                    _(fQAC, hSAC);
                    return fQAC;
                };
                bMAC.wxXCkey = 2;
                _2z(z, 13, oNAC, e, s, gg, bMAC, 'order', 'index', 'index');
            }
            oFAC.wxXCkey = 1;
            _(fCAC, hEAC);
            cDAC.wxXCkey = 1;
            _(xAAC, fCAC);
            _(r, xAAC);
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
            var z = gz$gwx14_XC_47_2();
            var eZAC = _n('r');
            _rz(z, eZAC, 'style', 0, e, s, gg);
            var x3AC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eZAC, x3AC);
            var b1AC = _v();
            _(eZAC, b1AC);
            if (_oz(z, 2, e, s, gg)) {
                b1AC.wxVkey = 1;
                var o4AC = _n('v');
                _rz(z, o4AC, 'class', 3, e, s, gg);
                var f5AC = _v();
                _(o4AC, f5AC);
                if (_oz(z, 4, e, s, gg)) {
                    f5AC.wxVkey = 1;
                    var h7AC = _mz(z, 'a', ['src', 5, 'vClass', 1], [], e, s, gg);
                    _(f5AC, h7AC);
                }
                var c6AC = _v();
                _(o4AC, c6AC);
                if (_oz(z, 7, e, s, gg)) {
                    c6AC.wxVkey = 1;
                }
                f5AC.wxXCkey = 1;
                f5AC.wxXCkey = 3;
                c6AC.wxXCkey = 1;
                _(b1AC, o4AC);
            }
            var o2AC = _v();
            _(eZAC, o2AC);
            if (_oz(z, 8, e, s, gg)) {
                o2AC.wxVkey = 1;
                var o8AC = _v();
                _(o2AC, o8AC);
                if (_oz(z, 9, e, s, gg)) {
                    o8AC.wxVkey = 1;
                    var lABC = _mz(z, 'r8', ['showOrderStatus', -1, 'bind:toggleSelect', 10, 'item', 1, 'selected', 2], [], e, s, gg);
                    _(o8AC, lABC);
                }
                var c9AC = _v();
                _(o2AC, c9AC);
                if (_oz(z, 13, e, s, gg)) {
                    c9AC.wxVkey = 1;
                }
                var o0AC = _v();
                _(o2AC, o0AC);
                if (_oz(z, 14, e, s, gg)) {
                    o0AC.wxVkey = 1;
                    var aBBC = _mz(z, 's', ['bind:loadMore', 15, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreBgColor', 4, 'rootMargin', 5], [], e, s, gg);
                    var tCBC = _v();
                    _(aBBC, tCBC);
                    var eDBC = function (oFBC, bEBC, xGBC, gg) {
                        var fIBC = _mz(z, 'r8', ['bind:toggleSelect', 23, 'item', 1, 'selected', 2], [], oFBC, bEBC, gg);
                        _(xGBC, fIBC);
                        return xGBC;
                    };
                    tCBC.wxXCkey = 4;
                    _2z(z, 21, eDBC, e, s, gg, tCBC, 'item', 'index', 'parentOrderSn');
                    _(o0AC, aBBC);
                }
                var cJBC = _n('t');
                _(o2AC, cJBC);
                var hKBC = _n('v');
                _rz(z, hKBC, 'class', 26, e, s, gg);
                var oLBC = _mz(z, 'v', ['catch:tap', 27, 'class', 1], [], e, s, gg);
                var cMBC = _n('m');
                _rz(z, cMBC, 'select', 29, e, s, gg);
                _(oLBC, cMBC);
                _(hKBC, oLBC);
                var oNBC = _n('v');
                var lOBC = _mz(z, 'e', ['useNew', -1, 'log', 30], [], e, s, gg);
                _(oNBC, lOBC);
                var aPBC = _n('t');
                _(oNBC, aPBC);
                _(hKBC, oNBC);
                _(o2AC, hKBC);
                o8AC.wxXCkey = 1;
                o8AC.wxXCkey = 3;
                c9AC.wxXCkey = 1;
                o0AC.wxXCkey = 1;
                o0AC.wxXCkey = 3;
            }
            var tQBC = _n('c3');
            _rz(z, tQBC, 'id', 31, e, s, gg);
            _(eZAC, tQBC);
            var eRBC = _n('an');
            _rz(z, eRBC, 'id', 32, e, s, gg);
            _(eZAC, eRBC);
            b1AC.wxXCkey = 1;
            b1AC.wxXCkey = 3;
            o2AC.wxXCkey = 1;
            o2AC.wxXCkey = 3;
            _(r, eZAC);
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
                g = '$gwx14_XC_47';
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
    $gwx14_XC_47();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/orderReceiveConfirm/a/a.wxml'] = [$gwx14_XC_47, './packageToC/pages/orderReceiveConfirm/a/a.wxml'];
} else {
    __wxAppCode__['packageToC/pages/orderReceiveConfirm/a/a.wxml'] = $gwx14_XC_47('./packageToC/pages/orderReceiveConfirm/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/orderReceiveConfirm/orderReceiveConfirm.wxml'] = [$gwx14_XC_47, './packageToC/pages/orderReceiveConfirm/orderReceiveConfirm.wxml'];
} else {
    __wxAppCode__['packageToC/pages/orderReceiveConfirm/orderReceiveConfirm.wxml'] = $gwx14_XC_47('./packageToC/pages/orderReceiveConfirm/orderReceiveConfirm.wxml');
}
__wxRoute = 'packageToC/pages/orderReceiveConfirm/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/orderReceiveConfirm/a/a.js';
define(
    'packageToC/pages/orderReceiveConfirm/a/a.js',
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

        var t = require('../../../../@babel/runtime/w');
        var e = require('../../../../c');
        (0, e.p)({
            p: {
                item: [
                    3,
                    {},
                    function () {
                        this.update();
                    }
                ],
                selected: [2, false],
                showOrderStatus: [2, false]
            },
            d: {
                DISPLAY_TYPE: e.bG,
                SHIPPING_STATUS: e.d9,
                LABEL_INFO: e.ez,
                ORDER_STATUS: e.U,
                disabled: false,
                subOrderList: []
            },
            m: {
                update() {
                    var { parentOrderSn: r } = this.item || {};
                    if (r) {
                        this.s(
                            t(
                                t({}, this.n6()),
                                {},
                                {
                                    disabled: !(0, e.eo)(this.item)
                                }
                            )
                        );
                    }
                },
                handleSelect() {
                    var t;
                    this.disabled ||
                        this.t('toggleSelect', {
                            parentOrderSn: null === (t = this.item) || void 0 === t ? void 0 : t.parentOrderSn
                        });
                },
                n6() {
                    var { hasGift: r, giftOrderMap: i = {}, subOrderList: a = [] } = this.item;
                    return {
                        subOrderList: [
                            ...a,
                            ...(r
                                ? Object.values(i).map((e) =>
                                      t(
                                          t({}, e),
                                          {},
                                          {
                                              isGift: true
                                          }
                                      )
                                  )
                                : [])
                        ].map((r) =>
                            t(
                                t({}, r),
                                {},
                                {
                                    thumbUrl: r.thumbUrl || (0, e.ed)()
                                }
                            )
                        )
                    };
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/pages/orderReceiveConfirm/a/a.js'
    }
);
require('./packageToC/pages/orderReceiveConfirm/a/a.js');
__wxRoute = 'packageToC/pages/orderReceiveConfirm/orderReceiveConfirm';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/orderReceiveConfirm/orderReceiveConfirm.js';
define(
    'packageToC/pages/orderReceiveConfirm/orderReceiveConfirm.js',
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
        var r = require('../../../c');
        var a = require('../../c');
        var i = {
            batchBtn: 8711588
        };
        (0, r.f_)({
            pageProperties: a.ad,
            data: {
                captainInfo: null,
                mainOrderInfo: {},
                total: 0,
                loading: false,
                hasMore: true,
                orderList: [],
                selectMap: {},
                selectTotal: 0,
                loadMoreError: false,
                tracking: i,
                selectedAll: false
            },
            initProperties: {
                orderSn: '',
                pageIdentifier: null,
                listHelper: null
            },
            methods: {
                onSign() {
                    var { order_sn: e = '' } = this.$query;
                    this.orderSn = e;
                    this._a();
                    this.reloadOrderList();
                },
                _a: (0, r._)(function () {
                    var e;
                    var a;
                    var that = this;
                    that.$showLoading();
                    return (0, r.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, r.fy),
                                    {},
                                    {
                                        noErrorToast: false,
                                        convertRequestToSnake: true,
                                        data: {
                                            parentOrderSn: that.orderSn
                                        }
                                    }
                                )
                            )
                            .catch(r.e),
                        function (t) {
                            that.$hideLoading();
                            if (null === (e = null == t ? void 0 : t.result) || void 0 === e ? void 0 : e.order) {
                                var n = (0, r.ec)(null === (a = null == t ? void 0 : t.result) || void 0 === a ? void 0 : a.order);
                                that.captainInfo || that._b(n);
                                that.s({
                                    mainOrderInfo: n
                                });
                            }
                        }
                    );
                }),
                reloadOrderList() {
                    this.pageIdentifier = null;
                    this.loadOrderList();
                },
                loadOrderList: (0, r._)(function () {
                    var e;
                    var that = this;
                    var { loading: n } = that;
                    if (!n) {
                        return (0, r.G)(
                            (0, r.o)(
                                function () {
                                    var n = !that.pageIdentifier;
                                    that.s({
                                        loading: true
                                    });
                                    return (0, r.f)(
                                        that.$baseRequest(
                                            t(
                                                t({}, a.ae),
                                                {},
                                                {
                                                    data: {
                                                        parentOrderSn: that.orderSn,
                                                        pageSize: 20,
                                                        pageNumber: 1,
                                                        pageIdentifier: that.pageIdentifier
                                                    }
                                                }
                                            )
                                        ),
                                        function (t) {
                                            var { list: a = [], hasNext: l = false, pageIdentifier: s = '', total: o = 0 } = (null == t ? void 0 : t.result) || {};
                                            var d =
                                                null === (e = that.getListHelper(n)) || void 0 === e
                                                    ? void 0
                                                    : e
                                                          .formatListData(a)
                                                          .filter((e) => e.parentOrderSn !== that.orderSn)
                                                          .map((e) => (0, r.ec)(e));
                                            var c = {
                                                orderList: (n ? [] : that.orderList).concat(d),
                                                hasMore: l && s,
                                                loading: false,
                                                loadMoreError: false
                                            };
                                            if (n) {
                                                c.selectMap = {};
                                                c.selectTotal = 0;
                                            }
                                            if (n || o > 0) {
                                                c.total = o;
                                            }
                                            that.pageIdentifier = s || null;
                                            that.captainInfo || that._b(null == d ? void 0 : d[0]);
                                            that.s(c);
                                        }
                                    );
                                },
                                function () {
                                    that.s({
                                        loading: false,
                                        loadMoreError: true
                                    });
                                }
                            )
                        );
                    }
                }),
                getListHelper(e) {
                    if (void 0 === e) {
                        e = false;
                    }
                    this.listHelper ||
                        (this.listHelper = new r.ap({
                            uniqueKey: 'parentOrderSn'
                        }));
                    if (e) {
                        this.listHelper.reset();
                    }
                    return this.listHelper;
                },
                _b(e) {
                    if ((null == e ? void 0 : e.ownerAvatar) || (null == e ? void 0 : e.ownerNickName)) {
                        this.s({
                            captainInfo: {
                                avatar: e.ownerAvatar || '',
                                nickname: e.ownerNickName || ''
                            }
                        });
                    }
                },
                Z6(t) {
                    var { parentOrderSn: a } = (0, r.g)(t);
                    var { selectMap: i, selectTotal: n } = this;
                    var l = !i[a];
                    if (l && n >= 20) {
                        return this.$showToast({
                            title: '单次最多选择20笔订单'
                        });
                    }
                    this.s(e(e(e({}, 'selectMap.' + a, l), 'selectTotal', n + (l ? 1 : -1)), 'selectedAll', false));
                },
                Z7(e, t) {
                    if (void 0 === t) {
                        t = false;
                    }
                    var { selectMap: r } = this;
                    t
                        ? this.s({
                              selectMap: {},
                              selectTotal: 0
                          })
                        : (e.forEach((e) => {
                              delete r[e];
                          }),
                          this.s({
                              selectMap: r,
                              selectTotal: Object.values(r).filter((e) => e).length
                          }));
                },
                Z8(e) {
                    var { orderList: t } = this;
                    this.s({
                        orderList: t.filter((t) => -1 === e.indexOf(t.parentOrderSn))
                    });
                },
                handleSubmit: (0, r._)(function () {
                    var e;
                    var n;
                    var that = this;
                    var { selectTotal: s, selectMap: o, orderList: d, mainOrderInfo: c } = that;
                    if (!s) {
                        that.$click({
                            page_el_sn: i.batchBtn,
                            extParams: {
                                order_list: JSON.stringify([])
                            }
                        });
                        return that.$showToast({
                            title: '请选择订单'
                        });
                    }
                    if (s > 20) {
                        return that.$showToast({
                            title: '单次最多选择20笔订单'
                        });
                    }
                    var u = Object.keys(o).filter((e) => !!o[e]);
                    var p = u.indexOf(that.orderSn) > -1;
                    var f = (p ? [c] : []).concat(d.filter((e) => u.indexOf(e.parentOrderSn) > -1));
                    that.$click({
                        page_el_sn: i.batchBtn,
                        extParams: {
                            order_list: JSON.stringify(u)
                        }
                    });
                    return (0,
                    r.f)(null === (n = null === (e = that.zpSelectComponent('#orderReceiveModal')) || void 0 === e ? void 0 : e.showReceiveModal) || void 0 === n ? void 0 : n.call(e, f), function (e) {
                        if (null == e ? void 0 : e.confirm) {
                            return (0, r.f)(
                                that
                                    .$baseRequest(
                                        t(
                                            t({}, a.a8),
                                            {},
                                            {
                                                data: {
                                                    parentOrderSnList: u,
                                                    receiptChannel: r.ev.VERIFY_MSG
                                                }
                                            }
                                        )
                                    )
                                    .catch(r.e),
                                function (e) {
                                    if (null == e ? void 0 : e.success) {
                                        that.$showToast({
                                            title: '收货成功'
                                        });
                                        that.Z7([], true);
                                        if (p) {
                                            that._a();
                                        }
                                        that.Z8(u);
                                        that.s({
                                            selectedAll: false
                                        });
                                    }
                                }
                            );
                        }
                    });
                }),
                handleSelectAll() {
                    var { selectMap: e, mainOrderInfo: t, orderList: a } = this;
                    var i = Object.assign({}, e);
                    var n = 0;
                    this.selectedAll
                        ? ((i[t.parentOrderSn] = false),
                          a.map((e) => {
                              i[e.parentOrderSn] = false;
                          }))
                        : ((0, r.eo)(t) && ((i[t.parentOrderSn] = true), ++n),
                          a.map((e, a) => {
                              (0, r.eo)(t)
                                  ? (a < 19 && ((i[e.parentOrderSn] = true), ++n), a >= 19 && (i[e.parentOrderSn] = false))
                                  : (a < 20 && ((i[e.parentOrderSn] = true), ++n), a >= 20 && (i[e.parentOrderSn] = false));
                          }));
                    this.s({
                        selectedAll: !this.selectedAll,
                        selectTotal: n,
                        selectMap: i
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/orderReceiveConfirm/orderReceiveConfirm.js'
    }
);
require('./packageToC/pages/orderReceiveConfirm/orderReceiveConfirm.js');
