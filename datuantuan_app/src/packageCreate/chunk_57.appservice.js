$gwx10_XC_53 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_53 || [];
        function gz$gwx10_XC_53_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '从团购导入商品']);
                Z([3, 'd84']);
                Z([3, 'trySearch']);
                Z([3, 'aea']);
                Z([3, '搜索商品名称']);
                Z([3, 'color: #9C9C9C']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'goodsList']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'goodsList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'loadMoreList']);
                Z([[7], [3, 'hasMore']]);
                Z([3, 'transparent']);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'goodsList']], [3, 'length']],
                        [1, 1]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 400]);
                Z([[7], [3, 'goodsList']]);
                Z([3, 'index']);
                Z([3, 'handleSelectGoods']);
                Z([3, 'abe']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'select']]);
                Z([3, 'd8-']);
                Z([3, 'aspectFill']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'goodsCover']],
                        [[6], [[6], [[7], [3, 'item']], [3, 'picUrlList']], [1, 0]]
                    ],
                    [[7], [3, 'defaultGoodsImg']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'skuInfoList']]);
                Z(z[22]);
                Z(z[14]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'parentName']],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'parentName']],
                        [1, '默认规格']
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_53 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_53 = true;
        var x = ['./packageCreate/pages/importGoods/importGoods.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_53_1();
            var oB8B = _n('r');
            _rz(z, oB8B, 'style', 0, e, s, gg);
            var cC8B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oB8B, cC8B);
            var oD8B = _n('v');
            _rz(z, oD8B, 'class', 2, e, s, gg);
            var aF8B = _mz(z, 'eg', ['bind:onSearch', 3, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3], [], e, s, gg);
            _(oD8B, aF8B);
            var lE8B = _v();
            _(oD8B, lE8B);
            if (_oz(z, 7, e, s, gg)) {
                lE8B.wxVkey = 1;
                var tG8B = _mz(z, 's', ['bind:loadMore', 8, 'hasMore', 1, 'noMoreBgColor', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var eH8B = _v();
                _(tG8B, eH8B);
                var bI8B = function (xK8B, oJ8B, oL8B, gg) {
                    var cN8B = _mz(z, 'v', ['bindtap', 15, 'class', 1, 'data-idx', 2], [], xK8B, oJ8B, gg);
                    var oP8B = _n('m');
                    _rz(z, oP8B, 'select', 18, xK8B, oJ8B, gg);
                    _(cN8B, oP8B);
                    var cQ8B = _mz(z, 'j', ['externalClass', 19, 'mode', 1, 'src', 2], [], xK8B, oJ8B, gg);
                    _(cN8B, cQ8B);
                    var hO8B = _v();
                    _(cN8B, hO8B);
                    if (_oz(z, 22, xK8B, oJ8B, gg)) {
                        hO8B.wxVkey = 1;
                        var oR8B = _v();
                        _(hO8B, oR8B);
                        var lS8B = function (tU8B, aT8B, eV8B, gg) {
                            var oX8B = _v();
                            _(eV8B, oX8B);
                            if (_oz(z, 25, tU8B, aT8B, gg)) {
                                oX8B.wxVkey = 1;
                            }
                            oX8B.wxXCkey = 1;
                            return eV8B;
                        };
                        oR8B.wxXCkey = 2;
                        _2z(z, 23, lS8B, xK8B, oJ8B, gg, oR8B, 'item', 'index', 'index');
                    }
                    hO8B.wxXCkey = 1;
                    _(oL8B, cN8B);
                    return oL8B;
                };
                eH8B.wxXCkey = 4;
                _2z(z, 13, bI8B, e, s, gg, eH8B, 'item', 'index', 'index');
                _(lE8B, tG8B);
            } else {
                lE8B.wxVkey = 2;
            }
            lE8B.wxXCkey = 1;
            lE8B.wxXCkey = 3;
            _(oB8B, oD8B);
            _(r, oB8B);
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
                g = '$gwx10_XC_53';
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
    $gwx10_XC_53();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/importGoods/importGoods.wxml'] = [$gwx10_XC_53, './packageCreate/pages/importGoods/importGoods.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/importGoods/importGoods.wxml'] = $gwx10_XC_53('./packageCreate/pages/importGoods/importGoods.wxml');
}
__wxRoute = 'packageCreate/pages/importGoods/importGoods';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/importGoods/importGoods.js';
define(
    'packageCreate/pages/importGoods/importGoods.js',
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
        var t = require('../../../c');
        var a = require('../../$/a5');
        require('../../../n/bh/a');
        var s = require('../../c');
        (0, a.p)({
            behaviors: [t.Z],
            pageProperties: s.cV,
            data: {
                goodsList: [],
                tabList: [],
                selectTab: {},
                hasMore: true,
                selectTotal: 0,
                defaultGoodsImg: (0, t.ed)()
            },
            pageNumber: 1,
            isFetching: false,
            realSearchText: '',
            selectedIds: [],
            onLoad() {
                this.fetchData();
                this.queryCategory();
            },
            queryCategory() {
                var { store: e = {} } = getApp();
                var { biz: t = {} } = e.getState && e.getState();
                var a = t.libraryTabList || [];
                this.setData({
                    selectTab: a[a.length - 1],
                    tabList: a
                });
            },
            fetchData: (0, t._)(function () {
                var that = this;
                that.pageNumber = 1;
                if (!that.isFetching) {
                    that.isFetching = true;
                    return (0, t.f)(
                        (0, t.b)(
                            e(
                                e({}, s.cI),
                                {},
                                {
                                    data: {
                                        pageNumber: that.pageNumber,
                                        pageSize: 10,
                                        goodsNameLike: that.realSearchText || ''
                                    }
                                }
                            )
                        ),
                        function (e) {
                            e = e || {};
                            var { goodsList: t, total: s } = e.result || {};
                            that.pageNumber++;
                            that.setData(
                                {
                                    goodsList: t.map(that.formatGoods),
                                    total: s
                                },
                                () => {
                                    that.isFetching = false;
                                }
                            );
                        }
                    );
                }
            }),
            loadMoreList: (0, t._)(function () {
                var that = this;
                var { goodsList: i } = that;
                if (!that.isFetching) {
                    that.isFetching = true;
                    return (0, t.f)(
                        (0, t.b)(
                            e(
                                e({}, s.cI),
                                {},
                                {
                                    data: {
                                        pageNumber: that.pageNumber,
                                        pageSize: 10,
                                        goodsNameLike: that.realSearchText || ''
                                    }
                                }
                            )
                        ),
                        function (e) {
                            var { result: t = {} } = e || {};
                            var s = t.goodsList || [];
                            if (s && s.length > 0) {
                                that.pageNumber++;
                                that.setData(
                                    {
                                        goodsList: i.concat(s.map(that.formatGoods)),
                                        hasMore: true
                                    },
                                    () => {
                                        that.isFetching = false;
                                    }
                                );
                            } else {
                                that.setData(
                                    {
                                        hasMore: false
                                    },
                                    () => {
                                        that.isFetching = false;
                                    }
                                );
                            }
                        }
                    );
                }
            }),
            handleSelectGoods(e) {
                var { goodsList: t, selectTotal: a } = this;
                var { idx: s } = e.currentTarget.dataset;
                var i = t[s];
                var { select: r } = i || {};
                this.setData({
                    goodsList: t.map((e, t) => (s === t && (e.select = !e.select), e)),
                    selectTotal: a + (r ? -1 : 1)
                });
                if (t[s].select) {
                    this.selectedIds.push(t[s].goodsId);
                } else {
                    var o = this.selectedIds.indexOf(t[s].goodsId);
                    if (-1 !== o) {
                        this.selectedIds = this.selectedIds.slice(0, o).concat(this.selectedIds.slice(o + 1));
                    }
                }
            },
            handleTabChange(e) {
                var t = parseInt(e.detail.value) || 0;
                var { tabList: a } = this;
                this.setData({
                    selectTab: a[t]
                });
            },
            handleExecuteImport: (0, t._)(function () {
                var { selectTab: a } = this;
                if (a) {
                    return (0, t.f)(
                        (0, t.b)(
                            e(
                                e({}, s.cW),
                                {},
                                {
                                    data: {
                                        categoryId: a.tabKey,
                                        goodsIdList: this.selectedIds
                                    }
                                }
                            )
                        ),
                        function (e) {
                            var { success: s, result: { successImportGoodsList: i = [], skuCodeDuplicateGoodsList: r = [], skuCodeDuplicateGoodsCount: o } = {} } = e || {};
                            if (s) {
                                var c = r.length;
                                t.J.trigger('onImportGoodsSuccess', {
                                    categoryId: a.tabKey,
                                    importGoodsNum: i.length,
                                    failList: r,
                                    skuCodeDuplicateGoodsCount: o
                                });
                                c
                                    ? (0, t.dz)({
                                          url: t.L.importGoodsFailResult
                                      })
                                    : (0, t.dy)();
                            }
                        }
                    );
                }
            }),
            showToast(e, a) {
                if (void 0 === a) {
                    a = 1500;
                }
                (0, t.h)({
                    title: e,
                    icon: 'none',
                    duration: a
                });
            },
            trySearch(e) {
                var { value: a } = (0, t.g)(e);
                if (a !== this.realSearchText) {
                    this.realSearchText = a;
                    this.setData({
                        hasMore: true
                    });
                    this.fetchData();
                }
            },
            formatGoods(a) {
                var { skuList: s } = a;
                var i = ((s || [])[0] || {}).price;
                var r = ((s || [])[0] || {}).price;
                var o = 0;
                var c = {};
                var d = {};
                (s || []).forEach((e) => {
                    var { price: t, quantity: a, specList: s } = e;
                    (s || []).forEach((e) => {
                        var { name: t, parentName: a } = e;
                        c[a] ? d[a][t] || (c[a].push(e), (d[a][t] = true)) : ((c[a] = [e]), (d[a] = {}), (d[a][t] = true));
                    });
                    if (t > r) {
                        r = t;
                    }
                    if (t < i) {
                        i = t;
                    }
                    o += a;
                });
                if (this.selectedIds.includes(a.goodsId)) {
                    a.select = true;
                }
                return e(
                    e({}, a),
                    {},
                    {
                        maxPriceYuan: t.N.price(r, 100),
                        minPriceYuan: t.N.price(i, 100),
                        totalQuantity: o,
                        skuInfoList: (Object.keys(c) || []).map((e) => ({
                            parentName: e,
                            specs: c[e].map((e) => e.name).join(',')
                        })),
                        picUrlList: 0 === (a.picUrlList || []).length ? [(0, t.ed)()] : a.picUrlList
                    }
                );
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/importGoods/importGoods.js'
    }
);
require('./packageCreate/pages/importGoods/importGoods.js');
