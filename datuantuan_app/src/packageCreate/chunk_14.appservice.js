$gwx10_XC_6 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_6 || [];
        function gz$gwx10_XC_6_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, '设置可得额外流量曝光']);
                Z([3, 'dns']);
                Z([3, 'body']);
                Z([3, 'dnt']);
                Z([3, 'wx/a444']);
                Z([3, 'dnu']);
                Z([3, 'wx/699a']);
                Z([3, 'dnv']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_6 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_6 = true;
        var x = ['./packageCreate/a/f/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_6_1();
            var fWR = _mz(z, 'p', ['show', -1, 'slow', -1, 'bind:close', 0, 'title', 1], [], e, s, gg);
            var cXR = _mz(z, 'v', ['class', 2, 'slot', 1], [], e, s, gg);
            var hYR = _n('v');
            _rz(z, hYR, 'class', 4, e, s, gg);
            var oZR = _mz(z, 'a', ['src', 5, 'vClass', 1], [], e, s, gg);
            _(hYR, oZR);
            var c1R = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
            _(hYR, c1R);
            _(cXR, hYR);
            var o2R = _n('t');
            _(cXR, o2R);
            _(fWR, cXR);
            _(r, fWR);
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
                g = '$gwx10_XC_6';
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
    $gwx10_XC_6();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/f/a.wxml'] = [$gwx10_XC_6, './packageCreate/a/f/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/f/a.wxml'] = $gwx10_XC_6('./packageCreate/a/f/a.wxml');
}
__wxRoute = 'packageCreate/a/f/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/a/f/a.js';
define(
    'packageCreate/a/f/a.js',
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

        (0, require('../../../c').p)({
            p: {},
            m: {
                close() {
                    this.t('close');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/a/f/a.js'
    }
);
require('./packageCreate/a/f/a.js');
