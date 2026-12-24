$gwx10_XC_56 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_56 || [];
        function gz$gwx10_XC_56_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_56_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_56_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_56_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_56_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_56_1;
        }
        function gz$gwx10_XC_56_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_56_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_56_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_56_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleItemCountPanelClose']);
                Z([[7], [3, 'show']]);
                Z([3, '设置限购']);
                Z([3, 'gk']);
                Z([3, 'body']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'values']], [1, 0]],
                    [1, 1]
                ]);
                Z([3, 'handleLimitBuyCntChange']);
                Z([3, 'Fn']);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'range']], [[6], [[7], [3, 'values']], [1, 0]]], [1, 1]],
                    [1, 200]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'range']], [[6], [[7], [3, 'values']], [1, 0]]], [1, 0]],
                    [1, 1]
                ]);
                Z([
                    [2, '+'],
                    [[6], [[7], [3, 'values']], [1, 1]],
                    [1, 1]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_56_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_56_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_56 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_56 = true;
        var x = ['./packageCreate/$/ds.wxml', './packageCreate/a/k/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_56_1();
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_56_2();
            var o49B = _mz(z, 'p', ['overHeader', -1, 'slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var x59B = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var o69B = _v();
            _(x59B, o69B);
            if (_oz(z, 5, e, s, gg)) {
                o69B.wxVkey = 1;
                var f79B = _mz(z, 'lc', ['bind:change', 6, 'bind:prevent', 1, 'max', 2, 'min', 3, 'value', 4], [], e, s, gg);
                _(o69B, f79B);
            }
            o69B.wxXCkey = 1;
            o69B.wxXCkey = 3;
            _(o49B, x59B);
            _(r, o49B);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx10_XC_56';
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
    $gwx10_XC_56();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/$/ds.wxml'] = [$gwx10_XC_56, './packageCreate/$/ds.wxml'];
} else {
    __wxAppCode__['packageCreate/$/ds.wxml'] = $gwx10_XC_56('./packageCreate/$/ds.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/k/a.wxml'] = [$gwx10_XC_56, './packageCreate/a/k/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/k/a.wxml'] = $gwx10_XC_56('./packageCreate/a/k/a.wxml');
}
__wxRoute = 'packageCreate/$/ds';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/$/ds.js';
define(
    'packageCreate/$/ds.js',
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
                value: [1, 0],
                max: [
                    1,
                    200,
                    function (a, e) {
                        if (a !== e) {
                            var { value: t } = this;
                            if (t > a) {
                                t = a;
                            }
                            if (t !== this.value) {
                                this.q1(t);
                            }
                        }
                    }
                ],
                min: [1, 0]
            },
            m: {
                q0() {
                    var { value: a, min: e } = this;
                    if (a > e) {
                        var t = a - 1;
                        this.q1(t);
                    } else {
                        this.t('prevent', {
                            value: a
                        });
                    }
                },
                handleAdd() {
                    var { value: a, max: e } = this;
                    if (a < e) {
                        var t = a + 1;
                        this.q1(t);
                    } else {
                        this.t('prevent', {
                            value: a
                        });
                    }
                },
                q1(a) {
                    this.s({
                        value: a
                    });
                    this.t('change', {
                        value: a
                    });
                },
                handleInputChange(a) {
                    var { max: e, min: t } = this;
                    var { value: i } = a.detail;
                    var h = parseInt(i, 10);
                    if (h >= t && e >= h) {
                        this.q1(h);
                    } else {
                        var s = h < t ? t : h > e ? e : h;
                        this.t('prevent', {
                            value: h
                        });
                        this.q1(s);
                    }
                },
                handleKeyboardChange(a) {
                    var {
                        detail: { height: e }
                    } = a;
                    this.t('keyboardChange', {
                        height: e
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/$/ds.js'
    }
);
require('./packageCreate/$/ds.js');
__wxRoute = 'packageCreate/a/k/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/a/k/a.js';
define(
    'packageCreate/a/k/a.js',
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

        var a = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var e = require('../../c');
        (0, t.p)({
            p: {
                options: [4, [e.L, e.b[0]]],
                values: [4, [0, 0]],
                show: [2, false],
                extParams: [3, {}],
                range: [4, [[], [], [1, 200], [1, 200]]]
            },
            d: {
                MAX: void 0,
                MIN: void 0
            },
            m: {
                handleItemCountPanelClose() {
                    this.t('close');
                },
                handleMultiLimitBuyOption(e) {
                    var { extParams: i = {} } = this;
                    var { value: s } = (0, t.g)(e);
                    var h = 0 === s || 1 === s ? 0 : this.values[1];
                    this.t(
                        'optChange',
                        a(
                            a({}, i),
                            {},
                            {
                                value: s,
                                values: [s, h]
                            }
                        )
                    );
                },
                handleLimitBuyCntChange(e) {
                    var { extParams: i = {} } = this;
                    var { value: s } = (0, t.g)(e);
                    var { values: h } = this;
                    this.t(
                        'numChange',
                        a(
                            a({}, i),
                            {},
                            {
                                value: s - 1,
                                values: [h[0], s - 1]
                            }
                        )
                    );
                },
                handleLimitBuyConfirm() {
                    this.t('confirm');
                },
                Fn(a) {
                    var { value: e } = (0, t.g)(a);
                    var { MAX: i, MIN: s } = this;
                    if (e > i) {
                        this.$showToast({
                            title: '商品数量不能大于' + i
                        });
                    }
                    if (e < s) {
                        this.$showToast({
                            title: '商品数量不能小于' + s
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/a/k/a.js'
    }
);
require('./packageCreate/a/k/a.js');
