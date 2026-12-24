$gwx3_XC_58 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_58 || [];
        function gz$gwx3_XC_58_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_58_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_58_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_58_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([3, 'inner']);
                Z([3, 'a5v']);
                Z([3, 'wx/e7e0']);
                Z([3, 't']);
                Z([3, 'n1']);
                Z([3, 'a5w']);
                Z([3, 'wx/2832']);
                Z([3, 'a5x']);
                Z([3, 'wx/2d8a']);
                Z([3, 'a5y']);
                Z([[7], [3, 'showMask']]);
                Z([3, 'tU']);
                Z([3, 'wx/5258']);
                Z([3, 'btn']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_58_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_58_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_58 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_58 = true;
        var x = ['./mainAsy/a/6.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_58_1();
            var hKR = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0, 'closeType', 1], [], e, s, gg);
            var oLR = _n('v');
            _rz(z, oLR, 'class', 2, e, s, gg);
            var oNR = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
            _(oLR, oNR);
            var lOR = _mz(z, 'scroll-view', ['scrollY', -1, 'bindscrolltolower', 5, 'class', 1], [], e, s, gg);
            var aPR = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
            _(lOR, aPR);
            var tQR = _mz(z, 'a', ['src', 9, 'vClass', 1], [], e, s, gg);
            _(lOR, tQR);
            _(oLR, lOR);
            var cMR = _v();
            _(oLR, cMR);
            if (_oz(z, 11, e, s, gg)) {
                cMR.wxVkey = 1;
            }
            var eRR = _mz(z, 'a', ['bindtap', 12, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(oLR, eRR);
            cMR.wxXCkey = 1;
            _(hKR, oLR);
            _(r, hKR);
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
                g = '$gwx3_XC_58';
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
    $gwx3_XC_58();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/6.wxml'] = [$gwx3_XC_58, './mainAsy/a/6.wxml'];
} else {
    __wxAppCode__['mainAsy/a/6.wxml'] = $gwx3_XC_58('./mainAsy/a/6.wxml');
}
__wxRoute = 'mainAsy/a/6';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/6.js';
define(
    'mainAsy/a/6.js',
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

        var s = require('../../c');
        (0, s.p)({
            p: {},
            lifetimes: {
                attached() {
                    this.t('onConfirmCommonToast');
                }
            },
            d: {
                showMask: true
            },
            m: {
                handleClose() {
                    this.t('close');
                },
                tU() {
                    this.handleClose();
                    s.J.trigger(144, {
                        pageType: 'b',
                        tabToShip: true
                    });
                },
                n1() {
                    this.s({
                        showMask: false
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/6.js'
    }
);
require('./mainAsy/a/6.js');
