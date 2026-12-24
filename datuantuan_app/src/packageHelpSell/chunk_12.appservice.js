$gwx19_XC_4 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_4 || [];
        function gz$gwx19_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_4_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_4_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_4_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 's6']);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'imageUrlList']], [3, 'length']],
                        [1, 0]
                    ],
                    [
                        [2, '<='],
                        [[6], [[6], [[7], [3, 'item']], [3, 'imageUrlList']], [3, 'length']],
                        [1, 3]
                    ]
                ]);
                Z([3, 's7']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'item']], [3, 'imageUrlList']], [3, 'length']],
                        [1, 1]
                    ],
                    [1, 'width:100%;'],
                    [1, '']
                ]);
                Z([3, 'aspectFill']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'imageUrlList']], [1, 0]]);
                Z([3, 'left']);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'item']], [3, 'imageUrlList']], [3, 'length']],
                    [1, 2]
                ]);
                Z([3, 'height:100%;']);
                Z(z[4]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'imageUrlList']], [1, 1]]);
                Z([3, 's8']);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'imageUrlList']], [3, 'length']],
                    [1, 2]
                ]);
                Z([3, 'right']);
                Z(z[4]);
                Z(z[10]);
                Z(z[11]);
                Z(z[4]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'imageUrlList']], [1, 2]]);
                Z(z[11]);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'imageUrlList']], [3, 'length']],
                        [1, 3]
                    ],
                    [
                        [2, '<='],
                        [[6], [[6], [[7], [3, 'item']], [3, 'imageUrlList']], [3, 'length']],
                        [1, 6]
                    ]
                ]);
                Z([3, 's9']);
                Z([3, 'imgItem']);
                Z([[12], [[6], [[7], [3, 'tools']], [3, 'getImageUrlListFor']], [[5], [[6], [[7], [3, 'item']], [3, 'imageUrlList']]]]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>='],
                        [[12], [[6], [[7], [3, 'tools']], [3, 'getImageUrlListFor']], [[5], [[6], [[7], [3, 'item']], [3, 'imageUrlList']]]],
                        [1, 3]
                    ],
                    [1, 'width:calc(33.3% - 3rpx)'],
                    [1, 'width:calc(50% - 2rpx)']
                ]);
                Z(z[4]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'imageUrlList']], [[7], [3, 'index']]]);
                Z(z[11]);
                Z(z[22]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'item']], [3, 'imageUrlList']], [3, 'length']],
                        [1, 5]
                    ],
                    [1, 3],
                    [[12], [[6], [[7], [3, 'tools']], [3, 'getImageUrlListFor']], [[5], [[6], [[7], [3, 'item']], [3, 'imageUrlList']]]]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '||'],
                        [
                            [2, '>='],
                            [[12], [[6], [[7], [3, 'tools']], [3, 'getImageUrlListFor']], [[5], [[6], [[7], [3, 'item']], [3, 'imageUrlList']]]],
                            [1, 3]
                        ],
                        [
                            [2, '==='],
                            [[6], [[6], [[7], [3, 'item']], [3, 'imageUrlList']], [3, 'length']],
                            [1, 5]
                        ]
                    ],
                    [1, 'width:calc(33.3% - 3rpx)'],
                    [1, 'width:calc(50% - 2rpx)']
                ]);
                Z(z[4]);
                Z([
                    [6],
                    [[6], [[7], [3, 'item']], [3, 'imageUrlList']],
                    [
                        [2, '+'],
                        [[7], [3, 'index']],
                        [
                            [2, '?:'],
                            [
                                [2, '==='],
                                [[6], [[6], [[7], [3, 'item']], [3, 'imageUrlList']], [3, 'length']],
                                [1, 5]
                            ],
                            [1, 2],
                            [[12], [[6], [[7], [3, 'tools']], [3, 'getImageUrlListFor']], [[5], [[6], [[7], [3, 'item']], [3, 'imageUrlList']]]]
                        ]
                    ]
                ]);
                Z(z[11]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_4_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_4 = true;
        var x = ['./packageHelpSell/$/eu.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_4_1();
            var cQG = _n('v');
            _rz(z, cQG, 'class', 0, e, s, gg);
            var oRG = _v();
            _(cQG, oRG);
            if (_oz(z, 1, e, s, gg)) {
                oRG.wxVkey = 1;
                var lSG = _n('v');
                _rz(z, lSG, 'class', 2, e, s, gg);
                var tUG = _mz(z, 'a', ['lazyLoad', -1, 'externalStyle', 3, 'mode', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
                _(lSG, tUG);
                var aTG = _v();
                _(lSG, aTG);
                if (_oz(z, 7, e, s, gg)) {
                    aTG.wxVkey = 1;
                    var eVG = _mz(z, 'a', ['lazyLoad', -1, 'externalStyle', 8, 'mode', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
                    _(aTG, eVG);
                } else if (_oz(z, 12, e, s, gg)) {
                    aTG.wxVkey = 2;
                    var bWG = _n('v');
                    _rz(z, bWG, 'class', 13, e, s, gg);
                    var oXG = _mz(z, 'a', ['lazyLoad', -1, 'mode', 14, 'src', 1, 'vClass', 2], [], e, s, gg);
                    _(bWG, oXG);
                    var xYG = _mz(z, 'a', ['lazyLoad', -1, 'mode', 17, 'src', 1, 'vClass', 2], [], e, s, gg);
                    _(bWG, xYG);
                    _(aTG, bWG);
                }
                aTG.wxXCkey = 1;
                aTG.wxXCkey = 3;
                aTG.wxXCkey = 3;
                _(oRG, lSG);
            } else if (_oz(z, 20, e, s, gg)) {
                oRG.wxVkey = 2;
                var oZG = _n('v');
                _rz(z, oZG, 'class', 21, e, s, gg);
                var f1G = _v();
                _(oZG, f1G);
                var c2G = function (o4G, h3G, c5G, gg) {
                    var l7G = _mz(z, 'a', ['lazyLoad', -1, 'externalStyle', 24, 'mode', 1, 'src', 2, 'vClass', 3], [], o4G, h3G, gg);
                    _(c5G, l7G);
                    return c5G;
                };
                f1G.wxXCkey = 4;
                _2z(z, 23, c2G, e, s, gg, f1G, 'imgItem', 'index', '');
                var a8G = _v();
                _(oZG, a8G);
                var t9G = function (bAH, e0G, oBH, gg) {
                    var oDH = _mz(z, 'a', ['lazyLoad', -1, 'externalStyle', 30, 'mode', 1, 'src', 2, 'vClass', 3], [], bAH, e0G, gg);
                    _(oBH, oDH);
                    return oBH;
                };
                a8G.wxXCkey = 4;
                _2z(z, 29, t9G, e, s, gg, a8G, 'imgItem', 'index', '');
                _(oRG, oZG);
            }
            oRG.wxXCkey = 1;
            oRG.wxXCkey = 3;
            oRG.wxXCkey = 3;
            _(r, cQG);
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
                g = '$gwx19_XC_4';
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
    $gwx19_XC_4();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/$/eu.wxml'] = [$gwx19_XC_4, './packageHelpSell/$/eu.wxml'];
} else {
    __wxAppCode__['packageHelpSell/$/eu.wxml'] = $gwx19_XC_4('./packageHelpSell/$/eu.wxml');
}
__wxRoute = 'packageHelpSell/$/eu';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/$/eu.js';
define(
    'packageHelpSell/$/eu.js',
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

        var t = require('../../c');
        (0, t.p)({
            externalClasses: ['external-class'],
            p: {
                item: [
                    3,
                    {},
                    function () {
                        this.formatTime();
                    }
                ],
                size: [0, '']
            },
            d: {
                fmtUpdatedAt: ''
            },
            m: {
                formatTime() {
                    this.s({
                        fmtUpdatedAt: (0, t.ao)(this.item.updatedAt || 0)
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/$/eu.js'
    }
);
require('./packageHelpSell/$/eu.js');
