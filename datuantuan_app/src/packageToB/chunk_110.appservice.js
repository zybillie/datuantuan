$gwx7_XC_14 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_14 || [];
        function gz$gwx7_XC_14_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '明星团发货即将超时']);
                Z([
                    [2, '||'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'orderList']], [3, 'length']],
                        [1, 0]
                    ],
                    [[7], [3, 'starOrdertotal']]
                ]);
                Z([3, 'be5']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/dc4c.png.slim.png']);
                Z([3, 'loadMoreOrderList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isFetching']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'orderList']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 1000]);
                Z([[7], [3, 'orderList']]);
                Z([3, 'parentOrderSn']);
                Z([3, 'updateListItem']);
                Z([3, 'updateListItemWithData']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([3, 'item-wrap']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isFetching']]
                    ]
                ]);
                Z([3, '当前暂无发货即将超时订单']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_14 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_14 = true;
        var x = ['./packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_14_1();
            var o6N = _n('r');
            _rz(z, o6N, 'style', 0, e, s, gg);
            var a8N = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o6N, a8N);
            var l7N = _v();
            _(o6N, l7N);
            if (_oz(z, 2, e, s, gg)) {
                l7N.wxVkey = 1;
                var t9N = _n('v');
                _rz(z, t9N, 'class', 3, e, s, gg);
                var e0N = _n('g');
                _rz(z, e0N, 'src', 4, e, s, gg);
                _(t9N, e0N);
                var bAO = _mz(z, 's', ['bind:loadMore', 5, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var oBO = _v();
                _(bAO, oBO);
                var xCO = function (fEO, oDO, cFO, gg) {
                    var oHO = _mz(z, 'b2', ['bind:updateListItem', 12, 'bind:updateListItemWithData', 1, 'index', 2, 'item', 3, 'itemWrapClass', 4], [], fEO, oDO, gg);
                    _(cFO, oHO);
                    return cFO;
                };
                oBO.wxXCkey = 4;
                _2z(z, 10, xCO, e, s, gg, oBO, 'item', 'index', 'parentOrderSn');
                _(t9N, bAO);
                _(l7N, t9N);
            } else if (_oz(z, 17, e, s, gg)) {
                l7N.wxVkey = 2;
                var cIO = _n('bw');
                _rz(z, cIO, 'hintText', 18, e, s, gg);
                _(l7N, cIO);
            }
            var oJO = _n('an');
            _rz(z, oJO, 'id', 19, e, s, gg);
            _(o6N, oJO);
            l7N.wxXCkey = 1;
            l7N.wxXCkey = 3;
            l7N.wxXCkey = 3;
            _(r, o6N);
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
                g = '$gwx7_XC_14';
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
    $gwx7_XC_14();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.wxml'] = [$gwx7_XC_14, './packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.wxml'];
} else {
    __wxAppCode__['packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.wxml'] = $gwx7_XC_14('./packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.wxml');
}
__wxRoute = 'packageToB/pages/unAppointmentOrderList/unAppointmentOrderList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.js';
define(
    'packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.js',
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
        var a = require('../../$/a5');
        var i = require('../../c');
        (0, a.p)({
            pageProperties: i.dw,
            mixins: [r.h9],
            data: {
                isFetching: false,
                hasMore: true,
                orderList: [],
                starOrdertotal: 0
            },
            pageNumber: 1,
            onLoad() {
                this.loadMoreOrderList();
                this.queryMyAdminPerm();
            },
            loadMoreOrderList: (0, r._)(function () {
                var e;
                var a;
                var that = this;
                if (!that.isFetching) {
                    that.setData({
                        isFetching: true
                    });
                    return (0, r.n)(
                        (0, r.o)(function () {
                            return (0, r.f)(
                                that.$baseRequest(
                                    t(
                                        t({}, r.jJ),
                                        {},
                                        {
                                            data: {
                                                pageNumber: that.pageNumber,
                                                pageSize: 20
                                            }
                                        }
                                    )
                                ),
                                function (t) {
                                    var n = ((null === (e = t.result) || void 0 === e ? void 0 : e.list) || []).map((e) => (0, r.cM)(e));
                                    var s = (null === (a = null == t ? void 0 : t.result) || void 0 === a ? void 0 : a.total) || 0;
                                    n.length > 0
                                        ? (that.setData({
                                              hasMore: true,
                                              orderList: 1 === that.pageNumber ? n : that.orderList.concat(n),
                                              starOrdertotal: s
                                          }),
                                          that.pageNumber++)
                                        : that.setData({
                                              hasMore: false
                                          });
                                }
                            );
                        }, r.q),
                        function () {
                            that.setData({
                                isFetching: false
                            });
                        }
                    );
                }
            }),
            fetchSingleOrderItem: (0, r._)(function (e) {
                var a = false;
                var that = this;
                var { parentOrderSn: s } = e;
                return (0, r.n)(
                    (0, r.o)(function () {
                        return (0, r.f)(
                            that.$baseRequest(
                                t(
                                    t({}, i.F),
                                    {},
                                    {
                                        data: {
                                            parentOrderSn: s
                                        }
                                    }
                                )
                            ),
                            function (e) {
                                var t = null == e ? void 0 : e.result;
                                if (t) {
                                    var i = (0, r.cM)(t);
                                    a = true;
                                    return i;
                                }
                            }
                        );
                    }, r.q),
                    function (e) {
                        return a ? e : {};
                    }
                );
            }),
            updateListItem: (0, r._)(function (e) {
                var that = this;
                var { index: i } = e.detail;
                var { orderList: n } = that;
                var s = n[i];
                if (s) {
                    return (0, r.f)(that.fetchSingleOrderItem(s).catch(r.e), function (e) {
                        var r;
                        r = that.orderList.map((r) => (r.parentOrderSn === s.parentOrderSn ? t(t({}, r), e || {}) : r));
                        that.setData({
                            orderList: r
                        });
                    });
                }
            }),
            updateListItemWithData(a) {
                var { index: i, updateInfo: n } = (0, r.g)(a);
                var s = this.orderList[i];
                if (s) {
                    this.setData(e({}, 'orderList[' + i + ']', t(t({}, s), n)));
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.js'
    }
);
require('./packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.js');
