$gwx7_XC_55 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_55 || [];
        function gz$gwx7_XC_55_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '运营记录']);
                Z([[6], [[7], [3, 'operationPlanList']], [3, 'length']]);
                Z([3, 'loadOperationPlan']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([3, '没有更多了~']);
                Z([1, 100]);
                Z([3, '暂无数据']);
                Z([3, 'default']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_55 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_55 = true;
        var x = ['./packageToB/pages/crmHistory/crmHistory.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_55_1();
            var b14B = _n('r');
            _rz(z, b14B, 'style', 0, e, s, gg);
            var x34B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(b14B, x34B);
            var o24B = _v();
            _(b14B, o24B);
            if (_oz(z, 2, e, s, gg)) {
                o24B.wxVkey = 1;
                var o44B = _mz(z, 's', ['bindloadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                _(o24B, o44B);
            } else {
                o24B.wxVkey = 2;
                var f54B = _mz(z, 'bw', ['hintText', 9, 'type', 1], [], e, s, gg);
                _(o24B, f54B);
            }
            o24B.wxXCkey = 1;
            o24B.wxXCkey = 3;
            o24B.wxXCkey = 3;
            _(r, b14B);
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
                g = '$gwx7_XC_55';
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
    $gwx7_XC_55();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/crmHistory/crmHistory.wxml'] = [$gwx7_XC_55, './packageToB/pages/crmHistory/crmHistory.wxml'];
} else {
    __wxAppCode__['packageToB/pages/crmHistory/crmHistory.wxml'] = $gwx7_XC_55('./packageToB/pages/crmHistory/crmHistory.wxml');
}
__wxRoute = 'packageToB/pages/crmHistory/crmHistory';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/crmHistory/crmHistory.js';
define(
    'packageToB/pages/crmHistory/crmHistory.js',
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

        var a = require('../../../c');
        var e = require('../../$/a5');
        var t = require('../../c');
        (0, e.p)({
            pageProperties: t.aj,
            page: 1,
            data: {
                PLAN_STATUS_ENUM: t.ak,
                PLAN_STATUS_MAP: t.al,
                hasMore: true,
                loading: false,
                operationPlanList: [],
                helpSellRecall: false
            },
            onLoad() {
                (0, a.g2)();
                this.initQuery();
                this.initData();
                if (this._createSuccess) {
                    this.$showToast({
                        title: '运营计划创建成功'
                    });
                }
            },
            onShow() {
                if (this.hasShow) {
                    this.initData();
                }
            },
            initQuery() {
                var { help_sell_other: a, create_success: e } = this.$query;
                this._createSuccess = !!parseInt(e);
                this.setData({
                    helpSellRecall: !!a
                });
            },
            initData() {
                this.loadOperationPlanFirstPage();
            },
            loadOperationPlanFirstPage() {
                this.page = 1;
                this.setData({
                    hasMore: true
                });
                this.loadOperationPlan();
            },
            loadOperationPlan: (0, a._)(function () {
                var that = this;
                var { hasMore: i, loading: l, helpSellRecall: r } = that;
                if (i && !l) {
                    that.setData({
                        loading: true
                    });
                    return (0, a.f)(
                        (0, t.am)({
                            data: {
                                page: that.page,
                                size: 10,
                                operation_type_list: r ? [2, 3, 6, 7] : [0, 1, 4, 5]
                            }
                        }),
                        function (t) {
                            if (t && t.success) {
                                var i = 1 === that.page;
                                var { operationPlanList: l = [] } = t.result || {};
                                var r = (function (e) {
                                    if (void 0 === e) {
                                        e = [];
                                    }
                                    e.map((e) => ((e.createTime = a.N.formatTime(e.createdAt, 'YYYY/MM/dd hh:mm')), e));
                                    return e;
                                })(l);
                                that.page++;
                                that.setData({
                                    operationPlanList: (i ? [] : that.operationPlanList).concat(r),
                                    loading: false,
                                    hasMore: l.length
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
            navToProjectDetail(e) {
                var { planId: t } = (0, a.g)(e);
                this.helpSellRecall
                    ? (0, a.O)({
                          url: a.L.operationPlanDetail,
                          params: {
                              operation_plan_id: t
                          }
                      })
                    : (0, a.O)({
                          url: a.L.crmProjectDetail,
                          params: {
                              plan_id: t
                          }
                      });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/crmHistory/crmHistory.js'
    }
);
require('./packageToB/pages/crmHistory/crmHistory.js');
