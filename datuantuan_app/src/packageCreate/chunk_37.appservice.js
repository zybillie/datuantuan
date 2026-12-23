$gwx10_XC_31 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_31 || [];
        function gz$gwx10_XC_31_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_31_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_31_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_31_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '复制已有团']);
                Z([[7], [3, 'showSearch']]);
                Z([3, 'handleSearch']);
                Z([3, 'search-input']);
                Z([3, '搜索团购标题']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'filterScene']],
                        [[6], [[7], [3, 'FILTER_SCENE']], [3, 'supply']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'filterScene']],
                        [[6], [[7], [3, 'FILTER_SCENE']], [3, 'onlyMaterial']]
                    ]
                ]);
                Z([[6], [[7], [3, 'releaseList']], [3, 'length']]);
                Z([3, 'loadRelease']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'releaseList']]);
                Z([3, 'collectionActivityNo']);
                Z([3, 'imageItem']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'imageUrls']],
                    [[4], [[5]]]
                ]);
                Z([3, '*this']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'imageItem']], [3, 'picUrl']]);
                Z([3, 'dw_']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'releaseList']], [3, 'length']]
                    ],
                    [[7], [3, 'isFinishLoad']]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchValue']],
                    [1, '暂无搜索结果'],
                    [1, '暂时还没有发布的团购']
                ]);
                Z([3, 'search']);
                Z([[7], [3, 'showCopyTypeDialog']]);
                Z([3, 'handleCloseCopyTypeDialog']);
                Z([3, 'inner']);
                Z([3, 'dxe']);
                Z([3, 'handleSelectCopyType']);
                Z([3, 'dxf']);
                Z([3, 'select']);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectedCopyType']],
                    [1, 'select']
                ]);
                Z(z[30]);
                Z(z[31]);
                Z([3, 'cur']);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectedCopyType']],
                    [1, 'cur']
                ]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_31_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_31_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_31 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_31 = true;
        var x = ['./packageCreate/pages/copyHistoryActivity/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_31_1();
            var lETB = _n('r');
            _rz(z, lETB, 'style', 0, e, s, gg);
            var xKTB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lETB, xKTB);
            var aFTB = _v();
            _(lETB, aFTB);
            if (_oz(z, 2, e, s, gg)) {
                aFTB.wxVkey = 1;
                var oLTB = _mz(z, 'eg', ['bind:onSearch', 3, 'inputClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
                _(aFTB, oLTB);
            }
            var tGTB = _v();
            _(lETB, tGTB);
            if (_oz(z, 8, e, s, gg)) {
                tGTB.wxVkey = 1;
            }
            var eHTB = _v();
            _(lETB, eHTB);
            if (_oz(z, 9, e, s, gg)) {
                eHTB.wxVkey = 1;
                var fMTB = _mz(z, 's', ['bind:loadMore', 10, 'hasMore', 1, 'isLoading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var cNTB = _v();
                _(fMTB, cNTB);
                var hOTB = function (cQTB, oPTB, oRTB, gg) {
                    var aTTB = _v();
                    _(oRTB, aTTB);
                    var tUTB = function (bWTB, eVTB, oXTB, gg) {
                        var oZTB = _mz(z, 'a', ['lazyLoad', -1, 'mode', 20, 'src', 1, 'vClass', 2], [], bWTB, eVTB, gg);
                        _(oXTB, oZTB);
                        return oXTB;
                    };
                    aTTB.wxXCkey = 4;
                    _2z(z, 18, tUTB, cQTB, oPTB, gg, aTTB, 'imageItem', 'index', '*this');
                    return oRTB;
                };
                cNTB.wxXCkey = 4;
                _2z(z, 15, hOTB, e, s, gg, cNTB, 'item', 'index', 'collectionActivityNo');
                _(eHTB, fMTB);
            }
            var bITB = _v();
            _(lETB, bITB);
            if (_oz(z, 23, e, s, gg)) {
                bITB.wxVkey = 1;
                var f1TB = _mz(z, 'bw', ['hintText', 24, 'type', 1], [], e, s, gg);
                _(bITB, f1TB);
            }
            var oJTB = _v();
            _(lETB, oJTB);
            if (_oz(z, 26, e, s, gg)) {
                oJTB.wxVkey = 1;
                var c2TB = _mz(z, 'c', ['bind:close', 27, 'closeType', 1], [], e, s, gg);
                var h3TB = _n('v');
                _rz(z, h3TB, 'class', 29, e, s, gg);
                var o4TB = _mz(z, 'v', ['bindtap', 30, 'class', 1, 'data-copy', 2], [], e, s, gg);
                var c5TB = _n('m');
                _rz(z, c5TB, 'select', 33, e, s, gg);
                _(o4TB, c5TB);
                _(h3TB, o4TB);
                var o6TB = _mz(z, 'v', ['bindtap', 34, 'class', 1, 'data-copy', 2], [], e, s, gg);
                var l7TB = _n('m');
                _rz(z, l7TB, 'select', 37, e, s, gg);
                _(o6TB, l7TB);
                _(h3TB, o6TB);
                _(c2TB, h3TB);
                _(oJTB, c2TB);
            }
            var a8TB = _n('an');
            _rz(z, a8TB, 'id', 38, e, s, gg);
            _(lETB, a8TB);
            aFTB.wxXCkey = 1;
            aFTB.wxXCkey = 3;
            tGTB.wxXCkey = 1;
            eHTB.wxXCkey = 1;
            eHTB.wxXCkey = 3;
            bITB.wxXCkey = 1;
            bITB.wxXCkey = 3;
            oJTB.wxXCkey = 1;
            oJTB.wxXCkey = 3;
            _(r, lETB);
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
                g = '$gwx10_XC_31';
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
    $gwx10_XC_31();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/copyHistoryActivity/index.wxml'] = [$gwx10_XC_31, './packageCreate/pages/copyHistoryActivity/index.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/copyHistoryActivity/index.wxml'] = $gwx10_XC_31('./packageCreate/pages/copyHistoryActivity/index.wxml');
}
__wxRoute = 'packageCreate/pages/copyHistoryActivity/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/copyHistoryActivity/index.js';
define(
    'packageCreate/pages/copyHistoryActivity/index.js',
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
        var t = require('../../../@babel/runtime/a');
        var i = require('../../../c');
        var a = require('../../$/a5');
        var r = require('../../c');
        var s = function (e) {
            if (void 0 === e) {
                e = {};
            }
            var { goodsPicList: t, goodsMaxPrice: a, goodsMinPrice: r, subActivityType: s } = e;
            var o = [i.N.price(r, 100), i.N.price(a, 100)];
            e.fmtPrice = a === r ? o[0] : o.join('-');
            e.timeSpan = (0, i.hc)(e.createdAt);
            e.imageUrls = t;
            e.isSignUpGroup = s === i.S.SIGN_UP;
            return e;
        };
        var o = {
            default: 0,
            supply: 1,
            onlyMaterial: 2
        };
        var c = t(
            t(
                t(t(t(t(t({}, i.S.NORMAL, '普通团购'), i.S.LOCAL_LIFE, '卡券团购'), i.S.SIGN_UP, '报名团购'), i.S.COMMUNITY_PUBLIC, '小区团购'), i.S.LOTTERY, '抽奖团购'),
                i.S.TEST,
                '测评团购'
            ),
            999,
            '预售团购'
        );
        (0, a.p)({
            mixins: [i.hr, i.gf],
            pageProperties: r.aW,
            pageNumber: 1,
            staticData: {
                hasCommunityPublicPlus: false
            },
            data: {
                releaseList: [],
                hasMore: true,
                isLoading: false,
                showSearch: false,
                SUB_ACTIVITY_TYPE: i.S,
                searchValue: '',
                ActivityStatus: i.M,
                filterScene: o.default,
                FILTER_SCENE: o,
                showCopyTypeDialog: false,
                selectSubType: null,
                curSubType: null,
                SUB_TYPE_TEXT: c,
                selectedCopyType: 'cur'
            },
            onLoad(e) {
                this.query = e;
                this.setData({
                    filterScene: parseInt(this.$query.filter_scene || 0, 10)
                });
                this.loadRelease();
                this.getHomeOpenType().then((e) => {
                    var { hasCommunityPublicPlus: t } = e;
                    this.staticData.hasCommunityPublicPlus = t;
                });
            },
            loadRelease: (0, i._)(function () {
                var that = this;
                var { releaseList: a = [], searchValue: c = '', isLoading: n } = that;
                if (!n) {
                    that.setData({
                        isLoading: true
                    });
                    var l = 1 === that.pageNumber;
                    return (0, i.G)(
                        (0, i.o)(
                            function () {
                                return (0, i.f)(
                                    (0, i.b)(
                                        e(
                                            e({}, r.aX),
                                            {},
                                            {
                                                data: {
                                                    page_size: 10,
                                                    page_number: that.pageNumber,
                                                    keyword: c,
                                                    need_supply_activity: that.filterScene === o.supply
                                                }
                                            }
                                        )
                                    ),
                                    function (e) {
                                        var { activityFeeds: i = [] } = e.result || {};
                                        var r = (i || []).map(s);
                                        if (r.length) {
                                            if ('' === c && l) {
                                                that.checkShowSearch(r);
                                            }
                                            that.pageNumber++;
                                        }
                                        that.setData({
                                            isFinishLoad: true,
                                            isLoading: false,
                                            hasMore: r.length > 0,
                                            releaseList: l ? r : a.concat(r)
                                        });
                                    }
                                );
                            },
                            function () {
                                that.setData({
                                    isLoading: false,
                                    isFinishLoad: true
                                });
                            }
                        )
                    );
                }
            }),
            handleSearch(e) {
                var { value: t } = (0, i.g)(e);
                this.setData({
                    searchValue: t
                });
                this.pageNumber = 1;
                this.loadRelease();
            },
            checkShowSearch(e) {
                if (e && e.length >= 5) {
                    this.setData({
                        showSearch: true
                    });
                }
            },
            copyHistoryOrder: (0, i._)(function (e) {
                var that = this;
                var { activityInfo: a } = e.currentTarget.dataset;
                var { activityNo: r, isSupplyChainActivity: s, subActivityType: c, activityType: n, isPreSell: l } = a || {};
                var { filterScene: u } = that;
                if (!s || 1 === that.filterScene) {
                    return (function () {
                        if (that.query.from_index) {
                            var e = {
                                collection_activity_no: r,
                                is_create_new: 1,
                                copy_my_chain: 1
                            };
                            return (0, i.d)(
                                function () {
                                    if (c === i.S.NORMAL && n === i.cm.NORMAL && that.staticData.hasCommunityPublicPlus) {
                                        return (0, i.f)(
                                            that
                                                .$showModal({
                                                    content: '是否复制为小区团？支持按小区凑单，还可以批量退款、免费发短信',
                                                    cancelText: '仍然复制为普通团',
                                                    confirmText: '复制为小区团'
                                                })
                                                .catch(i.e),
                                            function (t) {
                                                if (t && t.confirm) {
                                                    Object.assign(e, {
                                                        sub_activity_type: i.S.COMMUNITY_PUBLIC
                                                    });
                                                }
                                            }
                                        );
                                    }
                                },
                                function () {
                                    (0, i.O)({
                                        url: i.L.createChain,
                                        params: e
                                    });
                                }
                            );
                        }
                        if (u === o.onlyMaterial || u === o.supply) {
                            i.J.trigger(69, {
                                collectionActivityNo: r
                            });
                            return void (0, i.dy)();
                        }
                        var { cur_sub_activity_type: s, cur_is_pre_sell: y } = that.$query;
                        var p = l ? 999 : parseFloat(c);
                        var h = y ? 999 : parseFloat(s);
                        if ((h || 0 === h) && h !== p) {
                            that.pendingCopyActivityInfo = a;
                            return void that.setData({
                                showCopyTypeDialog: true,
                                selectSubType: p,
                                curSubType: h,
                                selectedCopyType: 'cur'
                            });
                        }
                        i.J.trigger(69, {
                            collectionActivityNo: r
                        });
                        (0, i.dy)();
                    })();
                }
                (0, i.h)({
                    title: '官方进货团不允许复制',
                    icon: 'none'
                });
            }),
            handleSelectCopyType(e) {
                var { copy: t } = (0, i.g)(e);
                this.setData({
                    selectedCopyType: t
                });
            },
            handleCloseCopyTypeDialog() {
                this.setData({
                    showCopyTypeDialog: false
                });
            },
            handleConfirmCopyType() {
                var { selectedCopyType: e } = this;
                var t = this.pendingCopyActivityInfo;
                this.pendingCopyActivityInfo = null;
                this.setData({
                    showCopyTypeDialog: false
                });
                if (t) {
                    i.J.trigger(69, {
                        collectionActivityNo: t.activityNo,
                        onlyCopyImageText: 'cur' === e
                    });
                    (0, i.dy)();
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/copyHistoryActivity/index.js'
    }
);
require('./packageCreate/pages/copyHistoryActivity/index.js');
