$gwx_XC_11 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_11 || [];
        function gz$gwx_XC_11_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_11_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'trackingData']], [3, 'feedCard']],
                    [1, '']
                ]);
                Z([3, 'r5']);
                Z([3, 'r7']);
                Z([[7], [3, 'isFeedsEditing']]);
                Z([
                    [9],
                    [[9], [[9], [[9], [[8], 'item', [[7], [3, 'item']]], [[8], 'line', [1, 2]]], [[8], 'fontSize', [1, 32]]], [[8], 'lineHeight', [1, 44]]],
                    [[8], 'showTimeSpan', [1, true]]
                ]);
                Z([3, 'title-label']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'starTagServicePromiseVolist']], [3, 'length']]);
                Z([[8], 'item', [[7], [3, 'item']]]);
                Z([3, 'prom-tags']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'item']], [3, 'isShow']]
                        ],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'item']], [3, 'isShare']]
                        ]
                    ],
                    [
                        [2, '!=='],
                        [[6], [[6], [[7], [3, 'item']], [3, 'goodsInfo']], [3, 'fmtPrice']],
                        [1, '0']
                    ]
                ]);
                Z([3, 'r_']);
                Z([
                    [2, '!=='],
                    [[6], [[6], [[7], [3, 'item']], [3, 'goodsInfo']], [3, 'fmtPrice']],
                    [1, '0']
                ]);
                Z(z[7]);
                Z([3, 'price-tags']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'item']], [3, 'supplyUserNo']],
                        [[7], [3, 'viewSupplyInfo']]
                    ],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'helpSellActRelationType']],
                        [[6], [[7], [3, 'HELP_SELL_RELATION_TYPE']], [3, 'NEW_GUIDE_GROUP']]
                    ]
                ]);
                Z([3, 'nc']);
                Z([3, 'sc']);
                Z([3, 'na']);
                Z([3, 'sd']);
                Z([[6], [[7], [3, 'item']], [3, 'supplyAvatar']]);
                Z([3, 'sf']);
                Z([[6], [[7], [3, 'item']], [3, 'supplyUserNo']]);
                Z([[6], [[7], [3, 'item']], [3, 'remark']]);
                Z([
                    [2, '&&'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'goodsInfo']], [3, 'displayImageList']],
                    [
                        [2, '>'],
                        [[6], [[6], [[6], [[7], [3, 'item']], [3, 'goodsInfo']], [3, 'displayImageList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'imgItem']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'goodsInfo']], [3, 'displayImageList']]);
                Z([3, '*this']);
                Z([3, 'e9']);
                Z([3, 'aspectFill']);
                Z([3, '318']);
                Z([[6], [[7], [3, 'imgItem']], [3, 'picUrl']]);
                Z([3, 'e_']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'imgItem']], [3, 'type']],
                        [[6], [[7], [3, 'feedsImgDisplayType']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[7], [3, 'imgItem']], [3, 'picUrl']]
                ]);
                Z([[7], [3, 'playIcon']]);
                Z([3, 'ea']);
                Z([3, 'sl']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'isDelete']],
                    [[7], [3, 'showRestore']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isFeedsEditing']]
                    ],
                    [[7], [3, 'showEditControl']]
                ]);
                Z([3, 'right']);
                Z([[6], [[7], [3, 'trackingData']], [3, 'moreBtn']]);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'trackingData']], [3, 'moreBtn']]
                    ]
                ]);
                Z([3, 'rj']);
                Z([[7], [3, 'showMoreOperate']]);
                Z([[6], [[7], [3, 'item']], [3, 'parentSupplyActivityNo']]);
                Z([3, 'nb']);
                Z([3, 'st']);
                Z([[6], [[7], [3, 'trackingData']], [3, 'commentBtn']]);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'trackingData']], [3, 'commentBtn']]
                    ]
                ]);
                Z([3, 'btn so']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'item']], [3, 'commented']]
                ]);
                Z([[7], [3, 'showShare']]);
                Z([3, 'onShare']);
                Z([3, 'ss']);
                Z(z[45]);
                Z([[7], [3, 'extParams']]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'shareBtn']]);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'trackingData']], [3, 'shareBtn']]
                    ]
                ]);
                Z([3, 'btn b-']);
                Z([[6], [[7], [3, 'item']], [3, 'showGuideShareTips']]);
                Z([
                    [9],
                    [
                        [9],
                        [[9], [[8], 'viewGroupbalance', [[7], [3, 'viewGroupbalance']]], [[8], 'SUB_ACTIVITY_TYPE', [[7], [3, 'SUB_ACTIVITY_TYPE']]]],
                        [[8], 'activityTypeText', [[7], [3, 'activityTypeText']]]
                    ],
                    [[8], 'item', [[7], [3, 'item']]]
                ]);
                Z([3, 'feedsCardDataRecord']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_11_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1;
        }
        function gz$gwx_XC_11_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_11_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_11_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showLoadingToast']]);
                Z([3, 'buw']);
                Z([a, [3, 'left: '], [[7], [3, 'screenWidthHf']], [3, '; top: '], [[7], [3, 'screenHeightHf']], [3, ';']]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/201c']]]);
                Z([3, 'k3']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/f692']]]);
                Z([3, 'buz']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_11_2);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_2;
        }
        function gz$gwx_XC_11_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_11_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_11_3 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx_XC_11_3);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_3;
        }
        function gz$gwx_XC_11_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_11_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_11_4 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'aea ex-cls-search-class']);
                Z([3, 'handleTap']);
                Z([
                    a,
                    [3, 'ar1 ex-cls-search-area-class '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '||'],
                                [[7], [3, 'inputValue']],
                                [[7], [3, 'focus']]
                            ],
                            [[7], [3, 'isPlaceHolderAlignLeft']]
                        ],
                        [1, 'ar2'],
                        [1, 'ar3']
                    ]
                ]);
                Z([[7], [3, 'inputValue']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'noBtn']]
                    ],
                    [
                        [2, '||'],
                        [[7], [3, 'inputValue']],
                        [[7], [3, 'focus']]
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_11_4);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_4;
        }
        function gz$gwx_XC_11_5() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_11_5) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_5;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_11_5 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'groupFeedsFixedFilterVisible']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_11_5);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_5;
        }
        function gz$gwx_XC_11_6() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_11_6) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_6;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_11_6 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showFreeChargeEntry']]);
                Z(z[0]);
                Z([[9], [[8], 'showFreeChargeEntry', [[7], [3, 'showFreeChargeEntry']]], [[8], 'freeChargeInfo', [[7], [3, 'freeChargeInfo']]]]);
                Z([3, 'freeChargeEntry']);
                Z(z[3]);
                Z([3, '7797818']);
                Z([3, 'hn']);
                Z([
                    a,
                    [3, 'htx '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showFreeChargeEntry']],
                        [1, 'ht2'],
                        [1, '']
                    ]
                ]);
                Z(z[3]);
                Z([3, 'ftm']);
                Z([[6], [[7], [3, 'freeChargeInfo']], [3, 'inDay']]);
                Z([3, 'ho']);
                Z([[6], [[7], [3, 'freeChargeInfo']], [3, 'expiredAt']]);
                Z([[6], [[7], [3, 'freeChargeInfo']], [3, 'serverTime']]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'freeChargeInfo']], [3, 'targetSalesAmount']],
                    [1, 0]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_11_6);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_6;
        }
        function gz$gwx_XC_11_7() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_11_7) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_7;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_11_7 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'ck-']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isProxy']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'menuList']],
                    [[6], [[7], [3, 'menuList']], [3, 'length']]
                ]);
                Z([[7], [3, 'menuList']]);
                Z([3, 'index']);
                Z([
                    [9],
                    [
                        [9],
                        [
                            [9],
                            [
                                [9],
                                [
                                    [9],
                                    [[9], [[8], 'item', [[7], [3, 'item']]], [[8], 'redPointInfo', [[6], [[7], [3, 'redPointMap']], [[6], [[7], [3, 'item']], [3, 'menuId']]]]],
                                    [[8], 'ENTRANCE_MAP_ITEM', [[6], [[7], [3, 'ENTRANCE_MAP']], [[6], [[7], [3, 'item']], [3, 'menuId']]]]
                                ],
                                [[8], 'BADGE_TYPE', [[7], [3, 'BADGE_TYPE']]]
                            ],
                            [[8], 'showGoodsSquareTag', [[7], [3, 'showGoodsSquareTag']]]
                        ],
                        [[8], 'GOODS_SQUARE_ID', [[7], [3, 'GOODS_SQUARE_ID']]]
                    ],
                    [[8], 'GOODS_SQUARE_SIMPLE_ID', [[7], [3, 'GOODS_SQUARE_SIMPLE_ID']]]
                ]);
                Z([3, 'menuItem']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'pickUpNumber']],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'userStatisticData']], [3, 'centerMenuMod']],
                        [[6], [[7], [3, 'CENTER_MENU_MOD_TYPE']], [3, 'CUSTOMER']]
                    ]
                ]);
                Z([3, '10324303']);
                Z([3, 'ht8']);
                Z([3, 'Nw']);
                Z([3, 'ht9']);
                Z([3, 'ht_']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/87d41e.png.slim.png']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'welfareMenuList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'huc']);
                Z([3, 'Nt']);
                Z([3, 'Nv']);
                Z([3, 'Nu']);
                Z([3, 'scroll-container']);
                Z([1, false]);
                Z([[7], [3, 'welfareMenuList']]);
                Z(z[4]);
                Z([
                    [9],
                    [
                        [9],
                        [[9], [[8], 'item', [[7], [3, 'item']]], [[8], 'redPointInfo', [[6], [[7], [3, 'redPointMap']], [[6], [[7], [3, 'item']], [3, 'menuId']]]]],
                        [[8], 'ENTRANCE_MAP_ITEM', [[6], [[7], [3, 'ENTRANCE_MAP']], [[6], [[7], [3, 'item']], [3, 'menuId']]]]
                    ],
                    [[8], 'BADGE_TYPE', [[7], [3, 'BADGE_TYPE']]]
                ]);
                Z(z[6]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'welfareMenuList']], [3, 'length']],
                    [1, 5]
                ]);
                Z(z[6]);
                Z([3, 'Nr']);
                Z([3, 'b4v']);
                Z([[6], [[7], [3, 'item']], [3, 'menuId']]);
                Z([[6], [[7], [3, 'ENTRANCE_MAP_ITEM']], [3, 'elsn']]);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'ENTRANCE_MAP_ITEM']], [3, 'elsn']]
                    ]
                ]);
                Z([3, 'ht3']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'redPointInfo']],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'redPointInfo']], [3, 'type']],
                                [[6], [[7], [3, 'BADGE_TYPE']], [3, 'RED_TOAST']]
                            ],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'redPointInfo']], [3, 'type']],
                                [[6], [[7], [3, 'BADGE_TYPE']], [3, 'NUM']]
                            ]
                        ]
                    ],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'redPointInfo']], [3, 'value']],
                            [1, 99]
                        ],
                        [1, '99+'],
                        [[6], [[7], [3, 'redPointInfo']], [3, 'value']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'redPointInfo']],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'redPointInfo']], [3, 'type']],
                        [[6], [[7], [3, 'BADGE_TYPE']], [3, 'DOT']]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'menuId']],
                        [[7], [3, 'GOODS_SQUARE_ID']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'menuId']],
                        [[7], [3, 'GOODS_SQUARE_SIMPLE_ID']]
                    ]
                ]);
                Z([[6], [[7], [3, 'ENTRANCE_MAP_ITEM']], [3, 'icon']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'icon']],
                    [[6], [[7], [3, 'ENTRANCE_MAP_ITEM']], [3, 'icon']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_11_7);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_7;
        }
        function gz$gwx_XC_11_8() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_11_8) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_8;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_11_8 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'byr '],
                    [
                        [2, '?:'],
                        [[7], [3, 'smallSize']],
                        [1, 'bok'],
                        [1, '']
                    ],
                    [3, ' external-class']
                ]);
                Z([3, 'Ny']);
                Z([3, 'huj']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/de2e.png.slim.png']);
                Z([3, 'g3f']);
                Z([[7], [3, 'showPopover']]);
                Z([3, 'oe']);
                Z([3, 'Nx']);
                Z([3, 'of']);
                Z([3, 'handleSearch']);
                Z([3, '7331188']);
                Z([3, 'hug']);
                Z([3, 'bys']);
                Z([3, 'hui']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'searchType']],
                        [[6], [[7], [3, 'SEARCH_TYPE']], [3, 'goodsId']]
                    ],
                    [1, '搜索商品ID'],
                    [1, '搜索团购标题']
                ]);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_11_8);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_8;
        }
        function gz$gwx_XC_11_9() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_11_9) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_9;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_11_9 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([1, false]);
                Z(z[1]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchStickied']],
                    [1, ''],
                    [1, '个人中心']
                ]);
                Z(z[1]);
                Z([[7], [3, 'searchStickied']]);
                Z([3, 'ML']);
                Z([3, 'handleSearch']);
                Z([3, 'e6k']);
                Z([[7], [3, 'searchType']]);
                Z([[7], [3, 'searchValue']]);
                Z([[7], [3, 'pushMessage']]);
                Z([[7], [3, 'showPushNoticePop']]);
                Z([3, 'M0']);
                Z([3, 'ca2']);
                Z([3, 'e6j']);
                Z([
                    a,
                    [3, 'padding-top: '],
                    [
                        [2, '-'],
                        [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']],
                        [1, 30]
                    ],
                    [3, 'rpx;']
                ]);
                Z([3, 'm3']);
                Z([3, 'gh']);
                Z([3, 'MV']);
                Z([
                    a,
                    [3, 'h '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'userStatisticData']], [3, 'avatarFrame']],
                        [1, 'c01'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'userStatisticData']], [3, 'avatar']]);
                Z([[6], [[7], [3, 'userStatisticData']], [3, 'avatarFrame']]);
                Z([3, 'qo']);
                Z(z[22]);
                Z([3, 'gn']);
                Z([3, 'dy']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'proxyList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([[7], [3, 'isMySelf']]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [[7], [3, 'showKouBei']],
                            [[6], [[7], [3, 'userStatisticData']], [3, 'curLevel']]
                        ],
                        [[6], [[7], [3, 'userStatisticData']], [3, 'uin']]
                    ],
                    [[6], [[7], [3, 'userStatisticData']], [3, 'isEnterpriseTagUser']]
                ]);
                Z([3, 's-']);
                Z([[6], [[7], [3, 'userStatisticData']], [3, 'isEnterpriseTagUser']]);
                Z([3, 'adj']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/297a.png.slim.png']);
                Z([[7], [3, 'showKouBei']]);
                Z([
                    [2, '>'],
                    [[7], [3, 'kouBeiLevel']],
                    [1, 0]
                ]);
                Z([[6], [[7], [3, 'trackingExtParams']], [3, 'kouBeiUnLock']]);
                Z([3, '6832838']);
                Z([3, 'e61']);
                Z([3, 'BE']);
                Z(z[37]);
                Z([3, 'false']);
                Z([3, 'heightFix']);
                Z([[6], [[7], [3, 'KOUBEI_LEVEL_IMG']], [[7], [3, 'kouBeiLevel']]]);
                Z([3, 'e62']);
                Z([[6], [[7], [3, 'trackingExtParams']], [3, 'kouBeiLock']]);
                Z(z[37]);
                Z(z[38]);
                Z(z[39]);
                Z(z[37]);
                Z(z[41]);
                Z(z[42]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/cafd.png.slim.png']);
                Z([3, 'e62 unlock']);
                Z([[6], [[7], [3, 'userStatisticData']], [3, 'curLevel']]);
                Z([3, 'goToCargoGrade']);
                Z(z[42]);
                Z([[6], [[7], [3, 'LEVEL_TO_ARROW']], [[6], [[6], [[7], [3, 'userStatisticData']], [3, 'curLevel']], [3, 'level']]]);
                Z([3, 'cw7']);
                Z([3, 'e6m']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'needAuthPhoneBeforeFinance']],
                    [1, ''],
                    [1, 'jumpToWithdraw']
                ]);
                Z([3, 'Nd']);
                Z([3, 'e6n']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'needAuthPhoneBeforeFinance']],
                    [1, 'getPhoneNumber'],
                    [1, '']
                ]);
                Z([3, 'display: contents;']);
                Z([[7], [3, 'hasHelpSellManager']]);
                Z([3, 'handleToMall']);
                Z(z[62]);
                Z([3, 'MZ']);
                Z([[6], [[7], [3, 'redPointMap']], [[6], [[7], [3, 'BADGE_ID']], [3, 'PERSONAL_MALL_ENTRY']]]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'redPointMap']], [[6], [[7], [3, 'BADGE_ID']], [3, 'PERSONAL_MALL_ENTRY']]], [3, 'type']],
                    [[6], [[7], [3, 'BADGE_TYPE']], [3, 'RED_TOAST']]
                ]);
                Z([[6], [[6], [[7], [3, 'redPointMap']], [[6], [[7], [3, 'BADGE_ID']], [3, 'PERSONAL_MALL_ENTRY']]], [3, 'value']]);
                Z([3, 'e6t']);
                Z(z[72]);
                Z([[6], [[7], [3, 'tipsVos']], [3, 'length']]);
                Z([3, 'bE']);
                Z([3, 'nw']);
                Z([3, '1000']);
                Z([3, 'linear']);
                Z([[7], [3, 'tipsSwiperInterval']]);
                Z([[7], [3, 'tipsVos']]);
                Z([3, 'index']);
                Z([3, 'bG']);
                Z([3, 'bH']);
                Z([3, 'gr']);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'item']], [3, 'content']]);
                Z([[7], [3, 'tipsSwiperMarqueeFontSize']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'tipsSwiperCurrent']],
                    [[7], [3, 'index']]
                ]);
                Z([[7], [3, 'tipsSwiperMarqueeMaxWidth']]);
                Z([[6], [[7], [3, 'item']], [3, 'url']]);
                Z([[7], [3, 'hasDataCenterEntry']]);
                Z([3, 'hh']);
                Z([3, 'M1']);
                Z([3, 'e67']);
                Z([3, 'bkw']);
                Z([[7], [3, 'isAcgCapt']]);
                Z([3, 'hl']);
                Z([3, 'e6-']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/f749.png.slim.png']);
                Z([[6], [[6], [[7], [3, 'redPointMap']], [[6], [[7], [3, 'BADGE_ID']], [3, 'DATA_CENTER_NEW']]], [3, 'value']]);
                Z([3, 'e7a']);
                Z([
                    [2, '!'],
                    [[7], [3, 'showAcgDataEntry']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'captainRankVisible']],
                    [[7], [3, 'viewCaptainRank']]
                ]);
                Z([3, 'hi']);
                Z([[7], [3, 'isLast2HoursOfThisMonth']]);
                Z([[7], [3, 'rankResultStr']]);
                Z([3, 'e7f']);
                Z([3, 'e7h']);
                Z(z[106]);
                Z([3, 'cz_']);
                Z([
                    [2, '==='],
                    [[7], [3, 'trendType']],
                    [[6], [[7], [3, 'RANK_TREND']], [3, 'FAIR']]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'trendType']]
                ]);
                Z([[7], [3, 'differenceCompareToLastMonthStr']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[7], [3, 'gmvNumber']],
                        [1, 0]
                    ],
                    [[7], [3, 'nextGmvDiff']]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'hasCaptainRankInit']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasViewCaptainRankInit']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'topBanners']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'topBanners']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([[7], [3, 'topBanners']]);
                Z([3, 'e9j']);
                Z([[7], [3, 'hasHelpSellActEnter']]);
                Z([3, 'M4']);
                Z([3, 'e68']);
                Z([3, 'M6']);
                Z(z[95]);
                Z([[6], [[7], [3, 'starLeaderActivityInfo']], [3, 'hasEntry']]);
                Z([3, 'evb']);
                Z([3, 'width: 160rpx;height: 36rpx']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/8838.png.slim.png']);
                Z([[6], [[7], [3, 'canHelpSellList']], [3, 'length']]);
                Z([[7], [3, 'canHelpSellList']]);
                Z(z[81]);
                Z(z[120]);
                Z([3, 'e8i']);
                Z([[6], [[7], [3, 'item']], [3, 'activityNo']]);
                Z([[7], [3, 'activityNo']]);
                Z([3, 'e8j']);
                Z(z[135]);
                Z(z[135]);
                Z([3, 'aspectFill']);
                Z([3, '104']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'feedGoodsInfo']], [3, 'goodsCover']]);
                Z([
                    [2, '&&'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'showLabelVo']], [3, 'bottomBannerLabelList']],
                    [[6], [[6], [[6], [[7], [3, 'item']], [3, 'showLabelVo']], [3, 'bottomBannerLabelList']], [1, 0]]
                ]);
                Z([
                    [9],
                    [[8], 'label', [[6], [[6], [[6], [[7], [3, 'item']], [3, 'showLabelVo']], [3, 'bottomBannerLabelList']], [1, 0]]],
                    [[8], '__preClass', [1, '__other-bouns']]
                ]);
                Z([3, 'label-base']);
                Z([
                    [2, '&&'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'showLabelVo']], [3, 'underBannerLabelList']],
                    [[6], [[6], [[6], [[7], [3, 'item']], [3, 'showLabelVo']], [3, 'underBannerLabelList']], [1, 0]]
                ]);
                Z([[9], [[8], 'label', [[6], [[6], [[6], [[7], [3, 'item']], [3, 'showLabelVo']], [3, 'underBannerLabelList']], [1, 0]]], [[8], '__preClass', [1, '__money-tip']]]);
                Z(z[143]);
                Z([[7], [3, 'hasTodayStarActEnter']]);
                Z([3, 'Ni']);
                Z([3, 'e68 e7b']);
                Z([[6], [[6], [[7], [3, 'starLeaderActivityInfo']], [3, 'starActivityList']], [3, 'length']]);
                Z([[6], [[7], [3, 'starLeaderActivityInfo']], [3, 'starActivityList']]);
                Z(z[81]);
                Z(z[148]);
                Z(z[132]);
                Z(z[135]);
                Z(z[135]);
                Z(z[135]);
                Z(z[138]);
                Z(z[139]);
                Z([[6], [[7], [3, 'item']], [3, 'goodsPicUrl']]);
                Z(z[141]);
                Z(z[142]);
                Z(z[143]);
                Z(z[144]);
                Z(z[145]);
                Z(z[143]);
                Z([[7], [3, 'hasOfficeGoodsLibrary']]);
                Z([3, 'M5']);
                Z([3, 'e69']);
                Z([[6], [[7], [3, 'officeGoodsList']], [3, 'length']]);
                Z([[7], [3, 'officeGoodsList']]);
                Z(z[81]);
                Z([3, 'e77']);
                Z(z[173]);
                Z(z[138]);
                Z([3, '118']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'goodsPic']],
                    [[7], [3, 'DEFAULT_GOODS_IMG']]
                ]);
                Z([3, 'g8']);
                Z([3, 'M9']);
                Z([[7], [3, 'isProxy']]);
                Z([[7], [3, 'menuList']]);
                Z([[7], [3, 'redPointMap']]);
                Z([[7], [3, 'userStatisticData']]);
                Z([[7], [3, 'welfareMenuList']]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'userStatisticData']], [3, 'userRoleType']],
                    [[6], [[7], [3, 'USER_ROLE_TYPE']], [3, 'NONE']]
                ]);
                Z([3, 'M8']);
                Z([3, 'limitedRight']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'viewKttRedpacket']],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'userStatisticData']], [3, 'userRoleType']],
                        [[6], [[7], [3, 'USER_ROLE_TYPE']], [3, 'NONE']]
                    ]
                ]);
                Z([3, 'MK']);
                Z([3, 'e83']);
                Z([[7], [3, 'expiringBudgetAmount']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'bottomBanners']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'bottomBanners']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([[7], [3, 'bottomBanners']]);
                Z([[6], [[7], [3, 'ACTION_PROP']], [3, 'PERSON_CENTER']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '&&'],
                                [[6], [[7], [3, 'hotFeedsListData']], [3, 'length']],
                                [
                                    [2, '!'],
                                    [[7], [3, 'isProxy']]
                                ]
                            ],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'userStatisticData']], [3, 'centerMenuMod']],
                                [[6], [[7], [3, 'CENTER_MENU_MOD_TYPE']], [3, 'CUSTOMER']]
                            ]
                        ],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'userInfo']], [3, 'hasOrder']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'userInfo']], [3, 'isStrictCaptain']]
                    ]
                ]);
                Z([3, '9483694']);
                Z([3, 'bs']);
                Z([[7], [3, 'hotFeedsHasMore']]);
                Z([[7], [3, 'hotFeedsLoading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'hotFeedsListData']]);
                Z([3, 'activityNo']);
                Z([3, 'navToGroupByEvent']);
                Z([3, 'bt']);
                Z([3, 'ci']);
                Z([3, 'hotFeedsListData']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [1, 0]
                    ],
                    [1, 'e48'],
                    [1, '']
                ]);
                Z([[7], [3, 'index']]);
                Z(z[85]);
                Z([[7], [3, 'hotTrackingInfo']]);
                Z(z[185]);
                Z([3, '$onPageViewTouchEnd']);
                Z([
                    a,
                    [3, 'search-view-container '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'searchType']],
                            [[6], [[7], [3, 'SEARCH_TYPE']], [3, 'goodsId']]
                        ],
                        [1, 'e8o'],
                        [1, '']
                    ]
                ]);
                Z(z[6]);
                Z(z[7]);
                Z(z[9]);
                Z(z[10]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'redPointMap']], [[6], [[7], [3, 'BADGE_ID']], [3, 'SEARCH_BAR_MENU_ICON']]],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'redPointMap']], [[6], [[7], [3, 'BADGE_ID']], [3, 'SEARCH_BAR_MENU_ICON']]], [3, 'type']],
                        [[6], [[7], [3, 'BADGE_TYPE']], [3, 'BLACK_TOAST']]
                    ]
                ]);
                Z([3, 'activity-container']);
                Z(z[220]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'activityTabList']], [3, 'length']],
                    [
                        [2, '==='],
                        [[7], [3, 'searchType']],
                        [[6], [[7], [3, 'SEARCH_TYPE']], [3, 'group']]
                    ]
                ]);
                Z([[7], [3, 'openedActivityType']]);
                Z([3, 'onTabSelect']);
                Z([3, 'updateOpenedActivityTabsConfigs']);
                Z([[7], [3, 'groupFeedsFixedFilterVisible']]);
                Z([3, 'actTab']);
                Z([[7], [3, 'openedActivityTabsConfigs']]);
                Z([[7], [3, 'showCategory']]);
                Z([[7], [3, 'activityTabList']]);
                Z([[7], [3, 'markGroupNum']]);
                Z([3, 'Nf']);
                Z([3, 'e9a']);
                Z([[7], [3, 'markGroupImageList']]);
                Z(z[81]);
                Z([3, 'e9c']);
                Z(z[85]);
                Z([3, 'e9e']);
                Z([[6], [[7], [3, 'releaseList']], [3, 'length']]);
                Z([3, 'loadRelease']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isLoading']]);
                Z(z[200]);
                Z(z[201]);
                Z([[7], [3, 'releaseList']]);
                Z([3, 'collectionActivityNo']);
                Z([3, 'handleClick']);
                Z([
                    a,
                    [3, 'ack '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'sort']],
                        [1, 'p0'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'goodsInfo']], [3, 'goodsId']]);
                Z([[6], [[7], [3, 'item']], [3, 'isCoronaGroup']]);
                Z([[6], [[7], [3, 'item']], [3, 'collectionActivityNo']]);
                Z([[6], [[7], [3, 'item']], [3, 'participateCount']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [[7], [3, 'commentableIndex']]
                    ],
                    [1, 'comment-item'],
                    [1, '']
                ]);
                Z(z[252]);
                Z([3, 'showQuickCommentPanel']);
                Z([3, 'handleShare']);
                Z([3, 'd5']);
                Z([3, 'Ay']);
                Z(z[209]);
                Z(z[85]);
                Z(z[209]);
                Z(z[85]);
                Z([[7], [3, 'feedTrackingData']]);
                Z([[7], [3, 'viewGroupbalance']]);
                Z([[7], [3, 'viewSupplyInfo']]);
                Z([[7], [3, 'isFinishLoading']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchValue']],
                    [1, '暂无搜索结果'],
                    [1, '暂时还没有发布的团购']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchValue']],
                    [1, 'search'],
                    [1, 'goods']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isAcgCapt']],
                    [1, 'https://promotion.pddpic.com/promo/ktt/wx/bd44.png.slim.png'],
                    [1, 'https://promotion.pddpic.com/promo/ktt/wx/5a3a.png.slim.png']
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showSkeletonImg']],
                    [
                        [2, '!'],
                        [[7], [3, 'isFinishLoading']]
                    ]
                ]);
                Z([[7], [3, 'showQuestionnaireIcon']]);
                Z([3, 'Nl']);
                Z([3, 'e9i']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/a48a.png.slim.png']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [
                                [2, '||'],
                                [
                                    [2, '||'],
                                    [
                                        [2, '||'],
                                        [[7], [3, 'showHSProtocolTip']],
                                        [[7], [3, 'showRiskCaptainTip']]
                                    ],
                                    [[7], [3, 'showCaptainApplyMaterial']]
                                ],
                                [[7], [3, 'showRealNameTip']]
                            ],
                            [[7], [3, 'showRefuseLicenseTips']]
                        ],
                        [[7], [3, 'showUploadLicenseTips']]
                    ],
                    [[7], [3, 'banActivityTips']]
                ]);
                Z([
                    a,
                    [3, 'bh2 '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'showRiskCaptainTip']],
                            [
                                [2, '!'],
                                [[7], [3, 'showHSProtocolTip']]
                            ]
                        ],
                        [1, 'e81'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'banActivityTips']]);
                Z(z[278]);
                Z([3, '26']);
                Z([3, '556']);
                Z([[7], [3, 'showRefuseLicenseTips']]);
                Z([[7], [3, 'showUploadLicenseTips']]);
                Z([[7], [3, 'showHSProtocolTip']]);
                Z([[7], [3, 'showRealNameTip']]);
                Z([[7], [3, 'showCaptainApplyMaterial']]);
                Z([3, 'Nj']);
                Z([3, 'btn e80']);
                Z([3, '8711859']);
                Z([[7], [3, 'showRiskCaptainTip']]);
                Z([[7], [3, 'wxIfProxySwitchPanel']]);
                Z([3, 'vq']);
                Z([3, 'handleSet']);
                Z([[7], [3, 'proxyList']]);
                Z([[7], [3, 'showProxyListPanel']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'subActivityType']],
                    [1, 9]
                ]);
                Z([3, 'hideShare']);
                Z([3, 'd1']);
                Z([[7], [3, 'needShowGroupGuide']]);
                Z([[7], [3, 'shareRelateInfo']]);
                Z([[7], [3, 'shareParams']]);
                Z([[7], [3, 'shareTrackingInfo']]);
                Z([[6], [[7], [3, 'userInfo']], [3, 'userNo']]);
                Z([[7], [3, 'showShare']]);
                Z([[6], [[7], [3, 'selectedItem']], [3, 'activityNo']]);
                Z([3, 'bu']);
                Z([[7], [3, 'hotShareParams']]);
                Z([3, 'sharepanelc']);
                Z([[7], [3, 'hotShowShare']]);
                Z([[6], [[7], [3, 'hotShareParams']], [3, 'shareScene']]);
                Z([3, 'closeChooseMask']);
                Z([3, 'onChooseChange']);
                Z([[7], [3, 'groupOptDisabledMap']]);
                Z([[7], [3, 'operateList']]);
                Z([[7], [3, 'chooseMaskVisible']]);
                Z(z[1]);
                Z([[7], [3, 'pageSn']]);
                Z([[6], [[7], [3, 'ACTION_PROP']], [3, 'PERSON_CENTER_DIALOG']]);
                Z([[7], [3, 'showSubscribeDialog']]);
                Z([3, 'closeSubscribeDialog']);
                Z([[7], [3, 'operateActivityPublicNumber']]);
                Z(z[319]);
                Z([[6], [[7], [3, 'userStatisticData']], [3, 'userNo']]);
                Z([[7], [3, 'activityCategory']]);
                Z([[7], [3, 'activityCategoryStatList']]);
                Z([3, 'b3']);
                Z([3, 'handleSelectCate']);
                Z([[7], [3, 'showGroupCatePanel']]);
                Z([[7], [3, 'dataRankRulesVisible']]);
                Z([3, 'hk']);
                Z([3, '知道了']);
                Z([3, 'lt']);
                Z([3, '排名规则']);
                Z([3, '_kttLoading']);
                Z([3, '_wxModal']);
                Z([3, '6576562']);
                Z([3, 'hc']);
                Z([3, 'hd']);
                Z([[7], [3, 'editOptions']]);
                Z([[7], [3, 'editOptionsPanelVisible']]);
                Z([[7], [3, 'wxIfQuickCommentPanel']]);
                Z([3, 'hideQuickCommentPanel']);
                Z([3, 'handleQuickCommentSucceed']);
                Z([[7], [3, 'activeCommentConfig']]);
                Z([[7], [3, 'showCommentPanel']]);
                Z(z[1]);
                Z([[7], [3, 'commentTrackingData']]);
                Z([[7], [3, 'showAuthPhoneDialog']]);
                Z([3, 'hideAuthPhoneDialog']);
                Z(z[349]);
                Z([[7], [3, 'showAuthPhoneInfo']]);
                Z([[7], [3, 'operateActivityInfo']]);
                Z([3, 'afterChangeCategory']);
                Z([3, 'hideChangeCategoryPanel']);
                Z([[7], [3, 'changeGroupCateVisible']]);
                Z([[7], [3, 'showSupplyGroupSubscribeDialog']]);
                Z([3, 'ch']);
                Z([3, 'showSubscribeGuide']);
                Z([3, 'updateLockSubStatus']);
                Z([[7], [3, 'newGoodsIds']]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/b51b']]]);
                Z([3, 'subscribeGuide']);
                Z([[7], [3, 'triggerSubscribe']]);
                Z([[7], [3, 'advisorQrcodeUrl']]);
                Z([3, 'e9h']);
                Z([[7], [3, 'hideSide']]);
                Z([3, 'cn2 e3p']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/e64b.png.slim.png']);
                Z([3, 'Nk']);
                Z([3, 'cn2']);
                Z(z[368]);
                Z([[7], [3, 'showAdvisorQrcodeModal']]);
                Z(z[369]);
                Z([3, 'act']);
                Z([3, 'e9g']);
                Z(z[364]);
                Z([3, 'Nn']);
                Z([3, 'Nm']);
                Z([3, 'vK']);
                Z([[7], [3, 'questionList']]);
                Z([[7], [3, 'showQuestionModal']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_11_9);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_9;
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_11 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_11 = true;
        var x = [
            './d/m/a.wxml',
            '../i/a.wxml',
            './e/b4/i/a.wxml',
            './e/b4/j/a.wxml',
            './e/b4/k/b.wxml',
            './packageMain/pages/personCenter/a/a.wxml',
            './packageMain/pages/personCenter/d/b.wxml',
            './packageMain/pages/personCenter/e/a.wxml',
            './packageMain/pages/personCenter/f/a.wxml',
            './packageMain/pages/personCenter/personCenter.wxml',
            '../../../d/i/a.wxml',
            '../../../c/bd/a.wxml',
            '../../../e/db/a.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx_XC_11_1();
            var eJKB = e_[x[0]].i;
            _ai(eJKB, x[1], e_, x[0], 1, 1);
            var bKKB = _mz(z, 'e', ['useNew', -1, 'log', 0, 'observerClass', 1], [], e, s, gg);
            var cPKB = _n('v');
            _rz(z, cPKB, 'class', 2, e, s, gg);
            var hQKB = _v();
            _(cPKB, hQKB);
            if (_oz(z, 3, e, s, gg)) {
                hQKB.wxVkey = 1;
            }
            var oRKB = _v();
            _(cPKB, oRKB);
            var cSKB = _oz(z, 5, e, s, gg);
            var oTKB = _gd(x[0], cSKB, e_, d_);
            if (oTKB) {
                var lUKB = _1z(z, 4, e, s, gg) || {};
                var cur_globalf = gg.f;
                oRKB.wxXCkey = 3;
                oTKB(lUKB, lUKB, oRKB, gg);
                gg.f = cur_globalf;
            } else {
                _w(cSKB, x[0], 2, 181);
            }
            hQKB.wxXCkey = 1;
            _(bKKB, cPKB);
            var oLKB = _v();
            _(bKKB, oLKB);
            if (_oz(z, 6, e, s, gg)) {
                oLKB.wxVkey = 1;
            }
            var aVKB = _v();
            _(bKKB, aVKB);
            var tWKB = _oz(z, 8, e, s, gg);
            var eXKB = _gd(x[0], tWKB, e_, d_);
            if (eXKB) {
                var bYKB = _1z(z, 7, e, s, gg) || {};
                var cur_globalf = gg.f;
                aVKB.wxXCkey = 3;
                eXKB(bYKB, bYKB, aVKB, gg);
                gg.f = cur_globalf;
            } else {
                _w(tWKB, x[0], 2, 595);
            }
            var xMKB = _v();
            _(bKKB, xMKB);
            if (_oz(z, 9, e, s, gg)) {
                xMKB.wxVkey = 1;
                var oZKB = _n('v');
                _rz(z, oZKB, 'class', 10, e, s, gg);
                var x1KB = _v();
                _(oZKB, x1KB);
                if (_oz(z, 11, e, s, gg)) {
                    x1KB.wxVkey = 1;
                }
                var o2KB = _v();
                _(oZKB, o2KB);
                var f3KB = _oz(z, 13, e, s, gg);
                var c4KB = _gd(x[0], f3KB, e_, d_);
                if (c4KB) {
                    var h5KB = _1z(z, 12, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    o2KB.wxXCkey = 3;
                    c4KB(h5KB, h5KB, o2KB, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(f3KB, x[0], 2, 902);
                }
                x1KB.wxXCkey = 1;
                _(xMKB, oZKB);
            }
            var oNKB = _v();
            _(bKKB, oNKB);
            if (_oz(z, 14, e, s, gg)) {
                oNKB.wxVkey = 1;
                var o6KB = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 15, 'observerClass', 1], [], e, s, gg);
                var c7KB = _mz(z, 'v', ['catchtap', 17, 'class', 1], [], e, s, gg);
                var l9KB = _mz(z, 'bv', ['disable', -1, 'avatarUrl', 19, 'externalClass', 1, 'userNo', 2], [], e, s, gg);
                _(c7KB, l9KB);
                var o8KB = _v();
                _(c7KB, o8KB);
                if (_oz(z, 22, e, s, gg)) {
                    o8KB.wxVkey = 1;
                }
                o8KB.wxXCkey = 1;
                _(o6KB, c7KB);
                _(oNKB, o6KB);
            }
            var fOKB = _v();
            _(bKKB, fOKB);
            if (_oz(z, 23, e, s, gg)) {
                fOKB.wxVkey = 1;
                var a0KB = _v();
                _(fOKB, a0KB);
                var tALB = function (bCLB, eBLB, oDLB, gg) {
                    var oFLB = _n('v');
                    _rz(z, oFLB, 'class', 27, bCLB, eBLB, gg);
                    var cHLB = _n('j');
                    var hILB = _mz(z, 'a', ['lazyLoad', -1, 'mode', 28, 'resizeWidth', 1, 'src', 2, 'vClass', 3], [], bCLB, eBLB, gg);
                    _(cHLB, hILB);
                    _(oFLB, cHLB);
                    var fGLB = _v();
                    _(oFLB, fGLB);
                    if (_oz(z, 32, bCLB, eBLB, gg)) {
                        fGLB.wxVkey = 1;
                        var oJLB = _mz(z, 'a', ['src', 33, 'vClass', 1], [], bCLB, eBLB, gg);
                        _(fGLB, oJLB);
                    }
                    fGLB.wxXCkey = 1;
                    fGLB.wxXCkey = 3;
                    _(oDLB, oFLB);
                    return oDLB;
                };
                a0KB.wxXCkey = 4;
                _2z(z, 25, tALB, e, s, gg, a0KB, 'imgItem', 'index', '*this');
            }
            var cKLB = _n('v');
            _rz(z, cKLB, 'class', 35, e, s, gg);
            var oLLB = _v();
            _(cKLB, oLLB);
            if (_oz(z, 36, e, s, gg)) {
                oLLB.wxVkey = 1;
            } else if (_oz(z, 37, e, s, gg)) {
                oLLB.wxVkey = 2;
                var lMLB = _n('v');
                _rz(z, lMLB, 'class', 38, e, s, gg);
                var ePLB = _mz(z, 'e', ['useNew', -1, 'log', 39, 'needObserve', 1, 'observerClass', 2], [], e, s, gg);
                var bQLB = _v();
                _(ePLB, bQLB);
                if (_oz(z, 42, e, s, gg)) {
                    bQLB.wxVkey = 1;
                }
                bQLB.wxXCkey = 1;
                _(lMLB, ePLB);
                var aNLB = _v();
                _(lMLB, aNLB);
                if (_oz(z, 43, e, s, gg)) {
                    aNLB.wxVkey = 1;
                    var oRLB = _mz(z, 'e', ['useNew', -1, 'catch:tap', 44, 'class', 1, 'log', 2, 'needObserve', 3, 'observerClass', 4], [], e, s, gg);
                    var xSLB = _v();
                    _(oRLB, xSLB);
                    if (_oz(z, 49, e, s, gg)) {
                        xSLB.wxVkey = 1;
                    }
                    xSLB.wxXCkey = 1;
                    _(aNLB, oRLB);
                }
                var tOLB = _v();
                _(lMLB, tOLB);
                if (_oz(z, 50, e, s, gg)) {
                    tOLB.wxVkey = 1;
                    var oTLB = _mz(z, 'v', ['catchtap', 51, 'class', 1], [], e, s, gg);
                    var fULB = _mz(z, 'e', ['useNew', -1, 'class', 53, 'extParams', 1, 'log', 2, 'needObserve', 3, 'observerClass', 4], [], e, s, gg);
                    var cVLB = _v();
                    _(fULB, cVLB);
                    if (_oz(z, 58, e, s, gg)) {
                        cVLB.wxVkey = 1;
                    }
                    cVLB.wxXCkey = 1;
                    _(oTLB, fULB);
                    _(tOLB, oTLB);
                }
                aNLB.wxXCkey = 1;
                aNLB.wxXCkey = 3;
                tOLB.wxXCkey = 1;
                tOLB.wxXCkey = 3;
                _(oLLB, lMLB);
            }
            oLLB.wxXCkey = 1;
            oLLB.wxXCkey = 3;
            _(bKKB, cKLB);
            var hWLB = _v();
            _(bKKB, hWLB);
            var oXLB = _oz(z, 60, e, s, gg);
            var cYLB = _gd(x[0], oXLB, e_, d_);
            if (cYLB) {
                var oZLB = _1z(z, 59, e, s, gg) || {};
                var cur_globalf = gg.f;
                hWLB.wxXCkey = 3;
                cYLB(oZLB, oZLB, hWLB, gg);
                gg.f = cur_globalf;
            } else {
                _w(oXLB, x[0], 2, 3337);
            }
            oLKB.wxXCkey = 1;
            xMKB.wxXCkey = 1;
            oNKB.wxXCkey = 1;
            oNKB.wxXCkey = 3;
            fOKB.wxXCkey = 1;
            fOKB.wxXCkey = 3;
            _(r, bKKB);
            eJKB.pop();
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [x[1]],
            ic: []
        };
        d_[x[2]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx_XC_11_2();
            var a2LB = _v();
            _(r, a2LB);
            if (_oz(z, 0, e, s, gg)) {
                a2LB.wxVkey = 1;
                var t3LB = _mz(z, 'v', ['class', 1, 'style', 1], [], e, s, gg);
                var e4LB = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
                _(t3LB, e4LB);
                var b5LB = _mz(z, 'a', ['src', 5, 'vClass', 1], [], e, s, gg);
                _(t3LB, b5LB);
                _(a2LB, t3LB);
            }
            a2LB.wxXCkey = 1;
            a2LB.wxXCkey = 3;
            return r;
        };
        e_[x[2]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[3]] = {};
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx_XC_11_3();
            return r;
        };
        e_[x[3]] = {
            f: m2,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[4]] = {};
        var m3 = function (e, s, r, gg) {
            var z = gz$gwx_XC_11_4();
            var o8LB = _n('v');
            _rz(z, o8LB, 'class', 0, e, s, gg);
            var c0LB = _mz(z, 'v', ['bindtap', 1, 'class', 1], [], e, s, gg);
            var hAMB = _v();
            _(c0LB, hAMB);
            if (_oz(z, 3, e, s, gg)) {
                hAMB.wxVkey = 1;
            }
            hAMB.wxXCkey = 1;
            _(o8LB, c0LB);
            var f9LB = _v();
            _(o8LB, f9LB);
            if (_oz(z, 4, e, s, gg)) {
                f9LB.wxVkey = 1;
            }
            f9LB.wxXCkey = 1;
            _(r, o8LB);
            return r;
        };
        e_[x[4]] = {
            f: m3,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[5]] = {};
        var m4 = function (e, s, r, gg) {
            var z = gz$gwx_XC_11_5();
            var cCMB = _v();
            _(r, cCMB);
            if (_oz(z, 0, e, s, gg)) {
                cCMB.wxVkey = 1;
            }
            cCMB.wxXCkey = 1;
            return r;
        };
        e_[x[5]] = {
            f: m4,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[6]] = {};
        d_[x[6]]['freeChargeEntry'] = function (e, s, r, gg) {
            var z = gz$gwx_XC_11_6();
            var b = x[6] + ':freeChargeEntry';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageMain/pages/personCenter/d/b.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[6]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _mz(z, 'e', ['useNew', -1, 'log', 5], [], e, s, gg);
                var xC = _mz(z, 'v', ['bindtap', 6, 'class', 1, 'id', 2], [], e, s, gg);
                var fE = _n('v');
                _rz(z, fE, 'class', 9, e, s, gg);
                var cF = _v();
                _(fE, cF);
                if (_oz(z, 10, e, s, gg)) {
                    cF.wxVkey = 1;
                    var hG = _mz(z, 'cx', ['showDay', -1, 'bind:end', 11, 'endTime', 1, 'serverTime', 2], [], e, s, gg);
                    _(cF, hG);
                } else {
                    cF.wxVkey = 2;
                }
                cF.wxXCkey = 1;
                cF.wxXCkey = 3;
                _(xC, fE);
                var oD = _v();
                _(xC, oD);
                if (_oz(z, 14, e, s, gg)) {
                    oD.wxVkey = 1;
                }
                oD.wxXCkey = 1;
                _(oB, xC);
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
        var m5 = function (e, s, r, gg) {
            var z = gz$gwx_XC_11_6();
            var lEMB = _v();
            _(r, lEMB);
            if (_oz(z, 0, e, s, gg)) {
                lEMB.wxVkey = 1;
                var aFMB = _v();
                _(lEMB, aFMB);
                if (_oz(z, 1, e, s, gg)) {
                    aFMB.wxVkey = 1;
                    var tGMB = _v();
                    _(aFMB, tGMB);
                    var eHMB = _oz(z, 3, e, s, gg);
                    var bIMB = _gd(x[6], eHMB, e_, d_);
                    if (bIMB) {
                        var oJMB = _1z(z, 2, e, s, gg) || {};
                        var cur_globalf = gg.f;
                        tGMB.wxXCkey = 3;
                        bIMB(oJMB, oJMB, tGMB, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(eHMB, x[6], 2, 144);
                    }
                }
                aFMB.wxXCkey = 1;
            }
            lEMB.wxXCkey = 1;
            return r;
        };
        e_[x[6]] = {
            f: m5,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[7]] = {};
        d_[x[7]]['menuItem'] = function (e, s, r, gg) {
            var z = gz$gwx_XC_11_7();
            var b = x[7] + ':menuItem';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageMain/pages/personCenter/e/a.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[7]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _mz(z, 'v', ['bindtap', 27, 'class', 1, 'data-menu-id', 2], [], e, s, gg);
                var xC = _mz(z, 'e', ['useNew', -1, 'log', 30, 'needObserve', 1, 'observerClass', 2], [], e, s, gg);
                var oD = _mz(z, 'b4', ['content', 33, 'dot', 1], [], e, s, gg);
                var fE = _v();
                _(oD, fE);
                if (_oz(z, 35, e, s, gg)) {
                    fE.wxVkey = 1;
                    var cF = _n('g');
                    _rz(z, cF, 'src', 36, e, s, gg);
                    _(fE, cF);
                } else {
                    fE.wxVkey = 2;
                    var hG = _n('g');
                    _rz(z, hG, 'src', 37, e, s, gg);
                    _(fE, hG);
                }
                fE.wxXCkey = 1;
                fE.wxXCkey = 3;
                fE.wxXCkey = 3;
                _(xC, oD);
                _(oB, xC);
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
        var m6 = function (e, s, r, gg) {
            var z = gz$gwx_XC_11_7();
            var fMMB = _n('v');
            _rz(z, fMMB, 'class', 0, e, s, gg);
            var cNMB = _v();
            _(fMMB, cNMB);
            if (_oz(z, 1, e, s, gg)) {
                cNMB.wxVkey = 1;
            }
            var hOMB = _v();
            _(fMMB, hOMB);
            if (_oz(z, 2, e, s, gg)) {
                hOMB.wxVkey = 1;
                var cQMB = _v();
                _(hOMB, cQMB);
                var oRMB = function (aTMB, lSMB, tUMB, gg) {
                    var bWMB = _v();
                    _(tUMB, bWMB);
                    var oXMB = _oz(z, 6, aTMB, lSMB, gg);
                    var xYMB = _gd(x[7], oXMB, e_, d_);
                    if (xYMB) {
                        var oZMB = _1z(z, 5, aTMB, lSMB, gg) || {};
                        var cur_globalf = gg.f;
                        bWMB.wxXCkey = 3;
                        xYMB(oZMB, oZMB, bWMB, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(oXMB, x[7], 2, 485);
                    }
                    return tUMB;
                };
                cQMB.wxXCkey = 2;
                _2z(z, 3, oRMB, e, s, gg, cQMB, 'item', 'index', 'index');
            }
            var oPMB = _v();
            _(fMMB, oPMB);
            if (_oz(z, 7, e, s, gg)) {
                oPMB.wxVkey = 1;
                var f1MB = _mz(z, 'e', ['useNew', -1, 'log', 8, 'observerClass', 1], [], e, s, gg);
                var c2MB = _mz(z, 'v', ['bind:tap', 10, 'class', 1], [], e, s, gg);
                var h3MB = _mz(z, 'g', ['externalClass', 12, 'src', 1], [], e, s, gg);
                _(c2MB, h3MB);
                _(f1MB, c2MB);
                _(oPMB, f1MB);
            }
            cNMB.wxXCkey = 1;
            hOMB.wxXCkey = 1;
            oPMB.wxXCkey = 1;
            oPMB.wxXCkey = 3;
            _(r, fMMB);
            var oLMB = _v();
            _(r, oLMB);
            if (_oz(z, 14, e, s, gg)) {
                oLMB.wxVkey = 1;
                var o4MB = _n('v');
                _rz(z, o4MB, 'class', 15, e, s, gg);
                var o6MB = _mz(
                    z,
                    'scroll-view',
                    ['enableFlex', -1, 'scrollX', -1, 'bindscroll', 16, 'bindscrolltolower', 1, 'bindscrolltoupper', 2, 'class', 3, 'showScrollbar', 4],
                    [],
                    e,
                    s,
                    gg
                );
                var l7MB = _v();
                _(o6MB, l7MB);
                var a8MB = function (e0MB, t9MB, bANB, gg) {
                    var xCNB = _v();
                    _(bANB, xCNB);
                    var oDNB = _oz(z, 24, e0MB, t9MB, gg);
                    var fENB = _gd(x[7], oDNB, e_, d_);
                    if (fENB) {
                        var cFNB = _1z(z, 23, e0MB, t9MB, gg) || {};
                        var cur_globalf = gg.f;
                        xCNB.wxXCkey = 3;
                        fENB(cFNB, cFNB, xCNB, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(oDNB, x[7], 4, 328);
                    }
                    return bANB;
                };
                l7MB.wxXCkey = 2;
                _2z(z, 21, a8MB, e, s, gg, l7MB, 'item', 'index', 'index');
                _(o4MB, o6MB);
                var c5MB = _v();
                _(o4MB, c5MB);
                if (_oz(z, 25, e, s, gg)) {
                    c5MB.wxVkey = 1;
                }
                c5MB.wxXCkey = 1;
                _(oLMB, o4MB);
            }
            oLMB.wxXCkey = 1;
            return r;
        };
        e_[x[7]] = {
            f: m6,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[8]] = {};
        var m7 = function (e, s, r, gg) {
            var z = gz$gwx_XC_11_8();
            var oHNB = _n('v');
            _rz(z, oHNB, 'class', 0, e, s, gg);
            var cINB = _mz(z, 'v', ['bindtap', 1, 'class', 1], [], e, s, gg);
            var lKNB = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
            _(cINB, lKNB);
            var oJNB = _v();
            _(cINB, oJNB);
            if (_oz(z, 5, e, s, gg)) {
                oJNB.wxVkey = 1;
                var aLNB = _mz(z, 'bq', ['arrowClass', 6, 'bind:close', 1, 'popoverClass', 2], [], e, s, gg);
                _(oJNB, aLNB);
            }
            oJNB.wxXCkey = 1;
            oJNB.wxXCkey = 3;
            _(oHNB, cINB);
            var tMNB = _mz(
                z,
                'eg',
                [
                    'isPlaceHolderAlignLeft',
                    -1,
                    'bindonSearch',
                    9,
                    'data-log',
                    1,
                    'exClsSearchAreaClass',
                    2,
                    'exClsSearchClass',
                    3,
                    'exClsSearchIconClass',
                    4,
                    'placeholder',
                    5,
                    'placeholderStyle',
                    6,
                    'searchValue',
                    7
                ],
                [],
                e,
                s,
                gg
            );
            _(oHNB, tMNB);
            _(r, oHNB);
            return r;
        };
        e_[x[8]] = {
            f: m7,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[9]] = {};
        var m8 = function (e, s, r, gg) {
            var z = gz$gwx_XC_11_9();
            var bONB = _n('r');
            _rz(z, bONB, 'style', 0, e, s, gg);
            var oPNB = e_[x[9]].i;
            var xQNB = e_[x[9]].j;
            _ai(oPNB, x[10], e_, x[9], 2, 2);
            var b3NB = _mz(
                z,
                'el',
                ['enableScrollTop', -1, 'hideHome', -1, 'needResetOnShow', -1, 'setHeaderPointerEventNone', -1, 'isFixedTop', 1, 'showHeader', 1, 'title', 2, 'usePlace', 3],
                [],
                e,
                s,
                gg
            );
            var o4NB = _v();
            _(b3NB, o4NB);
            if (_oz(z, 5, e, s, gg)) {
                o4NB.wxVkey = 1;
                var x5NB = _mz(z, 'pp', ['smallSize', -1, 'bind:changeType', 6, 'bind:onSearch', 1, 'externalClass', 2, 'searchType', 3, 'searchValue', 4], [], e, s, gg);
                _(o4NB, x5NB);
            }
            o4NB.wxXCkey = 1;
            o4NB.wxXCkey = 3;
            _(bONB, b3NB);
            var o6NB = _mz(z, 'o5', ['message', 11, 'show', 1], [], e, s, gg);
            _(bONB, o6NB);
            var tEOB = _mz(z, 'e', ['bind:onImpr', 13, 'observerClass', 1], [], e, s, gg);
            var eFOB = _mz(z, 'v', ['class', 15, 'style', 1], [], e, s, gg);
            var oHOB = _n('v');
            _rz(z, oHOB, 'class', 17, e, s, gg);
            var xIOB = _n('v');
            _rz(z, xIOB, 'class', 18, e, s, gg);
            var fKOB = _mz(z, 'j', ['bindtap', 19, 'externalClass', 1, 'src', 2], [], e, s, gg);
            _(xIOB, fKOB);
            var oJOB = _v();
            _(xIOB, oJOB);
            if (_oz(z, 22, e, s, gg)) {
                oJOB.wxVkey = 1;
                var cLOB = _mz(z, 'g', ['externalClass', 23, 'src', 1], [], e, s, gg);
                _(oJOB, cLOB);
            }
            oJOB.wxXCkey = 1;
            oJOB.wxXCkey = 3;
            _(oHOB, xIOB);
            var hMOB = _n('v');
            _rz(z, hMOB, 'class', 25, e, s, gg);
            var cOOB = _n('v');
            _rz(z, cOOB, 'class', 26, e, s, gg);
            var oPOB = _v();
            _(cOOB, oPOB);
            if (_oz(z, 27, e, s, gg)) {
                oPOB.wxVkey = 1;
            }
            var lQOB = _v();
            _(cOOB, lQOB);
            if (_oz(z, 28, e, s, gg)) {
                lQOB.wxVkey = 1;
            }
            oPOB.wxXCkey = 1;
            lQOB.wxXCkey = 1;
            _(hMOB, cOOB);
            var oNOB = _v();
            _(hMOB, oNOB);
            if (_oz(z, 29, e, s, gg)) {
                oNOB.wxVkey = 1;
                var aROB = _n('v');
                _rz(z, aROB, 'class', 30, e, s, gg);
                var tSOB = _v();
                _(aROB, tSOB);
                if (_oz(z, 31, e, s, gg)) {
                    tSOB.wxVkey = 1;
                    var oVOB = _mz(z, 'g', ['externalClass', 32, 'src', 1], [], e, s, gg);
                    _(tSOB, oVOB);
                }
                var eTOB = _v();
                _(aROB, eTOB);
                if (_oz(z, 34, e, s, gg)) {
                    eTOB.wxVkey = 1;
                    var xWOB = _v();
                    _(eTOB, xWOB);
                    if (_oz(z, 35, e, s, gg)) {
                        xWOB.wxVkey = 1;
                        var oXOB = _mz(z, 'e', ['useNew', -1, 'extParams', 36, 'log', 1, 'observerClass', 2], [], e, s, gg);
                        var fYOB = _mz(z, 'a', ['bindtap', 39, 'data-log', 1, 'mark:logIs_unlock', 2, 'mode', 3, 'src', 4, 'vClass', 5], [], e, s, gg);
                        _(oXOB, fYOB);
                        _(xWOB, oXOB);
                    } else {
                        xWOB.wxVkey = 2;
                        var cZOB = _mz(z, 'e', ['useNew', -1, 'extParams', 45, 'log', 1, 'observerClass', 2], [], e, s, gg);
                        var h1OB = _mz(z, 'a', ['bindtap', 48, 'data-log', 1, 'mark:logIs_unlock', 2, 'mode', 3, 'src', 4, 'vClass', 5], [], e, s, gg);
                        _(cZOB, h1OB);
                        _(xWOB, cZOB);
                    }
                    xWOB.wxXCkey = 1;
                    xWOB.wxXCkey = 3;
                    xWOB.wxXCkey = 3;
                }
                var bUOB = _v();
                _(aROB, bUOB);
                if (_oz(z, 54, e, s, gg)) {
                    bUOB.wxVkey = 1;
                    var o2OB = _mz(z, 'a', ['bind:tap', 55, 'mode', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
                    _(bUOB, o2OB);
                }
                tSOB.wxXCkey = 1;
                tSOB.wxXCkey = 3;
                eTOB.wxXCkey = 1;
                eTOB.wxXCkey = 3;
                bUOB.wxXCkey = 1;
                bUOB.wxXCkey = 3;
                _(oNOB, aROB);
            }
            oNOB.wxXCkey = 1;
            oNOB.wxXCkey = 3;
            _(oHOB, hMOB);
            _(eFOB, oHOB);
            var c3OB = _n('v');
            _rz(z, c3OB, 'class', 59, e, s, gg);
            var l5OB = _mz(z, 'b8', ['bind:btnTap', 60, 'bind:getPhoneNumber', 1, 'externalClass', 2, 'openType', 3, 'style', 4], [], e, s, gg);
            _(c3OB, l5OB);
            var o4OB = _v();
            _(c3OB, o4OB);
            if (_oz(z, 65, e, s, gg)) {
                o4OB.wxVkey = 1;
            }
            var a6OB = _mz(z, 'v', ['bindtap', 66, 'class', 1], [], e, s, gg);
            var t7OB = _n('e');
            _rz(z, t7OB, 'bind:onImpr', 68, e, s, gg);
            var e8OB = _v();
            _(t7OB, e8OB);
            if (_oz(z, 69, e, s, gg)) {
                e8OB.wxVkey = 1;
                var b9OB = _v();
                _(e8OB, b9OB);
                if (_oz(z, 70, e, s, gg)) {
                    b9OB.wxVkey = 1;
                    var o0OB = _mz(z, 'b4', ['content', 71, 'externalClass', 1], [], e, s, gg);
                    _(b9OB, o0OB);
                } else {
                    b9OB.wxVkey = 2;
                    var xAPB = _mz(z, 'b4', ['dot', -1, 'externalClass', 73], [], e, s, gg);
                    _(b9OB, xAPB);
                }
                b9OB.wxXCkey = 1;
                b9OB.wxXCkey = 3;
                b9OB.wxXCkey = 3;
            }
            e8OB.wxXCkey = 1;
            e8OB.wxXCkey = 3;
            _(a6OB, t7OB);
            _(c3OB, a6OB);
            o4OB.wxXCkey = 1;
            _(eFOB, c3OB);
            var bGOB = _v();
            _(eFOB, bGOB);
            if (_oz(z, 74, e, s, gg)) {
                bGOB.wxVkey = 1;
                var oBPB = _mz(
                    z,
                    'swiper',
                    ['autoplay', -1, 'circular', -1, 'vertical', -1, 'bindchange', 75, 'class', 1, 'duration', 2, 'easingFunction', 3, 'interval', 4],
                    [],
                    e,
                    s,
                    gg
                );
                var fCPB = _v();
                _(oBPB, fCPB);
                var cDPB = function (oFPB, hEPB, cGPB, gg) {
                    var lIPB = _n('swiper-item');
                    _rz(z, lIPB, 'catch:touchmove', 82, oFPB, hEPB, gg);
                    var aJPB = _mz(z, 'v', ['bindtap', 83, 'class', 1, 'data-item', 2], [], oFPB, hEPB, gg);
                    var eLPB = _mz(z, 'h5', ['content', 86, 'fontSize', 1, 'isActive', 2, 'maxWidth', 3], [], oFPB, hEPB, gg);
                    _(aJPB, eLPB);
                    var tKPB = _v();
                    _(aJPB, tKPB);
                    if (_oz(z, 90, oFPB, hEPB, gg)) {
                        tKPB.wxVkey = 1;
                    }
                    tKPB.wxXCkey = 1;
                    _(lIPB, aJPB);
                    _(cGPB, lIPB);
                    return cGPB;
                };
                fCPB.wxXCkey = 4;
                _2z(z, 80, cDPB, e, s, gg, fCPB, 'item', 'index', 'index');
                _(bGOB, oBPB);
            }
            bGOB.wxXCkey = 1;
            bGOB.wxXCkey = 3;
            _(tEOB, eFOB);
            _(bONB, tEOB);
            var f7NB = _v();
            _(bONB, f7NB);
            if (_oz(z, 91, e, s, gg)) {
                f7NB.wxVkey = 1;
                var bMPB = _n('e');
                _rz(z, bMPB, 'bind:onImpr', 92, e, s, gg);
                var oNPB = _mz(z, 'v', ['bindtap', 93, 'class', 1], [], e, s, gg);
                var oPPB = _n('v');
                _rz(z, oPPB, 'class', 95, e, s, gg);
                var fQPB = _v();
                _(oPPB, fQPB);
                if (_oz(z, 96, e, s, gg)) {
                    fQPB.wxVkey = 1;
                    var cRPB = _mz(z, 'v', ['catchtap', 97, 'class', 1], [], e, s, gg);
                    var hSPB = _n('g');
                    _rz(z, hSPB, 'src', 99, e, s, gg);
                    _(cRPB, hSPB);
                    _(fQPB, cRPB);
                } else {
                    fQPB.wxVkey = 2;
                    var oTPB = _v();
                    _(fQPB, oTPB);
                    if (_oz(z, 100, e, s, gg)) {
                        oTPB.wxVkey = 1;
                        var cUPB = _mz(z, 'b4', ['dot', -1, 'pureText', -1, 'externalClass', 101], [], e, s, gg);
                        _(oTPB, cUPB);
                    } else {
                        oTPB.wxVkey = 2;
                    }
                    oTPB.wxXCkey = 1;
                    oTPB.wxXCkey = 3;
                }
                fQPB.wxXCkey = 1;
                fQPB.wxXCkey = 3;
                fQPB.wxXCkey = 3;
                _(oNPB, oPPB);
                var xOPB = _v();
                _(oNPB, xOPB);
                if (_oz(z, 102, e, s, gg)) {
                    xOPB.wxVkey = 1;
                    var oVPB = _v();
                    _(xOPB, oVPB);
                    if (_oz(z, 103, e, s, gg)) {
                        oVPB.wxVkey = 1;
                        var lWPB = _n('e');
                        _rz(z, lWPB, 'bind:onImpr', 104, e, s, gg);
                        var aXPB = _v();
                        _(lWPB, aXPB);
                        if (_oz(z, 105, e, s, gg)) {
                            aXPB.wxVkey = 1;
                            var tYPB = _v();
                            _(aXPB, tYPB);
                            if (_oz(z, 106, e, s, gg)) {
                                tYPB.wxVkey = 1;
                            }
                            tYPB.wxXCkey = 1;
                        } else {
                            aXPB.wxVkey = 2;
                            var eZPB = _n('v');
                            _rz(z, eZPB, 'class', 107, e, s, gg);
                            var o2PB = _n('v');
                            _rz(z, o2PB, 'class', 108, e, s, gg);
                            var x3PB = _v();
                            _(o2PB, x3PB);
                            if (_oz(z, 109, e, s, gg)) {
                                x3PB.wxVkey = 1;
                            }
                            var o4PB = _n('v');
                            _rz(z, o4PB, 'class', 110, e, s, gg);
                            var f5PB = _v();
                            _(o4PB, f5PB);
                            if (_oz(z, 111, e, s, gg)) {
                                f5PB.wxVkey = 1;
                            } else if (_oz(z, 112, e, s, gg)) {
                                f5PB.wxVkey = 2;
                            } else {
                                f5PB.wxVkey = 3;
                                var c6PB = _v();
                                _(f5PB, c6PB);
                                if (_oz(z, 113, e, s, gg)) {
                                    c6PB.wxVkey = 1;
                                }
                                c6PB.wxXCkey = 1;
                            }
                            f5PB.wxXCkey = 1;
                            _(o2PB, o4PB);
                            x3PB.wxXCkey = 1;
                            _(eZPB, o2PB);
                            var b1PB = _v();
                            _(eZPB, b1PB);
                            if (_oz(z, 114, e, s, gg)) {
                                b1PB.wxVkey = 1;
                            }
                            b1PB.wxXCkey = 1;
                            _(aXPB, eZPB);
                        }
                        aXPB.wxXCkey = 1;
                        _(oVPB, lWPB);
                    } else if (_oz(z, 115, e, s, gg)) {
                        oVPB.wxVkey = 2;
                    }
                    oVPB.wxXCkey = 1;
                    oVPB.wxXCkey = 3;
                }
                xOPB.wxXCkey = 1;
                xOPB.wxXCkey = 3;
                _(bMPB, oNPB);
                _(f7NB, bMPB);
            }
            var c8NB = _v();
            _(bONB, c8NB);
            if (_oz(z, 116, e, s, gg)) {
                c8NB.wxVkey = 1;
                var h7PB = _mz(z, 'o9', ['displayBanners', 117, 'externalClass', 1], [], e, s, gg);
                _(c8NB, h7PB);
            }
            var h9NB = _v();
            _(bONB, h9NB);
            if (_oz(z, 119, e, s, gg)) {
                h9NB.wxVkey = 1;
                var o8PB = _mz(z, 'v', ['bindtap', 120, 'class', 1], [], e, s, gg);
                var o0PB = _n('e');
                _rz(z, o0PB, 'bind:onImpr', 122, e, s, gg);
                _(o8PB, o0PB);
                var lAQB = _n('v');
                _rz(z, lAQB, 'class', 123, e, s, gg);
                var aBQB = _v();
                _(lAQB, aBQB);
                if (_oz(z, 124, e, s, gg)) {
                    aBQB.wxVkey = 1;
                    var tCQB = _mz(z, 'g', ['externalClass', 125, 'externalStyle', 1, 'src', 2], [], e, s, gg);
                    _(aBQB, tCQB);
                } else {
                    aBQB.wxVkey = 2;
                }
                aBQB.wxXCkey = 1;
                aBQB.wxXCkey = 3;
                _(o8PB, lAQB);
                var c9PB = _v();
                _(o8PB, c9PB);
                if (_oz(z, 128, e, s, gg)) {
                    c9PB.wxVkey = 1;
                    var eDQB = _v();
                    _(c9PB, eDQB);
                    var bEQB = function (xGQB, oFQB, oHQB, gg) {
                        var cJQB = _mz(z, 'v', ['catchtap', 131, 'class', 1, 'data-activityNo', 2, 'id', 3], [], xGQB, oFQB, gg);
                        var cMQB = _n('j');
                        _rz(z, cMQB, 'externalClass', 135, xGQB, oFQB, gg);
                        var oNQB = _mz(z, 'g', ['class', 136, 'externalClass', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], xGQB, oFQB, gg);
                        _(cMQB, oNQB);
                        _(cJQB, cMQB);
                        var hKQB = _v();
                        _(cJQB, hKQB);
                        if (_oz(z, 141, xGQB, oFQB, gg)) {
                            hKQB.wxVkey = 1;
                            var lOQB = _v();
                            _(hKQB, lOQB);
                            var aPQB = _oz(z, 143, xGQB, oFQB, gg);
                            var tQQB = _gd(x[9], aPQB, e_, d_);
                            if (tQQB) {
                                var eRQB = _1z(z, 142, xGQB, oFQB, gg) || {};
                                var cur_globalf = gg.f;
                                lOQB.wxXCkey = 3;
                                tQQB(eRQB, eRQB, lOQB, gg);
                                gg.f = cur_globalf;
                            } else {
                                _w(aPQB, x[9], 9, 8299);
                            }
                        }
                        var oLQB = _v();
                        _(cJQB, oLQB);
                        if (_oz(z, 144, xGQB, oFQB, gg)) {
                            oLQB.wxVkey = 1;
                            var bSQB = _v();
                            _(oLQB, bSQB);
                            var oTQB = _oz(z, 146, xGQB, oFQB, gg);
                            var xUQB = _gd(x[9], oTQB, e_, d_);
                            if (xUQB) {
                                var oVQB = _1z(z, 145, xGQB, oFQB, gg) || {};
                                var cur_globalf = gg.f;
                                bSQB.wxXCkey = 3;
                                xUQB(oVQB, oVQB, bSQB, gg);
                                gg.f = cur_globalf;
                            } else {
                                _w(oTQB, x[9], 9, 8527);
                            }
                        }
                        hKQB.wxXCkey = 1;
                        oLQB.wxXCkey = 1;
                        _(oHQB, cJQB);
                        return oHQB;
                    };
                    eDQB.wxXCkey = 4;
                    _2z(z, 129, bEQB, e, s, gg, eDQB, 'item', 'index', 'index');
                }
                c9PB.wxXCkey = 1;
                c9PB.wxXCkey = 3;
                _(h9NB, o8PB);
            }
            var o0NB = _v();
            _(bONB, o0NB);
            if (_oz(z, 147, e, s, gg)) {
                o0NB.wxVkey = 1;
                var fWQB = _mz(z, 'v', ['bindtap', 148, 'class', 1], [], e, s, gg);
                var cXQB = _v();
                _(fWQB, cXQB);
                if (_oz(z, 150, e, s, gg)) {
                    cXQB.wxVkey = 1;
                    var hYQB = _v();
                    _(cXQB, hYQB);
                    var oZQB = function (o2QB, c1QB, l3QB, gg) {
                        var t5QB = _mz(z, 'v', ['catchtap', 153, 'class', 1], [], o2QB, c1QB, gg);
                        var o8QB = _n('j');
                        _rz(z, o8QB, 'externalClass', 155, o2QB, c1QB, gg);
                        var x9QB = _mz(z, 'g', ['class', 156, 'externalClass', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], o2QB, c1QB, gg);
                        _(o8QB, x9QB);
                        _(t5QB, o8QB);
                        var e6QB = _v();
                        _(t5QB, e6QB);
                        if (_oz(z, 161, o2QB, c1QB, gg)) {
                            e6QB.wxVkey = 1;
                            var o0QB = _v();
                            _(e6QB, o0QB);
                            var fARB = _oz(z, 163, o2QB, c1QB, gg);
                            var cBRB = _gd(x[9], fARB, e_, d_);
                            if (cBRB) {
                                var hCRB = _1z(z, 162, o2QB, c1QB, gg) || {};
                                var cur_globalf = gg.f;
                                o0QB.wxXCkey = 3;
                                cBRB(hCRB, hCRB, o0QB, gg);
                                gg.f = cur_globalf;
                            } else {
                                _w(fARB, x[9], 9, 9255);
                            }
                        }
                        var b7QB = _v();
                        _(t5QB, b7QB);
                        if (_oz(z, 164, o2QB, c1QB, gg)) {
                            b7QB.wxVkey = 1;
                            var oDRB = _v();
                            _(b7QB, oDRB);
                            var cERB = _oz(z, 166, o2QB, c1QB, gg);
                            var oFRB = _gd(x[9], cERB, e_, d_);
                            if (oFRB) {
                                var lGRB = _1z(z, 165, o2QB, c1QB, gg) || {};
                                var cur_globalf = gg.f;
                                oDRB.wxXCkey = 3;
                                oFRB(lGRB, lGRB, oDRB, gg);
                                gg.f = cur_globalf;
                            } else {
                                _w(cERB, x[9], 9, 9483);
                            }
                        }
                        e6QB.wxXCkey = 1;
                        b7QB.wxXCkey = 1;
                        _(l3QB, t5QB);
                        return l3QB;
                    };
                    hYQB.wxXCkey = 4;
                    _2z(z, 151, oZQB, e, s, gg, hYQB, 'item', 'index', 'index');
                }
                cXQB.wxXCkey = 1;
                cXQB.wxXCkey = 3;
                _(o0NB, fWQB);
            }
            var cAOB = _v();
            _(bONB, cAOB);
            if (_oz(z, 167, e, s, gg)) {
                cAOB.wxVkey = 1;
                var aHRB = _mz(z, 'v', ['bindtap', 168, 'class', 1], [], e, s, gg);
                var tIRB = _v();
                _(aHRB, tIRB);
                if (_oz(z, 170, e, s, gg)) {
                    tIRB.wxVkey = 1;
                    var eJRB = _v();
                    _(tIRB, eJRB);
                    var bKRB = function (xMRB, oLRB, oNRB, gg) {
                        var cPRB = _n('j');
                        _rz(z, cPRB, 'externalClass', 173, xMRB, oLRB, gg);
                        var hQRB = _mz(z, 'g', ['externalClass', 174, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], xMRB, oLRB, gg);
                        _(cPRB, hQRB);
                        _(oNRB, cPRB);
                        return oNRB;
                    };
                    eJRB.wxXCkey = 4;
                    _2z(z, 171, bKRB, e, s, gg, eJRB, 'item', 'index', 'index');
                }
                tIRB.wxXCkey = 1;
                tIRB.wxXCkey = 3;
                _(cAOB, aHRB);
            }
            var oRRB = _mz(
                z,
                'po',
                ['bind:itemClick', 178, 'bind:switchMenuMode', 1, 'isProxy', 2, 'menuList', 3, 'redPointMap', 4, 'userStatisticData', 5, 'welfareMenuList', 6],
                [],
                e,
                s,
                gg
            );
            _(bONB, oRRB);
            var oBOB = _v();
            _(bONB, oBOB);
            if (_oz(z, 185, e, s, gg)) {
                oBOB.wxVkey = 1;
                var cSRB = _mz(z, 'pm', ['bind:M8', 186, 'id', 1], [], e, s, gg);
                _(oBOB, cSRB);
            }
            var lCOB = _v();
            _(bONB, lCOB);
            if (_oz(z, 188, e, s, gg)) {
                lCOB.wxVkey = 1;
                var oTRB = _mz(z, 'v', ['bindtap', 189, 'class', 1], [], e, s, gg);
                var lURB = _v();
                _(oTRB, lURB);
                if (_oz(z, 191, e, s, gg)) {
                    lURB.wxVkey = 1;
                }
                lURB.wxXCkey = 1;
                _(lCOB, oTRB);
            }
            var aDOB = _v();
            _(bONB, aDOB);
            if (_oz(z, 192, e, s, gg)) {
                aDOB.wxVkey = 1;
                var aVRB = _n('o9');
                _rz(z, aVRB, 'displayBanners', 193, e, s, gg);
                _(aDOB, aVRB);
            }
            var tWRB = _n('cs');
            _rz(z, tWRB, 'publicNumber', 194, e, s, gg);
            _(bONB, tWRB);
            f7NB.wxXCkey = 1;
            f7NB.wxXCkey = 3;
            c8NB.wxXCkey = 1;
            c8NB.wxXCkey = 3;
            h9NB.wxXCkey = 1;
            h9NB.wxXCkey = 3;
            o0NB.wxXCkey = 1;
            o0NB.wxXCkey = 3;
            cAOB.wxXCkey = 1;
            cAOB.wxXCkey = 3;
            oBOB.wxXCkey = 1;
            oBOB.wxXCkey = 3;
            lCOB.wxXCkey = 1;
            aDOB.wxXCkey = 1;
            aDOB.wxXCkey = 3;
            var oRNB = _v();
            _(bONB, oRNB);
            if (_oz(z, 195, e, s, gg)) {
                oRNB.wxVkey = 1;
                var eXRB = _mz(z, 'e', ['useNew', -1, 'log', 196], [], e, s, gg);
                _(oRNB, eXRB);
                var bYRB = _mz(z, 's', ['bind:loadMore', 197, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var oZRB = _v();
                _(bYRB, oZRB);
                var x1RB = function (f3RB, o2RB, c4RB, gg) {
                    var o6RB = _mz(
                        z,
                        'h0',
                        [
                            'enableFeedsHpV1G2',
                            -1,
                            'showHelpSellSelfGroup',
                            -1,
                            'bind:onClick',
                            204,
                            'bind:onShare',
                            1,
                            'bind:updateFeedsItemEvent',
                            2,
                            'data-list-name',
                            3,
                            'externalClass',
                            4,
                            'index',
                            5,
                            'item',
                            6,
                            'trackingInfo',
                            7
                        ],
                        [],
                        f3RB,
                        o2RB,
                        gg
                    );
                    _(c4RB, o6RB);
                    return c4RB;
                };
                oZRB.wxXCkey = 4;
                _2z(z, 202, x1RB, e, s, gg, oZRB, 'item', 'index', 'activityNo');
                _(oRNB, bYRB);
            } else if (_oz(z, 212, e, s, gg)) {
                oRNB.wxVkey = 2;
                var c7RB = _n('v');
                _rz(z, c7RB, 'bind:touchend', 213, e, s, gg);
                var o8RB = _n('v');
                _rz(z, o8RB, 'class', 214, e, s, gg);
                var a0RB = _mz(z, 'pp', ['bind:changeType', 215, 'bind:onSearch', 1, 'searchType', 2, 'searchValue', 3], [], e, s, gg);
                _(o8RB, a0RB);
                var l9RB = _v();
                _(o8RB, l9RB);
                if (_oz(z, 219, e, s, gg)) {
                    l9RB.wxVkey = 1;
                }
                l9RB.wxXCkey = 1;
                _(c7RB, o8RB);
                var tASB = _mz(z, 'v', ['class', 220, 'id', 1], [], e, s, gg);
                var eBSB = _v();
                _(tASB, eBSB);
                if (_oz(z, 222, e, s, gg)) {
                    eBSB.wxVkey = 1;
                    var oDSB = _mz(
                        z,
                        'pl',
                        [
                            'activeOpenedActivityTabType',
                            223,
                            'bind:onTabSelect',
                            1,
                            'bind:updateOpenedActivityTabsConfigs',
                            2,
                            'groupFeedsFixedFilterVisible',
                            3,
                            'id',
                            4,
                            'openedActivityTabsConfigs',
                            5,
                            'showCategory',
                            6,
                            'tabs',
                            7
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(eBSB, oDSB);
                }
                var bCSB = _v();
                _(tASB, bCSB);
                if (_oz(z, 231, e, s, gg)) {
                    bCSB.wxVkey = 1;
                    var xESB = _mz(z, 'v', ['bindtap', 232, 'class', 1], [], e, s, gg);
                    var oFSB = _v();
                    _(xESB, oFSB);
                    var fGSB = function (hISB, cHSB, oJSB, gg) {
                        var oLSB = _mz(z, 'j', ['externalClass', 236, 'src', 1], [], hISB, cHSB, gg);
                        _(oJSB, oLSB);
                        return oJSB;
                    };
                    oFSB.wxXCkey = 4;
                    _2z(z, 234, fGSB, e, s, gg, oFSB, 'item', 'index', 'index');
                    _(bCSB, xESB);
                }
                var lMSB = _n('v');
                _rz(z, lMSB, 'class', 238, e, s, gg);
                var aNSB = _v();
                _(lMSB, aNSB);
                if (_oz(z, 239, e, s, gg)) {
                    aNSB.wxVkey = 1;
                    var ePSB = _mz(z, 's', ['reload', -1, 'bind:loadMore', 240, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                    var bQSB = _v();
                    _(ePSB, bQSB);
                    var oRSB = function (oTSB, xSSB, fUSB, gg) {
                        var hWSB = _mz(
                            z,
                            'v',
                            ['bindtap', 248, 'class', 1, 'data-id', 2, 'data-is-corona-group', 3, 'data-no', 4, 'data-participate-count', 5, 'id', 6],
                            [],
                            oTSB,
                            xSSB,
                            gg
                        );
                        var oXSB = _mz(
                            z,
                            'hz',
                            [
                                'activityNo',
                                255,
                                'bind:quickComment',
                                1,
                                'bindhandleShare',
                                2,
                                'bindmoreOperate',
                                3,
                                'bindonMoveFeedsItem',
                                4,
                                'data-index',
                                5,
                                'data-item',
                                6,
                                'index',
                                7,
                                'item',
                                8,
                                'trackingData',
                                9,
                                'viewGroupbalance',
                                10,
                                'viewSupplyInfo',
                                11
                            ],
                            [],
                            oTSB,
                            xSSB,
                            gg
                        );
                        _(hWSB, oXSB);
                        _(fUSB, hWSB);
                        return fUSB;
                    };
                    bQSB.wxXCkey = 4;
                    _2z(z, 246, oRSB, e, s, gg, bQSB, 'item', 'index', 'collectionActivityNo');
                    _(aNSB, ePSB);
                } else if (_oz(z, 267, e, s, gg)) {
                    aNSB.wxVkey = 2;
                    var cYSB = _mz(z, 'bw', ['hintText', 268, 'type', 1, 'url', 2], [], e, s, gg);
                    _(aNSB, cYSB);
                }
                var tOSB = _v();
                _(lMSB, tOSB);
                if (_oz(z, 271, e, s, gg)) {
                    tOSB.wxVkey = 1;
                }
                aNSB.wxXCkey = 1;
                aNSB.wxXCkey = 3;
                aNSB.wxXCkey = 3;
                tOSB.wxXCkey = 1;
                _(tASB, lMSB);
                eBSB.wxXCkey = 1;
                eBSB.wxXCkey = 3;
                bCSB.wxXCkey = 1;
                bCSB.wxXCkey = 3;
                _(c7RB, tASB);
                _(oRNB, c7RB);
            }
            var fSNB = _v();
            _(bONB, fSNB);
            if (_oz(z, 272, e, s, gg)) {
                fSNB.wxVkey = 1;
                var oZSB = _mz(z, 'g', ['bindtap', 273, 'externalClass', 1, 'src', 2], [], e, s, gg);
                _(fSNB, oZSB);
            }
            var cTNB = _v();
            _(bONB, cTNB);
            if (_oz(z, 276, e, s, gg)) {
                cTNB.wxVkey = 1;
                var l1SB = _n('v');
                _rz(z, l1SB, 'class', 277, e, s, gg);
                var a2SB = _v();
                _(l1SB, a2SB);
                if (_oz(z, 278, e, s, gg)) {
                    a2SB.wxVkey = 1;
                    var t3SB = _mz(z, 'h5', ['isActive', -1, 'content', 279, 'fontSize', 1, 'maxWidth', 2], [], e, s, gg);
                    _(a2SB, t3SB);
                } else if (_oz(z, 282, e, s, gg)) {
                    a2SB.wxVkey = 2;
                } else if (_oz(z, 283, e, s, gg)) {
                    a2SB.wxVkey = 3;
                } else if (_oz(z, 284, e, s, gg)) {
                    a2SB.wxVkey = 4;
                } else if (_oz(z, 285, e, s, gg)) {
                    a2SB.wxVkey = 5;
                } else if (_oz(z, 286, e, s, gg)) {
                    a2SB.wxVkey = 6;
                    var e4SB = _mz(z, 'v', ['bindtap', 287, 'class', 1], [], e, s, gg);
                    var b5SB = _mz(z, 'e', ['useNew', -1, 'log', 289], [], e, s, gg);
                    _(e4SB, b5SB);
                    _(a2SB, e4SB);
                } else if (_oz(z, 290, e, s, gg)) {
                    a2SB.wxVkey = 7;
                }
                a2SB.wxXCkey = 1;
                a2SB.wxXCkey = 3;
                a2SB.wxXCkey = 3;
                _(cTNB, l1SB);
            }
            var hUNB = _v();
            _(bONB, hUNB);
            if (_oz(z, 291, e, s, gg)) {
                hUNB.wxVkey = 1;
                var o6SB = _mz(z, 'pk', ['bind:close', 292, 'bind:set', 1, 'proxyList', 2, 'showProxyListPanel', 3], [], e, s, gg);
                _(hUNB, o6SB);
            }
            var x7SB = _mz(
                z,
                'eu',
                [
                    'wordPassword',
                    -1,
                    'canShowShortLink',
                    -1,
                    'useWxShareImageMenu',
                    -1,
                    'directWxShareImage',
                    -1,
                    'externalLink',
                    -1,
                    'newVersion',
                    -1,
                    'supportPreview',
                    -1,
                    'showMmpMoments',
                    -1,
                    'acgPosterShare',
                    296,
                    'bind:close',
                    1,
                    'bind:onCustomMessageShare',
                    2,
                    'customMessageShare',
                    3,
                    'relateInfo',
                    4,
                    'shareParams',
                    5,
                    'shareTrackingInfo',
                    6,
                    'sharedUserNo',
                    7,
                    'show',
                    8,
                    'type',
                    9
                ],
                [],
                e,
                s,
                gg
            );
            _(bONB, x7SB);
            var o8SB = _mz(
                z,
                'eu',
                ['canShowShortLink', -1, 'externalLink', -1, 'newVersion', -1, 'bind:close', 306, 'shareParams', 1, 'sharePosition', 2, 'show', 3, 'type', 4],
                [],
                e,
                s,
                gg
            );
            _(bONB, o8SB);
            var f9SB = _mz(z, 'fe', ['bind:cancel', 311, 'bind:chooseChange', 1, 'disabledMap', 2, 'options', 3, 'show', 4, 'showBottomArea', 5], [], e, s, gg);
            _(bONB, f9SB);
            var c0SB = _n('e7');
            _rz(z, c0SB, 'pageSn', 317, e, s, gg);
            _(bONB, c0SB);
            var hATB = _n('cs');
            _rz(z, hATB, 'publicNumber', 318, e, s, gg);
            _(bONB, hATB);
            var oVNB = _v();
            _(bONB, oVNB);
            if (_oz(z, 319, e, s, gg)) {
                oVNB.wxVkey = 1;
                var oBTB = _mz(z, 'cs', ['notClose', -1, 'bind:closeDialog', 320, 'publicNumber', 1, 'refresh', 2, 'userNo', 3], [], e, s, gg);
                _(oVNB, oBTB);
            }
            _ic(x[11], e_, x[9], e, s, bONB, gg);
            var cCTB = _mz(z, 'gw', ['activityCategory', 324, 'activityCategoryStatList', 1, 'bind:close', 2, 'bind:handleSelectCate', 3, 'showGroupCatePanel', 4], [], e, s, gg);
            _(bONB, cCTB);
            var cWNB = _v();
            _(bONB, cWNB);
            if (_oz(z, 329, e, s, gg)) {
                cWNB.wxVkey = 1;
                var oDTB = _mz(z, 'i', ['customWXContentSlot', -1, 'overDialog', -1, 'bindconfirm', 330, 'confirmText', 1, 'contentClass', 2, 'title', 3], [], e, s, gg);
                _(cWNB, oDTB);
            }
            var lETB = _n('pn');
            _rz(z, lETB, 'id', 334, e, s, gg);
            _(bONB, lETB);
            var aFTB = _n('an');
            _rz(z, aFTB, 'id', 335, e, s, gg);
            _(bONB, aFTB);
            _ic(x[12], e_, x[9], e, s, bONB, gg);
            var tGTB = _n('o_');
            _rz(z, tGTB, 'log', 336, e, s, gg);
            _(bONB, tGTB);
            var eHTB = _mz(z, 'd2', ['bind:cancel', 337, 'bind:chooseChange', 1, 'options', 2, 'show', 3], [], e, s, gg);
            _(bONB, eHTB);
            var oXNB = _v();
            _(bONB, oXNB);
            if (_oz(z, 341, e, s, gg)) {
                oXNB.wxVkey = 1;
                var bITB = _mz(z, 'os', ['bind:close', 342, 'bind:commentSucceed', 1, 'params', 2, 'show', 3, 'showBottomArea', 4, 'trackingData', 5], [], e, s, gg);
                _(oXNB, bITB);
            }
            var lYNB = _v();
            _(bONB, lYNB);
            if (_oz(z, 348, e, s, gg)) {
                lYNB.wxVkey = 1;
                var oJTB = _mz(z, 'aa', ['bind:close', 349, 'bind:success', 1, 'showAuthPhoneInfo', 2], [], e, s, gg);
                _(lYNB, oJTB);
            }
            var xKTB = _mz(z, 'ju', ['activityInfo', 352, 'bind:afterChangeCategory', 1, 'bind:close', 2, 'show', 3], [], e, s, gg);
            _(bONB, xKTB);
            var aZNB = _v();
            _(bONB, aZNB);
            if (_oz(z, 356, e, s, gg)) {
                aZNB.wxVkey = 1;
                var oLTB = _mz(z, 'fj', ['bind:close', 357, 'bind:showSubscribeGuide', 1], [], e, s, gg);
                _(aZNB, oLTB);
            }
            var fMTB = _mz(z, 'd8', ['bind:updateLockSubStatus', 359, 'checkTemplate', 1, 'guideSrc', 2, 'id', 3, 'triggerSubscribe', 4], [], e, s, gg);
            _(bONB, fMTB);
            var t1NB = _v();
            _(bONB, t1NB);
            if (_oz(z, 364, e, s, gg)) {
                t1NB.wxVkey = 1;
                var cNTB = _n('v');
                _rz(z, cNTB, 'class', 365, e, s, gg);
                var hOTB = _v();
                _(cNTB, hOTB);
                if (_oz(z, 366, e, s, gg)) {
                    hOTB.wxVkey = 1;
                    var oPTB = _mz(z, 'g', ['externalClass', 367, 'src', 1], [], e, s, gg);
                    _(hOTB, oPTB);
                } else {
                    hOTB.wxVkey = 2;
                    var cQTB = _mz(z, 'g', ['bindtap', 369, 'externalClass', 1, 'src', 2], [], e, s, gg);
                    _(hOTB, cQTB);
                }
                hOTB.wxXCkey = 1;
                hOTB.wxXCkey = 3;
                hOTB.wxXCkey = 3;
                _(t1NB, cNTB);
            }
            var e2NB = _v();
            _(bONB, e2NB);
            if (_oz(z, 372, e, s, gg)) {
                e2NB.wxVkey = 1;
                var oRTB = _mz(z, 'c', ['showClose', -1, 'bind:close', 373, 'closeType', 1], [], e, s, gg);
                var lSTB = _mz(z, 'g', ['showMenuByLongpress', -1, 'externalClass', 375, 'src', 1], [], e, s, gg);
                _(oRTB, lSTB);
                _(e2NB, oRTB);
            }
            var aTTB = _mz(z, 'pq', ['bind:Nn', 377, 'bind:close', 1, 'bind:refreshIcon', 2, 'questionList', 3, 'show', 4], [], e, s, gg);
            _(bONB, aTTB);
            oRNB.wxXCkey = 1;
            oRNB.wxXCkey = 3;
            oRNB.wxXCkey = 3;
            fSNB.wxXCkey = 1;
            fSNB.wxXCkey = 3;
            cTNB.wxXCkey = 1;
            cTNB.wxXCkey = 3;
            hUNB.wxXCkey = 1;
            hUNB.wxXCkey = 3;
            oVNB.wxXCkey = 1;
            oVNB.wxXCkey = 3;
            cWNB.wxXCkey = 1;
            cWNB.wxXCkey = 3;
            oXNB.wxXCkey = 1;
            oXNB.wxXCkey = 3;
            lYNB.wxXCkey = 1;
            lYNB.wxXCkey = 3;
            aZNB.wxXCkey = 1;
            aZNB.wxXCkey = 3;
            t1NB.wxXCkey = 1;
            t1NB.wxXCkey = 3;
            e2NB.wxXCkey = 1;
            e2NB.wxXCkey = 3;
            oPNB.pop();
            xQNB.pop();
            xQNB.pop();
            _(r, bONB);
            return r;
        };
        e_[x[9]] = {
            f: m8,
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
                g = '$gwx_XC_11';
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
    $gwx_XC_11();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['d/m/a.wxml'] = [$gwx_XC_11, './d/m/a.wxml'];
} else {
    __wxAppCode__['d/m/a.wxml'] = $gwx_XC_11('./d/m/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/b4/i/a.wxml'] = [$gwx_XC_11, './e/b4/i/a.wxml'];
} else {
    __wxAppCode__['e/b4/i/a.wxml'] = $gwx_XC_11('./e/b4/i/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/b4/j/a.wxml'] = [$gwx_XC_11, './e/b4/j/a.wxml'];
} else {
    __wxAppCode__['e/b4/j/a.wxml'] = $gwx_XC_11('./e/b4/j/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/b4/k/b.wxml'] = [$gwx_XC_11, './e/b4/k/b.wxml'];
} else {
    __wxAppCode__['e/b4/k/b.wxml'] = $gwx_XC_11('./e/b4/k/b.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMain/pages/personCenter/a/a.wxml'] = [$gwx_XC_11, './packageMain/pages/personCenter/a/a.wxml'];
} else {
    __wxAppCode__['packageMain/pages/personCenter/a/a.wxml'] = $gwx_XC_11('./packageMain/pages/personCenter/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMain/pages/personCenter/d/b.wxml'] = [$gwx_XC_11, './packageMain/pages/personCenter/d/b.wxml'];
} else {
    __wxAppCode__['packageMain/pages/personCenter/d/b.wxml'] = $gwx_XC_11('./packageMain/pages/personCenter/d/b.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMain/pages/personCenter/e/a.wxml'] = [$gwx_XC_11, './packageMain/pages/personCenter/e/a.wxml'];
} else {
    __wxAppCode__['packageMain/pages/personCenter/e/a.wxml'] = $gwx_XC_11('./packageMain/pages/personCenter/e/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMain/pages/personCenter/f/a.wxml'] = [$gwx_XC_11, './packageMain/pages/personCenter/f/a.wxml'];
} else {
    __wxAppCode__['packageMain/pages/personCenter/f/a.wxml'] = $gwx_XC_11('./packageMain/pages/personCenter/f/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMain/pages/personCenter/personCenter.wxml'] = [$gwx_XC_11, './packageMain/pages/personCenter/personCenter.wxml'];
} else {
    __wxAppCode__['packageMain/pages/personCenter/personCenter.wxml'] = $gwx_XC_11('./packageMain/pages/personCenter/personCenter.wxml');
}
__wxRoute = 'd/m/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'd/m/a.js';
define(
    'd/m/a.js',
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

        var t = require('../../c');
        (0, t.p)({
            options: {
                styleIsolation: 'apply-shared'
            },
            p: {
                item: [
                    3,
                    {},
                    function (i) {
                        if (i) {
                            var { subActivityType: e } = i;
                            var a = '跟团';
                            if (e === t.S.SIGN_UP) {
                                a = '报名';
                            } else {
                                if (e === t.S.LOTTERY) {
                                    a = '抽奖';
                                } else {
                                    if (e === t.S.TEST) {
                                        a = '测评';
                                    }
                                }
                            }
                            this.s({
                                activityTypeText: a
                            });
                        }
                    }
                ],
                index: [1, 0],
                activityNo: [
                    0,
                    '',
                    function (t) {
                        if (t) {
                            this.s({
                                extParams: {
                                    activity_no: t
                                }
                            });
                        }
                    }
                ],
                isActive: [2, false],
                showShare: [2, true],
                isFeedsEditing: [2, false],
                showEditControl: [2, true],
                viewGroupbalance: [2, true],
                viewSupplyInfo: [2, false],
                showRestore: [1, 0],
                trackingData: [3, {}],
                showMoreOperate: [2, true]
            },
            d: {
                playIcon: (0, t.u)('wx/3138'),
                ActivityStatus: t.M,
                ActivitySuggestStatus: {
                    SUGGEST_SHARE: 1,
                    ALREADY_SHARE: 2,
                    SUGGEST_REOPEN: 3,
                    ALREADY_REOPEN: 4,
                    SUGGEST_EDIT_QUANTITY: 5,
                    ALREADY_EDIT_QUANTITY: 6,
                    ACT_CLOSE_SOON: 7,
                    SUGGEST_OPTIMIZE: 8
                },
                SUB_ACTIVITY_TYPE: t.S,
                feedsImgDisplayType: t.a0,
                showAllCoupon: false,
                shareBtnEle: 2544658,
                createPosterEle: 2544657,
                activityTypeText: '跟团',
                HELP_SELL_RELATION_TYPE: t.cu
            },
            attached() {
                this.na = (0, t.t)(this.na);
            },
            m: {
                m7() {
                    this.s({
                        showAllCoupon: !this.showAllCoupon
                    });
                },
                m8() {
                    var { index: t } = this;
                    this.t('handleRestoreGroup', {
                        index: t
                    });
                },
                onShare(t) {
                    var {
                        trackingData: { shareBtn: i }
                    } = this;
                    if (i) {
                        this.$click({
                            page_el_sn: i
                        });
                    }
                    this.t('handleShare', {
                        activityNo: this.activityNo
                    });
                },
                moreOperate() {
                    var {
                        trackingData: { moreBtn: t }
                    } = this;
                    if (t) {
                        this.$click({
                            page_el_sn: t
                        });
                    }
                    this.t('moreOperate');
                },
                m9() {
                    var { index: t } = this;
                    this.t('onMoveFeedsItem', {
                        isMoveUp: true,
                        index: t
                    });
                },
                m_() {
                    var { index: t } = this;
                    this.t('onMoveFeedsItem', {
                        isMoveUp: false,
                        index: t
                    });
                },
                na() {
                    var { item: i } = this;
                    var { supplyUserNo: e } = i || {};
                    this.nd();
                    if (e) {
                        (0, t.O)({
                            url: t.L.captain,
                            params: {
                                user_no: e
                            }
                        });
                    }
                },
                nb() {
                    var { item: i, activityNo: e, index: a } = this;
                    var { supplyUserNo: s, parentSupplyActivityNo: n, commented: o } = i || {};
                    var {
                        trackingData: { commentBtn: p }
                    } = this;
                    if (p) {
                        this.$click({
                            page_el_sn: p,
                            extParams: {
                                commented: o
                            }
                        });
                    }
                    o
                        ? (0, t.O)({
                              url: t.L.supplyCommentFeeds,
                              params: {
                                  user_no: s,
                                  collection_activity_no: e,
                                  supply_activity_id: n
                              }
                          })
                        : this.t('quickComment', {
                              supplyUserNo: s,
                              activityNo: e,
                              parentSupplyActivityNo: n,
                              index: a
                          });
                },
                nc() {
                    this.$impr({
                        page_el_sn: 4997911
                    });
                    var { item: t } = this;
                    var { parentSupplyActivityNo: i, commented: e } = t || {};
                    if (i) {
                        this.$impr({
                            page_el_sn: e ? 5385843 : 5385842
                        });
                    }
                },
                nd() {
                    this.$click({
                        page_el_sn: 4997911
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'd/m/a.js'
    }
);
require('./d/m/a.js');
__wxRoute = 'e/b4/i/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/b4/i/a.js';
define(
    'e/b4/i/a.js',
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

        var i = require('../../../c');
        var { screenHeight: e, screenWidth: t } = (0, i.b4)();
        (0, i.dY)({
            properties: {},
            data: {
                title: '加载中',
                screenHeightHf: e ? ((0, i.dZ)(e || 0) / 2).toFixed(0) + 'rpx' : '50vh',
                screenWidthHf: t ? ((0, i.dZ)(t || 0) / 2).toFixed(0) + 'rpx' : '50vw',
                showLoadingToast: false
            },
            showLoadingTimer: null,
            created() {
                this.showLoadingTimer = null;
            },
            methods: {
                showLoading(i) {
                    var { title: e = '加载中', delay: t = 1000 } = i;
                    this.showLoadingTimer = setTimeout(() => {
                        this.setData({
                            showLoadingToast: true
                        });
                    }, t);
                    this.setData({
                        title: e
                    });
                },
                hideLoading() {
                    if (this.showLoadingTimer) {
                        clearTimeout(this.showLoadingTimer);
                    }
                    this.showLoadingTimer = null;
                    this.setData({
                        showLoadingToast: false
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/b4/i/a.js'
    }
);
require('./e/b4/i/a.js');
__wxRoute = 'e/b4/j/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/b4/j/a.js';
define(
    'e/b4/j/a.js',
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
        (0, e.dY)({
            properties: {
                content: {
                    type: String,
                    value: '',
                    observer(t) {
                        var a = (0, e.d_)(t, this.fontSize);
                        this.setData({
                            width: a,
                            duration: a / this.speed
                        });
                    }
                },
                fontSize: {
                    type: Number,
                    value: 24
                },
                maxWidth: {
                    type: Number,
                    value: 600
                },
                speed: {
                    type: Number,
                    value: 75
                },
                isActive: {
                    type: Boolean,
                    value: false
                },
                delay: {
                    type: Number,
                    value: 2
                }
            },
            data: {},
            methods: {}
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/b4/j/a.js'
    }
);
require('./e/b4/j/a.js');
__wxRoute = 'e/b4/k/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/b4/k/b.js';
define(
    'e/b4/k/b.js',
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
        var t = Behavior({
            methods: {
                handleFixUnicode(e) {
                    try {
                        var t = e.length;
                        var a = JSON.stringify(e);
                        if (t + 2 === a.length) {
                            return e;
                        }
                        var r = JSON.parse(a.replace(/((?:[^\\]|^)(?:\\\\)*)(\\u.{4})+/g, '$1'));
                        r.length;
                        return r;
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                        return e;
                    }
                }
            }
        });
        export default {
            data() {
                return {
                    inputValue: '',
                    current: 0,
                    scrollPlaceholder: '',
                    showLoadingToast: false,
                    title: '',
                    width: '',
                    duration: '',
                    scrollList: '',
                    showFreeChargeEntry: '',
                    freeChargeInfo: {},
                    openedActivityTabsConfigs: '',
                    editOptionsPanelVisible: false,
                    acgRealTimeData: {},
                    realTimeData: {},
                    hasCaptainRankInit: false,
                    captainRankVisible: '',
                    rankResultNo: '',
                    rankResultStr: '',
                    trendType: '',
                    differenceCompareToLastMonthNo: '',
                    differenceCompareToLastMonthStr: '',
                    rankTime: '',
                    prevGmvDiff: '',
                    gmv: '',
                    gmvNumber: '',
                    nextGmvDiff: '',
                    locationPrefix: '',
                    serverTime: '',
                    isLast2HoursOfThisMonth: '',
                    dataRankRulesVisible: false,
                    showAcgDataEntry: ''
                };
            },
            mixins: [t],
            externalClasses: [
                'ex-cls-search-class',
                'ex-cls-search-area-class',
                'ex-cls-search-icon-class',
                'ex-cls-search-input-class',
                'ex-cls-search-clear-btn-class',
                'ex-cls-search-btn-class'
            ],
            props: {
                showScrollPlaceholder: {
                    type: Boolean,
                    default: false
                },
                noBtn: {
                    type: Boolean,
                    default: false
                },
                inputClass: {
                    type: String,
                    default: ''
                },
                searchValue: {
                    type: String,
                    default: ''
                },
                placeholder: {
                    type: String,
                    default: ''
                },
                placeholderStyle: {
                    type: String,
                    default: ''
                },
                doesLiveSearch: {
                    type: Boolean,
                    default: false
                },
                onBlurSearch: {
                    type: Boolean,
                    default: true
                },
                cursorSpacing: {
                    type: Number,
                    default: 40
                },
                focus: {
                    type: Boolean,
                    default: false
                },
                isPlaceHolderAlignLeft: {
                    type: Boolean,
                    default: false
                },
                wordList: {
                    type: Array,
                    default: () => []
                }
            },
            methods: {
                getWordText(e) {
                    return 'string' == typeof e ? e : null == e ? void 0 : e.value;
                },

                changeIndex(e) {
                    if ('autoplay' === e.detail.source) {
                        this.setData({
                            current: e.detail.current,
                            scrollPlaceholder: this.getWordText(this.wordList[e.detail.current])
                        });
                    }
                },

                ignoreTap() {},

                handleBlur() {
                    this.setData(
                        {
                            focus: false
                        },
                        () => {
                            if (this.onBlurSearch) {
                                this.triggerSearch();
                            }
                        }
                    );
                    this.$emit('blur');
                },

                handleClear() {
                    this.$emit('input', {
                        detail: {
                            value: ''
                        }
                    });
                    this.setData(
                        {
                            inputValue: '',
                            focus: false
                        },
                        () => {
                            this.showScrollPlaceholder || this.triggerSearch();
                        }
                    );
                },

                handleFocus() {
                    this.setData({
                        focus: true
                    });
                    this.$emit('focus');
                },

                handleTap() {
                    this.setData({
                        focus: true
                    });
                },

                handleSearch() {
                    var { showScrollPlaceholder: e, inputValue: t, current: a, wordList: r } = this;
                    var l = {
                        focus: false
                    };
                    var s = e && '' === t;
                    if (s) {
                        l.inputValue = this.getWordText(r[a]);
                    }
                    this.setData(l, () => {
                        this.triggerSearch(s ? r[a] : null);
                    });
                },

                handleInput(e) {
                    var { value: t } = e.detail;
                    this.$emit('input', {
                        detail: {
                            value: t
                        }
                    });
                    this.setData(
                        {
                            inputValue: t
                        },
                        () => {
                            if (this.doesLiveSearch) {
                                this.triggerSearch();
                            }
                        }
                    );
                },

                triggerSearch: (0, e.bV)(function (e) {
                    var { inputValue: t = '' } = this;
                    var a = this.handleFixUnicode(t.trim());
                    this.$emit('onSearch', {
                        detail: {
                            value: a,
                            ext: e
                        }
                    });
                    this.setData({
                        inputValue: a
                    });
                })
            },
            created: function () {},
            watch: {
                searchValue: {
                    handler: function (e) {
                        this.setData({
                            inputValue: e
                        });
                    },

                    immediate: true
                },

                wordList: {
                    handler: function (e) {
                        if (this.showScrollPlaceholder) {
                            var t = e.map(this.getWordText);
                            this.setData({
                                scrollList: t,
                                scrollPlaceholder: t[0] || ''
                            });
                        }
                    },

                    immediate: true,
                    deep: true
                }
            }
        };
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/b4/k/b.js'
    }
);
require('./e/b4/k/b.js');
__wxRoute = 'packageMain/pages/personCenter/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMain/pages/personCenter/a/a.js';
define(
    'packageMain/pages/personCenter/a/a.js',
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

        var t = require('../../../../@babel/runtime/w');
        var e = require('../../../../@babel/runtime/a');
        var i = require('../../../../c');
        require('../../../../n/bh/a');
        var a = (0, i.b4)().windowWidth;
        (0, i.p)({
            b: [i.cd],

            p: {
                tabs: [4, []],
                groupFeedsFixedFilterVisible: [2, false],
                showCategory: [2, false],
                activeOpenedActivityTabType: [1, -122],
                openedActivityTabsConfigs: [4, []]
            },

            domInfo: {},

            d: {
                scrollLeft: 0,
                trackTabInfo: e(e(e(e(e({}, '-1', '7331318'), '1', '7331365'), '2', '7331412'), '3', '7331413'), '4', '7331414'),
                trackFixTabInfo: e(e(e({}, -122, '7331455'), -1, '7331456'), 3, '7331457')
            },

            ready() {
                this.getLeft();
            },

            m: {
                getLeft() {
                    uni.createSelectorQuery()
                        .in(this)
                        .selectAll('.tab-container')
                        .boundingClientRect((i) => {
                            if (i) {
                                i.map((i) => {
                                    var { width: a, left: s } = i;
                                    var n = i.dataset.value;
                                    this.domInfo = t(
                                        t({}, this.domInfo),
                                        {},
                                        e({}, n, {
                                            tabWidth: a,
                                            tabLeft: s
                                        })
                                    );
                                });
                            }
                        })
                        .exec();
                },
                nn(t) {
                    var { value: e } = (0, i.g)(t);
                    this.standardLogClick(t);
                    if (this.domInfo && this.domInfo[e]) {
                        var { tabWidth: s, tabLeft: n } = this.domInfo[e];
                        this.s({
                            scrollLeft: n + s / 2 - a / 2
                        });
                        this.t('onTabSelect', {
                            type: e
                        });
                    }
                },
                handleSwitchOpenedActivityTabs(t) {
                    var { type: e } = (0, i.g)(t);
                    var { openedActivityTabsConfigs: a = [] } = this;
                    this.standardLogClick(t);
                    a.forEach((t) => {
                        t.isActive = t.type === e;
                    });
                    var s = ((a || []).find((t) => t.isActive) || {}).type;
                    this.s({
                        openedActivityTabsConfigs: a
                    });
                    this.t('onTabSelect', {
                        openedActivityType: s
                    });
                    this.t('updateOpenedActivityTabsConfigs', {
                        type: s
                    });
                },
                changeTabType(t) {
                    this.nn({
                        currentTarget: {
                            dataset: {
                                value: t
                            }
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageMain/pages/personCenter/a/a.js'
    }
);
require('./packageMain/pages/personCenter/a/a.js');
__wxRoute = 'packageMain/pages/personCenter/d/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMain/pages/personCenter/d/b.js';
define(
    'packageMain/pages/personCenter/d/b.js',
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

        var e = require('../../../../c');
        (0, e.p)({
            b: [
                (0, e.b$)({
                    d: {
                        showFreeChargeEntry: false,
                        freeChargeInfo: {}
                    },
                    m: {
                        hm: (0, e._)(function () {
                            var that = this;
                            return (0, e.f)(
                                that
                                    .$baseRequest({
                                        url: '/api/ktt_gameplay/query/subsidy/rights/mission/v2',
                                        $e: true,
                                        $c: true,
                                        $s: true
                                    })
                                    .catch(e.e),
                                function (r) {
                                    if (r && r.result) {
                                        var { curMissionDigest: a, serverTimeTs: s, serverTime: i, isRisk: n } = r.result;
                                        var { curSalesAmount: u = 0, targetSalesAmount: m = 0, expiredAt: h = 0, missionStatus: o } = a || {};
                                        var l = Math.max(m - u, 0);
                                        var c = parseInt(String(h / 1000));
                                        var g = s - c;
                                        that.setData({
                                            showFreeChargeEntry: m > 0 && 3 !== o && !n,
                                            freeChargeInfo: {
                                                inDay: g > 0 && g < 86400000,
                                                serverTime: i,
                                                expiredAt: h,
                                                leftTimeStr: e.N.timeSpan(s, c),
                                                curSalesAmount: u,
                                                leftSaleAmount: l,
                                                targetSalesAmount: m,
                                                curSalesAmountYuan: e.N.price(u, 100),
                                                leftSaleAmountYuan: e.N.price(l, 100),
                                                targetSalesAmountYuan: e.N.price(m, 100)
                                            }
                                        });
                                    }
                                }
                            );
                        }),
                        hn() {
                            this.$click({
                                page_el_sn: 7797819
                            });
                            (0, e.T)({
                                pageName: 'ktt_free_charge'
                            });
                        },
                        ho() {
                            this.hm();
                        }
                    }
                })
            ],
            p: {},
            d: {
                showMergeRightsEntry: false,
                exclusiveGrowthBarWidth: 654
            },
            m: {
                initData: (0, e._)(function () {
                    return (0, e.a8)(Promise.all([this.hm()]));
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageMain/pages/personCenter/d/b.js'
    }
);
require('./packageMain/pages/personCenter/d/b.js');
__wxRoute = 'packageMain/pages/personCenter/e/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMain/pages/personCenter/e/a.js';
define(
    'packageMain/pages/personCenter/e/a.js',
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

        var e = require('../../../../c');
        (0, e.p)({
            p: {
                menuList: [4, []],
                welfareMenuList: [
                    4,
                    [],
                    function (e, t) {
                        if (e.length > 0 && e.length !== t.length) {
                            this.Ns();
                        }
                    }
                ],
                redPointMap: [3, {}],
                userStatisticData: [3, {}],
                isProxy: [2, false]
            },
            d: {
                CENTER_MENU_MOD_TYPE: e.iQ,
                ENTRANCE_MAP: e.iR,
                BADGE_TYPE: e.iS,
                welfareScrollProgress: 0,
                welfareScrollViewWidth: 0,
                GOODS_SQUARE_ID: 55,
                GOODS_SQUARE_SIMPLE_ID: 56,
                pickUpNumber: 0
            },
            observers: {
                'userStatisticData.centerMenuMod': function (t) {
                    if (t === e.iQ.CUSTOMER) {
                        this.qL();
                    }
                }
            },
            attached() {
                this.Nt = (0, e.t)(this.Nt, 200);
            },
            m: {
                qL: (0, e._)(function () {
                    var that = this;
                    return (0, e.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_order/customer/query/order_number',
                                $c: true,
                                data: {
                                    page_size: 1,
                                    page_number: 1,
                                    logistics_status: 1
                                }
                            })
                            .catch(e.e),
                        function (e) {
                            if (null == e ? void 0 : e.result) {
                                var { orderNumber: r } = e.result;
                                that.s({
                                    pickUpNumber: r
                                });
                            }
                        }
                    );
                }),
                switchMenuMode() {
                    this.t('switchMenuMode');
                },
                Nr(t) {
                    var { menuId: r } = (0, e.g)(t);
                    this.t('itemClick', {
                        menuId: r,
                        userNo: this.userStatisticData.userNo
                    });
                },
                Ns: (0, e._)(function () {
                    var that = this;
                    if (!(that.welfareScrollViewWidth > 0)) {
                        return (0, e.f)(
                            (0, e.eW)({
                                $this: that,
                                selector: '.scroll-container',
                                field: 'width'
                            }),
                            function (e) {
                                if (e) {
                                    that.s({
                                        welfareScrollViewWidth: e
                                    });
                                }
                            }
                        );
                    }
                }),
                Nt(t) {
                    var { scrollLeft: r, scrollWidth: i } = (0, e.g)(t);
                    var { welfareScrollViewWidth: s } = this;
                    this.s({
                        welfareScrollProgress: Math.max(Math.min((100 * r) / (i - s), 100), 0)
                    });
                },
                Nu() {
                    this.s({
                        welfareScrollProgress: 0
                    });
                },
                Nv() {
                    this.s({
                        welfareScrollProgress: 100
                    });
                },
                Nw() {
                    this.$click({
                        page_el_sn: 10324303
                    });
                    e.J.trigger(144, {
                        pageType: 'c',
                        pageTab: e.e5.PICK_UP
                    });
                    (0, e.dz)({
                        url: e.L.complexOrderList
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageMain/pages/personCenter/e/a.js'
    }
);
require('./packageMain/pages/personCenter/e/a.js');
__wxRoute = 'packageMain/pages/personCenter/f/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMain/pages/personCenter/f/a.js';
define(
    'packageMain/pages/personCenter/f/a.js',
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

        var e = require('../../../../c');
        (0, e.p)({
            externalClasses: ['external-class'],

            p: {
                searchType: [1, e.j3.group],
                searchValue: [0, ''],
                smallSize: [2, false]
            },

            d: {
                SEARCH_TYPE: e.j3,
                searchType: e.j3.group,
                showPopover: false
            },

            attached() {},

            m: {
                Nx() {
                    this.s({
                        showPopover: false
                    });
                },
                Ny() {
                    this.s({
                        showPopover: true
                    });
                },
                doNothing() {},
                handleSearch(s) {
                    var { value: a = '' } = (0, e.g)(s);
                    this.t('onSearch', {
                        value: a
                    });
                },
                Nz(s) {
                    var { type: a } = (0, e.g)(s);
                    this.Nx();
                    this.t('changeType', {
                        type: a
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageMain/pages/personCenter/f/a.js'
    }
);
require('./packageMain/pages/personCenter/f/a.js');
__wxRoute = 'packageMain/pages/personCenter/personCenter';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMain/pages/personCenter/personCenter.js';
define(
    'packageMain/pages/personCenter/personCenter.js',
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
        exports.PAGE_LOCATION_SCENE = void 0;
        var e = require('../../../@babel/runtime/a');
        var t = require('../../../@babel/runtime/w');
        var i = require('../../../c');
        require('../../../n/bh/a');
        var a = {
            url: '/api/ktt_group/activity/group/real_delete',
            $s: true
        };
        var r = {
            url: '/api/ktt/business/follower/admin/proxy',
            method: 'GET'
        };
        var s = {
            url: '/api/ktt_group/activity/tab/query',
            $c: true,
            $e: true
        };
        var n = {
            url: '/api/ktt/papeete/personal/real_data',
            method: 'GET',
            $c: true
        };
        var o = {
            url: '/api/ktt/papeete/personal/acg_real_data',
            $c: true
        };
        var c = {
            url: '/api/ktt_gateway/user/personal/rank_monitor',
            $c: true,
            $s: true
        };
        function l(e) {
            if (void 0 === e) {
                e = {};
            }
            return ((null == this ? void 0 : this.$baseRequest) || i.b)(
                t(
                    {
                        url: '/api/ktt_gateway/personal_center/menu/query_menu_info/v2',
                        convertRequestToSnake: true,
                        convertToCamel: true,
                        noErrorToast: true
                    },
                    e
                )
            );
        }
        var h = (0, i.b$)({
            b: [i.x, i.ic, i.cc],
            d: {
                userStatisticData: {},
                menuList: [],
                welfareMenuList: [],
                hasHelpSellActEnter: false,
                hasTodayStarActEnter: false,
                hasHelpSellManager: false,
                hasOfficeGoodsLibrary: false,
                hasDataCenterEntry: false,
                redPointMap: {}
            },
            m: {
                g3: (0, i._)(function () {
                    var that = this;
                    var t = i.iW;
                    var a = [];
                    return (0, i.n)(
                        (0, i.o)(function () {
                            var { centerMenuMod: r } = that.userStatisticData || {};
                            var s = r === i.iQ.CAPTAIN ? i.iT.CAPTAIN : i.iT.CUSTOMER;
                            return (0, i.f)(
                                l.call(that, {
                                    data: {
                                        displayType: s
                                    }
                                }),
                                function (e) {
                                    var r = (0, i.k)(e, 'result.menuList') || [];
                                    a = (0, i.k)(e, 'result.welfareMenuList') || [];
                                    if (r.length > 0) {
                                        t = r;
                                    }
                                }
                            );
                        }, i.q),
                        function () {
                            var r = t.concat(a);
                            var s = r.some((e) => 16 === e.menuId && e.showAsTopBanner);
                            var n = r.some((e) => 52 === e.menuId && e.showAsTopBanner);
                            var o = r.some((e) => 7 === e.menuId && e.showAsTopBanner);
                            var c = r.some((e) => 2 === e.menuId && e.showAsTopBanner);
                            var l = r.find((e) => 54 === e.menuId && e.showAsTopBanner);
                            if (t.length > 0) {
                                var h = t.filter((e) => !e.showAsTopBanner && i.iR[e.menuId]);
                                var u = a.filter((e) => !e.showAsTopBanner && i.iR[e.menuId]);
                                that.s({
                                    menuList: h,
                                    welfareMenuList: u,
                                    hasHelpSellActEnter: s,
                                    hasTodayStarActEnter: n,
                                    hasHelpSellManager: o,
                                    hasOfficeGoodsLibrary: c,
                                    hasDataCenterEntry: !!l
                                });
                                var p = h.concat(u);
                                if (l) {
                                    p.push(l);
                                }
                                that.g4(p);
                            }
                        }
                    );
                }),
                g4: (0, i._)(function (e) {
                    if (void 0 === e) {
                        e = [];
                    }
                    var that = this;
                    e = e.map((e) => t(t({}, i.iR[e.menuId]), e));
                    return (0, i.f)(that.gP((0, i.iU)(e)), function (e) {
                        that.s({
                            redPointMap: e
                        });
                    });
                }),
                g5() {},
                g6() {},
                g7(e) {
                    var { operateObj: t } = (0, i.g)(e);
                    var a = t.menuId;
                    var { elsn: r } = (null == i.iR ? void 0 : i.iR[a]) || {};
                    if (r) {
                        this.$impr({
                            page_el_sn: r
                        });
                    }
                },
                g8(e) {
                    var a;
                    var { menuId: r } = (0, i.g)(e);
                    var { menuList: s } = this;
                    var n = s.findIndex((e) => '' + e.menuId == '' + r);
                    var o = n < 0 ? i.iR[r] : s[n];
                    if (o) {
                        this._onClickOperateItem(o);
                        var { userNo: c } = (0, i.g)(e);
                        var l = o.menuId;
                        if (12 === i.iR[l].menuId) {
                            c = this.$gray.kttOfficalCustomerServiceUserNo;
                        }
                        ((null === (a = i.iR[l]) || void 0 === a ? void 0 : a.actions) || []).reduce((e, a) => {
                            if (!e) {
                                return false;
                            }
                            switch (a.type) {
                                case i.iV.MINI:
                                case i.iV.H5:
                                    if (/^https?:\/\//.test(o.jumpUrl)) {
                                        var r = (0, i.bB)(o.jumpUrl);
                                        if (r.ktt_alias) {
                                            var s = r.ktt_alias;
                                            if ('ktt_learning_center' === s) {
                                                this.$addNextShowCallback(() => {
                                                    this._overWriteGetPersonData();
                                                });
                                            }
                                            delete r.ktt_alias;
                                            (0, i.T)({
                                                pageName: s,
                                                params: r
                                            });
                                            return true;
                                        }
                                        (0, i.T)({
                                            pageName: a.pageName
                                        });
                                    } else if (a.pageName) {
                                        if ('ktt-fe-node' === a.project) {
                                            var n = t({}, a.params || {});
                                            if (a.withCenterMenuMod) {
                                                var { userStatisticData: { centerMenuMod: h } = {} } = this;
                                                n.center_menu_mod = h;
                                            }
                                            (0, i.fL)(a.pageName, n);
                                        } else {
                                            (0, i.T)({
                                                pageName: a.pageName
                                            });
                                        }
                                    } else {
                                        var u = t(
                                            t({}, a.params),
                                            {},
                                            {
                                                userNo: c
                                            }
                                        );
                                        if (27 === l) {
                                            i.J.trigger(144, {
                                                pageType: 'c'
                                            });
                                        }
                                        if (13 === l) {
                                            var { centerMenuMod: p } = this.userStatisticData || {};
                                            Object.assign(u, {
                                                center_menu_mod: p
                                            });
                                        }
                                        (0, i.O)({
                                            url: o.jumpUrl || a.jumpUrl,
                                            params: u
                                        });
                                    }
                                    break;
                                case i.iV.PERM:
                                    if (!this.checkPerm(a.code)) {
                                        return false;
                                    }
                                    break;
                                case i.iV.READ_FILE:
                                    (0, i.eA)(o.jumpUrl || a.jumpUrl);
                            }
                            return true;
                        }, true);
                    }
                },
                _onClickOperateItem(e) {
                    this._g9(e);
                    this.gQ(e.menuId);
                },
                _g9(e) {
                    var t;
                    if (void 0 === e) {
                        e = {};
                    }
                    var a = e.menuId;
                    var { elsn: r } = i.iR[a] || {};
                    if (r) {
                        if (10 === a) {
                            var s = !!(null === (t = null == e ? void 0 : e.icon) || void 0 === t ? void 0 : t.match(/.gif$/));
                            this.$click({
                                page_el_sn: r,
                                extParams: {
                                    state_id: s ? 2 : 1
                                }
                            });
                        } else {
                            this.$click({
                                page_el_sn: r
                            });
                        }
                    }
                },
                _overWriteGetPersonData() {}
            }
        });
        var u = '创建专题团(批量分享)';
        var p = '批量生成团购链接';
        var d = '管理库存不足团购';
        var v = (0, i.b$)({
            d: t(
                {},
                {
                    openedActivityTabsConfigs: (0, i.dB)(i.fU),
                    editOptions: [
                        {
                            title: '管理置顶团购',
                            key: 1
                        },
                        {
                            title: d,
                            key: 6,
                            dotTip: '新'
                        },
                        {
                            title: u,
                            key: 2
                        },
                        {
                            title: '批量编辑',
                            key: 3
                        },
                        {
                            title: p,
                            key: 4
                        },
                        {
                            title: '前往回收站',
                            key: 5
                        }
                    ]
                }
            ),
            m: t(
                {},
                {
                    handleEnterFeedsEdit() {
                        var { activityTabType: e } = this;
                        var t = (this.getActiveActivityTab && this.getActiveActivityTab().tabName) || '';
                        this.$addNextShowCallback(() => {
                            if (this.initRelease) {
                                this.initRelease();
                            }
                        });
                        (0, i.O)({
                            url: i.L.batchEditCenterActivity,
                            params: {
                                activity_tab_type: e,
                                active_activity_tab_name: t
                            }
                        });
                    },
                    g_() {
                        this.$click({
                            page_el_sn: 7025417
                        });
                        (0, i.O)({
                            url: i.L.topicActivitySelect,
                            params: {
                                fromPersonCenter: '1'
                            }
                        });
                    },
                    updateOpenedActivityTabsConfigs(e) {
                        var { type: t } = (0, i.g)(e);
                        var { openedActivityTabsConfigs: a = [] } = this;
                        a.forEach((e) => {
                            e.isActive = e.type === t;
                        });
                        this.setData({
                            openedActivityTabsConfigs: a
                        });
                    },
                    ha() {
                        this.$click({
                            page_el_sn: 7025685
                        });
                        this.$impr({
                            page_el_sn: 7025417
                        });
                        this._onClickOperateItem({
                            menuId: i.iB.SEARCH_BAR_MENU_ICON
                        });
                        this.hb();
                    },
                    hb() {
                        this.editOptionsPanelHasImpred ||
                            (this.$impr({
                                page_el_sn: 5591660
                            }),
                            (this.editOptionsPanelHasImpred = true));
                        this.setData({
                            editOptionsPanelVisible: true
                        });
                    },
                    hc() {
                        this.setData({
                            editOptionsPanelVisible: false
                        });
                    },
                    hd(e) {
                        var { type: t } = (0, i.g)(e);
                        switch (t) {
                            case u:
                                this.g_();
                                break;
                            case '批量编辑':
                                this.$click({
                                    page_el_sn: 5591653
                                });
                                this.handleEnterFeedsEdit();
                                break;
                            case '管理置顶团购':
                                this.$eventChannel.onceOnShow(321, () => {
                                    if (this.afterTopOperation) {
                                        this.afterTopOperation(1, 1);
                                    }
                                });
                                (0, i.O)({
                                    url: i.L.groupOrderAdjust
                                });
                                break;
                            case '前往回收站':
                                this.$click({
                                    page_el_sn: 5591660
                                });
                                (0, i.O)({
                                    url: i.L.recycleBin
                                });
                                break;
                            case p:
                                (0, i.O)({
                                    url: i.L.batchPersonCenterActivity
                                });
                                break;
                            case d:
                                (0, i.O)({
                                    url: i.L.manageStockActivity
                                });
                        }
                    }
                }
            )
        });
        var f = {
            panelBlock: '5890796',
            textarea: '5890804',
            options: '5890803',
            submitBtn: '5890798'
        };
        var m = (0, i.b$)({
            b: [i.cD],
            d: {
                commentTrackingData: f,
                showCommentPanel: false,
                activeCommentConfig: {},
                wxIfQuickCommentPanel: true
            },
            m: {
                showQuickCommentPanel(e) {
                    var { supplyUserNo: t, activityNo: a, parentSupplyActivityNo: r, index: s } = (0, i.g)(e);
                    this.s({
                        activeCommentConfig: {
                            supplyUserNo: t,
                            activityNo: a,
                            supplyActivityNo: r,
                            index: s
                        }
                    });
                    this.checkAndRetry(i.al.quickCommentPanel, {
                        wxIf: 'wxIfQuickCommentPanel',
                        showLoading: true,
                        showError: true,
                        success: () => {
                            this.s({
                                showCommentPanel: true
                            });
                        }
                    });
                    this.$impr({
                        page_el_sn: f.panelBlock
                    });
                },
                hideQuickCommentPanel() {
                    this.s({
                        showCommentPanel: false
                    });
                },
                handleQuickCommentSucceed() {
                    var {
                        activeCommentConfig: { index: t }
                    } = this;
                    this.s(e({}, 'releaseList[' + t + '].commented', true));
                    this.hideQuickCommentPanel();
                }
            }
        });
        var _ = 'MM/dd hh:mm';
        var g = (0, i.b$)({
            d: t(
                {},
                {
                    RANK_TREND: i.gG,
                    rankTime: i.N.formatTime(Date.now(), _),
                    showAcgDataEntry: false,
                    acgRealTimeData: {
                        amountYuan: 0,
                        orderUserCnt: 0,
                        orderCnt: 0
                    }
                }
            ),
            m: t(
                {},
                {
                    he: (0, i._)(function () {
                        var that = this;
                        that.$click({
                            page_el_sn: 5085003
                        });
                        return (0, i.D)(function () {
                            return that.viewCaptainRank
                                ? (0, i.f)(Promise.all([that.hg(), that.hf()]), function (t) {
                                      if (t.every((e) => e)) {
                                          that.$showToast({
                                              title: '更新成功'
                                          });
                                      }
                                  })
                                : (0, i.f)(that.hf(), function (t) {
                                      if (t) {
                                          that.$showToast({
                                              title: '更新成功'
                                          });
                                      }
                                  });
                        });
                    }),
                    hf: (0, i._)(function () {
                        var e = false;
                        var that = this;
                        var { showAcgDataEntry: a } = that;
                        return (0, i.d)(
                            function () {
                                return a
                                    ? (0, i.f)(that.$baseRequest(o).catch(i.e), function (a) {
                                          if (a && a.result) {
                                              var { amount: r = 0, orderUserCnt: s = 0, orderCnt: n = 0 } = a.result;
                                              that.setData({
                                                  acgRealTimeData: {
                                                      amountYuan: i.N.price(r, 100),
                                                      orderUserCnt: s,
                                                      orderCnt: n
                                                  }
                                              });
                                          } else {
                                              e = true;
                                          }
                                      })
                                    : (0, i.f)(that.$baseRequest(n).catch(i.e), function (a) {
                                          if (a) {
                                              var { amount: r = 0, orderUserCnt: s = 0, orderCnt: n = 0 } = a;
                                              that.setData({
                                                  realTimeData: {
                                                      amountYuan: i.N.price(r, 100),
                                                      orderUserCnt: s,
                                                      orderCnt: n
                                                  }
                                              });
                                          } else {
                                              e = true;
                                          }
                                      });
                            },
                            function (t) {
                                return !e || t;
                            }
                        );
                    }),
                    hg: (0, i._)(function () {
                        var e;
                        var a;
                        var that = this;
                        return (0, i.f)(
                            that
                                .$baseRequest(
                                    t(
                                        t({}, c),
                                        {},
                                        {
                                            data: {}
                                        }
                                    )
                                )
                                .catch(i.e),
                            function (t) {
                                if (t && t.success) {
                                    var s = t.result || {};
                                    var { rankResultStr: n = '', differenceCompareToLastMonthStr: o = '' } = s;
                                    var c = n;
                                    var l = '';
                                    var h = o;
                                    var u = '';
                                    var p = new RegExp(/万\+/, 'g');
                                    if (p.test(n)) {
                                        c = n.replace(p, '');
                                        l = (null === (e = n.match(p)) || void 0 === e ? void 0 : e.join('')) || '';
                                    }
                                    if (p.test(o)) {
                                        h = o.replace(p, '');
                                        u = (null === (a = o.match(p)) || void 0 === a ? void 0 : a.join('')) || '';
                                    }
                                    var d = (0, i.gI)(s.serverTime, 0).getTime() - 7200000;
                                    that.setData({
                                        hasCaptainRankInit: true,
                                        captainRankVisible: s.showRank || false,
                                        rankResultNo: c,
                                        rankResultStr: l,
                                        trendType: s.trendType || null,
                                        differenceCompareToLastMonthNo: h,
                                        differenceCompareToLastMonthStr: u,
                                        rankTime: i.N.formatTime(s.serverTime || Date.now(), _),
                                        prevGmvDiff: s.prevGmvDiff || '',
                                        gmv: s.gmv || '',
                                        gmvNumber: parseFloat(String(s.gmv)) || 0,
                                        nextGmvDiff: s.nextGmvDiff || '',
                                        locationPrefix: s.locationPrefix || '',
                                        serverTime: s.serverTime || 0,
                                        isLast2HoursOfThisMonth: !s.serverTime || s.serverTime >= d
                                    });
                                    return true;
                                }
                            }
                        );
                    }),
                    hh() {
                        this.$impr({
                            page_el_sn: 4590213
                        });
                    },
                    hi() {
                        this.$impr({
                            page_el_sn: 5085000
                        });
                    },
                    hj() {
                        this.$click({
                            page_el_sn: 5264471
                        });
                        this.setData({
                            dataRankRulesVisible: true
                        });
                    },
                    hk() {
                        this.setData({
                            dataRankRulesVisible: false
                        });
                    },
                    hl() {
                        this.setData({
                            showAcgDataEntry: !this.showAcgDataEntry
                        });
                        this.hf();
                    }
                }
            )
        });
        var y = (0, i.b$)({
            b: [
                (0, i.bI)({
                    mapState: {
                        userInfo: i.bL,
                        proxyUserInfo: i.iX
                    }
                })
            ],
            options: {
                pureDataPattern: /^(userInfo|proxyUserInfo)$/
            },
            observers: {
                'userInfo, proxyUserInfo': function () {
                    this.effect(...arguments);
                }
            },
            p: {},
            m: {
                effect: (0, i.t)(function (e, a) {
                    if (a || e) {
                        var r = !(0, i.k)(a, 'userNo');
                        var s = (0, i.k)(a, 'avatar') || (0, i.k)(e, 'avatar');
                        var n = (0, i.k)(a, 'nickName') || (0, i.k)(e, 'nickName');
                        var o = {
                            userStatisticData: t(
                                t({}, this.userStatisticData),
                                {},
                                {
                                    avatar: s,
                                    nickName: n
                                }
                            ),
                            isMySelf: r
                        };
                        this.s(o);
                    }
                })
            }
        });
        var T = (0, i.u)('wx/ecb7.jpeg');
        var k = (exports.PAGE_LOCATION_SCENE = {
            UNKNOWN: 0,
            PERSONAL_CENTER_UPSIDE: 1,
            PERSONAL_CENTER_DOWNSIDE: 2
        });
        (0, i.f_)({
            MAIN_TAB: true,
            withTicket: true,
            pageProperties: i.bD,
            behaviors: [
                (0, i.bI)({
                    mapState: {
                        starLeaderActivityInfo: i.hO
                    }
                }),
                y,
                i.gM,
                i.fT,
                i.iY,
                i.cj,
                i.eg,
                i.ic,
                h,
                i.c1,
                i.Z,
                v,
                m,
                i.g8,
                i.iz,
                i.iZ,
                g,
                i.hN,
                i.cd,
                i.i_,
                i.h2,
                i.a4,
                i.hT,
                i.eb,
                i.iM,
                i.i$,
                i.cD,
                i.j0,
                i.ge
            ],
            initProperties: {
                getPersonDataError: false,
                pageNumber: 1,
                requestChannel: 1,
                showGuideShareTips: true,
                scene: '',
                avatarTapCnt: 0,
                navigatingBackdoor: false,
                limitedRightComponent: void 0,
                searchStickyObserverCancel: void 0,
                currentProxyUserNo: '',
                lastCacheTimestamp: 0,
                scrollTimer: 0,
                isFirstLoad: true,
                showProxyPanelLock: false
            },
            observers: {
                activityBanners: function (e) {
                    var t = (e) => Number(e.pageLocationScene) === k.PERSONAL_CENTER_UPSIDE;
                    var i = (null == e ? void 0 : e.filter((e) => t(e))) || [];
                    var a = (null == e ? void 0 : e.filter((e) => !t(e))) || [];
                    this.s({
                        topBanners: i,
                        bottomBanners: a
                    });
                }
            },
            data: {
                topBanners: [],
                bottomBanners: [],
                wxIfProxySwitchPanel: true,
                CENTER_MENU_MOD_TYPE: i.iQ,
                USER_ROLE_TYPE: i.j1,
                OPENED_ACTIVITY_TYPE: {
                    ALL: -122
                },
                ACTION_PROP: i.bJ,
                ENTRANCE_MAP: i.iR,
                ENTRANCE_ID: {
                    HELP_SELL_MANAGE: 7
                },
                BADGE_ID: i.iB,
                DEFAULT_GOODS_IMG: T,
                BADGE_TYPE: i.iS,
                DEFAULT_CATEGORY: '全部分类',
                NEW_USER_TYPE: i.iN,
                showShareImage: false,
                LEVEL_TO_ARROW: i.hP,
                showKouBei: false,
                kouBeiLevel: 0,
                KOUBEI_LEVEL_IMG: i.j2,
                activityTabType: -1,
                openedActivityType: -122,
                ActivityStatus: i.M,
                shareTrackingInfo: {
                    poster: 3137838,
                    share: 3137837
                },
                totalFeedsCount: 0,
                releaseList: [],
                hasMore: true,
                isFinishLoading: false,
                isStrictCaptain: false,
                isAcgCapt: false,
                proxyList: [],
                showProxyListPanel: false,
                userStatisticData: {},
                lookMore: true,
                isLoading: false,
                shareParams: {},
                showShare: false,
                shareRelateInfo: {},
                followingCount: 0,
                trackingExtParams: {
                    kouBeiLock: {
                        is_unlock: false
                    },
                    kouBeiUnLock: {
                        is_unlock: true
                    }
                },
                feedTrackingData: {
                    feedCard: '5890778',
                    moreBtn: '5890781',
                    shareBtn: '5890780',
                    commentBtn: '5890779',
                    batchShareCheckbox: '7025693'
                },
                searchValue: '',
                searchType: i.j3.group,
                SEARCH_TYPE: i.j3,
                $gray: {
                    kttOfficalCustomerServiceUserNo: '',
                    canShowBackdoor: false,
                    dcRedPacket: false
                },
                canShowVip: false,
                activityTabList: [],
                showSubsidyTag: false,
                showSubsidyInfo: false,
                displaySubsidy: false,
                subsidyInfo: {},
                showReceiveSubsidyDlg: false,
                isMySelf: true,
                hasGrowthBenefitEntry: false,
                viewGroupbalance: true,
                viewMembers: true,
                viewKttRedpacket: true,
                viewShopManagement: true,
                SHOP_OPEN_STATUS: {
                    BAN: 0,
                    CAN: 1,
                    HAS: 2
                },
                showSubscribeDialog: false,
                pageSn: i.bD.page_sn,
                showScrollToTop: false,
                operateActivityPublicNumber: t(
                    t({}, i.bJ.OPERATE_ACTIVITY),
                    {},
                    {
                        id: 4383459
                    }
                ),
                growthBenefitRedpacketAmount: '',
                hasFeePrivilege: false,
                groupFeedsFixedFilterVisible: false,
                realTimeData: {
                    amountYuan: 0,
                    orderUserCnt: 0,
                    orderCnt: 0
                },
                freqShowStore: {
                    personCenterCollectTip: false
                },
                FREQUENCY_SHOW_KEY: {
                    personCenterCollectTip: 'personCenterCollectTip'
                },
                searchStickied: false,
                isLoadCanHelpSell: true,
                commentableIndex: -1,
                captainRankVisible: false,
                viewCaptainRank: false,
                trendType: null,
                prevGmvDiff: '',
                gmv: '',
                gmvNumber: 0,
                nextGmvDiff: '',
                locationPrefix: '',
                showReceiveRightsDialog: false,
                currentUnreceiveType: -1,
                nextLevelGmvDiff: 0,
                hadLockRights: false,
                isCurCoursePrizeMemeber: false,
                personInfoLoading: false,
                newComerTracking: {
                    identitySelectPanel: 7067608,
                    newcomerBenefitBar: 7067652
                },
                selectedItem: null,
                isProxy: false,
                needAuthPhoneBeforeFinance: false,
                canHelpSellList: [],
                helpSellSwiperList: [],
                swiperTimer: 0,
                hasCaptainRankInit: false,
                hasViewCaptainRankInit: false,
                showSkeletonImg: false,
                markGroupNum: 0,
                markGroupImageList: [],
                swiperTimes: 0,
                showHSProtocolTip: false,
                showRiskCaptainTip: false,
                showCaptainApplyMaterial: false,
                newGoodsIds: i.h6,
                showAdvisorQrcodeModal: false,
                advisorQrcodeUrl: '',
                hideSide: false,
                questionList: [],
                showQuestionModal: false,
                showQuestionnaireIcon: false,
                showRealNameTip: false,
                showRefuseLicenseTips: false,
                showUploadLicenseTips: false,
                banActivityTips: ''
            },
            methods: {
                MA() {
                    return this._overWriteGetPersonData().then(() =>
                        this.g3().then(() => {
                            this.s({
                                personInfoLoading: false
                            });
                        })
                    );
                },
                onSignIn: (0, i._)(function () {
                    var that = this;
                    if (that.$hasSignInTrigger) {
                        that.e({
                            title: '信息更新中'
                        });
                    }
                    that.getLocalCacheData();
                    that.s({
                        isProxy: !!that.$getCurrentProxyUserNo()
                    });
                    return (0, i.f)(that.MG(), function () {
                        that.MA();
                        that.pageNumber = 1;
                        that.loadRelease();
                        that.MB()
                            .then(() => {
                                that.MS();
                            })
                            .catch(() => {
                                that.MS();
                            });
                        that.MT();
                        that.EV();
                        that.Nh();
                        that.hf();
                        that.hg();
                        (0, i.g2)();
                        that.queryGrowthBenefit();
                        that.zD();
                        that.g5();
                        that.queryTips();
                        that.queryActivityBanner();
                        that.loadOwnerOpenedActivityType();
                        that.queryMyAdminPerm(false, that.updateAdminPermView.bind(that));
                        if ('true' === that.$query.postion_to_activity_list) {
                            setTimeout(() => {
                                that.MW();
                            }, 600);
                        }
                        that.M2(true);
                        that.f();
                        that.M7();
                        that.checkFrequencyShow();
                        that.Nc();
                        that.M3();
                        that.m3();
                        that.initGetHotSellFeedsData();
                        that.vK();
                    });
                }),
                onSign() {
                    this.syncUserInfo = (0, i.bM)(this.syncUserInfo);
                    this.Ay = (0, i.t)(this.Ay);
                    this.MX = (0, i.bV)(this.MX, 100);
                    var e = this.$query.force_proxy_no;
                    if (e && this.isFirstLoad) {
                        this.isFirstLoad = false;
                        return void this.p(e);
                    }
                    this.bD({
                        fontSize: 24,
                        maxWidth: 610
                    });
                    this.MC();
                },
                MB() {
                    var that = this;
                    return this.$baseRequest({
                        url: '/api/ktt_group/activity/top_activity_limit_pop_up_info',
                        $c: true
                    }).then(
                        (0, i._)(function (t) {
                            var {
                                result: { needsPopUp: a, popUpContent: r }
                            } = t;
                            return (0, i.D)(function () {
                                if (a) {
                                    return (0, i.f)(
                                        that.$showModal({
                                            content: r,
                                            showCancel: false,
                                            confirmText: '我知道了'
                                        }),
                                        function (t) {
                                            if (t && t.confirm) {
                                                that.$baseRequest({
                                                    url: '/api/ktt_group/activity/top_activity_limit_pop_up_confirm'
                                                });
                                            }
                                        }
                                    );
                                }
                            });
                        })
                    );
                },
                updateAdminPermView() {
                    this.s({
                        viewGroupbalance: this.checkPerm('view_groupbalance', false),
                        viewMembers: this.checkPerm('view_members', false),
                        viewKttRedpacket: this.checkPerm('ktt_redpacket', false),
                        viewShopManagement: this.checkPerm('shop_management', false),
                        viewCaptainRank: !this.$getCurrentProxyUserNo() || !this.checkPerm('hidden_personal_rank_data', false, true),
                        hasViewCaptainRankInit: true,
                        viewSupplyInfo: this.checkPerm('jump_supply_act_in_act', false)
                    });
                    this.an();
                },
                MC: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(that.h(), function (t) {
                        var { isStrictCaptain: i = false, isAcgCapt: a = false } = t;
                        var r = !!a;
                        that.s({
                            isStrictCaptain: i,
                            isAcgCapt: a,
                            showAcgDataEntry: r
                        });
                        if (r) {
                            that.hf();
                        }
                    });
                }),
                queryTips: (0, i._)(function () {
                    var that = this;
                    return (0, i.G)(
                        (0, i.o)(function () {
                            return (0, i.f)(
                                that.$baseRequest(
                                    t(
                                        t({}, i.gJ),
                                        {},
                                        {
                                            data: {
                                                page_id: that.pageProperties.page_sn + ''
                                            }
                                        }
                                    )
                                ),
                                function (t) {
                                    var i = false;
                                    var a = false;
                                    var r = false;
                                    var s = false;
                                    var n = false;
                                    var o = '';
                                    var { tipsVos: c = [] } = t || {};
                                    var l = [];
                                    (c || []).forEach((e) => {
                                        var { tipsType: t, content: c } = e;
                                        9 === t
                                            ? (i = true)
                                            : 67 === t
                                            ? (a = true)
                                            : 69 === t
                                            ? (r = true)
                                            : 70 === t
                                            ? (n = true)
                                            : 71 === t
                                            ? (s = true)
                                            : 17 === t
                                            ? (o = c)
                                            : l.push(e);
                                    });
                                    that.s({
                                        tipsVos: that.bF(l, 'tipsType'),
                                        showRiskCaptainTip: i,
                                        showCaptainApplyMaterial: a,
                                        showRealNameTip: r,
                                        showUploadLicenseTips: n,
                                        showRefuseLicenseTips: s,
                                        banActivityTips: o
                                    });
                                }
                            );
                        }, i.q)
                    );
                }),
                onShow() {
                    var e;
                    this.s({
                        pageHide: false
                    });
                    this.$hasShow ||
                        this.checkShowProfileDialog({
                            profileScene: 'personCenterOnShow'
                        });
                    (0, i.g3)(false);
                    null === (e = this.updateStoreRedPoint) || void 0 === e || e.call(this);
                    if (this.hasShow) {
                        this.loadUnhandledMsg();
                        this.EV();
                        this.g6();
                        this.getPersonDataError ? this.MA() : this.g3();
                        this.queryMyAdminPerm(true, this.updateAdminPermView.bind(this));
                        this.hg();
                        this.M7();
                        this.Nc();
                        this.checkSettingBackCaptainSubscribe();
                    }
                },
                onHide() {
                    this.s({
                        pageHide: true
                    });
                    this.Ne();
                },
                MD() {},
                onUnload() {
                    i.J.cancel(122);
                    i.J.cancel('showOrHideActivity');
                    i.J.cancel('deleteActivity');
                    if (this.MD) {
                        this.MD();
                    }
                    if (this.searchStickyObserverCancel) {
                        this.searchStickyObserverCancel();
                    }
                    this.Ne();
                },
                syncUserInfo: (0, i._)(function () {
                    this.$click({
                        page_el_sn: 4676643
                    });
                    return (0, i.f)(
                        this.checkShowProfileDialog({
                            profileScene: 'personCenterSync',
                            notCheckNew: true
                        }),
                        function (e) {
                            2 === e
                                ? (0, i.h)({
                                      title: '系统维护中'
                                  })
                                : 3 === e &&
                                  (0, i.h)({
                                      title: '请升级微信版本'
                                  });
                        }
                    );
                }),
                loadUnhandledMsg() {
                    var {
                        userStatisticData: { userNo: e = '' }
                    } = this;
                    if (e) {
                        (0, i.i7)(e);
                    }
                },
                zD() {
                    this.MD = i.J.listen(159, this._overWriteGetPersonData.bind(this));
                    this.MF();
                    this.LM();
                    this.ME();
                },
                LM() {
                    i.J.listen('deleteActivity', (e) => {
                        this.s({
                            releaseList: (this.releaseList || []).filter((t) => t.collectionActivityNo !== e)
                        });
                    });
                },
                ME() {
                    i.J.listen('showOrHideActivity', (e) => {
                        var { activityNo: t, isShow: i } = e;
                        return this.queryFeedsActivityLabel(t, {
                            isShow: i
                        });
                    });
                },
                MF() {
                    var that = this;
                    i.J.cancel(122);
                    i.J.listen(
                        122,
                        (0, i._)(function (a) {
                            var { collectionActivityNo: r } = a;
                            return (0, i.f)(
                                (0, i.gQ)({
                                    data: {
                                        activityNo: r
                                    }
                                }).catch(() => ({
                                    result: []
                                })),
                                function (a) {
                                    var { result: s = [] } = a;
                                    var {
                                        isShow: n = false,
                                        isShare: o = false,
                                        goodsMinPrice: c = 0,
                                        goodsMaxPrice: l = 0,
                                        title: h = '',
                                        displayImageList: u = [],
                                        createdAt: p,
                                        informType: d = i.gU.INFORM_ALL
                                    } = s[0] || {};
                                    var v = i.N.price(Math.min(c), 100);
                                    var f = i.N.price(Math.max(l), 100);
                                    var m = v === f;
                                    var _ = m ? v : v + '-' + f;
                                    var { releaseList: g } = that;
                                    var y = g.findIndex((e) => e.collectionActivityNo === r);
                                    var T = (0, i.hc)(p || '');
                                    if (y >= 0) {
                                        var k = 'releaseList[' + y + '].';
                                        that.s(
                                            e(
                                                e(
                                                    e(
                                                        e(
                                                            e(
                                                                e(e(e({}, k + '.goodsInfo.fmtPrice', _), k + '.goodsInfo.isOnePrice', m), k + '.goodsInfo.displayImageList', u),
                                                                k + '.title',
                                                                h
                                                            ),
                                                            k + '.isShow',
                                                            n
                                                        ),
                                                        k + '.isShare',
                                                        o
                                                    ),
                                                    k + '.informType',
                                                    d
                                                ),
                                                k + '.timeSpan',
                                                T
                                            )
                                        );
                                    }
                                    that.s({
                                        showSubscribeDialog: true
                                    });
                                }
                            );
                        })
                    );
                },
                MG: (0, i._)(function () {
                    var that = this;
                    var { userInfo: a } = that;
                    return (0, i.f)(that.$baseRequest(t({}, r)).catch(i.e), function (t) {
                        var r = ((t && t.list) || []).map((t) => {
                            var i = {
                                userNo: t.user_no,
                                avatar: t.avatar,
                                nickname: t.nick_name,
                                type: t.type
                            };
                            i.isActive = i.userNo === (that.$getCurrentProxyUserNo() || a.userNo);
                            return i;
                        });
                        return (0, i.d)(
                            function () {
                                if (r.filter((e) => e.isActive).length <= 0) {
                                    return (0, i.A)(i.iC, function () {
                                        r.forEach((e) => {
                                            if (1 === e.type) {
                                                e.isActive = true;
                                            }
                                        });
                                    });
                                }
                            },
                            function () {
                                that.s({
                                    proxyList: r
                                });
                            }
                        );
                    });
                }),
                MH() {
                    this.showProxyPanelLock ||
                        (this.$click({
                            page_el_sn: 4676644
                        }),
                        (this.showProxyPanelLock = true),
                        this.checkAndRetry(i.al.proxySwitchPanel, {
                            wxIf: 'wxIfProxySwitchPanel',
                            showLoading: true,
                            showError: true,
                            success: () => {
                                this.s({
                                    showProxyListPanel: true
                                });
                                this.showProxyPanelLock = false;
                            },
                            fail: () => {
                                this.showProxyPanelLock = false;
                            }
                        }));
                },
                vq() {
                    this.s({
                        showProxyListPanel: false
                    });
                },
                handleSet: (0, i._)(function (e) {
                    var t;
                    var { detail: a } = e;
                    var that = this;
                    var s = 1 === a.type;
                    var { userNo: n, nickname: o, avatar: c } = a;
                    that.vq();
                    that.s({
                        personInfoLoading: true
                    });
                    that.$showToast({
                        title: s ? '身份切换回自己' : '身份切换到' + o + '(管理员)'
                    });
                    that.Ne();
                    return (0, i.f)(
                        (0, i.iC)(s ? '' : n, {
                            userNo: n,
                            nickName: o,
                            avatar: c
                        }),
                        function () {
                            null === (t = that.updateStoreRedPoint) || void 0 === t || t.call(that);
                            that.MC();
                            that.MG();
                        }
                    );
                }),
                _overWriteGetPersonData() {
                    this.MI();
                    return this._MJ();
                },
                MI() {
                    this.$baseRequest({
                        url: '/api/ktt/papeete/data/central/exrcs_info/v3',
                        $c: true,
                        $e: true
                    })
                        .then((e) => {
                            var { result: { hasData: t, womLvl: i } = {} } = e;
                            this.s({
                                showKouBei: !!t,
                                kouBeiLevel: i
                            });
                        })
                        .catch(() => {
                            this.s({
                                showKouBei: false,
                                kouBeiLevel: 0
                            });
                        });
                },
                _MJ: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, i.fW),
                                    {},
                                    {
                                        data: {}
                                    }
                                )
                            )
                            .then((t) => ((that.getPersonDataError = false), t))
                            .catch((t) => {
                                throw ((that.getPersonDataError = true), t);
                            }),
                        function (t) {
                            var a = t.result || {};
                            var r = (0, i.k)(a, 'advisorToastVo.toastImg') || '';
                            Object.prototype.hasOwnProperty.call(a, 'availableBalance')
                                ? (a.availableBalance = i.N.price(a.availableBalance || 0, 100))
                                : (a.availableBalance = -1);
                            that.b2({
                                activityCategoryStatList: (0, i.k)(a, 'activityCategoryStatList') || [],
                                showCategory: (0, i.k)(a, 'showCategory') || false,
                                onlyDefaultCategory: (0, i.k)(a, 'onlyDefaultCategory') || false
                            });
                            if (that.isProxy) {
                                a.centerMenuMod = i.iQ.CAPTAIN;
                            }
                            that.s({
                                userStatisticData: a,
                                isMySelf: !that.$getCurrentProxyUserNo(),
                                showHSProtocolTip: a.showPactAlarmTips,
                                advisorQrcodeUrl: r
                            });
                            that.loadUnhandledMsg();
                            if ((0, i.k)(a, 'userRoleType') !== i.j1.NONE && (0, i.k)(a, 'showCategory')) {
                                that.$impr({
                                    page_el_sn: 7025685
                                });
                            }
                        }
                    );
                }),
                EV: (0, i._)(function () {
                    var that = this;
                    return (0, i.G)(
                        (0, i.o)(
                            function () {
                                return (0, i.f)(that.$baseRequest(i.hb), function (t) {
                                    var a = t.result || {};
                                    var { expiringBudgetAmount: r } = a;
                                    that.s({
                                        expiringBudgetAmount: r,
                                        expiringBudgetAmountYuan: i.N.price(r, 100)
                                    });
                                });
                            },
                            function (t) {
                                if (t && 35013 === t.errorCode) {
                                    that.s({
                                        displaySubsidy: false
                                    });
                                }
                            }
                        )
                    );
                }),
                MK() {
                    (0, i.O)({
                        url: i.L.redPacket
                    });
                },
                ML(e) {
                    var { type: t } = (0, i.g)(e);
                    this.s({
                        searchType: t
                    });
                },
                handleSearch(e) {
                    var { value: t = '' } = (0, i.g)(e);
                    this.$click({
                        page_el_sn: 7331188
                    });
                    this.s({
                        searchValue: t
                    });
                    this.initRelease();
                },
                initRelease(e, t) {
                    if (void 0 === e) {
                        e = true;
                    }
                    var i = {
                        isFinishLoading: false
                    };
                    e ? ((this.pageNumber = 1), (i.releaseList = []), (i.showSkeletonImg = true)) : (this.pageNumber = t || 1);
                    this.s(i);
                    if (e) {
                        this.handleTabScroll();
                    }
                    this.loadRelease();
                },
                loadRelease: (0, i._)(function () {
                    var that = this;
                    var { releaseList: a = [], isLoading: r, searchValue: s, activityTabType: n, openedActivityType: o, activityCategory: c, searchType: l } = that;
                    if (l === i.j3.goodsId && s) that.MM();
                    else if (!r) {
                        that.s({
                            isLoading: true,
                            loadMoreError: false
                        });
                        (0, i.i)({
                            title: '加载中',
                            mask: true,
                            delay: 1000
                        });
                        var h = that.pageNumber;
                        return (0, i.o)(
                            function () {
                                var r = {};
                                if (that.groupFeedsFixedFilterVisible && -122 !== o) {
                                    Object.assign(r, {
                                        opened_activity_type: o
                                    });
                                }
                                that.currentProxyUserNo = that.$getCurrentProxyUserNo();
                                return (0, i.f)(
                                    (0, i.ga)({
                                        data: t(
                                            t(
                                                {
                                                    page_number: that.pageNumber,
                                                    page_size: 10,
                                                    query_type: n,
                                                    keyword: s || '',
                                                    activity_category: c >= 0 ? c : void 0
                                                },
                                                r
                                            ),
                                            {},
                                            {
                                                referral: i.g9.personalCenter,
                                                need_comment_status: true
                                            }
                                        )
                                    }),
                                    function (r) {
                                        var s = that.$getCurrentProxyUserNo();
                                        if (that.currentProxyUserNo === s) {
                                            var { total: n = 0, activityFeeds: o } = r.result || {};
                                            var c = ((o || []).map(i.fV) || []).map((e) =>
                                                t(
                                                    t({}, e),
                                                    {},
                                                    {
                                                        pageNo: h
                                                    }
                                                )
                                            );
                                            that.M_(c);
                                            var l = {};
                                            l.totalFeedsCount = n;
                                            l.isFinishLoading = true;
                                            l.hasMore = c.length > 0;
                                            l.isLoading = false;
                                            (0, i.j)();
                                            if (c.length) {
                                                that.pageNumber++;
                                            }
                                            l.releaseList = (1 === h ? [] : a.slice(0, 10 * (h - 1))).concat(c);
                                            l.commentableIndex = l.releaseList.findIndex((e) => e.parentSupplyActivityNo && !e.commented);
                                            that.s(l, () => {
                                                that.$eventChannel.once(16, () => {
                                                    that.MW();
                                                });
                                                i.J.cancel(16);
                                            });
                                        }
                                    }
                                );
                            },
                            function () {
                                (0, i.h)({
                                    title: '网络异常，请稍后重试',
                                    icon: 'none'
                                });
                                that.s({
                                    isLoading: false,
                                    loadMoreError: true,
                                    isFinishLoading: true
                                });
                                (0, i.j)();
                            }
                        );
                    }
                }),
                MM: (0, i._)(function () {
                    var that = this;
                    var { searchValue: t } = that;
                    that.s({
                        hasMore: false
                    });
                    that.$showLoading({
                        title: '加载中'
                    });
                    return (0, i.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/activity_feeds/query_for_personal_center_by_goods_old',
                                $c: true,
                                $e: true,
                                data: {
                                    goods_id: t
                                }
                            })
                            .catch(i.e),
                        function (t) {
                            that.$hideLoading();
                            var { activityFeeds: a } = (null == t ? void 0 : t.result) || {};
                            var r = (a || []).map(i.fV);
                            that.s({
                                releaseList: r,
                                isFinishLoading: true
                            });
                        }
                    );
                }),
                Ay: (0, i._)(function (e) {
                    var that = this;
                    var { isMoveUp: r, index: s } = (0, i.g)(e);
                    var { releaseList: n = [] } = that;
                    var o = {};
                    var c = -1;
                    var l = -1;
                    (0, i.aF)(() => {
                        c = r ? s : s + 1;
                        l = r ? s - 1 : s;
                        Object.assign(o, {
                            toUpActivityNo: n[c].collectionActivityNo,
                            toDownActivityNo: n[l].collectionActivityNo
                        });
                    }, void 0);
                    if (o.toUpActivityNo && o.toDownActivityNo) {
                        return (0, i.f)(
                            (function (e) {
                                if (void 0 === e) {
                                    e = {};
                                }
                                return (0, i.b)(
                                    t(
                                        {
                                            url: '/api/ktt_group/activity_operate/up_or_down',
                                            $s: true,
                                            $c: true
                                        },
                                        e
                                    )
                                );
                            })({
                                data: o
                            }).catch(i.e),
                            function (e) {
                                if (e && e.success) {
                                    [n[c], n[l]] = [n[l], n[c]];
                                    (0, i.h)({
                                        title: '操作成功'
                                    });
                                    that.s({
                                        releaseList: n
                                    });
                                }
                            }
                        );
                    }
                }),
                handleClick(e) {
                    var { id: t, no: a, isCoronaGroup: r } = (0, i.g)(e);
                    if (a) {
                        this.$addNextShowCallback(() => {
                            this.updateActivityStatus(a);
                        });
                        (0, i.O)({
                            url: r ? i.L.signUpCheckout : i.L.chainDetail,
                            params: {
                                collection_activity_no: a,
                                goods_id: t
                            }
                        });
                    }
                },
                jumpToWithdraw() {
                    this.$click({
                        page_el_sn: 4676646
                    });
                    ((this.userStatisticData || {}).availableBalance || -1) < 0
                        ? (0, i.h)({
                              title: '无权限，请联系团长开通',
                              icon: 'none'
                          })
                        : (0, i.O)({
                              url: i.L.finance
                          });
                },
                MN() {
                    var { userStatisticData: e } = this;
                    this.$click({
                        page_el_sn: 4676645
                    });
                    if (e.userNo) {
                        (0, i.O)({
                            url: i.L.captain,
                            params: {
                                user_no: e.userNo
                            }
                        });
                    }
                },
                myGroupMember() {
                    this.$click({
                        page_el_sn: 4676647
                    });
                    this.viewMembers
                        ? (0, i.O)({
                              url: i.L.myGroupMember,
                              params: {
                                  total: this.userStatisticData.followerCount
                              }
                          })
                        : (0, i.h)({
                              title: '无权限，请联系团长开通',
                              icon: 'none'
                          });
                },
                MO() {
                    this.s({
                        orderListVisible: true
                    });
                },
                MP() {
                    this.s({
                        orderListVisible: false
                    });
                },
                onPullDownRefresh() {
                    var that = this;
                    this.pageNumber = 1;
                    this.e({
                        title: '信息更新中'
                    });
                    this.s(
                        {
                            hasMore: true,
                            searchValue: '',
                            isFinishLoading: false,
                            activityCategory: -1,
                            categoryName: '全部分类',
                            showGroupCatePanel: false
                        },
                        (0, i._)(function () {
                            return (0, i.f)(that.MG(), function () {
                                that.g3();
                                that.loadRelease();
                                that._overWriteGetPersonData();
                                that.queryTips();
                                that.EV();
                                that.Nh();
                                that.queryActivityBanner();
                                that.hf();
                                that.hg();
                                that.queryGrowthBenefit();
                                setTimeout(() => {
                                    uni.stopPullDownRefresh();
                                    that.f();
                                });
                                that.queryMyAdminPerm(true, that.updateAdminPermView.bind(that));
                                that.M2();
                                that.M7();
                                that.M3();
                            });
                        })
                    );
                },
                MQ() {
                    this.s({
                        lookMore: true
                    });
                },
                MR() {
                    this.s({
                        lookMore: false
                    });
                },
                jumpToFreeService() {
                    if (this.checkPerm('service_charges')) {
                        (0, i.T)({
                            pageName: 'ktt_free_charge'
                        });
                    }
                },
                handleShare: (0, i._)(function (e) {
                    var that = this;
                    var { activityNo: r } = e.detail;
                    var { item: s } = e.target.dataset;
                    that.s({
                        selectedItem: s,
                        guideType: r
                    });
                    var n = (0, i.k)(s, 'isCoronaGroup');
                    var o = (0, i.k)(s, 'subActivityType');
                    var c = {
                        showEntry: true,
                        activityNo: r,
                        userNo: s.ownerUserNo || ''
                    };
                    var l = that.getRefShareSrc(e);
                    var h = {
                        shareScene: n ? 63 : 9,
                        path: n ? i.L.signUpCheckout : i.L.activity,
                        collectionActivityNo: r,
                        params: t(
                            t({}, that.k()),
                            {},
                            {
                                _x_group_user_no: that.$getCurrentProxyUserNo() || that.userInfo.userNo || '',
                                collectionActivityNo: r,
                                _x_ref_share_src: l
                            }
                        )
                    };
                    var u = t(
                        t({}, h),
                        {},
                        {
                            subActivityType: o
                        }
                    );
                    that.$showLoading({
                        delay: 500
                    });
                    return (0, i.f)(
                        that.$prepareShare(
                            {
                                cardMsgFromServer: h
                            },
                            r
                        ),
                        function (e) {
                            that.$hideLoading();
                            var { nextMessage: i } = e;
                            u = t(t({}, u), i);
                            that.s({
                                showShare: true,
                                shareParams: u,
                                shareRelateInfo: c,
                                subActivityType: o
                            });
                            that.scene = 9;
                        }
                    );
                }),
                hideShare() {
                    this.s({
                        showShare: false,
                        shareRelateInfo: {}
                    });
                },
                getRefShareSrc(e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    var { shareWay: t = '' } = (0, i.g)(e);
                    var a = t || 'card';
                    return (0, i.k)(this, 'pageProperties.page_sn') + '_sharepanelsupportpreview_' + a;
                },
                showShareImage: (0, i._)(function (e) {
                    var t;
                    var that = this;
                    var { collection_activity_no: r } = (0, i.g)(e);
                    return (0, i.f)(
                        that.$prepareShare(
                            {
                                posterMsgFromServer: {
                                    shareScene: 9,
                                    path: i.L.index,
                                    collectionActivityNo: r,
                                    params: {
                                        collectionActivityNo: r
                                    }
                                }
                            },
                            r
                        ),
                        function (e) {
                            that.s({
                                showShareImage: true,
                                shareImage: {
                                    url: null === (t = null == e ? void 0 : e.nextPoster) || void 0 === t ? void 0 : t.imageUrl
                                }
                            });
                        }
                    );
                }),
                closeShareImage() {
                    this.s({
                        showShareImage: false
                    });
                },
                onShareAppMessage(e) {
                    var { selectedItem: a, $shareInfoMessageMap: r } = this || {};
                    var s = (0, i.k)(a, 'isCoronaGroup');
                    var n = (0, i.k)(a, 'displayImageList.0.picUrl');
                    var o = (0, i.k)(r, (null == a ? void 0 : a.activityNo) + '.wxActivityId');
                    (0, i.g3)(!!o, o);
                    var { type: c = null == a ? void 0 : a.activityNo } = (0, i.g)(e);
                    var l = this.getRefShareSrc(e);
                    return 9 === c
                        ? this.$share({
                              type: c,
                              extUrlParams: {
                                  _x_ref_share_src: (0, i.k)(this, 'pageProperties.page_sn') + '_sharepanelc_card'
                              }
                          })
                        : this.$share({
                              type: c,
                              extUrlParams: {
                                  _x_ref_share_src: l
                              },
                              defaultShareInfo: {
                                  title: null == a ? void 0 : a.title,
                                  path: s ? i.L.signUpCheckout : i.L.activity,
                                  imageUrl: n || i.et,
                                  params: t(
                                      t({}, this.k()),
                                      {},
                                      {
                                          collection_activity_no: (null == a ? void 0 : a.activityNo) || '',
                                          _x_ref_share_src: l,
                                          _x_group_user_no: this.$getCurrentProxyUserNo() || this.userInfo.userNo || ''
                                      }
                                  )
                              }
                          });
                },
                MS: (0, i._)(function () {
                    var e = false;
                    var that = this;
                    var { auth_phone_user_no: a } = that.$query;
                    delete that.$query.auth_phone_user_no;
                    return (0, i.d)(
                        function () {
                            if (a) {
                                return (0, i.cf)(a)
                                    ? (0, i.f)(that.checkAuthPhone(), function (i) {
                                          i
                                              ? that.$showToast({
                                                    title: '已授权'
                                                })
                                              : (e = true);
                                      })
                                    : (0, i.f)(
                                          that
                                              .$baseRequest({
                                                  url: '/api/ktt_gateway/user/base_info/scene/query',
                                                  $e: true,
                                                  noNeedProxy: true,
                                                  data: {
                                                      user_no: a,
                                                      scene: 'AUTH_CONTACT_PROXY'
                                                  }
                                              })
                                              .catch(i.e),
                                          function (e) {
                                              var { result: { nickname: i = '' } = {} } = e || {};
                                              if (i) {
                                                  that.$showToast({
                                                      title: '当前非正确账号授权，请使用' + i + '账号扫码授权',
                                                      duration: 3000
                                                  });
                                              }
                                          }
                                      );
                            }
                        },
                        function (a) {
                            return e
                                ? a
                                : (0, i.f)(that.checkAddSupplyGroupSubscribeDialog(), function () {
                                      that.aC('facePopup');
                                  });
                        }
                    );
                }),
                recoverActivity: (0, i._)(function () {
                    var that = this;
                    var { operateActivityInfo: a } = that;
                    var { activityNo: r } = a;
                    return (0, i.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, i.ha),
                                    {},
                                    {
                                        data: {
                                            collection_activity_no: r
                                        }
                                    }
                                )
                            )
                            .catch(i.e),
                        function (t) {
                            if (t && t.result) {
                                (0, i.h)({
                                    title: '恢复团成功',
                                    icon: 'none'
                                });
                                that._filterSetData(r);
                            }
                        }
                    );
                }),
                doRealDeleteActivity: (0, i._)(function () {
                    var that = this;
                    that.$click({
                        page_el_sn: i.j5.realDelete
                    });
                    return (0, i.f)(
                        (0, i.eQ)({
                            content: '确定永久删除该团购活动？',
                            cancelText: '取消',
                            confirmText: '确定'
                        }),
                        function (r) {
                            if (r.confirm) {
                                var { operateActivityInfo: s } = that;
                                var { activityNo: n } = s;
                                return (0, i.f)(
                                    that.$baseRequest(
                                        t(
                                            t({}, a),
                                            {},
                                            {
                                                data: {
                                                    activityNo: n
                                                }
                                            }
                                        )
                                    ),
                                    function (t) {
                                        if (t.success) {
                                            (0, i.h)({
                                                title: '删除成功'
                                            });
                                            that._filterSetData(n);
                                        }
                                    }
                                );
                            }
                        }
                    );
                }),
                showOrHideActivity(e) {
                    var { operateActivityInfo: t } = this;
                    var { activityNo: a = '' } = t;
                    this.d4(i.hj, a, e).then(() => {
                        this.queryFeedsActivityLabel(a, {
                            isShow: e
                        });
                    });
                },
                afterTopOperation(e, t) {
                    if (e) {
                        this.MW();
                    }
                    this.initRelease(!!e, t);
                },
                MT: (0, i._)(function () {
                    var that = this;
                    var { activityTabType: a } = that;
                    return (0, i.f)(that.$baseRequest(s).catch(i.e), function (i) {
                        var r = ((i || {}).result || {}).tabList || [];
                        that.s({
                            activityTabList: r.map((e) =>
                                t(
                                    {
                                        isActive: e.queryType === a
                                    },
                                    e
                                )
                            )
                        });
                    });
                }),
                onTabSelect(e) {
                    var that = this;
                    var { activityTabList: a = [] } = this;
                    var { type: r, openedActivityType: s } = (0, i.g)(e);
                    if (void 0 !== r) {
                        a.forEach((e) => {
                            e.isActive = e.queryType === r;
                        });
                    }
                    this.pageNumber = 1;
                    this.handleTabScroll();
                    this.s(
                        {
                            activityTabType: void 0 === r ? this.activityTabType : r,
                            openedActivityType: void 0 === s ? this.openedActivityType : s,
                            releaseList: [],
                            isFinishLoading: false,
                            activityTabList: a,
                            showSkeletonImg: true
                        },
                        (0, i._)(function () {
                            return (0, i.a8)(that.loadRelease());
                        })
                    );
                },
                changeTabType(e) {
                    var t = this.zpSelectComponent('#actTab');
                    if (t) {
                        t.changeTabType(e);
                    }
                },
                getActiveActivityTab() {
                    var { activityTabType: e, activityTabList: t = [] } = this;
                    return t.find((t) => e === t.queryType) || {};
                },
                MU: (0, i._)(function () {
                    var that = this;
                    that.$click({
                        page_el_sn: 2531872
                    });
                    return (0, i.f)(
                        that.checkShowProfileDialog({
                            profileScene: 'navMyGroup'
                        }),
                        function (t) {
                            if (0 !== t) {
                                var { followingCount: a } = that;
                                (0, i.O)({
                                    url: i.L.myJoinGroup,
                                    params: {
                                        following_count: a
                                    }
                                });
                            }
                        }
                    );
                }),
                MV() {
                    if (this.$gray.canShowBackdoor && !this.navigatingBackdoor && (this.avatarTapCnt || (this.avatarTapCnt = 0), this.avatarTapCnt++, this.avatarTapCnt >= 10)) {
                        this.navigatingBackdoor = true;
                        var e = () => {
                            this.navigatingBackdoor = false;
                            this.avatarTapCnt = 0;
                        };
                        (0, i.O)({
                            url: i.L.backdoor,
                            success: e,
                            fail: e
                        });
                    }
                },
                scrollToTop() {
                    uni.pageScrollTo({
                        scrollTop: 0
                    });
                },
                MW() {
                    (0, i.gi)(this, '.activity-container', {
                        skipNavBar: true
                    });
                },
                onPageScroll(e) {
                    var { scrollTop: t } = e;
                    this.MX(t);
                    var { advisorQrcodeUrl: i, hideSide: a } = this;
                    if (i) {
                        a ||
                            this.s({
                                hideSide: true
                            });
                        if (this.scrollTimer) {
                            clearTimeout(this.scrollTimer);
                        }
                        this.scrollTimer = setTimeout(() => {
                            this.s({
                                hideSide: false
                            });
                        }, 2000);
                    }
                },
                MX(e) {
                    var t = e >= 1800;
                    if (t !== this.showScrollToTop) {
                        this.s({
                            showScrollToTop: t
                        });
                    }
                },
                handleToMall() {
                    var { personInfoLoading: e } = this;
                    if (!e) {
                        this.$click({
                            page_el_sn: 4676650
                        });
                        if (this.viewShopManagement) {
                            var {
                                userStatisticData: { nickName: t, avatar: a, shopStatus: { activityNo: r, shopOpenStatus: s } = {} }
                            } = this;
                            this._onClickOperateItem({
                                menuId: i.iB.PERSONAL_MALL_ENTRY
                            });
                            s
                                ? r
                                    ? (0, i.O)({
                                          url: i.L.mallHome,
                                          params: {
                                              collection_activity_no: r
                                          }
                                      })
                                    : (this.$addNextShowCallback(() => {
                                          this._overWriteGetPersonData();
                                      }),
                                      (0, i.O)({
                                          url: i.L.mallSetting,
                                          params: {
                                              nick_name: t,
                                              avatar: a
                                          }
                                      }))
                                : (0, i.h)({
                                      title: '您暂无该功能体验权限'
                                  });
                        } else {
                            (0, i.h)({
                                title: '无权限，请联系团长开通',
                                icon: 'none'
                            });
                        }
                    }
                },
                closeSubscribeDialog() {
                    this.s({
                        showSubscribeDialog: false
                    });
                },
                MY() {
                    this.$addNextShowCallback(() => {
                        this.queryGrowthBenefit();
                    });
                    this.$click({
                        page_el_sn: 4482164
                    });
                    (0, i.O)({
                        url: i.L.growthBenefit
                    });
                },
                queryGrowthBenefit() {
                    (0, i.h3)()
                        .then((e) => {
                            var { hasDetailEntry: t, newbieStage: a } = e || {};
                            var { hasFeePrivilege: r, totalRedPackAmount: s } = a || {};
                            this.s({
                                hasFeePrivilege: r,
                                hasGrowthBenefitEntry: t,
                                growthBenefitRedpacketAmount: s ? i.N.price(s || 0, 100) : ''
                            });
                        })
                        .catch(i.e);
                },
                MZ() {
                    this.$impr({
                        page_el_sn: 4676649
                    });
                },
                M0() {
                    this.$impr({
                        page_el_sn: 4676642
                    });
                },
                loadOwnerOpenedActivityType: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(
                        (0, i.gF)({
                            data: {
                                queryOpenedTypeList: [-1, 3]
                            }
                        }).catch(i.e),
                        function (t) {
                            if (t && t.success) {
                                var { hadOpenedTypeList: i = [] } = t.result || {};
                                that.s({
                                    groupFeedsFixedFilterVisible: i.every((e) => e)
                                });
                            }
                        }
                    );
                }),
                M1() {
                    var e;
                    var t;
                    var { redPointMap: a, showAcgDataEntry: r } = this;
                    this.$click({
                        page_el_sn: 4590216
                    });
                    r
                        ? (0, i.T)({
                              pageName: 'ktt_data_center',
                              params: {
                                  is_acg_data: 1
                              }
                          })
                        : (null === (e = null == a ? void 0 : a[i.iB.DATA_CENTER_NEW]) || void 0 === e ? void 0 : e.value) &&
                          (null === (t = null == a ? void 0 : a[i.iB.DATA_CENTER_NEW]) || void 0 === t ? void 0 : t.jumpUrl)
                        ? (this._onClickOperateItem({
                              menuId: i.iB.DATA_CENTER_NEW
                          }),
                          (0, i.O)({
                              url: a[i.iB.DATA_CENTER_NEW].jumpUrl
                          }))
                        : (0, i.T)({
                              pageName: 'ktt_data_center'
                          });
                },
                M2(e) {
                    if (void 0 === e) {
                        e = false;
                    }
                    this.cC(e);
                    this.s({
                        isLoadCanHelpSell: true
                    });
                    this.$baseRequest({
                        url: '/api/ktt_rec/help_sell/rec_feeds/personal_homepage_entrance_help_sell',
                        $c: true,
                        $e: true,
                        data: {
                            page_size: 20,
                            page_number: 1,
                            exclude_not_free_and_zero_commission: true,
                            from_help_sell_entrance: true
                        }
                    }).then((e) => {
                        var {
                            result: { feedList: a = [] }
                        } = e;
                        var r = a.map((e) => {
                            var {
                                helpSellEntranceTagLabel: a = '',
                                activityInfo: {
                                    displayImageList: r = [],
                                    goodsMaxCommissionPrice: s,
                                    activityNo: n,
                                    supplyTypeList: o = [],
                                    title: c,
                                    feedGoodsList: l = [],
                                    showLabelVo: h
                                }
                            } = e;
                            var u = l[0] || {};
                            return {
                                goodsPic: r[0] || {
                                    picUrl: T
                                },
                                activityNo: n,
                                goodsMaxCommissionPriceYuan: i.N.price(s, 100),
                                isFreePricing: Array.isArray(o) && o.includes(i.j4.DISTRIBUTION_FREE_PRICING),
                                goodsMaxCommissionPrice: s,
                                activityTitle: c,
                                feedGoodsInfo: t(
                                    t({}, u),
                                    {},
                                    {
                                        goodsCover: u.goodsCover || T
                                    }
                                ),
                                helpSellEntranceTagLabel: a,
                                showLabelVo: h
                            };
                        });
                        this.s({
                            canHelpSellList: r,
                            isLoadCanHelpSell: false
                        });
                    });
                },
                swiperChange() {
                    var { swiperTimes: e } = this;
                    this.s({
                        swiperTimes: e + 1
                    });
                    if ((e + 1) % 2 == 0) {
                        this.m3();
                    }
                },
                m3() {
                    var e = [Math.floor(500 * Math.random() + 500), Math.floor(300 * Math.random() + 200), Math.floor(5 * Math.random() + 1)];
                    var t = [e[0] + '人在1秒前开团', e[1] + '人在' + e[2] + '秒前上新团购'];
                    this.s({
                        helpSellSwiperList: t
                    });
                },
                M3: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_rec/rec_feeds/query_personal_center_supply_chain_resource_pool_feeds',
                                $c: true,
                                $e: true,
                                data: {
                                    page_size: 20
                                }
                            })
                            .catch(i.e),
                        function (t) {
                            t = t || {};
                            var { dataList: i = [] } = t.result || {};
                            var a = (i || []).map((e) => ({
                                goodsPic: e.brandPicture,
                                helpSellNum: e.helpSellActivityNumStr
                            }));
                            that.s({
                                officeGoodsList: a.slice(0, 8)
                            });
                        }
                    );
                }),
                M4(e) {
                    var t;
                    var a;
                    this.$click({
                        page_el_sn: 5144510
                    });
                    (0, i.O)({
                        url: i.L.helpSellActivity,
                        params: {
                            from_help_sell_entrance_activity_no:
                                (null === (a = null === (t = e.currentTarget) || void 0 === t ? void 0 : t.dataset) || void 0 === a ? void 0 : a.activityno) || ''
                        }
                    });
                },
                M5() {
                    (0, i.O)({
                        url: i.L.officeGoodsLibrary
                    });
                },
                M6() {
                    this.$impr({
                        page_el_sn: 5144510
                    });
                },
                M7() {
                    this.limitedRightComponent || (this.limitedRightComponent = this.zpSelectComponent('#limitedRight'));
                    if (this.limitedRightComponent) {
                        this.limitedRightComponent.initData();
                    }
                },
                stickySearchObserve() {
                    this.searchStickyObserverCancel = (0, i.gR)({
                        target: '.search-view-container',
                        context: this,
                        slideIn: () => {
                            this.s({
                                searchStickied: false
                            });
                        },
                        slideOut: () => {
                            this.s({
                                searchStickied: true
                            });
                        }
                    });
                },
                M8(e) {
                    var { currentUnreceiveType: t = -1, nextLevelGmvDiff: i, hadLockRights: a } = e.detail;
                    if (t > 0) {
                        this.s({
                            showReceiveRightsDialog: true,
                            currentUnreceiveType: t,
                            nextLevelGmvDiff: i,
                            hadLockRights: a
                        });
                    }
                },
                M9: (0, i._)(function () {
                    var that = this;
                    that.$click({
                        page_el_sn: 5519520
                    });
                    var { userStatisticData: t = {} } = that;
                    var a = t.centerMenuMod === i.iQ.CUSTOMER ? i.iQ.CAPTAIN : i.iQ.CUSTOMER;
                    return (0, i.f)(
                        (0, i.ct)({
                            data: {
                                centerMenuMod: a
                            }
                        }).catch(i.e),
                        function (t) {
                            if (t) {
                                if (a === i.iQ.CUSTOMER) {
                                    that.initGetHotSellFeedsData();
                                }
                                return (0, i.f)(that.MA(), function () {
                                    that.vK();
                                    that.$showToast({
                                        title: '切换成功'
                                    });
                                });
                            }
                        }
                    );
                }),
                M_(e) {
                    var { is_from_growth_progress: t } = this.$query;
                    if (t) {
                        e.forEach((e) => {
                            if (this.showGuideShareTips) {
                                e.showGuideShareTips = true;
                                this.showGuideShareTips = false;
                            }
                        });
                    }
                },
                handleTabScroll: (0, i._)(function () {
                    var that = this;
                    var { searchType: t } = that;
                    if (t !== i.j3.goodsId) {
                        return (0, i.f)(
                            (0, i.eW)({
                                $this: that,
                                selector: '.sticky-act-tab',
                                field: 'top'
                            }),
                            function (t) {
                                var a = t - that.kttHeader.navBarHeight;
                                return (0, i.D)(function () {
                                    if (a <= 0) {
                                        return (0, i.f)((0, i.dL)(that, '#activity-container'), function (t) {
                                            uni.pageScrollTo({
                                                duration: 0,
                                                scrollTop: t - that.kttHeader.navBarHeight + 2
                                            });
                                        });
                                    }
                                });
                            }
                        );
                    }
                }),
                goToCargoGrade() {
                    this.$addNextShowCallback(() => {
                        i.J.listenOnce('updateCargoLevel', (e) => {
                            var t = e.level;
                            if (t !== (0, i.k)(this, 'userStatisticData.curLevel.level')) {
                                this.s({
                                    'userStatisticData.curLevel.level': t
                                });
                            }
                        });
                    });
                    (0, i.O)({
                        url: i.L.cargoGrade
                    });
                },
                Na() {
                    (0, i.T)({
                        pageName: 'ktt_invite_income_center'
                    });
                },
                Nb() {
                    (0, i.T)({
                        pageName: 'ktt_invite_relationship'
                    });
                },
                BE(e) {
                    this.queryMyAdminPerm(true, () => {
                        this.checkPerm('view_praise_info', false)
                            ? (this.standardLogClick(e),
                              (0, i.T)({
                                  pageName: 'ktt_help_sell_word_of_mouth',
                                  params: {
                                      scene: 'person_center'
                                  }
                              }))
                            : this.$showToast({
                                  title: '暂无帮卖口碑数据权限'
                              });
                    });
                },
                Nc() {
                    if (!this.$getCurrentProxyUserNo()) {
                        var e = (0, i.cx)() || {};
                        var { hasAccount: t = true, needAuthContact: a = false } = e;
                        var r = !t || a;
                        if (r && !this.needAuthPhoneBeforeFinance) {
                            this.$info({
                                msg: 'needAuthPhoneBeforeFinance'
                            });
                        }
                        this.s({
                            needAuthPhoneBeforeFinance: r
                        });
                    }
                },
                Nd: (0, i._)(function (e) {
                    var that = this;
                    that.K(e, i.ca.PC);
                    return (0, i.f)(that.F(e), function (e) {
                        if (e) {
                            that.s({
                                needAuthPhoneBeforeFinance: false
                            });
                            that.jumpToWithdraw();
                        }
                    });
                }),
                Ne() {
                    var e;
                    this._as(
                        '116',
                        [
                            'activityBanners',
                            'userStatisticData',
                            'proxyList',
                            'hasHelpSellManager',
                            'hasHelpSellActEnter',
                            'hasTodayStarActEnter',
                            'hasDataCenterEntry',
                            'canHelpSellList',
                            'menuList',
                            'welfareMenuList',
                            'activityTabList',
                            'hasCaptainRankInit',
                            'hasViewCaptainRankInit',
                            'rankResultNo',
                            'rankResultStr',
                            'trendType',
                            'differenceCompareToLastMonthNo',
                            'differenceCompareToLastMonthStr',
                            'locationPrefix',
                            'prevGmvDiff',
                            'nextGmvDiff',
                            'captainRankVisible',
                            'viewCaptainRank',
                            'hasOfficeGoodsLibrary',
                            'officeGoodsList'
                        ],
                        {
                            ownerUserNo: null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$getCurrentUserNo()
                        }
                    );
                },
                getLocalCacheData() {
                    var e;
                    var i = this._at('116');
                    if (i) {
                        var a = null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$getCurrentUserNo();
                        a && (null == i ? void 0 : i.ownerUserNo) === a ? this.s(t({}, i.renderCache)) : this._au('116');
                    }
                },
                hideSkeletonImg() {
                    this.s({
                        hideSkeletonImg: false
                    });
                },
                Nf() {
                    this.$addNextShowCallback(() => {
                        this.Nh();
                    });
                    (0, i.O)({
                        url: i.L.continueHelpSell,
                        params: {
                            is_mark_group: 1
                        }
                    });
                },
                Ng() {
                    (0, i.O)({
                        url: i.L.continueHelpSell
                    });
                },
                Nh: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/activity_feeds/query_mark_group_entry',
                                $s: true,
                                $c: true,
                                $e: true
                            })
                            .catch(i.e),
                        function (t) {
                            if (null == t ? void 0 : t.result) {
                                var { markGroupNum: i, imageList: a } = t.result;
                                that.s({
                                    markGroupNum: i,
                                    markGroupImageList: a
                                });
                            }
                        }
                    );
                }),
                markActivity: (0, i._)(function (e) {
                    var that = this;
                    var { operateActivityInfo: a = {} } = that;
                    var { activityNo: r } = a;
                    return (0, i.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/activity_operate/mark',
                                $s: true,
                                $c: true,
                                data: {
                                    activityNo: r,
                                    mark: e
                                }
                            })
                            .catch(i.e),
                        function (a) {
                            return (0, i.D)(function () {
                                if (null == a ? void 0 : a.success) {
                                    that.$showToast({
                                        title: e > 0 ? '标记成功' : '取消成功'
                                    });
                                    if (r) {
                                        that.queryFeedsActivityLabel(r, {
                                            groupMark: e
                                        });
                                    }
                                    return (0, i.f)((0, i.cP)(1500), function () {
                                        that.Nh();
                                    });
                                }
                            });
                        }
                    );
                }),
                rB() {
                    (0, i.a5)(i.a6.ktt_helpsell);
                },
                Dc: (0, i._)(function () {
                    var that = this;
                    that.$showLoading();
                    return (0, i.d)(
                        function () {
                            return that.$getCurrentProxyUserNo()
                                ? (0, i.a8)(
                                      (0, i.aa)({
                                          protocols: [i.a6.ktt_helpsell]
                                      })
                                  )
                                : (0, i.a8)(
                                      (0, i.a9)({
                                          protocols: [i.a6.ktt_helpsell]
                                      })
                                  );
                        },
                        function () {
                            that.$hideLoading();
                            that.$showToast({
                                title: '签署成功'
                            });
                            that.s({
                                showHSProtocolTip: false
                            });
                        }
                    );
                }),
                riskCaptainReview() {
                    (0, i.O)({
                        url: i.L.riskCaptainReview
                    });
                },
                Ni() {
                    (0, i.O)({
                        url: i.L.todayStarCaptains
                    });
                },
                Nj() {
                    this.$click({
                        page_el_sn: 8711859
                    });
                    this.$addNextShowCallback(() => {
                        this.queryTips();
                    });
                    (0, i.O)({
                        url: i.L.riskCaptainReview,
                        params: {
                            is_manual_review: 1
                        }
                    });
                },
                Nk() {
                    var { showAdvisorQrcodeModal: e } = this;
                    this.s({
                        showAdvisorQrcodeModal: !e
                    });
                },
                initGetHotSellFeedsData() {
                    var { hasOrder: e, isStrictCaptain: t } = this.userInfo;
                    t || e || (this.br().reset(), this.bs());
                },
                navToGroupByEvent(e) {
                    var { activityNo: t, displayType: a } = (0, i.g)(e);
                    (0, i.bK)(t, {
                        displayType: a,
                        activityParams: {
                            _x_rec_universal_src: '107'
                        }
                    });
                },
                Nl() {
                    var { userStatisticData: e = {} } = this;
                    var t = e.centerMenuMod === i.iQ.CUSTOMER ? i.iQ.CAPTAIN : i.iQ.CUSTOMER;
                    if (t === i.iQ.CUSTOMER) {
                        (0, i.O)({
                            url: i.L.newComerResearch
                        });
                    }
                    if (t === i.iQ.CAPTAIN) {
                        this.s({
                            showQuestionModal: true
                        });
                    }
                },
                Nm() {
                    this.s({
                        showQuestionModal: false
                    });
                },
                vK() {
                    var { userStatisticData: e = {} } = this;
                    var t = e.centerMenuMod === i.iQ.CUSTOMER ? 7 : 6;
                    this.$baseRequest({
                        url: '/api/ktt_gateway/user/new_user/questionnaire/query/v2',
                        $c: true,
                        $s: true,
                        data: {
                            scene: t
                        }
                    }).then((e) => {
                        var { result: i = {} } = e || {};
                        var { isFinished: a, questionnaire: r = {}, taskStatus: s } = i;
                        var { questions: n = [] } = r;
                        this.s({
                            showQuestionnaireIcon: 6 === t ? !a && 3 === s : !a,
                            questionList: n
                        });
                    });
                },
                Nn() {
                    return this.queryActivityBanner();
                },
                No() {
                    (0, i.O)({
                        url: i.L.finance,
                        params: {
                            show_auth_modal: 1
                        }
                    });
                },
                Np() {
                    (0, i.O)({
                        url: i.L.authBusinessLicenseList,
                        params: {
                            active_Id: 3
                        }
                    });
                },
                Nq() {
                    (0, i.O)({
                        url: i.L.addOrEditLicense
                    });
                },
                handleToViolationList() {
                    (0, i.T)({
                        pageName: 'ktt_violation_list'
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageMain/pages/personCenter/personCenter.js'
    }
);
require('./packageMain/pages/personCenter/personCenter.js');
