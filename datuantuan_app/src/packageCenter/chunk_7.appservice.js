$gwx8_XC_77 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_77 || [];
        function gz$gwx8_XC_77_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_77_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_77_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_77_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'submit']);
                Z([3, '再想想']);
                Z([3, '确认']);
                Z([3, 'vu']);
                Z([3, 'dh']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isRandomRed']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isExclusivePacket']],
                    [[7], [3, 'everyNumber']]
                ]);
                Z([[7], [3, 'couponRange']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_77_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_77_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_77 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_77 = true;
        var x = ['./packageCenter/$/ck.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_77_1();
            var aBIC = _mz(z, 'i', ['bind:cancel', 0, 'bind:confirm', 1, 'cancelText', 1, 'confirmText', 2, 'contentClass', 3], [], e, s, gg);
            var tCIC = _n('v');
            _rz(z, tCIC, 'class', 5, e, s, gg);
            var eDIC = _v();
            _(tCIC, eDIC);
            if (_oz(z, 6, e, s, gg)) {
                eDIC.wxVkey = 1;
            }
            var bEIC = _v();
            _(tCIC, bEIC);
            if (_oz(z, 7, e, s, gg)) {
                bEIC.wxVkey = 1;
            }
            var oFIC = _v();
            _(tCIC, oFIC);
            if (_oz(z, 8, e, s, gg)) {
                oFIC.wxVkey = 1;
            }
            eDIC.wxXCkey = 1;
            bEIC.wxXCkey = 1;
            oFIC.wxXCkey = 1;
            _(aBIC, tCIC);
            _(r, aBIC);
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
                g = '$gwx8_XC_77';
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
    $gwx8_XC_77();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/ck.wxml'] = [$gwx8_XC_77, './packageCenter/$/ck.wxml'];
} else {
    __wxAppCode__['packageCenter/$/ck.wxml'] = $gwx8_XC_77('./packageCenter/$/ck.wxml');
}
__wxRoute = 'packageCenter/$/ck';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/$/ck.js';
define(
    'packageCenter/$/ck.js',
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

        var e = require('f8');
        (0, require('../../c').p)({
            p: {
                oneAmount: [0, ''],
                packetNum: [0, ''],
                totalAmount: [0, ''],
                everyNumber: [0, ''],
                isFromMall: [2, false],
                isExclusivePacket: [2, false],
                isRandomRed: [2, false],
                showRange: [2, false],
                rangeText: [0, ''],
                couponRange: [0, '']
            },
            d: {
                COUPON_RANGE: e.C
            },
            m: {
                submit() {
                    this.t('submit');
                },
                cancel() {
                    this.t('cancel');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/$/ck.js'
    }
);
require('./packageCenter/$/ck.js');
