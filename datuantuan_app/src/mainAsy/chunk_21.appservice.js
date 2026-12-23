$gwx3_XC_16 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_16 || [];
        function gz$gwx3_XC_16_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([[7], [3, 'selectedCancelSubOrder']]);
                Z([3, 'subOrderSn']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsSpecification']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_16 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_16 = true;
        var x = ['./mainAsy/a/b9.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_16_1();
            var hAG = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0, 'showClose', 1], [], e, s, gg);
            var oBG = _v();
            _(hAG, oBG);
            var cCG = function (lEG, oDG, aFG, gg) {
                var eHG = _v();
                _(aFG, eHG);
                if (_oz(z, 4, lEG, oDG, gg)) {
                    eHG.wxVkey = 1;
                }
                eHG.wxXCkey = 1;
                return aFG;
            };
            oBG.wxXCkey = 2;
            _2z(z, 2, cCG, e, s, gg, oBG, 'item', 'index', 'subOrderSn');
            _(r, hAG);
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
                g = '$gwx3_XC_16';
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
    $gwx3_XC_16();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/b9.wxml'] = [$gwx3_XC_16, './mainAsy/a/b9.wxml'];
} else {
    __wxAppCode__['mainAsy/a/b9.wxml'] = $gwx3_XC_16('./mainAsy/a/b9.wxml');
}
__wxRoute = 'mainAsy/a/b9';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/b9.js';
define(
    'mainAsy/a/b9.js',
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

        var e = require('../../c');
        (0, e.p)({
            options: {
                styleIsolation: 'apply-shared'
            },
            p: {
                selectedCancelSubOrder: [4, []],
                subActivityType: [1, 0],
                toC: [2, false]
            },
            componentId: e.al.cancelConfirmDialog,
            d: {
                selectedCancelNumber: 0
            },
            lifetimes: {
                attached() {
                    this.u5();
                }
            },
            m: {
                u5() {
                    var { selectedCancelSubOrder: e = [] } = this;
                    var t = 0;
                    e.forEach((e) => {
                        t += e.operateCancelNumber || 0;
                    });
                    this.s({
                        selectedCancelNumber: t
                    });
                },
                close() {
                    this.t('close');
                },
                submit() {
                    this.t('submit');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/b9.js'
    }
);
require('./mainAsy/a/b9.js');
