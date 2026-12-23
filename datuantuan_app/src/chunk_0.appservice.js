$gwx_XC_0 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_0 || [];
        function gz$gwx_XC_0_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'displayBanners']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'displayBanners']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([
                    a,
                    [3, 'lv external-class '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isInHeader']],
                        [1, 'lw'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isInHeader']],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [1, 'margin-top: '],
                            [
                                [2, '?:'],
                                [
                                    [2, '>'],
                                    [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']],
                                    [1, 168]
                                ],
                                [1, 0],
                                [
                                    [2, '-'],
                                    [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']],
                                    [1, 168]
                                ]
                            ]
                        ],
                        [1, 'rpx']
                    ],
                    [1, '']
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'displayBanners']], [3, 'length']],
                    [1, 1]
                ]);
                Z([[7], [3, 'autoPlay']]);
                Z([3, 'handleChange']);
                Z([a, [3, 'e7 '], z[1][2]]);
                Z([1, false]);
                Z([[7], [3, 'displayBanners']]);
                Z([3, 'index']);
                Z([[9], [[9], [[8], 'displayBanners', [[7], [3, 'displayBanners']]], [[8], 'index', [[7], [3, 'index']]]], [[8], 'isInHeader', [[7], [3, 'isInHeader']]]]);
                Z([3, 'swiperItem']);
                Z([[9], [[9], [[8], 'displayBanners', [[7], [3, 'displayBanners']]], [[8], 'index', [1, 0]]], [[8], 'isInHeader', [[7], [3, 'isInHeader']]]]);
                Z(z[11]);
                Z(z[11]);
                Z([3, 'lT']);
                Z([[6], [[6], [[7], [3, 'displayBanners']], [[7], [3, 'index']]], [3, 'id']]);
                Z([[7], [3, 'index']]);
                Z([[6], [[6], [[7], [3, 'displayBanners']], [[7], [3, 'index']]], [3, 'canClose']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_0 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_0 = true;
        var x = ['./d/a/a.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['swiperItem'] = function (e, s, r, gg) {
            var z = gz$gwx_XC_0_1();
            var b = x[0] + ':swiperItem';
            r.wxVkey = b;
            gg.f = $gdc(f_['./d/a/a.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 15, 'data-banner-id', 1, 'data-idx', 2], [], e, s, gg);
                var xC = _v();
                _(oB, xC);
                if (_oz(z, 18, e, s, gg)) {
                    xC.wxVkey = 1;
                }
                xC.wxXCkey = 1;
                _(r, oB);
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx_XC_0_1();
            var cW = _v();
            _(r, cW);
            if (_oz(z, 0, e, s, gg)) {
                cW.wxVkey = 1;
                var oX = _mz(z, 'v', ['class', 1, 'style', 1], [], e, s, gg);
                var lY = _v();
                _(oX, lY);
                if (_oz(z, 3, e, s, gg)) {
                    lY.wxVkey = 1;
                    var aZ = _mz(z, 'swiper', ['circular', -1, 'autoplay', 4, 'bindchange', 1, 'class', 2, 'indicatorDots', 3], [], e, s, gg);
                    var t1 = _v();
                    _(aZ, t1);
                    var e2 = function (o4, b3, x5, gg) {
                        var f7 = _v();
                        _(x5, f7);
                        var c8 = _oz(z, 11, o4, b3, gg);
                        var h9 = _gd(x[0], c8, e_, d_);
                        if (h9) {
                            var o0 = _1z(z, 10, o4, b3, gg) || {};
                            var cur_globalf = gg.f;
                            f7.wxXCkey = 3;
                            h9(o0, o0, f7, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(c8, x[0], 1, 490);
                        }
                        return x5;
                    };
                    t1.wxXCkey = 2;
                    _2z(z, 8, e2, e, s, gg, t1, 'item', 'index', 'index');
                    _(lY, aZ);
                } else {
                    lY.wxVkey = 2;
                    var cAB = _v();
                    _(lY, cAB);
                    var oBB = _oz(z, 13, e, s, gg);
                    var lCB = _gd(x[0], oBB, e_, d_);
                    if (lCB) {
                        var aDB = _1z(z, 12, e, s, gg) || {};
                        var cur_globalf = gg.f;
                        cAB.wxXCkey = 3;
                        lCB(aDB, aDB, cAB, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(oBB, x[0], 1, 753);
                    }
                }
                lY.wxXCkey = 1;
                _(cW, oX);
            }
            cW.wxXCkey = 1;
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
                g = '$gwx_XC_0';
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
    $gwx_XC_0();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['d/a/a.wxml'] = [$gwx_XC_0, './d/a/a.wxml'];
} else {
    __wxAppCode__['d/a/a.wxml'] = $gwx_XC_0('./d/a/a.wxml');
}
__wxRoute = 'd/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'd/a/a.js';
define(
    'd/a/a.js',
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

        var e = require('../../@babel/runtime/a');
        var a = require('../../c');
        require('../../n/bh/a');
        var r = e(e({}, +a.bA.page_sn, a.bC.activityBanner), +a.bD.page_sn, 3584168);
        (0, a.p)({
            b: [a.Z],
            externalClasses: ['external-class'],
            p: {
                displayBanners: [
                    4,
                    [],
                    function () {
                        this.reset();
                    }
                ],
                isInHeader: [2, false]
            },
            d: {
                current: 0,
                autoPlay: true
            },
            pageLifetimes: {
                show() {
                    this.s({
                        autoPlay: false
                    });
                },
                hide() {
                    this.s({
                        autoPlay: false
                    });
                }
            },
            closedBannerIds: [],
            m: {
                lT(e) {
                    var n;
                    var { bannerId: s, idx: i } = (0, a.g)(e);
                    var t = +((null === (n = this.$currentPage) || void 0 === n ? void 0 : n.pageProperties.page_sn) || a.bA.page_sn);
                    this.$impr({
                        page_el_sn: r[t],
                        extParams: {
                            banner_id: s,
                            bidx: i
                        }
                    });
                },
                lU(e) {
                    var n;
                    var { bannerInfo: s, idx: i } = (0, a.g)(e);
                    var t = +((null === (n = this.$currentPage) || void 0 === n ? void 0 : n.pageProperties.page_sn) || a.bA.page_sn);
                    this.$click({
                        page_el_sn: r[t],
                        extParams: {
                            banner_id: s.id,
                            bidx: i
                        }
                    });
                    if (s && s.jumpUrl && 0 === s.jumpUrl.indexOf('/')) {
                        if (uni.canIUse('showRedPackage')) {
                            var l = (0, a.bB)(s.jumpUrl).rp_url || '';
                            if (l) {
                                return void uni.showRedPackage({
                                    url: l
                                });
                            }
                        }
                        (0, a.O)({
                            url: s.jumpUrl
                        });
                    }
                },
                reset() {
                    var { displayBanners: e, current: a } = this;
                    this.s({
                        displayBanners: e,
                        current: a > e.length - 1 ? 0 : a,
                        autoPlay: (null == e ? void 0 : e.length) > 1
                    });
                },
                handleChange(e) {
                    var { current: r } = (0, a.g)(e);
                    this.s({
                        current: r
                    });
                },
                lV(e) {
                    var { bannerId: r } = (0, a.g)(e);
                    a.J.trigger(326, r);
                    var n = (0, a.aF)(() => JSON.parse(a.w.getStorageSync('103')), []);
                    a.w.setStorageSync('103', JSON.stringify(n.concat([r])));
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'd/a/a.js'
    }
);
require('./d/a/a.js');
