$gwx14_XC_39 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_39 || [];
        function gz$gwx14_XC_39_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([1, false]);
                Z([3, 'g0g']);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'listData']], [3, 'length']],
                            [1, 0]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'loadMoreError']]
                        ]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 300]);
                Z([3, 'position:relative;']);
                Z([3, 'colName']);
                Z([[6], [[7], [3, 'waterFallLayout']], [3, 'columns']]);
                Z([[7], [3, 'listData']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, '_waterFallColumn']],
                    [[7], [3, 'colName']]
                ]);
                Z([[7], [3, 'colName']]);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'listData']], [3, 'length']],
                        [1, 0]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, 'wx/9245']);
                Z([3, 'bl4']);
                Z([1, 200]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_39 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_39 = true;
        var x = ['./packageToC/pages/localLivingSearchResult/localLivingSearchResult.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_39_1();
            var bM4B = _n('r');
            _rz(z, bM4B, 'style', 0, e, s, gg);
            var oN4B = _mz(z, 'el', ['hideHeader', -1, 'usePlace', -1, 'useTitleLogo', -1, 'v2', -1, 'showHeader', 1], [], e, s, gg);
            _(bM4B, oN4B);
            var xO4B = _n('v');
            _rz(z, xO4B, 'class', 2, e, s, gg);
            var fQ4B = _mz(
                z,
                's',
                ['bind:loadMore', 3, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreBgColor', 4, 'noMoreText', 5, 'rootMargin', 6, 'styles', 7],
                [],
                e,
                s,
                gg
            );
            var cR4B = _v();
            _(fQ4B, cR4B);
            var hS4B = function (cU4B, oT4B, oV4B, gg) {
                var aX4B = _v();
                _(oV4B, aX4B);
                var tY4B = function (b14B, eZ4B, o24B, gg) {
                    var o44B = _v();
                    _(o24B, o44B);
                    if (_oz(z, 14, b14B, eZ4B, gg)) {
                        o44B.wxVkey = 1;
                        var f54B = _mz(z, 'h0', ['colName', 15, 'item', 1], [], b14B, eZ4B, gg);
                        _(o44B, f54B);
                    }
                    o44B.wxXCkey = 1;
                    o44B.wxXCkey = 3;
                    return o24B;
                };
                aX4B.wxXCkey = 4;
                _2z(z, 13, tY4B, cU4B, oT4B, gg, aX4B, 'item', 'index', '');
                return oV4B;
            };
            cR4B.wxXCkey = 4;
            _2z(z, 12, hS4B, e, s, gg, cR4B, 'colName', 'index', '');
            _(xO4B, fQ4B);
            var oP4B = _v();
            _(xO4B, oP4B);
            if (_oz(z, 17, e, s, gg)) {
                oP4B.wxVkey = 1;
                var c64B = _mz(z, 'a', ['src', 18, 'vClass', 1], [], e, s, gg);
                _(oP4B, c64B);
            }
            var h74B = _n('t');
            _rz(z, h74B, 'deltaHeight', 20, e, s, gg);
            _(xO4B, h74B);
            oP4B.wxXCkey = 1;
            oP4B.wxXCkey = 3;
            _(bM4B, xO4B);
            _(r, bM4B);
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
                g = '$gwx14_XC_39';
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
    $gwx14_XC_39();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/localLivingSearchResult/localLivingSearchResult.wxml'] = [
        $gwx14_XC_39,
        './packageToC/pages/localLivingSearchResult/localLivingSearchResult.wxml'
    ];
} else {
    __wxAppCode__['packageToC/pages/localLivingSearchResult/localLivingSearchResult.wxml'] = $gwx14_XC_39(
        './packageToC/pages/localLivingSearchResult/localLivingSearchResult.wxml'
    );
}
__wxRoute = 'packageToC/pages/localLivingSearchResult/localLivingSearchResult';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/localLivingSearchResult/localLivingSearchResult.js';
define(
    'packageToC/pages/localLivingSearchResult/localLivingSearchResult.js',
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

        var a = require('../../../c');
        var e = require('../../$/a5');
        var i = require('../../c');
        require('../../../n/bh/a');
        var t = {
            localLivingGoodsLibrary: 'localLivingGoodsLibrary',
            captainLocalLivingGoods: 'captainLocalLivingGoods'
        };
        (0, e.p)({
            mixins: [i.Q],
            pageProperties: i._,
            data: {
                loading: true,
                loadMoreError: false,
                searchValue: '',
                hasMore: true,
                listData: []
            },
            LocalLifeBFeedsListModel: null,
            onLoad() {
                this.initQuery();
            },
            initQuery() {
                var { search_page_from: a = t.captainLocalLivingGoods, search_value: e = '' } = this.$query;
                this.setData({
                    from: a,
                    searchValue: e
                });
                this.initSearch(e);
            },
            initSearch(a) {
                this.loadMore(a);
            },
            loadMore: (0, a._)(function (e) {
                var that = this;
                var t = that.getLocalLifeBFeedsListModel();
                that.setData({
                    loading: true,
                    loadMoreError: false
                });
                return (0, a.f)(
                    t
                        .getNextPage({
                            data: {
                                goodsNameKeyword: e
                            }
                        })
                        .catch(() => {
                            that.setData({
                                loading: false,
                                hasMore: false,
                                loadMoreError: true
                            });
                        }),
                    function (a) {
                        var { list: e = [], abort: t, hasMore: o } = a || {};
                        t ||
                            that.setData({
                                hasMore: o,
                                loading: false,
                                listData: that.setWaterFallColumn({
                                    listData: that.listData.concat(e),
                                    calcHeight: that.calcHeight
                                })
                            });
                    }
                );
            }),
            getLocalLifeBFeedsListModel() {
                this.LocalLifeBFeedsListModel || (this.LocalLifeBFeedsListModel = new i.T());
                return this.LocalLifeBFeedsListModel;
            },
            calcHeight(a) {
                var { goodsName: e = '', serviceTagList: i = [] } = a;
                var t = 510;
                if (e.length > 11) {
                    t += 36;
                }
                if (i.length) {
                    t += 36;
                }
                return t;
            },
            goBackToIndexSearch(e) {
                var { clear: i } = (0, a.g)(e);
                var t = this.searchValue;
                if (i) {
                    t = '';
                }
                this.$eventChannel.emit(31, {
                    value: t
                });
                (0, a.dy)();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/localLivingSearchResult/localLivingSearchResult.js'
    }
);
require('./packageToC/pages/localLivingSearchResult/localLivingSearchResult.js');
