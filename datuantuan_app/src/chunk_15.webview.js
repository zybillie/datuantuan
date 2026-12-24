$gwx_XC_7 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_7 || [];
        function gz$gwx_XC_7_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'wx-recycle-item']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1;
        }
        function gz$gwx_XC_7_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_7_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_7_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'recycle-view']);
                Z([3, 'v4']);
                Z([a, [3, 'height: '], [[7], [3, 'totalHeight']], [3, 'px']]);
                Z([3, 'item-size']);
                Z([3, 'position: absolute;z-index:1;width:100%;left: 0;top: 0;opacity: 0;visibility: hidden;']);
                Z([3, 'itemSize']);
                Z([3, 'top-observer']);
                Z([a, [3, 'position:absolute;left: 0;width: 100%;top: 0;height: '], [[7], [3, 'beforeHeight']], [3, 'px;']]);
                Z([3, 'aqe']);
                Z([
                    a,
                    [3, 'top: '],
                    z[7][2],
                    [3, 'px;max-height: '],
                    [
                        [2, '-'],
                        [[7], [3, 'totalHeight']],
                        [[7], [3, 'beforeHeight']]
                    ],
                    z[7][3]
                ]);
                Z([3, 'bottom-observer']);
                Z([
                    a,
                    [3, 'position:absolute;left: 0;width: 100%;top: '],
                    [[7], [3, 'endBeforeHeight']],
                    [3, 'px;height: '],
                    [
                        [2, '-'],
                        [[7], [3, 'totalHeight']],
                        [[7], [3, 'endBeforeHeight']]
                    ],
                    z[2][3]
                ]);
                Z([[7], [3, 'isLoading']]);
                Z([3, 'ac0']);
                Z([3, 'aqg']);
                Z([3, 'aqh']);
                Z([3, '正在加载中...']);
                Z([[7], [3, 'loadMoreError']]);
                Z([3, 'handleReloadList']);
                Z([3, 'aqf']);
                Z([3, '重新加载']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_2);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_2;
        }
        function gz$gwx_XC_7_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_7_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_7_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'check-main']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_3);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_3;
        }
        function gz$gwx_XC_7_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_7_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_7_4 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '!'],
                    [[7], [3, 'needJumpActivity']]
                ]);
                Z([3, 'indexFeedsLoading']);
                Z([[7], [3, 'show']]);
                Z([3, 'onTransitionEnd']);
                Z([
                    a,
                    [3, 'ibm '],
                    [
                        [2, '?:'],
                        [[7], [3, 'hide']],
                        [1, 't6'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [3, 'he '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isDiscoverTab']],
                        [1, 'ibn'],
                        [1, '']
                    ]
                ]);
                Z([a, [3, 'height: calc(100vh - '], [[7], [3, 'navBarHeight']], [3, 'px - 44rpx)']]);
                Z([3, 'cpa']);
                Z([3, 'cpb']);
                Z([1, 1000]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/ba44']]]);
                Z(z[2]);
                Z(z[3]);
                Z([a, z[4][1], z[4][2]]);
                Z([a, z[5][1], z[5][2]]);
                Z([a, z[6][1], z[6][2], z[6][3]]);
                Z(z[7]);
                Z(z[8]);
                Z(z[9]);
                Z(z[10]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_4);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_4;
        }
        function gz$gwx_XC_7_5() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_7_5) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_5;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_7_5 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'Mp']);
                Z([3, 'Mq']);
                Z([
                    [2, '||'],
                    [[7], [3, 'hsTabsStickied']],
                    [
                        [2, '!'],
                        [[7], [3, 'isBannerInHeader']]
                    ]
                ]);
                Z([1, false]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isBannerInHeader']]
                ]);
                Z(z[4]);
                Z([
                    a,
                    [3, 'bhv '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showGrayModal']],
                        [1, 'b2j'],
                        [1, '']
                    ]
                ]);
                Z([3, 'ibo ibq']);
                Z([3, 'un']);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[7], [3, 'isBannerInHeader']],
                        [
                            [2, '!'],
                            [[7], [3, 'headerShown']]
                        ]
                    ],
                    [1, 'https://promotion.pddpic.com/promo/ktt/wx/a095.png.slim.png'],
                    [1, 'https://promotion.pddpic.com/promo/ktt/wx/615b.png.slim.png']
                ]);
                Z([3, 'Mn']);
                Z([
                    a,
                    [3, 'epk '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'isBannerInHeader']],
                            [
                                [2, '!'],
                                [[7], [3, 'headerShown']]
                            ]
                        ],
                        [1, 'lw'],
                        [1, '']
                    ]
                ]);
                Z([3, '4683512']);
                Z([[6], [[7], [3, 'headerStyle']], [3, 'newSearchStyle']]);
                Z([3, 'e2g']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/ab4a']]]);
                Z([[7], [3, 'ifShowText']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showScroll']],
                    [[6], [[7], [3, 'searchScrollWord']], [3, 'length']]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'searchScrollWord']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'Mo']);
                Z([3, 'doNothing']);
                Z([3, 'kr']);
                Z([[7], [3, 'current']]);
                Z([3, '3000']);
                Z([[7], [3, 'searchScrollWord']]);
                Z([3, 'item']);
                Z([3, 'l0']);
                Z([3, 'bu3']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'value']]]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'searchScrollWord']], [3, 'length']]
                ]);
                Z([3, '搜索']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_5);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_5;
        }
        function gz$gwx_XC_7_6() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_7_6) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_6;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_7_6 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hq9']);
                Z([3, '7354991']);
                Z([3, 'ibr']);
                Z([3, 'width: 100vw;']);
                Z([[7], [3, 'innerScrollLeft']]);
                Z([3, 'display:flex;height:60rpx;']);
                Z([[7], [3, 'list']]);
                Z([3, 'index']);
                Z([3, 'onImpr']);
                Z([[6], [[7], [3, 'item']], [3, 'cateId']]);
                Z([3, 'onItemClick']);
                Z([
                    a,
                    [3, 'ibt '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'active']],
                            [[6], [[7], [3, 'item']], [3, 'cateId']]
                        ],
                        [1, 'category-item-active'],
                        [1, '']
                    ]
                ]);
                Z(z[9]);
                Z([[7], [3, 'index']]);
                Z([a, [3, 'item-'], z[13]]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'active']],
                        [[6], [[7], [3, 'item']], [3, 'cateId']]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'activeTabStyle']],
                    [[6], [[7], [3, 'item']], [3, 'tabStyle']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'icon']]);
                Z([3, 'a0n']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'iconStyle']],
                    [1, '']
                ]);
                Z(z[16]);
                Z([[6], [[7], [3, 'item']], [3, 'textImg']]);
                Z([[6], [[7], [3, 'item']], [3, 'textImgStyle']]);
                Z(z[20]);
                Z([[6], [[7], [3, 'item']], [3, 'textStyle']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'cateName']]]);
                Z([3, 'ibu']);
                Z([3, '1']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_6);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_6;
        }
        function gz$gwx_XC_7_7() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_7_7) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_7;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_7_7 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '||'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'showTabList']], [3, 'length']],
                        [1, 1]
                    ],
                    [
                        [2, '&&'],
                        [[6], [[6], [[7], [3, 'cateInfoListMap']], [[7], [3, 'tab']]], [3, 'list']],
                        [[6], [[6], [[6], [[7], [3, 'cateInfoListMap']], [[7], [3, 'tab']]], [3, 'list']], [3, 'length']]
                    ]
                ]);
                Z([3, 'Mv']);
                Z([3, 'Mw']);
                Z([3, 'Mu']);
                Z([3, 'tab-observer']);
                Z([
                    [2, '-'],
                    [[7], [3, 'navBarHeightRpx']]
                ]);
                Z([
                    a,
                    [3, 'a1f __'],
                    [[7], [3, 'pageContentBgClass']],
                    [
                        [2, '?:'],
                        [
                            [2, '=='],
                            [[7], [3, 'tab']],
                            [1, 1]
                        ],
                        [1, '1'],
                        [1, '']
                    ],
                    [3, ' switch-tab']
                ]);
                Z([
                    a,
                    [3, 'top: '],
                    [
                        [2, '-'],
                        [[7], [3, 'navBarHeight']],
                        [1, 1]
                    ],
                    [3, 'px;']
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'showTabList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'ibv']);
                Z([3, 'tabItem']);
                Z([[7], [3, 'showTabList']]);
                Z([3, 'tabCode']);
                Z([3, 'onTabSelect']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'tab']],
                            [[6], [[7], [3, 'tabItem']], [3, 'tabCode']]
                        ],
                        [1, 'h7'],
                        [1, '']
                    ],
                    [3, ' tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'showTabList']], [3, 'length']],
                            [1, 3]
                        ],
                        [1, 'iby'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'tabItem']], [3, 'tabCode']]);
                Z([[6], [[7], [3, 'tabItem']], [3, 'tabBgImg']]);
                Z([[6], [[7], [3, 'tabItem']], [3, 'tabBgImgStyle']]);
                Z(z[16]);
                Z([[6], [[7], [3, 'tabItem']], [3, 'icon']]);
                Z([3, 'a0n']);
                Z([3, 'heightFix']);
                Z(z[19]);
                Z([a, [3, ' '], [[6], [[7], [3, 'tabItem']], [3, 'tabLabel']]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'tab']],
                    [[6], [[7], [3, 'tabItem']], [3, 'tabCode']]
                ]);
                Z([3, 'ib0']);
                Z([[6], [[7], [3, 'tabItem']], [3, 'activeTabStyle']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'tabItem']], [3, 'tabCode']],
                    [[6], [[7], [3, 'HomeFeedsTabs']], [3, 'DISCOVER']]
                ]);
                Z([3, 'Mx']);
                Z([
                    [2, '&&'],
                    [[6], [[6], [[7], [3, 'freqShowStore']], [3, 'showDiscoverNewV2']], [3, 'show']],
                    [[6], [[7], [3, 'tabItem']], [3, 'tabHint']]
                ]);
                Z([[6], [[7], [3, 'tabItem']], [3, 'tabHint']]);
                Z([3, 'ibz']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'tabItem']], [3, 'tabCode']],
                    [[6], [[7], [3, 'HomeFeedsTabs']], [3, 'SUPPLYGOODSFEEDS']]
                ]);
                Z([3, 'My']);
                Z([
                    [2, '&&'],
                    [[6], [[6], [[7], [3, 'freqShowStore']], [3, 'supplyFeedsTips']], [3, 'show']],
                    [[6], [[7], [3, 'tabItem']], [3, 'tabHint']]
                ]);
                Z(z[30]);
                Z(z[31]);
                Z([3, 'Mz']);
                Z([3, '9706135']);
                Z([3, 'ibw']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!=='],
                            [[7], [3, 'tab']],
                            [1, 1]
                        ],
                        [[6], [[6], [[7], [3, 'cateInfoListMap']], [[7], [3, 'tab']]], [3, 'list']]
                    ],
                    [[6], [[6], [[6], [[7], [3, 'cateInfoListMap']], [[7], [3, 'tab']]], [3, 'list']], [3, 'length']]
                ]);
                Z([[6], [[6], [[7], [3, 'cateInfoListMap']], [[7], [3, 'tab']]], [3, 'active']]);
                Z([3, 'Mt']);
                Z([3, 'Ms']);
                Z([[6], [[6], [[7], [3, 'cateInfoListMap']], [[7], [3, 'tab']]], [3, 'list']]);
                Z([[7], [3, 'scrollLeft']]);
                Z([[7], [3, 'tab']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[7], [3, 'tab']],
                            [1, 1]
                        ],
                        [[6], [[6], [[7], [3, 'cateInfoListMap']], [[7], [3, 'tab']]], [3, 'list']]
                    ],
                    [[6], [[6], [[6], [[7], [3, 'cateInfoListMap']], [[7], [3, 'tab']]], [3, 'list']], [3, 'length']]
                ]);
                Z(z[41]);
                Z(z[42]);
                Z(z[43]);
                Z(z[44]);
                Z(z[45]);
                Z(z[46]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_7);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_7;
        }
        function gz$gwx_XC_7_8() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_7_8) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_8;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_7_8 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleHeaderShowChange']);
                Z([3, 'ay']);
                Z([[7], [3, 'headerShown']]);
                Z([[7], [3, 'headerStyle']]);
                Z([[7], [3, 'hsTabsStickied']]);
                Z([3, 'searchHeader']);
                Z([[7], [3, 'isBannerInHeader']]);
                Z([[7], [3, 'navBarHeight']]);
                Z([[6], [[7], [3, '$gray']], [3, 'showGrayModal']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isBannerInHeader']]
                ]);
                Z([3, 'e5w e5x']);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'activityBanners']], [3, 'length']],
                    [1, ''],
                    [1, 'height: 628rpx;']
                ]);
                Z(z[2]);
                Z([3, '$onPageViewTouchEnd']);
                Z([
                    a,
                    [3, 'e5z '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isBannerInHeader']],
                        [1, 'lw'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, '$gray']], [3, 'showGrayModal']],
                        [1, 'b2j'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'showCommonTips']]);
                Z([3, 'e51']);
                Z([a, [3, 'top: '], z[8], [3, 'px']]);
                Z([3, 'e52']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/0a76']]]);
                Z([3, 'e53']);
                Z([
                    a,
                    z[18][1],
                    [
                        [2, '?:'],
                        [
                            [2, '!'],
                            [[7], [3, 'isBannerInHeader']]
                        ],
                        [1, 0],
                        [[7], [3, 'navBarHeight']]
                    ],
                    z[18][3]
                ]);
                Z([[7], [3, 'pushMessage']]);
                Z([[7], [3, 'showPushNoticePop']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'activityBanners']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'activityBanners']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([[7], [3, 'activityBanners']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isBannerInHeader']],
                    [1, 'e50'],
                    [1, 'dh0']
                ]);
                Z(z[7]);
                Z([
                    a,
                    [3, 'e5w lw '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isBannerInHeader']],
                        [1, 'e5y'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isBannerInHeader']],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [1, 'top: '],
                            [
                                [2, '+'],
                                [1, 360],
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
                            ]
                        ],
                        [1, 'rpx']
                    ],
                    [1, '']
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'prepareCompAfterFeeds']],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'newcomerStraInfo']], [3, 'hasEntry']]
                    ]
                ]);
                Z([3, 'e55']);
                Z([3, 'e2j']);
                Z([3, 'e56']);
                Z([
                    a,
                    [3, 'be0 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isBannerInHeader']],
                        [1, 'lw'],
                        [1, 'dh0']
                    ]
                ]);
                Z([[6], [[7], [3, 'ACTION_PROP']], [3, 'INDEX']]);
                Z([[7], [3, 'refreshGuide']]);
                Z([3, 'e54']);
                Z([3, 'Md']);
                Z([3, 'Mm']);
                Z([3, 'L8']);
                Z([3, 'L9']);
                Z([3, 'Ma']);
                Z([3, 'Me']);
                Z([3, 'Mc']);
                Z([3, 'handleTabSelect']);
                Z([3, 'Mb']);
                Z([[7], [3, 'cateInfoListMap']]);
                Z([[7], [3, 'freqShowStore']]);
                Z([3, 'tabBar']);
                Z(z[8]);
                Z([[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']]);
                Z([[7], [3, 'pageContentBgClass']]);
                Z([[7], [3, 'scrollLeft']]);
                Z([[7], [3, 'showTabList']]);
                Z([[7], [3, 'tab']]);
                Z([3, 'page-content-list']);
                Z(z[48]);
                Z([3, 'double11Entry']);
                Z([[7], [3, 'pageShow']]);
                Z(z[55]);
                Z(z[56]);
                Z([3, 'bw6']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'tab']],
                        [[6], [[7], [3, 'HomeFeedsTabs']], [3, 'HELPSELL']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'cateInfoListMap']], [[7], [3, 'tab']]], [3, 'active']],
                        [[7], [3, 'STAR_SUB_TAB']]
                    ]
                ]);
                Z([[7], [3, 'starResourceList']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'tab']],
                        [[6], [[7], [3, 'HomeFeedsTabs']], [3, 'HELPSELL']]
                    ],
                    [
                        [2, '||'],
                        [
                            [2, '==='],
                            [[6], [[6], [[7], [3, 'cateInfoListMap']], [[7], [3, 'tab']]], [3, 'active']],
                            [1, 0]
                        ],
                        [
                            [2, '=='],
                            [[6], [[6], [[7], [3, 'cateInfoListMap']], [[7], [3, 'tab']]], [3, 'active']],
                            [1, 5]
                        ]
                    ]
                ]);
                Z([3, 'clickTopingItem']);
                Z([3, 'bxg']);
                Z([[7], [3, 'oftenSoldSupplyOwnerUerNo']]);
                Z([3, '9658953']);
                Z([3, '9658952']);
                Z([[6], [[6], [[7], [3, 'cateInfoListMap']], [[7], [3, 'tab']]], [3, 'active']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'tab']],
                        [[6], [[7], [3, 'HomeFeedsTabs']], [3, 'ALL']]
                    ],
                    [
                        [2, '||'],
                        [
                            [2, '==='],
                            [[6], [[6], [[7], [3, 'cateInfoListMap']], [[7], [3, 'tab']]], [3, 'active']],
                            [1, 10001]
                        ],
                        [
                            [2, '==='],
                            [[6], [[6], [[7], [3, 'cateInfoListMap']], [[7], [3, 'tab']]], [3, 'active']],
                            [1, 100]
                        ]
                    ]
                ]);
                Z([3, 'clickOftenItem']);
                Z([3, 'e6i']);
                Z([[7], [3, 'oftenBuyOwnerUserNo']]);
                Z([3, '9746242']);
                Z([3, '9746241']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'loadError']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'loginFail']]
                        ]
                    ],
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [
                                [2, '>'],
                                [[6], [[7], [3, 'listData']], [3, 'length']],
                                [1, 0]
                            ],
                            [[7], [3, 'hasMore']]
                        ],
                        [[7], [3, 'showSkeletonImg']]
                    ]
                ]);
                Z([
                    a,
                    [3, 'cb8 '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[6], [[6], [[7], [3, 'cateInfoListMap']], [[7], [3, 'tab']]], [3, 'list']],
                            [[6], [[6], [[6], [[7], [3, 'cateInfoListMap']], [[7], [3, 'tab']]], [3, 'list']], [3, 'length']]
                        ],
                        [1, 'e59'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'listData']], [3, 'length']],
                        [1, 0]
                    ],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, '100']);
                Z([3, 'indexFeeds']);
                Z([3, 'L0']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, 'transparent']);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'listData']], [3, 'length']],
                            [1, 1]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'loadMoreError']]
                        ]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 2000]);
                Z([
                    [2, '==='],
                    [[7], [3, 'tab']],
                    [[6], [[7], [3, 'HomeFeedsTabs']], [3, 'DISCOVER']]
                ]);
                Z([[7], [3, 'listData']]);
                Z(z[56]);
                Z([
                    [2, '==='],
                    [[7], [3, 'tab']],
                    [[6], [[7], [3, 'HomeFeedsTabs']], [3, 'SUPPLYGOODSFEEDS']]
                ]);
                Z(z[85]);
                Z(z[92]);
                Z(z[86]);
                Z(z[56]);
                Z([[7], [3, 'useRecycleView']]);
                Z([[7], [3, 'batch']]);
                Z(z[84]);
                Z([3, 'recycleId']);
                Z([3, 'itemSize']);
                Z([[7], [3, 'visibleListSize']]);
                Z([3, 'data']);
                Z([[6], [[7], [3, 'item']], [3, 'index']]);
                Z(z[72]);
                Z([[6], [[7], [3, 'item']], [3, 'data']]);
                Z([3, 'listData']);
                Z([
                    [2, '==='],
                    [[7], [3, 'tab']],
                    [[6], [[7], [3, 'HomeFeedsTabs']], [3, 'HELPSELL']]
                ]);
                Z([
                    a,
                    [3, '__'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isBannerInHeader']],
                        [1, 'border-f5'],
                        [1, 'border-ed']
                    ]
                ]);
                Z([[7], [3, 'followTemplateData']]);
                Z([[7], [3, 'hasDiscoverTab']]);
                Z([a, [3, 'feeds-'], [[6], [[6], [[7], [3, 'item']], [3, 'data']], [3, 'activityNo']]]);
                Z(z[106]);
                Z([[7], [3, 'indexFeedsSupportCardAb']]);
                Z(z[110]);
                Z(z[108]);
                Z([[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']]);
                Z([[7], [3, 'lockSubStatus']]);
                Z([[7], [3, 'lockSubStatusInited']]);
                Z([[7], [3, 'lockSubStatusVal']]);
                Z([
                    [2, '-'],
                    [
                        [2, '-'],
                        [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeight']]
                    ],
                    [1, 168]
                ]);
                Z([
                    [2, '!=='],
                    [[6], [[6], [[7], [3, 'item']], [3, 'data']], [3, 'feedsType']],
                    [1, 2]
                ]);
                Z([1, false]);
                Z(z[56]);
                Z([[7], [3, 'trackingInfo']]);
                Z([[7], [3, 'visibleList']]);
                Z(z[105]);
                Z(z[106]);
                Z([3, '_overWriteHandleBlackGroup']);
                Z([3, 'd5']);
                Z([3, 'Mk']);
                Z([3, 'handleItemClick']);
                Z([3, 'handleShare']);
                Z([3, '_LZ']);
                Z(z[72]);
                Z(z[108]);
                Z(z[109]);
                Z(z[110]);
                Z([a, z[111][1], z[111][2]]);
                Z(z[112]);
                Z(z[113]);
                Z([a, z[114][1], z[114][2]]);
                Z(z[106]);
                Z(z[116]);
                Z(z[110]);
                Z(z[108]);
                Z(z[119]);
                Z(z[120]);
                Z(z[121]);
                Z(z[122]);
                Z(z[123]);
                Z(z[124]);
                Z(z[125]);
                Z(z[56]);
                Z(z[127]);
                Z([3, 'b6j']);
                Z(z[92]);
                Z([3, 'activityNo']);
                Z(z[131]);
                Z(z[132]);
                Z(z[133]);
                Z(z[134]);
                Z(z[135]);
                Z([3, 'ci']);
                Z(z[72]);
                Z([[7], [3, 'item']]);
                Z(z[109]);
                Z(z[110]);
                Z([a, z[111][1], z[111][2]]);
                Z(z[112]);
                Z(z[113]);
                Z([a, z[114][1], [[6], [[7], [3, 'item']], [3, 'activityNo']]]);
                Z([[7], [3, 'index']]);
                Z(z[116]);
                Z(z[110]);
                Z(z[168]);
                Z(z[119]);
                Z(z[120]);
                Z(z[121]);
                Z(z[122]);
                Z(z[123]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'feedsType']],
                    [1, 2]
                ]);
                Z(z[125]);
                Z(z[56]);
                Z(z[127]);
                Z([[7], [3, 'showSkeletonImg']]);
                Z([3, 'e5_']);
                Z([3, 'hideSkeletonImg']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'listData']], [3, 'length']],
                            [1, 0]
                        ],
                        [[7], [3, 'hasMore']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ]
                ]);
                Z(z[91]);
                Z(z[8]);
                Z([[7], [3, 'needJumpActivity']]);
                Z(z[188]);
                Z([3, 'goToCreate']);
                Z([3, 'goToNewcomerStrategy']);
                Z([3, 'navToRecommendedLeader']);
                Z([3, 'handleReloadList']);
                Z(z[85]);
                Z(z[87]);
                Z(z[92]);
                Z([[7], [3, 'loadError']]);
                Z([[7], [3, 'loginFail']]);
                Z([[7], [3, 'newcomerStraInfo']]);
                Z([3, 'hideShare']);
                Z([[7], [3, 'showExternalLink']]);
                Z([[7], [3, 'sharePreLoad']]);
                Z([[7], [3, 'shareRelateInfo']]);
                Z([[7], [3, 'shareInfo']]);
                Z([[7], [3, 'sharePanelShareTrackingInfo']]);
                Z([[7], [3, 'showShare']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'needJumpActivity']]
                ]);
                Z([[7], [3, 'pageSn']]);
                Z([3, 'scrollToTop']);
                Z([
                    a,
                    [3, 'c16 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showScrollToTop']],
                        [1, 'h4'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'prepareCompAfterFeeds']]);
                Z([3, 'af']);
                Z([3, '5412839']);
                Z([3, '_wxModal']);
                Z([3, 'blackGroupEarlyDialog']);
                Z([3, 'e6h']);
                Z([3, 'dd']);
                Z([
                    3,
                    '\u70B9\u51FB\u786E\u8BA4\u540E \uFF0CTA\u7684\u56E2\u5C06\u4E0D\u5728\u5217\u8868\u51FA\u73B0\uFF1B\u5982\u9700\u5728\u672C\u9875\u91CD\u65B0\u770B\u5230TA\u7684\u56E2\uFF0C\u53EF\u9009\u62E9\u5230\u4E2A\u4EBA\u4E2D\u5FC3-\u793E\u7FA4\u7BA1\u7406\u5904\u64CD\u4F5C"\u663E\u793ATA\u7684\u56E2"\u5373\u53EF'
                ]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/c14e']]]);
                Z([[7], [3, 'touchAllGuideDialog']]);
                Z([3, 'hiddenNewSubscribeGuide']);
                Z([1, 2]);
                Z([3, '两步操作，团购活动不错过']);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'Z']);
                Z([3, '_']);
                Z([[7], [3, 'needCheckItems']]);
                Z([[7], [3, 'showOpenPacket']]);
                Z([3, 'sv']);
                Z([3, 'Ml']);
                Z([[6], [[7], [3, 'couponInfoV2']], [3, 'couponAmountDesc']]);
                Z([3, 'subscribe']);
                Z([[6], [[7], [3, 'couponInfoV2']], [3, 'ownerNickName']]);
                Z([3, 'Mi']);
                Z([3, 'Mj']);
                Z([[7], [3, 'hideSide']]);
                Z([[7], [3, 'showMakeMoneyIndexPendant']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_8);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_8;
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_7 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_7 = true;
        var x = [
            './e/dg/a.wxml',
            './e/dh/a.wxml',
            './e/en/a.wxml',
            './packageMain/pages/index/b/b/b.wxml',
            './packageMain/pages/index/b/c/b.wxml',
            './packageMain/pages/index/b/d/b.wxml',
            './packageMain/pages/index/b/e/b.wxml',
            './packageMain/pages/index/index.wxml',
            '../../../e/db/a.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx_XC_7_1();
            var aPXB = _n('v');
            _rz(z, aPXB, 'class', 0, e, s, gg);
            var tQXB = _n('slot');
            _(aPXB, tQXB);
            _(r, aPXB);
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
            var z = gz$gwx_XC_7_2();
            var bSXB = _n('v');
            _rz(z, bSXB, 'class', 0, e, s, gg);
            var xUXB = _mz(z, 'v', ['class', 1, 'style', 1], [], e, s, gg);
            _(bSXB, xUXB);
            var oVXB = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
            var fWXB = _n('slot');
            _rz(z, fWXB, 'name', 5, e, s, gg);
            _(oVXB, fWXB);
            _(bSXB, oVXB);
            var cXXB = _mz(z, 'v', ['id', 6, 'style', 1], [], e, s, gg);
            _(bSXB, cXXB);
            var hYXB = _mz(z, 'v', ['class', 8, 'style', 1], [], e, s, gg);
            var oZXB = _n('slot');
            _(hYXB, oZXB);
            _(bSXB, hYXB);
            var c1XB = _mz(z, 'v', ['id', 10, 'style', 1], [], e, s, gg);
            _(bSXB, c1XB);
            var oTXB = _v();
            _(bSXB, oTXB);
            if (_oz(z, 12, e, s, gg)) {
                oTXB.wxVkey = 1;
                var o2XB = _n('v');
                _rz(z, o2XB, 'class', 13, e, s, gg);
                var l3XB = _n('v');
                _rz(z, l3XB, 'class', 14, e, s, gg);
                _(o2XB, l3XB);
                var a4XB = _n('v');
                _rz(z, a4XB, 'class', 15, e, s, gg);
                var t5XB = _oz(z, 16, e, s, gg);
                _(a4XB, t5XB);
                _(o2XB, a4XB);
                _(oTXB, o2XB);
            } else if (_oz(z, 17, e, s, gg)) {
                oTXB.wxVkey = 2;
                var e6XB = _mz(z, 'v', ['bind:tap', 18, 'class', 1], [], e, s, gg);
                var b7XB = _oz(z, 20, e, s, gg);
                _(e6XB, b7XB);
                _(oTXB, e6XB);
            }
            oTXB.wxXCkey = 1;
            _(r, bSXB);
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
            var z = gz$gwx_XC_7_3();
            var x9XB = _n('v');
            _rz(z, x9XB, 'id', 0, e, s, gg);
            var o0XB = _n('slot');
            _(x9XB, o0XB);
            _(r, x9XB);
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
            var z = gz$gwx_XC_7_4();
            var cBYB = _v();
            _(r, cBYB);
            if (_oz(z, 0, e, s, gg)) {
                cBYB.wxVkey = 1;
                var hCYB = _mz(z, 'jr', ['needDisappear', -1, 'elementName', 1], [], e, s, gg);
                var oDYB = _v();
                _(hCYB, oDYB);
                if (_oz(z, 2, e, s, gg)) {
                    oDYB.wxVkey = 1;
                    var cEYB = _mz(z, 'v', ['bind:transitionend', 3, 'class', 1], [], e, s, gg);
                    var oFYB = _mz(z, 'v', ['class', 5, 'style', 1], [], e, s, gg);
                    _(cEYB, oFYB);
                    var lGYB = _n('v');
                    _rz(z, lGYB, 'class', 7, e, s, gg);
                    var aHYB = _mz(z, 'g', ['externalClass', 8, 'resizeWidth', 1, 'src', 2], [], e, s, gg);
                    _(lGYB, aHYB);
                    _(cEYB, lGYB);
                    _(oDYB, cEYB);
                }
                oDYB.wxXCkey = 1;
                oDYB.wxXCkey = 3;
                _(cBYB, hCYB);
            } else {
                cBYB.wxVkey = 2;
                var tIYB = _v();
                _(cBYB, tIYB);
                if (_oz(z, 11, e, s, gg)) {
                    tIYB.wxVkey = 1;
                    var eJYB = _mz(z, 'v', ['bind:transitionend', 12, 'class', 1], [], e, s, gg);
                    var bKYB = _mz(z, 'v', ['class', 14, 'style', 1], [], e, s, gg);
                    _(eJYB, bKYB);
                    var oLYB = _n('v');
                    _rz(z, oLYB, 'class', 16, e, s, gg);
                    var xMYB = _mz(z, 'g', ['externalClass', 17, 'resizeWidth', 1, 'src', 2], [], e, s, gg);
                    _(oLYB, xMYB);
                    _(eJYB, oLYB);
                    _(tIYB, eJYB);
                }
                tIYB.wxXCkey = 1;
                tIYB.wxXCkey = 3;
            }
            cBYB.wxXCkey = 1;
            cBYB.wxXCkey = 3;
            cBYB.wxXCkey = 3;
            return r;
        };
        e_[x[3]] = {
            f: m3,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[4]] = {};
        var m4 = function (e, s, r, gg) {
            var z = gz$gwx_XC_7_5();
            var fOYB = _mz(
                z,
                'el',
                [
                    'enableScrollTop',
                    -1,
                    'hideBack',
                    -1,
                    'hideHome',
                    -1,
                    'needResetOnShow',
                    -1,
                    'bind:showHeaderChange',
                    0,
                    'bind:tap',
                    1,
                    'hiddenBorder',
                    1,
                    'showHeader',
                    2,
                    'usePlace',
                    3,
                    'v2',
                    4
                ],
                [],
                e,
                s,
                gg
            );
            var cPYB = _n('v');
            _rz(z, cPYB, 'class', 6, e, s, gg);
            var hQYB = _n('v');
            _rz(z, hQYB, 'class', 7, e, s, gg);
            var oRYB = _mz(z, 'g', ['externalClass', 8, 'src', 1], [], e, s, gg);
            _(hQYB, oRYB);
            var cSYB = _mz(z, 'v', ['catchtap', 10, 'class', 1, 'data-log', 2, 'style', 3], [], e, s, gg);
            var lUYB = _mz(z, 'g', ['externalClass', 14, 'src', 1], [], e, s, gg);
            _(cSYB, lUYB);
            var oTYB = _v();
            _(cSYB, oTYB);
            if (_oz(z, 16, e, s, gg)) {
                oTYB.wxVkey = 1;
                var aVYB = _v();
                _(oTYB, aVYB);
                if (_oz(z, 17, e, s, gg)) {
                    aVYB.wxVkey = 1;
                    var tWYB = _mz(
                        z,
                        'swiper',
                        ['circular', -1, 'vertical', -1, 'autoplay', 18, 'bindanimationfinish', 1, 'catch:touchmove', 2, 'class', 3, 'current', 4, 'interval', 5],
                        [],
                        e,
                        s,
                        gg
                    );
                    var eXYB = _v();
                    _(tWYB, eXYB);
                    var bYYB = function (x1YB, oZYB, o2YB, gg) {
                        var c4YB = _mz(z, 'swiper-item', ['skipHiddenItemLayout', -1, 'class', 26], [], x1YB, oZYB, gg);
                        var h5YB = _n('v');
                        _rz(z, h5YB, 'class', 27, x1YB, oZYB, gg);
                        var o6YB = _oz(z, 28, x1YB, oZYB, gg);
                        _(h5YB, o6YB);
                        _(c4YB, h5YB);
                        _(o2YB, c4YB);
                        return o2YB;
                    };
                    eXYB.wxXCkey = 2;
                    _2z(z, 24, bYYB, e, s, gg, eXYB, 'item', 'index', 'item');
                    _(aVYB, tWYB);
                } else if (_oz(z, 29, e, s, gg)) {
                    aVYB.wxVkey = 2;
                    var c7YB = _n('text');
                    var o8YB = _oz(z, 30, e, s, gg);
                    _(c7YB, o8YB);
                    _(aVYB, c7YB);
                }
                aVYB.wxXCkey = 1;
            }
            oTYB.wxXCkey = 1;
            _(hQYB, cSYB);
            _(cPYB, hQYB);
            _(fOYB, cPYB);
            _(r, fOYB);
            return r;
        };
        e_[x[4]] = {
            f: m4,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[5]] = {};
        var m5 = function (e, s, r, gg) {
            var z = gz$gwx_XC_7_6();
            var a0YB = _n('v');
            _rz(z, a0YB, 'class', 0, e, s, gg);
            var tAZB = _mz(z, 'e', ['useNew', -1, 'log', 1], [], e, s, gg);
            var eBZB = _mz(z, 'v', ['class', 2, 'style', 1], [], e, s, gg);
            var bCZB = _mz(z, 'scroll-view', ['enableFlex', -1, 'scrollWithAnimation', -1, 'scrollX', -1, 'scrollLeft', 4, 'style', 1], [], e, s, gg);
            var oDZB = _v();
            _(bCZB, oDZB);
            var xEZB = function (fGZB, oFZB, cHZB, gg) {
                var oJZB = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 8, 'data-cate-id', 1], [], fGZB, oFZB, gg);
                var cKZB = _mz(z, 'v', ['bindtap', 10, 'class', 1, 'data-cate-id', 2, 'data-index', 3, 'id', 4, 'style', 5], [], fGZB, oFZB, gg);
                var oLZB = _v();
                _(cKZB, oLZB);
                if (_oz(z, 16, fGZB, oFZB, gg)) {
                    oLZB.wxVkey = 1;
                    var aNZB = _mz(z, 'g', ['externalClass', 17, 'externalStyle', 1, 'src', 2], [], fGZB, oFZB, gg);
                    _(oLZB, aNZB);
                }
                var lMZB = _v();
                _(cKZB, lMZB);
                if (_oz(z, 20, fGZB, oFZB, gg)) {
                    lMZB.wxVkey = 1;
                    var tOZB = _mz(z, 'g', ['externalStyle', 21, 'src', 1], [], fGZB, oFZB, gg);
                    _(lMZB, tOZB);
                } else {
                    lMZB.wxVkey = 2;
                    var ePZB = _n('text');
                    _rz(z, ePZB, 'style', 23, fGZB, oFZB, gg);
                    var bQZB = _oz(z, 24, fGZB, oFZB, gg);
                    _(ePZB, bQZB);
                    _(lMZB, ePZB);
                }
                oLZB.wxXCkey = 1;
                oLZB.wxXCkey = 3;
                lMZB.wxXCkey = 1;
                lMZB.wxXCkey = 3;
                _(oJZB, cKZB);
                _(cHZB, oJZB);
                return cHZB;
            };
            oDZB.wxXCkey = 4;
            _2z(z, 6, xEZB, e, s, gg, oDZB, 'item', 'index', 'index');
            var oRZB = _n('v');
            _rz(z, oRZB, 'class', 25, e, s, gg);
            var xSZB = _oz(z, 26, e, s, gg);
            _(oRZB, xSZB);
            _(bCZB, oRZB);
            _(eBZB, bCZB);
            _(tAZB, eBZB);
            _(a0YB, tAZB);
            _(r, a0YB);
            return r;
        };
        e_[x[5]] = {
            f: m5,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[6]] = {};
        var m6 = function (e, s, r, gg) {
            var z = gz$gwx_XC_7_7();
            var fUZB = _v();
            _(r, fUZB);
            if (_oz(z, 0, e, s, gg)) {
                fUZB.wxVkey = 1;
                var hWZB = _mz(z, 'e', ['longObserver', -1, 'bind:onEnter', 1, 'bind:onImpr', 1, 'bind:onLeave', 2, 'id', 3, 'rootTop', 4], [], e, s, gg);
                _(fUZB, hWZB);
                var oXZB = _mz(z, 'v', ['class', 6, 'style', 1], [], e, s, gg);
                var cYZB = _v();
                _(oXZB, cYZB);
                if (_oz(z, 8, e, s, gg)) {
                    cYZB.wxVkey = 1;
                    var l1ZB = _n('v');
                    _rz(z, l1ZB, 'class', 9, e, s, gg);
                    var a2ZB = _v();
                    _(l1ZB, a2ZB);
                    var t3ZB = function (b5ZB, e4ZB, o6ZB, gg) {
                        var o8ZB = _mz(z, 'v', ['bindtap', 13, 'class', 1, 'data-tab', 2], [], b5ZB, e4ZB, gg);
                        var f9ZB = _v();
                        _(o8ZB, f9ZB);
                        if (_oz(z, 16, b5ZB, e4ZB, gg)) {
                            f9ZB.wxVkey = 1;
                            var cC1B = _mz(z, 'g', ['externalStyle', 17, 'src', 1], [], b5ZB, e4ZB, gg);
                            _(f9ZB, cC1B);
                        } else if (_oz(z, 19, b5ZB, e4ZB, gg)) {
                            f9ZB.wxVkey = 2;
                            var oD1B = _mz(z, 'g', ['externalClass', 20, 'mode', 1, 'src', 2], [], b5ZB, e4ZB, gg);
                            _(f9ZB, oD1B);
                        } else {
                            f9ZB.wxVkey = 3;
                            var lE1B = _oz(z, 23, b5ZB, e4ZB, gg);
                            _(f9ZB, lE1B);
                        }
                        var c0ZB = _v();
                        _(o8ZB, c0ZB);
                        if (_oz(z, 24, b5ZB, e4ZB, gg)) {
                            c0ZB.wxVkey = 1;
                            var aF1B = _mz(z, 'v', ['class', 25, 'style', 1], [], b5ZB, e4ZB, gg);
                            _(c0ZB, aF1B);
                        }
                        var hA1B = _v();
                        _(o8ZB, hA1B);
                        if (_oz(z, 27, b5ZB, e4ZB, gg)) {
                            hA1B.wxVkey = 1;
                            var eH1B = _n('e');
                            _rz(z, eH1B, 'bind:onImpr', 28, b5ZB, e4ZB, gg);
                            _(hA1B, eH1B);
                            var tG1B = _v();
                            _(hA1B, tG1B);
                            if (_oz(z, 29, b5ZB, e4ZB, gg)) {
                                tG1B.wxVkey = 1;
                                var bI1B = _mz(z, 'b4', ['pureText', -1, 'content', 30, 'externalClass', 1], [], b5ZB, e4ZB, gg);
                                _(tG1B, bI1B);
                            }
                            tG1B.wxXCkey = 1;
                            tG1B.wxXCkey = 3;
                        }
                        var oB1B = _v();
                        _(o8ZB, oB1B);
                        if (_oz(z, 32, b5ZB, e4ZB, gg)) {
                            oB1B.wxVkey = 1;
                            var xK1B = _n('e');
                            _rz(z, xK1B, 'bind:onImpr', 33, b5ZB, e4ZB, gg);
                            _(oB1B, xK1B);
                            var oJ1B = _v();
                            _(oB1B, oJ1B);
                            if (_oz(z, 34, b5ZB, e4ZB, gg)) {
                                oJ1B.wxVkey = 1;
                                var oL1B = _mz(z, 'b4', ['pureText', -1, 'content', 35, 'externalClass', 1], [], b5ZB, e4ZB, gg);
                                _(oJ1B, oL1B);
                            }
                            oJ1B.wxXCkey = 1;
                            oJ1B.wxXCkey = 3;
                        }
                        f9ZB.wxXCkey = 1;
                        f9ZB.wxXCkey = 3;
                        f9ZB.wxXCkey = 3;
                        c0ZB.wxXCkey = 1;
                        hA1B.wxXCkey = 1;
                        hA1B.wxXCkey = 3;
                        oB1B.wxXCkey = 1;
                        oB1B.wxXCkey = 3;
                        _(o6ZB, o8ZB);
                        return o6ZB;
                    };
                    a2ZB.wxXCkey = 4;
                    _2z(z, 11, t3ZB, e, s, gg, a2ZB, 'tabItem', 'index', 'tabCode');
                    var fM1B = _mz(z, 'e', ['useNew', -1, 'bindtap', 37, 'log', 1, 'observerClass', 2], [], e, s, gg);
                    _(l1ZB, fM1B);
                    _(cYZB, l1ZB);
                }
                var oZZB = _v();
                _(oXZB, oZZB);
                if (_oz(z, 40, e, s, gg)) {
                    oZZB.wxVkey = 1;
                    var cN1B = _mz(z, 'xe', ['active', 41, 'bind:impr', 1, 'bind:select', 2, 'list', 3, 'scrollLeft', 4, 'tab', 5], [], e, s, gg);
                    _(oZZB, cN1B);
                }
                cYZB.wxXCkey = 1;
                cYZB.wxXCkey = 3;
                oZZB.wxXCkey = 1;
                oZZB.wxXCkey = 3;
                _(fUZB, oXZB);
                var cVZB = _v();
                _(fUZB, cVZB);
                if (_oz(z, 47, e, s, gg)) {
                    cVZB.wxVkey = 1;
                    var hO1B = _mz(z, 'xe', ['active', 48, 'bind:impr', 1, 'bind:select', 2, 'list', 3, 'scrollLeft', 4, 'tab', 5], [], e, s, gg);
                    _(cVZB, hO1B);
                }
                cVZB.wxXCkey = 1;
                cVZB.wxXCkey = 3;
            }
            fUZB.wxXCkey = 1;
            fUZB.wxXCkey = 3;
            return r;
        };
        e_[x[6]] = {
            f: m6,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[7]] = {};
        var m7 = function (e, s, r, gg) {
            var z = gz$gwx_XC_7_8();
            var cQ1B = _n('r');
            _rz(z, cQ1B, 'style', 0, e, s, gg);
            var oR1B = e_[x[7]].j;
            var xY1B = _mz(
                z,
                'pi',
                [
                    'bind:headerShowChange',
                    1,
                    'bind:pageClick',
                    1,
                    'headerShown',
                    2,
                    'headerStyle',
                    3,
                    'hsTabsStickied',
                    4,
                    'id',
                    5,
                    'isBannerInHeader',
                    6,
                    'navBarHeight',
                    7,
                    'showGrayModal',
                    8
                ],
                [],
                e,
                s,
                gg
            );
            _(cQ1B, xY1B);
            var lS1B = _v();
            _(cQ1B, lS1B);
            if (_oz(z, 10, e, s, gg)) {
                lS1B.wxVkey = 1;
                var oZ1B = _mz(z, 'v', ['class', 11, 'style', 1], [], e, s, gg);
                _(lS1B, oZ1B);
            }
            var f11B = _mz(z, 'v', ['bind:tap', 13, 'bind:touchend', 1, 'class', 2], [], e, s, gg);
            var c21B = _v();
            _(f11B, c21B);
            if (_oz(z, 16, e, s, gg)) {
                c21B.wxVkey = 1;
                var c51B = _mz(z, 'v', ['class', 17, 'style', 1], [], e, s, gg);
                var o61B = _mz(z, 'g', ['externalClass', 19, 'src', 1], [], e, s, gg);
                _(c51B, o61B);
                _(c21B, c51B);
            }
            var l71B = _mz(z, 'v', ['class', 21, 'style', 1], [], e, s, gg);
            var a81B = _mz(z, 'o5', ['message', 23, 'show', 1], [], e, s, gg);
            _(l71B, a81B);
            _(f11B, l71B);
            var h31B = _v();
            _(f11B, h31B);
            if (_oz(z, 25, e, s, gg)) {
                h31B.wxVkey = 1;
                var t91B = _mz(z, 'o9', ['displayBanners', 26, 'externalClass', 1, 'isInHeader', 2], [], e, s, gg);
                _(h31B, t91B);
            }
            var e01B = _mz(z, 'v', ['class', 29, 'style', 1], [], e, s, gg);
            _(f11B, e01B);
            var o41B = _v();
            _(f11B, o41B);
            if (_oz(z, 31, e, s, gg)) {
                o41B.wxVkey = 1;
                var bA2B = _mz(
                    z,
                    'cs',
                    ['buttonClass', 32, 'containerClass', 1, 'deleteClass', 2, 'externalClass', 3, 'publicNumber', 4, 'refresh', 5, 'textClass', 6],
                    [],
                    e,
                    s,
                    gg
                );
                _(o41B, bA2B);
            }
            var oB2B = _n('v');
            var xC2B = _mz(
                z,
                'pj',
                [
                    'bind:discoverTipsImpr',
                    39,
                    'bind:receiveCoupon',
                    1,
                    'bind:secondTabImpr',
                    2,
                    'bind:secondTabSelect',
                    3,
                    'bind:sticky',
                    4,
                    'bind:supplyFeedsTipsImpr',
                    5,
                    'bind:tabBarImpr',
                    6,
                    'bind:tabSelect',
                    7,
                    'bind:unSticky',
                    8,
                    'cateInfoListMap',
                    9,
                    'freqShowStore',
                    10,
                    'id',
                    11,
                    'navBarHeight',
                    12,
                    'navBarHeightRpx',
                    13,
                    'pageContentBgClass',
                    14,
                    'scrollLeft',
                    15,
                    'showTabList',
                    16,
                    'tab',
                    17
                ],
                [],
                e,
                s,
                gg
            );
            _(oB2B, xC2B);
            var oD2B = _n('v');
            _rz(z, oD2B, 'id', 57, e, s, gg);
            var cI2B = _mz(z, 'pe', ['cateInfoListMap', 58, 'id', 1, 'pageShow', 2, 'showTabList', 3, 'tab', 4], [], e, s, gg);
            _(oD2B, cI2B);
            var oJ2B = _n('n3');
            _rz(z, oJ2B, 'wrapClass', 63, e, s, gg);
            _(oD2B, oJ2B);
            var fE2B = _v();
            _(oD2B, fE2B);
            if (_oz(z, 64, e, s, gg)) {
                fE2B.wxVkey = 1;
                var lK2B = _n('pb');
                _rz(z, lK2B, 'starResourceList', 65, e, s, gg);
                _(fE2B, lK2B);
            }
            var cF2B = _v();
            _(oD2B, cF2B);
            if (_oz(z, 66, e, s, gg)) {
                cF2B.wxVkey = 1;
                var aL2B = _mz(
                    z,
                    'n8',
                    ['bind:clickTopingItem', 67, 'externalClass', 1, 'oftenSoldSupplyOwnerUerNo', 2, 'pageElSn', 3, 'pageSectionSn', 4, 'tableName', 5],
                    [],
                    e,
                    s,
                    gg
                );
                _(cF2B, aL2B);
            }
            var hG2B = _v();
            _(oD2B, hG2B);
            if (_oz(z, 73, e, s, gg)) {
                hG2B.wxVkey = 1;
                var tM2B = _mz(z, 'pd', ['bind:clickOftenItem', 74, 'externalClass', 1, 'oftenBuyOwnerUserNo', 2, 'pageElSn', 3, 'pageSectionSn', 4], [], e, s, gg);
                _(hG2B, tM2B);
            }
            var oH2B = _v();
            _(oD2B, oH2B);
            if (_oz(z, 79, e, s, gg)) {
                oH2B.wxVkey = 1;
                var eN2B = _n('v');
                _rz(z, eN2B, 'class', 80, e, s, gg);
                var bO2B = _v();
                _(eN2B, bO2B);
                if (_oz(z, 81, e, s, gg)) {
                    bO2B.wxVkey = 1;
                    var xQ2B = _mz(z, 'jr', ['checkElementHeight', 82, 'elementName', 1], [], e, s, gg);
                    var oR2B = _mz(
                        z,
                        's',
                        ['reload', -1, 'bind:loadMore', 84, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreBgColor', 4, 'noMoreText', 5, 'rootMargin', 6],
                        [],
                        e,
                        s,
                        gg
                    );
                    var fS2B = _v();
                    _(oR2B, fS2B);
                    if (_oz(z, 91, e, s, gg)) {
                        fS2B.wxVkey = 1;
                        var cT2B = _mz(z, 'jv', ['listData', 92, 'tab', 1], [], e, s, gg);
                        _(fS2B, cT2B);
                    } else if (_oz(z, 94, e, s, gg)) {
                        fS2B.wxVkey = 2;
                        var hU2B = _mz(z, 'o8', ['hasMore', 95, 'listData', 1, 'loadMoreError', 2, 'tab', 3], [], e, s, gg);
                        _(fS2B, hU2B);
                    } else if (_oz(z, 99, e, s, gg)) {
                        fS2B.wxVkey = 3;
                        var oV2B = _mz(z, 'lw', ['batch', 100, 'bind:loadMore', 1, 'id', 2], [], e, s, gg);
                        var cW2B = _n('v');
                        _rz(z, cW2B, 'slot', 103, e, s, gg);
                        var oX2B = _v();
                        _(cW2B, oX2B);
                        var lY2B = function (t12B, aZ2B, e22B, gg) {
                            var o42B = _mz(z, 'lx', ['itemSize', -1, 'index', 106], [], t12B, aZ2B, gg);
                            var x52B = _mz(
                                z,
                                'h0',
                                [
                                    'showActivityBuyBtn',
                                    -1,
                                    'showHelpSellSelfGroup',
                                    -1,
                                    'showSubscribe',
                                    -1,
                                    'showVipTag',
                                    -1,
                                    'hadPromiseTag',
                                    -1,
                                    'cateId',
                                    107,
                                    'data-item',
                                    1,
                                    'data-list-name',
                                    2,
                                    'enableSimilarRec',
                                    3,
                                    'externalClass',
                                    4,
                                    'followTemplateData',
                                    5,
                                    'hasDiscoverTab',
                                    6,
                                    'id',
                                    7,
                                    'index',
                                    8,
                                    'indexFeedsSupportCardAb',
                                    9,
                                    'isHelpSellTab',
                                    10,
                                    'item',
                                    11,
                                    'locationSubscribeMessage',
                                    12,
                                    'lockSubStatus',
                                    13,
                                    'lockSubStatusInited',
                                    14,
                                    'lockSubStatusVal',
                                    15,
                                    'rootTop',
                                    16,
                                    'showFeedsOp',
                                    17,
                                    'showMinPriceOnly',
                                    18,
                                    'tab',
                                    19,
                                    'trackingInfo',
                                    20
                                ],
                                [],
                                t12B,
                                aZ2B,
                                gg
                            );
                            _(o42B, x52B);
                            _(e22B, o42B);
                            return e22B;
                        };
                        oX2B.wxXCkey = 4;
                        _2z(z, 104, lY2B, e, s, gg, oX2B, 'item', 'index', 'data');
                        _(oV2B, cW2B);
                        var o62B = _v();
                        _(oV2B, o62B);
                        var f72B = function (h92B, c82B, o02B, gg) {
                            var oB3B = _n('lx');
                            _rz(z, oB3B, 'index', 130, h92B, c82B, gg);
                            var lC3B = _mz(
                                z,
                                'h0',
                                [
                                    'showActivityBuyBtn',
                                    -1,
                                    'showHelpSellSelfGroup',
                                    -1,
                                    'showSubscribe',
                                    -1,
                                    'showVipTag',
                                    -1,
                                    'hadPromiseTag',
                                    -1,
                                    'data-enable-preload',
                                    -1,
                                    'bind:handleBlackGroup',
                                    131,
                                    'bind:moreOperate',
                                    1,
                                    'bind:onChangeSubscribe',
                                    2,
                                    'bind:onClick',
                                    3,
                                    'bind:onShare',
                                    4,
                                    'bind:updateFeedsItemEvent',
                                    5,
                                    'cateId',
                                    6,
                                    'data-item',
                                    7,
                                    'data-list-name',
                                    8,
                                    'enableSimilarRec',
                                    9,
                                    'externalClass',
                                    10,
                                    'followTemplateData',
                                    11,
                                    'hasDiscoverTab',
                                    12,
                                    'id',
                                    13,
                                    'index',
                                    14,
                                    'indexFeedsSupportCardAb',
                                    15,
                                    'isHelpSellTab',
                                    16,
                                    'item',
                                    17,
                                    'locationSubscribeMessage',
                                    18,
                                    'lockSubStatus',
                                    19,
                                    'lockSubStatusInited',
                                    20,
                                    'lockSubStatusVal',
                                    21,
                                    'rootTop',
                                    22,
                                    'showFeedsOp',
                                    23,
                                    'showMinPriceOnly',
                                    24,
                                    'tab',
                                    25,
                                    'trackingInfo',
                                    26
                                ],
                                [],
                                h92B,
                                c82B,
                                gg
                            );
                            _(oB3B, lC3B);
                            _(o02B, oB3B);
                            return o02B;
                        };
                        o62B.wxXCkey = 4;
                        _2z(z, 128, f72B, e, s, gg, o62B, 'item', 'index', 'data');
                        _(fS2B, oV2B);
                    } else {
                        fS2B.wxVkey = 4;
                        var aD3B = _n('v');
                        _rz(z, aD3B, 'class', 158, e, s, gg);
                        var tE3B = _v();
                        _(aD3B, tE3B);
                        var eF3B = function (oH3B, bG3B, xI3B, gg) {
                            var fK3B = _mz(
                                z,
                                'h0',
                                [
                                    'showActivityBuyBtn',
                                    -1,
                                    'showHelpSellSelfGroup',
                                    -1,
                                    'showSubscribe',
                                    -1,
                                    'showVipTag',
                                    -1,
                                    'hadPromiseTag',
                                    -1,
                                    'data-enable-preload',
                                    -1,
                                    'bind:handleBlackGroup',
                                    161,
                                    'bind:moreOperate',
                                    1,
                                    'bind:onChangeSubscribe',
                                    2,
                                    'bind:onClick',
                                    3,
                                    'bind:onShare',
                                    4,
                                    'bind:updateFeedsItemEvent',
                                    5,
                                    'cateId',
                                    6,
                                    'data-item',
                                    7,
                                    'data-list-name',
                                    8,
                                    'enableSimilarRec',
                                    9,
                                    'externalClass',
                                    10,
                                    'followTemplateData',
                                    11,
                                    'hasDiscoverTab',
                                    12,
                                    'id',
                                    13,
                                    'index',
                                    14,
                                    'indexFeedsSupportCardAb',
                                    15,
                                    'isHelpSellTab',
                                    16,
                                    'item',
                                    17,
                                    'locationSubscribeMessage',
                                    18,
                                    'lockSubStatus',
                                    19,
                                    'lockSubStatusInited',
                                    20,
                                    'lockSubStatusVal',
                                    21,
                                    'rootTop',
                                    22,
                                    'showFeedsOp',
                                    23,
                                    'showMinPriceOnly',
                                    24,
                                    'tab',
                                    25,
                                    'trackingInfo',
                                    26
                                ],
                                [],
                                oH3B,
                                bG3B,
                                gg
                            );
                            _(xI3B, fK3B);
                            return xI3B;
                        };
                        tE3B.wxXCkey = 4;
                        _2z(z, 159, eF3B, e, s, gg, tE3B, 'item', 'index', 'activityNo');
                        _(fS2B, aD3B);
                    }
                    fS2B.wxXCkey = 1;
                    fS2B.wxXCkey = 3;
                    fS2B.wxXCkey = 3;
                    fS2B.wxXCkey = 3;
                    fS2B.wxXCkey = 3;
                    _(xQ2B, oR2B);
                    _(bO2B, xQ2B);
                }
                var oP2B = _v();
                _(eN2B, oP2B);
                if (_oz(z, 188, e, s, gg)) {
                    oP2B.wxVkey = 1;
                    var cL3B = _n('v');
                    _rz(z, cL3B, 'class', 189, e, s, gg);
                    var hM3B = _mz(z, 'ph', ['bind:hide', 190, 'hide', 1, 'isDiscoverTab', 2, 'navBarHeight', 3, 'needJumpActivity', 4, 'show', 5], [], e, s, gg);
                    _(cL3B, hM3B);
                    _(oP2B, cL3B);
                }
                bO2B.wxXCkey = 1;
                bO2B.wxXCkey = 3;
                oP2B.wxXCkey = 1;
                oP2B.wxXCkey = 3;
                _(oH2B, eN2B);
            }
            fE2B.wxXCkey = 1;
            fE2B.wxXCkey = 3;
            cF2B.wxXCkey = 1;
            cF2B.wxXCkey = 3;
            hG2B.wxXCkey = 1;
            hG2B.wxXCkey = 3;
            oH2B.wxXCkey = 1;
            oH2B.wxXCkey = 3;
            _(oB2B, oD2B);
            _(f11B, oB2B);
            var oN3B = _mz(
                z,
                'pf',
                [
                    'bind:goToCreate',
                    196,
                    'bind:goToNewcomerStrategy',
                    1,
                    'bind:navToRecommendedLeader',
                    2,
                    'bind:reload',
                    3,
                    'hasMore',
                    4,
                    'isLoading',
                    5,
                    'listData',
                    6,
                    'loadError',
                    7,
                    'loginFail',
                    8,
                    'newcomerStraInfo',
                    9
                ],
                [],
                e,
                s,
                gg
            );
            _(f11B, oN3B);
            c21B.wxXCkey = 1;
            c21B.wxXCkey = 3;
            h31B.wxXCkey = 1;
            h31B.wxXCkey = 3;
            o41B.wxXCkey = 1;
            o41B.wxXCkey = 3;
            _(cQ1B, f11B);
            var cO3B = _mz(
                z,
                'eu',
                [
                    'canShowShortLink',
                    -1,
                    'directWxShareImage',
                    -1,
                    'useWxShareImageMenu',
                    -1,
                    'wordPassword',
                    -1,
                    'bind:close',
                    206,
                    'externalLink',
                    1,
                    'preLoad',
                    2,
                    'relateInfo',
                    3,
                    'shareInfo',
                    4,
                    'shareTrackingInfo',
                    5,
                    'show',
                    6
                ],
                [],
                e,
                s,
                gg
            );
            _(cQ1B, cO3B);
            var aT1B = _v();
            _(cQ1B, aT1B);
            if (_oz(z, 213, e, s, gg)) {
                aT1B.wxVkey = 1;
                var oP3B = _mz(z, 'e7', ['checkCaptainSubscribe', -1, 'pageSn', 214], [], e, s, gg);
                _(aT1B, oP3B);
            }
            var lQ3B = _mz(z, 'v', ['bind:tap', 215, 'class', 1], [], e, s, gg);
            _(cQ1B, lQ3B);
            var tU1B = _v();
            _(cQ1B, tU1B);
            if (_oz(z, 217, e, s, gg)) {
                tU1B.wxVkey = 1;
                var aR3B = _mz(z, 'o_', ['bind:toShopCart', 218, 'log', 1], [], e, s, gg);
                _(tU1B, aR3B);
            }
            _ic(x[8], e_, x[7], e, s, cQ1B, gg);
            var tS3B = _n('an');
            _rz(z, tS3B, 'id', 220, e, s, gg);
            _(cQ1B, tS3B);
            var eT3B = _mz(z, 'i', ['customWXContentSlot', -1, 'overDialog', -1, 'wxModal', -1, 'id', 221], [], e, s, gg);
            var bU3B = _n('v');
            _rz(z, bU3B, 'class', 222, e, s, gg);
            var oV3B = _n('v');
            _rz(z, oV3B, 'class', 223, e, s, gg);
            var xW3B = _oz(z, 224, e, s, gg);
            _(oV3B, xW3B);
            _(bU3B, oV3B);
            var oX3B = _n('g');
            _rz(z, oX3B, 'src', 225, e, s, gg);
            _(bU3B, oX3B);
            _(eT3B, bU3B);
            _(cQ1B, eT3B);
            var eV1B = _v();
            _(cQ1B, eV1B);
            if (_oz(z, 226, e, s, gg)) {
                eV1B.wxVkey = 1;
                var fY3B = _mz(z, 'pa', ['bind:hiddenNewSubscribeGuide', 227, 'limitsLineNumber', 1, 'title', 2], [], e, s, gg);
                _(eV1B, fY3B);
            }
            var bW1B = _v();
            _(cQ1B, bW1B);
            if (_oz(z, 230, e, s, gg)) {
                bW1B.wxVkey = 1;
                var cZ3B = _mz(z, 'a1', ['bind:close', 231, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(bW1B, cZ3B);
            }
            var oX1B = _v();
            _(cQ1B, oX1B);
            if (_oz(z, 234, e, s, gg)) {
                oX1B.wxVkey = 1;
                var h13B = _mz(z, 'dx', ['bind:close', 235, 'bind:usePacket', 1, 'maxAmount', 2, 'redPacketType', 3, 'userName', 4], [], e, s, gg);
                _(oX1B, h13B);
            }
            var o23B = _mz(z, 'pg', ['bind:click', 240, 'bind:close', 1, 'hideSide', 2, 'show', 3], [], e, s, gg);
            _(cQ1B, o23B);
            var c33B = _n('pc');
            _(cQ1B, c33B);
            lS1B.wxXCkey = 1;
            aT1B.wxXCkey = 1;
            aT1B.wxXCkey = 3;
            tU1B.wxXCkey = 1;
            tU1B.wxXCkey = 3;
            eV1B.wxXCkey = 1;
            eV1B.wxXCkey = 3;
            bW1B.wxXCkey = 1;
            bW1B.wxXCkey = 3;
            oX1B.wxXCkey = 1;
            oX1B.wxXCkey = 3;
            oR1B.pop();
            _(r, cQ1B);
            return r;
        };
        e_[x[7]] = {
            f: m7,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        if (path && e_[path]) {
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx_XC_7';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                if (typeof outerGlobal.__webview_engine_version__ != 'undefined' && outerGlobal.__webview_engine_version__ + 0.000001 >= 0.020001 && outerGlobal.__mergeData__) {
                    env = outerGlobal.__mergeData__(env, dd);
                }
                try {
                    main(env, {}, root, global);
                    _tsd(root);
                    if (typeof outerGlobal.__webview_engine_version__ == 'undefined' || outerGlobal.__webview_engine_version__ + 0.000001 < 0.010001) {
                        return _ev(root);
                    }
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
    $gwx_XC_7();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/dg/a.wxml'] = [$gwx_XC_7, './e/dg/a.wxml'];
} else {
    __wxAppCode__['e/dg/a.wxml'] = $gwx_XC_7('./e/dg/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/dh/a.wxml'] = [$gwx_XC_7, './e/dh/a.wxml'];
} else {
    __wxAppCode__['e/dh/a.wxml'] = $gwx_XC_7('./e/dh/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/en/a.wxml'] = [$gwx_XC_7, './e/en/a.wxml'];
} else {
    __wxAppCode__['e/en/a.wxml'] = $gwx_XC_7('./e/en/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMain/pages/index/b/b/b.wxml'] = [$gwx_XC_7, './packageMain/pages/index/b/b/b.wxml'];
} else {
    __wxAppCode__['packageMain/pages/index/b/b/b.wxml'] = $gwx_XC_7('./packageMain/pages/index/b/b/b.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMain/pages/index/b/c/b.wxml'] = [$gwx_XC_7, './packageMain/pages/index/b/c/b.wxml'];
} else {
    __wxAppCode__['packageMain/pages/index/b/c/b.wxml'] = $gwx_XC_7('./packageMain/pages/index/b/c/b.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMain/pages/index/b/d/b.wxml'] = [$gwx_XC_7, './packageMain/pages/index/b/d/b.wxml'];
} else {
    __wxAppCode__['packageMain/pages/index/b/d/b.wxml'] = $gwx_XC_7('./packageMain/pages/index/b/d/b.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMain/pages/index/b/e/b.wxml'] = [$gwx_XC_7, './packageMain/pages/index/b/e/b.wxml'];
} else {
    __wxAppCode__['packageMain/pages/index/b/e/b.wxml'] = $gwx_XC_7('./packageMain/pages/index/b/e/b.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMain/pages/index/index.wxml'] = [$gwx_XC_7, './packageMain/pages/index/index.wxml'];
} else {
    __wxAppCode__['packageMain/pages/index/index.wxml'] = $gwx_XC_7('./packageMain/pages/index/index.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['e/dg/a.wxss'] = setCssToHead(['.', [1], 'wx-recycle-item{overflow:hidden}\n'], undefined, {
        path: './e/dg/a.wxss'
    });
    __wxAppCode__['e/dh/a.wxss'] = setCssToHead(
        [
            '@keyframes loading-animation-recycle-view{0%{transform:rotate(0deg)}\nto{transform:rotate(1turn)}\n}.',
            [1],
            'recycle-view{position:relative}\n.',
            [1],
            'v4{opacity:0}\n.',
            [1],
            'aqe{left:0;overflow:auto;position:absolute;right:0;top:0}\n.',
            [1],
            'aqf{border:',
            [0, 2],
            ' solid #07c160;border-radius:',
            [0, 8],
            ';color:#07c160;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';line-height:',
            [0, 60],
            ';margin:',
            [0, 48],
            ' 0;text-align:center;width:',
            [0, 176],
            '}\n.',
            [1],
            'ac0{align-items:center;display:flex;flex-direction:row;justify-content:center}\n.',
            [1],
            'aqg{animation:loading-animation-recycle-view 1s linear 0s infinite;background-image:url(https://promotion.pddpic.com/promo/ktt/wx/b34d.png.slim.png);background-repeat:no-repeat;background-size:contain;height:',
            [0, 30],
            ';margin:',
            [0, 0.18],
            ' 0 ',
            [0, 0.13],
            ';width:',
            [0, 30],
            '}\n.',
            [1],
            'aqh{color:#ccc;font-size:',
            [0, 24],
            ';line-height:',
            [0, 24],
            ';padding-left:',
            [0, 14],
            '}\n'
        ],
        undefined,
        {
            path: './e/dh/a.wxss'
        }
    );
    __wxAppCode__['e/en/a.wxss'] = setCssToHead([], undefined, {
        path: './e/en/a.wxss'
    });
    __wxAppCode__['packageMain/pages/index/b/b/b.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ibm{left:0;opacity:1;overflow:hidden;pointer-events:none;position:absolute;top:0;transition:opacity .5s ease-in;width:100%;z-index:100}\n.',
            [1],
            'ibm.',
            [1],
            't6{opacity:0}\n.',
            [1],
            'ibm .',
            [1],
            'he{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/3940.png.slim.png");background-repeat:repeat-y;background-size:',
            [0, 702],
            ' ',
            [0, 716],
            ';border-radius:',
            [0, 20],
            ';height:',
            [0, 1200],
            ';margin:auto;overflow:hidden;width:',
            [0, 702],
            '}\n.',
            [1],
            'ibm .',
            [1],
            'he.',
            [1],
            'ibn{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/7224.png.slim.png");background-size:',
            [0, 708],
            ' ',
            [0, 528],
            ';width:',
            [0, 708],
            '}\n.',
            [1],
            'ibm .',
            [1],
            'cpa{animation:light-indexSkeleton 1.25s linear .5s infinite;height:100%;left:0;opacity:0;pointer-events:none;position:absolute;top:0;transform:translate3d(-100%,-100%,0);width:100%}\n.',
            [1],
            'ibm .',
            [1],
            'cpa .',
            [1],
            'cpb{display:flex;height:',
            [0, 1200],
            ';pointer-events:none;width:',
            [0, 750],
            '}\n@keyframes light-indexSkeleton{0%{opacity:1;transform:translate3d(-100%,-100%,0)}\n80%{opacity:1;transform:translate3d(100%,100%,0)}\n100%{opacity:1;transform:translate3d(100%,100%,0)}\n}'
        ],
        undefined,
        {
            path: './packageMain/pages/index/b/b/b.wxss'
        }
    );
    __wxAppCode__['packageMain/pages/index/b/c/b.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bhv{align-items:center;color:#fff;display:flex;height:',
            [0, 60],
            ';position:relative;width:100%;z-index:999}\n.',
            [1],
            'ibo{padding-left:',
            [0, 24],
            '}\n.',
            [1],
            'ibo .',
            [1],
            'epk{align-items:center;background:#fff;border:',
            [0, 2],
            ' solid #f0f0f0;border-radius:',
            [0, 32],
            ';display:flex;height:',
            [0, 64],
            ';left:',
            [0, 460],
            ';padding-left:',
            [0, 6],
            ';position:absolute;top:',
            [0, -2],
            ';width:',
            [0, 64],
            ';z-index:99}\n.',
            [1],
            'ibo .',
            [1],
            'epk wx-image{height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'ibq{display:flex}\n.',
            [1],
            'ibq .',
            [1],
            'un{height:',
            [0, 64],
            ';width:',
            [0, 206],
            '}\n.',
            [1],
            'ibq .',
            [1],
            'epk{align-items:center;background:rgba(0,0,0,.03);border:none;border-radius:',
            [0, 16],
            ';color:#9c9c9c;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 64],
            ';left:',
            [0, 242],
            ';top:50%;transform:translateY(-50%);width:',
            [0, 302],
            '}\n.',
            [1],
            'ibq .',
            [1],
            'epk.',
            [1],
            'lw{background-color:#fff}\n.',
            [1],
            'ibq .',
            [1],
            'epk .',
            [1],
            'e2g{height:',
            [0, 32],
            ';margin-left:',
            [0, 20],
            ';margin-right:',
            [0, 10],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'ibq .',
            [1],
            'epk .',
            [1],
            'kr{flex:1;height:100%;width:',
            [0, 100],
            '}\n.',
            [1],
            'ibq .',
            [1],
            'epk .',
            [1],
            'kr .',
            [1],
            'l0{align-items:center;display:flex}\n.',
            [1],
            'ibq .',
            [1],
            'epk .',
            [1],
            'kr .',
            [1],
            'bu3{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageMain/pages/index/b/c/b.wxss:1:335)',
        {
            path: './packageMain/pages/index/b/c/b.wxss'
        }
    );
    __wxAppCode__['packageMain/pages/index/b/d/b.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'hq9{margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'hq9,.',
            [1],
            'ibt{display:flex;height:',
            [0, 60],
            '}\n.',
            [1],
            'ibt{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;font-size:',
            [0, 28],
            ';justify-content:center;line-height:',
            [0, 60],
            ';min-width:',
            [0, 104],
            ';padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'ibt:first-of-type{margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'ibt .',
            [1],
            'a0n{height:',
            [0, 28],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'ibt wx-image,.',
            [1],
            'ibt wx-text{flex-shrink:0}\n.',
            [1],
            'ibu{height:',
            [0, 60],
            ';visibility:hidden;width:1px}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageMain/pages/index/b/d/b.wxss:1:328)',
        {
            path: './packageMain/pages/index/b/d/b.wxss'
        }
    );
    __wxAppCode__['packageMain/pages/index/b/e/b.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a1f{color:#58595b;font-size:',
            [0, 28],
            ';line-height:1;position:-webkit-sticky;position:sticky;z-index:10}\n.',
            [1],
            'a1f .',
            [1],
            'ibv{align-items:center;border-bottom:1px solid transparent;display:flex;font-size:',
            [0, 32],
            ';justify-content:flex-start;overflow:auto;position:relative;white-space:nowrap}\n.',
            [1],
            'a1f .',
            [1],
            'ibv .',
            [1],
            'ibw{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/d9e6.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;bottom:',
            [0, 6],
            ';height:',
            [0, 48],
            ';position:absolute;right:',
            [0, 24],
            ';width:',
            [0, 122],
            '}\n.',
            [1],
            'a1f .',
            [1],
            'a0n{height:',
            [0, 28],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'a1f.',
            [1],
            '__sticky-bar{padding-bottom:',
            [0, 20],
            '}\n.',
            [1],
            'a1f.',
            [1],
            '__sticky-bar,.',
            [1],
            'a1f.',
            [1],
            '__sticky-bar1{background-color:#fff;z-index:1000}\n.',
            [1],
            'a1f.',
            [1],
            '__sticky-bar .',
            [1],
            'ibv,.',
            [1],
            'a1f.',
            [1],
            '__sticky-bar1 .',
            [1],
            'ibv{border-bottom:1px solid rgba(0,0,0,.03);font-size:',
            [0, 32],
            ';margin-bottom:0}\n.',
            [1],
            'tab-item{align-items:center;display:flex;height:',
            [0, 76],
            ';line-height:',
            [0, 32],
            ';padding:',
            [0, 32],
            ' ',
            [0, 38],
            ' ',
            [0, 12],
            ';position:relative}\n.',
            [1],
            'tab-item.',
            [1],
            'iby{padding:',
            [0, 32],
            ' ',
            [0, 28],
            ' ',
            [0, 12],
            '}\n.',
            [1],
            'tab-item.',
            [1],
            'iby .',
            [1],
            'ibz{right:',
            [0, 30],
            '}\n.',
            [1],
            'tab-item .',
            [1],
            'ibz{position:absolute;right:',
            [0, 38],
            ';top:',
            [0, 32],
            '}\n.',
            [1],
            'tab-item .',
            [1],
            'ib0{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 2],
            ';bottom:',
            [0, 4],
            ';height:',
            [0, 4],
            ';left:50%;position:absolute;transform:translate(-50%,100%);width:',
            [0, 32],
            '}\n.',
            [1],
            'tab-item.',
            [1],
            'h7{color:#151516;font-weight:700}\n'
        ],
        undefined,
        {
            path: './packageMain/pages/index/b/e/b.wxss'
        }
    );
    __wxAppCode__['packageMain/pages/index/index.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'b2j{-webkit-filter:grayscale(1);filter:grayscale(1)}\n.',
            [1],
            'observer-line{height:',
            [0, 1],
            ';width:100%}\nbody{background-color:#ededed}\n.',
            [1],
            'e5w{background-repeat:no-repeat;background-size:cover;left:0;position:absolute;top:0;width:100vw}\n.',
            [1],
            'e5w.',
            [1],
            'e5x{background-image:linear-gradient(180deg,#fff 59%,#ededed 84%);height:',
            [0, 820],
            '}\n.',
            [1],
            'e5w.',
            [1],
            'lw{-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-radius:',
            [0, 24],
            ' ',
            [0, 24],
            ' 0 0;height:',
            [0, 400],
            ';top:',
            [0, 24],
            '}\n.',
            [1],
            'e5w.',
            [1],
            'lw.',
            [1],
            'e5y{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/15fa.png.slim.png");top:',
            [0, 360],
            '}\n.',
            [1],
            'e5z{display:flex;flex-direction:column;min-height:100vh;position:relative;width:100%}\n.',
            [1],
            'e5z.',
            [1],
            'lw{background-color:#f5f5f5}\n.',
            [1],
            'e5z .',
            [1],
            'dh0{margin-top:',
            [0, 16],
            '!important}\n.',
            [1],
            'e5z .',
            [1],
            'e50{margin-bottom:',
            [0, -80],
            '!important}\n.',
            [1],
            'e5z .',
            [1],
            '__border-ed{border:1px solid #ededed;margin-bottom:',
            [0, 12],
            '}\n.',
            [1],
            'e5z .',
            [1],
            '__border-f5{border:1px solid #f5f5f5;margin-bottom:',
            [0, 12],
            '}\n.',
            [1],
            'e5z .',
            [1],
            'e51{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/cc14.png.slim.png");background-repeat:no-repeat;background-size:contain;display:flex;height:',
            [0, 108],
            ';position:fixed;right:',
            [0, 24],
            ';width:',
            [0, 356],
            ';z-index:999}\n.',
            [1],
            'e5z .',
            [1],
            'e51 .',
            [1],
            'e52{height:',
            [0, 66],
            ';margin:',
            [0, 26],
            ' ',
            [0, 24],
            ' ',
            [0, 22],
            ';width:',
            [0, 66],
            '}\n.',
            [1],
            'e5z .',
            [1],
            'be0,.',
            [1],
            'e5z .',
            [1],
            'e53{position:relative}\n.',
            [1],
            'e5z .',
            [1],
            'be0{margin:',
            [0, 0],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'e5z .',
            [1],
            'be0.',
            [1],
            'lw{margin:0 0 ',
            [0, -20],
            '}\n.',
            [1],
            'e5z .',
            [1],
            'be0.',
            [1],
            'lw .',
            [1],
            'e2j{border-radius:',
            [0, 16],
            ' ',
            [0, 16],
            ' 0 0;height:',
            [0, 90],
            ';margin-bottom:',
            [0, -8],
            ';padding-bottom:',
            [0, 20],
            ';padding-right:',
            [0, 8],
            '}\n.',
            [1],
            'e5z .',
            [1],
            'be0.',
            [1],
            'lw .',
            [1],
            'e2j::after{-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);background-image:url("https://promotion.pddpic.com/promo/ktt/wx/15fa.png.slim.png");background-repeat:no-repeat;background-size:cover;border-radius:',
            [0, 16],
            ' ',
            [0, 16],
            ' 0 0;bottom:',
            [0, -380],
            ';content:"";height:',
            [0, 400],
            ';left:0;position:absolute;right:0}\n.',
            [1],
            'e5z .',
            [1],
            'be0.',
            [1],
            'lw .',
            [1],
            'e54,.',
            [1],
            'e5z .',
            [1],
            'be0.',
            [1],
            'lw .',
            [1],
            'e55{color:#58595b;font-size:',
            [0, 26],
            '}\n.',
            [1],
            'e5z .',
            [1],
            'be0.',
            [1],
            'lw .',
            [1],
            'e55{background-color:initial;border:1px solid rgba(88,89,91,.5);height:',
            [0, 46],
            ';margin-left:',
            [0, 16],
            ';width:',
            [0, 100],
            '}\n.',
            [1],
            'e5z .',
            [1],
            'be0.',
            [1],
            'lw .',
            [1],
            'e56{height:',
            [0, 70],
            ';width:',
            [0, 60],
            '}\n.',
            [1],
            'e5z .',
            [1],
            'bw6{margin-bottom:',
            [0, 8],
            '}\n.',
            [1],
            'e5z .',
            [1],
            'cb8{border-radius:',
            [0, 20],
            ' ',
            [0, 20],
            ' 0 0;min-height:',
            [0, 20],
            ';padding-top:',
            [0, 16],
            ';position:relative;width:100%}\n.',
            [1],
            'e5z .',
            [1],
            'cb8.',
            [1],
            'e59{margin-top:',
            [0, 16],
            ';padding-top:0}\n.',
            [1],
            'e5z .',
            [1],
            'cb8 .',
            [1],
            'e5_{min-height:100vh;position:relative}\n.',
            [1],
            'c16{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/fa4e.png.slim.png");background-repeat:no-repeat;background-size:contain;bottom:',
            [0, 80],
            ';height:',
            [0, 96],
            ';opacity:0;position:fixed;right:',
            [0, 12],
            ';transform:translateY(',
            [0, 96],
            ');transition:transform .8s ease,opacity .6s ease;width:',
            [0, 96],
            ';will-change:transform,opacity;z-index:2}\n.',
            [1],
            'c16.',
            [1],
            'h4{bottom:',
            [0, 100],
            ';opacity:1;transform:translateY(0)}\n.',
            [1],
            'e6h{text-align:center}\n.',
            [1],
            'e6h .',
            [1],
            'dd{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';text-align:left}\n.',
            [1],
            'e6h wx-image{height:',
            [0, 430],
            ';width:',
            [0, 516],
            '}\n.',
            [1],
            'bxg{margin-top:',
            [0, 24],
            '!important}\n.',
            [1],
            'e6i{background:#fff;border-radius:',
            [0, 16],
            ';margin-left:auto;margin-right:auto;margin-top:',
            [0, 16],
            ';position:relative;width:',
            [0, 702],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageMain/pages/index/index.wxss:1:2702)',
        {
            path: './packageMain/pages/index/index.wxss'
        }
    );
}
