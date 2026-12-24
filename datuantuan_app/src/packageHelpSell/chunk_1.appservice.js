$gwx19_XC_1 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_1 || [];
        function gz$gwx19_XC_1_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadMore']);
                Z([a, [3, '__'], [[7], [3, 'exClsNoMoreClass']]]);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isLoading']]);
                Z([[7], [3, 'noMoreBgColor']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'listData']], [3, 'length']],
                        [1, 1]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 2000]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'listData']], [3, 'length']]
                ]);
                Z([3, 'first']);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'useFrom']],
                        [1, 'summerRankActivity']
                    ],
                    [1, 'ac1'],
                    [1, '']
                ]);
                Z([a, [3, 'help-sell-item-'], [[7], [3, 'index']]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'showObserve']],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [[7], [3, 'preFirstIndex']]
                        ]
                    ],
                    [[6], [[7], [3, 'lastLookData']], [3, 'firstCreatedAt']]
                ]);
                Z([3, 'fc']);
                Z([3, 'act']);
                Z([3, 'acv']);
                Z([[7], [3, 'activeOptFeedNo']]);
                Z([[7], [3, 'activitySrc']]);
                Z([3, '_overWriteHandleBlackGroup']);
                Z([3, 'handleCardEnter']);
                Z([3, 'handleCardLeave']);
                Z([3, 'handleObserve']);
                Z([3, 'cG']);
                Z(z[25]);
                Z([3, 'handleShowTips']);
                Z([3, 'pN']);
                Z([3, 'updateFeedsItem']);
                Z([3, 'ci']);
                Z([[7], [3, 'canCreateModifyGroup']]);
                Z([[7], [3, 'curObIndex']]);
                Z([3, 'listData']);
                Z([[7], [3, 'enableSimilarRec']]);
                Z([[7], [3, 'followTemplateData']]);
                Z([[7], [3, 'hadPromiseTag']]);
                Z([[7], [3, 'helpSellFeedsSupportCardAb']]);
                Z([a, [3, 'feeds-'], [[6], [[7], [3, 'item']], [3, 'activityNo']]]);
                Z(z[14][2]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'keepHelpSelledItem']]);
                Z([[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']]);
                Z([[7], [3, 'lockSubStatus']]);
                Z([[7], [3, 'lockSubStatusInited']]);
                Z([[7], [3, 'lockSubStatusVal']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'firstNoMargin']],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [1, 0]
                    ]
                ]);
                Z([[7], [3, 'recUniversalSrc']]);
                Z([[7], [3, 'showAuthor']]);
                Z([[7], [3, 'showFeedsOp']]);
                Z([[7], [3, 'showObserve']]);
                Z([
                    [2, '!=='],
                    [[7], [3, 'currentTab']],
                    [[6], [[7], [3, 'TABS']], [3, 'canTab']]
                ]);
                Z([[7], [3, 'showSubscribe']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[7], [3, 'currentTab']],
                            [[6], [[7], [3, 'TABS']], [3, 'canTab']]
                        ],
                        [
                            [2, '!=='],
                            [[6], [[7], [3, 'queryParams']], [3, 'sortType']],
                            [1, undefined]
                        ]
                    ],
                    [
                        [2, '+'],
                        [
                            [2, '?:'],
                            [[7], [3, 'tab']],
                            [[7], [3, 'tab']],
                            [
                                [2, '+'],
                                [[7], [3, 'tab']],
                                [1, '_']
                            ]
                        ],
                        [[6], [[7], [3, 'queryParams']], [3, 'sortType']]
                    ],
                    [[7], [3, 'tab']]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[7], [3, 'activitySrc']],
                        [[6], [[7], [3, 'queryParams']], [3, 'sortType']]
                    ],
                    [1, 3]
                ]);
                Z([3, '#fff']);
                Z([[7], [3, 'trackingData']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z(z[10]);
                Z([[7], [3, 'preLoading']]);
                Z(z[10]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_1 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_1 = true;
        var x = ['./packageHelpSell/$/c8.wxml', 'bm.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_1_1();
            var tKC = e_[x[0]].j;
            var eLC = _v();
            _(r, eLC);
            if (_oz(z, 0, e, s, gg)) {
                eLC.wxVkey = 1;
                var bMC = _mz(
                    z,
                    's',
                    ['bind:loadMore', 1, 'exClsNoMoreClass', 1, 'hasMore', 2, 'loadMoreError', 3, 'loading', 4, 'noMoreBgColor', 5, 'noMoreText', 6, 'rootMargin', 7],
                    [],
                    e,
                    s,
                    gg
                );
                var oNC = _v();
                _(bMC, oNC);
                if (_oz(z, 9, e, s, gg)) {
                    oNC.wxVkey = 1;
                    var xOC = _n('slot');
                    _rz(z, xOC, 'name', 10, e, s, gg);
                    _(oNC, xOC);
                }
                var oPC = _v();
                _(bMC, oPC);
                var fQC = function (hSC, cRC, oTC, gg) {
                    var oVC = _mz(z, 'v', ['class', 13, 'id', 1], [], hSC, cRC, gg);
                    var lWC = _v();
                    _(oVC, lWC);
                    if (_oz(z, 15, hSC, cRC, gg)) {
                        lWC.wxVkey = 1;
                        var aXC = _mz(z, 'v', ['bindtap', 16, 'class', 1], [], hSC, cRC, gg);
                        var tYC = _n('a');
                        _rz(z, tYC, 'vClass', 18, hSC, cRC, gg);
                        _(aXC, tYC);
                        _(lWC, aXC);
                    }
                    var eZC = _mz(
                        z,
                        'cn',
                        [
                            'activeOptFeedNo',
                            19,
                            'activitySrc',
                            1,
                            'bind:handleBlackGroup',
                            2,
                            'bind:handleCardEnter',
                            3,
                            'bind:handleCardLeave',
                            4,
                            'bind:handleObserve',
                            5,
                            'bind:handleShare',
                            6,
                            'bind:handleShowPublicPraise',
                            7,
                            'bind:handleShowTips',
                            8,
                            'bind:onCardClick',
                            9,
                            'bind:updateFeedsItem',
                            10,
                            'bind:updateFeedsItemEvent',
                            11,
                            'canCreateModifyGroup',
                            12,
                            'curObIndex',
                            13,
                            'data-list-name',
                            14,
                            'enableSimilarRec',
                            15,
                            'followTemplateData',
                            16,
                            'hadPromiseTag',
                            17,
                            'helpSellFeedsSupportCardAb',
                            18,
                            'id',
                            19,
                            'index',
                            20,
                            'item',
                            21,
                            'keepHelpSelledItem',
                            22,
                            'locationSubscribeMessage',
                            23,
                            'lockSubStatus',
                            24,
                            'lockSubStatusInited',
                            25,
                            'lockSubStatusVal',
                            26,
                            'noMarginTop',
                            27,
                            'recUniversalSrc',
                            28,
                            'showAuthor',
                            29,
                            'showFeedsOp',
                            30,
                            'showObserve',
                            31,
                            'showShareHelpSellBtn',
                            32,
                            'showSubscribe',
                            33,
                            'sortType',
                            34,
                            'subUniversalSrc',
                            35,
                            'titleBottomBg',
                            36,
                            'trackingData',
                            37
                        ],
                        [],
                        hSC,
                        cRC,
                        gg
                    );
                    var b1C = _v();
                    _(eZC, b1C);
                    if (_oz(z, 57, hSC, cRC, gg)) {
                        b1C.wxVkey = 1;
                        var o2C = _n('slot');
                        _rz(z, o2C, 'name', 58, hSC, cRC, gg);
                        _(b1C, o2C);
                    }
                    b1C.wxXCkey = 1;
                    _(oVC, eZC);
                    lWC.wxXCkey = 1;
                    lWC.wxXCkey = 3;
                    _(oTC, oVC);
                    return oTC;
                };
                oPC.wxXCkey = 4;
                _2z(z, 11, fQC, e, s, gg, oPC, 'item', 'index', 'index');
                oNC.wxXCkey = 1;
                _(eLC, bMC);
            } else if (_oz(z, 59, e, s, gg)) {
                eLC.wxVkey = 2;
            } else {
                eLC.wxVkey = 3;
                var x3C = _n('slot');
                _rz(z, x3C, 'name', 60, e, s, gg);
                _(eLC, x3C);
            }
            _ic(x[1], e_, x[0], e, s, r, gg);
            var o4C = _n('an');
            _rz(z, o4C, 'id', 61, e, s, gg);
            _(r, o4C);
            eLC.wxXCkey = 1;
            eLC.wxXCkey = 3;
            tKC.pop();
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: [x[1]]
        };
        if (path && e_[path]) {
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx19_XC_1';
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
    $gwx19_XC_1();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/$/c8.wxml'] = [$gwx19_XC_1, './packageHelpSell/$/c8.wxml'];
} else {
    __wxAppCode__['packageHelpSell/$/c8.wxml'] = $gwx19_XC_1('./packageHelpSell/$/c8.wxml');
}
__wxRoute = 'packageHelpSell/$/c8';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/$/c8.js';
define(
    'packageHelpSell/$/c8.js',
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

        Object.defineProperty(exports, '__esModule', {
            value: true
        });
        exports.getStorageCacheSort = c;
        var e = require('../../@babel/runtime/w');
        var t = require('../../@babel/runtime/a');
        var a = require('../../c');
        var i = require('gp');
        var r = require('lc');
        var s = require('bi');
        var o = require('gm');
        var l = {
            canTab: '1',
            alreadyTab: '2'
        };
        var { navBarHeight: n } = (0, a.H)();
        var d = (0, a.b$)({
            p: {
                showObserve: [2, false],
                lastLookData: [3, {}]
            },
            d: {
                preFirstIndex: -1,
                preLastIndex: -1,
                curObIndex: 0
            },
            m: {
                handleObserve(e) {
                    var { index: t } = (0, a.g)(e);
                    var { listData: i } = this;
                    var { createdAt: r } = i[t] || {};
                    var s = (i[0] || {}).createdAt;
                    this.s({
                        curObIndex: t
                    });
                    this.t('handleObserve', {
                        observeNum: t + 1,
                        lastCreatedAt: r,
                        firstCreatedAt: s
                    });
                },
                fc: (0, a._)(function (e) {
                    var that = this;
                    var { lastLookData: i, preFirstIndex: r, preLastIndex: s, listData: o, hasMore: l } = that;
                    var { observeNum: n } = i || {};
                    if (n > 100 && o.length - r > 100) {
                        var d = r + 100;
                        (0, a.j)();
                        return void that.fd(d);
                    }
                    return s > 0
                        ? ((0, a.j)(), void that.fd(s))
                        : (e &&
                              (0, a.i)({
                                  title: '正在加载'
                              }),
                          (0, a.D)(function () {
                              if (l) {
                                  return (0, a.f)(that.loadList(), function () {
                                      that.fc();
                                  });
                              }
                              (0, a.j)();
                          }));
                }),
                fd: (0, a._)(function (e) {
                    if (void 0 === e) {
                        e = 0;
                    }
                    return (0, a.f)((0, a.dL)(this, '#help-sell-item-' + e), function (e) {
                        return (0, a.f)(
                            a.w.pageScrollTo({
                                scrollTop: -n + e,
                                duration: 0
                            }),
                            function () {
                                return (0, a.f)((0, a.cP)(200), function () {
                                    return (0, a.a8)(
                                        a.w.pageScrollTo({
                                            scrollTop: -n + e,
                                            duration: 0
                                        })
                                    );
                                });
                            }
                        );
                    });
                })
            }
        });
        var h = (0, a.b$)({
            b: [a.cd],
            d: {
                activeOptFeedNo: '',
                listData: []
            },
            m: {
                blackHelpSellerCallback(e) {
                    this.s({
                        listData: this.listData.filter((t) => t.ownerUserNo !== e)
                    });
                },
                changeActivityCollectState(e, a) {
                    var { listData: i = [] } = this;
                    var r = i.findIndex((t) => t.activityNo === e);
                    if (r >= 0) {
                        this.s(t({}, 'listData[' + r + '].isBookmarked', !!a));
                    }
                },
                bi(e) {
                    var { activityNo: a, isBookmarked: i } = this.listData[e];
                    var r = i ? '/api/ktt_gateway/user/common/bookmark/cancel' : '/api/ktt_gateway/user/common/bookmark/add';
                    this.$click({
                        page_el_sn: i ? '5629044' : '5629043'
                    });
                    this.$baseRequest({
                        url: r,
                        convertToCamel: true,
                        convertRequestToSnake: true,
                        noErrorToast: true,
                        data: {
                            code: 'ACTIVITY_COLLECT',
                            markNo: a
                        }
                    })
                        .then(() => {
                            this.$showToast({
                                title: i ? '已取消收藏' : '收藏成功！可在个人中心查看'
                            });
                            this.s(t({}, 'listData[' + e + '].isBookmarked', !i));
                        })
                        .catch((a) => {
                            44044 === a.errorCode
                                ? (this.$showToast({
                                      title: '已取消收藏'
                                  }),
                                  this.s(t({}, 'listData[' + e + '].isBookmarked', false)))
                                : 44043 === a.errorCode
                                ? (this.$showToast({
                                      title: '收藏成功！可在个人中心查看'
                                  }),
                                  this.s(t({}, 'listData[' + e + '].isBookmarked', true)))
                                : this.$showToast({
                                      title: a.errorMsg || '操作失败，请稍后重试'
                                  });
                        });
                }
            }
        });
        function c() {
            return a.w
                .getStorage({
                    key: '102'
                })
                .then((e) => {
                    var { data: t } = e;
                    return +t;
                })
                .catch(
                    () => (
                        a.w.setStorage({
                            key: '102',
                            data: i.S.comprehensive
                        }),
                        i.S.comprehensive
                    )
                );
        }
        class p extends a.B {
            constructor(t, a) {
                if (void 0 === t) {
                    t = {};
                }
                if (void 0 === a) {
                    a = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_gateway/activity/feeds/already_help_activity',
                            $c: true,
                            $s: true
                        },
                        t
                    ),
                    pageSizeKey: 'pageSize',
                    pageNumberKey: 'pageNumber',
                    pageSize: 20,
                    key: 'activityNo',
                    name: 'AlreadyHelpSellFeedsModel',
                    useListId: true
                });
                this.options = {};
                if (a) {
                    this.options = a;
                }
            }
            formatList(e) {
                var { list: t = [] } = e || {};
                if (this.pageNumber === this.initialPageNumber && !t.length) {
                    var { url: i, data: r = {} } = this.requestConfig;
                    (0, a.K)({
                        type: 'search_empty',
                        tags: {
                            url: i,
                            tab: r.sortType,
                            isSearch: !!r.keyword
                        }
                    });
                }
                return (t || []).map((e) => (0, a.dO)(e, this.options));
            }
        }
        (0, a.p)({
            options: {
                multipleSlots: true
            },
            b: [
                d,
                h,
                a.cj,
                a.dM,
                s.h,
                (0, a.dN)({
                    showFeedsOp: true,
                    showSubscribe: true
                })
            ],
            p: {
                sortGrayEnable: [2, false],
                activitySrc: [0, ''],
                timeSpanAsAfterPriceLabel: [2, false],
                recUniversalSrc: [0, ''],
                helpSellScene: [0, ''],
                currentTab: [0, l.canTab],
                showAuthor: [2, true],
                tab: [0, ''],
                showSubscribe: [2, false],
                queryParams: [
                    3,
                    {},
                    function (e) {
                        var { isNeedQuery: t } = this;
                        t ? Object.keys(e || {}).length && this.initData() : this.initData();
                    }
                ],
                trackingData: [3, {}],
                isNeedQuery: [2, false],
                hadPromiseTag: [2, false],
                showFeedsOp: [2, false],
                canCreateModifyGroup: [2, true],
                firstNoMargin: [2, false],
                keepHelpSelledItem: [2, false],
                noMoreBgColor: [0, '#f0f0f0'],
                exClsNoMoreClass: [0, ''],
                useFrom: [0, ''],
                enableSimilarRec: [2, false],
                helpSellFeedsSupportCardAb: [2, false]
            },
            d: {
                TABS: l,
                freqShowStore: {
                    blackHelpSellerEarlyDialog: {
                        show: false,
                        showCount: 5
                    }
                }
            },
            pageLifetimes: {
                hide() {
                    this.m4();
                }
            },
            isClickItem: false,
            viewIndex: -1,
            addCombinationTimeout: 0,
            viewPortList: [],
            graySortType: i.S.comprehensive,
            canHelpSellFeedsModel: void 0,
            alreadyHelpSellFeedsModel: void 0,
            m: {
                initData() {
                    var { sortGrayEnable: e } = this;
                    return e
                        ? void 0 !== this.graySortType
                            ? this.fetchData(this.graySortType)
                            : c().then((e) => ((this.graySortType = e), this.fetchData(e)))
                        : this.fetchData();
                },
                fetchData(t) {
                    if (void 0 === t) {
                        t = i.S.comprehensive;
                    }
                    var { currentTab: a } = this;
                    var r =
                        a === l.canTab
                            ? e(
                                  {
                                      sortType: t
                                  },
                                  this.queryParams
                              )
                            : this.queryParams;
                    this.getListModel()
                        .reset()
                        .updateRequestParams({
                            data: e(
                                {
                                    historyCombinationSn: ''
                                },
                                r
                            )
                        });
                    this.isClickItem = false;
                    this.s({
                        listData: [],
                        hasMore: false,
                        preLoading: true
                    });
                    this._pO();
                    return this.loadList(true);
                },
                pL() {
                    if (!this.canHelpSellFeedsModel) {
                        var { timeSpanAsAfterPriceLabel: e, helpSellScene: t, hadPromiseTag: a } = this;
                        var i = {
                            timeSpanAsAfterPriceLabel: e,
                            hadPromiseTag: a
                        };
                        this.canHelpSellFeedsModel = 'helpSellActivity' === t ? new r.H({}, i) : 'partCommissionManage' === t ? new r.P({}, i) : new r.a({}, i);
                    }
                    return this.canHelpSellFeedsModel;
                },
                pM() {
                    if (!this.alreadyHelpSellFeedsModel) {
                        var { timeSpanAsAfterPriceLabel: e } = this;
                        this.alreadyHelpSellFeedsModel = new p(
                            {},
                            {
                                timeSpanAsAfterPriceLabel: e
                            }
                        );
                    }
                    return this.alreadyHelpSellFeedsModel;
                },
                getListModel() {
                    var { currentTab: e } = this;
                    return e === l.canTab ? this.pL() : this.pM();
                },
                _overWriteGetFeedHomePageModel() {
                    return this.getListModel();
                },
                pN(e) {
                    var { item: t } = (0, a.g)(e);
                    if (t && t.feedTypeCode === o.F.COMBINATION && 1 === t.feedSubTypeCode) {
                        this._overWriteGetFeedHomePageModel().updateRequestParams({
                            data: {
                                historyCombinationSn: t.combinationSn
                            }
                        });
                    }
                },
                _overWriteAfterGetNextPage(t) {
                    var { preFirstIndex: a, preLastIndex: i } = this;
                    var { lastLookData: r, showObserve: s, listData: o } = this;
                    var { abort: l, pageNumber: n, list: d = [] } = t;
                    if (l) {
                        return t;
                    }
                    var { lastCreatedAt: h, firstCreatedAt: c } = r || {};
                    var p = s && c;
                    if (1 === n && p) {
                        a = 0;
                        i = 0;
                    }
                    d.forEach((e, t) => {
                        if (p) {
                            if (e.createdAt > c) {
                                a += 1;
                            }
                            if (e.createdAt <= h && i > 0) {
                                i = 1 === n ? t : o.length + t;
                            }
                        }
                    });
                    var u = {};
                    if (p) {
                        u = {
                            preFirstIndex: a,
                            preLastIndex: i
                        };
                    }
                    this.s(
                        e(
                            {
                                preLoading: false
                            },
                            u
                        )
                    );
                    return t;
                },
                loadList: (0, a._)(function (e) {
                    if (void 0 === e) {
                        e = false;
                    }
                    var that = this;
                    if (e) {
                        that.t('toggleEmpty', {
                            visible: false
                        });
                        that.$showLoading({
                            title: '加载中...'
                        });
                    }
                    return (0, a.f)(
                        that.loadMoreListData(that.queryParams).catch(
                            (0, a._)(function (e) {
                                that.s({
                                    preLoading: false
                                });
                                return (0, a.a8)((0, a.dP)(e).catch(a.e));
                            })
                        ),
                        function () {
                            if (e) {
                                that.$hideLoading();
                            }
                            if (e) {
                                var { listData: a = [], hasMore: i } = that;
                                0 !== a.length ||
                                    i ||
                                    that.t('toggleEmpty', {
                                        visible: true
                                    });
                                that.t('firstPageLoaded');
                            }
                        }
                    );
                }),
                loadMore() {
                    this.loadList();
                },
                updateFeedsItem(e) {
                    this.isClickItem = true;
                    if (this.currentTab === l.canTab) {
                        this.cp(e);
                    }
                },
                handleShowTips() {
                    this.isClickItem || this.t('handleShowTips');
                },
                getFeedsListId() {
                    return this.getListModel().listId || '';
                },
                m4() {
                    if (this.enableSimilarRec) {
                        clearTimeout(this.addCombinationTimeout);
                    }
                },
                _pO() {
                    this.viewPortList = [];
                    this.m4();
                },
                handleCardEnter(e) {
                    var { index: t } = (0, a.g)(e);
                    if (this.enableSimilarRec) {
                        this.viewPortList.push(t);
                        this.viewPortList.sort((e, t) => t - e);
                        this.m4();
                        var i = this.viewPortList[1];
                        if (void 0 !== i) {
                            this.viewIndex = i;
                            this.addCombinationTimeout = setTimeout(() => {
                                this.addCombinationFeedsList(i, 2);
                            }, 5000);
                        }
                    }
                },
                handleCardLeave(e) {
                    var { index: t } = (0, a.g)(e);
                    if (this.enableSimilarRec) {
                        this.viewPortList = this.viewPortList.filter((e) => e !== t);
                        if (this.viewIndex === t) {
                            this.m4();
                        }
                    }
                },
                _overWriteHandleBlackGroup: (0, a._)(function (e) {
                    var that = this;
                    var { ownerUserNo: i, index: r, listName: s } = (0, a.g)(e);
                    return (0, a.f)(that.checkFrequencyShow('blackHelpSellerEarlyDialog'), function () {
                        var { blackHelpSellerEarlyDialog: { show: e = '' } = {} } = that.freqShowStore || {};
                        e
                            ? that
                                  .$showModal({
                                      id: 'blackHelpSellerEarlyDialog',
                                      title: '确认不看TA的帮卖团了吗？',
                                      cancelText: '我再想想',
                                      confirmText: '确认不看'
                                  })
                                  .then((e) => {
                                      var { confirm: a } = e;
                                      that.hideFrequencyShow('blackHelpSellerEarlyDialog');
                                      if (a) {
                                          that._ao(i, 1, r, s);
                                      }
                                  })
                            : that
                                  .$showModal({
                                      title: '确认不看TA的帮卖团了吗？',
                                      content: '确认后，TA的帮卖团不再出现在本页',
                                      cancelText: '我再想想',
                                      confirmText: '确认不看'
                                  })
                                  .then((e) => {
                                      var { confirm: a } = e;
                                      if (a) {
                                          that._ao(i, 1, r, s);
                                      }
                                  });
                    });
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/$/c8.js'
    }
);
require('./packageHelpSell/$/c8.js');
