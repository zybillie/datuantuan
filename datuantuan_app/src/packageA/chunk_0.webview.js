$gwx6_XC_0 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_0 || [];
        function gz$gwx6_XC_0_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[7], [3, 'orderUserCnt']],
                        [1, 2]
                    ],
                    [[7], [3, 'showOldFollow']]
                ]);
                Z([3, 'uc']);
                Z([3, 'ud']);
                Z([3, 'item']);
                Z([[7], [3, 'orderUserAvatarList']]);
                Z([3, 'index']);
                Z([
                    a,
                    [3, 'ue '],
                    [
                        [2, '?:'],
                        [
                            [2, '=='],
                            [[7], [3, 'index']],
                            [1, 0]
                        ],
                        [1, 'uh'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'uf ug']);
                Z([3, 'ui']);
                Z([3, 'uj']);
                Z([3, ' 已有 ']);
                Z([3, 'uk']);
                Z([a, [3, ' '], [[7], [3, 'orderUserCnt']], [3, ' ']]);
                Z(z[10]);
                Z([3, ' 个社群好友购买 ']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1;
        }
        function gz$gwx6_XC_0_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, '_5']);
                Z([3, 'abq']);
                Z([3, 'abr']);
                Z([3, '¥']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isGroupBuyPriceTag']],
                    [1, 'abt'],
                    [1, 'abs']
                ]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[7], [3, 'groupPriceInYuan']],
                        [[7], [3, 'minPrice']]
                    ],
                    [
                        [2, '?:'],
                        [[7], [3, 'needStartTag']],
                        [1, '起'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'needProvince']]);
                Z([3, '_2']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isAndroid']],
                    [1, '_3'],
                    [1, '']
                ]);
                Z([a, [3, '立省¥'], [[7], [3, 'spare']], z[5][2]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_2);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_2;
        }
        function gz$gwx6_XC_0_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleNavToActivity']);
                Z([
                    a,
                    [3, 'can-sell-act '],
                    [
                        [2, '?:'],
                        [[7], [3, 'noMarginTop']],
                        [1, 'ac2'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'item']], [3, 'showStarActivityTag']]);
                Z([[12], [[6], [[7], [3, 'btnUtil']], [3, 'showBtns']], [[5], [[7], [3, 'item']]]]);
                Z([3, 'ac3']);
                Z([3, 'ac4']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'helpSellCopyActivity']],
                    [[6], [[6], [[7], [3, 'item']], [3, 'helpSellCopyActivity']], [3, 'alreadyHelpSellCount']]
                ]);
                Z([3, 'ac5']);
                Z([a, [[6], [[6], [[7], [3, 'item']], [3, 'helpSellCopyActivity']], [3, 'alreadyHelpSellCount']]]);
                Z([3, '位团长正在帮卖']);
                Z([[6], [[7], [3, 'item']], [3, 'isCopyHelpSell']]);
                Z([3, 'jr']);
                Z([[6], [[7], [3, 'item']], [3, 'canCopyHelpSell']]);
                Z([3, 'afj']);
                Z([3, 'ac6 rl']);
                Z([[6], [[7], [3, 'item']], [3, 'activityNo']]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'editHelpSell']]);
                Z(z[16]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'requestId']]);
                Z([3, 'onImpr']);
                Z(z[17]);
                Z(z[16]);
                Z(z[19]);
                Z(z[20]);
                Z([3, ' 编辑后帮卖 ']);
                Z([[6], [[7], [3, 'item']], [3, 'canOneCreateHelpSell']]);
                Z([3, 'afk']);
                Z([3, 'ac6 ac7']);
                Z(z[16]);
                Z([[7], [3, 'activitySrc']]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'directHelpSell']]);
                Z(z[16]);
                Z(z[19]);
                Z(z[20]);
                Z(z[21]);
                Z(z[32]);
                Z(z[16]);
                Z(z[19]);
                Z(z[20]);
                Z([3, ' 一键帮卖 ']);
                Z([[6], [[7], [3, 'item']], [3, 'alreadyCopyHelpSell']]);
                Z([3, 'afi']);
                Z([3, 'ac6 ac8']);
                Z([3, ' 前往我的帮卖团 ']);
                Z([3, 'ac_']);
                Z([[7], [3, 'showAuthPhoneDialog']]);
                Z([3, 'hideAuthPhoneDialog']);
                Z([3, 'bn']);
                Z([[7], [3, 'showAuthPhoneInfo']]);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'Z']);
                Z([3, '_']);
                Z([[7], [3, 'needCheckItems']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_3);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_3;
        }
        function gz$gwx6_XC_0_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_4 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'showGoodsList']);
                Z([3, 'aqi']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/a97b']]]);
                Z([3, 'aqj']);
                Z([[7], [3, 'showEditTips']]);
                Z([3, 'aql']);
                Z([[7], [3, 'goodsCount']]);
                Z([3, 'aqk']);
                Z([a, [[7], [3, 'goodsCount']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_4);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_4;
        }
        function gz$gwx6_XC_0_5() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_5) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_5;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_5 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 't']);
                Z([[7], [3, 'showStarActivityTag']]);
                Z([3, 'ada']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'activityTitle']], [3, '\n']]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'starTagServicePromiseVolist']], [3, 'length']]);
                Z([3, 'q1']);
                Z([3, 'q2']);
                Z([3, 'q3']);
                Z([3, 'd4']);
                Z([3, '服务承诺']);
                Z([3, 'q4']);
                Z([3, 'promiseItem']);
                Z([[6], [[7], [3, 'item']], [3, 'starTagServicePromiseVolist']]);
                Z([a, [3, '· '], [[6], [[7], [3, 'promiseItem']], [3, 'guaranteeName']]]);
                Z([3, 'adb']);
                Z([3, 'add']);
                Z([3, 'ep']);
                Z([3, 'di']);
                Z([3, '￥']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'goodsPriceYuan']]]);
                Z([[6], [[7], [3, 'item']], [3, 'goodsCommissionPriceYuan']]);
                Z([3, 'aax']);
                Z([a, [3, '佣金¥'], [[6], [[7], [3, 'item']], [3, 'goodsCommissionPriceYuan']]]);
                Z([[6], [[7], [3, 'item']], [3, 'isFreePricing']]);
                Z(z[21]);
                Z([3, '自由定价']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'item']], [3, 'activityTagVo']],
                        [[6], [[6], [[7], [3, 'item']], [3, 'activityTagVo']], [3, 'awardTagVo']]
                    ],
                    [[6], [[6], [[6], [[7], [3, 'item']], [3, 'activityTagVo']], [3, 'awardTagVo']], [3, 'isAward']]
                ]);
                Z([3, 'adf']);
                Z([3, 'e00']);
                Z([3, '帮卖龙虎榜']);
                Z([
                    [2, '&&'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'activityTagVo']], [3, 'relatedMmpMoments']],
                    [[6], [[6], [[6], [[7], [3, 'item']], [3, 'activityTagVo']], [3, 'relatedMmpMoments']], [3, 'typeId']]
                ]);
                Z([3, 'aax ade']);
                Z([3, '素材']);
                Z([3, 'adg']);
                Z([3, 'img']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsPicList']]);
                Z([3, 'index']);
                Z([3, 'fj']);
                Z([3, 'e9']);
                Z([3, 'o8']);
                Z([3, 'aspectFill']);
                Z([3, '212']);
                Z([[6], [[7], [3, 'img']], [3, 'picUrl']]);
                Z(z[39]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'img']], [3, 'type']],
                        [[6], [[7], [3, 'feedsImgDisplayType']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[7], [3, 'img']], [3, 'picUrl']]
                ]);
                Z([[7], [3, 'playIcon']]);
                Z([3, 'ea']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_5);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_5;
        }
        function gz$gwx6_XC_0_6() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_6) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_6;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_6 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'agc']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isLive']],
                    [[7], [3, 'showLiveBg']]
                ]);
                Z([3, 'agd']);
                Z([3, 'ps']);
                Z([3, 'r5 goods-card-live']);
                Z([3, 'sk']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'originIndex']]);
                Z([3, 'aspectFill']);
                Z([3, '200']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'imgUrl']]);
                Z([3, 'un']);
                Z([[7], [3, 'showIndex']]);
                Z([
                    a,
                    [3, 'agg '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [
                                [2, '?:'],
                                [[7], [3, 'isHorizonTab']],
                                [
                                    [2, '+'],
                                    [[6], [[7], [3, 'goodsInfo']], [3, 'originIndex']],
                                    [1, 1]
                                ],
                                [[6], [[7], [3, 'goodsInfo']], [3, 'globalIdx']]
                            ],
                            [1, 100]
                        ],
                        [1, 'agh'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isHorizonTab']],
                        [
                            [2, '+'],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'originIndex']],
                            [1, 1]
                        ],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'globalIdx']]
                    ]
                ]);
                Z([[7], [3, 'isLive']]);
                Z([3, 'z9']);
                Z([3, 'widthFix']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/3707.gif']]]);
                Z([3, 'av']);
                Z([3, '讲解中']);
                Z([3, 'age']);
                Z([3, 'z_']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'goodsActivityType']],
                    [1, 1]
                ]);
                Z([3, 'jn']);
                Z([
                    a,
                    [3, 'agj '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']],
                        [1, 'agk'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']]
                ]);
                Z([3, 'agi']);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'noStartGoodsSpike']],
                    [1, '后开始'],
                    [1, '后结束']
                ]);
                Z([3, 'pz']);
                Z([3, 'pA']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'spikeEndTime']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'noStartGoodsSpike']],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'goodsSpikeGoing']]
                    ]
                ]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'spikeStartTime']]);
                Z([3, 'agi ko']);
                Z([3, '已结束']);
                Z([
                    a,
                    [3, '_a '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']],
                        [1, 'agl'],
                        [1, '']
                    ]
                ]);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'goodsName']]]);
                Z([3, 'agm']);
                Z([3, 'agn']);
                Z([
                    [6],
                    [
                        [12],
                        [[6], [[7], [3, 'showGoodsStock']], [3, 'canShow']],
                        [[5], [[5], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'showGoodsStockType']]], [[7], [3, 'goodsInfo']]], [[7], [3, 'authGoodsStock']]]
                    ],
                    [3, 'status']
                ]);
                Z([
                    a,
                    [3, 'agr __'],
                    [
                        [2, '&&'],
                        [[12], [[6], [[7], [3, 'showGoodsStock']], [3, 'showQuantityStress']], [[5], [[5], [[7], [3, 'goodsInfo']]], [[7], [3, 'isB']]]],
                        [1, 'stress']
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'quantityType']],
                    [1, 1]
                ]);
                Z([3, '库存不限']);
                Z([
                    [2, '>='],
                    [[12], [[6], [[7], [3, 'goodsItemTools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]],
                    [1, 100]
                ]);
                Z([
                    a,
                    [3, '剩'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isB']],
                        [[12], [[6], [[7], [3, 'goodsItemTools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]],
                        [1, '100+']
                    ],
                    [3, '件']
                ]);
                Z([
                    [6],
                    [
                        [12],
                        [[6], [[7], [3, 'showGoodsStock']], [3, 'canShow']],
                        [[5], [[5], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'showGoodsStockType']]], [[7], [3, 'goodsInfo']]], [[7], [3, 'authGoodsStock']]]
                    ],
                    [3, 'text']
                ]);
                Z([3, 'agu']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/bec4']]]);
                Z([3, 'agv']);
                Z([
                    a,
                    [3, ' '],
                    [
                        [6],
                        [
                            [12],
                            [[6], [[7], [3, 'showGoodsStock']], [3, 'canShow']],
                            [[5], [[5], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'showGoodsStockType']]], [[7], [3, 'goodsInfo']]], [[7], [3, 'authGoodsStock']]]
                        ],
                        [3, 'text']
                    ],
                    [3, ' ']
                ]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '<='],
                            [[12], [[6], [[7], [3, 'goodsItemTools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]],
                            [1, 20]
                        ],
                        [1, '仅剩'],
                        [1, '剩']
                    ]
                ]);
                Z([3, 'agp']);
                Z([a, [[12], [[6], [[7], [3, 'goodsItemTools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]]]);
                Z(z[44][3]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'limitBuy']]);
                Z([
                    a,
                    [3, 'vy ddy '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']],
                        [1, 'agt'],
                        [1, '']
                    ]
                ]);
                Z([a, [3, ' 限购'], [[6], [[7], [3, 'goodsInfo']], [3, 'limitBuy']], [3, '件 ']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'purchasedNum']]);
                Z([a, [3, ',已购'], [[6], [[7], [3, 'goodsInfo']], [3, 'purchasedNum']], z[44][3]]);
                Z([[12], [[6], [[7], [3, 'goodsItemTools']], [3, 'getGoodsSoldQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]]);
                Z([
                    a,
                    [3, 'agw '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']],
                        [1, 'agx'],
                        [1, '']
                    ]
                ]);
                Z([a, [3, '已团'], [[12], [[6], [[7], [3, 'goodsItemTools']], [3, 'getGoodsSoldQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]]]);
                Z([
                    [2, '||'],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'goodsActivityType']],
                        [1, 1]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']]
                    ]
                ]);
                Z([3, 'ag_']);
                Z([3, 'agy']);
                Z([
                    [2, '&&'],
                    [
                        [2, '<='],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'skuNum']],
                        [1, 1]
                    ],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'selectSkuName']]
                ]);
                Z([3, 'ep']);
                Z([
                    a,
                    [3, 'di '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']],
                        [1, 'ag0'],
                        [1, '']
                    ]
                ]);
                Z([3, '￥']);
                Z([
                    a,
                    [3, 'ep '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']],
                        [1, 'ag2'],
                        [1, '']
                    ]
                ]);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'fmtPrice']]]);
                Z([a, [3, ' /'], [[6], [[7], [3, 'goodsInfo']], [3, 'selectSkuName']], z[49][1]]);
                Z([3, 'ep agz']);
                Z([3, 'ag1']);
                Z([a, z[67][1], z[67][2]]);
                Z([3, '¥']);
                Z([a, z[69][1], z[69][2]]);
                Z([a, z[70][1]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [[7], [3, 'isHelpCommander']],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'canPartHelpSell']]
                        ],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'isHelpSellAct']]
                    ],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'fmtCommissionPrice']]
                ]);
                Z([3, 'ag3']);
                Z([3, 'ag4']);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'fmtCommissionPrice']]]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'fmtMarketPrice']]);
                Z([3, '_z']);
                Z([a, [3, ' ¥'], [[6], [[7], [3, 'goodsInfo']], [3, 'fmtMarketPrice']], z[49][1]]);
                Z([3, 'ahc']);
                Z([[7], [3, 'isB']]);
                Z([3, 'ag-']);
                Z([3, 'afl']);
                Z([3, 'btn']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isLive']],
                        [1, '结束讲解'],
                        [1, '立即讲解']
                    ]
                ]);
                Z([3, 'aag']);
                Z([3, 'afm']);
                Z([
                    a,
                    [3, 'aai '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '||'],
                                [
                                    [2, '||'],
                                    [
                                        [2, '<='],
                                        [[12], [[6], [[7], [3, 'goodsItemTools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]],
                                        [1, 0]
                                    ],
                                    [
                                        [2, '&&'],
                                        [
                                            [2, '==='],
                                            [[6], [[7], [3, 'goodsInfo']], [3, 'goodsActivityType']],
                                            [1, 1]
                                        ],
                                        [[6], [[7], [3, 'goodsInfo']], [3, 'noStartGoodsSpike']]
                                    ]
                                ],
                                [
                                    [2, '==='],
                                    [[7], [3, 'status']],
                                    [[6], [[7], [3, 'ActivityStatus']], [3, 'STOPPED']]
                                ]
                            ],
                            [
                                [2, '==='],
                                [[7], [3, 'status']],
                                [[6], [[7], [3, 'ActivityStatus']], [3, 'DELETE']]
                            ]
                        ],
                        [1, 'ahb'],
                        [1, '']
                    ]
                ]);
                Z([a, [3, 'goods-buy-'], [[6], [[7], [3, 'goodsInfo']], [3, 'goodsId']]]);
                Z([3, ' 跟团购买 ']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_6);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_6;
        }
        function gz$gwx6_XC_0_7() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_7) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_7;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_7 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'ah7 h4 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'focus']],
                        [1, 'ah8'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [3, 'transform: translateY('],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'focus']],
                            [
                                [2, '>'],
                                [[7], [3, 'keyboardHeight']],
                                [1, 0]
                            ]
                        ],
                        [
                            [2, '+'],
                            [
                                [2, '+'],
                                [1, '-'],
                                [[7], [3, 'keyboardHeight']]
                            ],
                            [1, 'px) translateY(60rpx']
                        ],
                        [1, '0']
                    ],
                    [3, ')']
                ]);
                Z([[7], [3, 'curNotice']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'curNotice']], [3, 'actionType']],
                    [1, 'A']
                ]);
                Z([3, 'ah9']);
                Z([[6], [[7], [3, 'curNotice']], [3, 'detail_message']]);
                Z([3, 'index']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'text_type']],
                    [1, 'space']
                ]);
                Z([3, '&nbsp;']);
                Z([a, [3, 'color: '], [[6], [[7], [3, 'item']], [3, 'font_color']], [3, ';']]);
                Z([a, [[12], [[6], [[7], [3, 'util']], [3, 'formatName']], [[5], [[6], [[7], [3, 'item']], [3, 'text']]]]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'curNotice']], [3, 'actionType']],
                    [1, 'B']
                ]);
                Z([3, 'v1']);
                Z(z[2]);
                Z([[6], [[6], [[7], [3, 'curNotice']], [3, 'goods_info']], [3, 'thumb_url']]);
                Z([3, 'ah_']);
                Z([3, 'ah-']);
                Z([3, 'aia']);
                Z(z[5]);
                Z(z[6]);
                Z(z[7]);
                Z(z[8]);
                Z([a, z[9][1], z[9][2], z[9][3]]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'text']]]);
                Z([3, 'd0']);
                Z([a, [[6], [[6], [[7], [3, 'curNotice']], [3, 'goods_info']], [3, 'goods_name']]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'curNotice']], [3, 'type']],
                        [1, 'group_open']
                    ],
                    [[6], [[7], [3, 'curNotice']], [3, 'isMe']]
                ]);
                Z([3, 'aib']);
                Z([3, 'share']);
                Z([3, ' 去分享 ']);
                Z([[6], [[7], [3, 'curNotice']], [3, 'buy_btn_text']]);
                Z(z[27]);
                Z(z[2]);
                Z([a, [[6], [[7], [3, 'curNotice']], [3, 'buy_btn_text']], [3, ' ']]);
                Z([[6], [[6], [[7], [3, 'curNotice']], [3, 'goods_info']], [3, 'goods_order']]);
                Z([3, 'aic']);
                Z([a, [[6], [[6], [[7], [3, 'curNotice']], [3, 'goods_info']], [3, 'goods_order']]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'curNotice']], [3, 'actionType']],
                    [1, 'C']
                ]);
                Z(z[12]);
                Z([[6], [[7], [3, 'curNotice']], [3, 'icon_url']]);
                Z([3, 'aid']);
                Z([3, 'aie']);
                Z([3, 'aif']);
                Z([[6], [[7], [3, 'curNotice']], [3, 'detail_message_line1']]);
                Z(z[6]);
                Z(z[7]);
                Z(z[8]);
                Z([a, z[9][1], z[9][2], z[9][3]]);
                Z([a, z[23][1]]);
                Z([3, 'aig']);
                Z([[6], [[7], [3, 'curNotice']], [3, 'detail_message_line2']]);
                Z(z[6]);
                Z(z[7]);
                Z(z[8]);
                Z([a, z[9][1], z[9][2], z[9][3]]);
                Z([a, z[23][1]]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'curNotice']], [3, 'actionType']],
                        [1, 'subscribe']
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'curNotice']], [3, 'actionType']],
                        [1, 'enter']
                    ]
                ]);
                Z(z[4]);
                Z([3, 'ah1']);
                Z([a, [[12], [[6], [[7], [3, 'util']], [3, 'formatName']], [[5], [[6], [[7], [3, 'curNotice']], [3, 'nickname']]]]]);
                Z(z[8]);
                Z([a, [[6], [[7], [3, 'curNotice']], [3, 'content']]]);
                Z([3, 'TT']);
                Z([3, 'tu']);
                Z([3, 'ahz']);
                Z([[7], [3, 'scrollTop']]);
                Z([a, z[1][1], z[1][2], z[1][3]]);
                Z([3, 'item ah0 ah1']);
                Z([
                    a,
                    [3, '公告：'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isB']],
                        [1, '快团团倡导绿色直播环境，严禁出现任何违法违规、色情暴力、赌博欺诈、骚扰诋毁等不良行为，违禁者视严重程度处罚。传递正能量，从你我做起！'],
                        [1, '欢迎来到直播间！快团团倡导绿色直播环境，请确认拍下的购买链接与实际商品一致，在右下角“购物袋”选购商品，谨防上当受骗。']
                    ]
                ]);
                Z([[7], [3, 'chatListTotal']]);
                Z(z[6]);
                Z([a, [3, 'item __'], [[6], [[7], [3, 'item']], [3, 'type']]]);
                Z([
                    [2, '=='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 'gift']
                ]);
                Z([3, 'ah2']);
                Z([
                    a,
                    [[12], [[6], [[7], [3, 'util']], [3, 'formatName']], [[5], [[6], [[7], [3, 'item']], [3, 'nickname']]]],
                    z[33][2],
                    [[6], [[7], [3, 'item']], [3, 'chat_message']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 'order']
                ]);
                Z([3, 'aih']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'content']]]);
                Z(z[8]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isB']]
                ]);
                Z([3, 'buy']);
                Z([3, 'aii']);
                Z([[7], [3, 'item']]);
                Z([3, '去购买']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 'share']
                ]);
                Z(z[58]);
                Z([a, z[74][1]]);
                Z([a, z[77][1]]);
                Z(z[8]);
                Z([3, 'b-']);
                Z(z[28]);
                Z([3, '去分享']);
                Z([3, 'showUser']);
                Z([3, 'ahy']);
                Z(z[82]);
                Z(z[58]);
                Z([a, z[74][1], [3, ':']]);
                Z([a, z[74][3]]);
                Z(z[79]);
                Z([3, 'afp']);
                Z([3, 'ah3']);
                Z([a, [[7], [3, 'placeholder']]]);
                Z(z[79]);
                Z([3, 'ah4']);
                Z([
                    a,
                    z[1][1],
                    [
                        [2, '?:'],
                        [[7], [3, 'focus']],
                        [
                            [2, '+'],
                            [
                                [2, '-'],
                                [[7], [3, 'keyboardHeight']]
                            ],
                            [1, 'px']
                        ],
                        [
                            [2, '+'],
                            [
                                [2, '+'],
                                [1, 'calc(100rpx + '],
                                [[7], [3, 'keyboardHeight']]
                            ],
                            [1, 'px)']
                        ]
                    ],
                    z[1][3]
                ]);
                Z([1, false]);
                Z([3, 'onBlur']);
                Z([3, 'sendMsg']);
                Z([3, 'onFocus']);
                Z([3, 'onInput']);
                Z([3, 'handleKeyboardChange']);
                Z([3, 'ah6']);
                Z([3, 'send']);
                Z([[7], [3, 'focus']]);
                Z([[7], [3, 'placeholder']]);
                Z([3, 'xb']);
                Z([3, 'text']);
                Z([[7], [3, 'inputVal']]);
                Z([3, 'ah5']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_7);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_7;
        }
        function gz$gwx6_XC_0_8() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_8) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_8;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_8 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'autoplay']]);
                Z([3, 'afI']);
                Z([3, 'error']);
                Z([3, 'fullScreenChange']);
                Z([3, 'afJ']);
                Z([3, 'netStatus']);
                Z([3, 'afG']);
                Z([3, 'kI']);
                Z([
                    a,
                    [3, 'an '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isHorizontalStream']],
                        [1, 'aij'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'invite']], [3, 'isInviteSuccess']],
                        [1, 'aim'],
                        [1, '']
                    ]
                ]);
                Z([3, 'livePlayer']);
                Z([[7], [3, 'muted']]);
                Z([[7], [3, 'objectFit']]);
                Z([[7], [3, 'pictureInPictureMode']]);
                Z([[7], [3, 'playUrl']]);
                Z([
                    a,
                    [3, 'opacity: '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isStartPlay']],
                        [1, 1],
                        [1, 0]
                    ],
                    [3, ';height: '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'isHorizontalStream']],
                            [[7], [3, 'height']]
                        ],
                        [
                            [2, '+'],
                            [[7], [3, 'height']],
                            [1, 'rpx']
                        ],
                        [1, '100%']
                    ],
                    [3, '; margin-top: '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [[7], [3, 'isHorizontalStream']],
                            [[6], [[7], [3, 'invite']], [3, 'isInviteSuccess']]
                        ],
                        [
                            [2, '+'],
                            [[7], [3, 'NAV_TOP_VALUE']],
                            [1, 'px']
                        ],
                        [1, 0]
                    ],
                    [3, ';']
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_8);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_8;
        }
        function gz$gwx6_XC_0_9() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_9) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_9;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_9 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'akq']);
                Z([a, [3, 'background-image:url('], [[6], [[7], [3, 'item']], [3, 'backgroundImage']], [3, ')']]);
                Z([a, [3, '__notice-title-'], [[6], [[7], [3, 'item']], [3, 'index']]]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'title']]]);
                Z([a, [3, '__notice-line1-'], z[2][2]]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'textLine1']]]);
                Z([a, [3, '__notice-line2-'], z[2][2]]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'textLine2']]]);
                Z([a, [3, '__notice-line3-'], z[2][2]]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'textLine3']]]);
                Z([a, [3, '__notice-line4-'], z[2][2]]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'textLine4']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_9);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_9;
        }
        function gz$gwx6_XC_0_10() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_10) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_10;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_10 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'fo '],
                    [
                        [2, '?:'],
                        [[7], [3, 'hideBottomBorder']],
                        [1, 'noBorder'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'barrageListData']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'ao8']);
                Z([3, 'ao9']);
                Z([1, false]);
                Z([1, 3000]);
                Z([[7], [3, 'barrageListData']]);
                Z([3, 'index']);
                Z([3, 'empty']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 'promise']
                ]);
                Z([3, 'ao_ yw']);
                Z([3, 'wx/3e49']);
                Z([3, 'apb']);
                Z([3, '团长承诺：']);
                Z([3, 'ik']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'content']], [3, '内发货']]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'type']],
                        [1, 'buy']
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'type']],
                        [1, 'text']
                    ]
                ]);
                Z([3, 'ao- a04']);
                Z([3, 'avatar']);
                Z([[6], [[7], [3, 'item']], [3, 'avatarList']]);
                Z(z[7]);
                Z([3, 'apc']);
                Z([[7], [3, 'avatar']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 'buy']
                ]);
                Z([3, 'apd a04']);
                Z([a, z[15][1]]);
                Z([3, '人跟团']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 'text']
                ]);
                Z([3, 'd4 a04']);
                Z([a, z[15][1]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 'other']
                ]);
                Z([3, 'apa']);
                Z([3, 'il']);
                Z([a, z[15][1]]);
                Z(z[2]);
                Z([3, 'rs']);
                Z([3, 'bq']);
                Z([3, 'wx/33ea']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_10);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_10;
        }
        function gz$gwx6_XC_0_11() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_11) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_11;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_11 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hideShareConfirmDialg']);
                Z(z[0]);
                Z(z[0]);
                Z([3, '取消']);
                Z([3, 'share']);
                Z([3, '确定']);
                Z([[7], [3, 'showConfirmModal']]);
                Z([3, '当前直播设置了仅帮卖团长可见，确认要分享吗？']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_11);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_11;
        }
        function gz$gwx6_XC_0_12() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_12) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_12;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_12 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'shoppingCartLevel']]);
                Z([[7], [3, 'show']]);
                Z([
                    a,
                    [3, 'av2 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isB']],
                        [1, 'av3'],
                        [1, '']
                    ]
                ]);
                Z([3, 'body']);
                Z([3, 'fo']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isHelpCommander']],
                    [[6], [[7], [3, 'helpSellFeedsItemList']], [3, 'length']]
                ]);
                Z([3, 'h6']);
                Z([3, 'sq']);
                Z([1, 108]);
                Z([[7], [3, 'topCategorySelected']]);
                Z([1, false]);
                Z([3, 'awg']);
                Z([3, 'av8']);
                Z([[7], [3, 'topCategoryTabs']]);
                Z([[7], [3, 'topCategoryTabsMap']]);
                Z([3, 't']);
                Z([3, ' 直播商品 ']);
                Z([3, 'right']);
                Z([[7], [3, 'isB']]);
                Z(z[0]);
                Z([3, 'g0']);
                Z([3, 'sg']);
                Z([3, 'av9 ach']);
                Z([3, 'gp ch']);
                Z([3, '订单']);
                Z([3, 'sf']);
                Z([3, 'av9']);
                Z([3, 'gp av_']);
                Z([3, 'shop-cart']);
                Z([[6], [[7], [3, 'tracking']], [3, 'goShoppingCart']]);
                Z([3, '购物车']);
                Z([
                    [2, '==='],
                    [[7], [3, 'topCategorySelected']],
                    [[6], [[7], [3, 'TOP_CATEGORY_MAP']], [3, 'BROADCAST_GOODS']]
                ]);
                Z([3, 'd5w']);
                Z([[7], [3, 'isColoumTab']]);
                Z([3, 'w_']);
                Z([3, 'sm']);
                Z([[6], [[7], [3, 'activityNoList']], [3, 'length']]);
                Z([3, 'handleTabSelect']);
                Z([1, 80]);
                Z([[7], [3, 'selectTabKey']]);
                Z(z[2]);
                Z(z[11]);
                Z([3, 'av1']);
                Z(z[13]);
                Z([[7], [3, 'activityNoList']]);
                Z([3, 'av7']);
                Z([[7], [3, 'activityTabsMap']]);
                Z([3, 'sh']);
                Z([3, 'sk']);
                Z([
                    a,
                    [3, 'av4 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isColoumTab']],
                        [1, 'av5'],
                        [1, '']
                    ]
                ]);
                Z([1, 0]);
                Z([3, '#f0f0f0']);
                Z([3, 'white']);
                Z([1, 100]);
                Z([[7], [3, 'triggerRefresh']]);
                Z([[6], [[6], [[7], [3, 'topCategoryList']], [1, 0]], [3, 'scrollTop']]);
                Z([3, 'content']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'introGoodsInfo']], [3, 'goodsId']],
                    [
                        [6],
                        [[6], [[6], [[7], [3, 'activityInfoMap']], [[6], [[7], [3, 'introGoodsInfo']], [3, 'activityNo']]], [3, 'goodsMap']],
                        [[6], [[7], [3, 'introGoodsInfo']], [3, 'goodsId']]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'isColoumTab']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'selectTabKey']],
                        [[6], [[7], [3, 'introGoodsInfo']], [3, 'activityNo']]
                    ]
                ]);
                Z([3, 'av-']);
                Z([3, 'agd']);
                Z(z[11]);
                Z([3, 'handleCountBlur']);
                Z([3, 'handleCountDecrease']);
                Z([3, 'handleCountIncrease']);
                Z([3, 'handleIntroGoods']);
                Z([3, 'handleShowDetailById']);
                Z([3, 'ft']);
                Z([3, 'fu']);
                Z([
                    [6],
                    [[6], [[6], [[7], [3, 'activityInfoMap']], [[6], [[7], [3, 'introGoodsInfo']], [3, 'activityNo']]], [3, 'goodsMap']],
                    [[6], [[7], [3, 'introGoodsInfo']], [3, 'goodsId']]
                ]);
                Z(z[19]);
                Z([[6], [[7], [3, 'introGoodsInfo']], [3, 'goodsId']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[6], [[7], [3, 'introGoodsInfo']], [3, 'activityNo']]], [3, 'serverTime']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[6], [[7], [3, 'introGoodsInfo']], [3, 'activityNo']]], [3, 'showGoodsStockType']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[6], [[7], [3, 'introGoodsInfo']], [3, 'activityNo']]], [3, 'status']]);
                Z([3, 'awa']);
                Z([[7], [3, 'loadFinish']]);
                Z([3, 'loadMoreCacheList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#fff']);
                Z([3, '没有更多了']);
                Z([1, 500]);
                Z(z[34]);
                Z([3, 'ss']);
                Z([3, 'awd']);
                Z(z[40]);
                Z(z[16]);
                Z([3, '更多团购详情']);
                Z([3, 'awe']);
                Z([3, '去看看']);
                Z([3, 'goodsIndex']);
                Z([3, 'goodsId']);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'selectTabKey']]], [3, 'goodsList']]);
                Z([3, '*this']);
                Z([
                    [2, '<='],
                    [[7], [3, 'goodsIndex']],
                    [[6], [[7], [3, 'activityLoadIndexMap']], [[7], [3, 'selectTabKey']]]
                ]);
                Z([3, 'z2']);
                Z(z[11]);
                Z(z[63]);
                Z(z[64]);
                Z(z[65]);
                Z(z[66]);
                Z(z[67]);
                Z(z[68]);
                Z(z[69]);
                Z([[6], [[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'selectTabKey']]], [3, 'goodsMap']], [[7], [3, 'goodsId']]]);
                Z(z[19]);
                Z([[7], [3, 'isHelpCommander']]);
                Z(z[72]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'selectTabKey']]], [3, 'serverTime']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'selectTabKey']]], [3, 'showGoodsStockType']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'selectTabKey']]], [3, 'status']]);
                Z([3, 'awc']);
                Z([3, 'activityIndex']);
                Z([3, 'activityNo']);
                Z(z[45]);
                Z(z[95]);
                Z([
                    [2, '<='],
                    [[7], [3, 'activityIndex']],
                    [[7], [3, 'loadActivityIndex']]
                ]);
                Z(z[85]);
                Z([3, 'ek']);
                Z([[7], [3, 'activityNo']]);
                Z(z[16]);
                Z([a, [[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'activityNo']]], [3, 'title']]]);
                Z(z[90]);
                Z([3, '团购详情']);
                Z([3, 'abd']);
                Z(z[92]);
                Z(z[93]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'activityNo']]], [3, 'goodsList']]);
                Z(z[95]);
                Z([
                    [2, '<='],
                    [[7], [3, 'goodsIndex']],
                    [[6], [[7], [3, 'activityLoadIndexMap']], [[7], [3, 'activityNo']]]
                ]);
                Z([
                    a,
                    [3, 'z2 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'introGoodsInfo']], [3, 'goodsId']],
                            [[7], [3, 'goodsId']]
                        ],
                        [1, 'live-padding'],
                        [1, '']
                    ]
                ]);
                Z(z[11]);
                Z(z[63]);
                Z(z[64]);
                Z(z[65]);
                Z(z[66]);
                Z(z[67]);
                Z(z[68]);
                Z(z[69]);
                Z([[6], [[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'activityNo']]], [3, 'goodsMap']], [[7], [3, 'goodsId']]]);
                Z(z[19]);
                Z(z[108]);
                Z(z[72]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'activityNo']]], [3, 'serverTime']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'activityNo']]], [3, 'showGoodsStockType']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'activityNo']]], [3, 'status']]);
                Z(z[19]);
                Z([3, 'sr']);
                Z([3, 'awb']);
                Z([3, 'hk']);
                Z([3, '添加团购']);
                Z([3, 'fp']);
                Z(z[49]);
                Z([a, [3, 'av6 '], z[50][2]]);
                Z([1, 1]);
                Z(z[52]);
                Z(z[53]);
                Z(z[54]);
                Z([[7], [3, 'triggerHelpSellRefresh']]);
                Z([[6], [[6], [[7], [3, 'topCategoryList']], [1, 1]], [3, 'scrollTop']]);
                Z([3, 'awf']);
                Z([3, '以下内容仅帮卖团长可见']);
                Z([[7], [3, 'helpSellFeedsItemList']]);
                Z([3, 'help-sell-item-container']);
                Z([3, 'live']);
                Z(z[5]);
                Z([[7], [3, 'canCreateModifyGroup']]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'recUniversalSrc']]);
                Z([[7], [3, 'tracking']]);
                Z([3, 'closeSkuSelector']);
                Z([3, 'handleSelectSku']);
                Z([3, 'su']);
                Z([[6], [[7], [3, 'selectGoodsInfo']], [3, 'collectionActivityNo']]);
                Z(z[176]);
                Z([[7], [3, 'selectGoodsInfo']]);
                Z(z[19]);
                Z([[7], [3, 'onlyDirectBuy']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'curActivityNo']]], [3, 'selectSkuMap']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'curActivityNo']]], [3, 'selectedList']]);
                Z([[6], [[7], [3, 'selectGoodsInfo']], [3, 'selectedSkuId']]);
                Z([[7], [3, 'showSkuSelector']]);
                Z([[6], [[7], [3, 'selectGoodsInfo']], [3, 'skuMap']]);
                Z([[7], [3, 'skuTrackingInfo']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'curActivityNo']]], [3, 'status']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_12);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_12;
        }
        function gz$gwx6_XC_0_13() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_13) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_13;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_13 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showPreview']]);
                Z([3, 'close']);
                Z([3, 'ax4']);
                Z([3, 'sku-header']);
                Z([
                    a,
                    [3, 'top: '],
                    [[6], [[7], [3, 'kttHeader']], [3, 'statusBarHeight']],
                    [3, 'px; height: '],
                    [
                        [2, '-'],
                        [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeight']],
                        [[6], [[7], [3, 'kttHeader']], [3, 'statusBarHeight']]
                    ],
                    [3, 'px']
                ]);
                Z([
                    a,
                    [3, ' '],
                    [
                        [2, '+'],
                        [[7], [3, 'curIdx']],
                        [1, 1]
                    ],
                    [3, '/'],
                    [[7], [3, 'total']],
                    [3, ' ']
                ]);
                Z([3, 'handleChange']);
                Z([3, 'ax5']);
                Z([[7], [3, 'curIdx']]);
                Z([[7], [3, 'showGoodsImg']]);
                Z([3, 'ax6']);
                Z([3, 'aspectFill']);
                Z([[7], [3, 'goodsImg']]);
                Z([1, false]);
                Z([3, 'ax-']);
                Z([3, '左右滑动查看角色']);
                Z([3, 'skuId']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'skuIdList']]);
                Z([3, 'index']);
                Z(z[10]);
                Z(z[11]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'skuMap']], [[7], [3, 'skuId']]], [3, 'thumbUrl']],
                    [[7], [3, 'goodsImg']]
                ]);
                Z(z[13]);
                Z([3, 'ax7']);
                Z([3, 'ax8']);
                Z([3, 'ax9']);
                Z([3, 'ax_']);
                Z([a, [[6], [[6], [[7], [3, 'skuMap']], [[7], [3, 'skuId']]], [3, 'skuName']]]);
                Z([3, 'ep']);
                Z([3, '¥']);
                Z([a, [[6], [[6], [[7], [3, 'skuMap']], [[7], [3, 'skuId']]], [3, 'priceInYuan']]]);
                Z([3, 'aya']);
                Z([3, 'bottom']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_13);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_13;
        }
        function gz$gwx6_XC_0_14() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_14) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_14;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_14 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeSkuSelector']);
                Z([3, 'move']);
                Z([
                    a,
                    [3, 'k3 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'show']],
                        [1, 'h4'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'slow']],
                        [1, 'afp'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'show']]
                ]);
                Z([3, 'kA']);
                Z(z[1]);
                Z(z[1]);
                Z([
                    a,
                    [3, 'ayc '],
                    z[2][2],
                    z[2][3],
                    z[2][4],
                    z[2][3],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'enableAssist']],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'isAssist']]
                        ],
                        [1, 'az9'],
                        [1, '']
                    ],
                    z[2][3],
                    [
                        [2, '?:'],
                        [[7], [3, '$isAcgTheme']],
                        [1, 'gc'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'barrageList']]);
                Z(z[0]);
                Z([3, '商品详情']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'isDroneGoods']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'aye']);
                Z([3, 'showDroneGoodsDialog']);
                Z([3, 'left']);
                Z([3, '北京市区域内禁止租、售无人驾驶航空器']);
                Z([3, 'ayg']);
                Z([3, '详情']);
                Z([[7], [3, 'promiseTips']]);
                Z(z[13]);
                Z([3, 'ayf']);
                Z([a, [[7], [3, 'promiseTips']], [3, ' ']]);
                Z([
                    a,
                    [3, 'scroll-container '],
                    [
                        [2, '?:'],
                        [[7], [3, 'inActivity']],
                        [1, 'ayk'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'scrollTop']]);
                Z([3, 'scroll-container-main']);
                Z([3, 'sku-header']);
                Z([
                    a,
                    [3, 'sku-selector-header '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showFixedAnimation']],
                        [1, 'ayo'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'targetSkuImage']]);
                Z([3, 'ax6']);
                Z([3, 'handlePreviewImage']);
                Z(z[28]);
                Z([3, 'aspectFill']);
                Z([3, '276']);
                Z(z[28]);
                Z([[7], [3, 'watermark']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'showImgMark']],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'imageMark']]
                    ],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'imageMark']], [3, 'markId']]
                ]);
                Z([1, 184]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'imageMark']]);
                Z([3, 'awm']);
                Z([
                    a,
                    [3, 'goods-name-ctn '],
                    z[27][2],
                    z[2][3],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'isActivityC']],
                            [[7], [3, 'canSimpleGoodsShare']]
                        ],
                        [1, 'ayq'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [3, 'height: '],
                    [
                        [2, '?:'],
                        [[7], [3, 'goodsNameHeight']],
                        [
                            [2, '+'],
                            [[7], [3, 'goodsNameHeight']],
                            [1, 'px']
                        ],
                        [1, 'auto']
                    ],
                    [3, ';']
                ]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsStepPrice']]);
                Z([3, 'ays']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'giveawayEditable']],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'giveawayEditable']], [3, 'quantity']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'ayr']);
                Z([[7], [3, 'isSingleDirectBuy']]);
                Z([3, 'ayt']);
                Z([3, '兑换券']);
                Z([a, z[22][2], [[6], [[7], [3, 'goodsInfo']], [3, 'goodsName']], z[22][2]]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'enableAssist']],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'isAssist']]
                ]);
                Z([3, 'ayu']);
                Z([3, 'ayw']);
                Z([3, 'ayx']);
                Z([3, '￥']);
                Z([3, 'ayy']);
                Z([a, [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'assistInfo']], [3, 'helpPriceYuan']]]);
                Z([3, 'ay0']);
                Z([a, [3, '立省￥'], [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'assistInfo']], [3, 'discountYuan']]]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'goodsGroupPurchase']],
                    [[7], [3, 'groupBuyCanUse']]
                ]);
                Z([[7], [3, 'groupPriceInYuan']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'minOnSaleGroupPrice']],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'groupPrice']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'minOnSaleGroupPrice']],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'maxOnSaleGroupPrice']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'groupPriceInYuan']]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'discountPrice']],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'minDiscount']]
                ]);
                Z([[7], [3, 'skuPriceText']]);
                Z([
                    a,
                    [3, 'ay1 '],
                    [
                        [2, '?:'],
                        [
                            [2, '!'],
                            [[7], [3, 'targetSkuImage']]
                        ],
                        [1, 'ay6'],
                        [1, '']
                    ],
                    z[2][3],
                    [
                        [2, '?:'],
                        [[7], [3, 'showFixedAnimation']],
                        [1, 'ay2'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'spikeCanUse']],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'goodsActivityType']],
                        [[6], [[7], [3, 'GOODS_ACTIVITY_TYPE']], [3, 'SPIKE']]
                    ]
                ]);
                Z([3, 'ay3']);
                Z([3, '秒杀价']);
                Z([3, 'ep']);
                Z([3, 'ay4']);
                Z([3, '¥']);
                Z([a, [[7], [3, 'skuPriceText']]]);
                Z([[7], [3, 'showCommissionPrice']]);
                Z([3, 'ay5']);
                Z([
                    a,
                    [
                        [12],
                        [[6], [[7], [3, 'tools']], [3, 'getCommissionText']],
                        [[5], [[5], [[5], [[7], [3, 'targetSelectedSkuId']]], [[6], [[7], [3, 'skuMap']], [[7], [3, 'targetSelectedSkuId']]]], [[7], [3, 'goodsInfo']]]
                    ]
                ]);
                Z([
                    [6],
                    [
                        [12],
                        [[6], [[7], [3, 'showGoodsStock']], [3, 'canShow']],
                        [
                            [5],
                            [
                                [5],
                                [
                                    [5],
                                    [
                                        [5],
                                        [
                                            [2, '!'],
                                            [[7], [3, 'isActivityC']]
                                        ]
                                    ],
                                    [[7], [3, 'showGoodsStockType']]
                                ],
                                [[7], [3, 'goodsInfo']]
                            ],
                            [[7], [3, 'authGoodsStock']]
                        ]
                    ],
                    [3, 'status']
                ]);
                Z([a, [3, 'agp '], z[27][2]]);
                Z([
                    a,
                    [3, ' 库存'],
                    [
                        [2, '?:'],
                        [[7], [3, 'targetSelectedSkuId']],
                        [[12], [[6], [[7], [3, 'tools']], [3, 'getShowQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[6], [[7], [3, 'skuMap']], [[7], [3, 'targetSelectedSkuId']]]]],
                        [[12], [[6], [[7], [3, 'tools']], [3, 'getShowQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]]
                    ],
                    z[22][2]
                ]);
                Z([
                    a,
                    [3, 'ayp '],
                    [
                        [2, '?:'],
                        [
                            [2, '!'],
                            [[7], [3, 'targetSkuImage']]
                        ],
                        [1, 'ay7'],
                        [1, '']
                    ]
                ]);
                Z([a, [[7], [3, 'selectedSkusText']]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'showFixedAnimation']]
                        ],
                        [[7], [3, 'isActivityC']]
                    ],
                    [[7], [3, 'canSimpleGoodsShare']]
                ]);
                Z([3, 's9']);
                Z([a, [3, 'ayh '], z[7][8]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '||'],
                        [
                            [2, '&&'],
                            [
                                [2, '||'],
                                [
                                    [2, '==='],
                                    [[7], [3, 'status']],
                                    [[6], [[7], [3, 'ActivityStatus']], [3, 'DOING']]
                                ],
                                [
                                    [2, '==='],
                                    [[7], [3, 'status']],
                                    [[6], [[7], [3, 'ActivityStatus']], [3, 'NOT_STARTED']]
                                ]
                            ],
                            [
                                [2, '>='],
                                [[12], [[6], [[7], [3, 'tools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]],
                                [1, 0]
                            ]
                        ],
                        [
                            [2, '==='],
                            [[7], [3, 'status']],
                            [[6], [[7], [3, 'ActivityStatus']], [3, 'STOPPED']]
                        ]
                    ],
                    [[7], [3, 'isFixTop']]
                ]);
                Z([
                    a,
                    [3, 'azd '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showFixedAnimation']],
                        [1, 'azf'],
                        [1, '']
                    ]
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
                                                                [[8], 'goodsInfo', [[7], [3, 'goodsInfo']]],
                                                                [[8], 'localSelectSkuCountMap', [[7], [3, 'localSelectSkuCountMap']]]
                                                            ],
                                                            [[8], 'targetSelectedSkuId', [[7], [3, 'targetSelectedSkuId']]]
                                                        ],
                                                        [[8], 'selectedList', [[7], [3, 'selectedList']]]
                                                    ],
                                                    [[8], 'skuMap', [[7], [3, 'skuMap']]]
                                                ],
                                                [[8], 'selectSkuMap', [[7], [3, 'selectSkuMap']]]
                                            ],
                                            [[8], 'status', [[7], [3, 'status']]]
                                        ],
                                        [[8], 'ActivityStatus', [[7], [3, 'ActivityStatus']]]
                                    ],
                                    [[8], 'goodsLimitBuyNum', [[7], [3, 'goodsLimitBuyNum']]]
                                ],
                                [[8], 'isSingleDirectBuy', [[7], [3, 'isSingleDirectBuy']]]
                            ],
                            [[8], '$gray', [[7], [3, '$gray']]]
                        ],
                        [[8], 'isB', [[7], [3, 'isB']]]
                    ],
                    [[8], '$isAcgTheme', [[7], [3, '$isAcgTheme']]]
                ]);
                Z([3, 'amount-select']);
                Z(z[44]);
                Z([3, 'ay8']);
                Z([[6], [[6], [[7], [3, 'goodsInfo']], [3, 'giveawayEditable']], [3, 'goodsCover']]);
                Z([3, 'ay9']);
                Z(z[90]);
                Z(z[32]);
                Z([3, '136']);
                Z(z[90]);
                Z([3, 'ay_']);
                Z([3, 'ay-']);
                Z([3, 'aa5']);
                Z([3, '赠品']);
                Z([3, 'aa6']);
                Z([a, [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'giveawayEditable']], [3, 'goodsName']]]);
                Z([3, 'aza']);
                Z([3, 'azb']);
                Z([3, '¥0']);
                Z([3, 'azc']);
                Z([
                    a,
                    z[71],
                    [[12], [[6], [[7], [3, 'formateModule']], [3, 'formatPrice']], [[5], [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'giveawayEditable']], [3, 'marketPrice']]]]
                ]);
                Z([[6], [[7], [3, 'skuCertificationList']], [3, 'length']]);
                Z([3, 'mE']);
                Z([3, 'azh']);
                Z([3, 'azi']);
                Z([3, 'azj']);
                Z([3, '商品符合国家标准']);
                Z([3, ' | ']);
                Z([3, '已获得产品数字标识']);
                Z([3, 'azk']);
                Z([3, 'q4']);
                Z(z[42]);
                Z([[6], [[7], [3, 'localSelectSkuCountMap']], [[7], [3, 'selectedSkuId']]]);
                Z([[7], [3, 'goodsInfo']]);
                Z([[7], [3, 'skuSpecSelectorVisible']]);
                Z([3, 'sku-spec-selector']);
                Z([3, 'handleSelectedSkuIdChange']);
                Z(z[119]);
                Z([[7], [3, 'isB']]);
                Z([[7], [3, 'targetSelectedSkuId']]);
                Z(z[120]);
                Z([[7], [3, 'skuMap']]);
                Z([
                    [2, '||'],
                    [
                        [2, '&&'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[7], [3, 'status']],
                                [[6], [[7], [3, 'ActivityStatus']], [3, 'DOING']]
                            ],
                            [
                                [2, '==='],
                                [[7], [3, 'status']],
                                [[6], [[7], [3, 'ActivityStatus']], [3, 'NOT_STARTED']]
                            ]
                        ],
                        [
                            [2, '>='],
                            [[12], [[6], [[7], [3, 'tools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]],
                            [1, 0]
                        ]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [[6], [[7], [3, 'ActivityStatus']], [3, 'STOPPED']]
                    ]
                ]);
                Z([a, [3, 'amount-selector-container '], z[85][2]]);
                Z(z[86]);
                Z(z[87]);
                Z([3, 'amount-observer']);
                Z([[7], [3, 'collectionActivityNo']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsId']]);
                Z([[7], [3, 'participateCount']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsName']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'noDetail']]
                ]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsDesc']]);
                Z([3, 'nj']);
                Z([3, 'azl']);
                Z([3, 'r7']);
                Z([3, '商品描述']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'showImgMark']],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'imageMark']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'imageMark']], [3, 'markId']],
                        [[7], [3, 'STAR_GOODS_MARK_ID']]
                    ]
                ]);
                Z([3, 'showCertificationDialog']);
                Z([3, 'als']);
                Z([3, ' 快团团认证商品 ']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/25cf']]]);
                Z([3, 'azm']);
                Z([3, 'mq']);
                Z([3, 'azn']);
                Z([3, 'nbsp']);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'goodsDesc']]]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'videoList']],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'videoList']], [3, 'length']]
                ]);
                Z([3, 'azp']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'videoList']]);
                Z([3, 'cover']);
                Z([3, 'eL']);
                Z([[6], [[7], [3, 'item']], [3, 'videoUrl']]);
                Z([3, 'ms']);
                Z([3, 'mu']);
                Z([[7], [3, 'index']]);
                Z([3, '1']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'inActivity']],
                    [
                        [2, '!'],
                        [[7], [3, 'isB']]
                    ]
                ]);
                Z([[7], [3, 'videoObserverBottom']]);
                Z([[7], [3, 'VIDEO_TOP_OBSERVER']]);
                Z([[6], [[7], [3, 'item']], [3, 'aigcVideo']]);
                Z([3, 'mv']);
                Z([3, 'playVideo']);
                Z([3, 'mw']);
                Z([[6], [[7], [3, 'item']], [3, 'cover']]);
                Z(z[161]);
                Z([3, 'azo']);
                Z([[6], [[7], [3, 'videoPauseMap']], [[7], [3, 'index']]]);
                Z([[7], [3, 'isPlayingVideo']]);
                Z(z[158]);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'picUrlList']], [3, 'length']],
                    [1, 0]
                ]);
                Z(z[154]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'picUrlList']]);
                Z([3, '*this']);
                Z([3, 'mx']);
                Z(z[161]);
                Z([3, 'my']);
                Z(z[161]);
                Z([3, 'widthFix']);
                Z([1, 1053]);
                Z([[7], [3, 'item']]);
                Z([3, 'azq']);
                Z(z[35]);
                Z([1, false]);
                Z([3, 'l-']);
                Z([[6], [[6], [[7], [3, 'goodsInfo']], [3, 'goodsPropertyList']], [3, 'length']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsPropertyList']]);
                Z(z[35]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [[6], [[7], [3, 'ActivityStatus']], [3, 'DOING']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [[6], [[7], [3, 'ActivityStatus']], [3, 'NOT_STARTED']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [[7], [3, 'enableAssist']],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'isAssist']]
                        ],
                        [
                            [2, '==='],
                            [[7], [3, 'status']],
                            [[6], [[7], [3, 'ActivityStatus']], [3, 'DOING']]
                        ]
                    ],
                    [
                        [2, '!=='],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'assistInfo']], [3, 'status']],
                        [[6], [[7], [3, 'ASSIST_STATUS']], [3, 'CAN_USE_COUPON']]
                    ]
                ]);
                Z([3, 'footer-container az_']);
                Z([3, 'az-']);
                Z([3, 'handleCheck']);
                Z([3, 'a0a _-']);
                Z([3, 'a0b']);
                Z([3, 'abr']);
                Z(z[54]);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'fmtMarketPrice']]]);
                Z([3, 'a0c']);
                Z([3, '直接购买']);
                Z([3, 's6']);
                Z([3, 'a0a a0d']);
                Z(z[200]);
                Z(z[201]);
                Z(z[54]);
                Z([a, z[56][1]]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'assistInfo']], [3, 'status']],
                    [[6], [[7], [3, 'ASSIST_STATUS']], [3, 'CURRENT_ONGOING']]
                ]);
                Z([3, '继续邀请']);
                Z(z[204]);
                Z([3, '低价购买']);
                Z([3, 'footer-container az0']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'isOffShelves']]);
                Z([3, 'lm az0 az1']);
                Z([3, ' 已下架 ']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'goodsGroupPurchase']],
                        [[12], [[6], [[7], [3, 'tools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]]
                    ],
                    [[7], [3, 'groupBuyCanUse']]
                ]);
                Z([3, '_5']);
                Z([3, 'handleCheckBuyGroup']);
                Z([3, 'handleCheckBuySimple']);
                Z(z[119]);
                Z(z[60]);
                Z([[7], [3, 'query']]);
                Z([[7], [3, 'singleGroupBuyShareData']]);
                Z(z[64]);
                Z([[6], [[7], [3, 'localSelectSkuCountMap']], [[7], [3, 'targetSelectedSkuId']]]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']]);
                Z(z[218]);
                Z([3, ' 秒杀已结束 ']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[12], [[6], [[7], [3, 'tools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]]
                    ],
                    [[7], [3, 'inActivity']]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isB']]
                ]);
                Z([3, 'remindCaptain']);
                Z([
                    a,
                    [3, 'lm az0 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isReminded']],
                        [1, 'ayd'],
                        [1, '']
                    ]
                ]);
                Z([3, 's_']);
                Z([
                    a,
                    z[22][2],
                    [
                        [2, '?:'],
                        [[7], [3, 'isReminded']],
                        [1, '已提醒补货'],
                        [1, '提醒补货']
                    ],
                    z[22][2]
                ]);
                Z([3, 'lm ayd az0']);
                Z([3, ' 已抢光 ']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'noStartGoodsSpike']]);
                Z(z[239]);
                Z([3, '秒杀未开始']);
                Z([
                    [2, '&&'],
                    [[12], [[6], [[7], [3, 'tools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]],
                    [
                        [2, '||'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'startBuy']]
                        ],
                        [
                            [2, '>='],
                            [[12], [[6], [[7], [3, 'tools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'startBuy']]
                        ]
                    ]
                ]);
                Z(z[46]);
                Z([3, 's5']);
                Z([3, 'lm az0 az2']);
                Z([[7], [3, 'currentAmount']]);
                Z([3, 'g5']);
                Z([a, z[71], [[7], [3, 'currentAmount']]]);
                Z([3, 'az3']);
                Z([3, '跟团购买']);
                Z([[7], [3, 'onlyDirectBuy']]);
                Z(z[246]);
                Z([3, 'lm az0']);
                Z([3, ' 直接购买 ']);
                Z([[7], [3, 'useDirectBuy']]);
                Z([3, 'az4']);
                Z(z[198]);
                Z([3, 'az5']);
                Z([3, 'az6']);
                Z([3, 'az7']);
                Z([3, '加入购物车']);
                Z(z[246]);
                Z([3, 'az8']);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[7], [3, 'trackingRole']],
                        [1, 0]
                    ],
                    [1, '9952395'],
                    [1, '']
                ]);
                Z(z[266]);
                Z(z[252]);
                Z(z[198]);
                Z(z[255]);
                Z([3, ' 加入购物车 ']);
                Z(z[239]);
                Z(z[240]);
                Z(z[216]);
                Z(z[239]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'ActivityStatus']], [3, 'STOPPED']]
                ]);
                Z([3, ' 团购已结束 ']);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'ActivityStatus']], [3, 'PREVIEW']]
                ]);
                Z([3, ' 未发布 ']);
                Z([3, ' 未开始 ']);
                Z([3, 'a0f']);
                Z(z[87]);
                Z([3, 't']);
                Z([3, '数量']);
                Z([3, 'right']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'startBuy']]);
                Z([3, 'aze']);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'startBuy']], [3, '件起购']]);
                Z(z[46]);
                Z([3, 'azg']);
                Z([3, '卡券类商品单次限购1件。如需购买多件，请多次下单']);
                Z([3, 'pD']);
                Z([3, 'SKU_SELECTOR_COUNTER']);
                Z([a, [3, 'ayb '], z[7][8]]);
                Z([3, 'decreaseCount']);
                Z([
                    a,
                    [3, 'gp aan '],
                    [
                        [2, '?:'],
                        [
                            [2, '!'],
                            [
                                [12],
                                [[6], [[7], [3, 'tools']], [3, 'checkCountVaild']],
                                [
                                    [5],
                                    [
                                        [5],
                                        [
                                            [5],
                                            [
                                                [5],
                                                [
                                                    [5],
                                                    [
                                                        [5],
                                                        [
                                                            [5],
                                                            [
                                                                [5],
                                                                [
                                                                    [5],
                                                                    [
                                                                        [5],
                                                                        [
                                                                            [5],
                                                                            [
                                                                                [2, '-'],
                                                                                [
                                                                                    [2, '||'],
                                                                                    [[6], [[7], [3, 'localSelectSkuCountMap']], [[7], [3, 'targetSelectedSkuId']]],
                                                                                    [1, 0]
                                                                                ],
                                                                                [1, 1]
                                                                            ]
                                                                        ],
                                                                        [[7], [3, 'goodsInfo']]
                                                                    ],
                                                                    [[7], [3, 'selectedList']]
                                                                ],
                                                                [[6], [[7], [3, 'skuMap']], [[7], [3, 'targetSelectedSkuId']]]
                                                            ],
                                                            [
                                                                [2, '||'],
                                                                [
                                                                    [2, '&&'],
                                                                    [[6], [[7], [3, 'selectSkuMap']], [[7], [3, 'targetSelectedSkuId']]],
                                                                    [[6], [[6], [[7], [3, 'selectSkuMap']], [[7], [3, 'targetSelectedSkuId']]], [3, 'count']]
                                                                ],
                                                                [1, 0]
                                                            ]
                                                        ],
                                                        [[7], [3, 'status']]
                                                    ],
                                                    [[7], [3, 'ActivityStatus']]
                                                ],
                                                [[7], [3, 'goodsLimitBuyNum']]
                                            ],
                                            [[7], [3, 'isSingleDirectBuy']]
                                        ],
                                        [[6], [[7], [3, '$gray']], [3, 'quantityThreshold']]
                                    ],
                                    [[7], [3, 'isB']]
                                ]
                            ]
                        ],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([3, 'handleCountChange']);
                Z([3, 'y5']);
                Z([3, 'done']);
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
                                        [[6], [[7], [3, 'goodsInfo']], [3, 'noStartGoodsSpike']],
                                        [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']]
                                    ],
                                    [
                                        [2, '==='],
                                        [[7], [3, 'status']],
                                        [[6], [[7], [3, 'ActivityStatus']], [3, 'STOPPED']]
                                    ]
                                ],
                                [
                                    [2, '==='],
                                    [[12], [[6], [[7], [3, 'tools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]],
                                    [1, 0]
                                ]
                            ],
                            [
                                [2, '&&'],
                                [[6], [[7], [3, 'goodsInfo']], [3, 'startBuy']],
                                [
                                    [2, '<'],
                                    [[12], [[6], [[7], [3, 'tools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]],
                                    [[6], [[7], [3, 'goodsInfo']], [3, 'startBuy']]
                                ]
                            ]
                        ],
                        [[7], [3, 'isSingleDirectBuy']]
                    ],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'isOffShelves']]
                ]);
                Z([3, '5']);
                Z([3, 'number']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'localSelectSkuCountMap']], [[7], [3, 'targetSelectedSkuId']]],
                        [1, 0]
                    ],
                    [1, 0],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'localSelectSkuCountMap']], [[7], [3, 'targetSelectedSkuId']]],
                        [[6], [[7], [3, 'localSelectSkuCountMap']], [[7], [3, 'targetSelectedSkuId']]],
                        [1, 1]
                    ]
                ]);
                Z([3, 'increaseCount']);
                Z([
                    a,
                    [3, 'gp '],
                    [
                        [2, '?:'],
                        [
                            [2, '!'],
                            [
                                [12],
                                [[6], [[7], [3, 'tools']], [3, 'checkCountVaild']],
                                [
                                    [5],
                                    [
                                        [5],
                                        [
                                            [5],
                                            [
                                                [5],
                                                [
                                                    [5],
                                                    [
                                                        [5],
                                                        [
                                                            [5],
                                                            [
                                                                [5],
                                                                [
                                                                    [5],
                                                                    [
                                                                        [5],
                                                                        [
                                                                            [5],
                                                                            [
                                                                                [2, '+'],
                                                                                [
                                                                                    [2, '||'],
                                                                                    [[6], [[7], [3, 'localSelectSkuCountMap']], [[7], [3, 'targetSelectedSkuId']]],
                                                                                    [1, 0]
                                                                                ],
                                                                                [1, 1]
                                                                            ]
                                                                        ],
                                                                        [[7], [3, 'goodsInfo']]
                                                                    ],
                                                                    [[7], [3, 'selectedList']]
                                                                ],
                                                                [[6], [[7], [3, 'skuMap']], [[7], [3, 'targetSelectedSkuId']]]
                                                            ],
                                                            [
                                                                [2, '||'],
                                                                [
                                                                    [2, '&&'],
                                                                    [[6], [[7], [3, 'selectSkuMap']], [[7], [3, 'targetSelectedSkuId']]],
                                                                    [[6], [[6], [[7], [3, 'selectSkuMap']], [[7], [3, 'targetSelectedSkuId']]], [3, 'count']]
                                                                ],
                                                                [1, 0]
                                                            ]
                                                        ],
                                                        [[7], [3, 'status']]
                                                    ],
                                                    [[7], [3, 'ActivityStatus']]
                                                ],
                                                [[7], [3, 'goodsLimitBuyNum']]
                                            ],
                                            [[7], [3, 'isSingleDirectBuy']]
                                        ],
                                        [[6], [[7], [3, '$gray']], [3, 'quantityThreshold']]
                                    ],
                                    [[7], [3, 'isB']]
                                ]
                            ]
                        ],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'showSkuPreviewDialog']]);
                Z([3, 'mz']);
                Z(z[119]);
                Z([[7], [3, '$isAcgTheme']]);
                Z(z[125]);
                Z(z[127]);
                Z([[7], [3, 'showSkuCertificationPanel']]);
                Z(z[108]);
                Z([[7], [3, 'skuCertificationList']]);
                Z([[7], [3, 'showDroneGoodsDialog']]);
                Z(z[12]);
                Z(z[14]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_14);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_14;
        }
        function gz$gwx6_XC_0_15() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_15) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_15;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_15 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '!'],
                    [[7], [3, 'halfBetween']]
                ]);
                Z([3, 'bs0 tabs-class']);
                Z([[7], [3, 'scrollLeft']]);
                Z([a, [3, 'height: '], [[7], [3, 'height']], [3, 'rpx']]);
                Z([[7], [3, 'customTabItem']]);
                Z([[7], [3, 'tabs']]);
                Z([3, '*this']);
                Z([3, 'nn']);
                Z([3, 'tab-container tab-item-container']);
                Z([[7], [3, 'index']]);
                Z([[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'item']]], [3, 'log']]);
                Z([[7], [3, 'item']]);
                Z([
                    a,
                    [3, 'tab-item tab-item-class '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'selectTabKey']],
                            [[7], [3, 'item']]
                        ],
                        [1, ' bs2 active-tab-item'],
                        [1, ' normal-font inactive-tab-item']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'showPop']],
                            [[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'item']]], [3, 'popText']]
                        ],
                        [1, 'bs1'],
                        [1, '']
                    ]
                ]);
                Z([a, z[3][1], z[3][2], [3, 'rpx; line-height: '], z[3][2], [3, 'rpx;']]);
                Z([a, [3, ' '], [[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'item']]], [3, 'formatName']]]);
                Z([[7], [3, 'showCnt']]);
                Z([a, [3, '('], [[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'item']]], [3, 'visibleCount']], [3, ')']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showPop']],
                    [[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'item']]], [3, 'popText']]
                ]);
                Z([3, 'bs3']);
                Z([
                    a,
                    [3, 'top: '],
                    [
                        [2, '-'],
                        [
                            [2, '/'],
                            [[7], [3, 'height']],
                            [1, 2]
                        ],
                        [1, 21]
                    ],
                    z[3][3]
                ]);
                Z([a, z[14][1], [[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'item']]], [3, 'popText']], z[14][1]]);
                Z([[7], [3, 'halfBetween']]);
                Z(z[1]);
                Z(z[2]);
                Z([a, z[3][1], z[3][2], z[3][3]]);
                Z(z[4]);
                Z(z[5]);
                Z(z[6]);
                Z([3, 'bs4']);
                Z(z[7]);
                Z(z[8]);
                Z(z[9]);
                Z(z[11]);
                Z([
                    a,
                    z[12][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'selectTabKey']],
                            [[7], [3, 'item']]
                        ],
                        [1, 'bs2'],
                        [1, ' normal-font inactive-tab-item']
                    ],
                    z[12][3],
                    z[12][4]
                ]);
                Z([a, z[3][1], z[3][2], z[13][3], z[3][2], z[13][5]]);
                Z([a, z[14][1], z[14][2]]);
                Z(z[15]);
                Z([a, z[16][1], z[16][2], z[16][3]]);
                Z(z[17]);
                Z(z[18]);
                Z([
                    a,
                    z[19][1],
                    [
                        [2, '-'],
                        [
                            [2, '/'],
                            [[7], [3, 'height']],
                            [1, 2]
                        ],
                        [1, 15]
                    ],
                    z[3][3]
                ]);
                Z([a, z[14][1], z[20][2], z[14][1]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_15);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_15;
        }
        function gz$gwx6_XC_0_16() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_16) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_16;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_16 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'bv2']);
                Z([3, 't']);
                Z([3, '管制说明']);
                Z([3, 'dd']);
                Z([3, '北京市：']);
                Z([
                    3,
                    '根据《北京市无人驾驶航空器管理规定》，禁止向在北京行政区域内的单位和个人销售、出租无人驾驶航空器及其核心部件。同时根据《无人驾驶航空器飞行管理暂行条例》第十九条及北京、上海地区相关规定，北京市行政区全域为无人驾驶航空器管制空域，未经空中交通管理机构批准，不得在管制空域内实施无人驾驶航空器飞行活动。'
                ]);
                Z(z[5]);
                Z([3, '上海市：']);
                Z([3, '上海市行政区域内须通过“随申办”APP（含支付宝、微信小程序）完成线上实名登记，每次飞行前通过“随申办”APP进行飞行报备，限飞高度120米。']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_16);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_16;
        }
        function gz$gwx6_XC_0_17() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_17) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_17;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_17 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'bv3']);
                Z([[7], [3, 'goodsPropertyList']]);
                Z([3, 'index']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'values']], [3, 'length']]);
                Z([3, 'bv4']);
                Z([3, 'bv5']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'desc']]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'displayType']],
                    [[6], [[7], [3, 'GOODS_PROP_TYPE']], [3, 'IMAGE']]
                ]);
                Z([3, 'imgUrl']);
                Z([[6], [[7], [3, 'item']], [3, 'values']]);
                Z(z[2]);
                Z([3, 'my']);
                Z([[7], [3, 'imgUrl']]);
                Z([3, 'bv6']);
                Z([3, 'widthFix']);
                Z(z[12]);
                Z([[7], [3, 'watermark']]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'displayType']],
                        [[6], [[7], [3, 'GOODS_PROP_TYPE']], [3, 'INPUT']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'displayType']],
                        [[6], [[7], [3, 'GOODS_PROP_TYPE']], [3, 'SELECT']]
                    ]
                ]);
                Z([3, 'bv7']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'values']]]);
                Z([[6], [[7], [3, 'item']], [3, 'unit']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'unit']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_17);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_17;
        }
        function gz$gwx6_XC_0_18() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_18) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_18;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_18 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, '_5 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'isOffShelves']],
                        [1, '_4'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'singleGroupBuyShareData']],
                    [[6], [[7], [3, 'singleGroupBuyShareData']], [3, 'isOthersGroup']]
                ]);
                Z([3, 'handleCheckBuyGroup']);
                Z([3, 'bv9']);
                Z([3, 'jr']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'lastGroupPriceInYuan']],
                    [
                        [2, '!=='],
                        [[7], [3, 'lastGroupPriceInYuan']],
                        [1, '0']
                    ]
                ]);
                Z([3, 'abq']);
                Z([3, 'abr']);
                Z([3, '￥']);
                Z([3, 'abs']);
                Z([a, [[7], [3, 'lastGroupPriceInYuan']]]);
                Z([3, 'avj']);
                Z([3, '参与好友拼团']);
                Z([3, 'handleCheckBuySimple']);
                Z([3, 'bv8']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'lastSkuPriceText']],
                    [
                        [2, '!=='],
                        [[7], [3, 'lastSkuPriceText']],
                        [1, '0']
                    ]
                ]);
                Z([3, 'bv_']);
                Z(z[7]);
                Z(z[8]);
                Z(z[9]);
                Z([a, [3, ' '], [[7], [3, 'lastSkuPriceText']]]);
                Z(z[11]);
                Z([3, '单独购买']);
                Z(z[2]);
                Z([3, '_8']);
                Z(z[5]);
                Z(z[6]);
                Z(z[7]);
                Z(z[8]);
                Z(z[9]);
                Z([a, z[10][1]]);
                Z(z[11]);
                Z([3, '立即拼团']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_18);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_18;
        }
        function gz$gwx6_XC_0_19() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_19) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_19;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_19 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, '产品数字标识']);
                Z([3, 'bv-']);
                Z([3, 'body']);
                Z([3, 't']);
                Z([3, '国家编码中心已核验商品资质，资质符合国家标准']);
                Z([[7], [3, 'skuCertificationList']]);
                Z([3, 'index']);
                Z([3, 'bwa']);
                Z([3, 'ly']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'skuName']], [3, ' ']]);
                Z([3, 'uz']);
                Z([3, 'widthFix']);
                Z([[6], [[7], [3, 'item']], [3, 'skuQuantityIdentifyUrl']]);
                Z([3, '48']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_19);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_19;
        }
        function gz$gwx6_XC_0_20() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_20) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_20;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_20 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'bwh']);
                Z([3, 'bwi']);
                Z([3, ' 阶梯价 ']);
                Z([3, 'bwj']);
                Z([3, ' 截团后差价原路退 ']);
                Z([3, 'bwb external-class']);
                Z([[7], [3, 'scrollLeft']]);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'diffCountObj']], [3, 'diffCount']],
                    [1, 'height: 164rpx'],
                    [1, 'height: 128rpx']
                ]);
                Z([[7], [3, 'stepList']]);
                Z([3, '*this']);
                Z([3, 'afx']);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [
                            [2, '<'],
                            [[6], [[7], [3, 'stepList']], [3, 'length']],
                            [1, 4]
                        ],
                        [
                            [2, '=='],
                            [[7], [3, 'index']],
                            [1, 0]
                        ]
                    ],
                    [1, 'margin-left: 28rpx'],
                    [1, '']
                ]);
                Z([3, 'bwc']);
                Z([3, 'ay4']);
                Z([3, '¥']);
                Z([3, 'bwd']);
                Z([a, [[12], [[6], [[7], [3, 'stepPrice']], [3, 'formatPrice']], [[5], [[6], [[7], [3, 'item']], [3, 'price']]]]]);
                Z([
                    [2, '=='],
                    [[6], [[7], [3, 'diffCountObj']], [3, 'currentStep']],
                    [[7], [3, 'index']]
                ]);
                Z([3, 'wx/120a']);
                Z([3, 'bwe']);
                Z([3, 'bwf']);
                Z([a, [3, ' 累计跟团≥'], [[6], [[7], [3, 'item']], [3, 'buyNum']], [3, ' ']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '=='],
                        [1, 0],
                        [[7], [3, 'index']]
                    ],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'diffCountObj']], [3, 'diffCount']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'afz']);
                Z([a, [3, ' 差'], [[6], [[7], [3, 'diffCountObj']], [3, 'diffCount']], [3, '件 ']]);
                Z([
                    [2, '!='],
                    [[7], [3, 'index']],
                    [
                        [2, '-'],
                        [[6], [[7], [3, 'stepList']], [3, 'length']],
                        [1, 1]
                    ]
                ]);
                Z([3, 'bwg']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_20);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_20;
        }
        function gz$gwx6_XC_0_21() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_21) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_21;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_21 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'categoryList']]);
                Z([3, '*this']);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'skuIdList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'bso']);
                Z([3, 'bwk']);
                Z([a, [[7], [3, 'item']]]);
                Z([3, 'bwl']);
                Z([3, 'specIndex']);
                Z([3, 'specItem']);
                Z([[6], [[7], [3, 'targetCategoryListMap']], [[7], [3, 'item']]]);
                Z([3, 'specId']);
                Z([3, 'handleSelectSku']);
                Z([
                    a,
                    [3, 'a-i '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'specItem']], [3, 'isSelected']],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'specIndex']]);
                Z([[6], [[7], [3, 'specItem']], [3, 'isDisabled']]);
                Z([a, [3, ' '], [[6], [[7], [3, 'specItem']], [3, 'name']], [3, ' ']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_21);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_21;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_0 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_0 = true;
        var x = [
            './packageA/$/b9.wxml',
            './packageA/$/c3.wxml',
            './packageA/$/c9.wxml',
            './packageA/$/d5.wxml',
            './packageA/$/da.wxml',
            './packageA/$/di.wxml',
            './packageA/$/dl.wxml',
            './packageA/$/dm.wxml',
            './packageA/$/dr.wxml',
            './packageA/$/dv.wxml',
            './packageA/$/ec.wxml',
            './packageA/$/ef.wxml',
            './packageA/$/ei.wxml',
            './packageA/$/ej.wxml',
            's.wxml',
            './packageA/$/mh.wxml',
            './packageA/$/mq.wxml',
            './packageA/$/mr.wxml',
            './packageA/$/ms.wxml',
            './packageA/$/mt.wxml',
            './packageA/$/mu.wxml',
            './packageA/$/mv.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_1();
            var oD = _v();
            _(r, oD);
            if (_oz(z, 0, e, s, gg)) {
                oD.wxVkey = 1;
                var fE = _n('v');
                _rz(z, fE, 'class', 1, e, s, gg);
                var cF = _n('v');
                _rz(z, cF, 'class', 2, e, s, gg);
                var hG = _v();
                _(cF, hG);
                var oH = function (oJ, cI, lK, gg) {
                    var tM = _n('v');
                    _rz(z, tM, 'class', 6, oJ, cI, gg);
                    var eN = _mz(z, 'a', ['src', 7, 'vClass', 1], [], oJ, cI, gg);
                    _(tM, eN);
                    _(lK, tM);
                    return lK;
                };
                hG.wxXCkey = 4;
                _2z(z, 4, oH, e, s, gg, hG, 'item', 'index', 'index');
                var bO = _n('v');
                _rz(z, bO, 'class', 9, e, s, gg);
                var oP = _n('v');
                _rz(z, oP, 'class', 10, e, s, gg);
                var xQ = _oz(z, 11, e, s, gg);
                _(oP, xQ);
                _(bO, oP);
                var oR = _n('v');
                _rz(z, oR, 'class', 12, e, s, gg);
                var fS = _oz(z, 13, e, s, gg);
                _(oR, fS);
                _(bO, oR);
                var cT = _n('v');
                _rz(z, cT, 'class', 14, e, s, gg);
                var hU = _oz(z, 15, e, s, gg);
                _(cT, hU);
                _(bO, cT);
                _(cF, bO);
                _(fE, cF);
                _(oD, fE);
            }
            oD.wxXCkey = 1;
            oD.wxXCkey = 3;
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
            var z = gz$gwx6_XC_0_2();
            var cW = _n('v');
            _rz(z, cW, 'class', 0, e, s, gg);
            var lY = _n('v');
            _rz(z, lY, 'class', 1, e, s, gg);
            var aZ = _n('v');
            _rz(z, aZ, 'class', 2, e, s, gg);
            var t1 = _oz(z, 3, e, s, gg);
            _(aZ, t1);
            _(lY, aZ);
            var e2 = _n('v');
            _rz(z, e2, 'class', 4, e, s, gg);
            var b3 = _oz(z, 5, e, s, gg);
            _(e2, b3);
            _(lY, e2);
            _(cW, lY);
            var oX = _v();
            _(cW, oX);
            if (_oz(z, 6, e, s, gg)) {
                oX.wxVkey = 1;
                var o4 = _n('v');
                _rz(z, o4, 'class', 7, e, s, gg);
                var x5 = _n('text');
                _rz(z, x5, 'class', 8, e, s, gg);
                var o6 = _oz(z, 9, e, s, gg);
                _(x5, o6);
                _(o4, x5);
                _(oX, o4);
            }
            oX.wxXCkey = 1;
            _(r, cW);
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
            var z = gz$gwx6_XC_0_3();
            var o0 = _mz(z, 'v', ['catchtap', 0, 'class', 1], [], e, s, gg);
            var oBB = _n('slot');
            _(o0, oBB);
            var lCB = _mz(z, 'co', ['item', 2, 'showStarActivityTag', 1], [], e, s, gg);
            _(o0, lCB);
            var cAB = _v();
            _(o0, cAB);
            if (_oz(z, 4, e, s, gg)) {
                cAB.wxVkey = 1;
                var aDB = _n('v');
                _rz(z, aDB, 'class', 5, e, s, gg);
                var eFB = _n('v');
                _rz(z, eFB, 'class', 6, e, s, gg);
                var bGB = _v();
                _(eFB, bGB);
                if (_oz(z, 7, e, s, gg)) {
                    bGB.wxVkey = 1;
                    var oHB = _n('v');
                    _rz(z, oHB, 'class', 8, e, s, gg);
                    var xIB = _n('text');
                    var oJB = _oz(z, 9, e, s, gg);
                    _(xIB, oJB);
                    _(oHB, xIB);
                    var fKB = _oz(z, 10, e, s, gg);
                    _(oHB, fKB);
                    _(bGB, oHB);
                }
                bGB.wxXCkey = 1;
                _(aDB, eFB);
                var tEB = _v();
                _(aDB, tEB);
                if (_oz(z, 11, e, s, gg)) {
                    tEB.wxVkey = 1;
                    var cLB = _n('v');
                    _rz(z, cLB, 'class', 12, e, s, gg);
                    var hMB = _v();
                    _(cLB, hMB);
                    if (_oz(z, 13, e, s, gg)) {
                        hMB.wxVkey = 1;
                        var oPB = _mz(
                            z,
                            'v',
                            ['catchtap', 14, 'class', 1, 'data-activity-no', 2, 'data-log', 3, 'data-log-activity_no', 4, 'data-log-ktt_idx', 5, 'data-log-request_id', 6],
                            [],
                            e,
                            s,
                            gg
                        );
                        var lQB = _mz(z, 'e', ['bind:onImpr', 21, 'data-log', 1, 'data-log-activity_no', 2, 'data-log-ktt_idx', 3, 'data-log-request_id', 4], [], e, s, gg);
                        var aRB = _oz(z, 26, e, s, gg);
                        _(lQB, aRB);
                        _(oPB, lQB);
                        _(hMB, oPB);
                        var cOB = _v();
                        _(hMB, cOB);
                        if (_oz(z, 27, e, s, gg)) {
                            cOB.wxVkey = 1;
                            var tSB = _mz(
                                z,
                                'v',
                                [
                                    'catchtap',
                                    28,
                                    'class',
                                    1,
                                    'data-activity-no',
                                    2,
                                    'data-activity-src',
                                    3,
                                    'data-log',
                                    4,
                                    'data-log-activity_no',
                                    5,
                                    'data-log-ktt_idx',
                                    6,
                                    'data-log-request_id',
                                    7
                                ],
                                [],
                                e,
                                s,
                                gg
                            );
                            var eTB = _mz(z, 'e', ['bind:onImpr', 36, 'data-log', 1, 'data-log-activity_no', 2, 'data-log-ktt_idx', 3, 'data-log-request_id', 4], [], e, s, gg);
                            var bUB = _oz(z, 41, e, s, gg);
                            _(eTB, bUB);
                            _(tSB, eTB);
                            _(cOB, tSB);
                        }
                        cOB.wxXCkey = 1;
                        cOB.wxXCkey = 3;
                    }
                    var oNB = _v();
                    _(cLB, oNB);
                    if (_oz(z, 42, e, s, gg)) {
                        oNB.wxVkey = 1;
                        var oVB = _mz(z, 'v', ['catch:tap', 43, 'class', 1], [], e, s, gg);
                        var xWB = _oz(z, 45, e, s, gg);
                        _(oVB, xWB);
                        _(oNB, oVB);
                    }
                    hMB.wxXCkey = 1;
                    hMB.wxXCkey = 3;
                    oNB.wxXCkey = 1;
                    _(tEB, cLB);
                }
                tEB.wxXCkey = 1;
                tEB.wxXCkey = 3;
                _(cAB, aDB);
            } else {
                cAB.wxVkey = 2;
                var oXB = _n('v');
                _rz(z, oXB, 'class', 46, e, s, gg);
                _(cAB, oXB);
            }
            cAB.wxXCkey = 1;
            cAB.wxXCkey = 3;
            _(r, o0);
            var c8 = _v();
            _(r, c8);
            if (_oz(z, 47, e, s, gg)) {
                c8.wxVkey = 1;
                var fYB = _mz(z, 'aa', ['isHelpSell', -1, 'bind:close', 48, 'bind:success', 1, 'showAuthPhoneInfo', 2], [], e, s, gg);
                _(c8, fYB);
            }
            var h9 = _v();
            _(r, h9);
            if (_oz(z, 51, e, s, gg)) {
                h9.wxVkey = 1;
                var cZB = _mz(z, 'a1', ['bind:close', 52, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(h9, cZB);
            }
            c8.wxXCkey = 1;
            c8.wxXCkey = 3;
            h9.wxXCkey = 1;
            h9.wxXCkey = 3;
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
            var z = gz$gwx6_XC_0_4();
            var o2B = _mz(z, 'v', ['bindtap', 0, 'class', 1], [], e, s, gg);
            var o4B = _mz(z, 'a', ['src', 2, 'vClass', 1], [], e, s, gg);
            _(o2B, o4B);
            var c3B = _v();
            _(o2B, c3B);
            if (_oz(z, 4, e, s, gg)) {
                c3B.wxVkey = 1;
                var l5B = _n('v');
                _rz(z, l5B, 'class', 5, e, s, gg);
                _(c3B, l5B);
            } else if (_oz(z, 6, e, s, gg)) {
                c3B.wxVkey = 2;
                var a6B = _n('v');
                _rz(z, a6B, 'class', 7, e, s, gg);
                var t7B = _oz(z, 8, e, s, gg);
                _(a6B, t7B);
                _(c3B, a6B);
            }
            c3B.wxXCkey = 1;
            _(r, o2B);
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
            var z = gz$gwx6_XC_0_5();
            var o0B = _n('v');
            _rz(z, o0B, 'class', 0, e, s, gg);
            var xAC = _v();
            _(o0B, xAC);
            if (_oz(z, 1, e, s, gg)) {
                xAC.wxVkey = 1;
                var oBC = _n('v');
                _rz(z, oBC, 'class', 2, e, s, gg);
                _(xAC, oBC);
            }
            var fCC = _oz(z, 3, e, s, gg);
            _(o0B, fCC);
            xAC.wxXCkey = 1;
            _(r, o0B);
            var b9B = _v();
            _(r, b9B);
            if (_oz(z, 4, e, s, gg)) {
                b9B.wxVkey = 1;
                var cDC = _n('v');
                _rz(z, cDC, 'class', 5, e, s, gg);
                var hEC = _n('v');
                _rz(z, hEC, 'class', 6, e, s, gg);
                var oFC = _n('v');
                _rz(z, oFC, 'class', 7, e, s, gg);
                _(hEC, oFC);
                var cGC = _n('v');
                _rz(z, cGC, 'class', 8, e, s, gg);
                var oHC = _oz(z, 9, e, s, gg);
                _(cGC, oHC);
                _(hEC, cGC);
                _(cDC, hEC);
                var lIC = _n('v');
                _rz(z, lIC, 'class', 10, e, s, gg);
                var aJC = _v();
                _(lIC, aJC);
                var tKC = function (bMC, eLC, oNC, gg) {
                    var oPC = _n('text');
                    var fQC = _oz(z, 13, bMC, eLC, gg);
                    _(oPC, fQC);
                    _(oNC, oPC);
                    return oNC;
                };
                aJC.wxXCkey = 2;
                _2z(z, 12, tKC, e, s, gg, aJC, 'promiseItem', 'index', '');
                _(cDC, lIC);
                _(b9B, cDC);
            }
            var cRC = _n('v');
            _rz(z, cRC, 'class', 14, e, s, gg);
            var lWC = _n('v');
            _rz(z, lWC, 'class', 15, e, s, gg);
            var aXC = _n('v');
            _rz(z, aXC, 'class', 16, e, s, gg);
            var tYC = _n('text');
            _rz(z, tYC, 'class', 17, e, s, gg);
            var eZC = _oz(z, 18, e, s, gg);
            _(tYC, eZC);
            _(aXC, tYC);
            var b1C = _n('text');
            var o2C = _oz(z, 19, e, s, gg);
            _(b1C, o2C);
            _(aXC, b1C);
            _(lWC, aXC);
            _(cRC, lWC);
            var hSC = _v();
            _(cRC, hSC);
            if (_oz(z, 20, e, s, gg)) {
                hSC.wxVkey = 1;
                var x3C = _n('v');
                _rz(z, x3C, 'class', 21, e, s, gg);
                var o4C = _oz(z, 22, e, s, gg);
                _(x3C, o4C);
                _(hSC, x3C);
            }
            var oTC = _v();
            _(cRC, oTC);
            if (_oz(z, 23, e, s, gg)) {
                oTC.wxVkey = 1;
                var f5C = _n('v');
                _rz(z, f5C, 'class', 24, e, s, gg);
                var c6C = _oz(z, 25, e, s, gg);
                _(f5C, c6C);
                _(oTC, f5C);
            }
            var cUC = _v();
            _(cRC, cUC);
            if (_oz(z, 26, e, s, gg)) {
                cUC.wxVkey = 1;
                var h7C = _n('v');
                _rz(z, h7C, 'class', 27, e, s, gg);
                var o8C = _n('v');
                _rz(z, o8C, 'class', 28, e, s, gg);
                var c9C = _oz(z, 29, e, s, gg);
                _(o8C, c9C);
                _(h7C, o8C);
                _(cUC, h7C);
            }
            var oVC = _v();
            _(cRC, oVC);
            if (_oz(z, 30, e, s, gg)) {
                oVC.wxVkey = 1;
                var o0C = _n('v');
                _rz(z, o0C, 'class', 31, e, s, gg);
                var lAD = _oz(z, 32, e, s, gg);
                _(o0C, lAD);
                _(oVC, o0C);
            }
            hSC.wxXCkey = 1;
            oTC.wxXCkey = 1;
            cUC.wxXCkey = 1;
            oVC.wxXCkey = 1;
            _(r, cRC);
            var aBD = _n('v');
            _rz(z, aBD, 'class', 33, e, s, gg);
            var tCD = _v();
            _(aBD, tCD);
            var eDD = function (oFD, bED, xGD, gg) {
                var fID = _n('v');
                _rz(z, fID, 'class', 37, oFD, bED, gg);
                var cJD = _n('v');
                _rz(z, cJD, 'class', 38, oFD, bED, gg);
                var oLD = _n('j');
                _rz(z, oLD, 'externalClass', 39, oFD, bED, gg);
                var cMD = _mz(z, 'a', ['mode', 40, 'resizeWidth', 1, 'src', 2, 'vClass', 3], [], oFD, bED, gg);
                _(oLD, cMD);
                _(cJD, oLD);
                var hKD = _v();
                _(cJD, hKD);
                if (_oz(z, 44, oFD, bED, gg)) {
                    hKD.wxVkey = 1;
                    var oND = _mz(z, 'a', ['src', 45, 'vClass', 1], [], oFD, bED, gg);
                    _(hKD, oND);
                }
                hKD.wxXCkey = 1;
                hKD.wxXCkey = 3;
                _(fID, cJD);
                _(xGD, fID);
                return xGD;
            };
            tCD.wxXCkey = 4;
            _2z(z, 35, eDD, e, s, gg, tCD, 'img', 'index', 'index');
            _(r, aBD);
            b9B.wxXCkey = 1;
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
            var z = gz$gwx6_XC_0_6();
            var aPD = _n('v');
            _rz(z, aPD, 'class', 0, e, s, gg);
            var tQD = _v();
            _(aPD, tQD);
            if (_oz(z, 1, e, s, gg)) {
                tQD.wxVkey = 1;
                var eRD = _n('v');
                _rz(z, eRD, 'class', 2, e, s, gg);
                _(tQD, eRD);
            }
            var bSD = _mz(z, 'v', ['bindtap', 3, 'class', 1], [], e, s, gg);
            var oTD = _mz(z, 'v', ['class', 5, 'data-value', 1], [], e, s, gg);
            var fWD = _n('j');
            var cXD = _mz(z, 'a', ['lazyLoad', -1, 'mode', 7, 'resizeWidth', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
            _(fWD, cXD);
            _(oTD, fWD);
            var xUD = _v();
            _(oTD, xUD);
            if (_oz(z, 11, e, s, gg)) {
                xUD.wxVkey = 1;
                var hYD = _n('v');
                _rz(z, hYD, 'class', 12, e, s, gg);
                var oZD = _oz(z, 13, e, s, gg);
                _(hYD, oZD);
                _(xUD, hYD);
            }
            var oVD = _v();
            _(oTD, oVD);
            if (_oz(z, 14, e, s, gg)) {
                oVD.wxVkey = 1;
                var c1D = _n('v');
                _rz(z, c1D, 'class', 15, e, s, gg);
                var o2D = _mz(z, 'a', ['mode', 16, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(c1D, o2D);
                var l3D = _n('text');
                var a4D = _oz(z, 19, e, s, gg);
                _(l3D, a4D);
                _(c1D, l3D);
                _(oVD, c1D);
            }
            xUD.wxXCkey = 1;
            oVD.wxXCkey = 1;
            oVD.wxXCkey = 3;
            _(bSD, oTD);
            var t5D = _n('v');
            _rz(z, t5D, 'class', 20, e, s, gg);
            var b7D = _n('v');
            _rz(z, b7D, 'class', 21, e, s, gg);
            var o8D = _v();
            _(b7D, o8D);
            if (_oz(z, 22, e, s, gg)) {
                o8D.wxVkey = 1;
                var x9D = _n('v');
                _rz(z, x9D, 'class', 23, e, s, gg);
                var fAE = _n('v');
                _rz(z, fAE, 'class', 24, e, s, gg);
                _(x9D, fAE);
                var o0D = _v();
                _(x9D, o0D);
                if (_oz(z, 25, e, s, gg)) {
                    o0D.wxVkey = 1;
                    var cBE = _n('v');
                    _rz(z, cBE, 'class', 26, e, s, gg);
                    var hCE = _mz(z, 'q', ['afterText', 27, 'bind:activityStart', 1, 'bind:activityStop', 2, 'endTime', 3, 'notStart', 4, 'startTime', 5], [], e, s, gg);
                    _(cBE, hCE);
                    _(o0D, cBE);
                } else {
                    o0D.wxVkey = 2;
                    var oDE = _n('v');
                    _rz(z, oDE, 'class', 33, e, s, gg);
                    var cEE = _oz(z, 34, e, s, gg);
                    _(oDE, cEE);
                    _(o0D, oDE);
                }
                o0D.wxXCkey = 1;
                o0D.wxXCkey = 3;
                _(o8D, x9D);
            }
            var oFE = _n('v');
            _rz(z, oFE, 'class', 35, e, s, gg);
            var lGE = _oz(z, 36, e, s, gg);
            _(oFE, lGE);
            _(b7D, oFE);
            var aHE = _n('v');
            _rz(z, aHE, 'class', 37, e, s, gg);
            var eJE = _n('v');
            _rz(z, eJE, 'class', 38, e, s, gg);
            var bKE = _v();
            _(eJE, bKE);
            if (_oz(z, 39, e, s, gg)) {
                bKE.wxVkey = 1;
                var xME = _n('v');
                _rz(z, xME, 'class', 40, e, s, gg);
                var oNE = _v();
                _(xME, oNE);
                if (_oz(z, 41, e, s, gg)) {
                    oNE.wxVkey = 1;
                    var fOE = _n('text');
                    var cPE = _oz(z, 42, e, s, gg);
                    _(fOE, cPE);
                    _(oNE, fOE);
                } else if (_oz(z, 43, e, s, gg)) {
                    oNE.wxVkey = 2;
                    var hQE = _n('text');
                    var oRE = _oz(z, 44, e, s, gg);
                    _(hQE, oRE);
                    _(oNE, hQE);
                } else if (_oz(z, 45, e, s, gg)) {
                    oNE.wxVkey = 3;
                    var cSE = _n('v');
                    _rz(z, cSE, 'class', 46, e, s, gg);
                    var oTE = _mz(z, 'a', ['src', 47, 'vClass', 1], [], e, s, gg);
                    _(cSE, oTE);
                    var lUE = _oz(z, 49, e, s, gg);
                    _(cSE, lUE);
                    _(oNE, cSE);
                } else {
                    oNE.wxVkey = 4;
                    var aVE = _n('text');
                    var tWE = _oz(z, 50, e, s, gg);
                    _(aVE, tWE);
                    var eXE = _n('text');
                    _rz(z, eXE, 'class', 51, e, s, gg);
                    var bYE = _oz(z, 52, e, s, gg);
                    _(eXE, bYE);
                    _(aVE, eXE);
                    var oZE = _oz(z, 53, e, s, gg);
                    _(aVE, oZE);
                    _(oNE, aVE);
                }
                oNE.wxXCkey = 1;
                oNE.wxXCkey = 3;
                _(bKE, xME);
            }
            var oLE = _v();
            _(eJE, oLE);
            if (_oz(z, 54, e, s, gg)) {
                oLE.wxVkey = 1;
                var x1E = _n('v');
                _rz(z, x1E, 'class', 55, e, s, gg);
                var f3E = _oz(z, 56, e, s, gg);
                _(x1E, f3E);
                var o2E = _v();
                _(x1E, o2E);
                if (_oz(z, 57, e, s, gg)) {
                    o2E.wxVkey = 1;
                    var c4E = _n('text');
                    var h5E = _oz(z, 58, e, s, gg);
                    _(c4E, h5E);
                    _(o2E, c4E);
                }
                o2E.wxXCkey = 1;
                _(oLE, x1E);
            }
            bKE.wxXCkey = 1;
            bKE.wxXCkey = 3;
            oLE.wxXCkey = 1;
            _(aHE, eJE);
            var tIE = _v();
            _(aHE, tIE);
            if (_oz(z, 59, e, s, gg)) {
                tIE.wxVkey = 1;
                var o6E = _n('v');
                _rz(z, o6E, 'class', 60, e, s, gg);
                var c7E = _oz(z, 61, e, s, gg);
                _(o6E, c7E);
                _(tIE, o6E);
            }
            tIE.wxXCkey = 1;
            _(b7D, aHE);
            o8D.wxXCkey = 1;
            o8D.wxXCkey = 3;
            _(t5D, b7D);
            var e6D = _v();
            _(t5D, e6D);
            if (_oz(z, 62, e, s, gg)) {
                e6D.wxVkey = 1;
                var o8E = _n('v');
                _rz(z, o8E, 'class', 63, e, s, gg);
                var l9E = _n('v');
                _rz(z, l9E, 'class', 64, e, s, gg);
                var a0E = _v();
                _(l9E, a0E);
                if (_oz(z, 65, e, s, gg)) {
                    a0E.wxVkey = 1;
                    var tAF = _n('v');
                    _rz(z, tAF, 'class', 66, e, s, gg);
                    var eBF = _n('text');
                    _rz(z, eBF, 'class', 67, e, s, gg);
                    var bCF = _oz(z, 68, e, s, gg);
                    _(eBF, bCF);
                    _(tAF, eBF);
                    var oDF = _n('text');
                    _rz(z, oDF, 'class', 69, e, s, gg);
                    var xEF = _oz(z, 70, e, s, gg);
                    _(oDF, xEF);
                    _(tAF, oDF);
                    var oFF = _oz(z, 71, e, s, gg);
                    _(tAF, oFF);
                    _(a0E, tAF);
                } else {
                    a0E.wxVkey = 2;
                    var fGF = _n('v');
                    _rz(z, fGF, 'class', 72, e, s, gg);
                    var hIF = _n('v');
                    _rz(z, hIF, 'class', 73, e, s, gg);
                    var oJF = _n('text');
                    _rz(z, oJF, 'class', 74, e, s, gg);
                    var cKF = _oz(z, 75, e, s, gg);
                    _(oJF, cKF);
                    _(hIF, oJF);
                    var oLF = _n('text');
                    _rz(z, oLF, 'class', 76, e, s, gg);
                    var lMF = _oz(z, 77, e, s, gg);
                    _(oLF, lMF);
                    _(hIF, oLF);
                    _(fGF, hIF);
                    var cHF = _v();
                    _(fGF, cHF);
                    if (_oz(z, 78, e, s, gg)) {
                        cHF.wxVkey = 1;
                        var aNF = _n('v');
                        _rz(z, aNF, 'class', 79, e, s, gg);
                        var tOF = _n('text');
                        _rz(z, tOF, 'class', 80, e, s, gg);
                        var ePF = _oz(z, 81, e, s, gg);
                        _(tOF, ePF);
                        _(aNF, tOF);
                        _(cHF, aNF);
                    } else if (_oz(z, 82, e, s, gg)) {
                        cHF.wxVkey = 2;
                        var bQF = _n('v');
                        _rz(z, bQF, 'class', 83, e, s, gg);
                        var oRF = _oz(z, 84, e, s, gg);
                        _(bQF, oRF);
                        _(cHF, bQF);
                    }
                    cHF.wxXCkey = 1;
                    _(a0E, fGF);
                }
                a0E.wxXCkey = 1;
                _(o8E, l9E);
                var xSF = _n('v');
                _rz(z, xSF, 'class', 85, e, s, gg);
                var oTF = _v();
                _(xSF, oTF);
                if (_oz(z, 86, e, s, gg)) {
                    oTF.wxVkey = 1;
                    var fUF = _n('v');
                    _rz(z, fUF, 'class', 87, e, s, gg);
                    var cVF = _mz(z, 'v', ['catch:tap', 88, 'class', 1], [], e, s, gg);
                    var hWF = _oz(z, 90, e, s, gg);
                    _(cVF, hWF);
                    _(fUF, cVF);
                    _(oTF, fUF);
                } else {
                    oTF.wxVkey = 2;
                    var oXF = _n('v');
                    _rz(z, oXF, 'class', 91, e, s, gg);
                    var cYF = _mz(z, 'v', ['catch:tap', 92, 'class', 1, 'id', 2], [], e, s, gg);
                    var oZF = _oz(z, 95, e, s, gg);
                    _(cYF, oZF);
                    _(oXF, cYF);
                    _(oTF, oXF);
                }
                oTF.wxXCkey = 1;
                _(o8E, xSF);
                _(e6D, o8E);
            }
            e6D.wxXCkey = 1;
            _(bSD, t5D);
            _(aPD, bSD);
            tQD.wxXCkey = 1;
            _(r, aPD);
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
            var z = gz$gwx6_XC_0_7();
            var e4F = _mz(z, 'v', ['class', 0, 'style', 1], [], e, s, gg);
            var b5F = _v();
            _(e4F, b5F);
            if (_oz(z, 2, e, s, gg)) {
                b5F.wxVkey = 1;
                var o6F = _v();
                _(b5F, o6F);
                if (_oz(z, 3, e, s, gg)) {
                    o6F.wxVkey = 1;
                    var x7F = _n('v');
                    _rz(z, x7F, 'class', 4, e, s, gg);
                    var o8F = _v();
                    _(x7F, o8F);
                    var f9F = function (hAG, c0F, oBG, gg) {
                        var oDG = _v();
                        _(oBG, oDG);
                        if (_oz(z, 7, hAG, c0F, gg)) {
                            oDG.wxVkey = 1;
                            var lEG = _n('text');
                            lEG.attr['decode'] = true;
                            var aFG = _oz(z, 8, hAG, c0F, gg);
                            _(lEG, aFG);
                            _(oDG, lEG);
                        } else {
                            oDG.wxVkey = 2;
                            var tGG = _n('text');
                            _rz(z, tGG, 'style', 9, hAG, c0F, gg);
                            var eHG = _oz(z, 10, hAG, c0F, gg);
                            _(tGG, eHG);
                            _(oDG, tGG);
                        }
                        oDG.wxXCkey = 1;
                        return oBG;
                    };
                    o8F.wxXCkey = 2;
                    _2z(z, 5, f9F, e, s, gg, o8F, 'item', 'index', 'index');
                    _(o6F, x7F);
                } else if (_oz(z, 11, e, s, gg)) {
                    o6F.wxVkey = 2;
                    var bIG = _mz(z, 'v', ['class', 12, 'data-notice', 1], [], e, s, gg);
                    var oLG = _mz(z, 'a', ['src', 14, 'vClass', 1], [], e, s, gg);
                    _(bIG, oLG);
                    var fMG = _n('v');
                    _rz(z, fMG, 'class', 16, e, s, gg);
                    var cNG = _n('v');
                    _rz(z, cNG, 'class', 17, e, s, gg);
                    var hOG = _v();
                    _(cNG, hOG);
                    var oPG = function (oRG, cQG, lSG, gg) {
                        var tUG = _v();
                        _(lSG, tUG);
                        if (_oz(z, 20, oRG, cQG, gg)) {
                            tUG.wxVkey = 1;
                            var eVG = _n('text');
                            eVG.attr['decode'] = true;
                            var bWG = _oz(z, 21, oRG, cQG, gg);
                            _(eVG, bWG);
                            _(tUG, eVG);
                        } else {
                            tUG.wxVkey = 2;
                            var oXG = _n('text');
                            _rz(z, oXG, 'style', 22, oRG, cQG, gg);
                            var xYG = _oz(z, 23, oRG, cQG, gg);
                            _(oXG, xYG);
                            _(tUG, oXG);
                        }
                        tUG.wxXCkey = 1;
                        return lSG;
                    };
                    hOG.wxXCkey = 2;
                    _2z(z, 18, oPG, e, s, gg, hOG, 'item', 'index', 'index');
                    _(fMG, cNG);
                    var oZG = _n('v');
                    _rz(z, oZG, 'class', 24, e, s, gg);
                    var f1G = _oz(z, 25, e, s, gg);
                    _(oZG, f1G);
                    _(fMG, oZG);
                    _(bIG, fMG);
                    var oJG = _v();
                    _(bIG, oJG);
                    if (_oz(z, 26, e, s, gg)) {
                        oJG.wxVkey = 1;
                        var c2G = _mz(z, 'button', ['class', 27, 'openType', 1], [], e, s, gg);
                        var h3G = _oz(z, 29, e, s, gg);
                        _(c2G, h3G);
                        _(oJG, c2G);
                    } else if (_oz(z, 30, e, s, gg)) {
                        oJG.wxVkey = 2;
                        var o4G = _mz(z, 'v', ['class', 31, 'data-notice', 1], [], e, s, gg);
                        var c5G = _oz(z, 33, e, s, gg);
                        _(o4G, c5G);
                        _(oJG, o4G);
                    }
                    var xKG = _v();
                    _(bIG, xKG);
                    if (_oz(z, 34, e, s, gg)) {
                        xKG.wxVkey = 1;
                        var o6G = _n('v');
                        _rz(z, o6G, 'class', 35, e, s, gg);
                        var l7G = _oz(z, 36, e, s, gg);
                        _(o6G, l7G);
                        _(xKG, o6G);
                    }
                    oJG.wxXCkey = 1;
                    xKG.wxXCkey = 1;
                    _(o6F, bIG);
                } else if (_oz(z, 37, e, s, gg)) {
                    o6F.wxVkey = 3;
                    var a8G = _n('v');
                    _rz(z, a8G, 'class', 38, e, s, gg);
                    var t9G = _mz(z, 'a', ['src', 39, 'vClass', 1], [], e, s, gg);
                    _(a8G, t9G);
                    var e0G = _n('v');
                    _rz(z, e0G, 'class', 41, e, s, gg);
                    var bAH = _n('v');
                    _rz(z, bAH, 'class', 42, e, s, gg);
                    var oBH = _v();
                    _(bAH, oBH);
                    var xCH = function (fEH, oDH, cFH, gg) {
                        var oHH = _v();
                        _(cFH, oHH);
                        if (_oz(z, 45, fEH, oDH, gg)) {
                            oHH.wxVkey = 1;
                            var cIH = _n('text');
                            cIH.attr['decode'] = true;
                            var oJH = _oz(z, 46, fEH, oDH, gg);
                            _(cIH, oJH);
                            _(oHH, cIH);
                        } else {
                            oHH.wxVkey = 2;
                            var lKH = _n('text');
                            _rz(z, lKH, 'style', 47, fEH, oDH, gg);
                            var aLH = _oz(z, 48, fEH, oDH, gg);
                            _(lKH, aLH);
                            _(oHH, lKH);
                        }
                        oHH.wxXCkey = 1;
                        return cFH;
                    };
                    oBH.wxXCkey = 2;
                    _2z(z, 43, xCH, e, s, gg, oBH, 'item', 'index', 'index');
                    _(e0G, bAH);
                    var tMH = _n('v');
                    _rz(z, tMH, 'class', 49, e, s, gg);
                    var eNH = _v();
                    _(tMH, eNH);
                    var bOH = function (xQH, oPH, oRH, gg) {
                        var cTH = _v();
                        _(oRH, cTH);
                        if (_oz(z, 52, xQH, oPH, gg)) {
                            cTH.wxVkey = 1;
                            var hUH = _n('text');
                            hUH.attr['decode'] = true;
                            var oVH = _oz(z, 53, xQH, oPH, gg);
                            _(hUH, oVH);
                            _(cTH, hUH);
                        } else {
                            cTH.wxVkey = 2;
                            var cWH = _n('text');
                            _rz(z, cWH, 'style', 54, xQH, oPH, gg);
                            var oXH = _oz(z, 55, xQH, oPH, gg);
                            _(cWH, oXH);
                            _(cTH, cWH);
                        }
                        cTH.wxXCkey = 1;
                        return oRH;
                    };
                    eNH.wxXCkey = 2;
                    _2z(z, 50, bOH, e, s, gg, eNH, 'item', 'index', 'index');
                    _(e0G, tMH);
                    _(a8G, e0G);
                    _(o6F, a8G);
                } else if (_oz(z, 56, e, s, gg)) {
                    o6F.wxVkey = 4;
                    var lYH = _n('v');
                    _rz(z, lYH, 'class', 57, e, s, gg);
                    var aZH = _n('text');
                    _rz(z, aZH, 'class', 58, e, s, gg);
                    var t1H = _oz(z, 59, e, s, gg);
                    _(aZH, t1H);
                    _(lYH, aZH);
                    var e2H = _n('text');
                    e2H.attr['decode'] = true;
                    var b3H = _oz(z, 60, e, s, gg);
                    _(e2H, b3H);
                    _(lYH, e2H);
                    var o4H = _n('text');
                    var x5H = _oz(z, 61, e, s, gg);
                    _(o4H, x5H);
                    _(lYH, o4H);
                    _(o6F, lYH);
                }
                o6F.wxXCkey = 1;
                o6F.wxXCkey = 3;
                o6F.wxXCkey = 3;
            }
            b5F.wxXCkey = 1;
            b5F.wxXCkey = 3;
            _(r, e4F);
            var o6H = _mz(
                z,
                'scroll-view',
                ['scrollWithAnimation', -1, 'scrollY', -1, 'bindscroll', 62, 'catchtouchmove', 1, 'class', 2, 'scrollTop', 3, 'style', 4],
                [],
                e,
                s,
                gg
            );
            var f7H = _n('v');
            _rz(z, f7H, 'class', 67, e, s, gg);
            var c8H = _oz(z, 68, e, s, gg);
            _(f7H, c8H);
            _(o6H, f7H);
            var h9H = _v();
            _(o6H, h9H);
            var o0H = function (oBI, cAI, lCI, gg) {
                var tEI = _n('v');
                _rz(z, tEI, 'class', 71, oBI, cAI, gg);
                var eFI = _v();
                _(tEI, eFI);
                if (_oz(z, 72, oBI, cAI, gg)) {
                    eFI.wxVkey = 1;
                    var bGI = _n('text');
                    _rz(z, bGI, 'class', 73, oBI, cAI, gg);
                    var oHI = _oz(z, 74, oBI, cAI, gg);
                    _(bGI, oHI);
                    _(eFI, bGI);
                } else if (_oz(z, 75, oBI, cAI, gg)) {
                    eFI.wxVkey = 2;
                    var oJI = _n('text');
                    _rz(z, oJI, 'class', 76, oBI, cAI, gg);
                    var fKI = _oz(z, 77, oBI, cAI, gg);
                    _(oJI, fKI);
                    _(eFI, oJI);
                    var cLI = _n('text');
                    cLI.attr['decode'] = true;
                    var hMI = _oz(z, 78, oBI, cAI, gg);
                    _(cLI, hMI);
                    _(eFI, cLI);
                    var xII = _v();
                    _(eFI, xII);
                    if (_oz(z, 79, oBI, cAI, gg)) {
                        xII.wxVkey = 1;
                        var oNI = _mz(z, 'v', ['bindtap', 80, 'class', 1, 'data-info', 2], [], oBI, cAI, gg);
                        var cOI = _oz(z, 83, oBI, cAI, gg);
                        _(oNI, cOI);
                        _(xII, oNI);
                    }
                    xII.wxXCkey = 1;
                } else if (_oz(z, 84, oBI, cAI, gg)) {
                    eFI.wxVkey = 3;
                    var oPI = _n('text');
                    _rz(z, oPI, 'class', 85, oBI, cAI, gg);
                    var lQI = _oz(z, 86, oBI, cAI, gg);
                    _(oPI, lQI);
                    _(eFI, oPI);
                    var aRI = _n('text');
                    var tSI = _oz(z, 87, oBI, cAI, gg);
                    _(aRI, tSI);
                    _(eFI, aRI);
                    var eTI = _n('text');
                    eTI.attr['decode'] = true;
                    var bUI = _oz(z, 88, oBI, cAI, gg);
                    _(eTI, bUI);
                    _(eFI, eTI);
                    var oVI = _mz(z, 'button', ['class', 89, 'openType', 1], [], oBI, cAI, gg);
                    var xWI = _oz(z, 91, oBI, cAI, gg);
                    _(oVI, xWI);
                    _(eFI, oVI);
                } else {
                    eFI.wxVkey = 4;
                    var oXI = _mz(z, 'v', ['bindtap', 92, 'class', 1, 'data-item', 2], [], oBI, cAI, gg);
                    var fYI = _n('text');
                    _rz(z, fYI, 'class', 95, oBI, cAI, gg);
                    var cZI = _oz(z, 96, oBI, cAI, gg);
                    _(fYI, cZI);
                    _(oXI, fYI);
                    var h1I = _n('text');
                    var o2I = _oz(z, 97, oBI, cAI, gg);
                    _(h1I, o2I);
                    _(oXI, h1I);
                    _(eFI, oXI);
                }
                eFI.wxXCkey = 1;
                _(lCI, tEI);
                return lCI;
            };
            h9H.wxXCkey = 2;
            _2z(z, 69, o0H, e, s, gg, h9H, 'item', 'index', 'index');
            _(r, o6H);
            var a2F = _v();
            _(r, a2F);
            if (_oz(z, 98, e, s, gg)) {
                a2F.wxVkey = 1;
                var c3I = _mz(z, 'v', ['catchtap', 99, 'class', 1], [], e, s, gg);
                var o4I = _oz(z, 101, e, s, gg);
                _(c3I, o4I);
                _(a2F, c3I);
            }
            var t3F = _v();
            _(r, t3F);
            if (_oz(z, 102, e, s, gg)) {
                t3F.wxVkey = 1;
                var l5I = _mz(z, 'v', ['class', 103, 'style', 1], [], e, s, gg);
                var a6I = _mz(
                    z,
                    'input',
                    [
                        'adjustPosition',
                        105,
                        'bindblur',
                        1,
                        'bindconfirm',
                        2,
                        'bindfocus',
                        3,
                        'bindinput',
                        4,
                        'bindkeyboardheightchange',
                        5,
                        'class',
                        6,
                        'confirmType',
                        7,
                        'focus',
                        8,
                        'placeholder',
                        9,
                        'placeholderClass',
                        10,
                        'type',
                        11,
                        'value',
                        12
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(l5I, a6I);
                var t7I = _n('v');
                _rz(z, t7I, 'class', 118, e, s, gg);
                _(l5I, t7I);
                _(t3F, l5I);
            }
            a2F.wxXCkey = 1;
            t3F.wxXCkey = 1;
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
            var z = gz$gwx6_XC_0_8();
            var b9I = _mz(
                z,
                'live-player',
                [
                    'autoplay',
                    0,
                    'bindenterpictureinpicture',
                    1,
                    'binderror',
                    1,
                    'bindfullscreenchange',
                    2,
                    'bindleavepictureinpicture',
                    3,
                    'bindnetstatus',
                    4,
                    'bindrenderError',
                    5,
                    'bindstatechange',
                    6,
                    'class',
                    7,
                    'id',
                    8,
                    'muted',
                    9,
                    'objectFit',
                    10,
                    'pictureInPictureMode',
                    11,
                    'src',
                    12,
                    'style',
                    13
                ],
                [],
                e,
                s,
                gg
            );
            _(r, b9I);
            return r;
        };
        e_[x[7]] = {
            f: m7,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[8]] = {};
        var m8 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_9();
            var xAJ = _mz(z, 'v', ['class', 0, 'style', 1], [], e, s, gg);
            var oBJ = _n('v');
            _rz(z, oBJ, 'class', 2, e, s, gg);
            var fCJ = _oz(z, 3, e, s, gg);
            _(oBJ, fCJ);
            _(xAJ, oBJ);
            var cDJ = _n('v');
            _rz(z, cDJ, 'class', 4, e, s, gg);
            var hEJ = _oz(z, 5, e, s, gg);
            _(cDJ, hEJ);
            _(xAJ, cDJ);
            var oFJ = _n('v');
            _rz(z, oFJ, 'class', 6, e, s, gg);
            var cGJ = _oz(z, 7, e, s, gg);
            _(oFJ, cGJ);
            _(xAJ, oFJ);
            var oHJ = _n('v');
            _rz(z, oHJ, 'class', 8, e, s, gg);
            var lIJ = _oz(z, 9, e, s, gg);
            _(oHJ, lIJ);
            _(xAJ, oHJ);
            var aJJ = _n('v');
            _rz(z, aJJ, 'class', 10, e, s, gg);
            var tKJ = _oz(z, 11, e, s, gg);
            _(aJJ, tKJ);
            _(xAJ, aJJ);
            _(r, xAJ);
            return r;
        };
        e_[x[8]] = {
            f: m8,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[9]] = {};
        var m9 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_10();
            var bMJ = _n('v');
            _rz(z, bMJ, 'class', 0, e, s, gg);
            var oNJ = _v();
            _(bMJ, oNJ);
            if (_oz(z, 1, e, s, gg)) {
                oNJ.wxVkey = 1;
                var xOJ = _n('v');
                _rz(z, xOJ, 'class', 2, e, s, gg);
                var oPJ = _mz(z, 'swiper', ['autoplay', -1, 'circular', -1, 'vertical', -1, 'class', 3, 'indicatorDots', 1, 'interval', 2], [], e, s, gg);
                var fQJ = _v();
                _(oPJ, fQJ);
                var cRJ = function (oTJ, hSJ, cUJ, gg) {
                    var lWJ = _n('swiper-item');
                    _rz(z, lWJ, 'catch:touchmove', 8, oTJ, hSJ, gg);
                    var aXJ = _v();
                    _(lWJ, aXJ);
                    if (_oz(z, 9, oTJ, hSJ, gg)) {
                        aXJ.wxVkey = 1;
                        var b1J = _n('v');
                        _rz(z, b1J, 'class', 10, oTJ, hSJ, gg);
                        var o2J = _n('a');
                        _rz(z, o2J, 'src', 11, oTJ, hSJ, gg);
                        _(b1J, o2J);
                        var x3J = _n('text');
                        _rz(z, x3J, 'class', 12, oTJ, hSJ, gg);
                        var o4J = _oz(z, 13, oTJ, hSJ, gg);
                        _(x3J, o4J);
                        _(b1J, x3J);
                        var f5J = _n('text');
                        _rz(z, f5J, 'class', 14, oTJ, hSJ, gg);
                        var c6J = _oz(z, 15, oTJ, hSJ, gg);
                        _(f5J, c6J);
                        _(b1J, f5J);
                        _(aXJ, b1J);
                    }
                    var tYJ = _v();
                    _(lWJ, tYJ);
                    if (_oz(z, 16, oTJ, hSJ, gg)) {
                        tYJ.wxVkey = 1;
                        var h7J = _n('v');
                        _rz(z, h7J, 'class', 17, oTJ, hSJ, gg);
                        var o0J = _v();
                        _(h7J, o0J);
                        var lAK = function (tCK, aBK, eDK, gg) {
                            var oFK = _n('v');
                            _rz(z, oFK, 'class', 21, tCK, aBK, gg);
                            var xGK = _n('a');
                            _rz(z, xGK, 'src', 22, tCK, aBK, gg);
                            _(oFK, xGK);
                            _(eDK, oFK);
                            return eDK;
                        };
                        o0J.wxXCkey = 4;
                        _2z(z, 19, lAK, oTJ, hSJ, gg, o0J, 'avatar', 'index', 'index');
                        var o8J = _v();
                        _(h7J, o8J);
                        if (_oz(z, 23, oTJ, hSJ, gg)) {
                            o8J.wxVkey = 1;
                            var oHK = _n('v');
                            var fIK = _n('text');
                            _rz(z, fIK, 'class', 24, oTJ, hSJ, gg);
                            var cJK = _oz(z, 25, oTJ, hSJ, gg);
                            _(fIK, cJK);
                            _(oHK, fIK);
                            var hKK = _oz(z, 26, oTJ, hSJ, gg);
                            _(oHK, hKK);
                            _(o8J, oHK);
                        }
                        var c9J = _v();
                        _(h7J, c9J);
                        if (_oz(z, 27, oTJ, hSJ, gg)) {
                            c9J.wxVkey = 1;
                            var oLK = _n('text');
                            _rz(z, oLK, 'class', 28, oTJ, hSJ, gg);
                            var cMK = _oz(z, 29, oTJ, hSJ, gg);
                            _(oLK, cMK);
                            _(c9J, oLK);
                        }
                        o8J.wxXCkey = 1;
                        c9J.wxXCkey = 1;
                        _(tYJ, h7J);
                    }
                    var eZJ = _v();
                    _(lWJ, eZJ);
                    if (_oz(z, 30, oTJ, hSJ, gg)) {
                        eZJ.wxVkey = 1;
                        var oNK = _n('v');
                        _rz(z, oNK, 'class', 31, oTJ, hSJ, gg);
                        var lOK = _n('text');
                        _rz(z, lOK, 'class', 32, oTJ, hSJ, gg);
                        var aPK = _oz(z, 33, oTJ, hSJ, gg);
                        _(lOK, aPK);
                        _(oNK, lOK);
                        _(eZJ, oNK);
                    }
                    aXJ.wxXCkey = 1;
                    aXJ.wxXCkey = 3;
                    tYJ.wxXCkey = 1;
                    tYJ.wxXCkey = 3;
                    eZJ.wxXCkey = 1;
                    _(cUJ, lWJ);
                    return cUJ;
                };
                fQJ.wxXCkey = 4;
                _2z(z, 6, cRJ, e, s, gg, fQJ, 'item', 'index', 'index');
                _(xOJ, oPJ);
                _(oNJ, xOJ);
            } else {
                oNJ.wxVkey = 2;
                var tQK = _n('v');
                _rz(z, tQK, 'class', 34, e, s, gg);
                var eRK = _n('slot');
                _(tQK, eRK);
                _(oNJ, tQK);
            }
            var bSK = _mz(z, 'v', ['bindtap', 35, 'class', 1], [], e, s, gg);
            var oTK = _n('a');
            _rz(z, oTK, 'src', 37, e, s, gg);
            _(bSK, oTK);
            _(bMJ, bSK);
            oNJ.wxXCkey = 1;
            oNJ.wxXCkey = 3;
            _(r, bMJ);
            return r;
        };
        e_[x[9]] = {
            f: m9,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[10]] = {};
        var m10 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_11();
            var oVK = _mz(
                z,
                'i',
                ['wxModal', -1, 'bind:cancel', 0, 'bind:close', 1, 'bind:confirm', 1, 'cancelText', 2, 'confirmOpenType', 3, 'confirmText', 4, 'show', 5, 'title', 6],
                [],
                e,
                s,
                gg
            );
            _(r, oVK);
            return r;
        };
        e_[x[10]] = {
            f: m10,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[11]] = {};
        var m11 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_12();
            var cXK = _mz(z, 'p', ['bind:close', 0, 'customIndex', 1, 'show', 1], [], e, s, gg);
            var hYK = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var c1K = _n('v');
            _rz(z, c1K, 'class', 5, e, s, gg);
            var o2K = _v();
            _(c1K, o2K);
            if (_oz(z, 6, e, s, gg)) {
                o2K.wxVkey = 1;
                var l3K = _n('v');
                _rz(z, l3K, 'class', 7, e, s, gg);
                var a4K = _mz(
                    z,
                    'do',
                    ['bind:onTabSelect', 8, 'height', 1, 'selectTabKey', 2, 'showCnt', 3, 'tabItemClass', 4, 'tabItemContainer', 5, 'tabs', 6, 'tabsMap', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(l3K, a4K);
                _(o2K, l3K);
            } else {
                o2K.wxVkey = 2;
                var t5K = _n('v');
                _rz(z, t5K, 'class', 16, e, s, gg);
                var e6K = _oz(z, 17, e, s, gg);
                _(t5K, e6K);
                _(o2K, t5K);
            }
            var b7K = _n('v');
            _rz(z, b7K, 'class', 18, e, s, gg);
            var o8K = _v();
            _(b7K, o8K);
            if (_oz(z, 19, e, s, gg)) {
                o8K.wxVkey = 1;
                var x9K = _n('v');
                _rz(z, x9K, 'bind:tap', 20, e, s, gg);
                var o0K = _n('v');
                _rz(z, o0K, 'class', 21, e, s, gg);
                _(x9K, o0K);
                _(o8K, x9K);
            } else {
                o8K.wxVkey = 2;
                var fAL = _mz(z, 'v', ['bind:tap', 22, 'class', 1], [], e, s, gg);
                var cBL = _n('v');
                _rz(z, cBL, 'class', 24, e, s, gg);
                _(fAL, cBL);
                var hCL = _n('v');
                var oDL = _oz(z, 25, e, s, gg);
                _(hCL, oDL);
                _(fAL, hCL);
                _(o8K, fAL);
                var cEL = _mz(z, 'v', ['bind:tap', 26, 'class', 1], [], e, s, gg);
                var oFL = _mz(z, 'v', ['class', 28, 'id', 1], [], e, s, gg);
                _(cEL, oFL);
                var lGL = _mz(z, 'e', ['useNew', -1, 'log', 30], [], e, s, gg);
                var aHL = _n('v');
                var tIL = _oz(z, 31, e, s, gg);
                _(aHL, tIL);
                _(lGL, aHL);
                _(cEL, lGL);
                _(o8K, cEL);
            }
            o8K.wxXCkey = 1;
            o8K.wxXCkey = 3;
            _(c1K, b7K);
            o2K.wxXCkey = 1;
            o2K.wxXCkey = 3;
            _(hYK, c1K);
            var oZK = _v();
            _(hYK, oZK);
            if (_oz(z, 32, e, s, gg)) {
                oZK.wxVkey = 1;
                var bKL = _n('v');
                _rz(z, bKL, 'class', 33, e, s, gg);
                var oLL = _v();
                _(bKL, oLL);
                if (_oz(z, 34, e, s, gg)) {
                    oLL.wxVkey = 1;
                    var xML = _n('v');
                    _rz(z, xML, 'class', 35, e, s, gg);
                    var oNL = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 36], [], e, s, gg);
                    var fOL = _v();
                    _(oNL, fOL);
                    if (_oz(z, 37, e, s, gg)) {
                        fOL.wxVkey = 1;
                        var cPL = _mz(
                            z,
                            'do',
                            [
                                'inPanel',
                                -1,
                                'isInitScollLeft',
                                -1,
                                'bind:onTabSelect',
                                38,
                                'height',
                                1,
                                'selectTabKey',
                                2,
                                'show',
                                3,
                                'showCnt',
                                4,
                                'tabItemClass',
                                5,
                                'tabItemContainer',
                                6,
                                'tabs',
                                7,
                                'tabsClass',
                                8,
                                'tabsMap',
                                9
                            ],
                            [],
                            e,
                            s,
                            gg
                        );
                        _(fOL, cPL);
                    }
                    fOL.wxXCkey = 1;
                    fOL.wxXCkey = 3;
                    _(xML, oNL);
                    _(oLL, xML);
                }
                var hQL = _mz(
                    z,
                    'scroll-view',
                    [
                        'refresherEnabled',
                        -1,
                        'scrollY',
                        -1,
                        'bindrefresherrefresh',
                        48,
                        'bindscroll',
                        1,
                        'class',
                        2,
                        'data-idx',
                        3,
                        'refresherBackground',
                        4,
                        'refresherDefaultStyle',
                        5,
                        'refresherThreshold',
                        6,
                        'refresherTriggered',
                        7,
                        'scrollTop',
                        8,
                        'slot',
                        9
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                var oRL = _v();
                _(hQL, oRL);
                if (_oz(z, 58, e, s, gg)) {
                    oRL.wxVkey = 1;
                    var oTL = _v();
                    _(oRL, oTL);
                    if (_oz(z, 59, e, s, gg)) {
                        oTL.wxVkey = 1;
                        var lUL = _n('v');
                        _rz(z, lUL, 'class', 60, e, s, gg);
                        var aVL = _n('v');
                        _rz(z, aVL, 'class', 61, e, s, gg);
                        var tWL = _mz(
                            z,
                            'dp',
                            [
                                'showLiveBg',
                                -1,
                                'authGoodsStock',
                                62,
                                'bind:onCountChange',
                                1,
                                'bind:onDecrease',
                                2,
                                'bind:onIncrease',
                                3,
                                'bind:onIntroGoods',
                                4,
                                'bind:onShowDetail',
                                5,
                                'bind:spikeActivityStart',
                                6,
                                'bind:spikeActivityStop',
                                7,
                                'goodsInfo',
                                8,
                                'isB',
                                9,
                                'liveIntroId',
                                10,
                                'serverTime',
                                11,
                                'showGoodsStockType',
                                12,
                                'status',
                                13
                            ],
                            [],
                            e,
                            s,
                            gg
                        );
                        _(aVL, tWL);
                        _(lUL, aVL);
                        _(oTL, lUL);
                    }
                    var eXL = _n('v');
                    _rz(z, eXL, 'class', 76, e, s, gg);
                    _(oRL, eXL);
                    oTL.wxXCkey = 1;
                    oTL.wxXCkey = 3;
                }
                var cSL = _v();
                _(hQL, cSL);
                if (_oz(z, 77, e, s, gg)) {
                    cSL.wxVkey = 1;
                    var bYL = _mz(z, 's', ['bind:loadMore', 78, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                    var oZL = _v();
                    _(bYL, oZL);
                    if (_oz(z, 84, e, s, gg)) {
                        oZL.wxVkey = 1;
                        var x1L = _mz(z, 'v', ['bindtap', 85, 'class', 1, 'data-activity-no', 2], [], e, s, gg);
                        var o2L = _n('v');
                        _rz(z, o2L, 'class', 88, e, s, gg);
                        var f3L = _oz(z, 89, e, s, gg);
                        _(o2L, f3L);
                        _(x1L, o2L);
                        var c4L = _n('v');
                        _rz(z, c4L, 'class', 90, e, s, gg);
                        var h5L = _oz(z, 91, e, s, gg);
                        _(c4L, h5L);
                        _(x1L, c4L);
                        _(oZL, x1L);
                        var o6L = _v();
                        _(oZL, o6L);
                        var c7L = function (l9L, o8L, a0L, gg) {
                            var eBM = _v();
                            _(a0L, eBM);
                            if (_oz(z, 96, l9L, o8L, gg)) {
                                eBM.wxVkey = 1;
                                var bCM = _n('v');
                                _rz(z, bCM, 'class', 97, l9L, o8L, gg);
                                var oDM = _mz(
                                    z,
                                    'dp',
                                    [
                                        'showIndex',
                                        -1,
                                        'isHorizonTab',
                                        -1,
                                        'authGoodsStock',
                                        98,
                                        'bind:onCountChange',
                                        1,
                                        'bind:onDecrease',
                                        2,
                                        'bind:onIncrease',
                                        3,
                                        'bind:onIntroGoods',
                                        4,
                                        'bind:onShowDetail',
                                        5,
                                        'bind:spikeActivityStart',
                                        6,
                                        'bind:spikeActivityStop',
                                        7,
                                        'goodsInfo',
                                        8,
                                        'isB',
                                        9,
                                        'isHelpCommander',
                                        10,
                                        'liveIntroId',
                                        11,
                                        'serverTime',
                                        12,
                                        'showGoodsStockType',
                                        13,
                                        'status',
                                        14
                                    ],
                                    [],
                                    l9L,
                                    o8L,
                                    gg
                                );
                                _(bCM, oDM);
                                _(eBM, bCM);
                            }
                            eBM.wxXCkey = 1;
                            eBM.wxXCkey = 3;
                            return a0L;
                        };
                        o6L.wxXCkey = 4;
                        _2z(z, 94, c7L, e, s, gg, o6L, 'goodsId', 'goodsIndex', '*this');
                    } else {
                        oZL.wxVkey = 2;
                        var xEM = _n('v');
                        _rz(z, xEM, 'class', 113, e, s, gg);
                        var oFM = _v();
                        _(xEM, oFM);
                        var fGM = function (hIM, cHM, oJM, gg) {
                            var oLM = _v();
                            _(oJM, oLM);
                            if (_oz(z, 118, hIM, cHM, gg)) {
                                oLM.wxVkey = 1;
                                var lMM = _mz(z, 'v', ['bindtap', 119, 'class', 1, 'data-activity-no', 2], [], hIM, cHM, gg);
                                var aNM = _n('v');
                                _rz(z, aNM, 'class', 122, hIM, cHM, gg);
                                var tOM = _oz(z, 123, hIM, cHM, gg);
                                _(aNM, tOM);
                                _(lMM, aNM);
                                var ePM = _n('v');
                                _rz(z, ePM, 'class', 124, hIM, cHM, gg);
                                var bQM = _oz(z, 125, hIM, cHM, gg);
                                _(ePM, bQM);
                                _(lMM, ePM);
                                _(oLM, lMM);
                                var oRM = _n('v');
                                _rz(z, oRM, 'class', 126, hIM, cHM, gg);
                                var xSM = _v();
                                _(oRM, xSM);
                                var oTM = function (cVM, fUM, hWM, gg) {
                                    var cYM = _v();
                                    _(hWM, cYM);
                                    if (_oz(z, 131, cVM, fUM, gg)) {
                                        cYM.wxVkey = 1;
                                        var oZM = _n('v');
                                        _rz(z, oZM, 'class', 132, cVM, fUM, gg);
                                        var l1M = _mz(
                                            z,
                                            'dp',
                                            [
                                                'showIndex',
                                                -1,
                                                'authGoodsStock',
                                                133,
                                                'bind:onCountChange',
                                                1,
                                                'bind:onDecrease',
                                                2,
                                                'bind:onIncrease',
                                                3,
                                                'bind:onIntroGoods',
                                                4,
                                                'bind:onShowDetail',
                                                5,
                                                'bind:spikeActivityStart',
                                                6,
                                                'bind:spikeActivityStop',
                                                7,
                                                'goodsInfo',
                                                8,
                                                'isB',
                                                9,
                                                'isHelpCommander',
                                                10,
                                                'liveIntroId',
                                                11,
                                                'serverTime',
                                                12,
                                                'showGoodsStockType',
                                                13,
                                                'status',
                                                14
                                            ],
                                            [],
                                            cVM,
                                            fUM,
                                            gg
                                        );
                                        _(oZM, l1M);
                                        _(cYM, oZM);
                                    }
                                    cYM.wxXCkey = 1;
                                    cYM.wxXCkey = 3;
                                    return hWM;
                                };
                                xSM.wxXCkey = 4;
                                _2z(z, 129, oTM, hIM, cHM, gg, xSM, 'goodsId', 'goodsIndex', '*this');
                                _(oLM, oRM);
                            }
                            oLM.wxXCkey = 1;
                            oLM.wxXCkey = 3;
                            return oJM;
                        };
                        oFM.wxXCkey = 4;
                        _2z(z, 116, fGM, e, s, gg, oFM, 'activityNo', 'activityIndex', '*this');
                        _(oZL, xEM);
                    }
                    oZL.wxXCkey = 1;
                    oZL.wxXCkey = 3;
                    oZL.wxXCkey = 3;
                    _(cSL, bYL);
                }
                oRL.wxXCkey = 1;
                oRL.wxXCkey = 3;
                cSL.wxXCkey = 1;
                cSL.wxXCkey = 3;
                _(bKL, hQL);
                oLL.wxXCkey = 1;
                oLL.wxXCkey = 3;
                _(oZK, bKL);
                var eJL = _v();
                _(oZK, eJL);
                if (_oz(z, 148, e, s, gg)) {
                    eJL.wxVkey = 1;
                    var a2M = _mz(z, 'v', ['bind:tap', 149, 'class', 1], [], e, s, gg);
                    var t3M = _n('v');
                    _rz(z, t3M, 'class', 151, e, s, gg);
                    var e4M = _oz(z, 152, e, s, gg);
                    _(t3M, e4M);
                    _(a2M, t3M);
                    _(eJL, a2M);
                }
                eJL.wxXCkey = 1;
            } else {
                oZK.wxVkey = 2;
                var b5M = _mz(
                    z,
                    'scroll-view',
                    [
                        'refresherEnabled',
                        -1,
                        'scrollY',
                        -1,
                        'bindrefresherrefresh',
                        153,
                        'bindscroll',
                        1,
                        'class',
                        2,
                        'data-idx',
                        3,
                        'refresherBackground',
                        4,
                        'refresherDefaultStyle',
                        5,
                        'refresherThreshold',
                        6,
                        'refresherTriggered',
                        7,
                        'scrollTop',
                        8
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                var o6M = _n('v');
                _rz(z, o6M, 'class', 162, e, s, gg);
                var x7M = _oz(z, 163, e, s, gg);
                _(o6M, x7M);
                _(b5M, o6M);
                var o8M = _v();
                _(b5M, o8M);
                var f9M = function (hAN, c0M, oBN, gg) {
                    var oDN = _n('v');
                    _rz(z, oDN, 'class', 165, hAN, c0M, gg);
                    var lEN = _mz(
                        z,
                        'cn',
                        [
                            'noMarginTop',
                            -1,
                            'activitySrc',
                            166,
                            'bind:updateFeedsItem',
                            1,
                            'canCreateModifyGroup',
                            2,
                            'index',
                            3,
                            'item',
                            4,
                            'recUniversalSrc',
                            5,
                            'trackingData',
                            6
                        ],
                        [],
                        hAN,
                        c0M,
                        gg
                    );
                    _(oDN, lEN);
                    _(oBN, oDN);
                    return oBN;
                };
                o8M.wxXCkey = 4;
                _2z(z, 164, f9M, e, s, gg, o8M, 'item', 'index', '');
                _(oZK, b5M);
            }
            var aFN = _n('t');
            _(hYK, aFN);
            oZK.wxXCkey = 1;
            oZK.wxXCkey = 3;
            oZK.wxXCkey = 3;
            _(cXK, hYK);
            _(r, cXK);
            var tGN = _mz(
                z,
                'dq',
                [
                    'useDirectBuy',
                    -1,
                    'inActivity',
                    -1,
                    'bind:close',
                    173,
                    'bind:onSelectSku',
                    1,
                    'bind:onSubmit',
                    2,
                    'collectionActivityNo',
                    3,
                    'data-collection-activity-no',
                    4,
                    'goodsInfo',
                    5,
                    'isB',
                    6,
                    'onlyDirectBuy',
                    7,
                    'selectSkuMap',
                    8,
                    'selectedList',
                    9,
                    'selectedSkuId',
                    10,
                    'show',
                    11,
                    'skuMap',
                    12,
                    'skuTrackingInfo',
                    13,
                    'status',
                    14
                ],
                [],
                e,
                s,
                gg
            );
            _(r, tGN);
            return r;
        };
        e_[x[11]] = {
            f: m11,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[12]] = {};
        var m12 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_13();
            var bIN = _v();
            _(r, bIN);
            if (_oz(z, 0, e, s, gg)) {
                bIN.wxVkey = 1;
                var oJN = _mz(z, 'v', ['bindtap', 1, 'class', 1], [], e, s, gg);
                var xKN = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
                var oLN = _oz(z, 5, e, s, gg);
                _(xKN, oLN);
                _(oJN, xKN);
                var fMN = _mz(z, 'swiper', ['bindchange', 6, 'class', 1, 'current', 2], [], e, s, gg);
                var cNN = _v();
                _(fMN, cNN);
                if (_oz(z, 9, e, s, gg)) {
                    cNN.wxVkey = 1;
                    var hON = _n('swiper-item');
                    var oPN = _mz(z, 'g', ['showMenuByLongpress', -1, 'externalClass', 10, 'mode', 1, 'src', 2, 'webp', 3], [], e, s, gg);
                    _(hON, oPN);
                    var cQN = _n('v');
                    _rz(z, cQN, 'class', 14, e, s, gg);
                    var oRN = _oz(z, 15, e, s, gg);
                    _(cQN, oRN);
                    _(hON, cQN);
                    _(cNN, hON);
                }
                var lSN = _v();
                _(fMN, lSN);
                var aTN = function (eVN, tUN, bWN, gg) {
                    var xYN = _n('swiper-item');
                    var oZN = _mz(z, 'g', ['showMenuByLongpress', -1, 'externalClass', 19, 'mode', 1, 'src', 2, 'webp', 3], [], eVN, tUN, gg);
                    _(xYN, oZN);
                    var f1N = _n('v');
                    _rz(z, f1N, 'class', 23, eVN, tUN, gg);
                    var c2N = _n('v');
                    _rz(z, c2N, 'class', 24, eVN, tUN, gg);
                    var h3N = _n('v');
                    _rz(z, h3N, 'class', 25, eVN, tUN, gg);
                    _(c2N, h3N);
                    var o4N = _n('v');
                    _rz(z, o4N, 'class', 26, eVN, tUN, gg);
                    var c5N = _oz(z, 27, eVN, tUN, gg);
                    _(o4N, c5N);
                    _(c2N, o4N);
                    _(f1N, c2N);
                    _(xYN, f1N);
                    var o6N = _n('v');
                    _rz(z, o6N, 'class', 28, eVN, tUN, gg);
                    var l7N = _n('text');
                    var a8N = _oz(z, 29, eVN, tUN, gg);
                    _(l7N, a8N);
                    _(o6N, l7N);
                    var t9N = _oz(z, 30, eVN, tUN, gg);
                    _(o6N, t9N);
                    _(xYN, o6N);
                    _(bWN, xYN);
                    return bWN;
                };
                lSN.wxXCkey = 4;
                _2z(z, 17, aTN, e, s, gg, lSN, 'skuId', 'index', 'index');
                cNN.wxXCkey = 1;
                cNN.wxXCkey = 3;
                _(oJN, fMN);
                var e0N = _n('v');
                _rz(z, e0N, 'class', 31, e, s, gg);
                var bAO = _n('slot');
                _rz(z, bAO, 'name', 32, e, s, gg);
                _(e0N, bAO);
                _(oJN, e0N);
                _(bIN, oJN);
            }
            bIN.wxXCkey = 1;
            bIN.wxXCkey = 3;
            return r;
        };
        e_[x[12]] = {
            f: m12,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[13]] = {};
        d_[x[13]]['amount-select'] = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_14();
            var b = x[13] + ':amount-select';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageA/$/ej.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[13]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 283, e, s, gg);
                var xC = _oz(z, 284, e, s, gg);
                _(oB, xC);
                _(r, oB);
                var oD = _n('v');
                _rz(z, oD, 'class', 285, e, s, gg);
                var fE = _v();
                _(oD, fE);
                if (_oz(z, 286, e, s, gg)) {
                    fE.wxVkey = 1;
                    var hG = _n('v');
                    _rz(z, hG, 'class', 287, e, s, gg);
                    var oH = _oz(z, 288, e, s, gg);
                    _(hG, oH);
                    _(fE, hG);
                }
                var cF = _v();
                _(oD, cF);
                if (_oz(z, 289, e, s, gg)) {
                    cF.wxVkey = 1;
                    var cI = _n('v');
                    _rz(z, cI, 'class', 290, e, s, gg);
                    var oJ = _oz(z, 291, e, s, gg);
                    _(cI, oJ);
                    _(cF, cI);
                }
                var lK = _mz(z, 'e', ['bind:onImpr', 292, 'data-tracker', 1], [], e, s, gg);
                var aL = _n('v');
                _rz(z, aL, 'class', 294, e, s, gg);
                var tM = _mz(z, 'button', ['bindtap', 295, 'class', 1], [], e, s, gg);
                _(aL, tM);
                var eN = _mz(z, 'input', ['bindblur', 297, 'class', 1, 'confirmType', 2, 'disabled', 3, 'maxlength', 4, 'type', 5, 'value', 6], [], e, s, gg);
                _(aL, eN);
                var bO = _mz(z, 'button', ['bindtap', 304, 'class', 1], [], e, s, gg);
                _(aL, bO);
                _(lK, aL);
                _(oD, lK);
                fE.wxXCkey = 1;
                cF.wxXCkey = 1;
                _(r, oD);
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m13 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_14();
            var cFO = _mz(z, 'view', ['bindtap', 0, 'catchtouchmove', 1, 'class', 1, 'hidden', 2], [], e, s, gg);
            _(r, cFO);
            var hGO = _mz(z, 'v', ['bind:transitionend', 4, 'catchtap', 1, 'catchtouchmove', 2, 'class', 3], [], e, s, gg);
            var oJO = _mz(z, 'd4', ['barrageList', 8, 'bind:onClose', 1, 'defaultBarrage', 2], [], e, s, gg);
            _(hGO, oJO);
            var oHO = _v();
            _(hGO, oHO);
            if (_oz(z, 11, e, s, gg)) {
                oHO.wxVkey = 1;
                var lKO = _mz(z, 'v', ['bind:tap', 12, 'class', 1, 'data-path', 2], [], e, s, gg);
                var aLO = _n('v');
                _rz(z, aLO, 'class', 15, e, s, gg);
                var tMO = _oz(z, 16, e, s, gg);
                _(aLO, tMO);
                _(lKO, aLO);
                var eNO = _n('v');
                _rz(z, eNO, 'class', 17, e, s, gg);
                var bOO = _oz(z, 18, e, s, gg);
                _(eNO, bOO);
                _(lKO, eNO);
                _(oHO, lKO);
            } else if (_oz(z, 19, e, s, gg)) {
                oHO.wxVkey = 2;
                var oPO = _n('v');
                _rz(z, oPO, 'class', 20, e, s, gg);
                var xQO = _n('v');
                _rz(z, xQO, 'class', 21, e, s, gg);
                _(oPO, xQO);
                var oRO = _oz(z, 22, e, s, gg);
                _(oPO, oRO);
                _(oHO, oPO);
            }
            var fSO = _mz(z, 'scroll-view', ['enhanced', -1, 'scrollWithAnimation', -1, 'scrollY', -1, 'class', 23, 'scrollTop', 1], [], e, s, gg);
            var cTO = _n('v');
            _rz(z, cTO, 'class', 25, e, s, gg);
            var cWO = _n('v');
            _rz(z, cWO, 'class', 26, e, s, gg);
            var oXO = _n('v');
            _rz(z, oXO, 'class', 27, e, s, gg);
            var lYO = _v();
            _(oXO, lYO);
            if (_oz(z, 28, e, s, gg)) {
                lYO.wxVkey = 1;
                var e2O = _n('v');
                _rz(z, e2O, 'class', 29, e, s, gg);
                var o4O = _n('j');
                var x5O = _mz(z, 'a', ['bindtap', 30, 'data-src', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4, 'watermark', 5], [], e, s, gg);
                _(o4O, x5O);
                _(e2O, o4O);
                var b3O = _v();
                _(e2O, b3O);
                if (_oz(z, 36, e, s, gg)) {
                    b3O.wxVkey = 1;
                    var o6O = _mz(z, 'ch', ['imgWidthRpx', 37, 'markInfo', 1], [], e, s, gg);
                    _(b3O, o6O);
                }
                b3O.wxXCkey = 1;
                b3O.wxXCkey = 3;
                _(lYO, e2O);
            }
            var f7O = _n('v');
            _rz(z, f7O, 'class', 39, e, s, gg);
            var o0O = _mz(z, 'v', ['class', 40, 'style', 1], [], e, s, gg);
            var cAP = _v();
            _(o0O, cAP);
            if (_oz(z, 42, e, s, gg)) {
                cAP.wxVkey = 1;
                var aDP = _n('v');
                _rz(z, aDP, 'class', 43, e, s, gg);
                _(cAP, aDP);
            }
            var oBP = _v();
            _(o0O, oBP);
            if (_oz(z, 44, e, s, gg)) {
                oBP.wxVkey = 1;
                var tEP = _n('v');
                _rz(z, tEP, 'class', 45, e, s, gg);
                _(oBP, tEP);
            }
            var lCP = _v();
            _(o0O, lCP);
            if (_oz(z, 46, e, s, gg)) {
                lCP.wxVkey = 1;
                var eFP = _n('v');
                _rz(z, eFP, 'class', 47, e, s, gg);
                var bGP = _oz(z, 48, e, s, gg);
                _(eFP, bGP);
                _(lCP, eFP);
            }
            var oHP = _oz(z, 49, e, s, gg);
            _(o0O, oHP);
            cAP.wxXCkey = 1;
            oBP.wxXCkey = 1;
            lCP.wxXCkey = 1;
            _(f7O, o0O);
            var c8O = _v();
            _(f7O, c8O);
            if (_oz(z, 50, e, s, gg)) {
                c8O.wxVkey = 1;
                var xIP = _n('v');
                _rz(z, xIP, 'class', 51, e, s, gg);
                var oJP = _n('v');
                _rz(z, oJP, 'class', 52, e, s, gg);
                var fKP = _n('v');
                _rz(z, fKP, 'class', 53, e, s, gg);
                var cLP = _oz(z, 54, e, s, gg);
                _(fKP, cLP);
                _(oJP, fKP);
                var hMP = _n('v');
                _rz(z, hMP, 'class', 55, e, s, gg);
                var oNP = _oz(z, 56, e, s, gg);
                _(hMP, oNP);
                _(oJP, hMP);
                _(xIP, oJP);
                var cOP = _n('v');
                _rz(z, cOP, 'class', 57, e, s, gg);
                var oPP = _oz(z, 58, e, s, gg);
                _(cOP, oPP);
                _(xIP, cOP);
                _(c8O, xIP);
            } else if (_oz(z, 59, e, s, gg)) {
                c8O.wxVkey = 2;
                var lQP = _mz(z, 'cg', ['groupPriceInYuan', 60, 'minOnSaleGroupPrice', 1, 'needStartTag', 2, 'parentSpare', 3, 'skuPriceText', 4], [], e, s, gg);
                _(c8O, lQP);
            } else {
                c8O.wxVkey = 3;
                var aRP = _n('v');
                _rz(z, aRP, 'class', 65, e, s, gg);
                var tSP = _v();
                _(aRP, tSP);
                if (_oz(z, 66, e, s, gg)) {
                    tSP.wxVkey = 1;
                    var bUP = _n('text');
                    _rz(z, bUP, 'class', 67, e, s, gg);
                    var oVP = _oz(z, 68, e, s, gg);
                    _(bUP, oVP);
                    _(tSP, bUP);
                }
                var xWP = _n('text');
                _rz(z, xWP, 'class', 69, e, s, gg);
                var oXP = _n('text');
                _rz(z, oXP, 'class', 70, e, s, gg);
                var fYP = _oz(z, 71, e, s, gg);
                _(oXP, fYP);
                _(xWP, oXP);
                var cZP = _oz(z, 72, e, s, gg);
                _(xWP, cZP);
                _(aRP, xWP);
                var eTP = _v();
                _(aRP, eTP);
                if (_oz(z, 73, e, s, gg)) {
                    eTP.wxVkey = 1;
                    var h1P = _n('text');
                    _rz(z, h1P, 'class', 74, e, s, gg);
                    var o2P = _oz(z, 75, e, s, gg);
                    _(h1P, o2P);
                    _(eTP, h1P);
                }
                tSP.wxXCkey = 1;
                eTP.wxXCkey = 1;
                _(c8O, aRP);
            }
            var h9O = _v();
            _(f7O, h9O);
            if (_oz(z, 76, e, s, gg)) {
                h9O.wxVkey = 1;
                var c3P = _n('v');
                _rz(z, c3P, 'class', 77, e, s, gg);
                var o4P = _oz(z, 78, e, s, gg);
                _(c3P, o4P);
                _(h9O, c3P);
            }
            var l5P = _n('v');
            _rz(z, l5P, 'class', 79, e, s, gg);
            var a6P = _oz(z, 80, e, s, gg);
            _(l5P, a6P);
            _(f7O, l5P);
            c8O.wxXCkey = 1;
            c8O.wxXCkey = 3;
            h9O.wxXCkey = 1;
            _(oXO, f7O);
            var aZO = _v();
            _(oXO, aZO);
            if (_oz(z, 81, e, s, gg)) {
                aZO.wxVkey = 1;
                var t7P = _mz(z, 'v', ['bindtap', 82, 'class', 1], [], e, s, gg);
                _(aZO, t7P);
            }
            var t1O = _v();
            _(oXO, t1O);
            if (_oz(z, 84, e, s, gg)) {
                t1O.wxVkey = 1;
                var e8P = _n('v');
                _rz(z, e8P, 'class', 85, e, s, gg);
                var b9P = _v();
                _(e8P, b9P);
                var o0P = _oz(z, 87, e, s, gg);
                var xAQ = _gd(x[13], o0P, e_, d_);
                if (xAQ) {
                    var oBQ = _1z(z, 86, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    b9P.wxXCkey = 3;
                    xAQ(oBQ, oBQ, b9P, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(o0P, x[13], 67, 3472);
                }
                _(t1O, e8P);
            }
            lYO.wxXCkey = 1;
            lYO.wxXCkey = 3;
            aZO.wxXCkey = 1;
            t1O.wxXCkey = 1;
            _(cWO, oXO);
            _(cTO, cWO);
            var hUO = _v();
            _(cTO, hUO);
            if (_oz(z, 88, e, s, gg)) {
                hUO.wxVkey = 1;
                var fCQ = _n('v');
                _rz(z, fCQ, 'class', 89, e, s, gg);
                var cDQ = _v();
                _(fCQ, cDQ);
                if (_oz(z, 90, e, s, gg)) {
                    cDQ.wxVkey = 1;
                    var hEQ = _n('v');
                    _rz(z, hEQ, 'class', 91, e, s, gg);
                    var oFQ = _n('j');
                    var cGQ = _mz(z, 'a', ['data-src', 92, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], e, s, gg);
                    _(oFQ, cGQ);
                    _(hEQ, oFQ);
                    _(cDQ, hEQ);
                }
                var oHQ = _n('v');
                _rz(z, oHQ, 'class', 96, e, s, gg);
                var lIQ = _n('v');
                _rz(z, lIQ, 'class', 97, e, s, gg);
                var aJQ = _n('v');
                _rz(z, aJQ, 'class', 98, e, s, gg);
                var tKQ = _oz(z, 99, e, s, gg);
                _(aJQ, tKQ);
                _(lIQ, aJQ);
                var eLQ = _n('v');
                _rz(z, eLQ, 'class', 100, e, s, gg);
                var bMQ = _oz(z, 101, e, s, gg);
                _(eLQ, bMQ);
                _(lIQ, eLQ);
                _(oHQ, lIQ);
                var oNQ = _n('v');
                _rz(z, oNQ, 'class', 102, e, s, gg);
                var xOQ = _n('v');
                _rz(z, xOQ, 'class', 103, e, s, gg);
                var oPQ = _oz(z, 104, e, s, gg);
                _(xOQ, oPQ);
                _(oNQ, xOQ);
                var fQQ = _n('v');
                _rz(z, fQQ, 'class', 105, e, s, gg);
                var cRQ = _oz(z, 106, e, s, gg);
                _(fQQ, cRQ);
                _(oNQ, fQQ);
                _(oHQ, oNQ);
                _(fCQ, oHQ);
                cDQ.wxXCkey = 1;
                cDQ.wxXCkey = 3;
                _(hUO, fCQ);
            }
            var oVO = _v();
            _(cTO, oVO);
            if (_oz(z, 107, e, s, gg)) {
                oVO.wxVkey = 1;
                var hSQ = _mz(z, 'v', ['bind:tap', 108, 'class', 1], [], e, s, gg);
                var oTQ = _n('v');
                _rz(z, oTQ, 'class', 110, e, s, gg);
                _(hSQ, oTQ);
                var cUQ = _n('v');
                _rz(z, cUQ, 'class', 111, e, s, gg);
                var oVQ = _oz(z, 112, e, s, gg);
                _(cUQ, oVQ);
                var lWQ = _n('text');
                var aXQ = _oz(z, 113, e, s, gg);
                _(lWQ, aXQ);
                _(cUQ, lWQ);
                var tYQ = _oz(z, 114, e, s, gg);
                _(cUQ, tYQ);
                _(hSQ, cUQ);
                var eZQ = _n('v');
                _rz(z, eZQ, 'class', 115, e, s, gg);
                _(hSQ, eZQ);
                _(oVO, hSQ);
            }
            var b1Q = _n('v');
            _rz(z, b1Q, 'class', 116, e, s, gg);
            var o2Q = _v();
            _(b1Q, o2Q);
            if (_oz(z, 117, e, s, gg)) {
                o2Q.wxVkey = 1;
                var h7Q = _mz(z, 'dz', ['inActivity', -1, 'addCount', 118, 'goodsItem', 1], [], e, s, gg);
                _(o2Q, h7Q);
            }
            var x3Q = _v();
            _(b1Q, x3Q);
            if (_oz(z, 120, e, s, gg)) {
                x3Q.wxVkey = 1;
                var o8Q = _n('v');
                _rz(z, o8Q, 'class', 121, e, s, gg);
                var c9Q = _mz(z, 'd0', ['bind:onSelectedSkuIdChange', 122, 'goodsInfo', 1, 'isB', 2, 'selectedSkuId', 3, 'show', 4, 'skuMap', 5], [], e, s, gg);
                _(o8Q, c9Q);
                _(x3Q, o8Q);
            }
            var o4Q = _v();
            _(b1Q, o4Q);
            if (_oz(z, 128, e, s, gg)) {
                o4Q.wxVkey = 1;
                var o0Q = _n('v');
                _rz(z, o0Q, 'class', 129, e, s, gg);
                var lAR = _v();
                _(o0Q, lAR);
                var aBR = _oz(z, 131, e, s, gg);
                var tCR = _gd(x[13], aBR, e_, d_);
                if (tCR) {
                    var eDR = _1z(z, 130, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    lAR.wxXCkey = 3;
                    tCR(eDR, eDR, lAR, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(aBR, x[13], 67, 5150);
                }
                var bER = _n('v');
                _rz(z, bER, 'class', 132, e, s, gg);
                _(o0Q, bER);
                _(o4Q, o0Q);
            }
            var oFR = _mz(z, 'd1', ['collectionActivityNo', 133, 'goodsId', 1, 'participateCount', 2, 'title', 3], [], e, s, gg);
            _(b1Q, oFR);
            var f5Q = _v();
            _(b1Q, f5Q);
            if (_oz(z, 137, e, s, gg)) {
                f5Q.wxVkey = 1;
                var xGR = _v();
                _(f5Q, xGR);
                if (_oz(z, 138, e, s, gg)) {
                    xGR.wxVkey = 1;
                    var cJR = _n('v');
                    _rz(z, cJR, 'class', 139, e, s, gg);
                    var hKR = _n('v');
                    _rz(z, hKR, 'class', 140, e, s, gg);
                    var cMR = _n('v');
                    _rz(z, cMR, 'class', 141, e, s, gg);
                    var oNR = _oz(z, 142, e, s, gg);
                    _(cMR, oNR);
                    _(hKR, cMR);
                    var oLR = _v();
                    _(hKR, oLR);
                    if (_oz(z, 143, e, s, gg)) {
                        oLR.wxVkey = 1;
                        var lOR = _mz(z, 'v', ['bind:tap', 144, 'class', 1], [], e, s, gg);
                        var aPR = _oz(z, 146, e, s, gg);
                        _(lOR, aPR);
                        var tQR = _mz(z, 'a', ['src', 147, 'vClass', 1], [], e, s, gg);
                        _(lOR, tQR);
                        _(oLR, lOR);
                    }
                    oLR.wxXCkey = 1;
                    oLR.wxXCkey = 3;
                    _(cJR, hKR);
                    var eRR = _mz(z, 'v', ['bindlongtap', 149, 'class', 1], [], e, s, gg);
                    var bSR = _n('text');
                    _rz(z, bSR, 'space', 151, e, s, gg);
                    var oTR = _oz(z, 152, e, s, gg);
                    _(bSR, oTR);
                    _(eRR, bSR);
                    _(cJR, eRR);
                    _(xGR, cJR);
                }
                var oHR = _v();
                _(f5Q, oHR);
                if (_oz(z, 153, e, s, gg)) {
                    oHR.wxVkey = 1;
                    var xUR = _n('v');
                    _rz(z, xUR, 'class', 154, e, s, gg);
                    var oVR = _v();
                    _(xUR, oVR);
                    var fWR = function (hYR, cXR, oZR, gg) {
                        var o2R = _mz(z, 'v', ['bind:longpress', 157, 'data-url', 1], [], hYR, cXR, gg);
                        var l3R = _mz(
                            z,
                            'e',
                            ['bind:onImpr', 159, 'bind:onLeave', 1, 'data-idx', 2, 'intersectionRatio', 3, 'longObserver', 4, 'rootBottom', 5, 'rootTop', 6],
                            [],
                            hYR,
                            cXR,
                            gg
                        );
                        var a4R = _mz(
                            z,
                            'k',
                            [
                                'aigcVideo',
                                166,
                                'bind:onPlayEnded',
                                1,
                                'bind:onPlayVideo',
                                2,
                                'bind:onTimeUpdate',
                                3,
                                'cover',
                                4,
                                'data-idx',
                                5,
                                'externalClass',
                                6,
                                'pause',
                                7,
                                'playing',
                                8,
                                'url',
                                9
                            ],
                            [],
                            hYR,
                            cXR,
                            gg
                        );
                        _(l3R, a4R);
                        _(o2R, l3R);
                        _(oZR, o2R);
                        return oZR;
                    };
                    oVR.wxXCkey = 4;
                    _2z(z, 155, fWR, e, s, gg, oVR, 'item', 'index', 'cover');
                    _(oHR, xUR);
                }
                var fIR = _v();
                _(f5Q, fIR);
                if (_oz(z, 176, e, s, gg)) {
                    fIR.wxVkey = 1;
                    var t5R = _n('v');
                    _rz(z, t5R, 'class', 177, e, s, gg);
                    var e6R = _v();
                    _(t5R, e6R);
                    var b7R = function (x9R, o8R, o0R, gg) {
                        var cBS = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 180, 'data-index', 1], [], x9R, o8R, gg);
                        var hCS = _mz(
                            z,
                            'a',
                            ['bindtap', 182, 'data-index', 1, 'mode', 2, 'resizeMaxWidth', 3, 'src', 4, 'vClass', 5, 'watermark', 6, 'webp', 7],
                            [],
                            x9R,
                            o8R,
                            gg
                        );
                        _(cBS, hCS);
                        _(o0R, cBS);
                        return o0R;
                    };
                    e6R.wxXCkey = 4;
                    _2z(z, 178, b7R, e, s, gg, e6R, 'item', 'index', '*this');
                    _(fIR, t5R);
                }
                xGR.wxXCkey = 1;
                xGR.wxXCkey = 3;
                oHR.wxXCkey = 1;
                oHR.wxXCkey = 3;
                fIR.wxXCkey = 1;
                fIR.wxXCkey = 3;
            }
            var oDS = _n('v');
            _rz(z, oDS, 'class', 190, e, s, gg);
            _(b1Q, oDS);
            var c6Q = _v();
            _(b1Q, c6Q);
            if (_oz(z, 191, e, s, gg)) {
                c6Q.wxVkey = 1;
                var cES = _mz(z, 'd5', ['goodsPropertyList', 192, 'watermark', 1], [], e, s, gg);
                _(c6Q, cES);
            }
            o2Q.wxXCkey = 1;
            o2Q.wxXCkey = 3;
            x3Q.wxXCkey = 1;
            x3Q.wxXCkey = 3;
            o4Q.wxXCkey = 1;
            f5Q.wxXCkey = 1;
            f5Q.wxXCkey = 3;
            c6Q.wxXCkey = 1;
            c6Q.wxXCkey = 3;
            _(cTO, b1Q);
            hUO.wxXCkey = 1;
            hUO.wxXCkey = 3;
            oVO.wxXCkey = 1;
            _(fSO, cTO);
            _(hGO, fSO);
            var cIO = _v();
            _(hGO, cIO);
            if (_oz(z, 194, e, s, gg)) {
                cIO.wxVkey = 1;
                var oFS = _v();
                _(cIO, oFS);
                if (_oz(z, 195, e, s, gg)) {
                    oFS.wxVkey = 1;
                    var lGS = _n('v');
                    _rz(z, lGS, 'class', 196, e, s, gg);
                    var aHS = _n('v');
                    _rz(z, aHS, 'class', 197, e, s, gg);
                    var tIS = _mz(z, 'v', ['bind:tap', 198, 'class', 1], [], e, s, gg);
                    var eJS = _n('v');
                    _rz(z, eJS, 'class', 200, e, s, gg);
                    var bKS = _n('v');
                    _rz(z, bKS, 'class', 201, e, s, gg);
                    var oLS = _oz(z, 202, e, s, gg);
                    _(bKS, oLS);
                    _(eJS, bKS);
                    var xMS = _n('v');
                    var oNS = _oz(z, 203, e, s, gg);
                    _(xMS, oNS);
                    _(eJS, xMS);
                    _(tIS, eJS);
                    var fOS = _n('v');
                    _rz(z, fOS, 'class', 204, e, s, gg);
                    var cPS = _oz(z, 205, e, s, gg);
                    _(fOS, cPS);
                    _(tIS, fOS);
                    _(aHS, tIS);
                    var hQS = _mz(z, 'v', ['bind:tap', 206, 'class', 1], [], e, s, gg);
                    var cSS = _n('v');
                    _rz(z, cSS, 'class', 208, e, s, gg);
                    var oTS = _n('v');
                    _rz(z, oTS, 'class', 209, e, s, gg);
                    var lUS = _oz(z, 210, e, s, gg);
                    _(oTS, lUS);
                    _(cSS, oTS);
                    var aVS = _n('v');
                    var tWS = _oz(z, 211, e, s, gg);
                    _(aVS, tWS);
                    _(cSS, aVS);
                    _(hQS, cSS);
                    var oRS = _v();
                    _(hQS, oRS);
                    if (_oz(z, 212, e, s, gg)) {
                        oRS.wxVkey = 1;
                        var eXS = _n('v');
                        var bYS = _oz(z, 213, e, s, gg);
                        _(eXS, bYS);
                        _(oRS, eXS);
                    } else {
                        oRS.wxVkey = 2;
                        var oZS = _n('v');
                        _rz(z, oZS, 'class', 214, e, s, gg);
                        var x1S = _oz(z, 215, e, s, gg);
                        _(oZS, x1S);
                        _(oRS, oZS);
                    }
                    oRS.wxXCkey = 1;
                    _(aHS, hQS);
                    _(lGS, aHS);
                    var o2S = _n('t');
                    _(lGS, o2S);
                    _(oFS, lGS);
                } else {
                    oFS.wxVkey = 2;
                    var f3S = _n('v');
                    _rz(z, f3S, 'class', 216, e, s, gg);
                    var c4S = _v();
                    _(f3S, c4S);
                    if (_oz(z, 217, e, s, gg)) {
                        c4S.wxVkey = 1;
                        var h5S = _n('v');
                        _rz(z, h5S, 'class', 218, e, s, gg);
                        var o6S = _oz(z, 219, e, s, gg);
                        _(h5S, o6S);
                        _(c4S, h5S);
                    } else if (_oz(z, 220, e, s, gg)) {
                        c4S.wxVkey = 2;
                        var c7S = _n('v');
                        _rz(z, c7S, 'class', 221, e, s, gg);
                        var o8S = _mz(
                            z,
                            'dy',
                            [
                                'bind:handleCheckBuyGroup',
                                222,
                                'bind:handleCheckBuySimple',
                                1,
                                'goodsInfo',
                                2,
                                'groupPriceInYuan',
                                3,
                                'query',
                                4,
                                'singleGroupBuyShareData',
                                5,
                                'skuPriceText',
                                6,
                                'targetSelectedSkuCount',
                                7
                            ],
                            [],
                            e,
                            s,
                            gg
                        );
                        _(c7S, o8S);
                        _(c4S, c7S);
                    } else if (_oz(z, 230, e, s, gg)) {
                        c4S.wxVkey = 3;
                        var l9S = _n('v');
                        _rz(z, l9S, 'class', 231, e, s, gg);
                        var a0S = _oz(z, 232, e, s, gg);
                        _(l9S, a0S);
                        _(c4S, l9S);
                    } else if (_oz(z, 233, e, s, gg)) {
                        c4S.wxVkey = 4;
                        var tAT = _v();
                        _(c4S, tAT);
                        if (_oz(z, 234, e, s, gg)) {
                            tAT.wxVkey = 1;
                            var eBT = _mz(z, 'v', ['bind:tap', 235, 'class', 1], [], e, s, gg);
                            var bCT = _n('e');
                            _rz(z, bCT, 'bind:onImpr', 237, e, s, gg);
                            var oDT = _oz(z, 238, e, s, gg);
                            _(bCT, oDT);
                            _(eBT, bCT);
                            _(tAT, eBT);
                        } else {
                            tAT.wxVkey = 2;
                            var xET = _n('v');
                            _rz(z, xET, 'class', 239, e, s, gg);
                            var oFT = _oz(z, 240, e, s, gg);
                            _(xET, oFT);
                            _(tAT, xET);
                        }
                        tAT.wxXCkey = 1;
                        tAT.wxXCkey = 3;
                    } else if (_oz(z, 241, e, s, gg)) {
                        c4S.wxVkey = 5;
                        var fGT = _n('v');
                        _rz(z, fGT, 'class', 242, e, s, gg);
                        var cHT = _oz(z, 243, e, s, gg);
                        _(fGT, cHT);
                        _(c4S, fGT);
                    } else if (_oz(z, 244, e, s, gg)) {
                        c4S.wxVkey = 6;
                        var hIT = _n('v');
                        var oJT = _v();
                        _(hIT, oJT);
                        if (_oz(z, 245, e, s, gg)) {
                            oJT.wxVkey = 1;
                            var cKT = _mz(z, 'v', ['bind:tap', 246, 'class', 1], [], e, s, gg);
                            var oLT = _v();
                            _(cKT, oLT);
                            if (_oz(z, 248, e, s, gg)) {
                                oLT.wxVkey = 1;
                                var lMT = _n('v');
                                _rz(z, lMT, 'class', 249, e, s, gg);
                                var aNT = _oz(z, 250, e, s, gg);
                                _(lMT, aNT);
                                _(oLT, lMT);
                            }
                            var tOT = _n('v');
                            _rz(z, tOT, 'class', 251, e, s, gg);
                            var ePT = _oz(z, 252, e, s, gg);
                            _(tOT, ePT);
                            _(cKT, tOT);
                            oLT.wxXCkey = 1;
                            _(oJT, cKT);
                        } else if (_oz(z, 253, e, s, gg)) {
                            oJT.wxVkey = 2;
                            var bQT = _mz(z, 'v', ['bind:tap', 254, 'class', 1], [], e, s, gg);
                            var oRT = _oz(z, 256, e, s, gg);
                            _(bQT, oRT);
                            _(oJT, bQT);
                        } else if (_oz(z, 257, e, s, gg)) {
                            oJT.wxVkey = 3;
                            var xST = _n('v');
                            _rz(z, xST, 'class', 258, e, s, gg);
                            var oTT = _mz(z, 'v', ['bind:tap', 259, 'class', 1], [], e, s, gg);
                            var fUT = _n('v');
                            _rz(z, fUT, 'class', 261, e, s, gg);
                            _(oTT, fUT);
                            var cVT = _n('v');
                            _rz(z, cVT, 'class', 262, e, s, gg);
                            var hWT = _oz(z, 263, e, s, gg);
                            _(cVT, hWT);
                            _(oTT, cVT);
                            _(xST, oTT);
                            var oXT = _mz(z, 'v', ['bind:tap', 264, 'class', 1, 'data-log', 2], [], e, s, gg);
                            var cYT = _mz(z, 'e', ['useNew', -1, 'log', 267], [], e, s, gg);
                            var oZT = _oz(z, 268, e, s, gg);
                            _(cYT, oZT);
                            _(oXT, cYT);
                            _(xST, oXT);
                            _(oJT, xST);
                        } else {
                            oJT.wxVkey = 4;
                            var l1T = _mz(z, 'v', ['bind:tap', 269, 'class', 1], [], e, s, gg);
                            var a2T = _oz(z, 271, e, s, gg);
                            _(l1T, a2T);
                            _(oJT, l1T);
                        }
                        oJT.wxXCkey = 1;
                        oJT.wxXCkey = 3;
                        _(c4S, hIT);
                    } else {
                        c4S.wxVkey = 7;
                        var t3T = _n('v');
                        _rz(z, t3T, 'class', 272, e, s, gg);
                        var e4T = _oz(z, 273, e, s, gg);
                        _(t3T, e4T);
                        _(c4S, t3T);
                    }
                    var b5T = _n('t');
                    _(f3S, b5T);
                    c4S.wxXCkey = 1;
                    c4S.wxXCkey = 3;
                    c4S.wxXCkey = 3;
                    c4S.wxXCkey = 3;
                    _(oFS, f3S);
                }
                oFS.wxXCkey = 1;
                oFS.wxXCkey = 3;
                oFS.wxXCkey = 3;
            } else {
                cIO.wxVkey = 2;
                var o6T = _n('v');
                _rz(z, o6T, 'class', 274, e, s, gg);
                var x7T = _n('v');
                _rz(z, x7T, 'class', 275, e, s, gg);
                var o8T = _v();
                _(x7T, o8T);
                if (_oz(z, 276, e, s, gg)) {
                    o8T.wxVkey = 1;
                    var f9T = _oz(z, 277, e, s, gg);
                    _(o8T, f9T);
                } else if (_oz(z, 278, e, s, gg)) {
                    o8T.wxVkey = 2;
                    var c0T = _oz(z, 279, e, s, gg);
                    _(o8T, c0T);
                } else {
                    o8T.wxVkey = 3;
                    var hAU = _oz(z, 280, e, s, gg);
                    _(o8T, hAU);
                }
                o8T.wxXCkey = 1;
                _(o6T, x7T);
                var oBU = _n('t');
                _(o6T, oBU);
                _(cIO, o6T);
            }
            oHO.wxXCkey = 1;
            cIO.wxXCkey = 1;
            cIO.wxXCkey = 3;
            cIO.wxXCkey = 3;
            _(r, hGO);
            var cCU = _n('v');
            _rz(z, cCU, 'class', 281, e, s, gg);
            var oDU = e_[x[13]].j;
            _ic(x[14], e_, x[13], e, s, cCU, gg);
            oDU.pop();
            _(r, cCU);
            var xCO = _v();
            _(r, xCO);
            if (_oz(z, 306, e, s, gg)) {
                xCO.wxVkey = 1;
                var lEU = _mz(z, 'd3', ['bind:close', 307, 'goodsInfo', 1, 'isAcg', 2, 'selectedSkuId', 3, 'skuMap', 4], [], e, s, gg);
                _(xCO, lEU);
            }
            var oDO = _v();
            _(r, oDO);
            if (_oz(z, 312, e, s, gg)) {
                oDO.wxVkey = 1;
                var aFU = _mz(z, 'd6', ['bind:close', 313, 'skuCertificationList', 1], [], e, s, gg);
                _(oDO, aFU);
            }
            var fEO = _v();
            _(r, fEO);
            if (_oz(z, 315, e, s, gg)) {
                fEO.wxVkey = 1;
                var tGU = _mz(z, 'd7', ['bind:close', 316, 'data-path', 1], [], e, s, gg);
                _(fEO, tGU);
            }
            xCO.wxXCkey = 1;
            xCO.wxXCkey = 3;
            oDO.wxXCkey = 1;
            oDO.wxXCkey = 3;
            fEO.wxXCkey = 1;
            fEO.wxXCkey = 3;
            return r;
        };
        e_[x[13]] = {
            f: m13,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[15]] = {};
        var m14 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_15();
            var bIU = _v();
            _(r, bIU);
            if (_oz(z, 0, e, s, gg)) {
                bIU.wxVkey = 1;
                var xKU = _mz(z, 'scroll-view', ['scrollWithAnimation', -1, 'scrollX', -1, 'class', 1, 'scrollLeft', 1, 'style', 2], [], e, s, gg);
                var oLU = _v();
                _(xKU, oLU);
                if (_oz(z, 4, e, s, gg)) {
                    oLU.wxVkey = 1;
                    var fMU = _n('slot');
                    _(oLU, fMU);
                } else {
                    oLU.wxVkey = 2;
                    var cNU = _v();
                    _(oLU, cNU);
                    var hOU = function (cQU, oPU, oRU, gg) {
                        var aTU = _mz(z, 'v', ['bindtap', 7, 'class', 1, 'data-index', 2, 'data-log', 3, 'data-value', 4], [], cQU, oPU, gg);
                        var tUU = _mz(z, 'v', ['class', 12, 'style', 1], [], cQU, oPU, gg);
                        var oXU = _oz(z, 14, cQU, oPU, gg);
                        _(tUU, oXU);
                        var eVU = _v();
                        _(tUU, eVU);
                        if (_oz(z, 15, cQU, oPU, gg)) {
                            eVU.wxVkey = 1;
                            var xYU = _oz(z, 16, cQU, oPU, gg);
                            _(eVU, xYU);
                        }
                        var bWU = _v();
                        _(tUU, bWU);
                        if (_oz(z, 17, cQU, oPU, gg)) {
                            bWU.wxVkey = 1;
                            var oZU = _mz(z, 'v', ['class', 18, 'style', 1], [], cQU, oPU, gg);
                            var f1U = _oz(z, 20, cQU, oPU, gg);
                            _(oZU, f1U);
                            _(bWU, oZU);
                        }
                        eVU.wxXCkey = 1;
                        bWU.wxXCkey = 1;
                        _(aTU, tUU);
                        _(oRU, aTU);
                        return oRU;
                    };
                    cNU.wxXCkey = 2;
                    _2z(z, 5, hOU, e, s, gg, cNU, 'item', 'index', '*this');
                }
                oLU.wxXCkey = 1;
                _(bIU, xKU);
            }
            var oJU = _v();
            _(r, oJU);
            if (_oz(z, 21, e, s, gg)) {
                oJU.wxVkey = 1;
                var c2U = _mz(z, 'scroll-view', ['scrollWithAnimation', -1, 'scrollX', -1, 'class', 22, 'scrollLeft', 1, 'style', 2], [], e, s, gg);
                var h3U = _v();
                _(c2U, h3U);
                if (_oz(z, 25, e, s, gg)) {
                    h3U.wxVkey = 1;
                    var o4U = _n('slot');
                    _(h3U, o4U);
                } else {
                    h3U.wxVkey = 2;
                    var c5U = _v();
                    _(h3U, c5U);
                    var o6U = function (a8U, l7U, t9U, gg) {
                        var bAV = _n('v');
                        _rz(z, bAV, 'class', 28, a8U, l7U, gg);
                        var oBV = _mz(z, 'v', ['bindtap', 29, 'class', 1, 'data-index', 2, 'data-value', 3], [], a8U, l7U, gg);
                        var xCV = _mz(z, 'v', ['class', 33, 'style', 1], [], a8U, l7U, gg);
                        var cFV = _oz(z, 35, a8U, l7U, gg);
                        _(xCV, cFV);
                        var oDV = _v();
                        _(xCV, oDV);
                        if (_oz(z, 36, a8U, l7U, gg)) {
                            oDV.wxVkey = 1;
                            var hGV = _oz(z, 37, a8U, l7U, gg);
                            _(oDV, hGV);
                        }
                        var fEV = _v();
                        _(xCV, fEV);
                        if (_oz(z, 38, a8U, l7U, gg)) {
                            fEV.wxVkey = 1;
                            var oHV = _mz(z, 'v', ['class', 39, 'style', 1], [], a8U, l7U, gg);
                            var cIV = _oz(z, 41, a8U, l7U, gg);
                            _(oHV, cIV);
                            _(fEV, oHV);
                        }
                        oDV.wxXCkey = 1;
                        fEV.wxXCkey = 1;
                        _(oBV, xCV);
                        _(bAV, oBV);
                        _(t9U, bAV);
                        return t9U;
                    };
                    c5U.wxXCkey = 2;
                    _2z(z, 26, o6U, e, s, gg, c5U, 'item', 'index', '*this');
                }
                h3U.wxXCkey = 1;
                _(oJU, c2U);
            }
            bIU.wxXCkey = 1;
            oJU.wxXCkey = 1;
            return r;
        };
        e_[x[15]] = {
            f: m14,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[16]] = {};
        var m15 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_16();
            var lKV = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var aLV = _n('v');
            _rz(z, aLV, 'class', 2, e, s, gg);
            var tMV = _n('v');
            _rz(z, tMV, 'class', 3, e, s, gg);
            var eNV = _oz(z, 4, e, s, gg);
            _(tMV, eNV);
            _(aLV, tMV);
            var bOV = _n('v');
            _rz(z, bOV, 'class', 5, e, s, gg);
            var oPV = _n('text');
            var xQV = _oz(z, 6, e, s, gg);
            _(oPV, xQV);
            _(bOV, oPV);
            var oRV = _oz(z, 7, e, s, gg);
            _(bOV, oRV);
            _(aLV, bOV);
            var fSV = _n('v');
            _rz(z, fSV, 'class', 8, e, s, gg);
            var cTV = _n('text');
            var hUV = _oz(z, 9, e, s, gg);
            _(cTV, hUV);
            _(fSV, cTV);
            var oVV = _oz(z, 10, e, s, gg);
            _(fSV, oVV);
            _(aLV, fSV);
            _(lKV, aLV);
            _(r, lKV);
            return r;
        };
        e_[x[16]] = {
            f: m15,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[17]] = {};
        var m16 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_17();
            var oXV = _n('v');
            _rz(z, oXV, 'class', 0, e, s, gg);
            var lYV = _v();
            _(oXV, lYV);
            var aZV = function (e2V, t1V, b3V, gg) {
                var x5V = _v();
                _(b3V, x5V);
                if (_oz(z, 3, e2V, t1V, gg)) {
                    x5V.wxVkey = 1;
                    var o6V = _n('v');
                    _rz(z, o6V, 'class', 4, e2V, t1V, gg);
                    var c8V = _n('v');
                    _rz(z, c8V, 'class', 5, e2V, t1V, gg);
                    var h9V = _oz(z, 6, e2V, t1V, gg);
                    _(c8V, h9V);
                    _(o6V, c8V);
                    var f7V = _v();
                    _(o6V, f7V);
                    if (_oz(z, 7, e2V, t1V, gg)) {
                        f7V.wxVkey = 1;
                        var o0V = _v();
                        _(f7V, o0V);
                        var cAW = function (lCW, oBW, aDW, gg) {
                            var eFW = _mz(z, 'g', ['lazyLoad', -1, 'bindtap', 11, 'data-url', 1, 'externalClass', 2, 'mode', 3, 'src', 4, 'watermark', 5], [], lCW, oBW, gg);
                            _(aDW, eFW);
                            return aDW;
                        };
                        o0V.wxXCkey = 4;
                        _2z(z, 9, cAW, e2V, t1V, gg, o0V, 'imgUrl', 'index', 'index');
                    } else if (_oz(z, 17, e2V, t1V, gg)) {
                        f7V.wxVkey = 2;
                        var bGW = _n('v');
                        _rz(z, bGW, 'class', 18, e2V, t1V, gg);
                        var xIW = _oz(z, 19, e2V, t1V, gg);
                        _(bGW, xIW);
                        var oHW = _v();
                        _(bGW, oHW);
                        if (_oz(z, 20, e2V, t1V, gg)) {
                            oHW.wxVkey = 1;
                            var oJW = _oz(z, 21, e2V, t1V, gg);
                            _(oHW, oJW);
                        }
                        oHW.wxXCkey = 1;
                        _(f7V, bGW);
                    }
                    f7V.wxXCkey = 1;
                    f7V.wxXCkey = 3;
                    _(x5V, o6V);
                }
                x5V.wxXCkey = 1;
                x5V.wxXCkey = 3;
                return b3V;
            };
            lYV.wxXCkey = 4;
            _2z(z, 1, aZV, e, s, gg, lYV, 'item', 'index', 'index');
            _(r, oXV);
            return r;
        };
        e_[x[17]] = {
            f: m16,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[18]] = {};
        var m17 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_18();
            var cLW = _n('v');
            _rz(z, cLW, 'class', 0, e, s, gg);
            var hMW = _v();
            _(cLW, hMW);
            if (_oz(z, 1, e, s, gg)) {
                hMW.wxVkey = 1;
                var oNW = _mz(z, 'v', ['bind:tap', 2, 'class', 1], [], e, s, gg);
                var cOW = _n('v');
                _rz(z, cOW, 'class', 4, e, s, gg);
                var oPW = _v();
                _(cOW, oPW);
                if (_oz(z, 5, e, s, gg)) {
                    oPW.wxVkey = 1;
                    var lQW = _n('v');
                    _rz(z, lQW, 'class', 6, e, s, gg);
                    var aRW = _n('v');
                    _rz(z, aRW, 'class', 7, e, s, gg);
                    var tSW = _oz(z, 8, e, s, gg);
                    _(aRW, tSW);
                    _(lQW, aRW);
                    var eTW = _n('v');
                    _rz(z, eTW, 'class', 9, e, s, gg);
                    var bUW = _oz(z, 10, e, s, gg);
                    _(eTW, bUW);
                    _(lQW, eTW);
                    _(oPW, lQW);
                }
                var oVW = _n('v');
                _rz(z, oVW, 'class', 11, e, s, gg);
                var xWW = _oz(z, 12, e, s, gg);
                _(oVW, xWW);
                _(cOW, oVW);
                oPW.wxXCkey = 1;
                _(oNW, cOW);
                _(hMW, oNW);
            } else {
                hMW.wxVkey = 2;
                var oXW = _mz(z, 'v', ['bind:tap', 13, 'class', 1], [], e, s, gg);
                var fYW = _v();
                _(oXW, fYW);
                if (_oz(z, 15, e, s, gg)) {
                    fYW.wxVkey = 1;
                    var cZW = _n('v');
                    _rz(z, cZW, 'class', 16, e, s, gg);
                    var h1W = _n('v');
                    _rz(z, h1W, 'class', 17, e, s, gg);
                    var o2W = _oz(z, 18, e, s, gg);
                    _(h1W, o2W);
                    _(cZW, h1W);
                    var c3W = _n('v');
                    _rz(z, c3W, 'class', 19, e, s, gg);
                    var o4W = _oz(z, 20, e, s, gg);
                    _(c3W, o4W);
                    _(cZW, c3W);
                    _(fYW, cZW);
                }
                var l5W = _n('v');
                _rz(z, l5W, 'class', 21, e, s, gg);
                var a6W = _oz(z, 22, e, s, gg);
                _(l5W, a6W);
                _(oXW, l5W);
                fYW.wxXCkey = 1;
                _(hMW, oXW);
                var t7W = _mz(z, 'v', ['bind:tap', 23, 'class', 1], [], e, s, gg);
                var e8W = _v();
                _(t7W, e8W);
                if (_oz(z, 25, e, s, gg)) {
                    e8W.wxVkey = 1;
                    var b9W = _n('v');
                    _rz(z, b9W, 'class', 26, e, s, gg);
                    var o0W = _n('v');
                    _rz(z, o0W, 'class', 27, e, s, gg);
                    var xAX = _oz(z, 28, e, s, gg);
                    _(o0W, xAX);
                    _(b9W, o0W);
                    var oBX = _n('v');
                    _rz(z, oBX, 'class', 29, e, s, gg);
                    var fCX = _oz(z, 30, e, s, gg);
                    _(oBX, fCX);
                    _(b9W, oBX);
                    _(e8W, b9W);
                }
                var cDX = _n('v');
                _rz(z, cDX, 'class', 31, e, s, gg);
                var hEX = _oz(z, 32, e, s, gg);
                _(cDX, hEX);
                _(t7W, cDX);
                e8W.wxXCkey = 1;
                _(hMW, t7W);
            }
            hMW.wxXCkey = 1;
            _(r, cLW);
            return r;
        };
        e_[x[18]] = {
            f: m17,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[19]] = {};
        var m18 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_19();
            var cGX = _mz(z, 'p', ['overHeader', -1, 'show', -1, 'slow', -1, 'bind:close', 0, 'title', 1], [], e, s, gg);
            var oHX = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 2, 'slot', 1], [], e, s, gg);
            var lIX = _n('v');
            _rz(z, lIX, 'class', 4, e, s, gg);
            var aJX = _oz(z, 5, e, s, gg);
            _(lIX, aJX);
            _(oHX, lIX);
            var tKX = _v();
            _(oHX, tKX);
            var eLX = function (oNX, bMX, xOX, gg) {
                var fQX = _n('v');
                _rz(z, fQX, 'class', 8, oNX, bMX, gg);
                var cRX = _n('v');
                _rz(z, cRX, 'class', 9, oNX, bMX, gg);
                _(fQX, cRX);
                var hSX = _oz(z, 10, oNX, bMX, gg);
                _(fQX, hSX);
                _(xOX, fQX);
                var oTX = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 11, 'mode', 1, 'src', 2], [], oNX, bMX, gg);
                _(xOX, oTX);
                return xOX;
            };
            tKX.wxXCkey = 4;
            _2z(z, 6, eLX, e, s, gg, tKX, 'item', 'index', 'index');
            var cUX = _n('t');
            _rz(z, cUX, 'deltaHeight', 14, e, s, gg);
            _(oHX, cUX);
            _(cGX, oHX);
            _(r, cGX);
            return r;
        };
        e_[x[19]] = {
            f: m18,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[20]] = {};
        var m19 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_20();
            var lWX = _n('v');
            _rz(z, lWX, 'class', 0, e, s, gg);
            var aXX = _n('v');
            _rz(z, aXX, 'class', 1, e, s, gg);
            var tYX = _oz(z, 2, e, s, gg);
            _(aXX, tYX);
            _(lWX, aXX);
            var eZX = _n('v');
            _rz(z, eZX, 'class', 3, e, s, gg);
            var b1X = _oz(z, 4, e, s, gg);
            _(eZX, b1X);
            _(lWX, eZX);
            _(r, lWX);
            var o2X = _mz(z, 'scroll-view', ['enableFlex', -1, 'scrollX', -1, 'class', 5, 'scrollLeft', 1, 'style', 2], [], e, s, gg);
            var x3X = _v();
            _(o2X, x3X);
            var o4X = function (c6X, f5X, h7X, gg) {
                var o0X = _mz(z, 'v', ['class', 10, 'style', 1], [], c6X, f5X, gg);
                var aBY = _n('v');
                _rz(z, aBY, 'class', 12, c6X, f5X, gg);
                var eDY = _n('v');
                _rz(z, eDY, 'class', 13, c6X, f5X, gg);
                var bEY = _oz(z, 14, c6X, f5X, gg);
                _(eDY, bEY);
                _(aBY, eDY);
                var oFY = _n('v');
                _rz(z, oFY, 'class', 15, c6X, f5X, gg);
                var xGY = _oz(z, 16, c6X, f5X, gg);
                _(oFY, xGY);
                _(aBY, oFY);
                var tCY = _v();
                _(aBY, tCY);
                if (_oz(z, 17, c6X, f5X, gg)) {
                    tCY.wxVkey = 1;
                    var oHY = _mz(z, 'a', ['src', 18, 'vClass', 1], [], c6X, f5X, gg);
                    _(tCY, oHY);
                }
                tCY.wxXCkey = 1;
                tCY.wxXCkey = 3;
                _(o0X, aBY);
                var fIY = _n('v');
                _rz(z, fIY, 'class', 20, c6X, f5X, gg);
                var cJY = _oz(z, 21, c6X, f5X, gg);
                _(fIY, cJY);
                _(o0X, fIY);
                var lAY = _v();
                _(o0X, lAY);
                if (_oz(z, 22, c6X, f5X, gg)) {
                    lAY.wxVkey = 1;
                    var hKY = _n('v');
                    _rz(z, hKY, 'class', 23, c6X, f5X, gg);
                    var oLY = _oz(z, 24, c6X, f5X, gg);
                    _(hKY, oLY);
                    _(lAY, hKY);
                }
                lAY.wxXCkey = 1;
                _(h7X, o0X);
                var c9X = _v();
                _(h7X, c9X);
                if (_oz(z, 25, c6X, f5X, gg)) {
                    c9X.wxVkey = 1;
                    var cMY = _n('v');
                    _rz(z, cMY, 'class', 26, c6X, f5X, gg);
                    _(c9X, cMY);
                }
                c9X.wxXCkey = 1;
                return h7X;
            };
            x3X.wxXCkey = 4;
            _2z(z, 8, o4X, e, s, gg, x3X, 'item', 'index', '*this');
            _(r, o2X);
            return r;
        };
        e_[x[20]] = {
            f: m19,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[21]] = {};
        var m20 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_21();
            var lOY = _v();
            _(r, lOY);
            var aPY = function (eRY, tQY, bSY, gg) {
                var xUY = _v();
                _(bSY, xUY);
                if (_oz(z, 2, eRY, tQY, gg)) {
                    xUY.wxVkey = 1;
                    var oVY = _n('v');
                    _rz(z, oVY, 'class', 3, eRY, tQY, gg);
                    var fWY = _n('v');
                    _rz(z, fWY, 'class', 4, eRY, tQY, gg);
                    var cXY = _oz(z, 5, eRY, tQY, gg);
                    _(fWY, cXY);
                    _(oVY, fWY);
                    var hYY = _n('v');
                    _rz(z, hYY, 'class', 6, eRY, tQY, gg);
                    var oZY = _v();
                    _(hYY, oZY);
                    var c1Y = function (l3Y, o2Y, a4Y, gg) {
                        var e6Y = _mz(z, 'button', ['bindtap', 11, 'class', 1, 'data-category', 2, 'data-index', 3, 'disabled', 4], [], l3Y, o2Y, gg);
                        var b7Y = _oz(z, 16, l3Y, o2Y, gg);
                        _(e6Y, b7Y);
                        _(a4Y, e6Y);
                        return a4Y;
                    };
                    oZY.wxXCkey = 2;
                    _2z(z, 9, c1Y, eRY, tQY, gg, oZY, 'specItem', 'specIndex', 'specId');
                    _(oVY, hYY);
                    _(xUY, oVY);
                }
                xUY.wxXCkey = 1;
                return bSY;
            };
            lOY.wxXCkey = 2;
            _2z(z, 0, aPY, e, s, gg, lOY, 'item', 'index', '*this');
            return r;
        };
        e_[x[21]] = {
            f: m20,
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
                g = '$gwx6_XC_0';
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
    $gwx6_XC_0();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/b9.wxml'] = [$gwx6_XC_0, './packageA/$/b9.wxml'];
} else {
    __wxAppCode__['packageA/$/b9.wxml'] = $gwx6_XC_0('./packageA/$/b9.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/c3.wxml'] = [$gwx6_XC_0, './packageA/$/c3.wxml'];
} else {
    __wxAppCode__['packageA/$/c3.wxml'] = $gwx6_XC_0('./packageA/$/c3.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/c9.wxml'] = [$gwx6_XC_0, './packageA/$/c9.wxml'];
} else {
    __wxAppCode__['packageA/$/c9.wxml'] = $gwx6_XC_0('./packageA/$/c9.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/d5.wxml'] = [$gwx6_XC_0, './packageA/$/d5.wxml'];
} else {
    __wxAppCode__['packageA/$/d5.wxml'] = $gwx6_XC_0('./packageA/$/d5.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/da.wxml'] = [$gwx6_XC_0, './packageA/$/da.wxml'];
} else {
    __wxAppCode__['packageA/$/da.wxml'] = $gwx6_XC_0('./packageA/$/da.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/di.wxml'] = [$gwx6_XC_0, './packageA/$/di.wxml'];
} else {
    __wxAppCode__['packageA/$/di.wxml'] = $gwx6_XC_0('./packageA/$/di.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/dl.wxml'] = [$gwx6_XC_0, './packageA/$/dl.wxml'];
} else {
    __wxAppCode__['packageA/$/dl.wxml'] = $gwx6_XC_0('./packageA/$/dl.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/dm.wxml'] = [$gwx6_XC_0, './packageA/$/dm.wxml'];
} else {
    __wxAppCode__['packageA/$/dm.wxml'] = $gwx6_XC_0('./packageA/$/dm.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/dr.wxml'] = [$gwx6_XC_0, './packageA/$/dr.wxml'];
} else {
    __wxAppCode__['packageA/$/dr.wxml'] = $gwx6_XC_0('./packageA/$/dr.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/dv.wxml'] = [$gwx6_XC_0, './packageA/$/dv.wxml'];
} else {
    __wxAppCode__['packageA/$/dv.wxml'] = $gwx6_XC_0('./packageA/$/dv.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/ec.wxml'] = [$gwx6_XC_0, './packageA/$/ec.wxml'];
} else {
    __wxAppCode__['packageA/$/ec.wxml'] = $gwx6_XC_0('./packageA/$/ec.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/ef.wxml'] = [$gwx6_XC_0, './packageA/$/ef.wxml'];
} else {
    __wxAppCode__['packageA/$/ef.wxml'] = $gwx6_XC_0('./packageA/$/ef.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/ei.wxml'] = [$gwx6_XC_0, './packageA/$/ei.wxml'];
} else {
    __wxAppCode__['packageA/$/ei.wxml'] = $gwx6_XC_0('./packageA/$/ei.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/ej.wxml'] = [$gwx6_XC_0, './packageA/$/ej.wxml'];
} else {
    __wxAppCode__['packageA/$/ej.wxml'] = $gwx6_XC_0('./packageA/$/ej.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/mh.wxml'] = [$gwx6_XC_0, './packageA/$/mh.wxml'];
} else {
    __wxAppCode__['packageA/$/mh.wxml'] = $gwx6_XC_0('./packageA/$/mh.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/mq.wxml'] = [$gwx6_XC_0, './packageA/$/mq.wxml'];
} else {
    __wxAppCode__['packageA/$/mq.wxml'] = $gwx6_XC_0('./packageA/$/mq.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/mr.wxml'] = [$gwx6_XC_0, './packageA/$/mr.wxml'];
} else {
    __wxAppCode__['packageA/$/mr.wxml'] = $gwx6_XC_0('./packageA/$/mr.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/ms.wxml'] = [$gwx6_XC_0, './packageA/$/ms.wxml'];
} else {
    __wxAppCode__['packageA/$/ms.wxml'] = $gwx6_XC_0('./packageA/$/ms.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/mt.wxml'] = [$gwx6_XC_0, './packageA/$/mt.wxml'];
} else {
    __wxAppCode__['packageA/$/mt.wxml'] = $gwx6_XC_0('./packageA/$/mt.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/mu.wxml'] = [$gwx6_XC_0, './packageA/$/mu.wxml'];
} else {
    __wxAppCode__['packageA/$/mu.wxml'] = $gwx6_XC_0('./packageA/$/mu.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/mv.wxml'] = [$gwx6_XC_0, './packageA/$/mv.wxml'];
} else {
    __wxAppCode__['packageA/$/mv.wxml'] = $gwx6_XC_0('./packageA/$/mv.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageA/$/b9.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'uc{border-top:1px solid rgba(0,0,0,.03);height:',
            [0, 96],
            ';padding:0 ',
            [0, 32],
            ';width:100vw}\n.',
            [1],
            'uc,.',
            [1],
            'uc .',
            [1],
            'ud{align-items:center;display:flex;flex-direction:row}\n.',
            [1],
            'uc .',
            [1],
            'ud{height:',
            [0, 48],
            ';justify-content:space-between}\n.',
            [1],
            'uc .',
            [1],
            'ud .',
            [1],
            'ue{margin-left:',
            [0, -12],
            '}\n.',
            [1],
            'uc .',
            [1],
            'ud .',
            [1],
            'ue,.',
            [1],
            'uc .',
            [1],
            'ud .',
            [1],
            'uf{border-radius:',
            [0, 8],
            ';height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'uc .',
            [1],
            'ud .',
            [1],
            'uf.',
            [1],
            'ug{border:',
            [0, 2],
            ' solid #fff}\n.',
            [1],
            'uc .',
            [1],
            'ud .',
            [1],
            'ue.',
            [1],
            'uh{margin-left:',
            [0, 0],
            '}\n.',
            [1],
            'uc .',
            [1],
            'ui{align-items:center;display:flex;flex-direction:row;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'uc .',
            [1],
            'ui .',
            [1],
            'uj{color:#58595b}\n.',
            [1],
            'uc .',
            [1],
            'ui .',
            [1],
            'uk{color:var(--theme-color-green,#07c160)}\n'
        ],
        undefined,
        {
            path: './packageA/$/b9.wxss'
        }
    );
    __wxAppCode__['packageA/$/c3.wxss'] = setCssToHead(
        [
            '.',
            [1],
            '_5{align-content:space-between;align-items:center;background:transparent;color:#ff6722;flex-wrap:wrap;justify-content:flex-start;min-height:auto}\n.',
            [1],
            '_5,.',
            [1],
            '_5 .',
            [1],
            'abq{display:flex;flex-direction:row}\n.',
            [1],
            '_5 .',
            [1],
            'abq{align-items:baseline;font-weight:700;line-height:',
            [0, 30],
            ';margin-right:',
            [0, 8],
            '}\n.',
            [1],
            '_5 .',
            [1],
            'abq .',
            [1],
            'abr{font-size:calc(',
            [0, 24],
            ' * var(--ktt-font-scale, 1));line-height:calc(',
            [0, 24],
            ' * var(--ktt-font-scale, 1))}\n.',
            [1],
            '_5 .',
            [1],
            'abq .',
            [1],
            'abr,.',
            [1],
            '_5 .',
            [1],
            'abq .',
            [1],
            'abs{font-weight:700;margin-bottom:',
            [0, 8],
            '}\n.',
            [1],
            '_5 .',
            [1],
            'abq .',
            [1],
            'abs{font-size:',
            [0, 36],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            '_5 .',
            [1],
            'abq .',
            [1],
            'abt{font-size:calc(',
            [0, 36],
            ' * var(--ktt-font-scale, 1));font-weight:700;line-height:calc(',
            [0, 32],
            ' * var(--ktt-font-scale, 1));margin-bottom:',
            [0, 8],
            '}\n.',
            [1],
            '_5 .',
            [1],
            '_2{align-items:center;border:1px solid rgba(255,103,34,.5);border-radius:',
            [0, 4],
            ';color:#ff722c;display:inline-flex;font-size:',
            [0, 22],
            ';height:',
            [0, 28],
            ';justify-content:center;margin-bottom:',
            [0, 8],
            ';padding:0 ',
            [0, 4],
            '}\n.',
            [1],
            '_5 .',
            [1],
            '_2 .',
            [1],
            '_3{position:relative;top:-1px}\n'
        ],
        undefined,
        {
            path: './packageA/$/c3.wxss'
        }
    );
    __wxAppCode__['packageA/$/c9.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'can-sell-act{background-color:#fff;border-radius:',
            [0, 20],
            ';margin:',
            [0, 24],
            ' auto 0;width:',
            [0, 702],
            '}\n.',
            [1],
            'can-sell-act.',
            [1],
            'ac2{border-radius:0 0 ',
            [0, 20],
            ' ',
            [0, 20],
            ';margin:0 auto}\n.',
            [1],
            'can-sell-act .',
            [1],
            'ac3{border-bottom:1px solid rgba(0,0,0,.03);justify-content:space-between;padding:',
            [0, 32],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'can-sell-act .',
            [1],
            'ac3,.',
            [1],
            'can-sell-act .',
            [1],
            'ac3 .',
            [1],
            'ac4{align-items:center;display:flex}\n.',
            [1],
            'can-sell-act .',
            [1],
            'ac3 .',
            [1],
            'ac4 .',
            [1],
            'ac5{color:var(--theme-color-green,#07c160);font-size:',
            [0, 28],
            ';height:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'can-sell-act .',
            [1],
            'ac3 .',
            [1],
            'jr{display:flex}\n.',
            [1],
            'can-sell-act .',
            [1],
            'ac3 .',
            [1],
            'jr .',
            [1],
            'ac6{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 26],
            ';font-weight:400;height:',
            [0, 56],
            ';padding:0 ',
            [0, 16],
            '}\n.',
            [1],
            'can-sell-act .',
            [1],
            'ac3 .',
            [1],
            'jr .',
            [1],
            'rl{background:#fff;border:',
            [0, 2],
            ' solid hsla(0,0%,61%,.5);color:#151516}\n.',
            [1],
            'can-sell-act .',
            [1],
            'ac3 .',
            [1],
            'jr .',
            [1],
            'ac7,.',
            [1],
            'can-sell-act .',
            [1],
            'ac3 .',
            [1],
            'jr .',
            [1],
            'ac8{margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'can-sell-act .',
            [1],
            'ac_{border-bottom:1px solid rgba(0,0,0,.03);height:',
            [0, 24],
            '}\n'
        ],
        undefined,
        {
            path: './packageA/$/c9.wxss'
        }
    );
    __wxAppCode__['packageA/$/d5.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'aqi{bottom:',
            [0, 80],
            ';height:',
            [0, 80],
            ';position:fixed;right:',
            [0, 24],
            ';width:',
            [0, 80],
            ';z-index:4}\n.',
            [1],
            'aqi .',
            [1],
            'aqj{height:100%;width:100%}\n.',
            [1],
            'aqi .',
            [1],
            'aqk{align-items:center;background-color:#ff6722;border:',
            [0, 1],
            ' solid #fff;border-radius:',
            [0, 16],
            ';box-sizing:border-box;color:#fff;display:flex;font-size:',
            [0, 22],
            ';height:',
            [0, 32],
            ';justify-content:center;min-width:',
            [0, 32],
            ';padding:0 ',
            [0, 8],
            ';right:',
            [0, -6],
            ';width:-webkit-fit-content;width:fit-content}\n.',
            [1],
            'aqi .',
            [1],
            'aqk,.',
            [1],
            'aqi .',
            [1],
            'aql{position:absolute;top:',
            [0, -12],
            '}\n.',
            [1],
            'aqi .',
            [1],
            'aql{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0f0c.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 60],
            ';right:',
            [0, -2],
            ';transform:translateY(-100%);width:',
            [0, 258],
            '}\n'
        ],
        undefined,
        {
            path: './packageA/$/d5.wxss'
        }
    );
    __wxAppCode__['packageA/$/da.wxss'] = setCssToHead(
        [
            '.',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 40],
            ';margin-top:',
            [0, 20],
            ';max-width:',
            [0, 678],
            ';overflow:hidden;padding-left:',
            [0, 24],
            ';text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'ada{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/a24b.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;display:inline-block;height:',
            [0, 36],
            ';margin-right:',
            [0, 8],
            ';position:relative;top:3px;width:',
            [0, 98],
            '}\n.',
            [1],
            'q1{margin:',
            [0, 22],
            ' 0;padding-left:',
            [0, 24],
            '}\n.',
            [1],
            'q1,.',
            [1],
            'q1 .',
            [1],
            'q2{align-items:center;display:flex}\n.',
            [1],
            'q1 .',
            [1],
            'q2{color:#07c160;font-size:',
            [0, 24],
            ';line-height:',
            [0, 24],
            '}\n.',
            [1],
            'q1 .',
            [1],
            'q2 .',
            [1],
            'q3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/eefa.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 28],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'q1 .',
            [1],
            'q4{color:#58595b;font-size:',
            [0, 24],
            ';line-height:',
            [0, 24],
            ';margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'adb{flex-wrap:wrap;margin-top:',
            [0, 12],
            ';min-height:',
            [0, 44],
            ';padding-left:',
            [0, 24],
            '}\n.',
            [1],
            'adb,.',
            [1],
            'adb .',
            [1],
            'add{align-items:center;display:flex}\n.',
            [1],
            'adb .',
            [1],
            'add{flex-shrink:0}\n.',
            [1],
            'adb .',
            [1],
            'ep{color:#ff6722;font-size:',
            [0, 44],
            ';font-weight:600;line-height:',
            [0, 44],
            '}\n.',
            [1],
            'adb .',
            [1],
            'ep .',
            [1],
            'di{font-size:',
            [0, 28],
            '}\n.',
            [1],
            'adb .',
            [1],
            'aax{align-items:center;background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 4],
            ';color:#fff;display:flex;flex-shrink:0;font-size:',
            [0, 22],
            ';height:',
            [0, 34],
            ';justify-content:center;line-height:',
            [0, 22],
            ';margin-left:',
            [0, 8],
            ';margin-top:',
            [0, -4],
            ';padding:0 ',
            [0, 6],
            '}\n.',
            [1],
            'adb .',
            [1],
            'aax.',
            [1],
            'ade{background:#fff;border:',
            [0, 2],
            ' solid rgba(7,193,96,.5);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'adb .',
            [1],
            'adf{align-items:center;background:rgba(255,103,34,.12);border-radius:',
            [0, 4],
            ';color:#ff6722;display:flex;font-size:',
            [0, 22],
            ';height:',
            [0, 34],
            ';margin-left:',
            [0, 8],
            ';margin-top:',
            [0, -4],
            ';padding:0 ',
            [0, 8],
            '}\n.',
            [1],
            'adg{display:flex;padding:',
            [0, 16],
            ' 0 0 ',
            [0, 24],
            '}\n.',
            [1],
            'adg .',
            [1],
            'fj{margin-right:',
            [0, 10],
            ';overflow:hidden;width:',
            [0, 212],
            '}\n.',
            [1],
            'adg .',
            [1],
            'fj:last-child{margin-right:0}\n.',
            [1],
            'adg .',
            [1],
            'fj .',
            [1],
            'e9{position:relative}\n.',
            [1],
            'adg .',
            [1],
            'fj .',
            [1],
            'e9 .',
            [1],
            'o8{border-radius:',
            [0, 8],
            ';height:',
            [0, 212],
            ';width:',
            [0, 212],
            '}\n.',
            [1],
            'adg .',
            [1],
            'fj .',
            [1],
            'e9 .',
            [1],
            'ea{height:',
            [0, 62],
            ';left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:',
            [0, 62],
            '}\n'
        ],
        undefined,
        {
            path: './packageA/$/da.wxss'
        }
    );
    __wxAppCode__['packageA/$/di.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'agc{position:relative}\n.',
            [1],
            'agc .',
            [1],
            'agd{background:rgba(255,103,34,.08);border-radius:',
            [0, 16],
            ';bottom:',
            [0, -16],
            ';left:',
            [0, -16],
            ';position:absolute;right:',
            [0, -16],
            ';top:',
            [0, -16],
            '}\n.',
            [1],
            'agc:first-child{margin-top:0}\n.',
            [1],
            'agc .',
            [1],
            'r5{display:flex}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'age{display:flex;flex-direction:column;flex-grow:1;justify-content:space-between;position:relative}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'sk{border-radius:',
            [0, 8],
            ';flex-shrink:0;height:',
            [0, 200],
            ';margin-right:',
            [0, 20],
            ';overflow:hidden;position:relative;width:',
            [0, 200],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'un{height:100%;width:100%}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'agg{align-items:center;background:rgba(0,0,0,.5);border-radius:',
            [0, 8],
            ' 0 ',
            [0, 8],
            ' 0;color:#fff;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 48],
            ';justify-content:center;left:0;position:absolute;top:0;width:',
            [0, 48],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'agg.',
            [1],
            'agh{padding:0 ',
            [0, 6],
            ';width:auto}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'z9{align-items:center;background:rgba(255,103,34,.8);bottom:0;color:#fff;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 42],
            ';justify-content:center;left:0;position:absolute;right:0}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'z9 .',
            [1],
            'av{height:',
            [0, 20],
            ';margin-right:',
            [0, 4],
            ';width:',
            [0, 20],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'jn{align-items:center;display:flex;margin-bottom:',
            [0, 16],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'jn .',
            [1],
            'agi{margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'jn .',
            [1],
            'agj{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/57d0.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';width:',
            [0, 64],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'jn .',
            [1],
            'agj.',
            [1],
            'agk{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/028a.png.slim.png")}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'jn .',
            [1],
            'ko{color:#9c9c9c;font-size:',
            [0, 26],
            ';height:',
            [0, 26],
            ';line-height:',
            [0, 26],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            '_a{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#151516;display:-webkit-box;font-size:',
            [0, 30],
            ';font-weight:400;line-height:',
            [0, 36],
            ';max-height:',
            [0, 36],
            ';overflow:hidden;text-overflow:ellipsis;width:',
            [0, 470],
            ';word-break:break-all}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            '_a.',
            [1],
            'agl{color:#9c9c9c}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agm{align-items:center;display:flex;justify-content:space-between;margin:',
            [0, 16],
            ' 0 ',
            [0, 8],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agm .',
            [1],
            'agn{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agm .',
            [1],
            'agn .',
            [1],
            'agr,.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agm .',
            [1],
            'agn .',
            [1],
            'vy{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 24],
            ';font-weight:400;height:',
            [0, 32],
            ';padding:0 ',
            [0, 4],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agm .',
            [1],
            'agn .',
            [1],
            'agr.',
            [1],
            'agt,.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agm .',
            [1],
            'agn .',
            [1],
            'vy.',
            [1],
            'agt{color:#9c9c9c}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agm .',
            [1],
            'agn .',
            [1],
            'agr .',
            [1],
            'agu,.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agm .',
            [1],
            'agn .',
            [1],
            'vy .',
            [1],
            'agu{align-items:center;color:#ff6722;display:flex}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agm .',
            [1],
            'agn .',
            [1],
            'agr .',
            [1],
            'agu .',
            [1],
            'agv,.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agm .',
            [1],
            'agn .',
            [1],
            'vy .',
            [1],
            'agu .',
            [1],
            'agv{height:',
            [0, 28],
            ';margin-right:',
            [0, 4],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agm .',
            [1],
            'agw{color:#58595b;font-size:',
            [0, 26],
            ';font-weight:400;height:',
            [0, 26],
            ';line-height:',
            [0, 26],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agm .',
            [1],
            'agw.',
            [1],
            'agx{color:#9c9c9c}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agy{align-items:baseline;display:flex;flex-wrap:wrap}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agy .',
            [1],
            'ep{color:#9c9c9c;display:inline-block;font-size:',
            [0, 24],
            ';font-weight:400;line-height:1}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agy .',
            [1],
            'ep.',
            [1],
            'agz{align-items:center;display:flex;flex-wrap:wrap}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agy .',
            [1],
            'ep .',
            [1],
            'di{color:#ff6722;font-size:',
            [0, 24],
            ';font-weight:700}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agy .',
            [1],
            'ep .',
            [1],
            'di.',
            [1],
            'ag0{color:#9c9c9c}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agy .',
            [1],
            'ep .',
            [1],
            'ag1{display:inline-block;white-space:nowrap}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agy .',
            [1],
            'ep .',
            [1],
            'ep{color:#ff6722;font-family:ktt-number;font-size:',
            [0, 36],
            ';font-weight:700}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agy .',
            [1],
            'ep .',
            [1],
            'ep.',
            [1],
            'ag2{color:#9c9c9c}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agy .',
            [1],
            'ep .',
            [1],
            'ag3{line-height:',
            [0, 46],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agy .',
            [1],
            'ep .',
            [1],
            'ag3 .',
            [1],
            'ag4{border:1px solid #07c160;border-radius:2px;color:#07c160;font-size:',
            [0, 22],
            ';line-height:',
            [0, 30],
            ';margin-left:',
            [0, 4],
            ';padding:0 ',
            [0, 8],
            ';white-space:nowrap}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'agy .',
            [1],
            'ep .',
            [1],
            '_z{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-left:',
            [0, 8],
            ';text-decoration:line-through;white-space:nowrap}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'ag_{align-items:center;display:flex;flex-wrap:wrap;justify-content:space-between;width:100%}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'ag_ .',
            [1],
            'aag,.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'ag_ .',
            [1],
            'ag-{display:flex;flex-grow:1;justify-content:flex-end}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'ag_ .',
            [1],
            'btn{background:#07c160;line-height:1;width:',
            [0, 144],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'aai,.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'ag_ .',
            [1],
            'btn{align-items:center;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';justify-content:center}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'aai{background:var(--theme-color-green,#07c160);width:',
            [0, 136],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'aai.',
            [1],
            'ahb{background:rgba(7,193,96,.2)}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'ahc{align-items:center;color:#151516;display:flex;flex-grow:1;font-size:',
            [0, 30],
            ';height:',
            [0, 60],
            ';justify-items:center;z-index:0}\n'
        ],
        undefined,
        {
            path: './packageA/$/di.wxss'
        }
    );
    __wxAppCode__['packageA/$/dl.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ahy{line-height:',
            [0, 36],
            '}\n.',
            [1],
            'ahz{bottom:',
            [0, 188],
            ';left:',
            [0, 24],
            ';-webkit-mask-image:-webkit-linear-gradient(top,transparent 3%,#000 15%);max-height:',
            [0, 380],
            ';position:absolute;transition:transform .41s;width:',
            [0, 520],
            ';z-index:2}\n.',
            [1],
            'ahz .',
            [1],
            'item{word-wrap:break-word;background:rgba(0,0,0,.3);border-radius:',
            [0, 28],
            ';color:#fff;font-family:PingFangSC-Medium;font-size:',
            [0, 28],
            ';font-weight:700;line-height:1;margin:',
            [0, 8],
            ' 0;max-width:',
            [0, 516],
            ';padding:',
            [0, 14],
            ' ',
            [0, 16],
            ';width:-webkit-fit-content;width:fit-content;word-break:break-all}\n.',
            [1],
            'ahz .',
            [1],
            'ah0{line-height:1.5}\n.',
            [1],
            'ahz .',
            [1],
            'ah1{color:#ffea98;padding-right:',
            [0, 8],
            '}\n.',
            [1],
            'ahz .',
            [1],
            'ah2{color:#2ef4ff}\n.',
            [1],
            'ahz ::-webkit-scrollbar{color:transparent;display:none;height:0;width:0}\n.',
            [1],
            'ah3{background:rgba(0,0,0,.3);border-radius:',
            [0, 40],
            ';bottom:',
            [0, 80],
            ';color:#fff;font-size:',
            [0, 32],
            ';height:',
            [0, 80],
            ';left:',
            [0, 24],
            ';line-height:',
            [0, 80],
            ';opacity:.6;padding-left:',
            [0, 24],
            ';position:absolute;width:',
            [0, 494],
            ';z-index:2}\n.',
            [1],
            'ah4{bottom:0;height:',
            [0, 100],
            ';overflow:visible;position:fixed;transform:translateY(',
            [0, 100],
            ');transition:all .3s linear}\n.',
            [1],
            'ah4,.',
            [1],
            'ah5{background:#d0d3da;left:0;right:0;z-index:100}\n.',
            [1],
            'ah5{height:50vh;top:',
            [0, 100],
            '}\n.',
            [1],
            'ah5,.',
            [1],
            'ah6{position:absolute}\n.',
            [1],
            'ah6{background:#fff;color:#151516;font-size:',
            [0, 32],
            ';height:',
            [0, 100],
            ';left:0;line-height:',
            [0, 32],
            ';padding:0 ',
            [0, 24],
            ';right:0;top:0;z-index:100}\n.',
            [1],
            'xb{color:#969696}\n.',
            [1],
            'ah7{bottom:0;left:0;position:absolute;right:0;top:0;transition:transform .41s;z-index:2}\n.',
            [1],
            'ah7.',
            [1],
            'ah8{z-index:4}\n.',
            [1],
            'ah7 .',
            [1],
            'v1{animation:good-fade-out 3.5s forwards;background:hsla(0,0%,100%,.96);border-radius:',
            [0, 8],
            ';height:',
            [0, 112],
            ';padding-right:',
            [0, 16],
            '}\n.',
            [1],
            'ah7 .',
            [1],
            'ah9,.',
            [1],
            'ah7 .',
            [1],
            'v1{align-items:center;bottom:',
            [0, 580],
            ';display:flex;left:',
            [0, 24],
            ';position:absolute}\n.',
            [1],
            'ah7 .',
            [1],
            'ah9{animation:good-fade-out-1 2s forwards;background:rgba(0,0,0,.3);border-radius:',
            [0, 30],
            ';color:#fff;font-size:',
            [0, 28],
            ';font-weight:700;height:',
            [0, 56],
            ';line-height:',
            [0, 28],
            ';padding:',
            [0, 16],
            ' ',
            [0, 14],
            '}\n.',
            [1],
            'ah_{border-radius:',
            [0, 4],
            ';height:',
            [0, 96],
            ';margin:0 ',
            [0, 12],
            ' 0 ',
            [0, 8],
            ';width:',
            [0, 96],
            '}\n.',
            [1],
            'ah9 .',
            [1],
            'ah1{color:#ffea98}\n.',
            [1],
            'ah7 .',
            [1],
            'ah-{display:flex;flex-direction:column;justify-content:center}\n.',
            [1],
            'ah7 .',
            [1],
            'aia{display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 32],
            ';line-height:',
            [0, 32],
            '}\n.',
            [1],
            'ah7 .',
            [1],
            'd0{color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'ah7 .',
            [1],
            'aib{background-color:#e02e24;border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 26],
            ';height:',
            [0, 56],
            ';margin-left:',
            [0, 12],
            ';width:',
            [0, 110],
            '}\n.',
            [1],
            'ah7 .',
            [1],
            'aib,.',
            [1],
            'b-{align-items:center;display:flex;justify-content:center;padding:0}\n.',
            [1],
            'b-{background-color:#fff;border-radius:',
            [0, 16],
            ';color:#151516;font-size:',
            [0, 22],
            ';height:',
            [0, 30],
            ';margin:0;width:',
            [0, 90],
            '}\n.',
            [1],
            'ah7 .',
            [1],
            'aic{align-items:center;background:rgba(254,115,45,.9);border-radius:',
            [0, 4],
            ' 0 ',
            [0, 12],
            ';color:#fff;display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 40],
            ';justify-content:center;left:',
            [0, 8],
            ';line-height:',
            [0, 24],
            ';min-width:',
            [0, 40],
            ';padding:',
            [0, 6],
            ';position:absolute;top:',
            [0, 8],
            '}\n@keyframes good-fade-out{0%{transform:translateX(-140%)}\n15%{transform:translateX(0)}\n85%{opacity:1}\n100%{opacity:0}\n}@keyframes good-fade-out-1{0%{transform:translateX(-140%)}\n25%{transform:translateX(0)}\n85%{opacity:1}\n100%{opacity:0}\n}.',
            [1],
            'ah7.',
            [1],
            'h4{visibility:visible}\n.',
            [1],
            'aid{height:',
            [0, 100],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 80],
            '}\n.',
            [1],
            'aie{height:',
            [0, 96],
            ';margin:0 ',
            [0, 12],
            ';position:relative}\n.',
            [1],
            'aif{color:#151516;font-size:',
            [0, 32],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 10],
            '}\n.',
            [1],
            'aig{font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';margin-top:',
            [0, 4],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'item.',
            [1],
            '__order{line-height:1.5;padding:',
            [0, 8],
            ' ',
            [0, 16],
            '}\n.',
            [1],
            'item.',
            [1],
            '__share{align-items:center;display:flex;flex-wrap:wrap;justify-content:flex-start;line-height:',
            [0, 36],
            '}\n.',
            [1],
            'aih{color:#ffea98;padding-right:',
            [0, 10],
            '}\n.',
            [1],
            'aih,.',
            [1],
            'aii{line-height:',
            [0, 36],
            '}\n.',
            [1],
            'aii{align-items:center;background-color:#fff;border-radius:',
            [0, 16],
            ';color:#151516;display:inline-flex;font-size:',
            [0, 22],
            ';height:',
            [0, 30],
            ';justify-content:center;text-align:center;width:',
            [0, 90],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/$/dl.wxss:1:590)',
        {
            path: './packageA/$/dl.wxss'
        }
    );
    __wxAppCode__['packageA/$/dm.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'an{height:100%;position:absolute;transition:opacity .5s ease-out;width:100%;z-index:1}\n.',
            [1],
            'aij,.',
            [1],
            'aim{transform:translate(0,',
            [0, 48],
            ')}\n.',
            [1],
            'aim{height:',
            [0, 620],
            '!important}\n'
        ],
        undefined,
        {
            path: './packageA/$/dm.wxss'
        }
    );
    __wxAppCode__['packageA/$/dr.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'akq{align-items:center;background-size:contain;display:flex;flex-direction:column;height:',
            [0, 220],
            ';justify-content:flex-start;padding:',
            [0, 16],
            ';text-align:center;white-space:nowrap;width:',
            [0, 168],
            '}\n.',
            [1],
            'akq wx-v,.',
            [1],
            'akq wx-view{overflow:hidden;width:',
            [0, 142],
            '}\n.',
            [1],
            'akq .',
            [1],
            '__notice-title-0,.',
            [1],
            'akq .',
            [1],
            '__notice-title-1,.',
            [1],
            'akq .',
            [1],
            '__notice-title-2{color:#fff;font-size:',
            [0, 24],
            ';line-height:',
            [0, 24],
            ';margin-top:',
            [0, 18],
            '}\n.',
            [1],
            'akq .',
            [1],
            '__notice-title-1,.',
            [1],
            'akq .',
            [1],
            '__notice-title-2{margin-top:',
            [0, 2],
            '}\n.',
            [1],
            'akq .',
            [1],
            '__notice-line1-0,.',
            [1],
            'akq .',
            [1],
            '__notice-line1-1{color:#fe7544;font-size:',
            [0, 18],
            ';line-height:',
            [0, 18],
            ';margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'akq .',
            [1],
            '__notice-line1-1{color:#58595b;margin-top:',
            [0, 36],
            '}\n.',
            [1],
            'akq .',
            [1],
            '__notice-line2-0,.',
            [1],
            'akq .',
            [1],
            '__notice-line2-1{color:#fe7544;font-size:',
            [0, 22],
            ';font-weight:500;line-height:',
            [0, 22],
            ';margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'akq .',
            [1],
            '__notice-line3-0,.',
            [1],
            'akq .',
            [1],
            '__notice-line3-1{color:#fe7544;font-size:',
            [0, 18],
            ';line-height:',
            [0, 18],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'akq .',
            [1],
            '__notice-line3-1{color:#58595b}\n.',
            [1],
            'akq .',
            [1],
            '__notice-line4-0,.',
            [1],
            'akq .',
            [1],
            '__notice-line4-1{color:#fe7544;font-size:',
            [0, 22],
            ';font-weight:500;line-height:',
            [0, 22],
            ';margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'akq .',
            [1],
            '__notice-line1-2,.',
            [1],
            'akq .',
            [1],
            '__notice-line2-2,.',
            [1],
            'akq .',
            [1],
            '__notice-line3-2,.',
            [1],
            'akq .',
            [1],
            '__notice-line4-2{color:#58595b;font-size:',
            [0, 20],
            ';font-weight:400;line-height:',
            [0, 28],
            ';text-align:left}\n.',
            [1],
            'akq .',
            [1],
            '__notice-line1-2{margin-top:',
            [0, 36],
            '}\n.',
            [1],
            'akq .',
            [1],
            '__notice-title-3{color:#07c160;font-size:',
            [0, 24],
            ';font-weight:500;line-height:',
            [0, 24],
            ';margin-top:',
            [0, 18],
            ';text-align:center}\n.',
            [1],
            'akq .',
            [1],
            '__notice-line1-3,.',
            [1],
            'akq .',
            [1],
            '__notice-line2-3,.',
            [1],
            'akq .',
            [1],
            '__notice-line3-3,.',
            [1],
            'akq .',
            [1],
            '__notice-line4-3{color:#58595b;font-size:',
            [0, 20],
            ';font-weight:400;line-height:',
            [0, 28],
            ';text-align:left}\n.',
            [1],
            'akq .',
            [1],
            '__notice-line1-3{margin-top:',
            [0, 10],
            '}\n.',
            [1],
            'akq .',
            [1],
            '__notice-title-4{color:#f05f29;font-size:',
            [0, 22],
            ';font-weight:500;line-height:',
            [0, 22],
            ';margin-top:',
            [0, 6],
            ';text-align:center}\n.',
            [1],
            'akq .',
            [1],
            '__notice-line1-4,.',
            [1],
            'akq .',
            [1],
            '__notice-line2-4,.',
            [1],
            'akq .',
            [1],
            '__notice-line3-4,.',
            [1],
            'akq .',
            [1],
            '__notice-line4-4{color:#f05f29;font-size:',
            [0, 18],
            ';font-weight:400;line-height:',
            [0, 26],
            ';text-align:center}\n.',
            [1],
            'akq .',
            [1],
            '__notice-line1-4{margin-top:',
            [0, 18],
            '}\n.',
            [1],
            'akq .',
            [1],
            '__notice-title-5{color:#ffe1a3;font-size:',
            [0, 24],
            ';font-weight:500;line-height:',
            [0, 24],
            ';margin-top:',
            [0, 2],
            ';text-align:center}\n.',
            [1],
            'akq .',
            [1],
            '__notice-line1-5,.',
            [1],
            'akq .',
            [1],
            '__notice-line2-5,.',
            [1],
            'akq .',
            [1],
            '__notice-line3-5,.',
            [1],
            'akq .',
            [1],
            '__notice-line4-5{color:#fff;font-size:',
            [0, 20],
            ';font-weight:400;line-height:',
            [0, 32],
            ';text-align:center}\n.',
            [1],
            'akq .',
            [1],
            '__notice-line1-5{margin-top:',
            [0, 30],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/$/dr.wxss:1:194)',
        {
            path: './packageA/$/dr.wxss'
        }
    );
    __wxAppCode__['packageA/$/dv.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ao8{width:100vw}\n.',
            [1],
            'ao8 .',
            [1],
            'ao9{background-color:#fff;height:',
            [0, 80],
            ';width:100%}\n.',
            [1],
            'ao8 .',
            [1],
            'ao9 .',
            [1],
            'ao-,.',
            [1],
            'ao8 .',
            [1],
            'ao9 .',
            [1],
            'ao_{align-items:center;display:flex;height:',
            [0, 80],
            ';justify-content:center}\n.',
            [1],
            'ao8 .',
            [1],
            'ao9 .',
            [1],
            'apa{align-items:center;display:flex;font-size:',
            [0, 32],
            ';font-weight:700;height:',
            [0, 80],
            ';padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'ao8 .',
            [1],
            'ao9 .',
            [1],
            'ao_ wx-image{height:',
            [0, 32],
            ';margin-right:',
            [0, 10],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'ao8 .',
            [1],
            'ao9 .',
            [1],
            'ao_ .',
            [1],
            'apb{color:#151516}\n.',
            [1],
            'ao8 .',
            [1],
            'ao9 .',
            [1],
            'ao_ .',
            [1],
            'apb,.',
            [1],
            'ao8 .',
            [1],
            'ao9 .',
            [1],
            'ao_ .',
            [1],
            'ik{font-size:calc(',
            [0, 28],
            ' * var(--ktt-font-scale, 1))}\n.',
            [1],
            'ao8 .',
            [1],
            'ao9 .',
            [1],
            'ao_ .',
            [1],
            'ik{color:#07c160;font-weight:500}\n.',
            [1],
            'ao8 .',
            [1],
            'ao9 .',
            [1],
            'ao- .',
            [1],
            'apc{align-items:center;display:flex;margin-right:',
            [0, 8],
            '}\n.',
            [1],
            'ao8 .',
            [1],
            'ao9 .',
            [1],
            'ao- .',
            [1],
            'apc wx-image{border-radius:50%;height:',
            [0, 44],
            ';margin-left:',
            [0, -22],
            ';width:',
            [0, 44],
            '}\n.',
            [1],
            'ao8 .',
            [1],
            'ao9 .',
            [1],
            'ao- .',
            [1],
            'd4{max-width:',
            [0, 500],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'ao8 .',
            [1],
            'ao9 .',
            [1],
            'ao- .',
            [1],
            'd4,.',
            [1],
            'ao8 .',
            [1],
            'ao9 .',
            [1],
            'apd{font-size:calc(',
            [0, 28],
            ' * var(--ktt-font-scale, 1))}\n.',
            [1],
            'ao8 .',
            [1],
            'ao9 .',
            [1],
            'apd{color:#ff6722;font-weight:600}\n.',
            [1],
            'fo{background:#fff;border-bottom:1px solid rgba(0,0,0,.03);border-radius:',
            [0, 24],
            ' ',
            [0, 24],
            ' 0 0;overflow:hidden;padding-right:',
            [0, 32],
            ';position:relative;width:100vw}\n.',
            [1],
            'fo,.',
            [1],
            'fo .',
            [1],
            'bq{align-items:center;display:flex;height:',
            [0, 80],
            '}\n.',
            [1],
            'fo .',
            [1],
            'bq{margin-right:',
            [0, 24],
            ';position:absolute;right:0;top:0}\n.',
            [1],
            'fo .',
            [1],
            'bq wx-image{height:',
            [0, 32],
            ';width:',
            [0, 32],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/$/dv.wxss:1:1179)',
        {
            path: './packageA/$/dv.wxss'
        }
    );
    __wxAppCode__['packageA/$/ec.wxss'] = setCssToHead([], undefined, {
        path: './packageA/$/ec.wxss'
    });
    __wxAppCode__['packageA/$/ef.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'av1{color:#58595b}\n.',
            [1],
            'av2{background-color:#fff}\n.',
            [1],
            'av2.',
            [1],
            'av3 .',
            [1],
            'av4{height:calc(80vh - ',
            [0, 108],
            ' - ',
            [0, 140],
            ' - constant(safe-area-inset-bottom));height:calc(80vh - ',
            [0, 108],
            ' - ',
            [0, 140],
            ' - env(safe-area-inset-bottom))}\n.',
            [1],
            'av2.',
            [1],
            'av3 .',
            [1],
            'av4.',
            [1],
            'av5{height:calc(80vh - ',
            [0, 108],
            ' - ',
            [0, 140],
            ' - ',
            [0, 80],
            ' - constant(safe-area-inset-bottom));height:calc(80vh - ',
            [0, 108],
            ' - ',
            [0, 140],
            ' - ',
            [0, 80],
            ' - env(safe-area-inset-bottom))}\n.',
            [1],
            'av2.',
            [1],
            'av3 .',
            [1],
            'av6,.',
            [1],
            'av2.',
            [1],
            'av3 .',
            [1],
            'av6.',
            [1],
            'av5{height:calc(80vh - ',
            [0, 108],
            ' - ',
            [0, 140],
            ' + 1px - constant(safe-area-inset-bottom));height:calc(80vh - ',
            [0, 108],
            ' - ',
            [0, 140],
            ' + 1px - env(safe-area-inset-bottom))}\n.',
            [1],
            'av2 .',
            [1],
            'av7{padding:0}\n.',
            [1],
            'av2 .',
            [1],
            'av8{padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'av2 .',
            [1],
            'fo{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 108],
            ';justify-content:space-between;position:relative}\n.',
            [1],
            'av2 .',
            [1],
            'fo .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:500;line-height:',
            [0, 44],
            ';padding:0 ',
            [0, 32],
            ';text-align:left}\n.',
            [1],
            'av2 .',
            [1],
            'fo .',
            [1],
            'right{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 22],
            ';line-height:',
            [0, 24],
            '}\n.',
            [1],
            'av2 .',
            [1],
            'fo .',
            [1],
            'right .',
            [1],
            'av9{align-items:center;display:flex;flex-direction:column;margin-left:',
            [0, 15],
            ';margin-right:',
            [0, 32],
            '}\n.',
            [1],
            'av2 .',
            [1],
            'fo .',
            [1],
            'right .',
            [1],
            'gp{height:',
            [0, 36],
            ';margin-bottom:',
            [0, 8],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'av2 .',
            [1],
            'fo .',
            [1],
            'right .',
            [1],
            'g0,.',
            [1],
            'av2 .',
            [1],
            'fo .',
            [1],
            'right .',
            [1],
            'gp{background-repeat:no-repeat;background-size:contain}\n.',
            [1],
            'av2 .',
            [1],
            'fo .',
            [1],
            'right .',
            [1],
            'g0{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4530.png.slim.png");height:',
            [0, 48],
            ';margin:',
            [0, 30],
            ' ',
            [0, 18],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'av2 .',
            [1],
            'fo .',
            [1],
            'right .',
            [1],
            'ch{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/e88b.png.slim.png")}\n.',
            [1],
            'av2 .',
            [1],
            'fo .',
            [1],
            'right .',
            [1],
            'av_{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/3ba3.png.slim.png")}\n.',
            [1],
            'av2 .',
            [1],
            'fo .',
            [1],
            'h6{margin-left:',
            [0, -32],
            '}\n.',
            [1],
            'av2 .',
            [1],
            'av-{padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'av2 .',
            [1],
            'awa{background-color:#f5f5f5;height:',
            [0, 24],
            '}\n.',
            [1],
            'av2 .',
            [1],
            'z2{border-bottom:1px solid rgba(0,0,0,.03);box-sizing:border-box;padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'av2 .',
            [1],
            'av4{height:70vh;height:calc(80vh - ',
            [0, 108],
            ' - constant(safe-area-inset-bottom));height:calc(80vh - ',
            [0, 108],
            ' - env(safe-area-inset-bottom));width:100%}\n.',
            [1],
            'av2 .',
            [1],
            'av4.',
            [1],
            'av5{height:calc(80vh - ',
            [0, 108],
            ' - ',
            [0, 80],
            ' - constant(safe-area-inset-bottom));height:calc(80vh - ',
            [0, 108],
            ' - ',
            [0, 80],
            ' - env(safe-area-inset-bottom))}\n.',
            [1],
            'av2 .',
            [1],
            'av6{height:70vh;width:100%}\n.',
            [1],
            'av2 .',
            [1],
            'av6,.',
            [1],
            'av2 .',
            [1],
            'av6.',
            [1],
            'av5{height:calc(80vh - ',
            [0, 108],
            ' + 1px - constant(safe-area-inset-bottom));height:calc(80vh - ',
            [0, 108],
            ' + 1px - env(safe-area-inset-bottom))}\n.',
            [1],
            'av2 .',
            [1],
            'w_{background:#fff;z-index:3}\n.',
            [1],
            'av2 .',
            [1],
            'awb{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 24],
            '}\n.',
            [1],
            'av2 .',
            [1],
            'awb .',
            [1],
            'hk{align-items:center;background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center}\n.',
            [1],
            'av2 .',
            [1],
            'awc{background-color:#f5f5f5}\n.',
            [1],
            'av2 .',
            [1],
            'awd{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;height:',
            [0, 74],
            ';justify-content:space-between;margin:',
            [0, 24],
            ' ',
            [0, 32],
            ' 0;padding:0 ',
            [0, 16],
            '}\n.',
            [1],
            'av2 .',
            [1],
            'awd,.',
            [1],
            'av2 .',
            [1],
            'awd .',
            [1],
            'awe{align-items:center;display:flex;font-size:',
            [0, 26],
            '}\n.',
            [1],
            'av2 .',
            [1],
            'awd .',
            [1],
            'awe{color:#9c9c9c}\n.',
            [1],
            'av2 .',
            [1],
            'awd .',
            [1],
            'awe::after{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/949b.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 26],
            ';width:',
            [0, 26],
            '}\n.',
            [1],
            'av2 .',
            [1],
            'ek{align-items:center;background-color:#fff;color:#151516;display:flex;font-size:',
            [0, 32],
            ';justify-content:space-between;line-height:1;margin-top:',
            [0, 24],
            ';padding:',
            [0, 24],
            ' ',
            [0, 32],
            ';position:-webkit-sticky;position:sticky;top:-1px;z-index:3}\n.',
            [1],
            'av2 .',
            [1],
            'ek:first-child{margin-top:0}\n.',
            [1],
            'av2 .',
            [1],
            'ek .',
            [1],
            't{flex:1;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 100],
            ';word-break:break-all}\n.',
            [1],
            'av2 .',
            [1],
            'ek .',
            [1],
            'awe{align-items:center;color:#9c9c9c;display:flex;flex-shrink:0;font-size:',
            [0, 26],
            ';margin-left:',
            [0, 40],
            '}\n.',
            [1],
            'av2 .',
            [1],
            'ek .',
            [1],
            'awe::after{background-image:url(https://promotion.pddpic.com/promo/ktt/wx/949b.png.slim.png);background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 26],
            ';width:',
            [0, 26],
            '}\n.',
            [1],
            'av2 .',
            [1],
            'abd{background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'av2 .',
            [1],
            'abd .',
            [1],
            'z2:first-child{padding-top:0}\n.',
            [1],
            'av2 .',
            [1],
            'abd .',
            [1],
            'z2:last-child{border-bottom:none}\n.',
            [1],
            'av2 .',
            [1],
            'awf{background-color:#fff9e4;color:#ff6722;font-size:',
            [0, 26],
            ';padding:',
            [0, 18],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'awg{color:#58595b;font-size:',
            [0, 32],
            ';font-weight:400}\n'
        ],
        undefined,
        {
            path: './packageA/$/ef.wxss'
        }
    );
    __wxAppCode__['packageA/$/ei.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ax4{background-color:#000;height:100vh;left:0;position:fixed;top:0;width:100vw;z-index:10001}\n.',
            [1],
            'ax4 .',
            [1],
            'sku-header{align-items:center;color:#fff;display:flex;font-size:',
            [0, 30],
            ';justify-content:center;left:0;line-height:1;position:absolute;width:100%;z-index:99}\n.',
            [1],
            'ax4 .',
            [1],
            'ax5{height:100vh;padding-top:',
            [0, 418],
            ';width:100%}\n.',
            [1],
            'ax4 .',
            [1],
            'ax5 .',
            [1],
            'ax6{height:',
            [0, 750],
            ';width:',
            [0, 750],
            '}\n.',
            [1],
            'ax4 .',
            [1],
            'ax5 .',
            [1],
            'ax7{justify-content:center;margin-top:',
            [0, 48],
            '}\n.',
            [1],
            'ax4 .',
            [1],
            'ax5 .',
            [1],
            'ax7,.',
            [1],
            'ax4 .',
            [1],
            'ax5 .',
            [1],
            'ax8{align-items:center;display:flex}\n.',
            [1],
            'ax4 .',
            [1],
            'ax5 .',
            [1],
            'ax8{border:1px solid #fff;border-radius:',
            [0, 16],
            ';padding:',
            [0, 10],
            ' ',
            [0, 20],
            '}\n.',
            [1],
            'ax4 .',
            [1],
            'ax5 .',
            [1],
            'ax8 .',
            [1],
            'ax9{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/f49b.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 42],
            ';margin-right:',
            [0, 4],
            ';width:',
            [0, 42],
            '}\n.',
            [1],
            'ax4 .',
            [1],
            'ax5 .',
            [1],
            'ax8 .',
            [1],
            'ax_{color:#fff;font-size:',
            [0, 26],
            ';line-height:',
            [0, 38],
            ';max-width:',
            [0, 336],
            ';word-break:break-all}\n.',
            [1],
            'ax4 .',
            [1],
            'ax5 .',
            [1],
            'ep{align-items:baseline;color:#fff;display:flex;font-family:ktt-number;font-size:',
            [0, 42],
            ';justify-content:center;line-height:1;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'ax4 .',
            [1],
            'ax5 .',
            [1],
            'ep wx-text{font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'ax4 .',
            [1],
            'ax5 .',
            [1],
            'ax-{color:#fff;font-size:',
            [0, 26],
            ';line-height:',
            [0, 38],
            ';margin-top:',
            [0, 58],
            ';text-align:center}\n.',
            [1],
            'ax4 .',
            [1],
            'aya{background:#fff;bottom:0;position:absolute;width:100%}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/$/ei.wxss:1:1036)',
        {
            path: './packageA/$/ei.wxss'
        }
    );
    __wxAppCode__['packageA/$/ej.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'k3{background-color:rgba(0,0,0,.6);height:100vh;left:0;position:fixed;top:0;transition:all .2s ease-in-out;width:100vw;z-index:9996}\n.',
            [1],
            'k3.',
            [1],
            'afp{transition:all .4s ease-in-out}\n.',
            [1],
            'ayb.',
            [1],
            'gc .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/adc9.png.slim.png")!important}\n.',
            [1],
            'ayb.',
            [1],
            'gc .',
            [1],
            'gp.',
            [1],
            'aan{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/8202.png.slim.png")!important}\n.',
            [1],
            'ayc.',
            [1],
            'gc .',
            [1],
            'ayd{background-color:#d7caff!important}\n.',
            [1],
            'ayc{background-color:#fff;border-radius:',
            [0, 24],
            ' ',
            [0, 24],
            ' 0 0;bottom:0;left:0;position:fixed;transform:translateY(200%);transition:transform .2s ease-in-out;width:100%;z-index:9997}\n.',
            [1],
            'ayc .',
            [1],
            'aye{align-items:center;background:#fff9e4;color:#ff6722;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 70],
            ';line-height:1;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'aye .',
            [1],
            'ayf{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/998e.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 28],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'aye .',
            [1],
            'left{flex-grow:1}\n.',
            [1],
            'ayc .',
            [1],
            'aye .',
            [1],
            'ayg{align-items:center;border:1px solid rgba(0,0,0,.24);border-radius:',
            [0, 4],
            ';color:#58595b;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 42],
            ';justify-content:center;line-height:1;width:',
            [0, 76],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'ayh{background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 44],
            ';position:absolute;right:',
            [0, 32],
            ';top:',
            [0, 32],
            ';width:',
            [0, 44],
            ';z-index:12}\n.',
            [1],
            'ayc .',
            [1],
            'ayh.',
            [1],
            'gc{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/1ed5.png.slim.png")}\n.',
            [1],
            'ayc .',
            [1],
            'ayh{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/47f2.png.slim.png")}\n.',
            [1],
            'ayc .',
            [1],
            'scroll-container{max-height:calc(70vh - ',
            [0, 80],
            ');max-height:calc(70vh - ',
            [0, 186],
            ' - constant(safe-area-inset-bottom));max-height:calc(70vh - ',
            [0, 186],
            ' - env(safe-area-inset-bottom));min-height:50vh;min-height:calc(50vh - ',
            [0, 106],
            ' - constant(safe-area-inset-bottom));min-height:calc(50vh - ',
            [0, 106],
            ' - env(safe-area-inset-bottom))}\n.',
            [1],
            'ayc .',
            [1],
            'scroll-container.',
            [1],
            'ayk{max-height:calc(80vh - ',
            [0, 106],
            ' - constant(safe-area-inset-bottom));max-height:calc(80vh - ',
            [0, 106],
            ' - env(safe-area-inset-bottom))}\n.',
            [1],
            'ayc .',
            [1],
            'l-{height:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'ayc wx-button{background-color:initial}\n.',
            [1],
            'ayc wx-button,.',
            [1],
            'ayc wx-button::after{border:none;border-radius:0}\n.',
            [1],
            'ayc wx-button.',
            [1],
            'b{opacity:.5}\n.',
            [1],
            'ayc wx-button.',
            [1],
            'b.',
            [1],
            'gp{opacity:.2}\n.',
            [1],
            'ayc.',
            [1],
            'afp{transition:all .4s ease-in-out}\n.',
            [1],
            'ayc.',
            [1],
            'h4{transform:translateY(0)}\n.',
            [1],
            'ayc .',
            [1],
            'sku-header{min-height:',
            [0, 232],
            ';position:-webkit-sticky;position:sticky;top:0;z-index:11}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header{background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);border-radius:',
            [0, 24],
            ' ',
            [0, 24],
            ' 0 0;display:flex;padding:',
            [0, 32],
            ';position:relative;width:100%}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'goods-name-ctn{width:',
            [0, 490],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header.',
            [1],
            'ayo .',
            [1],
            'ax6,.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header.',
            [1],
            'ayo .',
            [1],
            'ax6 wx-image{height:',
            [0, 100],
            ';width:',
            [0, 100],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header.',
            [1],
            'ayo .',
            [1],
            'ayp{max-width:',
            [0, 350],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'ax6{flex:none;margin-right:',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'ax6,.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'ax6 wx-image{border-radius:',
            [0, 8],
            ';height:',
            [0, 184],
            ';overflow:hidden;transition:all .3s ease-in-out;width:',
            [0, 184],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'ax6 wx-image{background-color:#fff;display:block}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm{flex-grow:1}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'goods-name-ctn{color:#151516;font-size:calc(',
            [0, 30],
            ' * var(--ktt-font-scale, 1));line-height:calc(',
            [0, 40],
            ' * var(--ktt-font-scale, 1));margin-bottom:',
            [0, 6],
            ';max-height:calc(',
            [0, 80],
            ' * var(--ktt-font-scale, 1));max-width:',
            [0, 452],
            ';overflow:hidden;transition:all .2s ease-in-out}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'goods-name-ctn.',
            [1],
            'ayo{height:0!important;opacity:0}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'goods-name-ctn.',
            [1],
            'ayq{max-width:',
            [0, 430],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'goods-name-ctn .',
            [1],
            'ayr{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/ea44.png.slim.png");background-position:50%}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'goods-name-ctn .',
            [1],
            'ayr,.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'goods-name-ctn .',
            [1],
            'ays{background-repeat:no-repeat;background-size:cover;display:inline-block;height:',
            [0, 32],
            ';margin-right:',
            [0, 8],
            ';position:relative;top:',
            [0, 6],
            ';width:',
            [0, 88],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'goods-name-ctn .',
            [1],
            'ays{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5c41.png.slim.png")}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'goods-name-ctn .',
            [1],
            'ayt{align-items:center;background:rgba(255,103,34,.1);border-radius:',
            [0, 4],
            ';color:#ff6722;display:inline-flex;font-size:',
            [0, 24],
            ';height:',
            [0, 32],
            ';line-height:',
            [0, 24],
            ';padding:0 ',
            [0, 8],
            ';transform:translateY(',
            [0, -2],
            ')}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'ayu{align-content:space-between;align-items:center;background:transparent;color:#ff6722;display:flex;flex-direction:row;flex-wrap:wrap;justify-content:flex-start}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'ayu .',
            [1],
            'ayw{align-items:flex-end;display:flex;flex-direction:row;height:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';margin-right:',
            [0, 8],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'ayu .',
            [1],
            'ayw .',
            [1],
            'ayx{font-size:',
            [0, 24],
            ';font-weight:700;line-height:',
            [0, 24],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'ayu .',
            [1],
            'ayw .',
            [1],
            'ayy{font-size:',
            [0, 36],
            ';font-weight:700;line-height:',
            [0, 30],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'ayu .',
            [1],
            'ay0{align-items:center;border:',
            [0, 2],
            ' solid rgba(255,103,34,.5);border-radius:',
            [0, 4],
            ';color:#ff722c;display:flex;font-size:',
            [0, 22],
            ';height:',
            [0, 34],
            ';justify-content:center;padding:0 ',
            [0, 4],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'ay1{align-items:center;color:#ff6722;display:flex;flex-wrap:wrap;font-family:ktt-number;font-size:calc(',
            [0, 36],
            ' * var(--ktt-font-scale, 1));line-height:calc(',
            [0, 28],
            ' * var(--ktt-font-scale, 1))}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'ay1.',
            [1],
            'ay2{max-width:',
            [0, 360],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'ay1 .',
            [1],
            'ay3{font-size:',
            [0, 24],
            ';font-weight:700;margin:',
            [0, 8],
            ' ',
            [0, 8],
            ' 0 0}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'ay1 .',
            [1],
            'ay4{font-size:',
            [0, 28],
            ';font-weight:700}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'ay1 .',
            [1],
            'ep{margin:',
            [0, 8],
            ' ',
            [0, 8],
            ' 0 0}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'ay1 .',
            [1],
            'ay5{align-items:center;border:1px solid rgba(255,103,34,.4);border-radius:',
            [0, 8],
            ';color:#ff6722;display:flex;flex-wrap:wrap;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 8],
            ';overflow:hidden;padding:',
            [0, 6],
            ' ',
            [0, 8],
            ';position:relative;text-overflow:ellipsis;top:-1px;word-break:break-all}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'agp{color:#9c9c9c;font-size:',
            [0, 26],
            ';height:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 12],
            ';overflow:hidden;transition:all .2s ease-in-out}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'agp.',
            [1],
            'ayo{height:0;margin-top:0;opacity:0}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'ay6{line-height:',
            [0, 46],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'ayp{color:#151516;font-size:calc(',
            [0, 26],
            ' * var(--ktt-font-scale, 1));line-height:calc(',
            [0, 32],
            ' * var(--ktt-font-scale, 1));margin-top:',
            [0, 16],
            ';max-height:calc(',
            [0, 64],
            ' * var(--ktt-font-scale, 1));min-height:calc(',
            [0, 40],
            ' * var(--ktt-font-scale, 1));overflow:hidden}\n.',
            [1],
            'ayc .',
            [1],
            'sku-selector-header .',
            [1],
            'awm .',
            [1],
            'ayp.',
            [1],
            'ay7{height:calc(',
            [0, 32],
            ' * var(--ktt-font-scale, 1))}\n.',
            [1],
            'ayc .',
            [1],
            'ay8{border-bottom:',
            [0, 2],
            ' solid rgba(0,0,0,.03);display:flex;height:',
            [0, 132],
            ';padding:',
            [0, 32],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'ay8 .',
            [1],
            'ay9{margin-right:',
            [0, 16],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'ay8 .',
            [1],
            'ay9,.',
            [1],
            'ayc .',
            [1],
            'ay8 .',
            [1],
            'ay9 wx-image{border-radius:',
            [0, 8],
            ';height:',
            [0, 68],
            ';overflow:hidden;width:',
            [0, 68],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'ay8 .',
            [1],
            'ay9 wx-image{background-color:#fff;display:block}\n.',
            [1],
            'ayc .',
            [1],
            'ay8 .',
            [1],
            'ay_{display:flex;flex-direction:column;height:',
            [0, 68],
            ';justify-content:center}\n.',
            [1],
            'ayc .',
            [1],
            'ay8 .',
            [1],
            'ay_ .',
            [1],
            'ay-{align-items:center;display:flex;line-height:1}\n.',
            [1],
            'ayc .',
            [1],
            'ay8 .',
            [1],
            'ay_ .',
            [1],
            'ay- .',
            [1],
            'aa5{align-items:center;background:rgba(255,103,34,.12);border-radius:',
            [0, 4],
            ';color:#ff6722;display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 28],
            ';justify-content:center;margin-right:',
            [0, 8],
            ';width:',
            [0, 56],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'ay8 .',
            [1],
            'ay_ .',
            [1],
            'ay- .',
            [1],
            'aa6{color:#58595b;font-size:',
            [0, 26],
            ';max-width:',
            [0, 646],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'ayc .',
            [1],
            'ay8 .',
            [1],
            'ay_ .',
            [1],
            'aza{align-items:baseline;display:flex;line-height:1;margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'ay8 .',
            [1],
            'ay_ .',
            [1],
            'aza .',
            [1],
            'azb{color:#151516;font-size:',
            [0, 28],
            ';margin-right:',
            [0, 8],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'ay8 .',
            [1],
            'ay_ .',
            [1],
            'aza .',
            [1],
            'azc{color:#9c9c9c;font-size:',
            [0, 26],
            ';text-decoration:line-through}\n.',
            [1],
            'ayc .',
            [1],
            'azd{height:',
            [0, 120],
            ';opacity:0;pointer-events:none;position:absolute;right:',
            [0, 12],
            ';right:0;top:100%;transition:all .2s linear;width:100%}\n.',
            [1],
            'ayc .',
            [1],
            'azd .',
            [1],
            'aze,.',
            [1],
            'ayc .',
            [1],
            'azd .',
            [1],
            't{opacity:0}\n.',
            [1],
            'ayc .',
            [1],
            'azd.',
            [1],
            'azf{opacity:1;pointer-events:auto;top:',
            [0, 14],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'amount-selector-container{height:',
            [0, 120],
            ';opacity:1;position:-webkit-sticky;position:sticky;top:',
            [0, 20],
            ';transition:all .2s ease-in-out;z-index:10}\n.',
            [1],
            'ayc .',
            [1],
            'amount-selector-container.',
            [1],
            'azf{height:0;opacity:0}\n.',
            [1],
            'ayc .',
            [1],
            'amount-selector-container .',
            [1],
            'amount-observer{height:',
            [0, 200],
            ';left:0;opacity:0;pointer-events:none;position:absolute;top:',
            [0, 10],
            ';width:100%}\n.',
            [1],
            'ayc .',
            [1],
            'amount-selector-container,.',
            [1],
            'ayc .',
            [1],
            'azd{align-items:center;display:flex;justify-content:space-between;padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'ayc .',
            [1],
            'amount-selector-container .',
            [1],
            't,.',
            [1],
            'ayc .',
            [1],
            'azd .',
            [1],
            't{color:#151516;font-size:calc(',
            [0, 28],
            ' * var(--ktt-font-scale, 1))}\n.',
            [1],
            'ayc .',
            [1],
            'amount-selector-container .',
            [1],
            'right,.',
            [1],
            'ayc .',
            [1],
            'azd .',
            [1],
            'right{align-items:center;display:flex;justify-items:center;position:relative}\n.',
            [1],
            'ayc .',
            [1],
            'amount-selector-container .',
            [1],
            'right .',
            [1],
            'azg,.',
            [1],
            'ayc .',
            [1],
            'azd .',
            [1],
            'right .',
            [1],
            'azg{color:#9c9c9c;font-size:',
            [0, 28],
            ';margin:0 ',
            [0, 16],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'amount-selector-container .',
            [1],
            'aze,.',
            [1],
            'ayc .',
            [1],
            'azd .',
            [1],
            'aze{color:#58595b;font-size:',
            [0, 26],
            ';height:',
            [0, 40],
            ';line-height:',
            [0, 40],
            ';margin-right:',
            [0, 16],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'amount-selector-container .',
            [1],
            'ayb,.',
            [1],
            'ayc .',
            [1],
            'azd .',
            [1],
            'ayb{align-items:center;color:#151516;display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 40],
            ';justify-items:center;margin-right:',
            [0, -12],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'amount-selector-container .',
            [1],
            'ayb .',
            [1],
            'y5,.',
            [1],
            'ayc .',
            [1],
            'azd .',
            [1],
            'ayb .',
            [1],
            'y5{max-width:',
            [0, 100],
            ';min-width:',
            [0, 68],
            ';text-align:center}\n.',
            [1],
            'ayc .',
            [1],
            'amount-selector-container .',
            [1],
            'ayb .',
            [1],
            'gp,.',
            [1],
            'ayc .',
            [1],
            'azd .',
            [1],
            'ayb .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/bf76.png.slim.png");background-position:0;background-repeat:no-repeat;background-size:',
            [0, 48],
            ' ',
            [0, 44],
            ';height:',
            [0, 73],
            ';width:',
            [0, 60],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'amount-selector-container .',
            [1],
            'ayb .',
            [1],
            'gp.',
            [1],
            'aan,.',
            [1],
            'ayc .',
            [1],
            'azd .',
            [1],
            'ayb .',
            [1],
            'gp.',
            [1],
            'aan{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/d44f.png.slim.png");background-position:100%}\n.',
            [1],
            'ayc .',
            [1],
            'azh{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);border-top:1px solid rgba(0,0,0,.03);display:flex;padding:',
            [0, 32],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'azh .',
            [1],
            'azi{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/391a66.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'azh .',
            [1],
            'azj{color:#58595b;flex-grow:1;font-size:',
            [0, 28],
            ';line-height:1;margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'azh .',
            [1],
            'azj wx-text{color:#d6d6d6}\n.',
            [1],
            'ayc .',
            [1],
            'azh .',
            [1],
            'azk{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/a53a1b.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 28],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'q4{width:100%}\n.',
            [1],
            'ayc .',
            [1],
            'nj{border-top:1px solid rgba(0,0,0,.03);line-height:1;padding:',
            [0, 30],
            ' ',
            [0, 32],
            ' 0}\n.',
            [1],
            'ayc .',
            [1],
            'nj .',
            [1],
            'azl{color:#151516;justify-content:space-between}\n.',
            [1],
            'ayc .',
            [1],
            'nj .',
            [1],
            'azl,.',
            [1],
            'ayc .',
            [1],
            'nj .',
            [1],
            'azl .',
            [1],
            'als{align-items:center;display:flex;font-size:calc(',
            [0, 28],
            ' * var(--ktt-font-scale, 1))}\n.',
            [1],
            'ayc .',
            [1],
            'nj .',
            [1],
            'azl .',
            [1],
            'als{color:#9c9c9c;line-height:calc(',
            [0, 28],
            ' * var(--ktt-font-scale, 1))}\n.',
            [1],
            'ayc .',
            [1],
            'nj .',
            [1],
            'azl .',
            [1],
            'als .',
            [1],
            'azm{height:',
            [0, 28],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'nj .',
            [1],
            'azn{color:#58595b;font-size:calc(',
            [0, 28],
            ' * var(--ktt-font-scale, 1));line-height:calc(',
            [0, 38],
            ' * var(--ktt-font-scale, 1));margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'nj .',
            [1],
            'azn wx-text{word-break:break-all}\n.',
            [1],
            'ayc .',
            [1],
            'azo{height:',
            [0, 470],
            ';margin-top:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'ayc .',
            [1],
            'azp{padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'azq{margin-top:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'ayc .',
            [1],
            'footer-container{background:linear-gradient(180deg,hsla(0,0%,100%,0),hsla(0,0%,100%,.9) 31%,#fff);padding:',
            [0, 24],
            ';z-index:20}\n.',
            [1],
            'ayc .',
            [1],
            'footer-container.',
            [1],
            'az0{background:#fff;padding:0}\n.',
            [1],
            'ayc .',
            [1],
            'footer-container.',
            [1],
            'az0 .',
            [1],
            '_5{padding:0 ',
            [0, 24],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'footer-container .',
            [1],
            'lm{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';border-radius:',
            [0, 200],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 106],
            ';line-height:',
            [0, 106],
            ';text-align:center}\n.',
            [1],
            'ayc .',
            [1],
            'footer-container .',
            [1],
            'lm.',
            [1],
            'ayd{background-color:#b4eccf}\n.',
            [1],
            'ayc .',
            [1],
            'footer-container .',
            [1],
            'lm.',
            [1],
            'az0{border-radius:',
            [0, 0],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'footer-container .',
            [1],
            'lm.',
            [1],
            'az1{background:#84e0af}\n.',
            [1],
            'ayc .',
            [1],
            'footer-container .',
            [1],
            'lm.',
            [1],
            'az2{align-items:center;display:flex;flex-direction:column;justify-content:center}\n.',
            [1],
            'ayc .',
            [1],
            'footer-container .',
            [1],
            'lm.',
            [1],
            'az2 .',
            [1],
            'g5{font-family:ktt-number;font-size:',
            [0, 36],
            ';line-height:',
            [0, 36],
            ';margin-bottom:',
            [0, 8],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'footer-container .',
            [1],
            'lm.',
            [1],
            'az2 .',
            [1],
            'az3{font-size:',
            [0, 34],
            ';line-height:',
            [0, 34],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'footer-container .',
            [1],
            'az4{align-items:center;background-color:#fff;display:flex;justify-content:center;padding:0;width:100vw}\n.',
            [1],
            'ayc .',
            [1],
            'footer-container .',
            [1],
            'az4 .',
            [1],
            'az5{align-items:center;display:flex;flex-direction:column;width:',
            [0, 212],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'footer-container .',
            [1],
            'az4 .',
            [1],
            'az5 .',
            [1],
            'az6{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/994a.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 40],
            ';margin-bottom:',
            [0, 12],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'ayc .',
            [1],
            'footer-container .',
            [1],
            'az4 .',
            [1],
            'az5 .',
            [1],
            'az7{color:#58595b;font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'ayc .',
            [1],
            'footer-container .',
            [1],
            'az4 .',
            [1],
            'az8{align-items:center;background-color:var(--theme-color-green,#07c160);color:#fff;display:flex;flex-grow:1;font-size:',
            [0, 34],
            ';font-weight:700;height:',
            [0, 106],
            ';justify-content:center;line-height:1}\n.',
            [1],
            'ayc.',
            [1],
            'az9 .',
            [1],
            'az_{background-color:#fff;box-shadow:0 -1px 0 0 rgba(0,0,0,.03);padding-top:',
            [0, 24],
            '}\n.',
            [1],
            'ayc.',
            [1],
            'az9 .',
            [1],
            'az-{align-items:center;display:flex;font-size:',
            [0, 30],
            ';justify-content:space-between;line-height:1}\n.',
            [1],
            'ayc.',
            [1],
            'az9 .',
            [1],
            'az- .',
            [1],
            'a0a{align-items:center;border:1px solid #07c160;border-radius:',
            [0, 8],
            ';color:#07c160;display:flex;flex-direction:column;height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 340],
            '}\n.',
            [1],
            'ayc.',
            [1],
            'az9 .',
            [1],
            'az- .',
            [1],
            'abr{font-size:',
            [0, 24],
            ';line-height:',
            [0, 24],
            '}\n.',
            [1],
            'ayc.',
            [1],
            'az9 .',
            [1],
            'az- .',
            [1],
            'a0b{align-items:center;display:flex;font-size:',
            [0, 28],
            ';justify-content:center;margin-bottom:',
            [0, 6],
            '}\n.',
            [1],
            'ayc.',
            [1],
            'az9 .',
            [1],
            'az- .',
            [1],
            'a0c{font-size:',
            [0, 30],
            '}\n.',
            [1],
            'ayc.',
            [1],
            'az9 .',
            [1],
            'az- .',
            [1],
            'a0d{background-color:#07c160;color:#fff}\n.',
            [1],
            'a0f{position:relative;z-index:9998}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/$/ej.wxss:1:10686)',
        {
            path: './packageA/$/ej.wxss'
        }
    );
    __wxAppCode__['packageA/$/mh.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bs0{background:#fff;border-bottom:1px solid #f4f4f4;padding:0 ',
            [0, 32],
            ';vertical-align:middle;white-space:nowrap}\n.',
            [1],
            'tab-container{display:inline-block;padding:0 ',
            [0, 36],
            '}\n.',
            [1],
            'tab-item{color:#9c9c9c;font-family:PingFangSC-Medium,PingFangSC;font-size:',
            [0, 32],
            ';font-weight:500;height:',
            [0, 32],
            ';overflow:hidden;position:relative;word-break:break-all}\n.',
            [1],
            'bs1{padding-right:',
            [0, 85],
            '}\n.',
            [1],
            'tab-item.',
            [1],
            'bs2{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'tab-item.',
            [1],
            'bs2::after{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 2],
            ';bottom:',
            [0, 2],
            ';content:"";height:',
            [0, 4],
            ';left:0;width:100%}\n.',
            [1],
            'bs3,.',
            [1],
            'tab-item.',
            [1],
            'bs2::after{display:inline-block;position:absolute}\n.',
            [1],
            'bs3{align-items:center;background:#ff6722;border-radius:',
            [0, 200],
            ' ',
            [0, 200],
            ' ',
            [0, 200],
            ' 0;color:#fff;display:flex;font-size:',
            [0, 22],
            ';height:',
            [0, 30],
            ';justify-content:center;right:0;width:',
            [0, 80],
            '}\n::-webkit-scrollbar{color:transparent;height:0;width:0}\n.',
            [1],
            'bs4{display:inline-block;display:inline-flex;justify-content:center;padding:0 auto;width:',
            [0, 340],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/$/mh.wxss:1:790)',
        {
            path: './packageA/$/mh.wxss'
        }
    );
    __wxAppCode__['packageA/$/mq.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bv2{background:#fff;border-radius:',
            [0, 16],
            ';padding:',
            [0, 40],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'bv2 .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 46],
            ';text-align:center}\n.',
            [1],
            'bv2 .',
            [1],
            'dd{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 42],
            ';margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'bv2 .',
            [1],
            'dd:last-child{margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'bv2 .',
            [1],
            'dd wx-text{color:#151516;font-weight:700}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/$/mq.wxss:1:279)',
        {
            path: './packageA/$/mq.wxss'
        }
    );
    __wxAppCode__['packageA/$/mr.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bv3{background:#fff}\n.',
            [1],
            'bv3,.',
            [1],
            'bv4{width:100%}\n.',
            [1],
            'bv4{border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 32],
            '}\n.',
            [1],
            'bv4 .',
            [1],
            'bv5{color:#151516;font-size:',
            [0, 28],
            ';line-height:1}\n.',
            [1],
            'bv4 .',
            [1],
            'bv6{margin-top:',
            [0, 24],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'bv4 .',
            [1],
            'bv7{color:#58595b;font-size:',
            [0, 28],
            ';line-height:40rx;margin-top:',
            [0, 18],
            ';word-break:break-all}\n'
        ],
        undefined,
        {
            path: './packageA/$/mr.wxss'
        }
    );
    __wxAppCode__['packageA/$/ms.wxss'] = setCssToHead(
        [
            '.',
            [1],
            '_5{align-items:center;background:#fff;display:flex;flex-direction:row;justify-content:space-between;padding-top:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            '_5.',
            [1],
            '_4 .',
            [1],
            '_8,.',
            [1],
            '_5.',
            [1],
            '_4 .',
            [1],
            'bv8,.',
            [1],
            '_5.',
            [1],
            '_4 .',
            [1],
            'bv9{opacity:.6}\n.',
            [1],
            '_5 .',
            [1],
            '_8,.',
            [1],
            '_5 .',
            [1],
            'bv8{align-items:center;border-radius:',
            [0, 8],
            ';display:flex;flex-direction:column;font-size:',
            [0, 30],
            ';font-weight:400;justify-content:center;width:',
            [0, 340],
            '}\n.',
            [1],
            '_5 .',
            [1],
            'bv8{background:#fff;border:',
            [0, 2],
            ' solid #07c160;color:#07c160;height:',
            [0, 90],
            '}\n.',
            [1],
            '_5 .',
            [1],
            'bv8 .',
            [1],
            'bv_{align-items:flex-end;display:flex;flex-direction:row;height:',
            [0, 30],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            '_5 .',
            [1],
            'bv8 .',
            [1],
            'bv_ .',
            [1],
            'abr{font-size:',
            [0, 24],
            ';line-height:',
            [0, 24],
            '}\n.',
            [1],
            '_5 .',
            [1],
            'bv8 .',
            [1],
            'bv_ .',
            [1],
            'abs{height:',
            [0, 30],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            '_5 .',
            [1],
            '_8{background:#07c160;color:#fff;height:',
            [0, 90],
            '}\n.',
            [1],
            '_5 .',
            [1],
            '_8 .',
            [1],
            'abq{align-items:flex-end;display:flex;flex-direction:row;height:',
            [0, 30],
            '}\n.',
            [1],
            '_5 .',
            [1],
            '_8 .',
            [1],
            'abq .',
            [1],
            'abr{font-size:',
            [0, 24],
            ';height:',
            [0, 24],
            ';line-height:',
            [0, 24],
            '}\n.',
            [1],
            '_5 .',
            [1],
            '_8 .',
            [1],
            'abq .',
            [1],
            'abs{height:',
            [0, 30],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            '_5 .',
            [1],
            'bv9{background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 30],
            ';font-weight:400;height:',
            [0, 90],
            ';width:',
            [0, 702],
            '}\n.',
            [1],
            '_5 .',
            [1],
            'bv9,.',
            [1],
            '_5 .',
            [1],
            'bv9 .',
            [1],
            'jr{align-items:center;display:flex;flex-direction:column;justify-content:center}\n.',
            [1],
            '_5 .',
            [1],
            'bv9 .',
            [1],
            'abq{align-items:flex-end;display:flex;flex-direction:row;height:',
            [0, 30],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            '_5 .',
            [1],
            'bv9 .',
            [1],
            'abq .',
            [1],
            'abr{font-size:',
            [0, 24],
            ';height:',
            [0, 24],
            ';line-height:',
            [0, 24],
            '}\n.',
            [1],
            '_5 .',
            [1],
            'bv9 .',
            [1],
            'abq .',
            [1],
            'abs{font-size:',
            [0, 30],
            ';height:',
            [0, 30],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            '_5 .',
            [1],
            'avj{line-height:',
            [0, 30],
            ';margin-top:',
            [0, 6],
            '}\n'
        ],
        undefined,
        {
            path: './packageA/$/ms.wxss'
        }
    );
    __wxAppCode__['packageA/$/mt.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bv-{background:#fff;height:53vh;padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'bv- .',
            [1],
            't{color:#58595b;padding-top:',
            [0, 32],
            '}\n.',
            [1],
            'bv- .',
            [1],
            'bwa,.',
            [1],
            'bv- .',
            [1],
            't{font-size:',
            [0, 28],
            ';line-height:1}\n.',
            [1],
            'bv- .',
            [1],
            'bwa{align-items:center;color:#151516;display:flex;font-weight:700;margin-top:',
            [0, 40],
            '}\n.',
            [1],
            'bv- .',
            [1],
            'bwa .',
            [1],
            'ly{background:rgba(0,0,0,.16);border-radius:50%;height:',
            [0, 8],
            ';margin-right:',
            [0, 12],
            ';width:',
            [0, 8],
            '}\n.',
            [1],
            'bv- .',
            [1],
            'uz{margin-top:',
            [0, 24],
            ';width:',
            [0, 686],
            '}\n'
        ],
        undefined,
        {
            path: './packageA/$/mt.wxss'
        }
    );
    __wxAppCode__['packageA/$/mu.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bwb{align-items:flex-start;border-bottom:1px solid rgba(0,0,0,.03);display:flex;flex-direction:row;justify-content:flex-start;min-height:',
            [0, 128],
            ';padding:',
            [0, 30],
            ' ',
            [0, 0],
            '}\n.',
            [1],
            'bwb .',
            [1],
            'afx{color:#58595b;flex-shrink:0;font-size:',
            [0, 26],
            ';font-weight:400;padding:0 ',
            [0, 40],
            '}\n.',
            [1],
            'bwb .',
            [1],
            'afx .',
            [1],
            'bwc{align-items:flex-end;color:#151516;display:flex;flex-direction:row;flex-shrink:0;height:',
            [0, 36],
            ';justify-content:flex-start}\n.',
            [1],
            'bwb .',
            [1],
            'afx .',
            [1],
            'bwc .',
            [1],
            'ay4{font-size:',
            [0, 24],
            ';margin-right:',
            [0, 2],
            '}\n.',
            [1],
            'bwb .',
            [1],
            'afx .',
            [1],
            'bwc .',
            [1],
            'bwd{font-family:ktt-number;font-size:',
            [0, 32],
            ';line-height:',
            [0, 40],
            '}\n.',
            [1],
            'bwb .',
            [1],
            'afx .',
            [1],
            'bwc .',
            [1],
            'bwe{height:',
            [0, 26],
            ';margin-bottom:',
            [0, 8],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'bwb .',
            [1],
            'afx .',
            [1],
            'bwf{color:#58595b;font-size:',
            [0, 24],
            '}\n.',
            [1],
            'bwb .',
            [1],
            'afx .',
            [1],
            'afz{color:#ff6722;font-size:',
            [0, 24],
            '}\n.',
            [1],
            'bwb .',
            [1],
            'bwg{align-self:stretch;background:#000;flex-shrink:0;opacity:.05;width:',
            [0, 2],
            '}\n.',
            [1],
            'bwh{align-items:center;display:flex;flex-direction:row;margin-left:',
            [0, 24],
            ';margin-top:',
            [0, 34],
            '}\n.',
            [1],
            'bwh .',
            [1],
            'bwi{color:#151516;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-right:',
            [0, 4],
            '}\n.',
            [1],
            'bwh .',
            [1],
            'bwj{color:#9c9c9c;font-size:',
            [0, 24],
            ';font-weight:400;height:',
            [0, 24],
            ';line-height:',
            [0, 24],
            '}\n'
        ],
        undefined,
        {
            path: './packageA/$/mu.wxss'
        }
    );
    __wxAppCode__['packageA/$/mv.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bso{border-bottom:1px solid rgba(0,0,0,.03);color:#151516;margin-left:',
            [0, 32],
            ';padding:',
            [0, 32],
            ' ',
            [0, 8],
            ' ',
            [0, 32],
            ' 0;width:calc(100% - ',
            [0, 32],
            ')}\n.',
            [1],
            'bso .',
            [1],
            'bwk{font-size:calc(',
            [0, 28],
            ' * var(--ktt-font-scale, 1));line-height:calc(',
            [0, 28],
            ' * var(--ktt-font-scale, 1))}\n.',
            [1],
            'bso .',
            [1],
            'bwl{display:flex;flex-wrap:wrap}\n.',
            [1],
            'bso .',
            [1],
            'bwl .',
            [1],
            'a-i{background:#f2f2f2;border-radius:',
            [0, 8],
            ';font-size:calc(',
            [0, 26],
            ' * var(--ktt-font-scale, 1));height:calc(',
            [0, 58],
            ' * var(--ktt-font-scale, 1));line-height:calc(',
            [0, 58],
            ' * var(--ktt-font-scale, 1));margin:',
            [0, 20],
            ' ',
            [0, 20],
            ' 0 0;padding:0 calc(',
            [0, 24],
            ' * var(--ktt-font-scale, 1))}\n.',
            [1],
            'bso .',
            [1],
            'bwl .',
            [1],
            'a-i.',
            [1],
            'lz{background:var(--theme-color-green,#07c160);color:#fff}\n'
        ],
        undefined,
        {
            path: './packageA/$/mv.wxss'
        }
    );
}
