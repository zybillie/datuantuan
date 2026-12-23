$gwx19_XC_61 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_61 || [];
        function gz$gwx19_XC_61_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_61_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_61_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_61_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '帮卖团长分析']);
                Z([[6], [[7], [3, 'helpSellerList']], [3, 'length']]);
                Z([3, 'getRankStat']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([3, '没有更多了～']);
                Z([1, 200]);
                Z([[7], [3, 'helpSellerList']]);
                Z([3, 'index']);
                Z([3, 'nvToHelpSellerCommissionDetail']);
                Z([3, 'ack']);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([3, 'exu']);
                Z([3, 'gotoCaptainPage']);
                Z(z[13]);
                Z([3, 'exw']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([[6], [[7], [3, 'item']], [3, 'remark']]);
                Z([3, 'ex0']);
                Z([3, '暂无数据']);
                Z([3, 'default']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_61_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_61_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_61 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_61 = true;
        var x = ['./packageHelpSell/pages/helpSellerRankList/helpSellerRankList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_61_1();
            var h1VB = _n('r');
            _rz(z, h1VB, 'style', 0, e, s, gg);
            var c3VB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(h1VB, c3VB);
            var o2VB = _v();
            _(h1VB, o2VB);
            if (_oz(z, 2, e, s, gg)) {
                o2VB.wxVkey = 1;
                var o4VB = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var l5VB = _v();
                _(o4VB, l5VB);
                var a6VB = function (e8VB, t7VB, b9VB, gg) {
                    var xAWB = _mz(z, 'v', ['bindtap', 11, 'class', 1, 'data-user-no', 2], [], e8VB, t7VB, gg);
                    var oBWB = _n('v');
                    _rz(z, oBWB, 'class', 14, e8VB, t7VB, gg);
                    var cDWB = _mz(z, 'j', ['catchtap', 15, 'data-user-no', 1, 'externalClass', 2, 'src', 3], [], e8VB, t7VB, gg);
                    _(oBWB, cDWB);
                    var fCWB = _v();
                    _(oBWB, fCWB);
                    if (_oz(z, 19, e8VB, t7VB, gg)) {
                        fCWB.wxVkey = 1;
                    }
                    fCWB.wxXCkey = 1;
                    _(xAWB, oBWB);
                    _(b9VB, xAWB);
                    return b9VB;
                };
                l5VB.wxXCkey = 4;
                _2z(z, 9, a6VB, e, s, gg, l5VB, 'item', 'index', 'index');
                _(o2VB, o4VB);
            } else {
                o2VB.wxVkey = 2;
                var hEWB = _mz(z, 'bw', ['exClsExternalClass', 20, 'hintText', 1, 'type', 2], [], e, s, gg);
                _(o2VB, hEWB);
            }
            o2VB.wxXCkey = 1;
            o2VB.wxXCkey = 3;
            o2VB.wxXCkey = 3;
            _(r, h1VB);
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
                g = '$gwx19_XC_61';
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
    $gwx19_XC_61();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerRankList/helpSellerRankList.wxml'] = [$gwx19_XC_61, './packageHelpSell/pages/helpSellerRankList/helpSellerRankList.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerRankList/helpSellerRankList.wxml'] = $gwx19_XC_61('./packageHelpSell/pages/helpSellerRankList/helpSellerRankList.wxml');
}
__wxRoute = 'packageHelpSell/pages/helpSellerRankList/helpSellerRankList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerRankList/helpSellerRankList.js';
define(
    'packageHelpSell/pages/helpSellerRankList/helpSellerRankList.js',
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
        var t = require('../../../c');
        var i = require('../../$/a5');
        var a = require('../../c');
        (0, i.p)({
            data: {
                hasMore: true,
                loading: false,
                helpSellerList: []
            },
            page: 1,
            onLoad() {
                this.initQuery();
                this.getRankStat();
            },
            initQuery() {
                this.collectionActivityNo = this.$query.collection_activity_no;
            },
            getRankStat: (0, t._)(function () {
                var that = this;
                if (that.collectionActivityNo && !that.loading && that.hasMore) {
                    that.setData({
                        loading: true
                    });
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, a.bc),
                                    {},
                                    {
                                        data: {
                                            activity_no: that.collectionActivityNo,
                                            page: that.page++,
                                            size: 10
                                        }
                                    }
                                )
                            )
                            .catch((e) => {
                                (0, t.h5)(e);
                            }),
                        function (e) {
                            if (e) {
                                var { list: a = [] } = e || {};
                                var o = 1 === that.page;
                                var n = (a || []).map(
                                    (e) => (
                                        (e.sellAmountYuan = t.N.price(e.sellAmount, 100)),
                                        (e.refundAmountYuan = t.N.price(e.refundAmount, 100)),
                                        (e.commissionYuan = t.N.price(e.commission, 100)),
                                        e
                                    )
                                );
                                that.setData({
                                    hasMore: a.length > 0,
                                    loading: false,
                                    helpSellerList: (o ? [] : that.helpSellerList).concat(n)
                                });
                            } else {
                                that.setData({
                                    loading: false
                                });
                            }
                        }
                    );
                }
            }),
            nvToHelpSellerCommissionDetail(e) {
                var { userNo: i } = (0, t.g)(e);
                (0, t.O)({
                    url: t.L.commissionDetail,
                    params: {
                        user_no: i,
                        sense_type: a.j.COPY_HELP_SELL,
                        collection_activity_no: this.collectionActivityNo
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerRankList/helpSellerRankList.js'
    }
);
require('./packageHelpSell/pages/helpSellerRankList/helpSellerRankList.js');
