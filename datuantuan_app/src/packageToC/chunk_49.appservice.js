$gwx14_XC_44 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_44 || [];
        function gz$gwx14_XC_44_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_44_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_44_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_44_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'pageTitle']]);
                Z([[7], [3, 'ready']]);
                Z([3, 'order-list']);
                Z([[7], [3, 'query']]);
                Z([[7], [3, 'trackingData']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_44_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_44_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_44 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_44 = true;
        var x = ['./packageToC/pages/myOrderList/myOrderList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_44_1();
            var oD9B = _n('r');
            _rz(z, oD9B, 'style', 0, e, s, gg);
            var cF9B = _mz(z, 'el', ['hiddenBorder', -1, 'usePlace', -1, 'title', 1], [], e, s, gg);
            _(oD9B, cF9B);
            var fE9B = _v();
            _(oD9B, fE9B);
            if (_oz(z, 2, e, s, gg)) {
                fE9B.wxVkey = 1;
                var hG9B = _mz(z, 'o2', ['id', 3, 'query', 1, 'trackingData', 2], [], e, s, gg);
                _(fE9B, hG9B);
            }
            var oH9B = _n('an');
            _rz(z, oH9B, 'id', 6, e, s, gg);
            _(oD9B, oH9B);
            fE9B.wxXCkey = 1;
            fE9B.wxXCkey = 3;
            _(r, oD9B);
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
                g = '$gwx14_XC_44';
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
    $gwx14_XC_44();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/myOrderList/myOrderList.wxml'] = [$gwx14_XC_44, './packageToC/pages/myOrderList/myOrderList.wxml'];
} else {
    __wxAppCode__['packageToC/pages/myOrderList/myOrderList.wxml'] = $gwx14_XC_44('./packageToC/pages/myOrderList/myOrderList.wxml');
}
__wxRoute = 'packageToC/pages/myOrderList/myOrderList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/myOrderList/myOrderList.js';
define(
    'packageToC/pages/myOrderList/myOrderList.js',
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

        Object.defineProperty(exports, '__esModule', {
            value: true
        });
        exports.LIST_SCENE_MAP = exports.LIST_SCENE = void 0;
        var e = require('../../../@babel/runtime/a');
        var r = require('../../../c');
        var t = require('../../$/a5');
        var o = require('../../c');
        var a = (exports.LIST_SCENE = {
            DEFAULT: 'default',
            LOCAL_LIFE_SERVER: 'local_life_server'
        });
        var s = (exports.LIST_SCENE_MAP = e(
            e({}, a.LOCAL_LIFE_SERVER, {
                pageTitle: '本地生活订单',
                hideUnPaidTab: true,
                fetchParams: {
                    searchLocalLifeServiceOrder: 1
                }
            }),
            a.DEFAULT,
            {
                pageTitle: '我购买的订单',
                hideUnPaidTab: false,
                fetchParams: {}
            }
        ));
        (0, t.p)({
            pageProperties: o.a5,
            data: {
                userInfo: {},
                trackingData: {
                    submitRefundBtn: 4451051,
                    callOwnerBtn: 4451052,
                    groupBuyShareBtn: 4461754,
                    shareOrderDetailBtn: 4864048,
                    publishShareOrderBtn: 4864047,
                    closeOrderBtn: 4954464,
                    goPayBtn: 4954465,
                    closeOrderReason: 4956634,
                    buyOneMoreOrder: 5492058
                },
                ready: false,
                query: {}
            },
            onLoad() {
                (0, r.g2)();
            },
            onSignIn() {
                var { list_scene_to_c: e } = this.$query;
                this.setData({
                    query: this.$query,
                    ready: true,
                    pageTitle: (s[e] || s[a.DEFAULT]).pageTitle
                });
            },
            getListComp() {
                this.listComp || (this.listComp = this.zpSelectComponent('#order-list'));
                return this.listComp;
            },
            onPullDownRefresh: (0, r._)(function () {
                var e = this.getListComp();
                return (0, r.d)(
                    function () {
                        if (e && e.onPullDownRefresh) {
                            return (0, r.a8)(null);
                        }
                    },
                    function () {
                        setTimeout(() => {
                            uni.stopPullDownRefresh();
                        });
                    }
                );
            }),
            onPageScroll(e) {
                var { scrollTop: r } = e;
                var t = this.getListComp();
                if (t && t.onPageScroll) {
                    t.onPageScroll({
                        scrollTop: r
                    });
                }
            },
            onShareAppMessage(e) {
                var t = (0, r.g)(e, 'info') || r.gx;
                return r.gk.call(
                    this,
                    {},
                    {
                        shareinfo: t
                    }
                );
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/myOrderList/myOrderList.js'
    }
);
require('./packageToC/pages/myOrderList/myOrderList.js');
