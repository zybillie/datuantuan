$gwx14_XC_21 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_21 || [];
        function gz$gwx14_XC_21_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '付款凭证示例']);
                Z([3, 'gm']);
                Z([3, 'widthFix']);
                Z([3, 'wx/7a46']);
                Z([3, 'd2v']);
                Z(z[3]);
                Z([3, 'wx/ae48']);
                Z(z[5]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_21 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_21 = true;
        var x = ['./packageToC/pages/acgPaymentTips/acgPaymentTips.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_21_1();
            var hIEB = _n('r');
            _rz(z, hIEB, 'style', 0, e, s, gg);
            var oJEB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(hIEB, oJEB);
            var cKEB = _n('v');
            _rz(z, cKEB, 'class', 2, e, s, gg);
            var oLEB = _mz(z, 'a', ['mode', 3, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(cKEB, oLEB);
            var lMEB = _mz(z, 'a', ['mode', 6, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(cKEB, lMEB);
            _(hIEB, cKEB);
            var aNEB = _n('t');
            _(hIEB, aNEB);
            _(r, hIEB);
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
                g = '$gwx14_XC_21';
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
    $gwx14_XC_21();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/acgPaymentTips/acgPaymentTips.wxml'] = [$gwx14_XC_21, './packageToC/pages/acgPaymentTips/acgPaymentTips.wxml'];
} else {
    __wxAppCode__['packageToC/pages/acgPaymentTips/acgPaymentTips.wxml'] = $gwx14_XC_21('./packageToC/pages/acgPaymentTips/acgPaymentTips.wxml');
}
__wxRoute = 'packageToC/pages/acgPaymentTips/acgPaymentTips';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/acgPaymentTips/acgPaymentTips.js';
define(
    'packageToC/pages/acgPaymentTips/acgPaymentTips.js',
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

        (0, require('../../../c').f_)({
            pageProperties: {
                page_name: 'acg_payment_tips',
                page_sn: 138665
            },
            data: {}
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/acgPaymentTips/acgPaymentTips.js'
    }
);
require('./packageToC/pages/acgPaymentTips/acgPaymentTips.js');
