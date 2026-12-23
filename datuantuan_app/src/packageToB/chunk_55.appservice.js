$gwx7_XC_65 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_65 || [];
        function gz$gwx7_XC_65_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_65_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_65_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_65_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([[7], [3, 'actualCommission']]);
                Z([[7], [3, 'actualHelpSiteCommission']]);
                Z([[7], [3, 'actualOrderHelpSellCommission']]);
                Z(z[1]);
                Z([[7], [3, 'extraCommissionAmount']]);
                Z([[7], [3, 'recHelpSellCommission']]);
                Z([3, 'reqNumbersList']);
                Z([[7], [3, 'commissionList']]);
                Z([[7], [3, 'noMoreText']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_65_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_65_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_65 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_65 = true;
        var x = ['./packageToB/pages/hadDeliveredCommission/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_65_1();
            var tEGC = _n('r');
            _rz(z, tEGC, 'style', 0, e, s, gg);
            var eFGC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tEGC, eFGC);
            var bGGC = _mz(
                z,
                'tt',
                [
                    'actualCommission',
                    2,
                    'actualHelpSiteCommission',
                    1,
                    'actualOrderHelpSellCommission',
                    2,
                    'commissionText',
                    3,
                    'extraCommissionAmount',
                    4,
                    'recHelpSellCommission',
                    5
                ],
                [],
                e,
                s,
                gg
            );
            _(tEGC, bGGC);
            var oHGC = _mz(z, 'tu', ['bind:reqNumbersList', 8, 'commissionList', 1, 'noMoreText', 2], [], e, s, gg);
            _(tEGC, oHGC);
            _(r, tEGC);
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
                g = '$gwx7_XC_65';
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
    $gwx7_XC_65();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/hadDeliveredCommission/index.wxml'] = [$gwx7_XC_65, './packageToB/pages/hadDeliveredCommission/index.wxml'];
} else {
    __wxAppCode__['packageToB/pages/hadDeliveredCommission/index.wxml'] = $gwx7_XC_65('./packageToB/pages/hadDeliveredCommission/index.wxml');
}
__wxRoute = 'packageToB/pages/hadDeliveredCommission/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/hadDeliveredCommission/index.js';
define(
    'packageToB/pages/hadDeliveredCommission/index.js',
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

        var i = require('../../../@babel/runtime/w');
        var o = require('../../../c');
        var s = require('../../$/a5');
        var t = require('../../c');
        (0, s.p)({
            pageProperties: t.aL,
            data: {
                title: '已发放佣金',
                actualCommission: '0',
                actualOrderHelpSellCommission: '0',
                actualHelpSiteCommission: '0',
                recHelpSellCommission: '0',
                commissionList: [],
                pageNo: 1,
                noMoreText: '查看更多',
                extraCommissionAmount: '0'
            },
            onLoad(i) {
                this.$query = i || {};
                this.initTotalCommissionInfo();
                this.reqNumbersList();
            },
            initTotalCommissionInfo: (0, o._)(function () {
                var that = this;
                var { collectionActivityNo: e = '' } = that.$query;
                var m = {
                    activity_no: e,
                    commission_type_list: Object.values(t._),
                    need_commission_grouping_detail: 1
                };
                return (0, o.f)(
                    (0, o.b)(
                        i(
                            i({}, t.$),
                            {},
                            {
                                data: m
                            }
                        )
                    ),
                    function (i) {
                        var { totalCommission: o = {}, commissionDetailList: e = [] } = i;
                        var { actualCommission: m = '0' } = o;
                        var a = '0';
                        var n = '0';
                        var c = '0';
                        var l = '0';
                        e.filter((i) => '0' !== i.actualCommission).forEach(function (i) {
                            if (void 0 === i) {
                                i = {};
                            }
                            if (i.commissionType === t._.HELP_SELL) {
                                a = i.actualCommission || '0';
                            } else {
                                if (i.commissionType === t._.SITE_SELL) {
                                    n = i.actualCommission || '0';
                                } else {
                                    if (i.commissionType === t._.REC_SELL) {
                                        c = i.actualCommission || '0';
                                    }
                                }
                            }
                            if (i.commissionType === t._.CAPTAIN_SELL) {
                                l = i.actualCommission || '0';
                            }
                            if (i.commissionType === t._.FREE_HELP_SELL) {
                                a = i.actualCommission || '0';
                            }
                        });
                        that.setData({
                            actualCommission: m,
                            actualOrderHelpSellCommission: a,
                            actualHelpSiteCommission: n,
                            recHelpSellCommission: c,
                            extraCommissionAmount: l
                        });
                    }
                );
            }),
            reqNumbersList: (0, o._)(function () {
                var that = this;
                var { collectionActivityNo: e = '' } = that.$query;
                var { pageNo: m, commissionList: a = [] } = that;
                return (0, o.f)(
                    (0, o.b)(
                        i(
                            i({}, t.aM),
                            {},
                            {
                                data: {
                                    activity_no: e,
                                    page: m || 1,
                                    size: 20
                                }
                            }
                        )
                    ),
                    function (i) {
                        if (i.commissionList && i.commissionList.length > 0) {
                            var o = a.concat(i.commissionList);
                            that.setData({
                                pageNo: m + 1
                            });
                            that.setData({
                                commissionList: o
                            });
                        } else {
                            that.setData({
                                noMoreText: '没有更多了'
                            });
                        }
                    }
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/hadDeliveredCommission/index.js'
    }
);
require('./packageToB/pages/hadDeliveredCommission/index.js');
