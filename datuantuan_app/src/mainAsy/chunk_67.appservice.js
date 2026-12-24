$gwx3_XC_66 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_66 || [];
        function gz$gwx3_XC_66_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_66_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_66_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_66_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'bxl']);
                Z(z[0]);
                Z([3, 'g0']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/751a']]]);
                Z([[6], [[7], [3, 'pullNewDataDialog']], [3, 'detailList']]);
                Z([3, 'index']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'a9k']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_66_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_66_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_66 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_66 = true;
        var x = ['./mainAsy/a/cq/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_66_1();
            var c4S = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var h5S = _n('v');
            _rz(z, h5S, 'class', 2, e, s, gg);
            var o6S = _mz(z, 'v', ['catchtap', 3, 'class', 1], [], e, s, gg);
            var c7S = _n('a');
            _rz(z, c7S, 'src', 5, e, s, gg);
            _(o6S, c7S);
            _(h5S, o6S);
            var o8S = _v();
            _(h5S, o8S);
            var l9S = function (tAT, a0S, eBT, gg) {
                var oDT = _mz(z, 'a', ['src', 8, 'vClass', 1], [], tAT, a0S, gg);
                _(eBT, oDT);
                return eBT;
            };
            o8S.wxXCkey = 4;
            _2z(z, 6, l9S, e, s, gg, o8S, 'item', 'index', 'index');
            _(c4S, h5S);
            _(r, c4S);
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
                g = '$gwx3_XC_66';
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
    $gwx3_XC_66();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cq/a.wxml'] = [$gwx3_XC_66, './mainAsy/a/cq/a.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cq/a.wxml'] = $gwx3_XC_66('./mainAsy/a/cq/a.wxml');
}
__wxRoute = 'mainAsy/a/cq/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/cq/a.js';
define(
    'mainAsy/a/cq/a.js',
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

        var s = require('../../../c');
        (0, s.p)({
            p: {
                show: [2, false],
                pullNewDataDialog: [3, {}]
            },
            lifetimes: {
                attached() {
                    this.t('onConfirmCommonToast');
                }
            },
            m: {
                close() {
                    this.t('close');
                },
                vD() {
                    this.t('close');
                    (0, s.O)({
                        url: s.L.redPacket,
                        params: {
                            obtain: true,
                            from_pull_new_success: 1
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/cq/a.js'
    }
);
require('./mainAsy/a/cq/a.js');
