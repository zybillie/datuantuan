$gwx3_XC_45 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_45 || [];
        function gz$gwx3_XC_45_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'onClose']);
                Z([3, 'inner']);
                Z([[7], [3, 'displayImages']]);
                Z([3, 'index']);
                Z([3, 'bx9']);
                Z([3, 'aspectFit']);
                Z([[7], [3, 'item']]);
                Z([3, 'bx_']);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[7], [3, 'extraCount']],
                        [1, 0]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [
                            [2, '-'],
                            [[6], [[7], [3, 'displayImages']], [3, 'length']],
                            [1, 1]
                        ]
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_45 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_45 = true;
        var x = ['./mainAsy/a/c1/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_45_1();
            var hAN = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var oBN = _v();
            _(hAN, oBN);
            var cCN = function (lEN, oDN, aFN, gg) {
                var eHN = _n('v');
                _rz(z, eHN, 'class', 4, lEN, oDN, gg);
                var oJN = _mz(z, 'a', ['mode', 5, 'src', 1, 'vClass', 2], [], lEN, oDN, gg);
                _(eHN, oJN);
                var bIN = _v();
                _(eHN, bIN);
                if (_oz(z, 8, lEN, oDN, gg)) {
                    bIN.wxVkey = 1;
                }
                bIN.wxXCkey = 1;
                _(aFN, eHN);
                return aFN;
            };
            oBN.wxXCkey = 4;
            _2z(z, 2, cCN, e, s, gg, oBN, 'item', 'index', 'index');
            _(r, hAN);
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
                g = '$gwx3_XC_45';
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
    $gwx3_XC_45();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/c1/a.wxml'] = [$gwx3_XC_45, './mainAsy/a/c1/a.wxml'];
} else {
    __wxAppCode__['mainAsy/a/c1/a.wxml'] = $gwx3_XC_45('./mainAsy/a/c1/a.wxml');
}
__wxRoute = 'mainAsy/a/c1/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/c1/a.js';
define(
    'mainAsy/a/c1/a.js',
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

        var e = require('../../../c');
        (0, e.p)({
            p: {
                bizToastData: [
                    3,
                    {},
                    function (e) {
                        this.vX(e || {});
                    }
                ]
            },
            d: {
                title: '',
                desc: '',
                displayImages: [],
                extraCount: 0
            },
            lifetimes: {
                attached() {
                    this.t('onConfirmCommonToast');
                }
            },
            m: {
                vX(e) {
                    var { reopenEntryItems: t = [], reopenResourceCount: o = 0 } = e;
                    var s = t || [];
                    var r = o || s.length;
                    var a = r > 3;
                    var i = s.slice(0, a ? 3 : r);
                    var n = i
                        .map((e) => {
                            var { resourceName: t } = e;
                            return t;
                        })
                        .filter(Boolean);
                    var l = r > 1 ? n.join('、') + (a ? '等' : '') + r + '个品牌' : '';
                    this.s({
                        title: 1 === r && n[0] ? n[0] + '品牌团可重新开团了' : r + '个品牌团可重新开团了',
                        desc: (l || '品牌') + '上线新活动，原团购已过期，您可去重新开团',
                        displayImages: i
                            .map((e) => {
                                var { image: t } = e;
                                return t;
                            })
                            .filter(Boolean),
                        extraCount: a ? r - 3 : 0
                    });
                },
                onClose() {
                    this.t('close');
                },
                onConfirm() {
                    (0, e.O)({
                        url: e.L.supplyReopenBrandList
                    });
                    this.t('close');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/c1/a.js'
    }
);
require('./mainAsy/a/c1/a.js');
