$gwx8_XC_52 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_52 || [];
        function gz$gwx8_XC_52_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_52_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_52_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_52_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_52_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_52_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_52 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_52 = true;
        var x = ['./packageCenter/pages/captain/p/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_52_1();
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
                g = '$gwx8_XC_52';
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
    $gwx8_XC_52();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/captain/p/a.wxml'] = [$gwx8_XC_52, './packageCenter/pages/captain/p/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/captain/p/a.wxml'] = $gwx8_XC_52('./packageCenter/pages/captain/p/a.wxml');
}
__wxRoute = 'packageCenter/pages/captain/p/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/captain/p/a.js';
define(
    'packageCenter/pages/captain/p/a.js',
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

        var t = require('../../../../c');
        var { store: e = {} } = getApp();
        var {
            main: { systemInfo: i }
        } = e.getState && e.getState();
        var { navBarHeight: a } = (0, t.H)();
        var { windowWidth: s } = i;
        var h = (0, t.I)(480);
        (0, t.p)({
            p: {
                couponAmount: [1, 0],
                marketingVo: [3, {}],
                newStyle: [2, false]
            },
            d: {
                showLiveWindow: true,
                showCover: true,
                movableX: s,
                movableY: h,
                navBarHeight: a,
                hideStatus: false
            },
            lifetimes: {
                attached() {
                    this.$impr({
                        page_el_sn: 7824418
                    });
                    this.initData();
                }
            },
            m: {
                initData() {},
                kP(t) {
                    if (t && t.detail) {
                        this.mX = t.detail.x;
                        this.mY = t.detail.y;
                    }
                },
                kQ() {
                    if ('ios' === i.platform) {
                        this.s({
                            hideStatus: true
                        });
                    }
                },
                kR(t) {
                    var e = {
                        hideStatus: false
                    };
                    if (this.mY >= 0 && this.mX > 0 && t && t.changedTouches && t.changedTouches[0]) {
                        var i = t.changedTouches[0];
                        var a = i.clientX;
                        var h = i.clientY;
                        if (a > 0 || h > 0) {
                            e.movableX = this.mX > s / 2 ? s : 0;
                            e.movableY = this.mY;
                        }
                    }
                    this.s(e);
                },
                B4() {
                    this.$click({
                        page_el_sn: 7824427
                    });
                    var { marketingSn: e } = this.marketingVo;
                    (0, t.O)({
                        url: t.L.inviteNewToGroupLanding,
                        params: {
                            marketing_sn: e
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/captain/p/a.js'
    }
);
require('./packageCenter/pages/captain/p/a.js');
