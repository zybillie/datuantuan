$gwx4_XC_31 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_31 || [];
        function gz$gwx4_XC_31_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_31_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_31_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_31_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showSupplyLimitModal']]);
                Z([3, 'cancel']);
                Z([3, 'confirm']);
                Z([3, '取消']);
                Z([3, '去管理']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_31_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_31_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_31 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_31 = true;
        var x = ['./activityAsy/a/y.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_31_1();
            var oBO = _v();
            _(r, oBO);
            if (_oz(z, 0, e, s, gg)) {
                oBO.wxVkey = 1;
                var xCO = _mz(z, 'i', ['overDialog', -1, 'show', -1, 'wxModal', -1, 'bind:cancel', 1, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3], [], e, s, gg);
                _(oBO, xCO);
            }
            oBO.wxXCkey = 1;
            oBO.wxXCkey = 3;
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
                g = '$gwx4_XC_31';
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
    $gwx4_XC_31();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/y.wxml'] = [$gwx4_XC_31, './activityAsy/a/y.wxml'];
} else {
    __wxAppCode__['activityAsy/a/y.wxml'] = $gwx4_XC_31('./activityAsy/a/y.wxml');
}
__wxRoute = 'activityAsy/a/y';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/y.js';
define(
    'activityAsy/a/y.js',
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
        var i = require('../$/ac');
        (0, t.p)({
            b: [i.s],
            p: {
                supplyCntNum: [1, 0],
                cntLimitNum: [1, 0]
            },
            d: {},
            lifetimes: {
                attached() {
                    var { cntLimitNum: t, supplyCntNum: i } = this;
                    console.log('cntLimitNum', t);
                    if (t > 0) {
                        this.s({
                            showSupplyLimitModal: true,
                            supplyCnt: i,
                            cntLimit: t
                        });
                    } else {
                        this.loadRelaCntWithLimit();
                    }
                }
            },
            m: {
                cancel() {
                    this.C();
                    this.t('close');
                },
                confirm() {
                    this.cancel();
                    (0, t.O)({
                        url: t.L.supplyerManage
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/y.js'
    }
);
require('./activityAsy/a/y.js');
