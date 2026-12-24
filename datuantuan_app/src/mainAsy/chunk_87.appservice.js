$gwx3_XC_88 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_88 || [];
        function gz$gwx3_XC_88_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_88_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_88_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_88_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([1, false]);
                Z([3, 'a4c']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'bizToastData']], [3, 'type']],
                    [1, 1]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'bizToastData']], [3, 'conference']],
                    [1, 2]
                ]);
                Z([3, 'wx/8dca']);
                Z([3, 'a4g']);
                Z([3, 'wx/03a8']);
                Z([3, ' a4g adn']);
                Z(z[4]);
                Z([3, 'wx/534f']);
                Z(z[6]);
                Z([3, 'wx/4d6e']);
                Z([3, 'a4g adn']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_88_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_88_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_88 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_88 = true;
        var x = ['./mainAsy/a/k.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_88_1();
            var oL1 = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var lM1 = _n('v');
            _rz(z, lM1, 'class', 2, e, s, gg);
            var aN1 = _v();
            _(lM1, aN1);
            if (_oz(z, 3, e, s, gg)) {
                aN1.wxVkey = 1;
                var tO1 = _v();
                _(aN1, tO1);
                if (_oz(z, 4, e, s, gg)) {
                    tO1.wxVkey = 1;
                    var eP1 = _mz(z, 'a', ['src', 5, 'vClass', 1], [], e, s, gg);
                    _(tO1, eP1);
                } else {
                    tO1.wxVkey = 2;
                    var bQ1 = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
                    _(tO1, bQ1);
                }
                tO1.wxXCkey = 1;
                tO1.wxXCkey = 3;
                tO1.wxXCkey = 3;
            } else {
                aN1.wxVkey = 2;
                var oR1 = _v();
                _(aN1, oR1);
                if (_oz(z, 9, e, s, gg)) {
                    oR1.wxVkey = 1;
                    var xS1 = _mz(z, 'a', ['src', 10, 'vClass', 1], [], e, s, gg);
                    _(oR1, xS1);
                } else {
                    oR1.wxVkey = 2;
                    var oT1 = _mz(z, 'a', ['src', 12, 'vClass', 1], [], e, s, gg);
                    _(oR1, oT1);
                }
                oR1.wxXCkey = 1;
                oR1.wxXCkey = 3;
                oR1.wxXCkey = 3;
            }
            aN1.wxXCkey = 1;
            aN1.wxXCkey = 3;
            aN1.wxXCkey = 3;
            _(oL1, lM1);
            _(r, oL1);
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
                g = '$gwx3_XC_88';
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
    $gwx3_XC_88();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/k.wxml'] = [$gwx3_XC_88, './mainAsy/a/k.wxml'];
} else {
    __wxAppCode__['mainAsy/a/k.wxml'] = $gwx3_XC_88('./mainAsy/a/k.wxml');
}
__wxRoute = 'mainAsy/a/k';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/k.js';
define(
    'mainAsy/a/k.js',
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
            p: {
                bizToastData: [3, {}]
            },
            d: {
                level: 3
            },
            lifetimes: {
                attached() {
                    this.t('onConfirmCommonToast');
                }
            },
            m: {
                handleClose() {
                    this.t('close');
                },
                tM() {
                    this.handleClose();
                    (0, t.O)({
                        url: t.L.summerRankActivity
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/k.js'
    }
);
require('./mainAsy/a/k.js');
