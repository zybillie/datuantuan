$gwx8_XC_27 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_27 || [];
        function gz$gwx8_XC_27_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'bc item-class '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'prizeType']],
                            [[6], [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']], [3, 'CUSTOM']]
                        ],
                        [1, 'ct_'],
                        [1, 'ct9']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'prizeLevel']]);
                Z([3, 'dd']);
                Z([[6], [[7], [3, 'item']], [3, 'redeemWx']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'prizePics']],
                    [[6], [[6], [[7], [3, 'item']], [3, 'prizePics']], [3, 'length']]
                ]);
                Z([3, 'right']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_27 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_27 = true;
        var x = ['./packageCenter/b/e/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_27_1();
            var h7PB = _n('v');
            _rz(z, h7PB, 'class', 0, e, s, gg);
            var o8PB = _v();
            _(h7PB, o8PB);
            if (_oz(z, 1, e, s, gg)) {
                o8PB.wxVkey = 1;
            }
            var c9PB = _n('v');
            _rz(z, c9PB, 'class', 2, e, s, gg);
            var o0PB = _v();
            _(c9PB, o0PB);
            if (_oz(z, 3, e, s, gg)) {
                o0PB.wxVkey = 1;
            }
            var lAQB = _v();
            _(c9PB, lAQB);
            if (_oz(z, 4, e, s, gg)) {
                lAQB.wxVkey = 1;
            }
            o0PB.wxXCkey = 1;
            lAQB.wxXCkey = 1;
            _(h7PB, c9PB);
            var aBQB = _n('slot');
            _rz(z, aBQB, 'name', 5, e, s, gg);
            _(h7PB, aBQB);
            o8PB.wxXCkey = 1;
            _(r, h7PB);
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
                g = '$gwx8_XC_27';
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
    $gwx8_XC_27();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/b/e/a.wxml'] = [$gwx8_XC_27, './packageCenter/b/e/a.wxml'];
} else {
    __wxAppCode__['packageCenter/b/e/a.wxml'] = $gwx8_XC_27('./packageCenter/b/e/a.wxml');
}
__wxRoute = 'packageCenter/b/e/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/b/e/a.js';
define(
    'packageCenter/b/e/a.js',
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
        var t = require('../../c');
        (0, e.p)({
            options: {
                multipleSlots: true
            },
            externalClasses: ['item-class'],
            p: {
                item: [
                    3,
                    {},
                    function (e) {
                        var { baseFontSize: t } = this;
                        var i = (e.couponDiscountAmountYuan || 0).toString().length;
                        var s = Math.max(i - 3, 0);
                        this.s({
                            fontSize: t - 6 * s,
                            subFontSize: Math.ceil(0.66 * t) - 4 * s
                        });
                    }
                ],
                showWinCount: [2, false],
                baseFontSize: [1, 56]
            },
            d: {
                LUCKY_DRAWING_PRIZE_TYPE: t.L,
                fontSize: 56,
                subFontSize: 36
            },
            m: {
                previewPrizePic() {
                    var {
                        item: { prizePics: e = [] }
                    } = this;
                    e = e.map((e) => e.url);
                    uni.previewImage({
                        current: e[0],
                        urls: e
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/b/e/a.js'
    }
);
require('./packageCenter/b/e/a.js');
