$gwx3_XC_1 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_1 || [];
        function gz$gwx3_XC_1_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'dd']);
                Z([3, 'wx/dc4d']);
                Z([3, 'gp']);
                Z([[6], [[7], [3, 'bizToastData']], [3, 'liveShowStartTime']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_1 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_1 = true;
        var x = ['./mainAsy/a/1.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_1_1();
            var xC = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var oD = _n('v');
            _rz(z, oD, 'class', 2, e, s, gg);
            var fE = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
            _(oD, fE);
            var cF = _n('ec');
            _rz(z, cF, 'endTime', 5, e, s, gg);
            _(oD, cF);
            _(xC, oD);
            _(r, xC);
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
                g = '$gwx3_XC_1';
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
    $gwx3_XC_1();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/1.wxml'] = [$gwx3_XC_1, './mainAsy/a/1.wxml'];
} else {
    __wxAppCode__['mainAsy/a/1.wxml'] = $gwx3_XC_1('./mainAsy/a/1.wxml');
}
__wxRoute = 'mainAsy/a/1';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/1.js';
define(
    'mainAsy/a/1.js',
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
            lifetimes: {
                attached() {
                    this.t('onConfirmCommonToast');
                }
            },
            d: {},
            m: {
                close() {
                    this.t('close');
                },
                tR() {
                    this.close();
                    var { bizToastData: a } = this;
                    (0, t.O)({
                        url: t.L.liveBroadcastPreview,
                        params: {
                            ktt_show_id: a.kttShowId,
                            live_extra_id: a.externalSourceId
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/1.js'
    }
);
require('./mainAsy/a/1.js');
