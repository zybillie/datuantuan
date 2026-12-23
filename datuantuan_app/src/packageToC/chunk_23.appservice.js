$gwx14_XC_16 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_16 || [];
        function gz$gwx14_XC_16_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_16_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_16_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_16_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'TT']);
                Z([3, 'g4d page-select-index']);
                Z([[7], [3, 'scrollTop']]);
                Z([a, [3, 'height: calc(100vh - '], [[7], [3, 'navBarHeight']], [3, 'px);']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_16_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_16_1;
        }
        function gz$gwx14_XC_16_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_16_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_16_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_16_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '城市选择']);
                Z([3, 'ZF']);
                Z([[7], [3, 'fmtRegionModuleList']]);
                Z([1, false]);
                Z([3, 'ZG']);
                Z([3, 'g4b']);
                Z([3, 'g4c']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/194b']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_16_2);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_16_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_16 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_16 = true;
        var x = ['./packageToC/b/e/a.wxml', './packageToC/pages/localLivingPosSelect/localLivingPosSelect.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_16_1();
            var e09 = _mz(z, 'scroll-view', ['enableBackToTop', -1, 'scrollY', -1, 'bindscroll', 0, 'class', 1, 'scrollTop', 1, 'style', 2], [], e, s, gg);
            var bA0 = _n('slot');
            _(e09, bA0);
            _(r, e09);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_16_2();
            var xC0 = _n('r');
            _rz(z, xC0, 'style', 0, e, s, gg);
            var oD0 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xC0, oD0);
            var fE0 = _mz(z, 'sv', ['bind:choose', 2, 'list', 1, 'vibrated', 2], [], e, s, gg);
            var cF0 = _mz(z, 'v', ['bind:tap', 5, 'class', 1], [], e, s, gg);
            var hG0 = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 7, 'src', 1], [], e, s, gg);
            _(cF0, hG0);
            _(fE0, cF0);
            _(xC0, fE0);
            _(r, xC0);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx14_XC_16';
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
    $gwx14_XC_16();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/b/e/a.wxml'] = [$gwx14_XC_16, './packageToC/b/e/a.wxml'];
} else {
    __wxAppCode__['packageToC/b/e/a.wxml'] = $gwx14_XC_16('./packageToC/b/e/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/localLivingPosSelect/localLivingPosSelect.wxml'] = [$gwx14_XC_16, './packageToC/pages/localLivingPosSelect/localLivingPosSelect.wxml'];
} else {
    __wxAppCode__['packageToC/pages/localLivingPosSelect/localLivingPosSelect.wxml'] = $gwx14_XC_16('./packageToC/pages/localLivingPosSelect/localLivingPosSelect.wxml');
}
__wxRoute = 'packageToC/b/e/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/b/e/a.js';
define(
    'packageToC/b/e/a.js',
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

        var t = require('../../../c');
        require('../../../n/bh/a');
        var e = (0, t.H)();
        (0, t.p)({
            options: {
                pureDataPattern: /^_/
            },
            p: {
                list: [
                    4,
                    [],
                    function (t) {
                        if (0 !== t.length) {
                            var e = this.list.map((t) => t.alpha);
                            this.s(
                                {
                                    alphabet: e,
                                    current: e[0]
                                },
                                () => {
                                    this.TR();
                                }
                            );
                        }
                    }
                ],
                vibrated: [2, true]
            },
            d: {
                windowHeight: 612,
                current: 'A',
                touching: false,
                alphabet: [],
                _tops: [],
                _anchorItemH: 0,
                _anchorItemW: 0,
                _anchorTop: 0,
                _listUpperBound: 0,
                scrollTop: 0,
                navBarHeight: e.navBarHeight
            },
            lifetimes: {
                attached() {
                    this._TQ = (0, t.bX)(this._TQ, 100, {});
                    this._TU = (0, t.bX)(this._TU, 100, {});
                    var { windowHeight: e } = uni.getSystemInfoSync();
                    this.s({
                        windowHeight: e
                    });
                }
            },
            m: {
                choose(e) {
                    var { item: i } = (0, t.g)(e);
                    this.t('choose', {
                        item: i
                    });
                },
                TP(t) {
                    this._TQ(t);
                },
                _TQ(e) {
                    var i = this;
                    var a = e.changedTouches[0].clientY;
                    var h = Math.floor((a - i._anchorTop) / i._anchorItemH);
                    var o = i.alphabet.length - 1;
                    if (h > o) {
                        h = o;
                    } else {
                        if (h < 0) {
                            h = 0;
                        }
                    }
                    var r = i.alphabet[h];
                    this.s({
                        current: r,
                        intoView: r,
                        touching: true,
                        scrollTop: i._tops[h] + 2
                    });
                    if (i.vibrated) {
                        t.w.vibrateShort({
                            type: 'light'
                        });
                    }
                },
                TR() {
                    var t = this;
                    var i = uni.createSelectorQuery().in(this);
                    i.selectAll('.index_list_item')
                        .boundingClientRect((i) => {
                            var a = i;
                            t._tops = a.map((t) => t.top - e.navBarHeight);
                        })
                        .exec();
                    i.select('.anchor-list')
                        .boundingClientRect((e) => {
                            t._anchorItemH = e.height / t.alphabet.length;
                            t._anchorItemW = e.width;
                            t._anchorTop = e.top;
                        })
                        .exec();
                    i.select('.page-select-index').boundingClientRect((e) => {
                        t._listUpperBound = e.top;
                    });
                },
                TS() {
                    setTimeout(() => {
                        this.s({
                            touching: false
                        });
                    }, 150);
                },
                TT(t) {
                    this._TU(t);
                },
                _TU(t) {
                    var { _tops: e, alphabet: i } = this;
                    var a = t.detail.scrollTop;
                    var h = '';
                    if (a < e[0]) {
                        h = i[0];
                    } else {
                        for (var o = 0, r = e.length; o < r - 1; o++) {
                            if (a >= e[o] && a < e[o + 1]) {
                                h = i[o];
                            }
                        }
                    }
                    h || (h = i[i.length - 1]);
                    this.s({
                        current: h
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/b/e/a.js'
    }
);
require('./packageToC/b/e/a.js');
__wxRoute = 'packageToC/pages/localLivingPosSelect/localLivingPosSelect';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/localLivingPosSelect/localLivingPosSelect.js';
define(
    'packageToC/pages/localLivingPosSelect/localLivingPosSelect.js',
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

        var e = require('../../../@babel/runtime/w');
        var i = require('../../../c');
        var r = require('../../c');
        require('../../../n/bh/a');
        var t = 321;
        (0, i.f_)({
            pageProperties: r.U,
            behaviors: [],
            initProperties: {
                cityId: -1
            },
            data: {
                fmtRegionModuleList: [],
                regionName: ''
            },
            methods: {
                onSign() {
                    this.initQuery();
                    this.ZE();
                },
                initQuery() {
                    var { city_id: e = t, city_name: i = '上海市' } = this.$query;
                    this.cityId = +e;
                    this.s({
                        regionName: i
                    });
                },
                ZE: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(that.$baseRequest(e({}, r.V)), function (e) {
                        var { result: { regionModuleList: i = [] } = {}, success: r } = e;
                        if (r) {
                            that.s({
                                fmtRegionModuleList: i.map((e) => {
                                    var { alpha: i = '', regionList: r = [] } = e;
                                    return {
                                        alpha: i,
                                        subItems: r.map((e) => {
                                            var { regionName: i = '', regionId: r = -1 } = e;
                                            return {
                                                name: i,
                                                regionId: r
                                            };
                                        })
                                    };
                                })
                            });
                        }
                    });
                }),
                ZF(r) {
                    var { item: t } = (0, i.g)(r);
                    i.J.triggerOnce(341, e({}, t));
                    (0, i.dy)();
                },
                ZG() {
                    i.J.triggerOnce(341, {
                        regionId: this.cityId,
                        name: this.regionName
                    });
                    (0, i.dy)();
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/localLivingPosSelect/localLivingPosSelect.js'
    }
);
require('./packageToC/pages/localLivingPosSelect/localLivingPosSelect.js');
