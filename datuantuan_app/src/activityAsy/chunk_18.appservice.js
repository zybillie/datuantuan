$gwx4_XC_10 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_10 || [];
        function gz$gwx4_XC_10_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_10_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_10_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_10_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_10_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_10_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_10 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_10 = true;
        var x = ['./activityAsy/a/e.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_10_1();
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
                g = '$gwx4_XC_10';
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
    $gwx4_XC_10();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/e.wxml'] = [$gwx4_XC_10, './activityAsy/a/e.wxml'];
} else {
    __wxAppCode__['activityAsy/a/e.wxml'] = $gwx4_XC_10('./activityAsy/a/e.wxml');
}
__wxRoute = 'activityAsy/a/e';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/e.js';
define(
    'activityAsy/a/e.js',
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

        var i = require('../../c');
        var { store: t = {} } = getApp();
        var {
            main: { systemInfo: a }
        } = t.getState && t.getState();
        (0, i.p)({
            p: {
                pointA: [
                    3,
                    {
                        x: 0,
                        y: 0
                    },
                    function (i) {
                        i = i || {};
                        var t = this.pointC || {};
                        if (i.x && t.x) {
                            this.setAnimation();
                        }
                    }
                ],
                pointC: [3, {}]
            },
            d: {
                showBall: false,
                diffVertical: 0,
                diffColumn: 0,
                animateContainer: '',
                animateBall: ''
            },
            lockAnimate: false,
            m: {
                setAnimation() {
                    if (!this.lockAnimate) {
                        this.lockAnimate = true;
                        var { pointA: i, pointC: t } = this;
                        var e = t.x - i.x + 68;
                        var n = t.y - i.y - 8;
                        var { windowHeight: r } = a;
                        if (!(n >= r || n <= 0)) {
                            var o = 'cubic-bezier(.36,-0.38,.97,-0.03)';
                            var c = 1100;
                            if (n >= 500) {
                                c = 2000;
                                o = 'cubic-bezier(.4,-0.29,.97,-0.03)';
                            } else {
                                if (n >= 400) {
                                    (c = 1800), (o = 'cubic-bezier(.38,-0.30,.97,-0.03)');
                                } else {
                                    n >= 300
                                        ? ((c = 1600), (o = 'cubic-bezier(.36,-0.38,.97,-0.03)'))
                                        : n >= 200
                                        ? ((c = 1400), (o = 'cubic-bezier(.3,-0.5,.97,-0.03)'))
                                        : n >= 150
                                        ? ((c = 1200), (o = 'cubic-bezier(.19,-0.7,.97,-0.03)'))
                                        : (o = n >= 100 ? 'cubic-bezier(.21,-1.1,.97,-0.03)' : n >= 50 ? 'cubic-bezier(.12,-1.2,.97,-0.03)' : 'cubic-bezier(.07,-2,.97,-0.03)');
                                }
                            }
                            var s = +(Math.sqrt(Math.pow(i.x - t.x, 2) + Math.pow(i.y - t.y, 2)) / c).toFixed(2);
                            var l = 'transition: transform ' + s + 's ' + o + ';';
                            var m = 'transition: transform ' + s + 's linear;';
                            this.s({
                                showBall: true,
                                animateContainer: m,
                                animateBall: l,
                                diffVertical: e,
                                diffColumn: n
                            });
                        }
                    }
                },
                kA() {
                    this.s({
                        diffVertical: 0,
                        diffColumn: 0,
                        animateContainer: '',
                        animateBall: '',
                        showBall: false
                    });
                    this.lockAnimate = false;
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/e.js'
    }
);
require('./activityAsy/a/e.js');
