$gwx8_XC_103 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_103 || [];
        function gz$gwx8_XC_103_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_103_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_103_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_103_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_103_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_103_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_103 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_103 = true;
        var x = ['./packageCenter/pages/redPacketUseDetail/redPacketUseDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_103_1();
            var hWYC = _n('r');
            _rz(z, hWYC, 'style', 0, e, s, gg);
            var oXYC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(hWYC, oXYC);
            var cYYC = _mz(z, 's', ['bind:loadMore', 2, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3], [], e, s, gg);
            _(hWYC, cYYC);
            var oZYC = _n('t');
            _(hWYC, oZYC);
            _(r, hWYC);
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
                g = '$gwx8_XC_103';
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
    $gwx8_XC_103();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/redPacketUseDetail/redPacketUseDetail.wxml'] = [$gwx8_XC_103, './packageCenter/pages/redPacketUseDetail/redPacketUseDetail.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/redPacketUseDetail/redPacketUseDetail.wxml'] = $gwx8_XC_103('./packageCenter/pages/redPacketUseDetail/redPacketUseDetail.wxml');
}
__wxRoute = 'packageCenter/pages/redPacketUseDetail/redPacketUseDetail';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/redPacketUseDetail/redPacketUseDetail.js';
define(
    'packageCenter/pages/redPacketUseDetail/redPacketUseDetail.js',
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
        var r = require('../../$/a5');
        var o = require('../../c');
        class a extends t.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_group/platform_subsidy/v2/red_packet_center/red_packet_scene_stat_info',
                            $s: true,
                            $c: true,
                            $e: true
                        },
                        t
                    ),
                    key: 'eventNo',
                    name: 'RedPacketSceneStatInfoModel'
                });
            }
            formatList(r) {
                return r.redPacketStatDetailList.map((r) =>
                    e(
                        e({}, r),
                        {},
                        {
                            couponAmountYuan: t.N.price(r.couponAmount, 100),
                            orderAmountYuan: t.N.price(r.orderAmount, 100),
                            couponThresholdYuan: t.N.price(r.couponThreshold, 100),
                            createdTimeStr: t.N.formatTime(+r.createdTime / 1000, 'YYYY/MM/dd hh:mm'),
                            proportion: r.usedAmount ? (r.orderAmount / r.usedAmount).toFixed(2) : '-'
                        }
                    )
                );
            }
        }
        (0, r.p)({
            pageProperties: o.cP,
            model: null,
            data: {
                title: '',
                hasMore: false,
                loadMoreError: false,
                loading: false,
                list: []
            },
            onLoad() {
                var { title: e } = this.$query;
                this.setData({
                    title: e
                });
                this.loadMore();
            },
            getModel() {
                this.model ||
                    (this.model = new a({
                        data: {
                            scene_id: this.$query.scene_id
                        }
                    }));
                return this.model;
            },
            loadMore() {
                this.setData({
                    loading: true,
                    hasMore: true
                });
                this.getModel()
                    .getNextPage()
                    .then((e) => {
                        var { abort: t, list: r = [], isFirstPage: o } = e;
                        t ||
                            this.setData({
                                list: o ? r : this.list.concat(r),
                                loading: false,
                                hasMore: !!r.length
                            });
                    })
                    .catch(() => {
                        this.setData({
                            loading: false,
                            hasMore: false,
                            loadMoreError: true
                        });
                    });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/redPacketUseDetail/redPacketUseDetail.js'
    }
);
require('./packageCenter/pages/redPacketUseDetail/redPacketUseDetail.js');
