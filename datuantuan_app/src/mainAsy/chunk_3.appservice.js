$gwx3_XC_25 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_25 || [];
        function gz$gwx3_XC_25_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'brandList']]);
                Z([3, 'index']);
                Z([3, 'a5r']);
                Z([[6], [[7], [3, 'item']], [3, 'brandPicture']]);
                Z([3, 'a5s']);
                Z([[6], [[7], [3, 'item']], [3, 'hotSell']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_25 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_25 = true;
        var x = ['./mainAsy/a/3.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_25_1();
            var aZH = _n('c');
            _rz(z, aZH, 'bind:close', 0, e, s, gg);
            var t1H = _v();
            _(aZH, t1H);
            var e2H = function (o4H, b3H, x5H, gg) {
                var f7H = _n('v');
                _rz(z, f7H, 'class', 3, o4H, b3H, gg);
                var h9H = _mz(z, 'a', ['src', 4, 'vClass', 1], [], o4H, b3H, gg);
                _(f7H, h9H);
                var c8H = _v();
                _(f7H, c8H);
                if (_oz(z, 6, o4H, b3H, gg)) {
                    c8H.wxVkey = 1;
                }
                c8H.wxXCkey = 1;
                _(x5H, f7H);
                return x5H;
            };
            t1H.wxXCkey = 4;
            _2z(z, 1, e2H, e, s, gg, t1H, 'item', 'index', 'index');
            _(r, aZH);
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
                g = '$gwx3_XC_25';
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
    $gwx3_XC_25();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/3.wxml'] = [$gwx3_XC_25, './mainAsy/a/3.wxml'];
} else {
    __wxAppCode__['mainAsy/a/3.wxml'] = $gwx3_XC_25('./mainAsy/a/3.wxml');
}
__wxRoute = 'mainAsy/a/3';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/3.js';
define(
    'mainAsy/a/3.js',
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
                bizToastData: [
                    3,
                    {},
                    function (t) {
                        var s = (t && t.dataList) || [];
                        this.s({
                            brandList: s
                                .map((t) => ({
                                    resourceSn: t.resourceSn,
                                    brandPicture: t.brandPicture,
                                    hotSell: t.isMustSell
                                }))
                                .slice(0, 6)
                        });
                    }
                ]
            },
            d: {
                brandList: []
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
                tT() {
                    this.close();
                    (0, t.O)({
                        url: t.L.officeGoodsLibrary
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/3.js'
    }
);
require('./mainAsy/a/3.js');
