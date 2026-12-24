$gwx15_XC_13 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_13 || [];
        function gz$gwx15_XC_13_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '订单列表']);
                Z([3, 'wx/9199.png']);
                Z([3, 'ch']);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([3, '#fff']);
                Z([3, '']);
                Z([1, 100]);
                Z([[7], [3, 'orderList']]);
                Z([3, 'index']);
                Z([3, 'ads']);
                Z([[7], [3, 'index']]);
                Z([3, 'idx']);
                Z([3, 'order']);
                Z([[6], [[7], [3, 'item']], [3, 'subOrderList']]);
                Z(z[13]);
                Z([
                    a,
                    [3, 'fko '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[7], [3, 'idx']],
                                [1, 0]
                            ],
                            [
                                [2, '&&'],
                                [
                                    [2, '==='],
                                    [[7], [3, 'idx']],
                                    [1, 1]
                                ],
                                [
                                    [2, '!'],
                                    [[6], [[7], [3, 'item']], [3, 'showAllList']]
                                ]
                            ]
                        ],
                        [1, 'ctp'],
                        [1, '']
                    ]
                ]);
                Z([3, 'adq']);
                Z([3, 'fj']);
                Z([[6], [[7], [3, 'order']], [3, 'thumbUrl']]);
                Z([[6], [[7], [3, 'order']], [3, 'spec']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'idx']],
                    [1, 0]
                ]);
                Z([[7], [3, 'showSendOrder']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'subOrderList']], [3, 'length']],
                        [1, 1]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'showAllList']]
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'showAllList']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_13 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_13 = true;
        var x = ['./packageOther/pages/chatOrderList/chatOrderList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_13_1();
            var bGP = _n('r');
            _rz(z, bGP, 'style', 0, e, s, gg);
            var oHP = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bGP, oHP);
            var xIP = _mz(z, 'a', ['src', 2, 'vClass', 1], [], e, s, gg);
            _(bGP, xIP);
            var oJP = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'noMoreBgColor', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
            var fKP = _v();
            _(oJP, fKP);
            var cLP = function (oNP, hMP, cOP, gg) {
                var lQP = _mz(z, 'v', ['class', 11, 'data-index', 1], [], oNP, hMP, gg);
                var eTP = _v();
                _(lQP, eTP);
                var bUP = function (xWP, oVP, oXP, gg) {
                    var cZP = _n('v');
                    _rz(z, cZP, 'class', 17, xWP, oVP, gg);
                    var o2P = _n('v');
                    _rz(z, o2P, 'class', 18, xWP, oVP, gg);
                    var o4P = _mz(z, 'j', ['externalClass', 19, 'src', 1], [], xWP, oVP, gg);
                    _(o2P, o4P);
                    var c3P = _v();
                    _(o2P, c3P);
                    if (_oz(z, 21, xWP, oVP, gg)) {
                        c3P.wxVkey = 1;
                    }
                    c3P.wxXCkey = 1;
                    _(cZP, o2P);
                    var h1P = _v();
                    _(cZP, h1P);
                    if (_oz(z, 22, xWP, oVP, gg)) {
                        h1P.wxVkey = 1;
                        var l5P = _v();
                        _(h1P, l5P);
                        if (_oz(z, 23, xWP, oVP, gg)) {
                            l5P.wxVkey = 1;
                        }
                        l5P.wxXCkey = 1;
                    }
                    h1P.wxXCkey = 1;
                    _(oXP, cZP);
                    return oXP;
                };
                eTP.wxXCkey = 4;
                _2z(z, 15, bUP, oNP, hMP, gg, eTP, 'order', 'idx', 'idx');
                var aRP = _v();
                _(lQP, aRP);
                if (_oz(z, 24, oNP, hMP, gg)) {
                    aRP.wxVkey = 1;
                }
                var tSP = _v();
                _(lQP, tSP);
                if (_oz(z, 25, oNP, hMP, gg)) {
                    tSP.wxVkey = 1;
                }
                aRP.wxXCkey = 1;
                tSP.wxXCkey = 1;
                _(cOP, lQP);
                return cOP;
            };
            fKP.wxXCkey = 4;
            _2z(z, 9, cLP, e, s, gg, fKP, 'item', 'index', 'index');
            _(bGP, oJP);
            _(r, bGP);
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
                g = '$gwx15_XC_13';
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
    $gwx15_XC_13();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatOrderList/chatOrderList.wxml'] = [$gwx15_XC_13, './packageOther/pages/chatOrderList/chatOrderList.wxml'];
} else {
    __wxAppCode__['packageOther/pages/chatOrderList/chatOrderList.wxml'] = $gwx15_XC_13('./packageOther/pages/chatOrderList/chatOrderList.wxml');
}
__wxRoute = 'packageOther/pages/chatOrderList/chatOrderList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/chatOrderList/chatOrderList.js';
define(
    'packageOther/pages/chatOrderList/chatOrderList.js',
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

        var r = require('../../../@babel/runtime/w');
        var e = require('../../../c');
        var t = require('../../$/a5');
        var o = require('../../c');
        (0, t.p)({
            pageProperties: o.a4,
            data: {
                orderList: [],
                hasMore: false,
                showSendOrder: false
            },
            orderListPage: 1,
            mainUserNo: '',
            orderScene: '',
            onSignIn() {
                this.judgeJumpOrderRoute() || (this.initQuery(), (this.loadMore = (0, e.bM)(this.loadMore)), this.loadMore());
            },
            initQuery() {
                var { chat_scene: r = '1', main_user_no: e = '', order_scene: t = '' } = this.$query;
                this.mainUserNo = decodeURIComponent(e);
                this.orderScene = t;
                this.setData({
                    showSendOrder: 1 === parseFloat(r)
                });
            },
            copyOrderSn(r) {
                var { item: t } = (0, e.g)(r);
                (0, e.P)({
                    data: '订单编号：' + t.parentOrderSn
                });
            },
            judgeJumpOrderRoute() {
                var { order_sn: r } = this.$query;
                var { chat_order_user_no: t } = this.$query;
                if (r) {
                    var o = this.$getCurrentUserNo();
                    t = decodeURIComponent(t);
                    (0, e.dz)({
                        url: t === o ? e.L.orderDetail : e.L.orderDetailB,
                        params: {
                            order_sn: r
                        }
                    });
                    return true;
                }
            },
            loadMore: (0, e._)(function () {
                var that = this;
                var { user_no: s } = that.$query;
                if (!(s = decodeURIComponent(s))) {
                    that.$error({
                        msg: 'chatOrderList lack params'
                    });
                    return that.$showToast({
                        title: '缺少关键参数',
                        icon: 'none'
                    });
                }
                var a = {
                    page: that.orderListPage,
                    size: 20,
                    user_type: o.G,
                    host_user_no: s,
                    visitor_user_no: s
                };
                if (that.mainUserNo) {
                    a.main_user_no = that.mainUserNo;
                }
                if (that.orderScene) {
                    a.scene = that.orderScene;
                }
                return (0, e.o)(function () {
                    return (0, e.f)(
                        that.$baseRequest(
                            r(
                                r({}, o.$),
                                {},
                                {
                                    data: a
                                }
                            )
                        ),
                        function (r) {
                            var { result: e, success: o } = r;
                            if (!e) {
                                throw new Error('empty result');
                            }
                            var s = that.orderList.concat(e.parentOrderList || []);
                            if (o) {
                                that.setData({
                                    orderList: s,
                                    hasMore: (e.parentOrderList || []).length > 0
                                });
                                that.orderListPage += 1;
                            }
                        }
                    );
                }, e.q);
            }),
            gotoOrder(r) {
                var { item: t } = (0, e.g)(r);
                (0, e.O)({
                    url: e.L.orderDetail,
                    params: {
                        order_sn: t.parentOrderSn
                    }
                });
            },
            handleSelectOrder(r) {
                var { item: t } = (0, e.g)(r);
                var { ownerUserInfo: o, parentOrderSn: s, orderAmount: a, subOrderList: i = [], activityTitle: n, ownerContactCode: d } = t;
                var u = (0, e.k)(i, '0.thumbUrl') || e.ar[0];
                e.gr.call(this, {
                    toUserNo: null == o ? void 0 : o.userNo,
                    contactUrl: d,
                    contactUrlParams: {
                        o: s
                    },
                    enterpriseExtParams: e.jg.call(this, {
                        orderSn: s,
                        orderAmountStr: e.N.price(a, 100),
                        thumbUrl: u,
                        activityTitle: n
                    })
                });
            },
            handleExpend(r) {
                var { index: t } = (0, e.g)(r);
                var { orderList: o } = this;
                o[t].showAllList = true;
                this.setData({
                    orderList: o
                });
            },
            handleFlod(r) {
                var { index: t } = (0, e.g)(r);
                var { orderList: o } = this;
                if (o[t].showAllList) {
                    o[t].showAllList = false;
                    this.setData({
                        orderList: o
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/chatOrderList/chatOrderList.js'
    }
);
require('./packageOther/pages/chatOrderList/chatOrderList.js');
