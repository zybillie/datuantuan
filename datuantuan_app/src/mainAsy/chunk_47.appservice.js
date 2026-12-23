$gwx3_XC_44 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_44 || [];
        function gz$gwx3_XC_44_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'log']]);
                Z([3, 'vW']);
                Z([3, 'bx6']);
                Z([3, 'shop-cart-wrap']);
                Z([3, 'e_']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/471b']]]);
                Z([3, 'gp']);
                Z(z[6]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/0441']]]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[7], [3, 'skuAmount']],
                        [1, 99]
                    ],
                    [1, '99+'],
                    [[7], [3, 'skuAmount']]
                ]);
                Z([3, 'nl']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_44 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_44 = true;
        var x = ['./mainAsy/a/c0/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_44_1();
            var t3M = _mz(z, 'e', ['useNew', -1, 'log', 0], [], e, s, gg);
            var e4M = _mz(z, 'v', ['bind:tap', 1, 'class', 1], [], e, s, gg);
            var b5M = _n('v');
            _rz(z, b5M, 'class', 3, e, s, gg);
            var o6M = _mz(z, 'g', ['externalClass', 4, 'src', 1], [], e, s, gg);
            _(b5M, o6M);
            var x7M = _n('v');
            _rz(z, x7M, 'class', 6, e, s, gg);
            var o8M = _mz(z, 'g', ['externalClass', 7, 'src', 1], [], e, s, gg);
            _(x7M, o8M);
            var f9M = _mz(z, 'b4', ['content', 9, 'externalClass', 1], [], e, s, gg);
            _(x7M, f9M);
            _(b5M, x7M);
            _(e4M, b5M);
            _(t3M, e4M);
            _(r, t3M);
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
                g = '$gwx3_XC_44';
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
    $gwx3_XC_44();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/c0/a.wxml'] = [$gwx3_XC_44, './mainAsy/a/c0/a.wxml'];
} else {
    __wxAppCode__['mainAsy/a/c0/a.wxml'] = $gwx3_XC_44('./mainAsy/a/c0/a.wxml');
}
__wxRoute = 'mainAsy/a/c0/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/c0/a.js';
define(
    'mainAsy/a/c0/a.js',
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

        var t = require('../../../@babel/runtime/w');
        var e = require('../../../c');
        (0, e.p)({
            p: {
                log: [0, '']
            },
            d: {
                skuAmount: 0
            },
            needRefresh: false,
            isLoading: false,
            created() {
                this.needRefresh = false;
                this.isLoading = false;
            },
            attached() {
                var {
                    biz: { shopCartInfo: s }
                } = e.aR.getState && e.aR.getState();
                this.s(t({}, s));
                e.J.listen('signIn', () => {
                    this.vV();
                });
                e.J.listen(153, () => {
                    this.needRefresh = true;
                });
            },
            pageLifetimes: {
                show() {
                    if (this.needRefresh) {
                        this.needRefresh = false;
                        this.vV();
                    }
                }
            },
            m: {
                vV() {
                    this.isLoading ||
                        ((this.isLoading = true),
                        (0, e.b)({
                            url: '/api/ktt_gateway/shopcart/sku/amount',
                            $s: true,
                            $c: true,
                            $e: true
                        })
                            .then((t) => {
                                var { result: s = {} } = t;
                                this.isLoading = false;
                                var { skuAmount: i = 0 } = s || {};
                                (0, e.b5)(
                                    (0, e.fS)({
                                        skuAmount: i
                                    })
                                );
                                this.s({
                                    skuAmount: i
                                });
                            })
                            .catch(() => {
                                this.isLoading = false;
                            }));
                },
                vW() {
                    this.needRefresh = true;
                    (0, e.O)({
                        url: e.L.shoppingCart
                    });
                    this.$click({
                        page_el_sn: this.log
                    });
                    this.t('toShopCart');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/c0/a.js'
    }
);
require('./mainAsy/a/c0/a.js');
