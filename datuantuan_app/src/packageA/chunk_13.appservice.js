$gwx6_XC_5 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_5 || [];
        function gz$gwx6_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '用户明细']);
                Z([[6], [[7], [3, 'userList']], [3, 'length']]);
                Z([3, 'loadUserList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 500]);
                Z([3, 'list']);
                Z([[7], [3, 'userList']]);
                Z([[7], [3, 'list']]);
                Z([3, 'userNo']);
                Z([3, 'left']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'handle2Chat']);
                Z([3, 'b1m']);
                Z([[6], [[7], [3, 'item']], [3, 'fmtAmount']]);
                Z([[6], [[7], [3, 'item']], [3, 'orderCnt']]);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([3, 'a13']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/f828.png.slim.png']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'userList']], [3, 'length']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'hasMore']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ]
                ]);
                Z([3, '暂无数据']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_5 = true;
        var x = ['./packageA/pages/liveAudienceStat/liveAudienceStat.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_5_1();
            var o6O = _n('r');
            _rz(z, o6O, 'style', 0, e, s, gg);
            var h9O = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o6O, h9O);
            var f7O = _v();
            _(o6O, f7O);
            if (_oz(z, 2, e, s, gg)) {
                f7O.wxVkey = 1;
                var o0O = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var cAP = _v();
                _(o0O, cAP);
                var oBP = function (aDP, lCP, tEP, gg) {
                    var bGP = _v();
                    _(tEP, bGP);
                    var oHP = function (oJP, xIP, fKP, gg) {
                        var hMP = _n('v');
                        _rz(z, hMP, 'class', 12, oJP, xIP, gg);
                        var oNP = _mz(z, 'g', ['externalClass', 13, 'src', 1], [], oJP, xIP, gg);
                        _(hMP, oNP);
                        var cOP = _mz(z, 'v', ['bind:tap', 15, 'class', 1, 'data-order-amount', 2, 'data-order-cnt', 3, 'data-user-no', 4], [], oJP, xIP, gg);
                        var oPP = _mz(z, 'g', ['externalClass', 20, 'src', 1], [], oJP, xIP, gg);
                        _(cOP, oPP);
                        _(hMP, cOP);
                        _(fKP, hMP);
                        return fKP;
                    };
                    bGP.wxXCkey = 4;
                    _2z(z, 10, oHP, aDP, lCP, gg, bGP, 'item', 'index', 'userNo');
                    return tEP;
                };
                cAP.wxXCkey = 4;
                _2z(z, 9, oBP, e, s, gg, cAP, 'list', 'index', '');
                _(f7O, o0O);
            }
            var c8O = _v();
            _(o6O, c8O);
            if (_oz(z, 22, e, s, gg)) {
                c8O.wxVkey = 1;
                var lQP = _n('bw');
                _rz(z, lQP, 'hintText', 23, e, s, gg);
                _(c8O, lQP);
            }
            f7O.wxXCkey = 1;
            f7O.wxXCkey = 3;
            c8O.wxXCkey = 1;
            c8O.wxXCkey = 3;
            _(r, o6O);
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
                g = '$gwx6_XC_5';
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
    $gwx6_XC_5();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/liveAudienceStat/liveAudienceStat.wxml'] = [$gwx6_XC_5, './packageA/pages/liveAudienceStat/liveAudienceStat.wxml'];
} else {
    __wxAppCode__['packageA/pages/liveAudienceStat/liveAudienceStat.wxml'] = $gwx6_XC_5('./packageA/pages/liveAudienceStat/liveAudienceStat.wxml');
}
__wxRoute = 'packageA/pages/liveAudienceStat/liveAudienceStat';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/liveAudienceStat/liveAudienceStat.js';
define(
    'packageA/pages/liveAudienceStat/liveAudienceStat.js',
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
        var r = require('../../$/a5');
        var t = require('../../c');
        require('../../../n/bh/a');
        (0, r.p)({
            pageProperties: t.g,
            data: {
                userList: [],
                hasMore: true,
                isLoading: false
            },
            pageNum: 0,
            listId: '',
            onLoad() {
                this.loadUserList();
            },
            loadUserList: (0, e._)(function () {
                var that = this;
                var { ktt_show_id: t } = that.$query;
                var { hasMore: a, isLoading: i } = that;
                if (a && !i) {
                    that.setData({
                        isLoading: true
                    });
                    return (0, e.G)(
                        (0, e.o)(
                            function () {
                                return (0, e.f)(
                                    that.$baseRequest({
                                        url: '/api/ktt_group/live_show/query_live_show_detail',
                                        data: {
                                            kttShowId: t,
                                            listId: that.listId,
                                            pageSize: 20
                                        },
                                        $s: true,
                                        $c: true
                                    }),
                                    function (t) {
                                        if (t.result) {
                                            var { userDetailList: a, listId: i, hasMore: s } = t.result;
                                            that.listId = i || '';
                                            var o = {
                                                hasMore: !!s,
                                                isLoading: false
                                            };
                                            if (null == a ? void 0 : a.length) {
                                                o['userList[' + that.pageNum + ']'] = a.map((r) => {
                                                    var { orderAmount: t } = r;
                                                    r.fmtAmount = t ? e.N.price(t || 0, 100) : 0;
                                                    return r;
                                                });
                                                that.pageNum += 1;
                                            }
                                            that.setData(o);
                                        }
                                    }
                                );
                            },
                            function () {
                                that.setData({
                                    isLoading: false
                                });
                            }
                        )
                    );
                }
            }),
            handle2Chat(r) {
                var { userNo: t, orderCnt: a, orderAmount: i } = (0, e.g)(r);
                e.J.cancel(345);
                e.J.trigger(345, {
                    orderCnt: a,
                    orderAmount: i
                });
                (0, e.Y)({
                    toUserNo: t
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageA/pages/liveAudienceStat/liveAudienceStat.js'
    }
);
require('./packageA/pages/liveAudienceStat/liveAudienceStat.js');
