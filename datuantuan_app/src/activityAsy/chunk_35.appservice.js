$gwx4_XC_29 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_29 || [];
        function gz$gwx4_XC_29_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_29_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_29_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_29_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hide']);
                Z([[7], [3, 'show']]);
                Z([3, 'hq']);
                Z([3, 'body']);
                Z([3, 'dd']);
                Z([3, 'hs']);
                Z([3, 'wx/e84b']);
                Z([3, 'hu']);
                Z([3, 'wx/cafb']);
                Z(z[7]);
                Z([3, 'wx/b391']);
                Z(z[7]);
                Z([3, 'wx/5358']);
                Z(z[7]);
                Z([3, 'wx/4a7b']);
                Z(z[7]);
                Z([3, 'wx/ffd9']);
                Z([3, 'hz']);
                Z([3, 'wx/ef22']);
                Z([3, 'h2']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_29_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_29_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_29 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_29 = true;
        var x = ['./activityAsy/a/w.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_29_1();
            var o6M = _mz(z, 'p', ['bind:close', 0, 'show', 1], [], e, s, gg);
            var x7M = _mz(z, 'v', ['class', 2, 'slot', 1], [], e, s, gg);
            var o8M = _n('v');
            _rz(z, o8M, 'class', 4, e, s, gg);
            var f9M = _n('v');
            _rz(z, f9M, 'class', 5, e, s, gg);
            var c0M = _mz(z, 'a', ['src', 6, 'vClass', 1], [], e, s, gg);
            _(f9M, c0M);
            var hAN = _mz(z, 'a', ['src', 8, 'vClass', 1], [], e, s, gg);
            _(f9M, hAN);
            var oBN = _mz(z, 'a', ['src', 10, 'vClass', 1], [], e, s, gg);
            _(f9M, oBN);
            var cCN = _mz(z, 'a', ['src', 12, 'vClass', 1], [], e, s, gg);
            _(f9M, cCN);
            var oDN = _mz(z, 'a', ['src', 14, 'vClass', 1], [], e, s, gg);
            _(f9M, oDN);
            _(o8M, f9M);
            var lEN = _mz(z, 'a', ['src', 16, 'vClass', 1], [], e, s, gg);
            _(o8M, lEN);
            var aFN = _mz(z, 'a', ['src', 18, 'vClass', 1], [], e, s, gg);
            _(o8M, aFN);
            _(x7M, o8M);
            _(o6M, x7M);
            _(r, o6M);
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
                g = '$gwx4_XC_29';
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
    $gwx4_XC_29();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/w.wxml'] = [$gwx4_XC_29, './activityAsy/a/w.wxml'];
} else {
    __wxAppCode__['activityAsy/a/w.wxml'] = $gwx4_XC_29('./activityAsy/a/w.wxml');
}
__wxRoute = 'activityAsy/a/w';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/w.js';
define(
    'activityAsy/a/w.js',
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

        (0, require('../../c').p)({
            p: {
                show: [2, false]
            },
            m: {
                hide() {
                    this.t('hide');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/w.js'
    }
);
require('./activityAsy/a/w.js');
