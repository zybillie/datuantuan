$gwx19_XC_0 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_0 || [];
        function gz$gwx19_XC_0_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_0_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_0_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_0_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'gk container-class']);
                Z([3, 'main']);
                Z([
                    [2, '!'],
                    [[7], [3, 'noBottom']]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'type']],
                        [1, '']
                    ],
                    [1, ''],
                    [1, 's-']
                ]);
                Z([a, [3, 'z-index: '], [[7], [3, 'zIndex']], [3, ';']]);
                Z([3, 'body']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'type']],
                    [1, 'none']
                ]);
                Z([3, 'z']);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'confirm']
                ]);
                Z([3, 'confirm']);
                Z([
                    a,
                    [3, 'zw confirm-class btn zv '],
                    [
                        [2, '?:'],
                        [[7], [3, 'okDisable']],
                        [1, 'ab'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'okTextTips']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'cancel']
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'cancel-confirm']
                ]);
                Z(z[9]);
                Z([a, [3, 'zw confirm-class btn '], z[10][2]]);
                Z(z[11]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_0_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_0_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_0 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_0 = true;
        var x = ['./packageHelpSell/$/c0.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_0_1();
            var a6B = _n('v');
            _rz(z, a6B, 'class', 0, e, s, gg);
            var e8B = _n('slot');
            _rz(z, e8B, 'name', 1, e, s, gg);
            _(a6B, e8B);
            var b9B = _n('t');
            _(a6B, b9B);
            var t7B = _v();
            _(a6B, t7B);
            if (_oz(z, 2, e, s, gg)) {
                t7B.wxVkey = 1;
                var o0B = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
                var oBC = _n('slot');
                _rz(z, oBC, 'name', 5, e, s, gg);
                _(o0B, oBC);
                var xAC = _v();
                _(o0B, xAC);
                if (_oz(z, 6, e, s, gg)) {
                    xAC.wxVkey = 1;
                    var fCC = _n('v');
                    _rz(z, fCC, 'class', 7, e, s, gg);
                    var cDC = _v();
                    _(fCC, cDC);
                    if (_oz(z, 8, e, s, gg)) {
                        cDC.wxVkey = 1;
                        var hEC = _mz(z, 'v', ['bind:tap', 9, 'class', 1], [], e, s, gg);
                        var oFC = _v();
                        _(hEC, oFC);
                        if (_oz(z, 11, e, s, gg)) {
                            oFC.wxVkey = 1;
                        }
                        oFC.wxXCkey = 1;
                        _(cDC, hEC);
                    } else if (_oz(z, 12, e, s, gg)) {
                        cDC.wxVkey = 2;
                    } else if (_oz(z, 13, e, s, gg)) {
                        cDC.wxVkey = 3;
                        var cGC = _mz(z, 'v', ['bind:tap', 14, 'class', 1], [], e, s, gg);
                        var oHC = _v();
                        _(cGC, oHC);
                        if (_oz(z, 16, e, s, gg)) {
                            oHC.wxVkey = 1;
                        }
                        oHC.wxXCkey = 1;
                        _(cDC, cGC);
                    }
                    cDC.wxXCkey = 1;
                    _(xAC, fCC);
                }
                var lIC = _n('t');
                _(o0B, lIC);
                xAC.wxXCkey = 1;
                _(t7B, o0B);
            }
            t7B.wxXCkey = 1;
            t7B.wxXCkey = 3;
            _(r, a6B);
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
                g = '$gwx19_XC_0';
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
    $gwx19_XC_0();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/$/c0.wxml'] = [$gwx19_XC_0, './packageHelpSell/$/c0.wxml'];
} else {
    __wxAppCode__['packageHelpSell/$/c0.wxml'] = $gwx19_XC_0('./packageHelpSell/$/c0.wxml');
}
__wxRoute = 'packageHelpSell/$/c0';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/$/c0.js';
define(
    'packageHelpSell/$/c0.js',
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
            options: {
                multipleSlots: true
            },
            externalClasses: ['cancel-class', 'confirm-class', 'container-class'],
            p: {
                type: [0, 'confirm'],
                okText: [0, '确定'],
                okTextTips: [0, ''],
                cancelText: [0, '取消'],
                zIndex: [1, 99],
                okDisable: [2, false],
                cancelDisable: [2, false],
                noBottom: [2, false]
            },
            m: {
                confirm() {
                    this.t('confirm');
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
        currentFile: 'packageHelpSell/$/c0.js'
    }
);
require('./packageHelpSell/$/c0.js');
