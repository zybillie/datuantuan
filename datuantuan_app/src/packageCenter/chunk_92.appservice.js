$gwx8_XC_102 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_102 || [];
        function gz$gwx8_XC_102_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_102_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_102_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_102_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '数据统计']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_102_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_102_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_102 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_102 = true;
        var x = ['./packageCenter/pages/redPacketStatistics/redPacketStatistics.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_102_1();
            var oRYC = _n('r');
            _rz(z, oRYC, 'style', 0, e, s, gg);
            var xSYC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oRYC, xSYC);
            var oTYC = _n('t');
            _(oRYC, oTYC);
            var fUYC = _n('an');
            _rz(z, fUYC, 'id', 2, e, s, gg);
            _(oRYC, fUYC);
            _(r, oRYC);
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
                g = '$gwx8_XC_102';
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
    $gwx8_XC_102();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/redPacketStatistics/redPacketStatistics.wxml'] = [$gwx8_XC_102, './packageCenter/pages/redPacketStatistics/redPacketStatistics.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/redPacketStatistics/redPacketStatistics.wxml'] = $gwx8_XC_102('./packageCenter/pages/redPacketStatistics/redPacketStatistics.wxml');
}
__wxRoute = 'packageCenter/pages/redPacketStatistics/redPacketStatistics';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/redPacketStatistics/redPacketStatistics.js';
define(
    'packageCenter/pages/redPacketStatistics/redPacketStatistics.js',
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

        var t = require('../../../c');
        var e = require('../../$/a5');
        var a = require('../../c');
        (0, e.p)({
            pageProperties: a.cO,
            data: {
                groupRdStatInfo: {},
                subscribeRdStatInfo: {},
                exclusiveRdStatInfo: {},
                globalFirstDiscountStatInfo: {},
                totalStatInfo: {},
                TEXT_CONTENT: {
                    RECEIVED: '所有已被领取的红包金额合计',
                    USED: '所有已被使用的红包金额合计',
                    ORDER: '使用红包下单的订单金额合计',
                    GROUP: '由团长承担的红包成本合计',
                    KTT: '由官方承担的红包成本合计'
                },
                inputMethodRdStatInfo: {}
            },
            onLoad() {
                this.queryRedPacket();
            },
            queryRedPacket: (0, t._)(function () {
                var that = this;
                return (0, t.f)(that.$baseRequest(a.cF).catch(t.e), function (t) {
                    if (t && t.result) {
                        var {
                            groupRdStatInfo: o,
                            subscribeRdStatInfo: n,
                            exclusiveRdStatInfo: r,
                            globalFirstDiscountStatInfo: s,
                            totalStatInfo: i,
                            inputMethodRdStatInfo: u
                        } = (0, a.cK)(t.result);
                        that.setData({
                            groupRdStatInfo: o,
                            subscribeRdStatInfo: n,
                            globalFirstDiscountStatInfo: s,
                            exclusiveRdStatInfo: r,
                            totalStatInfo: i,
                            inputMethodRdStatInfo: u
                        });
                    }
                });
            }),
            handleShowIntr(e) {
                var { text: a } = (0, t.g)(e);
                this.$impr({
                    page_el_sn: 5397134
                });
                this.$showModal({
                    content: a,
                    confirmText: '知道了',
                    showCancel: false
                });
            },
            handleToUseDetail(e) {
                var { sceneId: a, title: o } = (0, t.g)(e);
                (0, t.O)({
                    url: t.L.redPacketUseDetail,
                    params: {
                        scene_id: a,
                        title: o
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/redPacketStatistics/redPacketStatistics.js'
    }
);
require('./packageCenter/pages/redPacketStatistics/redPacketStatistics.js');
