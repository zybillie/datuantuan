$gwx10_XC_36 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_36 || [];
        function gz$gwx10_XC_36_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_36_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_36_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_36_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[6], [[7], [3, 'context']], [3, 'pageTitle']]);
                Z([3, 'sticky-area']);
                Z([a, [3, 'top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']], [3, 'rpx;']]);
                Z([3, 'searchClickTrack']);
                Z([3, 't7']);
                Z([3, 'handleSearch']);
                Z([3, 'du4']);
                Z([3, '搜索商品名称、规格']);
                Z([3, 'color: #9c9c9c']);
                Z([[6], [[7], [3, 'searchGoodsIndexList']], [3, 'length']]);
                Z(z[10]);
                Z([3, 'idx']);
                Z([[7], [3, 'searchGoodsIndexList']]);
                Z([3, 'index']);
                Z([3, 'handleSelect']);
                Z([3, 'dx8']);
                Z([[7], [3, 'idx']]);
                Z([3, 'abe']);
                Z([3, 'fj']);
                Z([[6], [[6], [[7], [3, 'goodsList']], [[7], [3, 'idx']]], [3, 'goodsCover']]);
                Z([3, 'dd']);
                Z([[6], [[6], [[7], [3, 'goodsList']], [[7], [3, 'idx']]], [3, 'goodsDesc']]);
                Z([[6], [[6], [[7], [3, 'goodsList']], [[7], [3, 'idx']]], [3, 'skuText']]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'searchGoodsIndexList']], [3, 'length']]
                ]);
                Z([3, '暂无搜索结果']);
                Z([3, 'search']);
                Z([3, '162']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_36_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_36_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_36 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_36 = true;
        var x = ['./packageCreate/pages/createDiscountBindGoods/createDiscountBindGoods.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_36_1();
            var xAWB = _n('r');
            _rz(z, xAWB, 'style', 0, e, s, gg);
            var cDWB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xAWB, cDWB);
            var hEWB = _mz(z, 'v', ['class', 2, 'style', 1], [], e, s, gg);
            var cGWB = _mz(z, 'v', ['bindtap', 4, 'class', 1], [], e, s, gg);
            var oHWB = _mz(z, 'eg', ['doesLiveSearch', -1, 'bind:onSearch', 6, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3], [], e, s, gg);
            _(cGWB, oHWB);
            _(hEWB, cGWB);
            var oFWB = _v();
            _(hEWB, oFWB);
            if (_oz(z, 10, e, s, gg)) {
                oFWB.wxVkey = 1;
            }
            oFWB.wxXCkey = 1;
            _(xAWB, hEWB);
            var oBWB = _v();
            _(xAWB, oBWB);
            if (_oz(z, 11, e, s, gg)) {
                oBWB.wxVkey = 1;
                var lIWB = _v();
                _(oBWB, lIWB);
                var aJWB = function (eLWB, tKWB, bMWB, gg) {
                    var xOWB = _mz(z, 'v', ['bindtap', 15, 'class', 1, 'data-idx', 2], [], eLWB, tKWB, gg);
                    var oPWB = _n('v');
                    _rz(z, oPWB, 'class', 18, eLWB, tKWB, gg);
                    var fQWB = _mz(z, 'j', ['externalClass', 19, 'src', 1], [], eLWB, tKWB, gg);
                    _(oPWB, fQWB);
                    var cRWB = _n('v');
                    _rz(z, cRWB, 'class', 21, eLWB, tKWB, gg);
                    var hSWB = _v();
                    _(cRWB, hSWB);
                    if (_oz(z, 22, eLWB, tKWB, gg)) {
                        hSWB.wxVkey = 1;
                    }
                    var oTWB = _v();
                    _(cRWB, oTWB);
                    if (_oz(z, 23, eLWB, tKWB, gg)) {
                        oTWB.wxVkey = 1;
                    }
                    hSWB.wxXCkey = 1;
                    oTWB.wxXCkey = 1;
                    _(oPWB, cRWB);
                    _(xOWB, oPWB);
                    _(bMWB, xOWB);
                    return bMWB;
                };
                lIWB.wxXCkey = 4;
                _2z(z, 13, aJWB, e, s, gg, lIWB, 'idx', 'index', 'index');
            }
            var fCWB = _v();
            _(xAWB, fCWB);
            if (_oz(z, 24, e, s, gg)) {
                fCWB.wxVkey = 1;
                var cUWB = _mz(z, 'bw', ['hintText', 25, 'type', 1], [], e, s, gg);
                _(fCWB, cUWB);
            }
            var oVWB = _n('t');
            _rz(z, oVWB, 'deltaHeight', 27, e, s, gg);
            _(xAWB, oVWB);
            var lWWB = _n('t');
            _(xAWB, lWWB);
            oBWB.wxXCkey = 1;
            oBWB.wxXCkey = 3;
            fCWB.wxXCkey = 1;
            fCWB.wxXCkey = 3;
            _(r, xAWB);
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
                g = '$gwx10_XC_36';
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
    $gwx10_XC_36();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/createDiscountBindGoods/createDiscountBindGoods.wxml'] = [
        $gwx10_XC_36,
        './packageCreate/pages/createDiscountBindGoods/createDiscountBindGoods.wxml'
    ];
} else {
    __wxAppCode__['packageCreate/pages/createDiscountBindGoods/createDiscountBindGoods.wxml'] = $gwx10_XC_36(
        './packageCreate/pages/createDiscountBindGoods/createDiscountBindGoods.wxml'
    );
}
__wxRoute = 'packageCreate/pages/createDiscountBindGoods/createDiscountBindGoods';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/createDiscountBindGoods/createDiscountBindGoods.js';
define(
    'packageCreate/pages/createDiscountBindGoods/createDiscountBindGoods.js',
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

        var t = require('../../../@babel/runtime/a');
        var e = require('../../../@babel/runtime/w');
        var s = require('../../$/a5');
        var i = require('../../../c');
        var o = require('../../c');
        require('../../../n/bh/a');
        var a = 4790128;
        (0, s.p)({
            pageProperties: o.cd,
            mixins: [i.gf],
            data: {
                context: {
                    ignoreKey: 'ignoreFullReduction',
                    pageTitle: '满减商品设置',
                    discountName: '满减优惠'
                },
                selectGoodsCount: 0,
                searchGoodsIndexList: [],
                goodsList: []
            },
            onLoad() {
                this.setup();
                this.$impr({
                    page_el_sn: a
                });
                i.J.listen(104, (t) => {
                    var e = (0, i.dB)((0, i.k)(t, 'goodsList') || []);
                    var {
                        context: { ignoreKey: s }
                    } = this;
                    this.setData({
                        goodsList: e,
                        searchGoodsIndexList: e.map((t, e) => e),
                        selectGoodsCount: e.filter((t) => t[s]).length
                    });
                });
            },
            setup() {
                this.discountType = this.$query.show_coupon || '';
                if (this.discountType === o.b0.multiple) {
                    this.setData({
                        context: {
                            ignoreKey: 'ignoreQuantityDiscount',
                            pageTitle: '折扣商品设置',
                            discountName: '多件多折优惠'
                        }
                    });
                }
            },
            onUnload() {
                i.J.cancel(104);
            },
            handleSearch(t) {
                var { value: s } = (0, i.g)(t);
                var { goodsList: a = [] } = this;
                var n = (s || '').trim().toLowerCase();
                this.setData({
                    searchGoodsIndexList: (0, o.bs)(
                        a.map((t, s) =>
                            e(
                                e({}, t),
                                {},
                                {
                                    index: s
                                }
                            )
                        ),
                        n
                    ).map((t) => {
                        var { index: e } = t;
                        return e;
                    })
                });
            },
            handleSelect(e) {
                var { idx: s } = (0, i.g)(e);
                var {
                    goodsList: o = [],
                    selectGoodsCount: a = 0,
                    context: { ignoreKey: n, discountName: r }
                } = this;
                var d = o[s][n];
                var c = d ? a - 1 : a + 1;
                if (c === o.length) {
                    return this.$showToast({
                        title: '至少保留一件商品参与' + r
                    });
                }
                this.setData(t(t({}, 'goodsList[' + s + '].' + n, !d), 'selectGoodsCount', c));
            },
            searchClickTrack() {
                this.$click({
                    page_el_sn: a
                });
            },
            submit() {
                var {
                    goodsList: t = [],
                    selectGoodsCount: e = 0,
                    context: { discountName: s }
                } = this;
                if (e === t.length) {
                    return this.$showToast({
                        title: '至少保留一件商品参与' + s
                    });
                }
                this.$eventChannel.emit(105, {
                    goodsList: (0, i.dB)(this.goodsList)
                });
                (0, i.dy)();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/createDiscountBindGoods/createDiscountBindGoods.js'
    }
);
require('./packageCreate/pages/createDiscountBindGoods/createDiscountBindGoods.js');
