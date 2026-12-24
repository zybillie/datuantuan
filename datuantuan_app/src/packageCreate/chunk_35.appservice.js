$gwx10_XC_29 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_29 || [];
        function gz$gwx10_XC_29_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_29_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'confirm']);
                Z([3, '取消']);
                Z([3, '确认']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_29_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_1;
        }
        function gz$gwx10_XC_29_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_29_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'needSetMultiRate']]);
                Z([3, 'cancel']);
                Z([3, 'confirm']);
                Z([3, '取消']);
                Z([3, '确认设置']);
                Z([3, '批量设置商品佣金比例']);
                Z([[7], [3, 'noLimitCommissionGoods']]);
                Z(z[1]);
                Z(z[2]);
                Z([3, 's0']);
                Z(z[3]);
                Z(z[4]);
                Z([3, 'hn9']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_29_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_2;
        }
        function gz$gwx10_XC_29_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_29_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'content']]);
                Z([3, 'index']);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'hiddenTab']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'tabIndex']],
                        [[7], [3, 'index']]
                    ]
                ]);
                Z([3, 'handleClickTap']);
                Z([3, 'gm']);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'hiddenTab']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'disabled']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'tabIndex']],
                    [[7], [3, 'index']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'description']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_29_3);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_3;
        }
        function gz$gwx10_XC_29_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_29_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_4 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([3, 'duy']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'distributionType']],
                        [[6], [[7], [3, 'DISTRIBUTION']], [3, 'COPY_STATIC']]
                    ],
                    [
                        [2, '!=='],
                        [[7], [3, 'activityType']],
                        [[6], [[7], [3, 'ACTIVITY_TYPE']], [3, 'DISTRIBUTION_HELPER']]
                    ]
                ]);
                Z([[7], [3, 'canSetMultiHelpSell']]);
                Z([[7], [3, 'canMultiHelpSell']]);
                Z([3, 'a6c']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'currentUserInfo']], [3, 'canMultiCopyHelpSell']],
                    [[7], [3, 'isFirstCanCopyShare']]
                ]);
                Z([3, 'switchMultiHelpSellType']);
                Z([3, 'a6c c_2']);
                Z([[6], [[7], [3, 'MULTI_SELL']], [3, 'shareSell']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'canModify']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'multiHelpSellType']],
                    [[6], [[7], [3, 'MULTI_SELL']], [3, 'shareSell']]
                ]);
                Z(z[8]);
                Z(z[9]);
                Z([[6], [[7], [3, 'MULTI_SELL']], [3, 'copySell']]);
                Z(z[11]);
                Z([
                    [2, '==='],
                    [[7], [3, 'multiHelpSellType']],
                    [[6], [[7], [3, 'MULTI_SELL']], [3, 'copySell']]
                ]);
                Z([[7], [3, 'isFirstCanCopyShare']]);
                Z([3, 'handleClickTap']);
                Z([[7], [3, 'commissionTypeOptions']]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '!=='],
                            [[7], [3, 'distributionType']],
                            [[6], [[7], [3, 'DISTRIBUTION']], [3, 'COPY_STATIC']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'canModify']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'canShowFreePricingEntry']]
                    ]
                ]);
                Z([[7], [3, 'activiTabIndex']]);
                Z([
                    a,
                    [3, '第'],
                    [
                        [2, '?:'],
                        [[7], [3, 'canSetMultiHelpSell']],
                        [1, '2'],
                        [1, '1']
                    ],
                    [3, '步：选择佣金类型']
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'activiTabIndex']],
                        [1, 0]
                    ],
                    [1, 'duu'],
                    [1, 'duv']
                ]);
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
                                    [
                                        [9],
                                        [
                                            [9],
                                            [
                                                [9],
                                                [
                                                    [9],
                                                    [
                                                        [9],
                                                        [
                                                            [9],
                                                            [
                                                                [9],
                                                                [
                                                                    [9],
                                                                    [
                                                                        [9],
                                                                        [
                                                                            [9],
                                                                            [
                                                                                [8],
                                                                                'title',
                                                                                [
                                                                                    [2, '+'],
                                                                                    [
                                                                                        [2, '+'],
                                                                                        [
                                                                                            [2, '+'],
                                                                                            [1, '第'],
                                                                                            [
                                                                                                [2, '?:'],
                                                                                                [[7], [3, 'canSetMultiHelpSell']],
                                                                                                [1, '3'],
                                                                                                [1, '2']
                                                                                            ]
                                                                                        ],
                                                                                        [1, '步：']
                                                                                    ],
                                                                                    [
                                                                                        [2, '?:'],
                                                                                        [
                                                                                            [2, '==='],
                                                                                            [[7], [3, 'activiTabIndex']],
                                                                                            [1, 0]
                                                                                        ],
                                                                                        [1, '设置佣金比例'],
                                                                                        [1, '设置供货价']
                                                                                    ]
                                                                                ]
                                                                            ],
                                                                            [[8], 'canMultiHelpSell', [[7], [3, 'canMultiHelpSell']]]
                                                                        ],
                                                                        [[8], 'distributionType', [[7], [3, 'distributionType']]]
                                                                    ],
                                                                    [[8], 'DISTRIBUTION', [[7], [3, 'DISTRIBUTION']]]
                                                                ],
                                                                [[8], 'activiTabIndex', [[7], [3, 'activiTabIndex']]]
                                                            ],
                                                            [[8], 'activityType', [[7], [3, 'activityType']]]
                                                        ],
                                                        [[8], 'ACTIVITY_TYPE', [[7], [3, 'ACTIVITY_TYPE']]]
                                                    ],
                                                    [[8], 'hasMore', [[7], [3, 'hasMore']]]
                                                ],
                                                [[8], 'loading', [[7], [3, 'loading']]]
                                            ],
                                            [[8], 'goodsList', [[7], [3, 'goodsList']]]
                                        ],
                                        [[8], 'noLimitCommissionGoods', [[7], [3, 'noLimitCommissionGoods']]]
                                    ],
                                    [[8], 'enableCustomPriceLimit', [[7], [3, 'enableCustomPriceLimit']]]
                                ],
                                [[8], 'isNewSettleChain', [[7], [3, 'isNewSettleChain']]]
                            ],
                            [[8], 'goodsMap', [[7], [3, 'goodsMap']]]
                        ],
                        [[8], 'searchKeyword', [[7], [3, 'searchKeyword']]]
                    ],
                    [[8], 'searchResultEmpty', [[7], [3, 'searchResultEmpty']]]
                ]);
                Z([3, 'commissionRate']);
                Z([
                    [9],
                    [
                        [9],
                        [
                            [9],
                            [
                                [8],
                                'step',
                                [
                                    [2, '?:'],
                                    [[7], [3, 'canSetMultiHelpSell']],
                                    [1, '4'],
                                    [1, '3']
                                ]
                            ],
                            [[8], 'isDelayCommission', [[7], [3, 'isDelayCommission']]]
                        ],
                        [[8], 'distributionType', [[7], [3, 'distributionType']]]
                    ],
                    [[8], 'DISTRIBUTION', [[7], [3, 'DISTRIBUTION']]]
                ]);
                Z([3, 'settlement']);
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
                                    [
                                        [9],
                                        [
                                            [9],
                                            [
                                                [9],
                                                [
                                                    [9],
                                                    [
                                                        [9],
                                                        [
                                                            [9],
                                                            [
                                                                [9],
                                                                [
                                                                    [9],
                                                                    [
                                                                        [9],
                                                                        [
                                                                            [9],
                                                                            [
                                                                                [9],
                                                                                [
                                                                                    [9],
                                                                                    [
                                                                                        [9],
                                                                                        [[8], 'isDelayCommission', [[7], [3, 'isDelayCommission']]],
                                                                                        [[8], 'HELP_SELL_PROMISE', [[7], [3, 'HELP_SELL_PROMISE']]]
                                                                                    ],
                                                                                    [[8], 'multiHelpSellType', [[7], [3, 'multiHelpSellType']]]
                                                                                ],
                                                                                [[8], 'canMultiHelpSell', [[7], [3, 'canMultiHelpSell']]]
                                                                            ],
                                                                            [[8], 'MULTI_SELL', [[7], [3, 'MULTI_SELL']]]
                                                                        ],
                                                                        [[8], 'activityType', [[7], [3, 'activityType']]]
                                                                    ],
                                                                    [[8], 'DISTRIBUTION', [[7], [3, 'DISTRIBUTION']]]
                                                                ],
                                                                [[8], 'ACTIVITY_TYPE', [[7], [3, 'ACTIVITY_TYPE']]]
                                                            ],
                                                            [[8], 'type', [[7], [3, 'type']]]
                                                        ],
                                                        [[8], 'PART_HELP_SELL_TYPE', [[7], [3, 'PART_HELP_SELL_TYPE']]]
                                                    ],
                                                    [[8], 'distributionType', [[7], [3, 'distributionType']]]
                                                ],
                                                [[8], 'canModify', [[7], [3, 'canModify']]]
                                            ],
                                            [[8], 'allowPartGoodsHelpSell', [[7], [3, 'allowPartGoodsHelpSell']]]
                                        ],
                                        [[8], 'isShowHelpSellRank', [[7], [3, 'isShowHelpSellRank']]]
                                    ],
                                    [[8], 'supplyTips', [[7], [3, 'supplyTips']]]
                                ],
                                [[8], 'activiTabIndex', [[7], [3, 'activiTabIndex']]]
                            ],
                            [[8], 'deliveryTimeList', [[7], [3, 'deliveryTimeList']]]
                        ],
                        [[8], 'afterSaleTimeList', [[7], [3, 'afterSaleTimeList']]]
                    ],
                    [[8], 'helpSellPromiseEditInfo', [[7], [3, 'helpSellPromiseEditInfo']]]
                ]);
                Z([3, 'setting']);
                Z([
                    [2, '==='],
                    [[7], [3, 'distributionType']],
                    [[6], [[7], [3, 'DISTRIBUTION']], [3, 'COPY_STATIC']]
                ]);
                Z(z[24]);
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
                                    [
                                        [9],
                                        [
                                            [9],
                                            [
                                                [9],
                                                [
                                                    [9],
                                                    [
                                                        [9],
                                                        [
                                                            [9],
                                                            [
                                                                [9],
                                                                [[9], [[8], 'title', [1, '佣金金额']], [[8], 'distributionType', [[7], [3, 'distributionType']]]],
                                                                [[8], 'DISTRIBUTION', [[7], [3, 'DISTRIBUTION']]]
                                                            ],
                                                            [[8], 'activiTabIndex', [[7], [3, 'activiTabIndex']]]
                                                        ],
                                                        [[8], 'activityType', [[7], [3, 'activityType']]]
                                                    ],
                                                    [[8], 'ACTIVITY_TYPE', [[7], [3, 'ACTIVITY_TYPE']]]
                                                ],
                                                [[8], 'hasMore', [[7], [3, 'hasMore']]]
                                            ],
                                            [[8], 'loading', [[7], [3, 'loading']]]
                                        ],
                                        [[8], 'goodsList', [[7], [3, 'goodsList']]]
                                    ],
                                    [[8], 'noLimitCommissionGoods', [[7], [3, 'noLimitCommissionGoods']]]
                                ],
                                [[8], 'isNewSettleChain', [[7], [3, 'isNewSettleChain']]]
                            ],
                            [[8], 'goodsMap', [[7], [3, 'goodsMap']]]
                        ],
                        [[8], 'searchKeyword', [[7], [3, 'searchKeyword']]]
                    ],
                    [[8], 'searchResultEmpty', [[7], [3, 'searchResultEmpty']]]
                ]);
                Z(z[26]);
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
                                    [
                                        [9],
                                        [
                                            [9],
                                            [
                                                [9],
                                                [
                                                    [9],
                                                    [
                                                        [9],
                                                        [
                                                            [9],
                                                            [
                                                                [9],
                                                                [
                                                                    [9],
                                                                    [[8], 'isDelayCommission', [[7], [3, 'isDelayCommission']]],
                                                                    [[8], 'HELP_SELL_PROMISE', [[7], [3, 'HELP_SELL_PROMISE']]]
                                                                ],
                                                                [[8], 'multiHelpSellType', [[7], [3, 'multiHelpSellType']]]
                                                            ],
                                                            [[8], 'canMultiHelpSell', [[7], [3, 'canMultiHelpSell']]]
                                                        ],
                                                        [[8], 'activityType', [[7], [3, 'activityType']]]
                                                    ],
                                                    [[8], 'DISTRIBUTION', [[7], [3, 'DISTRIBUTION']]]
                                                ],
                                                [[8], 'ACTIVITY_TYPE', [[7], [3, 'ACTIVITY_TYPE']]]
                                            ],
                                            [[8], 'type', [[7], [3, 'type']]]
                                        ],
                                        [[8], 'PART_HELP_SELL_TYPE', [[7], [3, 'PART_HELP_SELL_TYPE']]]
                                    ],
                                    [[8], 'distributionType', [[7], [3, 'distributionType']]]
                                ],
                                [[8], 'canModify', [[7], [3, 'canModify']]]
                            ],
                            [[8], 'allowPartGoodsHelpSell', [[7], [3, 'allowPartGoodsHelpSell']]]
                        ],
                        [[8], 'isShowHelpSellRank', [[7], [3, 'isShowHelpSellRank']]]
                    ],
                    [[8], 'supplyTips', [[7], [3, 'supplyTips']]]
                ]);
                Z(z[30]);
                Z(z[19]);
                Z([[7], [3, 'SELECTED_COMMISSION_SETTING']]);
                Z(z[22]);
                Z([3, '第1步：设置佣金']);
                Z(z[24]);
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
                                    [
                                        [9],
                                        [
                                            [9],
                                            [
                                                [9],
                                                [
                                                    [9],
                                                    [
                                                        [9],
                                                        [
                                                            [9],
                                                            [
                                                                [9],
                                                                [
                                                                    [9],
                                                                    [[9], [[8], 'title', [1, '请设置佣金比例']], [[8], 'canMultiHelpSell', [[7], [3, 'canMultiHelpSell']]]],
                                                                    [[8], 'distributionType', [[7], [3, 'distributionType']]]
                                                                ],
                                                                [[8], 'DISTRIBUTION', [[7], [3, 'DISTRIBUTION']]]
                                                            ],
                                                            [[8], 'activiTabIndex', [[7], [3, 'activiTabIndex']]]
                                                        ],
                                                        [[8], 'activityType', [[7], [3, 'activityType']]]
                                                    ],
                                                    [[8], 'ACTIVITY_TYPE', [[7], [3, 'ACTIVITY_TYPE']]]
                                                ],
                                                [[8], 'hasMore', [[7], [3, 'hasMore']]]
                                            ],
                                            [[8], 'loading', [[7], [3, 'loading']]]
                                        ],
                                        [[8], 'goodsList', [[7], [3, 'goodsList']]]
                                    ],
                                    [[8], 'noLimitCommissionGoods', [[7], [3, 'noLimitCommissionGoods']]]
                                ],
                                [[8], 'isNewSettleChain', [[7], [3, 'isNewSettleChain']]]
                            ],
                            [[8], 'goodsMap', [[7], [3, 'goodsMap']]]
                        ],
                        [[8], 'searchKeyword', [[7], [3, 'searchKeyword']]]
                    ],
                    [[8], 'searchResultEmpty', [[7], [3, 'searchResultEmpty']]]
                ]);
                Z(z[26]);
                Z([
                    [9],
                    [[9], [[9], [[8], 'step', [1, 2]], [[8], 'isDelayCommission', [[7], [3, 'isDelayCommission']]]], [[8], 'distributionType', [[7], [3, 'distributionType']]]],
                    [[8], 'DISTRIBUTION', [[7], [3, 'DISTRIBUTION']]]
                ]);
                Z(z[28]);
                Z(z[35]);
                Z(z[30]);
                Z([[7], [3, 'showBatchSetDialog']]);
                Z([3, 'hideBatchSetDialog']);
                Z([3, 'batchSetRate']);
                Z([[7], [3, 'maxCommissionRate']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'canMultiHelpSell']],
                    [
                        [2, '!=='],
                        [[7], [3, 'activityType']],
                        [[6], [[7], [3, 'ACTIVITY_TYPE']], [3, 'DISTRIBUTION_HELPER']]
                    ]
                ]);
                Z([[7], [3, 'noLimitCommissionGoods']]);
                Z([[7], [3, 'showBatchSetCostPriceDialog']]);
                Z([3, 'hideBatchSetCostPriceDialog']);
                Z([3, 'batchBatchSetCostPrice']);
                Z(z[30]);
                Z([3, 'aiy']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'activityType']],
                    [[6], [[7], [3, 'ACTIVITY_TYPE']], [3, 'DISTRIBUTION_HELPER']]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'canMultiHelpSell']]
                    ],
                    [
                        [2, '!=='],
                        [[7], [3, 'multiHelpSellType']],
                        [[6], [[7], [3, 'MULTI_SELL']], [3, 'copySell']]
                    ]
                ]);
                Z([3, 'handleTapPartHelpSell']);
                Z([3, 'dv6']);
                Z([3, 'wx/5a12.png']);
                Z([3, 'dv7']);
                Z(z[31]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'canMultiHelpSell']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'multiHelpSellType']],
                        [[6], [[7], [3, 'MULTI_SELL']], [3, 'shareSell']]
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[12], [[6], [[7], [3, 'promise']], [3, 'isEmpty']], [[5], [[7], [3, 'helpSellPromiseEditInfo']]]]
                ]);
                Z(z[26]);
                Z([3, 'a61 aiy']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'activiTabIndex']],
                        [1, 0]
                    ],
                    [
                        [2, '||'],
                        [[7], [3, 'noLimitCommissionGoods']],
                        [[7], [3, 'canMultiHelpSell']]
                    ]
                ]);
                Z([3, 'handleSearchGoods']);
                Z([3, 'du4']);
                Z([1, false]);
                Z([3, '搜索商品名称']);
                Z([3, 'color: #9c9c9c']);
                Z([[7], [3, 'searchKeyword']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[7], [3, 'distributionType']],
                            [[6], [[7], [3, 'DISTRIBUTION']], [3, 'COPY_STATIC']]
                        ],
                        [
                            [2, '!=='],
                            [[7], [3, 'activityType']],
                            [[6], [[7], [3, 'ACTIVITY_TYPE']], [3, 'DISTRIBUTION_HELPER']]
                        ]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'activiTabIndex']],
                        [1, 1]
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activityType']],
                    [[6], [[7], [3, 'ACTIVITY_TYPE']], [3, 'DISTRIBUTION_HELPER']]
                ]);
                Z([3, 'abd']);
                Z([3, 'loadMoreGoodsList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([3, '#f0f0f0']);
                Z([1, 1800]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'activityType']],
                        [[6], [[7], [3, 'ACTIVITY_TYPE']], [3, 'DISTRIBUTION_HELPER']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'distributionType']],
                        [[6], [[7], [3, 'DISTRIBUTION']], [3, 'COPY_STATIC']]
                    ]
                ]);
                Z([[7], [3, 'goodsList']]);
                Z([3, '*this']);
                Z([3, 'dv0']);
                Z([a, [3, 'goods-'], [[7], [3, 'item']]]);
                Z([3, 'r5']);
                Z([[6], [[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]], [3, 'goodsImg']]);
                Z([3, 'du6']);
                Z([[6], [[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]], [3, 'goodsDesc']]);
                Z([
                    [2, '!=='],
                    [[6], [[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]], [3, 'minSalary']],
                    [[6], [[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]], [3, 'maxSalary']]
                ]);
                Z(z[87]);
                Z(z[88]);
                Z([3, 'abe']);
                Z([a, z[90][1], z[90][2]]);
                Z(z[92]);
                Z(z[93]);
                Z([3, 'adg']);
                Z([[6], [[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]], [3, 'goodsGroupPurchase']]);
                Z(z[94]);
                Z(z[103]);
                Z(z[78]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activiTabIndex']],
                    [1, 0]
                ]);
                Z([3, 'dvj']);
                Z(z[5]);
                Z([
                    [9],
                    [[9], [[8], 'item', [[7], [3, 'item']]], [[8], 'goodsMap', [[7], [3, 'goodsMap']]]],
                    [
                        [8],
                        'disable',
                        [
                            [2, '||'],
                            [[6], [[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]], [3, 'scCommissionLimitStatus']],
                            [
                                [2, '&&'],
                                [[6], [[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]], [3, 'supplierRestrict']],
                                [[6], [[6], [[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]], [3, 'supplierRestrict']], [3, 'isCommissionRestrict']]
                            ]
                        ]
                    ]
                ]);
                Z([3, 'ProfitSet']);
                Z([[9], [[9], [[8], 'item', [[7], [3, 'item']]], [[8], 'goodsMap', [[7], [3, 'goodsMap']]]], [[8], 'isMulti', [1, true]]]);
                Z(z[111]);
                Z(z[110]);
                Z(z[111]);
                Z([[7], [3, 'enableCustomPriceLimit']]);
                Z([[7], [3, 'searchResultEmpty']]);
                Z([3, '暂无搜索结果']);
                Z([3, 'search']);
                Z(z[28]);
                Z([3, 'dv8 aiy']);
                Z([3, 'handleDeliveredTap']);
                Z([3, 'dv9']);
                Z([1, 0]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isDelayCommission']]
                ]);
                Z(z[122]);
                Z(z[123]);
                Z([1, 1]);
                Z([[7], [3, 'isDelayCommission']]);
                Z(z[111]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[7], [3, 'disable']],
                        [
                            [2, '!=='],
                            [[6], [[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]], [3, 'minPriceInYuan']],
                            [[6], [[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]], [3, 'maxPriceInYuan']]
                        ]
                    ],
                    [[6], [[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]], [3, 'goodsGroupPurchase']]
                ]);
                Z(z[103]);
                Z([3, '_wxModal']);
                Z([3, 'customPriceLimitDialog']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_29_4);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_4;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_29 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_29 = true;
        var x = [
            './packageCreate/pages/commissionDistribution/a/a.wxml',
            './packageCreate/pages/commissionDistribution/b/a.wxml',
            './packageCreate/pages/commissionDistribution/d/a.wxml',
            './packageCreate/pages/commissionDistribution/index.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_29_1();
            var cXQB = _mz(z, 'i', ['bind:cancel', 0, 'bind:confirm', 1, 'cancelText', 1, 'confirmText', 2], [], e, s, gg);
            _(r, cXQB);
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
            var z = gz$gwx10_XC_29_2();
            var oZQB = _v();
            _(r, oZQB);
            if (_oz(z, 0, e, s, gg)) {
                oZQB.wxVkey = 1;
                var c1QB = _mz(
                    z,
                    'i',
                    ['customWXContentSlot', -1, 'overDialog', -1, 'show', -1, 'wxModal', -1, 'bind:cancel', 1, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3, 'title', 4],
                    [],
                    e,
                    s,
                    gg
                );
                var o2QB = _v();
                _(c1QB, o2QB);
                if (_oz(z, 6, e, s, gg)) {
                    o2QB.wxVkey = 1;
                }
                o2QB.wxXCkey = 1;
                _(oZQB, c1QB);
            } else {
                oZQB.wxVkey = 2;
                var l3QB = _mz(z, 'i', ['bind:cancel', 7, 'bind:confirm', 1, 'cancelClass', 2, 'cancelText', 3, 'confirmText', 4, 'modalOptsClass', 5], [], e, s, gg);
                _(oZQB, l3QB);
            }
            oZQB.wxXCkey = 1;
            oZQB.wxXCkey = 3;
            oZQB.wxXCkey = 3;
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
            var z = gz$gwx10_XC_29_3();
            var t5QB = _v();
            _(r, t5QB);
            var e6QB = function (o8QB, b7QB, x9QB, gg) {
                var fARB = _v();
                _(x9QB, fARB);
                if (_oz(z, 2, o8QB, b7QB, gg)) {
                    fARB.wxVkey = 1;
                    var cBRB = _mz(z, 'v', ['bind:tap', 3, 'class', 1, 'data-index', 2], [], o8QB, b7QB, gg);
                    var hCRB = _v();
                    _(cBRB, hCRB);
                    if (_oz(z, 6, o8QB, b7QB, gg)) {
                        hCRB.wxVkey = 1;
                        var cERB = _mz(z, 'm', ['disabled', 7, 'select', 1], [], o8QB, b7QB, gg);
                        _(hCRB, cERB);
                    }
                    var oDRB = _v();
                    _(cBRB, oDRB);
                    if (_oz(z, 9, o8QB, b7QB, gg)) {
                        oDRB.wxVkey = 1;
                    }
                    hCRB.wxXCkey = 1;
                    hCRB.wxXCkey = 3;
                    oDRB.wxXCkey = 1;
                    _(fARB, cBRB);
                }
                fARB.wxXCkey = 1;
                fARB.wxXCkey = 3;
                return x9QB;
            };
            t5QB.wxXCkey = 4;
            _2z(z, 0, e6QB, e, s, gg, t5QB, 'item', 'index', 'index');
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
        d_[x[3]]['setting'] = function (e, s, r, gg) {
            var z = gz$gwx10_XC_29_4();
            var b = x[3] + ':setting';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageCreate/pages/commissionDistribution/index.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[3]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 58, e, s, gg);
                var xC = _v();
                _(oB, xC);
                if (_oz(z, 59, e, s, gg)) {
                    xC.wxVkey = 1;
                    var fE = _v();
                    _(xC, fE);
                    if (_oz(z, 60, e, s, gg)) {
                        fE.wxVkey = 1;
                        var hG = _mz(z, 'v', ['bind:tap', 61, 'class', 1], [], e, s, gg);
                        var oH = _mz(z, 'a', ['src', 63, 'vClass', 1], [], e, s, gg);
                        _(hG, oH);
                        _(fE, hG);
                    }
                    var cF = _v();
                    _(xC, cF);
                    if (_oz(z, 65, e, s, gg)) {
                        cF.wxVkey = 1;
                        var cI = _v();
                        _(cF, cI);
                        if (_oz(z, 66, e, s, gg)) {
                            cI.wxVkey = 1;
                        }
                        cI.wxXCkey = 1;
                    }
                    fE.wxXCkey = 1;
                    fE.wxXCkey = 3;
                    cF.wxXCkey = 1;
                } else {
                    xC.wxVkey = 2;
                }
                var oD = _v();
                _(oB, oD);
                if (_oz(z, 67, e, s, gg)) {
                    oD.wxVkey = 1;
                }
                xC.wxXCkey = 1;
                xC.wxXCkey = 3;
                oD.wxXCkey = 1;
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
        d_[x[3]]['commissionRate'] = function (e, s, r, gg) {
            var z = gz$gwx10_XC_29_4();
            var b = x[3] + ':commissionRate';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageCreate/pages/commissionDistribution/index.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[3]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 69, e, s, gg);
                var xC = _v();
                _(oB, xC);
                if (_oz(z, 70, e, s, gg)) {
                    xC.wxVkey = 1;
                }
                var cF = _mz(
                    z,
                    'eg',
                    ['isPlaceHolderAlignLeft', -1, 'bind:onSearch', 71, 'exClsSearchClass', 1, 'onBlurSearch', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5],
                    [],
                    e,
                    s,
                    gg
                );
                _(oB, cF);
                var oD = _v();
                _(oB, oD);
                if (_oz(z, 77, e, s, gg)) {
                    oD.wxVkey = 1;
                }
                var fE = _v();
                _(oB, fE);
                if (_oz(z, 78, e, s, gg)) {
                    fE.wxVkey = 1;
                }
                var hG = _n('v');
                _rz(z, hG, 'class', 79, e, s, gg);
                var cI = _mz(z, 's', ['bind:loadMore', 80, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'observerBgColor', 4, 'rootMargin', 5], [], e, s, gg);
                var oJ = _v();
                _(cI, oJ);
                if (_oz(z, 86, e, s, gg)) {
                    oJ.wxVkey = 1;
                    var lK = _v();
                    _(oJ, lK);
                    var aL = function (eN, tM, bO, gg) {
                        var xQ = _mz(z, 'v', ['class', 89, 'id', 1], [], eN, tM, gg);
                        var fS = _n('v');
                        _rz(z, fS, 'class', 91, eN, tM, gg);
                        var hU = _mz(z, 'a', ['src', 92, 'vClass', 1], [], eN, tM, gg);
                        _(fS, hU);
                        var cT = _v();
                        _(fS, cT);
                        if (_oz(z, 94, eN, tM, gg)) {
                            cT.wxVkey = 1;
                        }
                        cT.wxXCkey = 1;
                        _(xQ, fS);
                        var oR = _v();
                        _(xQ, oR);
                        if (_oz(z, 95, eN, tM, gg)) {
                            oR.wxVkey = 1;
                        }
                        oR.wxXCkey = 1;
                        _(bO, xQ);
                        return bO;
                    };
                    lK.wxXCkey = 4;
                    _2z(z, 87, aL, e, s, gg, lK, 'item', 'index', '*this');
                } else {
                    oJ.wxVkey = 2;
                    var oV = _v();
                    _(oJ, oV);
                    var cW = function (lY, oX, aZ, gg) {
                        var e2 = _mz(z, 'v', ['class', 98, 'id', 1], [], lY, oX, gg);
                        var b3 = _mz(z, 'a', ['src', 100, 'vClass', 1], [], lY, oX, gg);
                        _(e2, b3);
                        var o4 = _n('v');
                        _rz(z, o4, 'class', 102, lY, oX, gg);
                        var o6 = _n('v');
                        var f7 = _v();
                        _(o6, f7);
                        if (_oz(z, 103, lY, oX, gg)) {
                            f7.wxVkey = 1;
                        }
                        var c8 = _v();
                        _(o6, c8);
                        if (_oz(z, 104, lY, oX, gg)) {
                            c8.wxVkey = 1;
                        }
                        var h9 = _v();
                        _(o6, h9);
                        if (_oz(z, 105, lY, oX, gg)) {
                            h9.wxVkey = 1;
                        }
                        f7.wxXCkey = 1;
                        c8.wxXCkey = 1;
                        h9.wxXCkey = 1;
                        _(o4, o6);
                        var x5 = _v();
                        _(o4, x5);
                        if (_oz(z, 106, lY, oX, gg)) {
                            x5.wxVkey = 1;
                        } else {
                            x5.wxVkey = 2;
                            var o0 = _v();
                            _(x5, o0);
                            if (_oz(z, 107, lY, oX, gg)) {
                                o0.wxVkey = 1;
                                var cAB = _n('v');
                                _rz(z, cAB, 'class', 108, lY, oX, gg);
                                var oBB = _v();
                                _(cAB, oBB);
                                if (_oz(z, 109, lY, oX, gg)) {
                                    oBB.wxVkey = 1;
                                    var lCB = _v();
                                    _(oBB, lCB);
                                    var aDB = _oz(z, 111, lY, oX, gg);
                                    var tEB = _gd(x[3], aDB, e_, d_);
                                    if (tEB) {
                                        var eFB = _1z(z, 110, lY, oX, gg) || {};
                                        var cur_globalf = gg.f;
                                        lCB.wxXCkey = 3;
                                        tEB(eFB, eFB, lCB, gg);
                                        gg.f = cur_globalf;
                                    } else {
                                        _w(aDB, x[3], 15, 7341);
                                    }
                                    var bGB = _v();
                                    _(oBB, bGB);
                                    var oHB = _oz(z, 113, lY, oX, gg);
                                    var xIB = _gd(x[3], oHB, e_, d_);
                                    if (xIB) {
                                        var oJB = _1z(z, 112, lY, oX, gg) || {};
                                        var cur_globalf = gg.f;
                                        bGB.wxXCkey = 3;
                                        xIB(oJB, oJB, bGB, gg);
                                        gg.f = cur_globalf;
                                    } else {
                                        _w(oHB, x[3], 15, 7657);
                                    }
                                } else {
                                    oBB.wxVkey = 2;
                                    var fKB = _v();
                                    _(oBB, fKB);
                                    var cLB = _oz(z, 115, lY, oX, gg);
                                    var hMB = _gd(x[3], cLB, e_, d_);
                                    if (hMB) {
                                        var oNB = _1z(z, 114, lY, oX, gg) || {};
                                        var cur_globalf = gg.f;
                                        fKB.wxXCkey = 3;
                                        hMB(oNB, oNB, fKB, gg);
                                        gg.f = cur_globalf;
                                    } else {
                                        _w(cLB, x[3], 15, 7750);
                                    }
                                }
                                oBB.wxXCkey = 1;
                                _(o0, cAB);
                            } else {
                                o0.wxVkey = 2;
                                var cOB = _v();
                                _(o0, cOB);
                                if (_oz(z, 116, lY, oX, gg)) {
                                    cOB.wxVkey = 1;
                                }
                                cOB.wxXCkey = 1;
                            }
                            o0.wxXCkey = 1;
                        }
                        x5.wxXCkey = 1;
                        _(e2, o4);
                        _(aZ, e2);
                        return aZ;
                    };
                    oV.wxXCkey = 4;
                    _2z(z, 96, cW, e, s, gg, oV, 'item', 'index', '*this');
                }
                oJ.wxXCkey = 1;
                oJ.wxXCkey = 3;
                oJ.wxXCkey = 3;
                _(hG, cI);
                var oH = _v();
                _(hG, oH);
                if (_oz(z, 117, e, s, gg)) {
                    oH.wxVkey = 1;
                    var oPB = _mz(z, 'bw', ['hintText', 118, 'type', 1], [], e, s, gg);
                    _(oH, oPB);
                }
                oH.wxXCkey = 1;
                oH.wxXCkey = 3;
                _(oB, hG);
                xC.wxXCkey = 1;
                oD.wxXCkey = 1;
                fE.wxXCkey = 1;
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
        d_[x[3]]['settlement'] = function (e, s, r, gg) {
            var z = gz$gwx10_XC_29_4();
            var b = x[3] + ':settlement';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageCreate/pages/commissionDistribution/index.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[3]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 121, e, s, gg);
                var xC = _mz(z, 'v', ['bindtap', 122, 'class', 1, 'data-index', 2], [], e, s, gg);
                var oD = _n('m');
                _rz(z, oD, 'select', 125, e, s, gg);
                _(xC, oD);
                _(oB, xC);
                var fE = _mz(z, 'v', ['bindtap', 126, 'class', 1, 'data-index', 2], [], e, s, gg);
                var cF = _n('m');
                _rz(z, cF, 'select', 129, e, s, gg);
                _(fE, cF);
                _(oB, fE);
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
        d_[x[3]]['ProfitSet'] = function (e, s, r, gg) {
            var z = gz$gwx10_XC_29_4();
            var b = x[3] + ':ProfitSet';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageCreate/pages/commissionDistribution/index.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[3]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _v();
                _(r, oB);
                if (_oz(z, 131, e, s, gg)) {
                    oB.wxVkey = 1;
                }
                var xC = _v();
                _(r, xC);
                if (_oz(z, 132, e, s, gg)) {
                    xC.wxVkey = 1;
                }
                oB.wxXCkey = 1;
                xC.wxXCkey = 1;
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m3 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_29_4();
            var lGRB = _n('r');
            _rz(z, lGRB, 'style', 0, e, s, gg);
            var eJRB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lGRB, eJRB);
            var bKRB = _n('v');
            _rz(z, bKRB, 'class', 2, e, s, gg);
            var oLRB = _v();
            _(bKRB, oLRB);
            if (_oz(z, 3, e, s, gg)) {
                oLRB.wxVkey = 1;
                var xMRB = _v();
                _(oLRB, xMRB);
                if (_oz(z, 4, e, s, gg)) {
                    xMRB.wxVkey = 1;
                    var oNRB = _v();
                    _(xMRB, oNRB);
                    if (_oz(z, 5, e, s, gg)) {
                        oNRB.wxVkey = 1;
                        var fORB = _n('v');
                        _rz(z, fORB, 'class', 6, e, s, gg);
                        var cPRB = _v();
                        _(fORB, cPRB);
                        if (_oz(z, 7, e, s, gg)) {
                            cPRB.wxVkey = 1;
                            var hQRB = _mz(z, 'v', ['bindtap', 8, 'class', 1, 'data-type', 2], [], e, s, gg);
                            var oRRB = _mz(z, 'm', ['disabled', 11, 'select', 1], [], e, s, gg);
                            _(hQRB, oRRB);
                            _(cPRB, hQRB);
                            var cSRB = _mz(z, 'v', ['bindtap', 13, 'class', 1, 'data-type', 2], [], e, s, gg);
                            var oTRB = _mz(z, 'm', ['disabled', 16, 'select', 1], [], e, s, gg);
                            _(cSRB, oTRB);
                            _(cPRB, cSRB);
                        } else if (_oz(z, 18, e, s, gg)) {
                            cPRB.wxVkey = 2;
                        } else {
                            cPRB.wxVkey = 3;
                        }
                        cPRB.wxXCkey = 1;
                        cPRB.wxXCkey = 3;
                        _(oNRB, fORB);
                    }
                    oNRB.wxXCkey = 1;
                    oNRB.wxXCkey = 3;
                }
                var lURB = _mz(z, 'ls', ['bind:handleClick', 19, 'content', 1, 'hiddenTab', 2, 'tabIndex', 3, 'title', 4], [], e, s, gg);
                _(oLRB, lURB);
                var aVRB = _n('v');
                _rz(z, aVRB, 'class', 24, e, s, gg);
                var tWRB = _v();
                _(aVRB, tWRB);
                var eXRB = _oz(z, 26, e, s, gg);
                var bYRB = _gd(x[3], eXRB, e_, d_);
                if (bYRB) {
                    var oZRB = _1z(z, 25, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    tWRB.wxXCkey = 3;
                    bYRB(oZRB, oZRB, tWRB, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(eXRB, x[3], 9, 1897);
                }
                var x1RB = _v();
                _(aVRB, x1RB);
                var o2RB = _oz(z, 28, e, s, gg);
                var f3RB = _gd(x[3], o2RB, e_, d_);
                if (f3RB) {
                    var c4RB = _1z(z, 27, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    x1RB.wxXCkey = 3;
                    f3RB(c4RB, c4RB, x1RB, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(o2RB, x[3], 9, 2302);
                }
                var h5RB = _v();
                _(aVRB, h5RB);
                var o6RB = _oz(z, 30, e, s, gg);
                var c7RB = _gd(x[3], o6RB, e_, d_);
                if (c7RB) {
                    var o8RB = _1z(z, 29, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    h5RB.wxXCkey = 3;
                    c7RB(o8RB, o8RB, h5RB, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(o6RB, x[3], 9, 2430);
                }
                _(oLRB, aVRB);
                xMRB.wxXCkey = 1;
                xMRB.wxXCkey = 3;
            } else if (_oz(z, 31, e, s, gg)) {
                oLRB.wxVkey = 2;
                var l9RB = _n('v');
                _rz(z, l9RB, 'class', 32, e, s, gg);
                var a0RB = _v();
                _(l9RB, a0RB);
                var tASB = _oz(z, 34, e, s, gg);
                var eBSB = _gd(x[3], tASB, e_, d_);
                if (eBSB) {
                    var bCSB = _1z(z, 33, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    a0RB.wxXCkey = 3;
                    eBSB(bCSB, bCSB, a0RB, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(tASB, x[3], 9, 3285);
                }
                var oDSB = _v();
                _(l9RB, oDSB);
                var xESB = _oz(z, 36, e, s, gg);
                var oFSB = _gd(x[3], xESB, e_, d_);
                if (oFSB) {
                    var fGSB = _1z(z, 35, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    oDSB.wxXCkey = 3;
                    oFSB(fGSB, fGSB, oDSB, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(xESB, x[3], 9, 3542);
                }
                _(oLRB, l9RB);
            } else {
                oLRB.wxVkey = 3;
                var cHSB = _mz(z, 'ls', ['hiddenTab', -1, 'bind:handleClick', 37, 'content', 1, 'tabIndex', 2, 'title', 3], [], e, s, gg);
                _(oLRB, cHSB);
                var hISB = _n('v');
                _rz(z, hISB, 'class', 41, e, s, gg);
                var oJSB = _v();
                _(hISB, oJSB);
                var cKSB = _oz(z, 43, e, s, gg);
                var oLSB = _gd(x[3], cKSB, e_, d_);
                if (oLSB) {
                    var lMSB = _1z(z, 42, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    oJSB.wxXCkey = 3;
                    oLSB(lMSB, lMSB, oJSB, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(cKSB, x[3], 9, 4064);
                }
                var aNSB = _v();
                _(hISB, aNSB);
                var tOSB = _oz(z, 45, e, s, gg);
                var ePSB = _gd(x[3], tOSB, e_, d_);
                if (ePSB) {
                    var bQSB = _1z(z, 44, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    aNSB.wxXCkey = 3;
                    ePSB(bQSB, bQSB, aNSB, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(tOSB, x[3], 9, 4348);
                }
                var oRSB = _v();
                _(hISB, oRSB);
                var xSSB = _oz(z, 47, e, s, gg);
                var oTSB = _gd(x[3], xSSB, e_, d_);
                if (oTSB) {
                    var fUSB = _1z(z, 46, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    oRSB.wxXCkey = 3;
                    oTSB(fUSB, fUSB, oRSB, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(xSSB, x[3], 9, 4446);
                }
                _(oLRB, hISB);
            }
            var cVSB = _n('t');
            _(bKRB, cVSB);
            var hWSB = _n('t');
            _(bKRB, hWSB);
            oLRB.wxXCkey = 1;
            oLRB.wxXCkey = 3;
            oLRB.wxXCkey = 3;
            _(lGRB, bKRB);
            var aHRB = _v();
            _(lGRB, aHRB);
            if (_oz(z, 48, e, s, gg)) {
                aHRB.wxVkey = 1;
                var oXSB = _mz(z, 'lq', ['bind:cancel', 49, 'bind:confirm', 1, 'maxCommissionRate', 2, 'needSetMultiRate', 3, 'noLimitCommissionGoods', 4], [], e, s, gg);
                _(aHRB, oXSB);
            }
            var tIRB = _v();
            _(lGRB, tIRB);
            if (_oz(z, 54, e, s, gg)) {
                tIRB.wxVkey = 1;
                var cYSB = _mz(z, 'lr', ['bind:cancel', 55, 'bind:confirm', 1], [], e, s, gg);
                _(tIRB, cYSB);
            }
            var oZSB = _n('an');
            _rz(z, oZSB, 'id', 133, e, s, gg);
            _(lGRB, oZSB);
            var l1SB = _mz(z, 'i', ['customWXContentSlot', -1, 'highlightBtn', -1, 'overDialog', -1, 'wxModal', -1, 'id', 134], [], e, s, gg);
            _(lGRB, l1SB);
            aHRB.wxXCkey = 1;
            aHRB.wxXCkey = 3;
            tIRB.wxXCkey = 1;
            tIRB.wxXCkey = 3;
            _(r, lGRB);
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
                g = '$gwx10_XC_29';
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
    $gwx10_XC_29();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/commissionDistribution/a/a.wxml'] = [$gwx10_XC_29, './packageCreate/pages/commissionDistribution/a/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/commissionDistribution/a/a.wxml'] = $gwx10_XC_29('./packageCreate/pages/commissionDistribution/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/commissionDistribution/b/a.wxml'] = [$gwx10_XC_29, './packageCreate/pages/commissionDistribution/b/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/commissionDistribution/b/a.wxml'] = $gwx10_XC_29('./packageCreate/pages/commissionDistribution/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/commissionDistribution/d/a.wxml'] = [$gwx10_XC_29, './packageCreate/pages/commissionDistribution/d/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/commissionDistribution/d/a.wxml'] = $gwx10_XC_29('./packageCreate/pages/commissionDistribution/d/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/commissionDistribution/index.wxml'] = [$gwx10_XC_29, './packageCreate/pages/commissionDistribution/index.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/commissionDistribution/index.wxml'] = $gwx10_XC_29('./packageCreate/pages/commissionDistribution/index.wxml');
}
__wxRoute = 'packageCreate/pages/commissionDistribution/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/commissionDistribution/a/a.js';
define(
    'packageCreate/pages/commissionDistribution/a/a.js',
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

        var i = require('../../../../c');
        (0, i.p)({
            d: {
                commissionCostPriceYuan: ''
            },
            m: {
                inputChange(i) {
                    var { value: s } = i.detail;
                    this.s({
                        commissionCostPriceYuan: s
                    });
                },
                Gw(i) {
                    var s = i.detail.value;
                    var t = this.Gx(s);
                    this.s({
                        commissionCostPriceYuan: t
                    });
                },
                cancel() {
                    this.t('cancel');
                },
                Gx: (s) => i.N.price(100 * s, 100),
                confirm() {
                    var { commissionCostPriceYuan: i } = this;
                    var s = this.Gx(i);
                    this.t('confirm', {
                        commissionCostPriceYuan: s
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/commissionDistribution/a/a.js'
    }
);
require('./packageCreate/pages/commissionDistribution/a/a.js');
__wxRoute = 'packageCreate/pages/commissionDistribution/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/commissionDistribution/b/a.js';
define(
    'packageCreate/pages/commissionDistribution/b/a.js',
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

        var e = require('../../../../@babel/runtime/a');
        var i = require('../../../c');
        var t = require('../../../../c');
        require('../../../../n/bh/a');
        var a = /^\d+(\.\d{0,})?$/;
        (0, t.p)({
            d: {
                isCenter: false
            },
            p: {
                rate: [0, ''],
                multiRate: [0, ''],
                maxCommissionRate: [1, i.aD],
                needSetMultiRate: [2, false],
                noLimitCommissionGoods: [2, false]
            },
            m: {
                inputChange(i) {
                    var { value: a, isMulti: r } = (0, t.g)(i);
                    this.s(e(e({}, r ? 'multiRate' : 'rate', a), 'isCenter', '' !== a));
                },
                Gw(i) {
                    var { value: a, isMulti: r } = (0, t.g)(i);
                    var s = this.Gx(a, r);
                    this.s(e(e({}, r ? 'multiRate' : 'rate', s), 'isCenter', '' !== s));
                },
                cancel() {
                    this.t('cancel');
                },
                move() {},
                Gx(e, r) {
                    var { maxCommissionRate: s } = this;
                    var n = r ? i.aF : s;
                    var l = 0;
                    if ((e = e.trim().replace(/(\.)+/g, '.')) && a.test(e)) {
                        var m = e.split('');
                        if (m.includes('.')) {
                            var u = m.indexOf('.');
                            l = +('' + +m.slice(0, u).join('') + m.slice(u, u + i.aE + 1).join(''));
                        } else {
                            l = +e;
                        }
                        if (l > n) {
                            l = n;
                            (0, t.h)({
                                title: '佣金比例最高不可超过' + n + '%',
                                icon: 'none'
                            });
                        }
                    }
                    return l;
                },
                confirm() {
                    var { rate: e, multiRate: i } = this;
                    this.t('confirm', {
                        rate: this.Gx(e),
                        multiRate: this.Gx(i, true)
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/commissionDistribution/b/a.js'
    }
);
require('./packageCreate/pages/commissionDistribution/b/a.js');
__wxRoute = 'packageCreate/pages/commissionDistribution/d/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/commissionDistribution/d/a.js';
define(
    'packageCreate/pages/commissionDistribution/d/a.js',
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
        var e = require('../../../../c');
        (0, e.p)({
            p: {
                title: [0, ''],
                content: [4, []],
                tabIndex: [1, 0],
                hiddenTab: [2, true]
            },
            m: {
                handleClickTap(t) {
                    var { index: i } = (0, e.g)(t);
                    var { content: a } = this;
                    var { disableMsg: n } = a[i];
                    if (n) {
                        return this.$showToast({
                            title: n
                        });
                    }
                    a[i].disabled ||
                        this.t('handleClick', {
                            index: i
                        });
                },
                agP(i) {
                    var { index: a } = (0, e.g)(i);
                    var { content: n } = this;
                    var { description: d } = n[a];
                    this.$showModal(
                        t(
                            t({}, d),
                            {},
                            {
                                isInPage: true
                            }
                        )
                    );
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/commissionDistribution/d/a.js'
    }
);
require('./packageCreate/pages/commissionDistribution/d/a.js');
__wxRoute = 'packageCreate/pages/commissionDistribution/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/commissionDistribution/index.js';
define(
    'packageCreate/pages/commissionDistribution/index.js',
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

        var e = require('../../../@babel/runtime/y');
        var i = require('../../../@babel/runtime/a');
        var a = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var s = require('../../$/a5');
        var o = require('../../$/e2');
        var l = require('../../c');
        var r = require('../../$/fl');
        var n = require('../../$/fv');
        var c = ['unique', 'skuList'];
        var m = /^\d+(\.\d{0,})?$/;
        var u = (0, t.u)('wx/31ea');
        function p(e) {
            return e ? +(e / 1000).toFixed(l.aE) : 0;
        }
        (0, s.p)({
            pageProperties: l.aG,
            data: {
                HANDLE_DELIVERED_COMMISSION: l.aH,
                SELECTED_COMMISSION_SETTING: l.aI,
                MULTI_HELP_SELL_COMMISSION_SETTING: l.aJ,
                HELP_SELL_PROMISE: l.aK,
                ACTIVITY_TYPE: t.cm,
                activiTabIndex: 0,
                showBatchSetDialog: false,
                showBatchSetCostPriceDialog: false,
                allGoodsEnableMaxPriceYuan: 1 / 0,
                allGoodsEnableMinPriceYuan: 0,
                goodsList: [],
                goodsMap: {},
                searchKeyword: '',
                searchResultEmpty: false,
                hasMore: false,
                loading: false,
                distributionInfo: {},
                isDelayCommission: 0,
                supplyTips: '',
                showTab: true,
                isSupplyChain: false,
                isNewSettleChain: false,
                title: '复制帮卖设置',
                ActivityStatus: t.M,
                canModify: true,
                canShowFreePricingEntry: true,
                maxCommissionRate: l.aD,
                informType: t.gU.INFORM_ALL,
                commissionTypeOptions: l.aI,
                collectionActivityNo: '',
                PART_HELP_SELL_TYPE: l.az,
                type: l.az.ALL,
                helpSellUserDesignatedMap: {},
                DISTRIBUTION: l.aL,
                allowPartGoodsHelpSell: false,
                canMultiHelpSell: false,
                multiHelpSellType: l.aM.unset,
                MULTI_SELL: l.aM,
                isShowHelpSellRank: true,
                isMultiHelpSell: false,
                enableCustomPriceLimit: false,
                helpSellPromiseEditInfo: null,
                deliveryTimeList: [
                    {
                        type: l.aN.DAY,
                        label: '24小时'
                    },
                    {
                        type: l.aN.TWO_DAY,
                        label: '48小时'
                    },
                    {
                        type: l.aN.THREE_DAY,
                        label: '72小时'
                    },
                    {
                        type: l.aN.WEEK,
                        label: '7天内'
                    }
                ],
                afterSaleTimeList: [
                    {
                        type: l.aO.DAY,
                        label: '24小时'
                    },
                    {
                        type: l.aO.TWO_DAY,
                        label: '48小时'
                    },
                    {
                        type: l.aO.THREE_DAY,
                        label: '72小时'
                    }
                ],
                guideImgList: [
                    {
                        url: (0, t.u)('wx/db4a'),
                        top: 654,
                        height: 802
                    },
                    {
                        url: (0, t.u)('wx/8919'),
                        bottom: 168,
                        height: 762
                    },
                    {
                        url: (0, t.u)('wx/b61f'),
                        top: 176,
                        height: 478
                    }
                ],
                userInfo: {},
                currentUserInfo: {},
                isFirstCanCopyShare: false,
                canSetMultiHelpSell: false,
                isExpressOnly: false
            },
            checkPromiseTemplate() {
                this.$showToast({
                    title: '承诺时间可在[服务承诺]功能内进行设置'
                });
                return true;
            },
            onLoad() {
                var that = this;
                var i = this;
                this.loadIndex = 0;
                t.J.listen(
                    113,
                    (0, t._)(function (e) {
                        var a = false;
                        var s = false;
                        var {
                            list: n = [],
                            supplyTips: c = '',
                            distributionInfo: h,
                            distributionType: d,
                            activityType: y,
                            isModify: S,
                            collectionActivityNo: g,
                            isDesignateHelpSellUser: T,
                            isSupplyChain: M,
                            isNewSettleChain: C,
                            status: f,
                            isDelayCommission: P,
                            commissionConfigType: v,
                            helpSellUserDesignatedMap: I,
                            allowPartGoodsHelpSell: E,
                            isShowHelpSellRank: L,
                            canMultiHelpSell: R,
                            maxCommissionRate: D,
                            canShowFreePricingEntry: x,
                            multiLevelHelpSellInfoMap: N,
                            multiHelpSellType: w,
                            showLastHelpSellSet: G,
                            copyMyChain: H,
                            expressList: b,
                            informType: _ = t.gU.INFORM_ALL,
                            preDistribution: O,
                            helpSellPromiseEditInfo: Y
                        } = (0, t.dB)(e || {});
                        (0, t.c5)(i, 'staticData.preDistribution', O);
                        (0, l.a7)().setDistributionType(d);
                        n.sort((e, i) => {
                            var a = e.goodsGroupPurchase ? 1 : 0;
                            return (i.goodsGroupPurchase ? 1 : 0) - a;
                        });
                        var B = 0;
                        var A = 1 / 0;
                        var k = false;
                        var U = true;
                        var K = (n || []).map((e) => {
                            var {
                                galleryUrl: o = [],
                                supplyGoodsConfig: r = {},
                                unique: n,
                                priceInYuan: c,
                                skuList: d,
                                _goodsId: S,
                                goodsId: g,
                                goodsMaterialType: T,
                                scCommissionLimitStatus: M,
                                supplierRestrict: C = {}
                            } = e;
                            U = U && !M && !C.isCommissionRestrict;
                            if (T === l.h.SYNCHRONIZE) {
                                s = true;
                            }
                            e.goodsImg = (o[0] && o[0].url) || u;
                            var f = (e.skuList || []).some((e) => {
                                var { priceInYuan: i, groupPrice: a } = e;
                                return +i < l.aR || !!(a && +a < 100 * l.aR) || void 0;
                            });
                            var P = '';
                            var v = '';
                            var I = e.commissionCostPriceYuan;
                            var E = '';
                            var L = '';
                            if (Object.prototype.hasOwnProperty.call(h || {}, n)) {
                                var { commissionRate: R, multiCommissionRate: D } = h[n];
                                E = P = p(R);
                                L = v = p(D);
                                Object.assign(h[n], {
                                    commissionRate: R,
                                    multiCommissionRate: D
                                });
                            } else {
                                var { commissionRate: x, recMultiLevelCommissionRate: w } = r || {};
                                h[n] = {};
                                m.test(x) ? ((h[n].commissionRate = x), (E = P = p(x))) : (h[n].commissionRate = 0);
                                m.test(w) ? ((h[n].multiCommissionRate = w), (L = v = p(w))) : (h[n].multiCommissionRate = 0);
                            }
                            if (f) {
                                P = 0;
                                v = 0;
                                I = c;
                                h[n] = {
                                    commissionRate: 0,
                                    multiCommissionRate: 0
                                };
                                E = 0;
                                L = 0;
                            }
                            var G = [];
                            var H = [];
                            (d || []).forEach((e) => {
                                G.push(Number(e.priceInYuan));
                                if (e.groupPrice) {
                                    H.push(e.groupPrice);
                                }
                                if (e.commissionLimitMinPrice) {
                                    k = true;
                                }
                            });
                            var b = Math.min(...G);
                            var _ = Math.max(...G);
                            var O = i.getEmptyPrice(P, t.N.price((P || 0) * b, 100));
                            var Y = i.getEmptyPrice(v, t.N.price((v || 0) * O, 100));
                            var K = i.getEmptyPrice(P, t.N.price((P || 0) * _, 100));
                            var F = i.getEmptyPrice(v, t.N.price((v || 0) * K, 100));
                            e.minPriceInYuan = String(b);
                            e.maxPriceInYuan = String(_);
                            if (H.length > 0) {
                                a = true;
                                e.minGroupBuyPriceInYuan = t.N.price(Math.min(...H), 100);
                                e.maxGroupBuyPriceInYuan = t.N.price(Math.max(...H), 100);
                                e.minGroupBuySalary = t.N.price((P || 0) * e.minGroupBuyPriceInYuan, 100);
                                e.multiMinGroupBuySalary = t.N.price((v || 0) * e.minGroupBuySalary, 100);
                                e.maxGroupBuySalary = t.N.price((P || 0) * e.maxGroupBuyPriceInYuan, 100);
                                e.multiMaxGroupBuySalary = t.N.price((v || 0) * e.maxGroupBuySalary, 100);
                            }
                            if (y === t.cm.DISTRIBUTION_HELPER) {
                                var q = ((N || {})[g || S || ''] || {}).commissionRate;
                                var V = (v = p(q));
                                (0, t.c5)(h, n + '.commissionRate', q || 0);
                                e.showRate = V;
                                e.commissionRate = v;
                                e.minSecondYuan = O;
                                e.maxSecondYuan = K;
                                e.minFmtPrice = Number(O);
                                e.maxFmtPrice = Number(K);
                                e.minSalary = i.getEmptyPrice(O, t.N.price(Number(O) * (v || 0), 100));
                                e.maxSalary = i.getEmptyPrice(K, t.N.price(Number(K) * (v || 0), 100));
                                e.displayMinSecondYuan = Math.min(e.minSecondYuan, e.goodsGroupPurchase ? e.minGroupBuySalary : Number.MAX_VALUE);
                                e.displayMaxSecondYuan = Math.max(e.maxSecondYuan, e.goodsGroupPurchase ? e.maxGroupBuySalary : 0);
                                e.minGroupBuySalary = t.N.price(Number(e.minGroupBuySalary) * (v || 0), 100);
                                e.maxGroupBuySalary = t.N.price(Number(e.maxGroupBuySalary) * (v || 0), 100);
                                e.minSalary = Math.min(e.minSalary, e.goodsGroupPurchase ? e.minGroupBuySalary : Number.MAX_VALUE);
                                e.maxSalary = Math.max(e.maxSalary, e.goodsGroupPurchase ? e.maxGroupBuySalary : 0);
                                e.showSelfSalary =
                                    e.minSalary === e.maxSalary
                                        ? Math.round(100 * (e.displayMinSecondYuan - e.minSalary)) / 100
                                        : Math.round(100 * (e.displayMinSecondYuan - e.minSalary)) / 100 + '-' + Math.round(100 * (e.displayMaxSecondYuan - e.maxSalary)) / 100;
                            } else {
                                e.commissionRate = P;
                                e.multiCommissionRate = v;
                                e.commissionCostPriceYuan = I;
                                e.canDistribute = !f;
                                e.showRate = E;
                                e.multiShowRate = L;
                                A = Math.max(b, A);
                                B = Math.min(_, B);
                                e.minFmtPrice = b;
                                e.maxFmtPrice = _;
                                e.minSalary = O;
                                e.maxSalary = K;
                                e.multiMinSalary = Y;
                                e.multiMaxSalary = F;
                                e.disabled = f;
                            }
                            return e;
                        });
                        var F = b.filter((e) => e.expressStatus === o.E.VALID);
                        var q = 1 === F.length && F[0].expressType === t.bE.express;
                        var V = v === r.C.FREE_PRICING && d === l.aL.COPY_STATIC ? 1 : 0;
                        k = k && d === l.aL.COPY_STATIC && y !== t.cm.DISTRIBUTION_HELPER && 1 === V;
                        var $ = !S || f === t.M.PREVIEW;
                        var { deliveryTimeType: J = l.aN.NONE, afterSaleManagerTimeType: j = l.aO.NONE } = Y || {};
                        var z = {
                            activiTabIndex: V,
                            searchKeyword: '',
                            distributionInfo: h,
                            isExpressOnly: q,
                            multiHelpSellType: i.getDefaultMultiHelpSellType({
                                canMultiHelpSell: R,
                                isExpressOnly: q,
                                multiHelpSellType: w
                            }),
                            supplyTips: c,
                            isSupplyChain: M,
                            isNewSettleChain: C,
                            distributionType: d,
                            activityType: y,
                            ACTIVITY_TYPE: t.cm,
                            status: f,
                            isDelayCommission: +P,
                            title: d === l.aL.DIRECT_STATIC ? '分享帮卖设置' : i.title,
                            canModify: $,
                            collectionActivityNo: g,
                            type: l.aQ.ALL === T ? l.az.ALL : l.az.PART,
                            helpSellUserDesignatedMap: I,
                            allowPartGoodsHelpSell: E,
                            isShowHelpSellRank: L,
                            canMultiHelpSell: R,
                            noLimitCommissionGoods: U,
                            allGoodsEnableMaxPriceYuan: A,
                            allGoodsEnableMinPriceYuan: B,
                            maxCommissionRate: D,
                            canShowFreePricingEntry: x,
                            hasGroupBuyGoods: a,
                            hasSynchronizeGoods: s,
                            copyMyChain: H,
                            informType: _,
                            enableCustomPriceLimit: k,
                            helpSellPromiseEditInfo: {
                                deliveryTimeType: J,
                                deliverySelected: J !== l.aN.NONE,
                                afterSaleManagerTimeType: j,
                                afterSaleSelected: j !== l.aO.NONE
                            }
                        };
                        if (d === l.aL.COPY_STATIC && y !== t.cm.DISTRIBUTION_HELPER) {
                            var {
                                currentUserInfo: { isFirstCanCopyShare: Q, canMultiCopyHelpSell: W }
                            } = i;
                            z.isFirstCanCopyShare = Q;
                            z.canSetMultiHelpSell = Q || (W && q);
                        }
                        y === t.cm.DISTRIBUTION_HELPER
                            ? ((z.isMultiHelpSell = true), (z.maxCommissionRate = 100))
                            : D ||
                              (0, l.V)().then((e) => {
                                  i.setData({
                                      maxCommissionRate: e
                                  });
                              });
                        i._initGoodsStore(K);
                        Object.assign(z, i._getGoodsViewData());
                        i.setData(z);
                        return (0, t.d)(
                            function () {
                                if (d !== l.aL.COPY_STATIC || y !== t.cm.DISTRIBUTION_HELPER) {
                                    return (0, t.a8)(
                                        i.queryLastSetConfig({
                                            showLastHelpSellSet: G,
                                            distributionType: d,
                                            activityType: y
                                        })
                                    );
                                }
                            },
                            function () {
                                i._changeCommissionTypeOptions();
                            }
                        );
                    })
                );
                t.J.listen(154, function () {
                    that.onPartHelpSellInfoChange(...arguments);
                });
            },
            onUnload() {
                t.J.cancel(113);
                t.J.cancel(154);
                if (this.cancelSetSkuToCreateActivityV2) {
                    this.cancelSetSkuToCreateActivityV2();
                }
            },
            getEmptyPrice: (e, i) => ('' === e ? '' : i),
            setGoodsRate(e, i) {
                var { paramRate: a, rate: s, isMulti: o } = i;
                var { activityType: l } = this;
                l === t.cm.DISTRIBUTION_HELPER
                    ? ((e.minSalary = this.getEmptyPrice(a, t.N.price(e.displayMinSecondYuan * a, 100))),
                      (e.maxSalary = this.getEmptyPrice(a, t.N.price(e.displayMaxSecondYuan * a, 100))))
                    : o
                    ? ((e.multiMinGroupBuySalary = this.getEmptyPrice(a, t.N.price(a * e.minGroupBuySalary, 100))),
                      (e.multiMaxGroupBuySalary = this.getEmptyPrice(a, t.N.price(a * e.maxGroupBuySalary, 100))),
                      (e.multiMinSalary = this.getEmptyPrice(a, t.N.price(a * e.minSalary, 100))),
                      (e.multiMaxSalary = this.getEmptyPrice(a, t.N.price(a * e.maxSalary, 100))))
                    : ((e.minGroupBuySalary = this.getEmptyPrice(a, t.N.price(a * e.minGroupBuyPriceInYuan, 100))),
                      (e.maxGroupBuySalary = this.getEmptyPrice(a, t.N.price(a * e.maxGroupBuyPriceInYuan, 100))),
                      (e.minSalary = this.getEmptyPrice(a, t.N.price(a * e.minFmtPrice, 100))),
                      (e.maxSalary = this.getEmptyPrice(a, t.N.price(a * e.maxFmtPrice, 100))),
                      (e.multiMinGroupBuySalary = this.getEmptyPrice(a, t.N.price(e.multiCommissionRate * e.minGroupBuySalary, 100))),
                      (e.multiMaxGroupBuySalary = this.getEmptyPrice(a, t.N.price(e.multiCommissionRate * e.maxGroupBuySalary, 100))),
                      (e.multiMinSalary = this.getEmptyPrice(a, t.N.price(e.multiCommissionRate * e.minSalary, 100))),
                      (e.multiMaxSalary = this.getEmptyPrice(a, t.N.price(e.multiCommissionRate * e.maxSalary, 100))));
                e.showSelfSalary =
                    e.minSalary === e.maxSalary
                        ? Math.round(100 * (e.displayMinSecondYuan - e.minSalary)) / 100
                        : Math.round(100 * (e.displayMinSecondYuan - e.minSalary)) / 100 + '-' + Math.round(100 * (e.displayMaxSecondYuan - e.maxSalary)) / 100;
                o ? ((e.multiCommissionRate = a), (e.multiShowRate = s)) : ((e.commissionRate = a), (e.showRate = s));
            },
            _initGoodsStore(e) {
                this.goodsMap = e.reduce((e, i) => ((e[i.unique] = i), e), {});
                this.goodsKeys = e.map((e) => e.unique);
                this.viewKeys = this.goodsKeys;
                this.searchKey = '';
                this.loadIndex = 0;
            },
            _filterGoodsKeys(e) {
                var { goodsMap: i } = this;
                var a = this.goodsKeys || [];
                return e ? a.filter((a) => ((i[a] || {}).goodsName || '').toLowerCase().indexOf(e) > -1) : a;
            },
            _getGoodsViewData() {
                for (
                    var e = this.viewKeys || [],
                        { goodsMap: i } = this,
                        a = e.length < l.aP,
                        t = a ? e.length : Math.min(10, e.length),
                        s = {
                            goodsList: e.slice(0, t),
                            searchResultEmpty: !!this.searchKey && !e.length,
                            hasMore: !a && t < e.length,
                            loading: false
                        },
                        o = 0;
                    o < t;
                    o++
                ) {
                    var r = e[o];
                    s['goodsMap.' + r] = i[r];
                }
                this.loadIndex = t;
                return s;
            },
            handleSearchGoods(e) {
                var { value: i = '' } = e.detail || {};
                var t = (i || '').trim();
                var s = t.toLowerCase();
                s !== this.searchKey
                    ? ((this.searchKey = s),
                      (this.viewKeys = this._filterGoodsKeys(s)),
                      this.setData(
                          a(
                              {
                                  searchKeyword: t
                              },
                              this._getGoodsViewData()
                          )
                      ))
                    : this.setData({
                          searchKeyword: t
                      });
            },
            clearGoodsSearch(e) {
                this.searchKey = '';
                this.viewKeys = this.goodsKeys;
                this.setData(
                    a(
                        {
                            searchKeyword: ''
                        },
                        this._getGoodsViewData()
                    ),
                    e
                );
            },
            loadGoodsUntil(e, i) {
                var a = this.viewKeys || [];
                var t = Math.min(e, this.loadIndex + 10 - 1, a.length - 1);
                if (t < this.loadIndex) {
                    if (i) {
                        i();
                    }
                } else {
                    for (var { goodsMap: s } = this, o = {}, l = this.loadIndex; l <= t; l++) {
                        var r = a[l];
                        o['goodsList[' + l + ']'] = r;
                        o['goodsMap.' + r] = s[r];
                    }
                    o.hasMore = t + 1 < a.length;
                    this.setData(o, () => {
                        this.loadIndex = t + 1;
                        t < e ? this.loadGoodsUntil(e, i) : i && i();
                    });
                }
            },
            genNextPageData() {
                for (
                    var e = this.viewKeys || [],
                        { goodsMap: i } = this,
                        a = Math.min(this.loadIndex + 10, e.length),
                        t = {
                            hasMore: a < e.length
                        },
                        s = this.loadIndex;
                    s < a;
                    s++
                ) {
                    var o = e[s];
                    t['goodsList[' + s + ']'] = o;
                    t['goodsMap.' + o] = i[o];
                }
                this.loadIndex = a;
                return t;
            },
            refreshCurData() {
                for (var e = {}, { goodsMap: i } = this, a = 0; a < this.loadIndex; a++) {
                    var t = this.viewKeys[a];
                    e['goodsMap.' + t] = i[t];
                }
                return e;
            },
            loadMoreGoodsList: (0, t._)(function () {
                var that = this;
                return (0, t.G)(
                    (0, t.o)(
                        function () {
                            that.setData({
                                loading: true
                            });
                            return (0, t.f)(that.$setDataAsync(that.genNextPageData()), function () {
                                that.setData({
                                    loading: false
                                });
                            });
                        },
                        function (e) {
                            (0, t.aJ)({
                                e: e,
                                msg: 'loadMoreGoodsList error'
                            });
                        }
                    )
                );
            }),
            checkIsLimitPriceOrCommission() {
                var { isSupplyChain: e, isNewSettleChain: i } = this;
                if (!e && !i) {
                    return false;
                }
                var { goodsMap: a } = this;
                return (this.goodsKeys || []).some((e) => this.checkIsLimitPriceOrCommissionByItem(a[e]));
            },
            checkIsLimitPriceOrCommissionByItem: (e) =>
                (e.supplierRestrict && (e.supplierRestrict.isCommissionRestrict || e.supplierRestrict.isPriceRestrict)) ||
                e.scCommissionLimitStatus ||
                e.skuList.some((e) => e.scPriceLimitStatus),
            checkCanCustomCommission() {
                var { canMultiHelpSell: e, canShowFreePricingEntry: i } = this;
                return !e && i && !this.checkIsLimitPriceOrCommission();
            },
            queryLastSetConfig: (0, t._)(function (e) {
                var { distributionType: i, activityType: s, showLastHelpSellSet: o } = e;
                var that = this;
                var m = (0, l.a7)();
                if (o) {
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                a(
                                    a({}, l.aU),
                                    {},
                                    {
                                        data: {
                                            query_supply_copy_config: i === l.aL.COPY_STATIC,
                                            query_supply_share_config: i === l.aL.DIRECT_STATIC
                                        }
                                    }
                                )
                            )
                            .catch(t.e),
                        function (e) {
                            e = e || {};
                            var { lastSupplyCopyConfig: o, lastSupplyShareConfig: u } = e.result || {};
                            return (function () {
                                if ((i === l.aL.COPY_STATIC && o) || (i === l.aL.DIRECT_STATIC && u)) {
                                    return (function () {
                                        if (i === l.aL.COPY_STATIC) {
                                            var { supplyTypeList: e, allowPartGoodsHelpSell: p, isShowHelpSellRank: h, canMultiHelpSell: d } = o || {};
                                            var y = (0, n.g)({
                                                supplyTypeList: e,
                                                activityType: s
                                            });
                                            var S = y === r.C.FREE_PRICING && i === l.aL.COPY_STATIC ? 1 : 0;
                                            if (1 === S && !that.checkCanCustomCommission()) {
                                                return;
                                            }
                                            return (0, t.f)(that.confirmUseLastSetConfig(), function (e) {
                                                if (e) {
                                                    if (1 === S) {
                                                        m.setCommissionConfigType(r.C.FREE_PRICING);
                                                    }
                                                    that.setData(
                                                        a(
                                                            {
                                                                allowPartGoodsHelpSell: p,
                                                                isShowHelpSellRank: h,
                                                                canMultiHelpSell: d,
                                                                commissionConfigType: y,
                                                                activiTabIndex: S
                                                            },
                                                            that.handleSetConfig(o)
                                                        )
                                                    );
                                                }
                                            });
                                        }
                                        return (0, t.f)(that.confirmUseLastSetConfig(), function (e) {
                                            if (e) {
                                                that.setData(a({}, that.handleSetConfig(u)));
                                            }
                                        });
                                    })();
                                }
                            })();
                        }
                    );
                }
            }),
            confirmUseLastSetConfig: (0, t._)(function () {
                return (0, t.f)(
                    t.w.showModal({
                        title: '是否沿用上次设置？',
                        content: '与上次开团的选填项功能设置相同',
                        cancelText: '否',
                        confirmText: '是',
                        confirmColor: '#07C160'
                    }),
                    function (e) {
                        return e.confirm;
                    }
                );
            }),
            handleSetConfig(e) {
                if (void 0 === e) {
                    e = {};
                }
                var { isDesignateHelpSellUser: i, isDelayCommission: a, designateHelpSellUserNoList: t } = e;
                return {
                    helpSellUserDesignatedMap: (t || []).reduce((e, i) => ((e[i] = l.aA.selected), e), {}),
                    type: l.aQ.ALL === i ? l.az.ALL : l.az.PART,
                    isDelayCommission: a,
                    isDesignateHelpSellUser: i
                };
            },
            handleClickTap(e) {
                var { activiTabIndex: i, hasGroupBuyGoods: a } = this;
                var { index: s } = (0, t.g)(e);
                if (i !== +s) {
                    a
                        ? (0, t.h)({
                              title: '拼团商品不支持自由定价',
                              icon: 'none'
                          })
                        : this.setData({
                              activiTabIndex: +s
                          });
                }
            },
            handleDeliveredTap(e) {
                var { isDelayCommission: i, canModify: a, activityType: s } = this;
                var o = '';
                s === t.cm.DISTRIBUTION_HELPER ? (o = '结款方式由供货团长设置，不可更改') : a || (o = '已发布的团购不允许修改发放佣金方式');
                if (o) {
                    (0, t.h)({
                        title: o,
                        icon: 'none'
                    });
                } else {
                    var { index: l } = (0, t.g)(e);
                    if (+i !== l) {
                        this.setData({
                            isDelayCommission: l
                        });
                    }
                }
            },
            handleInput(e) {
                var { unique: i } = (0, t.g)(e);
                var a = this.goodsMap[i] || {};
                var { disabled: s } = a;
                var { isMultiHelpSell: o } = this;
                if (s) {
                    this.$showToast({
                        title: (o ? '佣金' : '团购价') + '低于' + l.aR + '元的商品，暂不支持分佣'
                    });
                }
            },
            showBatchSetDialog() {
                var { activiTabIndex: e } = this;
                (this.goodsKeys || []).length
                    ? 0 === e
                        ? this.setData({
                              showBatchSetDialog: true
                          })
                        : this.setData({
                              showBatchSetCostPriceDialog: true
                          })
                    : (0, t.h)({
                          title: '暂无商品',
                          icon: 'none'
                      });
            },
            batchSetRate(e) {
                var { rate: i = 0, multiRate: a = 0 } = e.detail || {};
                var { canMultiHelpSell: s, activityType: o, noLimitCommissionGoods: l } = this;
                if (l) {
                    this._batchSetRate(i, i);
                }
                if (s && o !== t.cm.DISTRIBUTION_HELPER) {
                    this._batchSetRate(a, a, true);
                }
                this.setData({
                    showBatchSetDialog: false
                });
            },
            hideBatchSetCostPriceDialog() {
                this.setData({
                    showBatchSetCostPriceDialog: false
                });
            },
            batchBatchSetCostPrice(e) {
                var { commissionCostPriceYuan: i } = e.detail || {};
                var { allGoodsEnableMaxPriceYuan: t, allGoodsEnableMinPriceYuan: s } = this;
                i - t <= 0 && i - s >= 0
                    ? (this.goodsKeys.forEach((e) => {
                          var t = this.goodsMap[e];
                          var { skuList: s, canDistribute: o } = t;
                          t.skuList = s.map((e) => {
                              var t = o
                                  ? this.getCostPrice({
                                        originPriceYuan: i,
                                        skuInfo: e
                                    })
                                  : '0';
                              return a(
                                  a({}, e),
                                  {},
                                  {
                                      commissionCostPriceYuan: t
                                  }
                              );
                          });
                      }),
                      this.setData(
                          a(
                              {
                                  showBatchSetCostPriceDialog: false
                              },
                              this.refreshCurData()
                          )
                      ))
                    : this.$showToast({
                          title: '当前设置供货价高于部分商品团购价，请重新设置'
                      });
            },
            handleFixedChange(e) {
                var { distributionInfo: a, maxCommissionRate: s } = this;
                var { isMulti: o, unique: r } = e.currentTarget.dataset;
                var n = this.goodsMap[r];
                if (n) {
                    var c = o ? l.aF : s;
                    var { minFmtPrice: u, displayMinSecondYuan: h, minSalary: d } = n;
                    var { value: y = '' } = e.detail;
                    var S = '';
                    var g = '';
                    var T = '';
                    if ((y = y.trim().replace(/(\.)+/g, '.')) && m.test(y)) {
                        S = Math.floor((y / 10) * 1000) / 100;
                        if ((g = T = p(o ? (y / d) * 100000 : (y / u) * 100000)) > c) {
                            (S = t.N.price(c * u, 100)),
                                (g = c),
                                (T = c),
                                (0, t.h)({
                                    title: '佣金比例最高不可超过' + c + '%',
                                    icon: 'none'
                                });
                        }
                    }
                    if (o) {
                        n.multiMinSalary = Math.min(S, n.minSalary);
                        n.multiMaxSalary = Math.min(S, n.maxSalary);
                        n.multiCommissionRate = T;
                        n.multiShowRate = g;
                        (0, t.c5)(a, r + '.multiCommissionRate', +(1000 * T).toFixed(0));
                    } else {
                        n.minSalary = S;
                        n.maxSalary = S;
                        n.commissionRate = T;
                        n.showRate = g;
                        n.showSelfSalary = Math.round(100 * (h - S)) / 100;
                        (0, t.c5)(a, r + '.commissionRate', +(1000 * T).toFixed(0));
                        var M = t.N.price(n.multiCommissionRate * S, 100);
                        n.multiMinSalary = M;
                        n.multiMaxSalary = M;
                    }
                    this.setData(i(i({}, 'goodsMap.' + r, n), 'distributionInfo', a));
                }
            },
            _batchSetRate(e, i, s, o) {
                if (void 0 === s) {
                    s = false;
                }
                var { distributionInfo: r, goodsMap: n } = this;
                (o ? o.map((e) => n[e]).filter(Boolean) : (this.goodsKeys || []).map((e) => n[e])).forEach((a) => {
                    a.minFmtPrice < l.aR ||
                        (this.setGoodsRate(a, {
                            paramRate: i,
                            rate: e,
                            isMulti: s
                        }),
                        (0, t.c5)(r, a.unique + '.' + (s ? 'multiCommissionRate' : 'commissionRate'), +(1000 * i).toFixed(0)));
                });
                this.setData(
                    a(
                        {
                            distributionInfo: r
                        },
                        this.refreshCurData()
                    )
                );
            },
            handlePercentChange(e) {
                var { isMulti: i, unique: a, value: s } = (0, t.g)(e);
                var { maxCommissionRate: o } = this;
                var r = i ? l.aF : o;
                var n = '';
                var c = '';
                if ((s = s.trim().replace(/(\.)+/g, '.')) && m.test(s)) {
                    var u = s.split('');
                    if (u.includes('.')) {
                        var p = u.indexOf('.');
                        var h = +u.slice(0, p).join('');
                        var d = u.slice(p, p + l.aE + 1).join('');
                        n = +('' + h + d);
                        c = +('' + h + d);
                    } else {
                        n = +s;
                        c = +s;
                    }
                    if (n > r) {
                        n = r;
                        c = r;
                        (0, t.h)({
                            title: '佣金比例最高不可超过' + r + '%',
                            icon: 'none'
                        });
                    }
                }
                this._batchSetRate(n, c, i, [a]);
            },
            handleCostPriceChange(e) {
                var { unique: a } = e.currentTarget.dataset;
                var { value: t = '' } = e.detail;
                var s = this.goodsMap[a];
                if (s) {
                    var o = (0, l.a7)();
                    var { status: r, errMsg: n, value: c } = o.checkCostPrice(t, s);
                    if ('error' === r) {
                        this.$showToast({
                            title: n,
                            duration: l.a8
                        });
                    }
                    this.setData(i({}, 'goodsMap.' + a + '.skuList[0].commissionCostPriceYuan', c));
                }
            },
            handleCommissionLimitMinPriceChange(e) {
                var { unique: a, value: s = '' } = (0, t.g)(e);
                var o = this.goodsMap[a];
                if (o) {
                    var r = (0, l.a7)();
                    var { errMsg: n, value: c } = r.checkCommissionLimitMinPrice(s, o);
                    if (n) {
                        this.$showToast({
                            title: n,
                            duration: l.a8
                        });
                    }
                    this.setData(i({}, 'goodsMap.' + a + '.skuList[0].commissionLimitMinPriceYuan', c));
                }
            },
            getCostPrice(e) {
                var { originPriceYuan: i, skuInfo: a } = e;
                var { priceInYuan: s } = a;
                return Math.min(t.N.price(100 * i, 100), s);
            },
            handleTapPartHelpSell(e) {
                var { collectionActivityNo: i = '', type: a, helpSellUserDesignatedMap: s, copyMyChain: o } = this;
                t.J.trigger(155, {
                    map: s
                });
                var l = o ? '' : i;
                (0, t.O)({
                    url: t.L.chooseHelpSell,
                    params: {
                        collection_activity_no: l,
                        type: a
                    }
                });
            },
            handlerTextareaInput(e) {
                var { value: i } = e.detail;
                (0, t.c5)(this, 'supplyTips', i);
            },
            handlerTextareaChange(e) {
                var { value: i } = e.detail;
                this.setData({
                    supplyTips: i
                });
            },
            cancelDistribution: (0, t._)(function () {
                var { activityType: e, canModify: i, informType: a, canMultiHelpSell: s, multiHelpSellType: o } = this;
                if (i || e === t.cm.NORMAL || (0, t.k)(this.staticData, 'preDistribution') === l.aL.UNSET) {
                    return s && e === t.cm.DISTRIBUTION_HELPER && o === l.aM.copySell
                        ? (0, t.h)({
                              title: '复制复制帮卖团不能取消帮卖'
                          })
                        : (0, t.d)(
                              function () {
                                  if (a === t.gU.INFORM_HELPSELLER) {
                                      return (0, t.a8)(
                                          (0, t.aj)({
                                              title: '非帮卖团的开团通知默认推送给全部订阅用户，可前往团购设置修改',
                                              duration: 2500
                                          })
                                      );
                                  }
                              },
                              function () {
                                  t.J.trigger(115);
                                  (0, t.dy)();
                              }
                          );
                }
                (0, t.h)({
                    title: '已发布的帮卖团不能取消帮卖',
                    icon: 'none'
                });
            }),
            goToKnownHelpSell() {
                (0, t.T)({
                    pageName: 'ktt_help_sell',
                    params: {
                        is_share: 1 === this.distributionType ? '' : 'true'
                    }
                });
            },
            hideBatchSetDialog() {
                this.setData({
                    showBatchSetDialog: false
                });
            },
            onPartHelpSellInfoChange(e) {
                var { type: i = l.az.ALL, helpSellUserDesignatedMap: a = {} } = e;
                this.setData({
                    type: i,
                    helpSellUserDesignatedMap: a
                });
            },
            getShowGoodsName(e) {
                if (void 0 === e) {
                    e = '';
                }
                var i = e.length;
                return i <= 9 ? e : (0, t.eK)(e, 4) + '...' + e.slice((0, t.eK)(e, i - 4).length);
            },
            scrollToGoodsCard(e) {
                var i = (this.viewKeys || []).indexOf(e);
                var a = () => {
                    (0, t.gi)(this, '#goods-' + e, {
                        skipNavBar: true
                    });
                };
                -1 === i && this.searchKey ? this.clearGoodsSearch(() => this.scrollToGoodsCard(e)) : i > -1 && i >= this.loadIndex ? this.loadGoodsUntil(i, a) : a();
            },
            confirmDistribution() {
                var that = this;
                var s = (this.goodsKeys || []).map((e) => this.goodsMap[e]);
                var {
                    activityType: o,
                    distributionType: n,
                    distributionInfo: u,
                    supplyTips: p,
                    type: h,
                    isDelayCommission: d,
                    helpSellUserDesignatedMap: y,
                    allowPartGoodsHelpSell: S,
                    activiTabIndex: g,
                    isShowHelpSellRank: T,
                    canMultiHelpSell: M,
                    isMultiHelpSell: C,
                    multiHelpSellType: f,
                    helpSellPromiseEditInfo: P
                } = this;
                var v = this.enableCustomPriceLimit && 1 === g;
                if (0 === g) {
                    var I = false;
                    var E = (s || []).filter((e) => ((I = I || e.commissionRate > 50), !m.test(e.commissionRate)));
                    if (E.length) {
                        var { goodsName: L, unique: R } = E[0] || {};
                        var D = this.getShowGoodsName(L);
                        this.scrollToGoodsCard(R);
                        return void (0, t.h)({
                            title: D + '商品请设置佣金',
                            icon: 'none'
                        });
                    }
                } else {
                    for (
                        var x,
                            N = function () {
                                var { goodsName: e, skuList: a, canDistribute: o, unique: r } = s[w];
                                var n = that.getShowGoodsName(e);
                                var c = new t.bN({
                                    errorPrefix: n + '商品'
                                });
                                a.forEach((e) => {
                                    var { commissionCostPriceYuan: i, commissionLimitMinPriceYuan: a } = e;
                                    c.add('equalValue', !i || (o && !+i), true, '请设置供货价');
                                    if (a) {
                                        (0, l.a5)(c, a, i);
                                    }
                                });
                                var m = c.validate();
                                if (m) {
                                    return {
                                        v:
                                            (that.scrollToGoodsCard(r),
                                            that.$showToast({
                                                title: m
                                            }))
                                    };
                                }
                            },
                            w = 0,
                            G = (s || []).length;
                        w < G;
                        w++
                    ) {
                        if ((x = N())) {
                            return x.v;
                        }
                    }
                }
                var H = {};
                if (C) {
                    var b = {};
                    (s || []).forEach((e) => {
                        var { unique: i, goodsId: s, _goodsId: o } = e;
                        var l = s || o;
                        b[l] = a(
                            a({}, b[l] || {}),
                            {},
                            {
                                commissionRate: (0, t.k)(u, i + '.commissionRate') || 0
                            }
                        );
                    });
                    H = {
                        multiLevelHelpSellInfoMap: b,
                        isDelayCommission: d,
                        supplyTips: p
                    };
                } else {
                    M ||
                        Object.keys(u).forEach((e) => {
                            delete u[e].multiCommissionRate;
                        });
                    var _ = (0, l.a7)();
                    var O = 0 === g ? r.C.COMMISSION_RATE : r.C.FREE_PRICING;
                    H = {
                        isDelayCommission: d,
                        distributionInfo: u,
                        goodsList:
                            0 !== g
                                ? s.map((i) => {
                                      var { unique: t, skuList: s } = i;
                                      var o = e(i, c);
                                      return a(
                                          a({}, o),
                                          {},
                                          {
                                              unique: t,
                                              skuList: (0, l.F)(
                                                  s.map((e) =>
                                                      a(
                                                          a({}, e),
                                                          {},
                                                          {
                                                              commissionLimitMinPriceYuan: v ? e.commissionLimitMinPriceYuan : void 0
                                                          }
                                                      )
                                                  )
                                              )
                                          }
                                      );
                                  })
                                : [],
                        supplyTips: p,
                        isDesignateHelpSellUser: l.aQ[h],
                        helpSellUserDesignatedMap: y,
                        allowPartGoodsHelpSell: S,
                        isShowHelpSellRank: T,
                        canMultiHelpSell: M,
                        commissionConfigType: O,
                        multiHelpSellType: f
                    };
                    if (n === l.aL.COPY_STATIC && o !== t.cm.DISTRIBUTION_HELPER && P) {
                        var { deliveryTimeType: Y, afterSaleManagerTimeType: B } = P;
                        H.helpSellPromiseEditInfo = {
                            deliveryTimeType: Y,
                            afterSaleManagerTimeType: B
                        };
                    }
                    _.setCommissionConfigType(O);
                }
                if (M && f === l.aM.copySell) {
                    Object.assign(H, {
                        allowPartGoodsHelpSell: false,
                        isDesignateHelpSellUser: l.aQ.ALL,
                        helpSellUserDesignatedMap: {}
                    });
                }
                t.J.trigger(114, H);
                (0, t.dy)();
            },
            changeSwitch(e) {
                var { path: a, value: s } = (0, t.g)(e);
                this.setData(i({}, a, s));
            },
            getDefaultMultiHelpSellType(e) {
                var { canMultiHelpSell: i = this.canMultiHelpSell, isExpressOnly: a = this.isExpressOnly, multiHelpSellType: t = this.multiHelpSellType } = e;
                return i ? (t !== l.aM.unset && t ? t : a && this.currentUserInfo.canMultiCopyHelpSell ? l.aM.copySell : l.aM.shareSell) : l.aM.unset;
            },
            changeSecondShareSellSwitch(e) {
                var { value: i } = e.detail || {};
                var { activiTabIndex: a, canModify: t, multiHelpSellType: s, isFirstCanCopyShare: o } = this;
                var r = o
                    ? this.getDefaultMultiHelpSellType({
                          canMultiHelpSell: i
                      })
                    : l.aM.copySell;
                var n = i ? r : s;
                if (t) {
                    this.setData({
                        canMultiHelpSell: i,
                        activiTabIndex: i ? 0 : a,
                        multiHelpSellType: n
                    });
                    this._changeCommissionTypeOptions();
                }
            },
            _changeCommissionTypeOptions() {
                var { canMultiHelpSell: e } = this;
                var i = l.aI;
                e
                    ? (i = l.aJ)
                    : this.checkIsLimitPriceOrCommission() &&
                      (i = [
                          l.aS,
                          a(
                              a({}, l.aT),
                              {},
                              {
                                  disabled: true,
                                  disableMsg: '该团购暂不可设置自由定价'
                              }
                          )
                      ]);
                this.setData({
                    commissionTypeOptions: i
                });
            },
            handleClickCostPrice(e) {
                var { unique: i } = (0, t.g)(e);
                var { enableCustomPriceLimit: a } = this;
                var s = this.goodsMap[i];
                if (s) {
                    var { needGoToMulSku: o, skuList: r } = s;
                    if (o) {
                        t.J.trigger(124, {
                            skuList: (0, l.F)((0, l.a9)(r)),
                            editConfig: {
                                canEditPrice: false,
                                canEditCostPrice: true,
                                showCostPrice: true,
                                canEditLimitMinPrice: a,
                                showLimitMinPrice: a,
                                showPrice: true,
                                showQuantity: false,
                                showImage: false,
                                showBatSetQuantity: false,
                                showBatSetPrice: false
                            },
                            isFrom: true
                        });
                        if (this.cancelSetSkuToCreateActivityV2) {
                            this.cancelSetSkuToCreateActivityV2();
                        }
                        this.cancelSetSkuToCreateActivityV2 = t.J.listen(141, (e) => {
                            var { skuList: a } = e;
                            var t = this.goodsMap[i];
                            if (t) {
                                var s = (0, l.D)(a, t);
                                Object.assign(t, s);
                                this.setData(Object.keys(s).reduce((e, a) => ((e['goodsMap.' + i + '.' + a] = s[a]), e), {}));
                            }
                        });
                        (0, t.O)({
                            url: t.L.addGoodsMultiSpec
                        });
                    }
                }
            },
            checkCanModify() {
                this.canModify ||
                    (0, t.h)({
                        title: '已发布的团购不可修改',
                        icon: 'none'
                    });
            },
            handleAddIntroduce(e) {
                var { index: i } = (0, t.g)(e);
                var { supplyTips: a } = this;
                var s = l.aK[i] || '';
                var o = a.length > 0 ? a + '，' + s : s;
                o.length > 100
                    ? (0, t.h)({
                          title: '帮卖说明不能大于100个字',
                          icon: 'none'
                      })
                    : this.setData({
                          supplyTips: o
                      });
            },
            switchMultiHelpSellType(e) {
                var { type: i } = (0, t.g)(e);
                var {
                    isExpressOnly: a,
                    canModify: s,
                    currentUserInfo: { canMultiCopyHelpSell: o }
                } = this;
                var r = parseInt(i, 10);
                var n = r === l.aM.copySell;
                if (!s) {
                    return this.$showToast({
                        title: '已发布的团购不可修改'
                    });
                }
                if (n) {
                    if (!o) {
                        return this.$showToast({
                            title: '敬请期待'
                        });
                    }
                    if (!a) {
                        return this.$showModal({
                            content: '复制-复制帮卖团只支持快递物流，暂不支持其他物流方式',
                            showCancel: false
                        });
                    }
                }
                this.setData({
                    multiHelpSellType: r
                });
            },
            showProfitIntroDialog() {
                this.$showModal({
                    title: '佣金比例说明',
                    content: '三级帮卖佣金需要在二级帮卖佣金里支出，因此二级帮卖佣金需大于三级帮卖佣金，三级帮卖佣金和比例为选填',
                    showCancel: false,
                    confirmText: '知道了'
                });
            },
            toggleCustomPriceLimitEnable() {
                this.setData({
                    enableCustomPriceLimit: !this.enableCustomPriceLimit
                });
            },
            showCustomPriceLimitModal() {
                this.$showModal({
                    id: 'customPriceLimitDialog',
                    title: '设置控价',
                    showCancel: false,
                    confirmText: '知道了'
                });
            },
            handlePromiseSelect(e) {
                if (!this.checkPromiseTemplate()) {
                    var { path: i, type: a, value: s } = (0, t.g)(e);
                    var { helpSellPromiseEditInfo: o } = this;
                    (a && a === o[i]) ||
                        (a
                            ? o[i] !== a && ((o[i] = a), 'deliveryTimeType' === i ? (o.deliverySelected = true) : 'afterSaleManagerTimeType' === i && (o.afterSaleSelected = true))
                            : 'deliveryTimeType' === i
                            ? ((o[i] = s ? l.aN.THREE_DAY : l.aN.NONE), (o.deliverySelected = s))
                            : 'afterSaleManagerTimeType' === i && ((o[i] = s ? l.aO.TWO_DAY : l.aO.NONE), (o.afterSaleSelected = s)),
                        this.setData({
                            helpSellPromiseEditInfo: o
                        }));
                }
            },
            removeHelpSellEditInfo: (0, t._)(function () {
                var that = this;
                return (0, t.f)(
                    (0, t.eQ)({
                        content: '关闭后无法恢复，是否仍要关闭？',
                        confirmText: '确定'
                    }),
                    function (i) {
                        if (null == i ? void 0 : i.confirm) {
                            that.setData({
                                helpSellPromiseEditInfo: null
                            });
                        }
                    }
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/commissionDistribution/index.js'
    }
);
require('./packageCreate/pages/commissionDistribution/index.js');
