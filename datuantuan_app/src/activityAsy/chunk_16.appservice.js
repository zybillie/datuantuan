$gwx4_XC_8 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_8 || [];
        function gz$gwx4_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_8_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'ak']);
                Z([3, 'inner']);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'pointShareData']], [3, 'role']],
                        [1, 1]
                    ],
                    [1, false],
                    [1, true]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'pointShareData']], [3, 'role']],
                    [1, 1]
                ]);
                Z([[6], [[7], [3, 'POINT_SHARE_LOG']], [3, 'SHARE_POINT_POP_GROUPER']]);
                Z([3, 'lg']);
                Z([[6], [[7], [3, 'POINT_SHARE_LOG']], [3, 'SHARE_POINT_POP_SHARER']]);
                Z(z[5]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_8_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_8 = true;
        var x = ['./activityAsy/a/bd.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_8_1();
            var xUD = _mz(z, 'c', ['bind:close', 0, 'closeType', 1, 'showClose', 1], [], e, s, gg);
            var oVD = _v();
            _(xUD, oVD);
            if (_oz(z, 3, e, s, gg)) {
                oVD.wxVkey = 1;
                var fWD = _mz(z, 'e', ['useNew', -1, 'log', 4, 'observerClass', 1], [], e, s, gg);
                _(oVD, fWD);
            } else {
                oVD.wxVkey = 2;
                var cXD = _mz(z, 'e', ['useNew', -1, 'log', 6, 'observerClass', 1], [], e, s, gg);
                _(oVD, cXD);
            }
            oVD.wxXCkey = 1;
            oVD.wxXCkey = 3;
            oVD.wxXCkey = 3;
            _(r, xUD);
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
                g = '$gwx4_XC_8';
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
    $gwx4_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/bd.wxml'] = [$gwx4_XC_8, './activityAsy/a/bd.wxml'];
} else {
    __wxAppCode__['activityAsy/a/bd.wxml'] = $gwx4_XC_8('./activityAsy/a/bd.wxml');
}
__wxRoute = 'activityAsy/a/bd';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/bd.js';
define(
    'activityAsy/a/bd.js',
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

        var _ = require('../../c');
        var O = {
            SHARE_POINT_POP_GROUPER: 7871773,
            SHARE_POINT_POP_SHARER: 7871377,
            COPY_TEXT_BUTTON: 7871789,
            KNOW_BUTTON: 7871387
        };
        (0, _.p)({
            p: {
                pointShareData: [3]
            },
            d: {
                POINT_SHARE_LOG: O
            },
            m: {
                ak() {
                    this.t('close');
                },
                aj() {
                    var { pointShareData: _ } = this;
                    this.$click({
                        page_el_sn: 1 === _.role ? O.COPY_TEXT_BUTTON : O.KNOW_BUTTON
                    });
                    this.t('confirm');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/bd.js'
    }
);
require('./activityAsy/a/bd.js');
