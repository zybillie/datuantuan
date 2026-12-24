$gwx14_XC_8 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_8 || [];
        function gz$gwx14_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'sk']);
                Z([[7], [3, 'enableFlex']]);
                Z([3, 'tabs']);
                Z([[7], [3, 'scrollLeft']]);
                Z([[7], [3, 'scrollTop']]);
                Z([[7], [3, 'scrollWithAnimation']]);
                Z([[7], [3, 'scrollX']]);
                Z([[7], [3, 'scrollY']]);
                Z([
                    [2, '+'],
                    [
                        [2, '?:'],
                        [[7], [3, 'enableFlex']],
                        [1, 'display: flex;'],
                        [1, '']
                    ],
                    [[7], [3, 'wrapStyle']]
                ]);
                Z([1, false]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1;
        }
        function gz$gwx14_XC_8_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'tl']);
                Z([3, 'tab-item-wrap']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_2);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_2;
        }
        function gz$gwx14_XC_8_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'disableScroll']);
                Z([3, 'b0c']);
                Z([3, 'Mb']);
                Z([3, 'Ma']);
                Z([
                    [2, '+'],
                    [
                        [2, '-'],
                        [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']]
                    ],
                    [[7], [3, 'rootTopDiff']]
                ]);
                Z([
                    a,
                    [3, 'eet '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showDistrictSelect']],
                        [1, 'gzd'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'subTabList']], [3, 'length']],
                        [1, 1]
                    ],
                    [1, 'padding-bottom: 24rpx'],
                    [1, '']
                ]);
                Z([[7], [3, 'showDistrictSelect']]);
                Z([3, 'ui']);
                Z([
                    a,
                    [3, 'axq '],
                    [
                        [2, '?:'],
                        [[7], [3, 'districtId']],
                        [1, 'gze'],
                        [1, '']
                    ]
                ]);
                Z([3, 'wx/2c4f']);
                Z([
                    a,
                    [3, 'c9o '],
                    [
                        [2, '?:'],
                        [[7], [3, 'regionsSelectVisible']],
                        [1, 'zt'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'reCalcDomInfoTrigger']]);
                Z([3, 'flex:1; width: 1px;']);
                Z([3, 'height: 60rpx;']);
                Z([
                    [2, '!'],
                    [[7], [3, 'showDistrictSelect']]
                ]);
                Z([[7], [3, 'fmtTabs']]);
                Z([3, 'categoryId']);
                Z([[6], [[7], [3, 'item']], [3, 'categoryId']]);
                Z([3, 'changeTab']);
                Z([
                    a,
                    [3, '__tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'selectIdx']],
                            [[7], [3, 'index']]
                        ],
                        [1, 'h7'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '+'],
                    [1, 'tab'],
                    [[6], [[7], [3, 'item']], [3, 'categoryId']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'iconForSelectedStatus']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'selectIdx']],
                        [[7], [3, 'index']]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'iconForSelectedStatus']],
                    [[6], [[7], [3, 'item']], [3, 'iconForUnSelectedStatus']]
                ]);
                Z([3, 'gp']);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'subTabList']], [3, 'length']],
                        [1, 1]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isHelpSeller']]
                    ]
                ]);
                Z([[7], [3, 'regionsSelectVisible']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_3);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_3;
        }
        function gz$gwx14_XC_8_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_4 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'gzn']);
                Z([[7], [3, 'autoplay']]);
                Z([3, 'handleSwiperChange']);
                Z([3, 'gzo']);
                Z([[7], [3, 'current']]);
                Z([[7], [3, 'interval']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'resourceList']], [3, 'length']],
                        [1, 1]
                    ],
                    [1, ''],
                    [1, 'height: 324rpx;']
                ]);
                Z([3, 'idx']);
                Z([3, 'reItem']);
                Z([[7], [3, 'resourceList']]);
                Z([3, '*this']);
                Z([3, 'more']);
                Z([3, 'gzp']);
                Z([[6], [[7], [3, 'reItem']], [3, 'resourceSn']]);
                Z([a, [3, 'background-image: url('], [[6], [[7], [3, 'reItem']], [3, 'entranceImageUrl']], [3, '); '], z[6]]);
                Z([[6], [[7], [3, 'reItem']], [3, 'topGoodsList']]);
                Z([3, 'goToLocalLivingActivity']);
                Z([3, 'item']);
                Z([[7], [3, 'index']]);
                Z([3, 's7']);
                Z([3, 'aspectFill']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'imageList']], [1, 0]]);
                Z([3, 'left']);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'b']
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'c']
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'resourceList']], [3, 'length']],
                    [1, 1]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_4);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_4;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_8 = true;
        var x = ['./packageToC/$/eq.wxml', './packageToC/$/mx.wxml', './packageToC/b/g/a.wxml', './packageToC/b/i/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_8_1();
            var oDO = _mz(
                z,
                'scroll-view',
                ['bindscroll', 0, 'enableFlex', 1, 'id', 1, 'scrollLeft', 2, 'scrollTop', 3, 'scrollWithAnimation', 4, 'scrollX', 5, 'scrollY', 6, 'style', 7, 'throttle', 8],
                [],
                e,
                s,
                gg
            );
            var fEO = _n('slot');
            _(oDO, fEO);
            _(r, oDO);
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
            var z = gz$gwx14_XC_8_2();
            var hGO = _mz(z, 'v', ['bind:tap', 0, 'id', 1], [], e, s, gg);
            var oHO = _n('slot');
            _(hGO, oHO);
            _(r, hGO);
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[2]] = {};
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_8_3();
            var oJO = _mz(z, 'v', ['catch:touchmove', 0, 'class', 1], [], e, s, gg);
            var tMO = _mz(z, 'e', ['longObserver', -1, 'bind:onEnter', 2, 'bind:onLeave', 1, 'rootTop', 2], [], e, s, gg);
            _(oJO, tMO);
            var eNO = _mz(z, 'v', ['class', 5, 'style', 1], [], e, s, gg);
            var bOO = _v();
            _(eNO, bOO);
            if (_oz(z, 7, e, s, gg)) {
                bOO.wxVkey = 1;
                var oPO = _mz(z, 'v', ['bind:tap', 8, 'class', 1], [], e, s, gg);
                var xQO = _mz(z, 'a', ['src', 10, 'vClass', 1], [], e, s, gg);
                _(oPO, xQO);
                _(bOO, oPO);
            }
            var oRO = _mz(z, 'do', ['enableFlex', -1, 'scrollWithAnimation', -1, 'scrollXAnchor', -1, 'reCalcDomInfoTrigger', 12, 'style', 1, 'wrapStyle', 2], [], e, s, gg);
            var fSO = _v();
            _(oRO, fSO);
            if (_oz(z, 15, e, s, gg)) {
                fSO.wxVkey = 1;
            }
            var cTO = _v();
            _(oRO, cTO);
            var hUO = function (cWO, oVO, oXO, gg) {
                var aZO = _n('kt');
                _rz(z, aZO, 'key', 18, cWO, oVO, gg);
                var t1O = _mz(z, 'v', ['bind:tap', 19, 'class', 1, 'data-idx', 2, 'id', 3], [], cWO, oVO, gg);
                var e2O = _v();
                _(t1O, e2O);
                if (_oz(z, 23, cWO, oVO, gg)) {
                    e2O.wxVkey = 1;
                    var b3O = _mz(z, 'a', ['src', 24, 'vClass', 1], [], cWO, oVO, gg);
                    _(e2O, b3O);
                }
                e2O.wxXCkey = 1;
                e2O.wxXCkey = 3;
                _(aZO, t1O);
                _(oXO, aZO);
                return oXO;
            };
            cTO.wxXCkey = 4;
            _2z(z, 16, hUO, e, s, gg, cTO, 'item', 'index', 'categoryId');
            fSO.wxXCkey = 1;
            _(eNO, oRO);
            bOO.wxXCkey = 1;
            bOO.wxXCkey = 3;
            _(oJO, eNO);
            var lKO = _v();
            _(oJO, lKO);
            if (_oz(z, 26, e, s, gg)) {
                lKO.wxVkey = 1;
            }
            var aLO = _v();
            _(oJO, aLO);
            if (_oz(z, 27, e, s, gg)) {
                aLO.wxVkey = 1;
            }
            lKO.wxXCkey = 1;
            aLO.wxXCkey = 1;
            _(r, oJO);
            return r;
        };
        e_[x[2]] = {
            f: m2,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[3]] = {};
        var m3 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_8_4();
            var x5O = _n('v');
            _rz(z, x5O, 'class', 0, e, s, gg);
            var f7O = _mz(z, 'swiper', ['circular', -1, 'autoplay', 1, 'bindanimationfinish', 1, 'class', 2, 'current', 3, 'interval', 4, 'style', 5], [], e, s, gg);
            var c8O = _v();
            _(f7O, c8O);
            var h9O = function (cAP, o0O, oBP, gg) {
                var aDP = _mz(z, 'v', ['bind:tap', 11, 'class', 1, 'data-resource-sn', 2, 'style', 3], [], cAP, o0O, gg);
                var tEP = _v();
                _(aDP, tEP);
                var eFP = function (oHP, bGP, xIP, gg) {
                    var fKP = _mz(z, 'v', ['bind:tap', 16, 'class', 1, 'data-idx', 2], [], oHP, bGP, gg);
                    var cLP = _n('j');
                    var hMP = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 19, 'mode', 1, 'src', 2], [], oHP, bGP, gg);
                    _(cLP, hMP);
                    _(fKP, cLP);
                    var oNP = _n('v');
                    _rz(z, oNP, 'class', 22, oHP, bGP, gg);
                    var cOP = _v();
                    _(oNP, cOP);
                    if (_oz(z, 23, oHP, bGP, gg)) {
                        cOP.wxVkey = 1;
                    }
                    var oPP = _v();
                    _(oNP, oPP);
                    if (_oz(z, 24, oHP, bGP, gg)) {
                        oPP.wxVkey = 1;
                    }
                    cOP.wxXCkey = 1;
                    oPP.wxXCkey = 1;
                    _(fKP, oNP);
                    _(xIP, fKP);
                    return xIP;
                };
                tEP.wxXCkey = 4;
                _2z(z, 15, eFP, cAP, o0O, gg, tEP, 'item', 'index', '');
                _(oBP, aDP);
                return oBP;
            };
            c8O.wxXCkey = 4;
            _2z(z, 9, h9O, e, s, gg, c8O, 'reItem', 'idx', '*this');
            _(x5O, f7O);
            var o6O = _v();
            _(x5O, o6O);
            if (_oz(z, 25, e, s, gg)) {
                o6O.wxVkey = 1;
            }
            o6O.wxXCkey = 1;
            _(r, x5O);
            return r;
        };
        e_[x[3]] = {
            f: m3,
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
                g = '$gwx14_XC_8';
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
    $gwx14_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/eq.wxml'] = [$gwx14_XC_8, './packageToC/$/eq.wxml'];
} else {
    __wxAppCode__['packageToC/$/eq.wxml'] = $gwx14_XC_8('./packageToC/$/eq.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/mx.wxml'] = [$gwx14_XC_8, './packageToC/$/mx.wxml'];
} else {
    __wxAppCode__['packageToC/$/mx.wxml'] = $gwx14_XC_8('./packageToC/$/mx.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/b/g/a.wxml'] = [$gwx14_XC_8, './packageToC/b/g/a.wxml'];
} else {
    __wxAppCode__['packageToC/b/g/a.wxml'] = $gwx14_XC_8('./packageToC/b/g/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/b/i/a.wxml'] = [$gwx14_XC_8, './packageToC/b/i/a.wxml'];
} else {
    __wxAppCode__['packageToC/b/i/a.wxml'] = $gwx14_XC_8('./packageToC/b/i/a.wxml');
}
__wxRoute = 'packageToC/$/eq';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/$/eq.js';
define(
    'packageToC/$/eq.js',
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

        var t = require('../../@babel/runtime/w');
        var e = require('../../c');
        var r = {
            width: {
                tabsWrapKey: 'tabsWrapWidth',
                scrollKey: 'scrollLeft',
                lastTabsKey: 'lastTabsHeight'
            },
            height: {
                tabsWrapKey: 'tabsWrapHeight',
                scrollKey: 'scrollTop',
                lastTabsKey: 'lastTabsWidth'
            }
        };
        (0, e.p)({
            relations: {
                mx: {
                    type: 'child',
                    linked: function (t) {
                        if ('function' == typeof (null == t ? void 0 : t.getSelfTabRect)) {
                            this.tk(t);
                        }
                    }
                }
            },
            p: {
                scrollXAnchor: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this.s({
                                scrollX: true
                            });
                        }
                    }
                ],
                scrollYAnchor: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this.s({
                                scrollY: true
                            });
                        }
                    }
                ],
                anchorDelta: [1, 0],
                wrapStyle: [0, ''],
                enableFlex: [2, false],
                scrollX: [2, false],
                scrollY: [2, false],
                scrollWithAnimation: [2, false],
                reCalcDomInfoTrigger: [
                    2,
                    false,
                    (0, e._)(function (t, r) {
                        var that = this;
                        return (0, e.D)(function () {
                            if (t !== r) {
                                if (that.tabsRect) {
                                    var { width: l, height: o } = that.tabsRect;
                                    that.lastTabsWidth = l;
                                    that.lastTabsHeight = o;
                                }
                                return (0, e.f)(that.ti(), function (t) {
                                    that.tabsRect = t;
                                    that.tabsWrapWidth = 0;
                                    that.tabsWrapHeight = 0;
                                    var r = (that.getRelationNodes('./tabItem/tabItem') || []).map((t) => that.tk(t));
                                    return (0, e.f)(Promise.all(r), function () {
                                        if (that.curSelectKey) {
                                            that.tabScroll(that.curSelectKey);
                                        }
                                    });
                                });
                            }
                        });
                    })
                ]
            },
            d: {
                scrollLeft: 0,
                scrollTop: 0
            },
            scrollTop: 0,
            scrollLeft: 0,
            domInfoMap: {},
            tabsRect: void 0,
            lastTabsWidth: 0,
            lastTabsHeight: 0,
            tabsWrapWidth: 0,
            tabsWrapHeight: 0,
            curSelectKey: '',
            lifetimes: {
                attached() {
                    this.domInfoMap = {};
                    this.scrollTop = 0;
                    this.scrollLeft = 0;
                    this.sk = (0, e.bV)(this.sk, 200);
                }
            },
            m: {
                tabScroll: (0, e._)(function (t) {
                    var r = false;
                    var that = this;
                    var { anchorDelta: l, scrollXAnchor: o, scrollYAnchor: i } = that;
                    if (o || i) {
                        return (0, e.d)(
                            function () {
                                if (that.domInfoMap && that.domInfoMap[t]) {
                                    var { left: a, top: c, width: n, height: f } = that.domInfoMap[t];
                                    return (0, e.d)(
                                        function () {
                                            if (!that.tabsRect) {
                                                return (0, e.f)(that.ti(), function (t) {
                                                    that.tabsRect = t;
                                                });
                                            }
                                        },
                                        function () {
                                            if (that.tabsRect) {
                                                var { top: t, left: h, width: u, height: b } = that.tabsRect;
                                                var p = {};
                                                if (o) {
                                                    p.scrollLeft = a - h + n / 2 - u / 2 + l;
                                                }
                                                if (i) {
                                                    p.scrollTop = c - t + f / 2 - b / 2 + l;
                                                }
                                                (0, e.aE)(p) || that.s(p);
                                            } else {
                                                r = true;
                                            }
                                        }
                                    );
                                }
                            },
                            function (e) {
                                if (r) {
                                    return e;
                                }
                                that.curSelectKey = t;
                            }
                        );
                    }
                }),
                ti() {
                    return new Promise((t) => {
                        uni.createSelectorQuery()
                            .in(this)
                            .select('#tabs')
                            .boundingClientRect((e) => {
                                e ? t(e) : t();
                            })
                            .exec();
                    });
                },
                tj: (0, e._)(function (t) {
                    var that = this;
                    var l = that[r[t].scrollKey];
                    return that.tabsRect
                        ? (0, e.d)(
                              function () {
                                  if (that.tabsRect[t] > that[r[t].lastTabsKey]) {
                                      var o = r[t].tabsWrapKey;
                                      return (0, e.d)(
                                          function () {
                                              if (!that[o]) {
                                                  return (0, e.f)(
                                                      (0, e.eW)({
                                                          $this: that,
                                                          selector: '#tabs-wrap',
                                                          field: t
                                                      }),
                                                      function (t) {
                                                          that[o] = t;
                                                      }
                                                  );
                                              }
                                          },
                                          function () {
                                              var e = that[o] - that.tabsRect[t];
                                              if (that[r[t].scrollKey] > e) {
                                                  l = e;
                                              }
                                          }
                                      );
                                  }
                              },
                              function () {
                                  return l;
                              }
                          )
                        : l;
                }),
                tk(r) {
                    var that = this;
                    return new Promise(
                        (0, e._)(function (l) {
                            return (0, e.f)(r.getSelfTabRect(), function (r) {
                                var { key: o, left: i, top: a } = r;
                                return (0, e.f)(that.tj('width'), function (c) {
                                    return (0, e.f)(that.tj('height'), function (e) {
                                        that.domInfoMap[o] = t(
                                            t({}, r),
                                            {},
                                            {
                                                left: i + c,
                                                top: a + e
                                            }
                                        );
                                        l('done');
                                    });
                                });
                            });
                        })
                    );
                },
                sk(t) {
                    var { scrollTop: r, scrollLeft: s } = (0, e.g)(t);
                    this.scrollTop = r;
                    this.scrollLeft = s;
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/$/eq.js'
    }
);
require('./packageToC/$/eq.js');
__wxRoute = 'packageToC/$/mx';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/$/mx.js';
define(
    'packageToC/$/mx.js',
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

        var e = require('../../@babel/runtime/w');
        (0, require('../../c').p)({
            relations: {
                eq: {
                    type: 'parent'
                }
            },
            p: {
                key: [0, '']
            },
            d: {},
            lifetimes: {
                attached() {}
            },
            m: {
                getSelfTabRect() {
                    return new Promise((t) => {
                        uni.createSelectorQuery()
                            .in(this)
                            .select('#tab-item-wrap')
                            .boundingClientRect((r) => {
                                if (r) {
                                    t(
                                        e(
                                            {
                                                key: this.key
                                            },
                                            r
                                        )
                                    );
                                }
                            })
                            .exec();
                    });
                },
                tl() {
                    (this.getRelationNodes('eq') || []).forEach((e) => {
                        e.tabScroll(this.key);
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/$/mx.js'
    }
);
require('./packageToC/$/mx.js');
__wxRoute = 'packageToC/b/g/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/b/g/a.js';
define(
    'packageToC/b/g/a.js',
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
        var i = require('../../../c');
        var a = require('../../c');
        var e = require('../../$/ke');
        var n = '全城';
        var o = 25;
        var r = 321;
        (0, i.p)({
            b: [i.Z],
            p: {
                isHelpSeller: [2, false],
                rootTopDiff: [1, 0],
                showDistrictSelect: [2, true]
            },
            d: {
                fmtTabs: [],
                selectIdx: 0,
                curAddress: {},
                provinces: [],
                cities: [],
                districts: [],
                regionsSelectVisible: false,
                locationText: n,
                cityId: '',
                reCalcDomInfoTrigger: false,
                sticky: false,
                subTabIdx: 0,
                districtId: '',
                cityName: '上海市',
                subTabList: [],
                activeScrollViewEleId: ''
            },
            regionsDatas: [],
            hideDistrictLock: false,
            inputData: {},
            positionCityId: r,
            positionLocationId: '',
            needShowBg: false,
            lifetimes: {
                detached() {
                    i.J.cancel(341);
                }
            },
            m: {
                initData: (0, i._)(function () {
                    var t;
                    var that = this;
                    that.inputData = {};
                    return (0, i.f)(Promise.all([that.YF(), that.YE()]), function () {
                        return (0, i.f)(that.YH(), function () {
                            return (0, i.f)(
                                i.dH.getRegionsData().catch((t) => {
                                    that.$error({
                                        e: t,
                                        msg: 'initStatus getRegionsData fail'
                                    });
                                }),
                                function () {
                                    that.regionsDatas = i.dH.getRegions();
                                    that.regionsDatas ||
                                        that.$showToast({
                                            title: '获取地址失败，请稍后重试',
                                            icon: 'none'
                                        });
                                    var { cityId: e, cityName: n, subTabList: o, subTabIdx: r } = that;
                                    that.t('loadWithParams', {
                                        cityId: e,
                                        isInit: true,
                                        locationId: that.positionLocationId,
                                        positionCityId: that.positionCityId,
                                        categoryTabId: (null === (t = o[r]) || void 0 === t ? void 0 : t.tabId) || ''
                                    });
                                    that.t('onLocationCity', {
                                        cityName: n,
                                        locationCityId: e,
                                        locationCityName: n
                                    });
                                    that.s({
                                        districts: that.YL(e)
                                    });
                                    that.YJ();
                                }
                            );
                        });
                    });
                }),
                YD: (0, i._)(function () {
                    return (0, i.f)((0, e.q)().catch(i.e), function (t) {
                        var { result: i = {} } = t || {};
                        var { cityName: a = '', hasResult: e, provinceId: n = '', cityId: o = '' } = i;
                        if (e) {
                            return {
                                cityName: a,
                                cityId: +o,
                                provinceId: +n
                            };
                        }
                    });
                }),
                YE: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)((0, i.eU)('scope.userLocation'), function (a) {
                        var e;
                        var n;
                        var c = '上海市';
                        var s = r;
                        var d = o;
                        return (0, i.d)(
                            function () {
                                return false !== a
                                    ? (0, i.f)(i.w.getLocation({}).catch(i.e), function (a) {
                                          e = a;
                                          var { latitude: u, longitude: l } = e || {};
                                          return (0, i.D)(function () {
                                              return void 0 !== u && void 0 !== l
                                                  ? (0, i.f)(
                                                        (0, i.eV)({
                                                            lat: u,
                                                            lng: l,
                                                            coord_type: 1
                                                        }).catch(i.e),
                                                        function (t) {
                                                            n = t || '';
                                                            return (0, i.f)((0, i.jL)(n).catch(i.e), function (t) {
                                                                var { city: i = '', cityId: a = r, provinceId: e = o } = t || {};
                                                                c = i;
                                                                s = a;
                                                                d = e;
                                                            });
                                                        }
                                                    )
                                                  : (0, i.f)(that.YD(), function (t) {
                                                        if (t) {
                                                            var { cityName: i, cityId: a, provinceId: e } = t;
                                                            c = i;
                                                            s = a;
                                                            d = e;
                                                        }
                                                    });
                                          });
                                      })
                                    : (0, i.f)(that.YD(), function (t) {
                                          if (t) {
                                              var { cityName: i, cityId: a, provinceId: e } = t;
                                              c = i;
                                              s = a;
                                              d = e;
                                          }
                                      });
                            },
                            function () {
                                that.inputData.cityId = s + '';
                                that.inputData.lastValidCityId = s + '';
                                that.inputData.provinceId = d + '';
                                that.inputData.lastValidProvinceId = d + '';
                                var i = s || r;
                                that.positionCityId = i;
                                that.positionLocationId = n || '';
                                that.s(
                                    {
                                        cityId: i,
                                        cityName: c
                                    },
                                    () => {
                                        that.s({
                                            reCalcDomInfoTrigger: !that.reCalcDomInfoTrigger
                                        });
                                    }
                                );
                            }
                        );
                    });
                }),
                YF: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(that.$baseRequest(t({}, a.q)).catch(i.e), function (t) {
                        var { result: { categoryList: i = [] } = {}, success: a } = t || {};
                        if (a) {
                            i.unshift({
                                categoryId: 0,
                                categoryName: '全部'
                            });
                            that.s({
                                fmtTabs: i
                            });
                        }
                    });
                }),
                changeTab: (0, i._)(function (t) {
                    var a;
                    var that = this;
                    var { idx: n } = (0, i.g)(t);
                    var { fmtTabs: o } = that;
                    var r = o[n];
                    that.s({
                        selectIdx: n
                    });
                    return (0, i.f)(that.YM(), function () {
                        return (0, i.f)(that.YH(), function () {
                            var { subTabList: t, subTabIdx: i } = that;
                            that.t('loadWithParams', {
                                categoryId: r.categoryId,
                                categoryTabId: (null === (a = t[i]) || void 0 === a ? void 0 : a.tabId) || ''
                            });
                            that.$click({
                                page_el_sn: 7661451
                            });
                        });
                    });
                }),
                uv(t) {
                    var i = [];
                    t.forEach((t) => {
                        i.push({
                            regionId: t.id,
                            regionName: t.region_name
                        });
                    });
                    return i;
                },
                ui: (0, i._)(function () {
                    var that = this;
                    var { sticky: a } = that;
                    return (0, i.d)(
                        function () {
                            if (!a) {
                                that.needShowBg = true;
                                return (0, i.a8)(that.YM());
                            }
                            that.toggleRegionSelectVisible();
                            that.t('onToggleBackground');
                        },
                        function () {
                            that.$click({
                                page_el_sn: 7661450
                            });
                        }
                    );
                }),
                uK: () => ({
                    addressSelectVisible: false
                }),
                Ma: (0, i._)(function () {
                    var that = this;
                    that.s({
                        sticky: true
                    });
                    that.t('onStickyChange', {
                        sticky: true
                    });
                    return (0, i.D)(function () {
                        if (that.needShowBg) {
                            return (0, i.f)(that.toggleRegionSelectVisible(), function () {
                                that.t('onToggleBackground');
                                that.needShowBg = false;
                            });
                        }
                    });
                }),
                Mb() {
                    this.s({
                        sticky: false
                    });
                    this.t('onStickyChange', {
                        sticky: false
                    });
                },
                disableScroll() {},
                toggleRegionSelectVisible: (0, i._)(function () {
                    return (0, i.a8)(
                        this.$setDataAsync({
                            regionsSelectVisible: !this.regionsSelectVisible
                        })
                    );
                }),
                YG: (0, i._)(function (t) {
                    var a;
                    var that = this;
                    var { info: n } = (0, i.g)(t);
                    var { region_name: o, id: r } = n;
                    var c = (o || '').length;
                    that.s({
                        locationText: c > 3 ? o.slice(0, 3) + '...' : o,
                        districtId: r,
                        activeScrollViewEleId: 'region_' + r
                    });
                    return (0, i.f)(that.YH(), function () {
                        var { subTabList: t, subTabIdx: i } = that;
                        that.t('loadWithParams', {
                            districtId: r,
                            categoryTabId: (null === (a = t[i]) || void 0 === a ? void 0 : a.tabId) || ''
                        });
                        that.toggleRegionSelectVisible();
                        that.t('onToggleBackground');
                    });
                }),
                YH: (0, i._)(function () {
                    var t;
                    var that = this;
                    var { fmtTabs: e, selectIdx: n, cityId: o } = that;
                    return (0, i.o)(
                        function () {
                            var r = null === (t = e[n]) || void 0 === t ? void 0 : t.categoryId;
                            if (r && o) {
                                return (0, i.f)(
                                    that.$baseRequest({
                                        url: '/api/ktt_local_service/local_service_query/query_category_tab_list',
                                        $c: true,
                                        $s: true,
                                        $e: true,
                                        data: {
                                            cityId: o,
                                            categoryId: r
                                        }
                                    }),
                                    function (t) {
                                        if (t.result) {
                                            var { tabList: i } = t.result;
                                            that.s({
                                                subTabList: i,
                                                subTabIdx: 0
                                            });
                                        }
                                    }
                                );
                            }
                        },
                        function () {
                            that.s({
                                subTabIdx: 0,
                                subTabList: []
                            });
                            console.log('err');
                        }
                    );
                }),
                YI: (0, i._)(function (t) {
                    var a;
                    var that = this;
                    var { idx: n } = (0, i.g)(t);
                    that.s({
                        subTabIdx: n
                    });
                    return (0, i.f)(that.YM(), function () {
                        var { subTabList: t } = that;
                        that.t('loadSubTab', {
                            categoryTabId: (null === (a = t[n]) || void 0 === a ? void 0 : a.tabId) || ''
                        });
                    });
                }),
                YJ() {
                    i.J.listen(341, (t) => {
                        this.YK(t);
                    });
                },
                YK: (0, i._)(function (t) {
                    var a;
                    var { name: e, regionId: o } = t;
                    var that = this;
                    var c = that.YL(o);
                    that.s({
                        cityId: o,
                        districts: c,
                        locationText: n
                    });
                    return (0, i.f)(that.YH(), function () {
                        var { subTabList: t, subTabIdx: i } = that;
                        that.t('onLocationCity', {
                            cityName: e
                        });
                        that.t('loadWithParams', {
                            cityId: o,
                            categoryTabId: (null === (a = t[i]) || void 0 === a ? void 0 : a.tabId) || '',
                            districtId: ''
                        });
                    });
                }),
                YL(t) {
                    var i = [
                        {
                            id: '',
                            region_name: n,
                            children: []
                        }
                    ];
                    (this.regionsDatas || []).forEach((a) => {
                        var { children: e } = a;
                        (e || []).forEach((a) => {
                            var { id: e, children: n } = a;
                            if (e === t) {
                                i = i.concat(n);
                            }
                        });
                    });
                    return i;
                },
                YM: (0, i._)(function () {
                    var that = this;
                    return (0, i.D)(function () {
                        if (!that.sticky) {
                            return (0, i.a8)(
                                (0, i.gi)(null, '#__tabs-wrap', {
                                    skipNavBar: true
                                })
                            );
                        }
                    });
                }),
                checkHasNextSubTab() {
                    var t;
                    var { subTabIdx: i, subTabList: a } = this;
                    var e = null == a ? void 0 : a.length;
                    if (e > 1 && i < e) {
                        var n = a[i + 1];
                        if (n) {
                            var { tabId: o } = n;
                            t = o;
                        }
                    }
                    return t;
                },
                checkValidSubTabList(t) {
                    var { subTabList: i } = this;
                    var a = (i || []).filter((i) => !t.includes(i.tabId));
                    this.s({
                        subTabList: a
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/b/g/a.js'
    }
);
require('./packageToC/b/g/a.js');
__wxRoute = 'packageToC/b/i/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/b/i/a.js';
define(
    'packageToC/b/i/a.js',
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
                type: [0, 'b'],
                goodsList: [4, []],
                resourceList: [4, []],
                ownerUserNo: [0, ''],
                entranceImageUrl: [0, ''],
                tracking: [3, {}]
            },
            d: {
                background: ['demo-text-1', 'demo-text-2', 'demo-text-3'],
                indicatorDots: true,
                vertical: false,
                autoplay: true,
                current: 0,
                interval: 2000,
                duration: 500
            },
            m: {
                handleSwiperChange(r) {
                    var { current: t } = (0, e.g)(r);
                    this.s({
                        current: t
                    });
                },
                more(r) {
                    var { resourceSn: t } = (0, e.g)(r);
                    var { ownerUserNo: a, tracking: n } = this;
                    (0, e.O)({
                        url: e.L.localLivingResourceLand,
                        params: {
                            resource_sn: t,
                            owner_user_no: a
                        }
                    });
                    this.$click({
                        page_el_sn: n.resourceEntrance
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/b/i/a.js'
    }
);
require('./packageToC/b/i/a.js');
