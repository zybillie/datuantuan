$gwx8_XC_21 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_21 || [];
        function gz$gwx8_XC_21_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[6], [[7], [3, 'item']], [3, 'asImage']]);
                Z([3, 'handleTap']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'adjustWidthRpx']],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [1, 'width:'],
                            [[7], [3, 'adjustWidthRpx']]
                        ],
                        [1, 'rpx;']
                    ],
                    [1, '']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'adjustWidthRpx']],
                    [1, 'aspectFill'],
                    [1, 'heightFix']
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'src']]);
                Z([3, 'bwm external-class']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'specialTagStyle']],
                    [1, 2]
                ]);
                Z([3, 'width: 146.54rpx']);
                Z([[6], [[7], [3, 'item']], [3, 'iconV2']]);
                Z(z[5]);
                Z([[6], [[7], [3, 'item']], [3, 'titleV2']]);
                Z(z[1]);
                Z([
                    a,
                    [3, 'a02 external-class '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'iconV2']],
                        [1, 'bwo'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'item']], [3, 'colorV2']],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [1, 'color: '],
                            [[6], [[7], [3, 'item']], [3, 'colorV2']]
                        ],
                        [1, ';']
                    ],
                    [1, '']
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'colorV2']]);
                Z(z[8]);
                Z(z[8]);
                Z([3, 'bwq']);
                Z([[6], [[7], [3, 'item']], [3, 'bindClick']]);
                Z([[6], [[7], [3, 'item']], [3, 'imgUrl']]);
                Z([[6], [[7], [3, 'item']], [3, 'style']]);
                Z([3, 'heightFix']);
                Z(z[19]);
                Z([3, 'a02 bwn external-class']);
                Z(z[1]);
                Z([
                    a,
                    [3, 'a02 a1n external-class '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'bgImg']],
                        [1, 'bwr'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([
                    a,
                    [3, 'background-color: '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'backgroundColor']],
                        [[6], [[7], [3, 'item']], [3, 'backgroundColor']],
                        [1, 'rgba(7,193,96,0.1)']
                    ],
                    [3, '; color: '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'titleColor']],
                        [[6], [[7], [3, 'item']], [3, 'titleColor']],
                        [1, '#07C160']
                    ],
                    [3, '; '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'bgImg']],
                        [
                            [2, '+'],
                            [
                                [2, '+'],
                                [1, 'background-image: url('],
                                [[6], [[7], [3, 'item']], [3, 'bgImg']]
                            ],
                            [1, ');']
                        ],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'icon']]);
                Z(z[21]);
                Z(z[28]);
                Z([3, 'bws']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_21 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_21 = true;
        var x = ['./packageCenter/$/my.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_21_1();
            var eZIB = _v();
            _(r, eZIB);
            if (_oz(z, 0, e, s, gg)) {
                eZIB.wxVkey = 1;
                var b1IB = _mz(z, 'a', ['catch:tap', 1, 'externalStyle', 1, 'mode', 2, 'src', 3, 'vClass', 4], [], e, s, gg);
                _(eZIB, b1IB);
            } else if (_oz(z, 6, e, s, gg)) {
                eZIB.wxVkey = 2;
                var o2IB = _mz(z, 'a', ['externalStyle', 7, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(eZIB, o2IB);
            } else if (_oz(z, 10, e, s, gg)) {
                eZIB.wxVkey = 3;
                var x3IB = _mz(z, 'v', ['catch:tap', 11, 'class', 1, 'style', 2], [], e, s, gg);
                var o4IB = _v();
                _(x3IB, o4IB);
                if (_oz(z, 14, e, s, gg)) {
                    o4IB.wxVkey = 1;
                }
                var f5IB = _v();
                _(x3IB, f5IB);
                if (_oz(z, 15, e, s, gg)) {
                    f5IB.wxVkey = 1;
                    var h7IB = _mz(z, 'a', ['src', 16, 'vClass', 1], [], e, s, gg);
                    _(f5IB, h7IB);
                }
                var c6IB = _v();
                _(x3IB, c6IB);
                if (_oz(z, 18, e, s, gg)) {
                    c6IB.wxVkey = 1;
                }
                o4IB.wxXCkey = 1;
                f5IB.wxXCkey = 1;
                f5IB.wxXCkey = 3;
                c6IB.wxXCkey = 1;
                _(eZIB, x3IB);
            } else if (_oz(z, 19, e, s, gg)) {
                eZIB.wxVkey = 4;
                var o8IB = _mz(z, 'a', ['externalStyle', 20, 'mode', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
                _(eZIB, o8IB);
            } else {
                eZIB.wxVkey = 5;
                var c9IB = _mz(z, 'v', ['catch:tap', 24, 'class', 1, 'data-idx', 2, 'style', 3], [], e, s, gg);
                var o0IB = _v();
                _(c9IB, o0IB);
                if (_oz(z, 28, e, s, gg)) {
                    o0IB.wxVkey = 1;
                    var lAJB = _mz(z, 'a', ['mode', 29, 'src', 1, 'vClass', 2], [], e, s, gg);
                    _(o0IB, lAJB);
                }
                o0IB.wxXCkey = 1;
                o0IB.wxXCkey = 3;
                _(eZIB, c9IB);
            }
            eZIB.wxXCkey = 1;
            eZIB.wxXCkey = 3;
            eZIB.wxXCkey = 3;
            eZIB.wxXCkey = 3;
            eZIB.wxXCkey = 3;
            eZIB.wxXCkey = 3;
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
                g = '$gwx8_XC_21';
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
    $gwx8_XC_21();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/my.wxml'] = [$gwx8_XC_21, './packageCenter/$/my.wxml'];
} else {
    __wxAppCode__['packageCenter/$/my.wxml'] = $gwx8_XC_21('./packageCenter/$/my.wxml');
}
__wxRoute = 'packageCenter/$/my';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/$/my.js';
define(
    'packageCenter/$/my.js',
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
            externalClasses: ['external-class'],
            p: {
                item: [
                    3,
                    [],
                    function (t) {
                        var { width: a, height: i } = t || {};
                        if (a && i) {
                            var e = (a / i) * 32;
                            this.s({
                                adjustWidthRpx: e
                            });
                        }
                    }
                ]
            },
            d: {
                adjustWidthRpx: 0
            },
            m: {
                handleTap() {
                    var { onClick: t } = this.item;
                    if (t) {
                        t();
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/$/my.js'
    }
);
require('./packageCenter/$/my.js');
