$gwx5_XC_24 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx5_XC_24 || [];
        function gz$gwx5_XC_24_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx5_XC_24_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx5_XC_24_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx5_XC_24_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'inner']);
                Z([3, 'ak3']);
                Z([[7], [3, 'activityList']]);
                Z([3, 'index']);
                Z([3, 'tr']);
                Z([3, 'eg']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'thumbnailUrl']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'tracking']],
                    [[6], [[7], [3, 'tracking']], [3, 'PAY_SUCCESS_POP_SHARE_BTN']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'tracking']],
                    [[6], [[7], [3, 'tracking']], [3, 'PAY_SUCCESS_POP_ORDER_ENTRY']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx5_XC_24_1);
            return __WXML_GLOBAL__.ops_cached.$gwx5_XC_24_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx5_XC_24 = z;
        __WXML_GLOBAL__.ops_init.$gwx5_XC_24 = true;
        var x = ['./pages/$/m6.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx5_XC_24_1();
            var cAGC = _mz(z, 'c', ['bind:close', 0, 'canBgClose', 1, 'closeType', 1], [], e, s, gg);
            var oBGC = _n('v');
            _rz(z, oBGC, 'class', 3, e, s, gg);
            var lCGC = _v();
            _(oBGC, lCGC);
            var aDGC = function (eFGC, tEGC, bGGC, gg) {
                var xIGC = _n('v');
                _rz(z, xIGC, 'class', 6, eFGC, tEGC, gg);
                var oJGC = _mz(z, 'j', ['class', 7, 'mode', 1, 'src', 2], [], eFGC, tEGC, gg);
                _(xIGC, oJGC);
                var fKGC = _mz(z, 'e', ['useNew', -1, 'log', 10], [], eFGC, tEGC, gg);
                _(xIGC, fKGC);
                _(bGGC, xIGC);
                return bGGC;
            };
            lCGC.wxXCkey = 4;
            _2z(z, 4, aDGC, e, s, gg, lCGC, 'item', 'index', 'index');
            var cLGC = _mz(z, 'e', ['useNew', -1, 'log', 11], [], e, s, gg);
            _(oBGC, cLGC);
            _(cAGC, oBGC);
            _(r, cAGC);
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
                g = '$gwx5_XC_24';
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
    $gwx5_XC_24();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['pages/$/m6.wxml'] = [$gwx5_XC_24, './pages/$/m6.wxml'];
} else {
    __wxAppCode__['pages/$/m6.wxml'] = $gwx5_XC_24('./pages/$/m6.wxml');
}
__wxRoute = 'pages/$/m6';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'pages/$/m6.js';
define(
    'pages/$/m6.js',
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
                activityList: [4, []],
                tracking: [3, {}]
            },
            d: {},
            attached() {
                var { tracking: _ } = this;
                if (null == _ ? void 0 : _.PAY_SUCCESS_POP) {
                    this.$impr({
                        page_el_sn: _.PAY_SUCCESS_POP
                    });
                }
            },
            m: {
                l6() {
                    var { tracking: _ } = this;
                    if (null == _ ? void 0 : _.PAY_SUCCESS_POP_ORDER_ENTRY) {
                        this.$click({
                            page_el_sn: _.PAY_SUCCESS_POP_ORDER_ENTRY
                        });
                    }
                    this.close();
                },
                close() {
                    this.t('close');
                },
                l7() {
                    var { tracking: _ } = this;
                    if (null == _ ? void 0 : _.PAY_SUCCESS_POP_SHARE_BTN) {
                        this.$click({
                            page_el_sn: _.PAY_SUCCESS_POP_SHARE_BTN
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'pages/$/m6.js'
    }
);
require('./pages/$/m6.js');
