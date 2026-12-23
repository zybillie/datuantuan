$gwx7_XC_13 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_13 || [];
        function gz$gwx7_XC_13_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([[6], [[7], [3, 'followerInfo']], [3, 'avatar']]);
                Z([3, 'h']);
                Z(z[2]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_13 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_13 = true;
        var x = ['./packageToB/$/cw.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_13_1();
            var c2N = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var h3N = _v();
            _(c2N, h3N);
            if (_oz(z, 2, e, s, gg)) {
                h3N.wxVkey = 1;
                var o4N = _mz(z, 'j', ['externalClass', 3, 'src', 1], [], e, s, gg);
                _(h3N, o4N);
            }
            h3N.wxXCkey = 1;
            h3N.wxXCkey = 3;
            _(r, c2N);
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
                g = '$gwx7_XC_13';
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
    $gwx7_XC_13();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/$/cw.wxml'] = [$gwx7_XC_13, './packageToB/$/cw.wxml'];
} else {
    __wxAppCode__['packageToB/$/cw.wxml'] = $gwx7_XC_13('./packageToB/$/cw.wxml');
}
__wxRoute = 'packageToB/$/cw';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/$/cw.js';
define(
    'packageToB/$/cw.js',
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
            b: [t.s],
            p: {
                initValue: [
                    0,
                    '',
                    function () {
                        this.initValue();
                    }
                ],
                followerInfo: [3, {}]
            },
            d: {
                text: ''
            },
            lifetimes: {
                attached() {
                    this.initValue();
                }
            },
            m: {
                initValue() {
                    var { initValue: t } = this;
                    if (t) {
                        this.s({
                            text: t
                        });
                    }
                },
                close() {
                    this.t('close');
                },
                onConfirm() {
                    var { text: t = '' } = this;
                    this.t('confirm', {
                        value: t.trim()
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/$/cw.js'
    }
);
require('./packageToB/$/cw.js');
