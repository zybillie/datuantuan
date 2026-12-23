$gwx10_XC_62 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_62 || [];
        function gz$gwx10_XC_62_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_62_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_62_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_62_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_62_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_62_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_62 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_62 = true;
        var x = ['./packageCreate/pages/mallPay/mallPay.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_62_1();
            var l9CC = _n('r');
            _rz(z, l9CC, 'style', 0, e, s, gg);
            _(r, l9CC);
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
                g = '$gwx10_XC_62';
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
    $gwx10_XC_62();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/mallPay/mallPay.wxml'] = [$gwx10_XC_62, './packageCreate/pages/mallPay/mallPay.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/mallPay/mallPay.wxml'] = $gwx10_XC_62('./packageCreate/pages/mallPay/mallPay.wxml');
}
__wxRoute = 'packageCreate/pages/mallPay/mallPay';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/mallPay/mallPay.js';
define(
    'packageCreate/pages/mallPay/mallPay.js',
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
        (0, require('../../$/a5').p)({
            pageProperties: {},
            data: {
                src: ''
            },
            onLoad: (0, e._)(function (a) {
                var that = this;
                that.query = a;
                var { jump_src: t } = a;
                if (t) {
                    that.setData({
                        src: (0, e.g_)(decodeURIComponent(t))
                    });
                    return (0, e.f)();
                }
                that.goToHome();
            }),
            goToHome() {
                (0, e.dz)({
                    url: e.L.index
                });
            },
            handleMessage(a) {
                if (a && a.detail && a.detail.data && a.detail.data.length > 0) {
                    e.J.triggerOnce(178, a.detail.data[0]);
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/mallPay/mallPay.js'
    }
);
require('./packageCreate/pages/mallPay/mallPay.js');
