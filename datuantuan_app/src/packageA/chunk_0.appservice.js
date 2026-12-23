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
                Z([3, 'item']);
                Z([[7], [3, 'orderUserAvatarList']]);
                Z([3, 'index']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'uf ug']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1;
        }
        function gz$gwx6_XC_0_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'needProvince']]);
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
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'helpSellCopyActivity']],
                    [[6], [[6], [[7], [3, 'item']], [3, 'helpSellCopyActivity']], [3, 'alreadyHelpSellCount']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'isCopyHelpSell']]);
                Z([3, 'jr']);
                Z([[6], [[7], [3, 'item']], [3, 'canCopyHelpSell']]);
                Z([3, 'afj']);
                Z([3, 'ac6 rl']);
                Z([[6], [[7], [3, 'item']], [3, 'activityNo']]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'editHelpSell']]);
                Z(z[12]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'requestId']]);
                Z([3, 'onImpr']);
                Z(z[13]);
                Z(z[12]);
                Z(z[15]);
                Z(z[16]);
                Z([[6], [[7], [3, 'item']], [3, 'canOneCreateHelpSell']]);
                Z([3, 'afk']);
                Z([3, 'ac6 ac7']);
                Z(z[12]);
                Z([[7], [3, 'activitySrc']]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'directHelpSell']]);
                Z(z[12]);
                Z(z[15]);
                Z(z[16]);
                Z(z[17]);
                Z(z[27]);
                Z(z[12]);
                Z(z[15]);
                Z(z[16]);
                Z([[6], [[7], [3, 'item']], [3, 'alreadyCopyHelpSell']]);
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
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'showGoodsList']);
                Z([3, 'aqi']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/a97b']]]);
                Z([3, 'aqj']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_4);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_4;
        }
        function gz$gwx6_XC_0_5() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_5) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_5;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_5 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showStarActivityTag']]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'starTagServicePromiseVolist']], [3, 'length']]);
                Z([3, 'adb']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsCommissionPriceYuan']]);
                Z([[6], [[7], [3, 'item']], [3, 'isFreePricing']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'item']], [3, 'activityTagVo']],
                        [[6], [[6], [[7], [3, 'item']], [3, 'activityTagVo']], [3, 'awardTagVo']]
                    ],
                    [[6], [[6], [[6], [[7], [3, 'item']], [3, 'activityTagVo']], [3, 'awardTagVo']], [3, 'isAward']]
                ]);
                Z([
                    [2, '&&'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'activityTagVo']], [3, 'relatedMmpMoments']],
                    [[6], [[6], [[6], [[7], [3, 'item']], [3, 'activityTagVo']], [3, 'relatedMmpMoments']], [3, 'typeId']]
                ]);
                Z([3, 'img']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsPicList']]);
                Z([3, 'index']);
                Z([3, 'e9']);
                Z([3, 'o8']);
                Z([3, 'aspectFill']);
                Z([3, '212']);
                Z([[6], [[7], [3, 'img']], [3, 'picUrl']]);
                Z(z[11]);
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
                Z([3, 'ps']);
                Z([3, 'r5 goods-card-live']);
                Z([3, 'sk']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'originIndex']]);
                Z([3, 'aspectFill']);
                Z([3, '200']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'imgUrl']]);
                Z([3, 'un']);
                Z([[7], [3, 'showIndex']]);
                Z([[7], [3, 'isLive']]);
                Z([3, 'widthFix']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/3707.gif']]]);
                Z([3, 'av']);
                Z([3, 'age']);
                Z([3, 'z_']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'goodsActivityType']],
                    [1, 1]
                ]);
                Z([3, 'jn']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']]
                ]);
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
                Z([
                    [2, '>='],
                    [[12], [[6], [[7], [3, 'goodsItemTools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]],
                    [1, 100]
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
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/bec4']]]);
                Z([3, 'agv']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'limitBuy']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'purchasedNum']]);
                Z([[12], [[6], [[7], [3, 'goodsItemTools']], [3, 'getGoodsSoldQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]]);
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
                Z([[7], [3, 'curNotice']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'curNotice']], [3, 'actionType']],
                    [1, 'A']
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'curNotice']], [3, 'actionType']],
                    [1, 'B']
                ]);
                Z([3, 'v1']);
                Z(z[0]);
                Z([[6], [[6], [[7], [3, 'curNotice']], [3, 'goods_info']], [3, 'thumb_url']]);
                Z([3, 'ah_']);
                Z([[6], [[6], [[7], [3, 'curNotice']], [3, 'goods_info']], [3, 'goods_order']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'curNotice']], [3, 'actionType']],
                    [1, 'C']
                ]);
                Z([[6], [[7], [3, 'curNotice']], [3, 'icon_url']]);
                Z([3, 'aid']);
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
                Z([3, 'TT']);
                Z([3, 'tu']);
                Z([3, 'ahz']);
                Z([[7], [3, 'scrollTop']]);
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
                Z([[7], [3, 'chatListTotal']]);
                Z([3, 'index']);
                Z([a, [3, 'item __'], [[6], [[7], [3, 'item']], [3, 'type']]]);
                Z([
                    [2, '=='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 'gift']
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 'order']
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isB']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 'share']
                ]);
                Z(z[22]);
                Z(z[22]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_7);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_7;
        }
        function gz$gwx6_XC_0_8() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_8) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_8;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_8 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_8);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_8;
        }
        function gz$gwx6_XC_0_9() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_9) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_9;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_9 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_9);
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
                Z([[7], [3, 'barrageListData']]);
                Z([3, 'index']);
                Z([3, 'empty']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 'promise']
                ]);
                Z([3, 'wx/3e49']);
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
                Z(z[3]);
                Z([[7], [3, 'avatar']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 'buy']
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 'text']
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 'other']
                ]);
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
                Z([3, 'sq']);
                Z([1, 108]);
                Z([[7], [3, 'topCategorySelected']]);
                Z([1, false]);
                Z([3, 'awg']);
                Z([3, 'av8']);
                Z([[7], [3, 'topCategoryTabs']]);
                Z([[7], [3, 'topCategoryTabsMap']]);
                Z([3, 'right']);
                Z([[7], [3, 'isB']]);
                Z([3, 'sf']);
                Z([3, 'av9']);
                Z([[6], [[7], [3, 'tracking']], [3, 'goShoppingCart']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'topCategorySelected']],
                    [[6], [[7], [3, 'TOP_CATEGORY_MAP']], [3, 'BROADCAST_GOODS']]
                ]);
                Z([3, 'd5w']);
                Z([[7], [3, 'isColoumTab']]);
                Z([3, 'sm']);
                Z([[6], [[7], [3, 'activityNoList']], [3, 'length']]);
                Z([3, 'handleTabSelect']);
                Z([1, 80]);
                Z([[7], [3, 'selectTabKey']]);
                Z(z[2]);
                Z(z[10]);
                Z([3, 'av1']);
                Z(z[12]);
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
                Z(z[10]);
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
                Z(z[16]);
                Z([[6], [[7], [3, 'introGoodsInfo']], [3, 'goodsId']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[6], [[7], [3, 'introGoodsInfo']], [3, 'activityNo']]], [3, 'serverTime']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[6], [[7], [3, 'introGoodsInfo']], [3, 'activityNo']]], [3, 'showGoodsStockType']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[6], [[7], [3, 'introGoodsInfo']], [3, 'activityNo']]], [3, 'status']]);
                Z([[7], [3, 'loadFinish']]);
                Z([3, 'loadMoreCacheList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#fff']);
                Z([3, '没有更多了']);
                Z([1, 500]);
                Z(z[22]);
                Z([3, 'goodsIndex']);
                Z([3, 'goodsId']);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'selectTabKey']]], [3, 'goodsList']]);
                Z([3, '*this']);
                Z([
                    [2, '<='],
                    [[7], [3, 'goodsIndex']],
                    [[6], [[7], [3, 'activityLoadIndexMap']], [[7], [3, 'selectTabKey']]]
                ]);
                Z(z[10]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[52]);
                Z(z[53]);
                Z(z[54]);
                Z([[6], [[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'selectTabKey']]], [3, 'goodsMap']], [[7], [3, 'goodsId']]]);
                Z(z[16]);
                Z([[7], [3, 'isHelpCommander']]);
                Z(z[57]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'selectTabKey']]], [3, 'serverTime']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'selectTabKey']]], [3, 'showGoodsStockType']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'selectTabKey']]], [3, 'status']]);
                Z([3, 'activityIndex']);
                Z([3, 'activityNo']);
                Z(z[32]);
                Z(z[72]);
                Z([
                    [2, '<='],
                    [[7], [3, 'activityIndex']],
                    [[7], [3, 'loadActivityIndex']]
                ]);
                Z(z[69]);
                Z(z[70]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'activityNo']]], [3, 'goodsList']]);
                Z(z[72]);
                Z([
                    [2, '<='],
                    [[7], [3, 'goodsIndex']],
                    [[6], [[7], [3, 'activityLoadIndexMap']], [[7], [3, 'activityNo']]]
                ]);
                Z(z[10]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[52]);
                Z(z[53]);
                Z(z[54]);
                Z([[6], [[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'activityNo']]], [3, 'goodsMap']], [[7], [3, 'goodsId']]]);
                Z(z[16]);
                Z(z[84]);
                Z(z[57]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'activityNo']]], [3, 'serverTime']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'activityNo']]], [3, 'showGoodsStockType']]);
                Z([[6], [[6], [[7], [3, 'activityInfoMap']], [[7], [3, 'activityNo']]], [3, 'status']]);
                Z(z[16]);
                Z([3, 'fp']);
                Z(z[36]);
                Z([a, [3, 'av6 '], z[37][2]]);
                Z([1, 1]);
                Z(z[39]);
                Z(z[40]);
                Z(z[41]);
                Z([[7], [3, 'triggerHelpSellRefresh']]);
                Z([[6], [[6], [[7], [3, 'topCategoryList']], [1, 1]], [3, 'scrollTop']]);
                Z([[7], [3, 'helpSellFeedsItemList']]);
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
                Z(z[135]);
                Z([[7], [3, 'selectGoodsInfo']]);
                Z(z[16]);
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
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showPreview']]);
                Z([3, 'close']);
                Z([3, 'ax4']);
                Z([3, 'handleChange']);
                Z([3, 'ax5']);
                Z([[7], [3, 'curIdx']]);
                Z([[7], [3, 'showGoodsImg']]);
                Z([3, 'ax6']);
                Z([3, 'aspectFill']);
                Z([[7], [3, 'goodsImg']]);
                Z([1, false]);
                Z([3, 'skuId']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'skuIdList']]);
                Z([3, 'index']);
                Z(z[7]);
                Z(z[8]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'skuMap']], [[7], [3, 'skuId']]], [3, 'thumbUrl']],
                    [[7], [3, 'goodsImg']]
                ]);
                Z(z[10]);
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
                Z([3, 'kA']);
                Z([3, 'move']);
                Z(z[1]);
                Z([
                    a,
                    [3, 'ayc '],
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
                    ],
                    [3, ' '],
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
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, '$isAcgTheme']],
                        [1, 'gc'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'barrageList']]);
                Z([3, 'closeSkuSelector']);
                Z([3, '商品详情']);
                Z([3, 'scroll-container-main']);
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
                Z(z[9]);
                Z([3, 'aspectFill']);
                Z([3, '276']);
                Z(z[9]);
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
                    z[8][2],
                    z[3][3],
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
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'giveawayEditable']],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'giveawayEditable']], [3, 'quantity']],
                        [1, 0]
                    ]
                ]);
                Z([[7], [3, 'isSingleDirectBuy']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'enableAssist']],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'isAssist']]
                ]);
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
                    z[3][3],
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
                Z([[7], [3, 'showCommissionPrice']]);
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
                Z(z[24]);
                Z([[6], [[6], [[7], [3, 'goodsInfo']], [3, 'giveawayEditable']], [3, 'goodsCover']]);
                Z(z[42]);
                Z(z[13]);
                Z([3, '136']);
                Z(z[42]);
                Z([[6], [[7], [3, 'skuCertificationList']], [3, 'length']]);
                Z([3, 'q4']);
                Z(z[23]);
                Z([[6], [[7], [3, 'localSelectSkuCountMap']], [[7], [3, 'selectedSkuId']]]);
                Z([[7], [3, 'goodsInfo']]);
                Z([[7], [3, 'skuSpecSelectorVisible']]);
                Z([3, 'handleSelectedSkuIdChange']);
                Z(z[51]);
                Z([[7], [3, 'isB']]);
                Z([[7], [3, 'targetSelectedSkuId']]);
                Z(z[52]);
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
                Z(z[39]);
                Z(z[40]);
                Z([[7], [3, 'collectionActivityNo']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsId']]);
                Z([[7], [3, 'participateCount']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsName']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'noDetail']]
                ]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsDesc']]);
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
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/25cf']]]);
                Z([3, 'azm']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'videoList']],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'videoList']], [3, 'length']]
                ]);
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
                Z(z[80]);
                Z([3, 'azo']);
                Z([[6], [[7], [3, 'videoPauseMap']], [[7], [3, 'index']]]);
                Z([[7], [3, 'isPlayingVideo']]);
                Z(z[77]);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'picUrlList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'picUrlList']]);
                Z([3, '*this']);
                Z([3, 'mx']);
                Z(z[80]);
                Z([3, 'my']);
                Z(z[80]);
                Z([3, 'widthFix']);
                Z([1, 1053]);
                Z([[7], [3, 'item']]);
                Z([3, 'azq']);
                Z(z[16]);
                Z([1, false]);
                Z([[6], [[6], [[7], [3, 'goodsInfo']], [3, 'goodsPropertyList']], [3, 'length']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsPropertyList']]);
                Z(z[16]);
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
                Z([3, 'footer-container az0']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'isOffShelves']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'goodsGroupPurchase']],
                        [[12], [[6], [[7], [3, 'tools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]]
                    ],
                    [[7], [3, 'groupBuyCanUse']]
                ]);
                Z([3, 'handleCheckBuyGroup']);
                Z([3, 'handleCheckBuySimple']);
                Z(z[51]);
                Z(z[28]);
                Z([[7], [3, 'query']]);
                Z([[7], [3, 'singleGroupBuyShareData']]);
                Z(z[32]);
                Z([[6], [[7], [3, 'localSelectSkuCountMap']], [[7], [3, 'targetSelectedSkuId']]]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']]);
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
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'noStartGoodsSpike']]);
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
                Z(z[25]);
                Z([3, 's5']);
                Z([3, 'lm az0 az2']);
                Z([[7], [3, 'currentAmount']]);
                Z([[7], [3, 'onlyDirectBuy']]);
                Z([[7], [3, 'useDirectBuy']]);
                Z(z[133]);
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
                Z(z[140]);
                Z(z[40]);
                Z([3, 'right']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'startBuy']]);
                Z(z[25]);
                Z([3, 'pD']);
                Z([3, 'SKU_SELECTOR_COUNTER']);
                Z([[7], [3, 'showSkuPreviewDialog']]);
                Z([3, 'mz']);
                Z(z[51]);
                Z([[7], [3, '$isAcgTheme']]);
                Z(z[56]);
                Z(z[58]);
                Z([[7], [3, 'showSkuCertificationPanel']]);
                Z([3, 'mE']);
                Z([[7], [3, 'skuCertificationList']]);
                Z([[7], [3, 'showDroneGoodsDialog']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'showDroneGoodsDialog']);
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
                Z([[7], [3, 'showCnt']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showPop']],
                    [[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'item']]], [3, 'popText']]
                ]);
                Z([[7], [3, 'halfBetween']]);
                Z(z[1]);
                Z(z[2]);
                Z([a, z[3][1], z[3][2], z[3][3]]);
                Z(z[4]);
                Z(z[5]);
                Z(z[6]);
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
                Z(z[14]);
                Z(z[15]);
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
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_16);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_16;
        }
        function gz$gwx6_XC_0_17() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_17) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_17;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_17 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'goodsPropertyList']]);
                Z([3, 'index']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'values']], [3, 'length']]);
                Z([3, 'bv4']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'displayType']],
                    [[6], [[7], [3, 'GOODS_PROP_TYPE']], [3, 'IMAGE']]
                ]);
                Z([3, 'imgUrl']);
                Z([[6], [[7], [3, 'item']], [3, 'values']]);
                Z(z[1]);
                Z([3, 'my']);
                Z([[7], [3, 'imgUrl']]);
                Z([3, 'bv6']);
                Z([3, 'widthFix']);
                Z(z[9]);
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
                Z([[6], [[7], [3, 'item']], [3, 'unit']]);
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
                Z([
                    [2, '&&'],
                    [[7], [3, 'lastGroupPriceInYuan']],
                    [
                        [2, '!=='],
                        [[7], [3, 'lastGroupPriceInYuan']],
                        [1, '0']
                    ]
                ]);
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
                Z(z[2]);
                Z([3, '_8']);
                Z(z[4]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_18);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_18;
        }
        function gz$gwx6_XC_0_19() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_19) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_19;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_19 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, '产品数字标识']);
                Z([3, 'bv-']);
                Z([3, 'body']);
                Z([[7], [3, 'skuCertificationList']]);
                Z([3, 'index']);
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
                function Z(ops) {
                    z.push(ops);
                }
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
                Z([
                    [2, '=='],
                    [[6], [[7], [3, 'diffCountObj']], [3, 'currentStep']],
                    [[7], [3, 'index']]
                ]);
                Z([3, 'wx/120a']);
                Z([3, 'bwe']);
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
                Z([
                    [2, '!='],
                    [[7], [3, 'index']],
                    [
                        [2, '-'],
                        [[6], [[7], [3, 'stepList']], [3, 'length']],
                        [1, 1]
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_20);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_20;
        }
        function gz$gwx6_XC_0_21() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_21) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_21;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_21 = [];
            (function (z) {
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
                var fE = _v();
                _(oD, fE);
                var cF = function (oH, hG, cI, gg) {
                    var lK = _mz(z, 'a', ['src', 4, 'vClass', 1], [], oH, hG, gg);
                    _(cI, lK);
                    return cI;
                };
                fE.wxXCkey = 4;
                _2z(z, 2, cF, e, s, gg, fE, 'item', 'index', 'index');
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
            var tM = _v();
            _(r, tM);
            if (_oz(z, 0, e, s, gg)) {
                tM.wxVkey = 1;
            }
            tM.wxXCkey = 1;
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
            var xQ = _mz(z, 'v', ['catchtap', 0, 'class', 1], [], e, s, gg);
            var fS = _n('slot');
            _(xQ, fS);
            var cT = _mz(z, 'co', ['item', 2, 'showStarActivityTag', 1], [], e, s, gg);
            _(xQ, cT);
            var oR = _v();
            _(xQ, oR);
            if (_oz(z, 4, e, s, gg)) {
                oR.wxVkey = 1;
                var hU = _n('v');
                _rz(z, hU, 'class', 5, e, s, gg);
                var oV = _v();
                _(hU, oV);
                if (_oz(z, 6, e, s, gg)) {
                    oV.wxVkey = 1;
                }
                var cW = _v();
                _(hU, cW);
                if (_oz(z, 7, e, s, gg)) {
                    cW.wxVkey = 1;
                    var oX = _n('v');
                    _rz(z, oX, 'class', 8, e, s, gg);
                    var lY = _v();
                    _(oX, lY);
                    if (_oz(z, 9, e, s, gg)) {
                        lY.wxVkey = 1;
                        var e2 = _mz(
                            z,
                            'v',
                            ['catchtap', 10, 'class', 1, 'data-activity-no', 2, 'data-log', 3, 'data-log-activity_no', 4, 'data-log-ktt_idx', 5, 'data-log-request_id', 6],
                            [],
                            e,
                            s,
                            gg
                        );
                        var b3 = _mz(z, 'e', ['bind:onImpr', 17, 'data-log', 1, 'data-log-activity_no', 2, 'data-log-ktt_idx', 3, 'data-log-request_id', 4], [], e, s, gg);
                        _(e2, b3);
                        _(lY, e2);
                        var t1 = _v();
                        _(lY, t1);
                        if (_oz(z, 22, e, s, gg)) {
                            t1.wxVkey = 1;
                            var o4 = _mz(
                                z,
                                'v',
                                [
                                    'catchtap',
                                    23,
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
                            var x5 = _mz(z, 'e', ['bind:onImpr', 31, 'data-log', 1, 'data-log-activity_no', 2, 'data-log-ktt_idx', 3, 'data-log-request_id', 4], [], e, s, gg);
                            _(o4, x5);
                            _(t1, o4);
                        }
                        t1.wxXCkey = 1;
                        t1.wxXCkey = 3;
                    }
                    var aZ = _v();
                    _(oX, aZ);
                    if (_oz(z, 36, e, s, gg)) {
                        aZ.wxVkey = 1;
                    }
                    lY.wxXCkey = 1;
                    lY.wxXCkey = 3;
                    aZ.wxXCkey = 1;
                    _(cW, oX);
                }
                oV.wxXCkey = 1;
                cW.wxXCkey = 1;
                cW.wxXCkey = 3;
                _(oR, hU);
            } else {
                oR.wxVkey = 2;
            }
            oR.wxXCkey = 1;
            oR.wxXCkey = 3;
            _(r, xQ);
            var bO = _v();
            _(r, bO);
            if (_oz(z, 37, e, s, gg)) {
                bO.wxVkey = 1;
                var o6 = _mz(z, 'aa', ['isHelpSell', -1, 'bind:close', 38, 'bind:success', 1, 'showAuthPhoneInfo', 2], [], e, s, gg);
                _(bO, o6);
            }
            var oP = _v();
            _(r, oP);
            if (_oz(z, 41, e, s, gg)) {
                oP.wxVkey = 1;
                var f7 = _mz(z, 'a1', ['bind:close', 42, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(oP, f7);
            }
            bO.wxXCkey = 1;
            bO.wxXCkey = 3;
            oP.wxXCkey = 1;
            oP.wxXCkey = 3;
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
            var h9 = _mz(z, 'v', ['bindtap', 0, 'class', 1], [], e, s, gg);
            var o0 = _mz(z, 'a', ['src', 2, 'vClass', 1], [], e, s, gg);
            _(h9, o0);
            _(r, h9);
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
            var oBB = _v();
            _(r, oBB);
            if (_oz(z, 0, e, s, gg)) {
                oBB.wxVkey = 1;
            }
            var lCB = _v();
            _(r, lCB);
            if (_oz(z, 1, e, s, gg)) {
                lCB.wxVkey = 1;
            }
            var aDB = _n('v');
            _rz(z, aDB, 'class', 2, e, s, gg);
            var tEB = _v();
            _(aDB, tEB);
            if (_oz(z, 3, e, s, gg)) {
                tEB.wxVkey = 1;
            }
            var eFB = _v();
            _(aDB, eFB);
            if (_oz(z, 4, e, s, gg)) {
                eFB.wxVkey = 1;
            }
            var bGB = _v();
            _(aDB, bGB);
            if (_oz(z, 5, e, s, gg)) {
                bGB.wxVkey = 1;
            }
            var oHB = _v();
            _(aDB, oHB);
            if (_oz(z, 6, e, s, gg)) {
                oHB.wxVkey = 1;
            }
            tEB.wxXCkey = 1;
            eFB.wxXCkey = 1;
            bGB.wxXCkey = 1;
            oHB.wxXCkey = 1;
            _(r, aDB);
            var xIB = _v();
            _(r, xIB);
            var oJB = function (cLB, fKB, hMB, gg) {
                var cOB = _n('v');
                _rz(z, cOB, 'class', 10, cLB, fKB, gg);
                var lQB = _n('j');
                _rz(z, lQB, 'externalClass', 11, cLB, fKB, gg);
                var aRB = _mz(z, 'a', ['mode', 12, 'resizeWidth', 1, 'src', 2, 'vClass', 3], [], cLB, fKB, gg);
                _(lQB, aRB);
                _(cOB, lQB);
                var oPB = _v();
                _(cOB, oPB);
                if (_oz(z, 16, cLB, fKB, gg)) {
                    oPB.wxVkey = 1;
                    var tSB = _mz(z, 'a', ['src', 17, 'vClass', 1], [], cLB, fKB, gg);
                    _(oPB, tSB);
                }
                oPB.wxXCkey = 1;
                oPB.wxXCkey = 3;
                _(hMB, cOB);
                return hMB;
            };
            xIB.wxXCkey = 4;
            _2z(z, 8, oJB, e, s, gg, xIB, 'img', 'index', 'index');
            oBB.wxXCkey = 1;
            lCB.wxXCkey = 1;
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
            var bUB = _n('v');
            _rz(z, bUB, 'class', 0, e, s, gg);
            var oVB = _v();
            _(bUB, oVB);
            if (_oz(z, 1, e, s, gg)) {
                oVB.wxVkey = 1;
            }
            var xWB = _mz(z, 'v', ['bindtap', 2, 'class', 1], [], e, s, gg);
            var oXB = _mz(z, 'v', ['class', 4, 'data-value', 1], [], e, s, gg);
            var h1B = _n('j');
            var o2B = _mz(z, 'a', ['lazyLoad', -1, 'mode', 6, 'resizeWidth', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
            _(h1B, o2B);
            _(oXB, h1B);
            var fYB = _v();
            _(oXB, fYB);
            if (_oz(z, 10, e, s, gg)) {
                fYB.wxVkey = 1;
            }
            var cZB = _v();
            _(oXB, cZB);
            if (_oz(z, 11, e, s, gg)) {
                cZB.wxVkey = 1;
                var c3B = _mz(z, 'a', ['mode', 12, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(cZB, c3B);
            }
            fYB.wxXCkey = 1;
            cZB.wxXCkey = 1;
            cZB.wxXCkey = 3;
            _(xWB, oXB);
            var o4B = _n('v');
            _rz(z, o4B, 'class', 15, e, s, gg);
            var a6B = _n('v');
            _rz(z, a6B, 'class', 16, e, s, gg);
            var t7B = _v();
            _(a6B, t7B);
            if (_oz(z, 17, e, s, gg)) {
                t7B.wxVkey = 1;
                var e8B = _n('v');
                _rz(z, e8B, 'class', 18, e, s, gg);
                var b9B = _v();
                _(e8B, b9B);
                if (_oz(z, 19, e, s, gg)) {
                    b9B.wxVkey = 1;
                    var o0B = _mz(z, 'q', ['afterText', 20, 'bind:activityStart', 1, 'bind:activityStop', 2, 'endTime', 3, 'notStart', 4, 'startTime', 5], [], e, s, gg);
                    _(b9B, o0B);
                } else {
                    b9B.wxVkey = 2;
                }
                b9B.wxXCkey = 1;
                b9B.wxXCkey = 3;
                _(t7B, e8B);
            }
            var xAC = _n('v');
            _rz(z, xAC, 'class', 26, e, s, gg);
            var fCC = _n('v');
            _rz(z, fCC, 'class', 27, e, s, gg);
            var cDC = _v();
            _(fCC, cDC);
            if (_oz(z, 28, e, s, gg)) {
                cDC.wxVkey = 1;
                var oFC = _n('v');
                _rz(z, oFC, 'class', 29, e, s, gg);
                var cGC = _v();
                _(oFC, cGC);
                if (_oz(z, 30, e, s, gg)) {
                    cGC.wxVkey = 1;
                } else if (_oz(z, 31, e, s, gg)) {
                    cGC.wxVkey = 2;
                } else if (_oz(z, 32, e, s, gg)) {
                    cGC.wxVkey = 3;
                    var oHC = _mz(z, 'a', ['src', 33, 'vClass', 1], [], e, s, gg);
                    _(cGC, oHC);
                } else {
                    cGC.wxVkey = 4;
                }
                cGC.wxXCkey = 1;
                cGC.wxXCkey = 3;
                _(cDC, oFC);
            }
            var hEC = _v();
            _(fCC, hEC);
            if (_oz(z, 35, e, s, gg)) {
                hEC.wxVkey = 1;
                var lIC = _v();
                _(hEC, lIC);
                if (_oz(z, 36, e, s, gg)) {
                    lIC.wxVkey = 1;
                }
                lIC.wxXCkey = 1;
            }
            cDC.wxXCkey = 1;
            cDC.wxXCkey = 3;
            hEC.wxXCkey = 1;
            _(xAC, fCC);
            var oBC = _v();
            _(xAC, oBC);
            if (_oz(z, 37, e, s, gg)) {
                oBC.wxVkey = 1;
            }
            oBC.wxXCkey = 1;
            _(a6B, xAC);
            t7B.wxXCkey = 1;
            t7B.wxXCkey = 3;
            _(o4B, a6B);
            var l5B = _v();
            _(o4B, l5B);
            if (_oz(z, 38, e, s, gg)) {
                l5B.wxVkey = 1;
            }
            l5B.wxXCkey = 1;
            _(xWB, o4B);
            _(bUB, xWB);
            oVB.wxXCkey = 1;
            _(r, bUB);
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
            var tKC = _v();
            _(r, tKC);
            if (_oz(z, 0, e, s, gg)) {
                tKC.wxVkey = 1;
                var oNC = _v();
                _(tKC, oNC);
                if (_oz(z, 1, e, s, gg)) {
                    oNC.wxVkey = 1;
                } else if (_oz(z, 2, e, s, gg)) {
                    oNC.wxVkey = 2;
                    var xOC = _mz(z, 'v', ['class', 3, 'data-notice', 1], [], e, s, gg);
                    var fQC = _mz(z, 'a', ['src', 5, 'vClass', 1], [], e, s, gg);
                    _(xOC, fQC);
                    var oPC = _v();
                    _(xOC, oPC);
                    if (_oz(z, 7, e, s, gg)) {
                        oPC.wxVkey = 1;
                    }
                    oPC.wxXCkey = 1;
                    _(oNC, xOC);
                } else if (_oz(z, 8, e, s, gg)) {
                    oNC.wxVkey = 3;
                    var cRC = _mz(z, 'a', ['src', 9, 'vClass', 1], [], e, s, gg);
                    _(oNC, cRC);
                } else if (_oz(z, 11, e, s, gg)) {
                    oNC.wxVkey = 4;
                }
                oNC.wxXCkey = 1;
                oNC.wxXCkey = 3;
                oNC.wxXCkey = 3;
            }
            var hSC = _mz(
                z,
                'scroll-view',
                ['scrollWithAnimation', -1, 'scrollY', -1, 'bindscroll', 12, 'catchtouchmove', 1, 'class', 2, 'scrollTop', 3, 'style', 4],
                [],
                e,
                s,
                gg
            );
            var oTC = _v();
            _(hSC, oTC);
            var cUC = function (lWC, oVC, aXC, gg) {
                var eZC = _n('v');
                _rz(z, eZC, 'class', 19, lWC, oVC, gg);
                var b1C = _v();
                _(eZC, b1C);
                if (_oz(z, 20, lWC, oVC, gg)) {
                    b1C.wxVkey = 1;
                } else if (_oz(z, 21, lWC, oVC, gg)) {
                    b1C.wxVkey = 2;
                    var o2C = _v();
                    _(b1C, o2C);
                    if (_oz(z, 22, lWC, oVC, gg)) {
                        o2C.wxVkey = 1;
                    }
                    o2C.wxXCkey = 1;
                } else if (_oz(z, 23, lWC, oVC, gg)) {
                    b1C.wxVkey = 3;
                } else {
                    b1C.wxVkey = 4;
                }
                b1C.wxXCkey = 1;
                _(aXC, eZC);
                return aXC;
            };
            oTC.wxXCkey = 2;
            _2z(z, 17, cUC, e, s, gg, oTC, 'item', 'index', 'index');
            _(r, hSC);
            var eLC = _v();
            _(r, eLC);
            if (_oz(z, 24, e, s, gg)) {
                eLC.wxVkey = 1;
            }
            var bMC = _v();
            _(r, bMC);
            if (_oz(z, 25, e, s, gg)) {
                bMC.wxVkey = 1;
            }
            tKC.wxXCkey = 1;
            tKC.wxXCkey = 3;
            eLC.wxXCkey = 1;
            bMC.wxXCkey = 1;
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
            var c6C = _n('v');
            _rz(z, c6C, 'class', 0, e, s, gg);
            var h7C = _v();
            _(c6C, h7C);
            if (_oz(z, 1, e, s, gg)) {
                h7C.wxVkey = 1;
                var o8C = _v();
                _(h7C, o8C);
                var c9C = function (lAD, o0C, aBD, gg) {
                    var eDD = _n('swiper-item');
                    _rz(z, eDD, 'catch:touchmove', 4, lAD, o0C, gg);
                    var bED = _v();
                    _(eDD, bED);
                    if (_oz(z, 5, lAD, o0C, gg)) {
                        bED.wxVkey = 1;
                        var oHD = _n('a');
                        _rz(z, oHD, 'src', 6, lAD, o0C, gg);
                        _(bED, oHD);
                    }
                    var oFD = _v();
                    _(eDD, oFD);
                    if (_oz(z, 7, lAD, o0C, gg)) {
                        oFD.wxVkey = 1;
                        var fID = _n('v');
                        _rz(z, fID, 'class', 8, lAD, o0C, gg);
                        var oLD = _v();
                        _(fID, oLD);
                        var cMD = function (lOD, oND, aPD, gg) {
                            var eRD = _n('a');
                            _rz(z, eRD, 'src', 12, lOD, oND, gg);
                            _(aPD, eRD);
                            return aPD;
                        };
                        oLD.wxXCkey = 4;
                        _2z(z, 10, cMD, lAD, o0C, gg, oLD, 'avatar', 'index', 'index');
                        var cJD = _v();
                        _(fID, cJD);
                        if (_oz(z, 13, lAD, o0C, gg)) {
                            cJD.wxVkey = 1;
                        }
                        var hKD = _v();
                        _(fID, hKD);
                        if (_oz(z, 14, lAD, o0C, gg)) {
                            hKD.wxVkey = 1;
                        }
                        cJD.wxXCkey = 1;
                        hKD.wxXCkey = 1;
                        _(oFD, fID);
                    }
                    var xGD = _v();
                    _(eDD, xGD);
                    if (_oz(z, 15, lAD, o0C, gg)) {
                        xGD.wxVkey = 1;
                    }
                    bED.wxXCkey = 1;
                    bED.wxXCkey = 3;
                    oFD.wxXCkey = 1;
                    oFD.wxXCkey = 3;
                    xGD.wxXCkey = 1;
                    _(aBD, eDD);
                    return aBD;
                };
                o8C.wxXCkey = 4;
                _2z(z, 2, c9C, e, s, gg, o8C, 'item', 'index', 'index');
            } else {
                h7C.wxVkey = 2;
                var bSD = _n('slot');
                _(h7C, bSD);
            }
            var oTD = _mz(z, 'v', ['bindtap', 16, 'class', 1], [], e, s, gg);
            var xUD = _n('a');
            _rz(z, xUD, 'src', 18, e, s, gg);
            _(oTD, xUD);
            _(c6C, oTD);
            h7C.wxXCkey = 1;
            h7C.wxXCkey = 3;
            _(r, c6C);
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
            var fWD = _mz(
                z,
                'i',
                ['wxModal', -1, 'bind:cancel', 0, 'bind:close', 1, 'bind:confirm', 1, 'cancelText', 2, 'confirmOpenType', 3, 'confirmText', 4, 'show', 5, 'title', 6],
                [],
                e,
                s,
                gg
            );
            _(r, fWD);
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
            var hYD = _mz(z, 'p', ['bind:close', 0, 'customIndex', 1, 'show', 1], [], e, s, gg);
            var oZD = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var o2D = _n('v');
            _rz(z, o2D, 'class', 5, e, s, gg);
            var l3D = _v();
            _(o2D, l3D);
            if (_oz(z, 6, e, s, gg)) {
                l3D.wxVkey = 1;
                var a4D = _mz(
                    z,
                    'do',
                    ['bind:onTabSelect', 7, 'height', 1, 'selectTabKey', 2, 'showCnt', 3, 'tabItemClass', 4, 'tabItemContainer', 5, 'tabs', 6, 'tabsMap', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(l3D, a4D);
            } else {
                l3D.wxVkey = 2;
            }
            var t5D = _n('v');
            _rz(z, t5D, 'class', 15, e, s, gg);
            var e6D = _v();
            _(t5D, e6D);
            if (_oz(z, 16, e, s, gg)) {
                e6D.wxVkey = 1;
            } else {
                e6D.wxVkey = 2;
                var b7D = _mz(z, 'v', ['bind:tap', 17, 'class', 1], [], e, s, gg);
                var o8D = _mz(z, 'e', ['useNew', -1, 'log', 19], [], e, s, gg);
                _(b7D, o8D);
                _(e6D, b7D);
            }
            e6D.wxXCkey = 1;
            e6D.wxXCkey = 3;
            _(o2D, t5D);
            l3D.wxXCkey = 1;
            l3D.wxXCkey = 3;
            _(oZD, o2D);
            var c1D = _v();
            _(oZD, c1D);
            if (_oz(z, 20, e, s, gg)) {
                c1D.wxVkey = 1;
                var o0D = _n('v');
                _rz(z, o0D, 'class', 21, e, s, gg);
                var fAE = _v();
                _(o0D, fAE);
                if (_oz(z, 22, e, s, gg)) {
                    fAE.wxVkey = 1;
                    var cBE = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 23], [], e, s, gg);
                    var hCE = _v();
                    _(cBE, hCE);
                    if (_oz(z, 24, e, s, gg)) {
                        hCE.wxVkey = 1;
                        var oDE = _mz(
                            z,
                            'do',
                            [
                                'inPanel',
                                -1,
                                'isInitScollLeft',
                                -1,
                                'bind:onTabSelect',
                                25,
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
                        _(hCE, oDE);
                    }
                    hCE.wxXCkey = 1;
                    hCE.wxXCkey = 3;
                    _(fAE, cBE);
                }
                var cEE = _mz(
                    z,
                    'scroll-view',
                    [
                        'refresherEnabled',
                        -1,
                        'scrollY',
                        -1,
                        'bindrefresherrefresh',
                        35,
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
                var oFE = _v();
                _(cEE, oFE);
                if (_oz(z, 45, e, s, gg)) {
                    oFE.wxVkey = 1;
                    var aHE = _v();
                    _(oFE, aHE);
                    if (_oz(z, 46, e, s, gg)) {
                        aHE.wxVkey = 1;
                        var tIE = _mz(
                            z,
                            'dp',
                            [
                                'showLiveBg',
                                -1,
                                'authGoodsStock',
                                47,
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
                        _(aHE, tIE);
                    }
                    aHE.wxXCkey = 1;
                    aHE.wxXCkey = 3;
                }
                var lGE = _v();
                _(cEE, lGE);
                if (_oz(z, 61, e, s, gg)) {
                    lGE.wxVkey = 1;
                    var eJE = _mz(z, 's', ['bind:loadMore', 62, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                    var bKE = _v();
                    _(eJE, bKE);
                    if (_oz(z, 68, e, s, gg)) {
                        bKE.wxVkey = 1;
                        var oLE = _v();
                        _(bKE, oLE);
                        var xME = function (fOE, oNE, cPE, gg) {
                            var oRE = _v();
                            _(cPE, oRE);
                            if (_oz(z, 73, fOE, oNE, gg)) {
                                oRE.wxVkey = 1;
                                var cSE = _mz(
                                    z,
                                    'dp',
                                    [
                                        'showIndex',
                                        -1,
                                        'isHorizonTab',
                                        -1,
                                        'authGoodsStock',
                                        74,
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
                                    fOE,
                                    oNE,
                                    gg
                                );
                                _(oRE, cSE);
                            }
                            oRE.wxXCkey = 1;
                            oRE.wxXCkey = 3;
                            return cPE;
                        };
                        oLE.wxXCkey = 4;
                        _2z(z, 71, xME, e, s, gg, oLE, 'goodsId', 'goodsIndex', '*this');
                    } else {
                        bKE.wxVkey = 2;
                        var oTE = _v();
                        _(bKE, oTE);
                        var lUE = function (tWE, aVE, eXE, gg) {
                            var oZE = _v();
                            _(eXE, oZE);
                            if (_oz(z, 93, tWE, aVE, gg)) {
                                oZE.wxVkey = 1;
                                var x1E = _v();
                                _(oZE, x1E);
                                var o2E = function (c4E, f3E, h5E, gg) {
                                    var c7E = _v();
                                    _(h5E, c7E);
                                    if (_oz(z, 98, c4E, f3E, gg)) {
                                        c7E.wxVkey = 1;
                                        var o8E = _mz(
                                            z,
                                            'dp',
                                            [
                                                'showIndex',
                                                -1,
                                                'authGoodsStock',
                                                99,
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
                                            c4E,
                                            f3E,
                                            gg
                                        );
                                        _(c7E, o8E);
                                    }
                                    c7E.wxXCkey = 1;
                                    c7E.wxXCkey = 3;
                                    return h5E;
                                };
                                x1E.wxXCkey = 4;
                                _2z(z, 96, o2E, tWE, aVE, gg, x1E, 'goodsId', 'goodsIndex', '*this');
                            }
                            oZE.wxXCkey = 1;
                            oZE.wxXCkey = 3;
                            return eXE;
                        };
                        oTE.wxXCkey = 4;
                        _2z(z, 91, lUE, e, s, gg, oTE, 'activityNo', 'activityIndex', '*this');
                    }
                    bKE.wxXCkey = 1;
                    bKE.wxXCkey = 3;
                    bKE.wxXCkey = 3;
                    _(lGE, eJE);
                }
                oFE.wxXCkey = 1;
                oFE.wxXCkey = 3;
                lGE.wxXCkey = 1;
                lGE.wxXCkey = 3;
                _(o0D, cEE);
                fAE.wxXCkey = 1;
                fAE.wxXCkey = 3;
                _(c1D, o0D);
                var x9D = _v();
                _(c1D, x9D);
                if (_oz(z, 114, e, s, gg)) {
                    x9D.wxVkey = 1;
                }
                x9D.wxXCkey = 1;
            } else {
                c1D.wxVkey = 2;
                var l9E = _mz(
                    z,
                    'scroll-view',
                    [
                        'refresherEnabled',
                        -1,
                        'scrollY',
                        -1,
                        'bindrefresherrefresh',
                        115,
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
                var a0E = _v();
                _(l9E, a0E);
                var tAF = function (bCF, eBF, oDF, gg) {
                    var oFF = _mz(
                        z,
                        'cn',
                        [
                            'noMarginTop',
                            -1,
                            'activitySrc',
                            125,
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
                        bCF,
                        eBF,
                        gg
                    );
                    _(oDF, oFF);
                    return oDF;
                };
                a0E.wxXCkey = 4;
                _2z(z, 124, tAF, e, s, gg, a0E, 'item', 'index', '');
                _(c1D, l9E);
            }
            var fGF = _n('t');
            _(oZD, fGF);
            c1D.wxXCkey = 1;
            c1D.wxXCkey = 3;
            c1D.wxXCkey = 3;
            _(hYD, oZD);
            _(r, hYD);
            var cHF = _mz(
                z,
                'dq',
                [
                    'useDirectBuy',
                    -1,
                    'inActivity',
                    -1,
                    'bind:close',
                    132,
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
            _(r, cHF);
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
            var oJF = _v();
            _(r, oJF);
            if (_oz(z, 0, e, s, gg)) {
                oJF.wxVkey = 1;
                var cKF = _mz(z, 'v', ['bindtap', 1, 'class', 1], [], e, s, gg);
                var oLF = _mz(z, 'swiper', ['bindchange', 3, 'class', 1, 'current', 2], [], e, s, gg);
                var lMF = _v();
                _(oLF, lMF);
                if (_oz(z, 6, e, s, gg)) {
                    lMF.wxVkey = 1;
                    var aNF = _mz(z, 'g', ['showMenuByLongpress', -1, 'externalClass', 7, 'mode', 1, 'src', 2, 'webp', 3], [], e, s, gg);
                    _(lMF, aNF);
                }
                var tOF = _v();
                _(oLF, tOF);
                var ePF = function (oRF, bQF, xSF, gg) {
                    var fUF = _mz(z, 'g', ['showMenuByLongpress', -1, 'externalClass', 14, 'mode', 1, 'src', 2, 'webp', 3], [], oRF, bQF, gg);
                    _(xSF, fUF);
                    return xSF;
                };
                tOF.wxXCkey = 4;
                _2z(z, 12, ePF, e, s, gg, tOF, 'skuId', 'index', 'index');
                lMF.wxXCkey = 1;
                lMF.wxXCkey = 3;
                _(cKF, oLF);
                var cVF = _n('slot');
                _rz(z, cVF, 'name', 18, e, s, gg);
                _(cKF, cVF);
                _(oJF, cKF);
            }
            oJF.wxXCkey = 1;
            oJF.wxXCkey = 3;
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
                _rz(z, oB, 'class', 143, e, s, gg);
                var xC = _v();
                _(oB, xC);
                if (_oz(z, 144, e, s, gg)) {
                    xC.wxVkey = 1;
                }
                var oD = _v();
                _(oB, oD);
                if (_oz(z, 145, e, s, gg)) {
                    oD.wxVkey = 1;
                }
                var fE = _mz(z, 'e', ['bind:onImpr', 146, 'data-tracker', 1], [], e, s, gg);
                _(oB, fE);
                xC.wxXCkey = 1;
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
        var m13 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_14();
            var oXF = e_[x[13]].j;
            var a2F = _mz(z, 'v', ['bind:transitionend', 0, 'catchtap', 1, 'catchtouchmove', 1, 'class', 2], [], e, s, gg);
            var e4F = _mz(z, 'd4', ['barrageList', 4, 'bind:onClose', 1, 'defaultBarrage', 2], [], e, s, gg);
            _(a2F, e4F);
            var b5F = _n('v');
            _rz(z, b5F, 'class', 7, e, s, gg);
            var o8F = _n('v');
            _rz(z, o8F, 'class', 8, e, s, gg);
            var f9F = _v();
            _(o8F, f9F);
            if (_oz(z, 9, e, s, gg)) {
                f9F.wxVkey = 1;
                var oBG = _n('v');
                _rz(z, oBG, 'class', 10, e, s, gg);
                var oDG = _n('j');
                var lEG = _mz(z, 'a', ['bindtap', 11, 'data-src', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4, 'watermark', 5], [], e, s, gg);
                _(oDG, lEG);
                _(oBG, oDG);
                var cCG = _v();
                _(oBG, cCG);
                if (_oz(z, 17, e, s, gg)) {
                    cCG.wxVkey = 1;
                    var aFG = _mz(z, 'ch', ['imgWidthRpx', 18, 'markInfo', 1], [], e, s, gg);
                    _(cCG, aFG);
                }
                cCG.wxXCkey = 1;
                cCG.wxXCkey = 3;
                _(f9F, oBG);
            }
            var tGG = _n('v');
            _rz(z, tGG, 'class', 20, e, s, gg);
            var oJG = _mz(z, 'v', ['class', 21, 'style', 1], [], e, s, gg);
            var xKG = _v();
            _(oJG, xKG);
            if (_oz(z, 23, e, s, gg)) {
                xKG.wxVkey = 1;
            }
            var oLG = _v();
            _(oJG, oLG);
            if (_oz(z, 24, e, s, gg)) {
                oLG.wxVkey = 1;
            }
            var fMG = _v();
            _(oJG, fMG);
            if (_oz(z, 25, e, s, gg)) {
                fMG.wxVkey = 1;
            }
            xKG.wxXCkey = 1;
            oLG.wxXCkey = 1;
            fMG.wxXCkey = 1;
            _(tGG, oJG);
            var eHG = _v();
            _(tGG, eHG);
            if (_oz(z, 26, e, s, gg)) {
                eHG.wxVkey = 1;
            } else if (_oz(z, 27, e, s, gg)) {
                eHG.wxVkey = 2;
                var cNG = _mz(z, 'cg', ['groupPriceInYuan', 28, 'minOnSaleGroupPrice', 1, 'needStartTag', 2, 'parentSpare', 3, 'skuPriceText', 4], [], e, s, gg);
                _(eHG, cNG);
            } else {
                eHG.wxVkey = 3;
                var hOG = _n('v');
                _rz(z, hOG, 'class', 33, e, s, gg);
                var oPG = _v();
                _(hOG, oPG);
                if (_oz(z, 34, e, s, gg)) {
                    oPG.wxVkey = 1;
                }
                var cQG = _v();
                _(hOG, cQG);
                if (_oz(z, 35, e, s, gg)) {
                    cQG.wxVkey = 1;
                }
                oPG.wxXCkey = 1;
                cQG.wxXCkey = 1;
                _(eHG, hOG);
            }
            var bIG = _v();
            _(tGG, bIG);
            if (_oz(z, 36, e, s, gg)) {
                bIG.wxVkey = 1;
            }
            eHG.wxXCkey = 1;
            eHG.wxXCkey = 3;
            bIG.wxXCkey = 1;
            _(o8F, tGG);
            var c0F = _v();
            _(o8F, c0F);
            if (_oz(z, 37, e, s, gg)) {
                c0F.wxVkey = 1;
            }
            var hAG = _v();
            _(o8F, hAG);
            if (_oz(z, 38, e, s, gg)) {
                hAG.wxVkey = 1;
                var oRG = _v();
                _(hAG, oRG);
                var lSG = _oz(z, 40, e, s, gg);
                var aTG = _gd(x[13], lSG, e_, d_);
                if (aTG) {
                    var tUG = _1z(z, 39, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    oRG.wxXCkey = 3;
                    aTG(tUG, tUG, oRG, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(lSG, x[13], 67, 3472);
                }
            }
            f9F.wxXCkey = 1;
            f9F.wxXCkey = 3;
            c0F.wxXCkey = 1;
            hAG.wxXCkey = 1;
            _(b5F, o8F);
            var o6F = _v();
            _(b5F, o6F);
            if (_oz(z, 41, e, s, gg)) {
                o6F.wxVkey = 1;
                var eVG = _v();
                _(o6F, eVG);
                if (_oz(z, 42, e, s, gg)) {
                    eVG.wxVkey = 1;
                    var bWG = _n('j');
                    var oXG = _mz(z, 'a', ['data-src', 43, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], e, s, gg);
                    _(bWG, oXG);
                    _(eVG, bWG);
                }
                eVG.wxXCkey = 1;
                eVG.wxXCkey = 3;
            }
            var x7F = _v();
            _(b5F, x7F);
            if (_oz(z, 47, e, s, gg)) {
                x7F.wxVkey = 1;
            }
            var xYG = _n('v');
            _rz(z, xYG, 'class', 48, e, s, gg);
            var oZG = _v();
            _(xYG, oZG);
            if (_oz(z, 49, e, s, gg)) {
                oZG.wxVkey = 1;
                var c5G = _mz(z, 'dz', ['inActivity', -1, 'addCount', 50, 'goodsItem', 1], [], e, s, gg);
                _(oZG, c5G);
            }
            var f1G = _v();
            _(xYG, f1G);
            if (_oz(z, 52, e, s, gg)) {
                f1G.wxVkey = 1;
                var o6G = _mz(z, 'd0', ['bind:onSelectedSkuIdChange', 53, 'goodsInfo', 1, 'isB', 2, 'selectedSkuId', 3, 'show', 4, 'skuMap', 5], [], e, s, gg);
                _(f1G, o6G);
            }
            var c2G = _v();
            _(xYG, c2G);
            if (_oz(z, 59, e, s, gg)) {
                c2G.wxVkey = 1;
                var l7G = _v();
                _(c2G, l7G);
                var a8G = _oz(z, 61, e, s, gg);
                var t9G = _gd(x[13], a8G, e_, d_);
                if (t9G) {
                    var e0G = _1z(z, 60, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    l7G.wxXCkey = 3;
                    t9G(e0G, e0G, l7G, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(a8G, x[13], 67, 5150);
                }
            }
            var bAH = _mz(z, 'd1', ['collectionActivityNo', 62, 'goodsId', 1, 'participateCount', 2, 'title', 3], [], e, s, gg);
            _(xYG, bAH);
            var h3G = _v();
            _(xYG, h3G);
            if (_oz(z, 66, e, s, gg)) {
                h3G.wxVkey = 1;
                var oBH = _v();
                _(h3G, oBH);
                if (_oz(z, 67, e, s, gg)) {
                    oBH.wxVkey = 1;
                    var fEH = _v();
                    _(oBH, fEH);
                    if (_oz(z, 68, e, s, gg)) {
                        fEH.wxVkey = 1;
                        var cFH = _mz(z, 'v', ['bind:tap', 69, 'class', 1], [], e, s, gg);
                        var hGH = _mz(z, 'a', ['src', 71, 'vClass', 1], [], e, s, gg);
                        _(cFH, hGH);
                        _(fEH, cFH);
                    }
                    fEH.wxXCkey = 1;
                    fEH.wxXCkey = 3;
                }
                var xCH = _v();
                _(h3G, xCH);
                if (_oz(z, 73, e, s, gg)) {
                    xCH.wxVkey = 1;
                    var oHH = _v();
                    _(xCH, oHH);
                    var cIH = function (lKH, oJH, aLH, gg) {
                        var eNH = _mz(z, 'v', ['bind:longpress', 76, 'data-url', 1], [], lKH, oJH, gg);
                        var bOH = _mz(
                            z,
                            'e',
                            ['bind:onImpr', 78, 'bind:onLeave', 1, 'data-idx', 2, 'intersectionRatio', 3, 'longObserver', 4, 'rootBottom', 5, 'rootTop', 6],
                            [],
                            lKH,
                            oJH,
                            gg
                        );
                        var oPH = _mz(
                            z,
                            'k',
                            [
                                'aigcVideo',
                                85,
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
                            lKH,
                            oJH,
                            gg
                        );
                        _(bOH, oPH);
                        _(eNH, bOH);
                        _(aLH, eNH);
                        return aLH;
                    };
                    oHH.wxXCkey = 4;
                    _2z(z, 74, cIH, e, s, gg, oHH, 'item', 'index', 'cover');
                }
                var oDH = _v();
                _(h3G, oDH);
                if (_oz(z, 95, e, s, gg)) {
                    oDH.wxVkey = 1;
                    var xQH = _v();
                    _(oDH, xQH);
                    var oRH = function (cTH, fSH, hUH, gg) {
                        var cWH = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 98, 'data-index', 1], [], cTH, fSH, gg);
                        var oXH = _mz(
                            z,
                            'a',
                            ['bindtap', 100, 'data-index', 1, 'mode', 2, 'resizeMaxWidth', 3, 'src', 4, 'vClass', 5, 'watermark', 6, 'webp', 7],
                            [],
                            cTH,
                            fSH,
                            gg
                        );
                        _(cWH, oXH);
                        _(hUH, cWH);
                        return hUH;
                    };
                    xQH.wxXCkey = 4;
                    _2z(z, 96, oRH, e, s, gg, xQH, 'item', 'index', '*this');
                }
                oBH.wxXCkey = 1;
                oBH.wxXCkey = 3;
                xCH.wxXCkey = 1;
                xCH.wxXCkey = 3;
                oDH.wxXCkey = 1;
                oDH.wxXCkey = 3;
            }
            var o4G = _v();
            _(xYG, o4G);
            if (_oz(z, 108, e, s, gg)) {
                o4G.wxVkey = 1;
                var lYH = _mz(z, 'd5', ['goodsPropertyList', 109, 'watermark', 1], [], e, s, gg);
                _(o4G, lYH);
            }
            oZG.wxXCkey = 1;
            oZG.wxXCkey = 3;
            f1G.wxXCkey = 1;
            f1G.wxXCkey = 3;
            c2G.wxXCkey = 1;
            h3G.wxXCkey = 1;
            h3G.wxXCkey = 3;
            o4G.wxXCkey = 1;
            o4G.wxXCkey = 3;
            _(b5F, xYG);
            o6F.wxXCkey = 1;
            o6F.wxXCkey = 3;
            x7F.wxXCkey = 1;
            _(a2F, b5F);
            var t3F = _v();
            _(a2F, t3F);
            if (_oz(z, 111, e, s, gg)) {
                t3F.wxVkey = 1;
                var aZH = _v();
                _(t3F, aZH);
                if (_oz(z, 112, e, s, gg)) {
                    aZH.wxVkey = 1;
                    var t1H = _n('t');
                    _(aZH, t1H);
                } else {
                    aZH.wxVkey = 2;
                    var e2H = _n('v');
                    _rz(z, e2H, 'class', 113, e, s, gg);
                    var b3H = _v();
                    _(e2H, b3H);
                    if (_oz(z, 114, e, s, gg)) {
                        b3H.wxVkey = 1;
                    } else if (_oz(z, 115, e, s, gg)) {
                        b3H.wxVkey = 2;
                        var o4H = _mz(
                            z,
                            'dy',
                            [
                                'bind:handleCheckBuyGroup',
                                116,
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
                        _(b3H, o4H);
                    } else if (_oz(z, 124, e, s, gg)) {
                        b3H.wxVkey = 3;
                    } else if (_oz(z, 125, e, s, gg)) {
                        b3H.wxVkey = 4;
                        var x5H = _v();
                        _(b3H, x5H);
                        if (_oz(z, 126, e, s, gg)) {
                            x5H.wxVkey = 1;
                            var o6H = _mz(z, 'v', ['bind:tap', 127, 'class', 1], [], e, s, gg);
                            var f7H = _n('e');
                            _rz(z, f7H, 'bind:onImpr', 129, e, s, gg);
                            _(o6H, f7H);
                            _(x5H, o6H);
                        } else {
                            x5H.wxVkey = 2;
                        }
                        x5H.wxXCkey = 1;
                        x5H.wxXCkey = 3;
                    } else if (_oz(z, 130, e, s, gg)) {
                        b3H.wxVkey = 5;
                    } else if (_oz(z, 131, e, s, gg)) {
                        b3H.wxVkey = 6;
                        var c8H = _n('v');
                        var h9H = _v();
                        _(c8H, h9H);
                        if (_oz(z, 132, e, s, gg)) {
                            h9H.wxVkey = 1;
                            var o0H = _mz(z, 'v', ['bind:tap', 133, 'class', 1], [], e, s, gg);
                            var cAI = _v();
                            _(o0H, cAI);
                            if (_oz(z, 135, e, s, gg)) {
                                cAI.wxVkey = 1;
                            }
                            cAI.wxXCkey = 1;
                            _(h9H, o0H);
                        } else if (_oz(z, 136, e, s, gg)) {
                            h9H.wxVkey = 2;
                        } else if (_oz(z, 137, e, s, gg)) {
                            h9H.wxVkey = 3;
                            var oBI = _mz(z, 'v', ['bind:tap', 138, 'class', 1, 'data-log', 2], [], e, s, gg);
                            var lCI = _mz(z, 'e', ['useNew', -1, 'log', 141], [], e, s, gg);
                            _(oBI, lCI);
                            _(h9H, oBI);
                        } else {
                            h9H.wxVkey = 4;
                        }
                        h9H.wxXCkey = 1;
                        h9H.wxXCkey = 3;
                        _(b3H, c8H);
                    } else {
                        b3H.wxVkey = 7;
                    }
                    var aDI = _n('t');
                    _(e2H, aDI);
                    b3H.wxXCkey = 1;
                    b3H.wxXCkey = 3;
                    b3H.wxXCkey = 3;
                    b3H.wxXCkey = 3;
                    _(aZH, e2H);
                }
                aZH.wxXCkey = 1;
                aZH.wxXCkey = 3;
                aZH.wxXCkey = 3;
            } else {
                t3F.wxVkey = 2;
                var tEI = _n('t');
                _(t3F, tEI);
            }
            t3F.wxXCkey = 1;
            t3F.wxXCkey = 3;
            t3F.wxXCkey = 3;
            _(r, a2F);
            _ic(x[14], e_, x[13], e, s, r, gg);
            var cYF = _v();
            _(r, cYF);
            if (_oz(z, 148, e, s, gg)) {
                cYF.wxVkey = 1;
                var eFI = _mz(z, 'd3', ['bind:close', 149, 'goodsInfo', 1, 'isAcg', 2, 'selectedSkuId', 3, 'skuMap', 4], [], e, s, gg);
                _(cYF, eFI);
            }
            var oZF = _v();
            _(r, oZF);
            if (_oz(z, 154, e, s, gg)) {
                oZF.wxVkey = 1;
                var bGI = _mz(z, 'd6', ['bind:close', 155, 'skuCertificationList', 1], [], e, s, gg);
                _(oZF, bGI);
            }
            var l1F = _v();
            _(r, l1F);
            if (_oz(z, 157, e, s, gg)) {
                l1F.wxVkey = 1;
                var oHI = _mz(z, 'd7', ['bind:close', 158, 'data-path', 1], [], e, s, gg);
                _(l1F, oHI);
            }
            cYF.wxXCkey = 1;
            cYF.wxXCkey = 3;
            oZF.wxXCkey = 1;
            oZF.wxXCkey = 3;
            l1F.wxXCkey = 1;
            l1F.wxXCkey = 3;
            oXF.pop();
            return r;
        };
        e_[x[13]] = {
            f: m13,
            j: [],
            i: [],
            ti: [],
            ic: [x[14]]
        };
        d_[x[15]] = {};
        var m14 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_0_15();
            var oJI = _v();
            _(r, oJI);
            if (_oz(z, 0, e, s, gg)) {
                oJI.wxVkey = 1;
                var cLI = _mz(z, 'scroll-view', ['scrollWithAnimation', -1, 'scrollX', -1, 'class', 1, 'scrollLeft', 1, 'style', 2], [], e, s, gg);
                var hMI = _v();
                _(cLI, hMI);
                if (_oz(z, 4, e, s, gg)) {
                    hMI.wxVkey = 1;
                    var oNI = _n('slot');
                    _(hMI, oNI);
                } else {
                    hMI.wxVkey = 2;
                    var cOI = _v();
                    _(hMI, cOI);
                    var oPI = function (aRI, lQI, tSI, gg) {
                        var bUI = _mz(z, 'v', ['bindtap', 7, 'class', 1, 'data-index', 2, 'data-log', 3, 'data-value', 4], [], aRI, lQI, gg);
                        var oVI = _mz(z, 'v', ['class', 12, 'style', 1], [], aRI, lQI, gg);
                        var xWI = _v();
                        _(oVI, xWI);
                        if (_oz(z, 14, aRI, lQI, gg)) {
                            xWI.wxVkey = 1;
                        }
                        var oXI = _v();
                        _(oVI, oXI);
                        if (_oz(z, 15, aRI, lQI, gg)) {
                            oXI.wxVkey = 1;
                        }
                        xWI.wxXCkey = 1;
                        oXI.wxXCkey = 1;
                        _(bUI, oVI);
                        _(tSI, bUI);
                        return tSI;
                    };
                    cOI.wxXCkey = 2;
                    _2z(z, 5, oPI, e, s, gg, cOI, 'item', 'index', '*this');
                }
                hMI.wxXCkey = 1;
                _(oJI, cLI);
            }
            var fKI = _v();
            _(r, fKI);
            if (_oz(z, 16, e, s, gg)) {
                fKI.wxVkey = 1;
                var fYI = _mz(z, 'scroll-view', ['scrollWithAnimation', -1, 'scrollX', -1, 'class', 17, 'scrollLeft', 1, 'style', 2], [], e, s, gg);
                var cZI = _v();
                _(fYI, cZI);
                if (_oz(z, 20, e, s, gg)) {
                    cZI.wxVkey = 1;
                    var h1I = _n('slot');
                    _(cZI, h1I);
                } else {
                    cZI.wxVkey = 2;
                    var o2I = _v();
                    _(cZI, o2I);
                    var c3I = function (l5I, o4I, a6I, gg) {
                        var e8I = _mz(z, 'v', ['bindtap', 23, 'class', 1, 'data-index', 2, 'data-value', 3], [], l5I, o4I, gg);
                        var b9I = _mz(z, 'v', ['class', 27, 'style', 1], [], l5I, o4I, gg);
                        var o0I = _v();
                        _(b9I, o0I);
                        if (_oz(z, 29, l5I, o4I, gg)) {
                            o0I.wxVkey = 1;
                        }
                        var xAJ = _v();
                        _(b9I, xAJ);
                        if (_oz(z, 30, l5I, o4I, gg)) {
                            xAJ.wxVkey = 1;
                        }
                        o0I.wxXCkey = 1;
                        xAJ.wxXCkey = 1;
                        _(e8I, b9I);
                        _(a6I, e8I);
                        return a6I;
                    };
                    o2I.wxXCkey = 2;
                    _2z(z, 21, c3I, e, s, gg, o2I, 'item', 'index', '*this');
                }
                cZI.wxXCkey = 1;
                _(fKI, fYI);
            }
            oJI.wxXCkey = 1;
            fKI.wxXCkey = 1;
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
            var fCJ = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            _(r, fCJ);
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
            var hEJ = _v();
            _(r, hEJ);
            var oFJ = function (oHJ, cGJ, lIJ, gg) {
                var tKJ = _v();
                _(lIJ, tKJ);
                if (_oz(z, 2, oHJ, cGJ, gg)) {
                    tKJ.wxVkey = 1;
                    var eLJ = _n('v');
                    _rz(z, eLJ, 'class', 3, oHJ, cGJ, gg);
                    var bMJ = _v();
                    _(eLJ, bMJ);
                    if (_oz(z, 4, oHJ, cGJ, gg)) {
                        bMJ.wxVkey = 1;
                        var oNJ = _v();
                        _(bMJ, oNJ);
                        var xOJ = function (fQJ, oPJ, cRJ, gg) {
                            var oTJ = _mz(z, 'g', ['lazyLoad', -1, 'bindtap', 8, 'data-url', 1, 'externalClass', 2, 'mode', 3, 'src', 4, 'watermark', 5], [], fQJ, oPJ, gg);
                            _(cRJ, oTJ);
                            return cRJ;
                        };
                        oNJ.wxXCkey = 4;
                        _2z(z, 6, xOJ, oHJ, cGJ, gg, oNJ, 'imgUrl', 'index', 'index');
                    } else if (_oz(z, 14, oHJ, cGJ, gg)) {
                        bMJ.wxVkey = 2;
                        var cUJ = _v();
                        _(bMJ, cUJ);
                        if (_oz(z, 15, oHJ, cGJ, gg)) {
                            cUJ.wxVkey = 1;
                        }
                        cUJ.wxXCkey = 1;
                    }
                    bMJ.wxXCkey = 1;
                    bMJ.wxXCkey = 3;
                    _(tKJ, eLJ);
                }
                tKJ.wxXCkey = 1;
                tKJ.wxXCkey = 3;
                return lIJ;
            };
            hEJ.wxXCkey = 4;
            _2z(z, 0, oFJ, e, s, gg, hEJ, 'item', 'index', 'index');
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
            var lWJ = _n('v');
            _rz(z, lWJ, 'class', 0, e, s, gg);
            var aXJ = _v();
            _(lWJ, aXJ);
            if (_oz(z, 1, e, s, gg)) {
                aXJ.wxVkey = 1;
                var tYJ = _mz(z, 'v', ['bind:tap', 2, 'class', 1], [], e, s, gg);
                var eZJ = _v();
                _(tYJ, eZJ);
                if (_oz(z, 4, e, s, gg)) {
                    eZJ.wxVkey = 1;
                }
                eZJ.wxXCkey = 1;
                _(aXJ, tYJ);
            } else {
                aXJ.wxVkey = 2;
                var b1J = _mz(z, 'v', ['bind:tap', 5, 'class', 1], [], e, s, gg);
                var o2J = _v();
                _(b1J, o2J);
                if (_oz(z, 7, e, s, gg)) {
                    o2J.wxVkey = 1;
                }
                o2J.wxXCkey = 1;
                _(aXJ, b1J);
                var x3J = _mz(z, 'v', ['bind:tap', 8, 'class', 1], [], e, s, gg);
                var o4J = _v();
                _(x3J, o4J);
                if (_oz(z, 10, e, s, gg)) {
                    o4J.wxVkey = 1;
                }
                o4J.wxXCkey = 1;
                _(aXJ, x3J);
            }
            aXJ.wxXCkey = 1;
            _(r, lWJ);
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
            var c6J = _mz(z, 'p', ['overHeader', -1, 'show', -1, 'slow', -1, 'bind:close', 0, 'title', 1], [], e, s, gg);
            var h7J = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 2, 'slot', 1], [], e, s, gg);
            var o8J = _v();
            _(h7J, o8J);
            var c9J = function (lAK, o0J, aBK, gg) {
                var eDK = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 6, 'mode', 1, 'src', 2], [], lAK, o0J, gg);
                _(aBK, eDK);
                return aBK;
            };
            o8J.wxXCkey = 4;
            _2z(z, 4, c9J, e, s, gg, o8J, 'item', 'index', 'index');
            var bEK = _n('t');
            _rz(z, bEK, 'deltaHeight', 9, e, s, gg);
            _(h7J, bEK);
            _(c6J, h7J);
            _(r, c6J);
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
            var xGK = _v();
            _(r, xGK);
            var oHK = function (cJK, fIK, hKK, gg) {
                var oNK = _mz(z, 'v', ['class', 2, 'style', 1], [], cJK, fIK, gg);
                var lOK = _v();
                _(oNK, lOK);
                if (_oz(z, 4, cJK, fIK, gg)) {
                    lOK.wxVkey = 1;
                    var tQK = _mz(z, 'a', ['src', 5, 'vClass', 1], [], cJK, fIK, gg);
                    _(lOK, tQK);
                }
                var aPK = _v();
                _(oNK, aPK);
                if (_oz(z, 7, cJK, fIK, gg)) {
                    aPK.wxVkey = 1;
                }
                lOK.wxXCkey = 1;
                lOK.wxXCkey = 3;
                aPK.wxXCkey = 1;
                _(hKK, oNK);
                var cMK = _v();
                _(hKK, cMK);
                if (_oz(z, 8, cJK, fIK, gg)) {
                    cMK.wxVkey = 1;
                }
                cMK.wxXCkey = 1;
                return hKK;
            };
            xGK.wxXCkey = 4;
            _2z(z, 0, oHK, e, s, gg, xGK, 'item', 'index', '*this');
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
            var bSK = _v();
            _(r, bSK);
            var oTK = function (oVK, xUK, fWK, gg) {
                var hYK = _v();
                _(fWK, hYK);
                if (_oz(z, 2, oVK, xUK, gg)) {
                    hYK.wxVkey = 1;
                }
                hYK.wxXCkey = 1;
                return fWK;
            };
            bSK.wxXCkey = 2;
            _2z(z, 0, oTK, e, s, gg, bSK, 'item', 'index', '*this');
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
__wxRoute = 'packageA/$/b9';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/b9.js';
define(
    'packageA/$/b9.js',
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

        var r = require('../../@babel/runtime/w');
        var t = require('../../c');
        var o = {
            url: '/api/ktt_group/activity_goods/query_goods_atmosphere',
            $e: true,
            $c: true,
            logFilter: t.d3
        };
        (0, t.p)({
            p: {
                goodsId: [
                    0,
                    '',
                    function (r, t) {
                        if (r !== t) {
                            this.nS();
                        }
                    }
                ],
                collectionActivityNo: [
                    0,
                    '',
                    function (r, t) {
                        if (r !== t) {
                            this.nS();
                        }
                    }
                ],
                participateCount: [
                    1,
                    0,
                    function (r) {
                        console.log('vla', r);
                    }
                ],
                title: [0, ''],
                needPadding: [2, true],
                showOldFollow: [2, true]
            },
            d: {
                orderUserCnt: 0,
                orderUserAvatarList: [],
                follower: ''
            },
            m: {
                nS: (0, t._)(function () {
                    var that = this;
                    var { goodsId: i, collectionActivityNo: n } = that;
                    if (n && i) {
                        return (0, t.G)(
                            (0, t.o)(
                                function () {
                                    return (0, t.f)(
                                        (0, t.b)(
                                            r(
                                                r({}, o),
                                                {},
                                                {
                                                    data: {
                                                        goods_id: i,
                                                        activity_no: n
                                                    }
                                                }
                                            )
                                        ),
                                        function (r) {
                                            if (r && r.result) {
                                                var t = (r.result.orderUserAvatarList || [])
                                                    .filter((r) => !!r.nickname)
                                                    .map((r) => r.nickname)
                                                    .join('、');
                                                that.s({
                                                    orderUserAvatarList: r.result.orderUserAvatarList || [],
                                                    orderUserCnt: +r.result.orderUserCnt,
                                                    follower: t
                                                });
                                            }
                                        }
                                    );
                                },
                                function () {
                                    that.s({
                                        orderUserAvatarList: [],
                                        orderUserCnt: 0,
                                        follower: ''
                                    });
                                }
                            )
                        );
                    }
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/b9.js'
    }
);
require('./packageA/$/b9.js');
__wxRoute = 'packageA/$/c3';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/c3.js';
define(
    'packageA/$/c3.js',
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

        var r = require('../../c');
        require('../../n/bh/a');
        var { platform: e } = (0, r.b4)();
        (0, r.p)({
            p: {
                groupPriceInYuan: [
                    0,
                    '',
                    function (e) {
                        if (e) {
                            this.pJ();
                        } else {
                            this.s({
                                minPrice: r.N.price(this.minOnSaleGroupPrice, 100)
                            });
                        }
                    }
                ],
                isGroupBuyPriceTag: [2, true],
                needProvince: [2, true],
                needStartTag: [2, false],
                minOnSaleGroupPrice: [
                    1,
                    0,
                    function (e) {
                        var i;
                        if (e) {
                            i = r.N.price(e, 100);
                            this.s({
                                groupPriceInYuan: i
                            });
                        }
                    }
                ],
                skuPriceText: [
                    0,
                    '',
                    function (r) {
                        if (r) {
                            this.pJ();
                        }
                    }
                ],
                parentSpare: [
                    1,
                    0,
                    function (e) {
                        if (e) {
                            var { parentSpare: i } = this;
                            var a = r.N.price(i, 100);
                            this.s({
                                spare: a
                            });
                        }
                    }
                ]
            },
            observers: {},
            d: {
                spare: 0,
                minPrice: 0,
                isAndroid: 'android' === e
            },
            m: {
                pJ() {
                    var { skuPriceText: r, groupPriceInYuan: e } = this;
                    if (r && e) {
                        var i = parseFloat(r) - parseFloat(e) || 0;
                        i = parseFloat(i.toFixed(2));
                        this.s({
                            spare: i
                        });
                    }
                },
                handleCheckBuySimple() {},
                handleCheckBuyGroup() {}
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/c3.js'
    }
);
require('./packageA/$/c3.js');
__wxRoute = 'packageA/$/c9';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/c9.js';
define(
    'packageA/$/c9.js',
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

        var e = require('../../c');
        (0, e.p)({
            b: [e.dQ, e.cd],
            p: {
                activitySrc: [0, ''],
                item: [3, {}],
                index: [1, 0],
                trackingData: [3],
                sortType: [1, -1],
                noMarginTop: [2, false]
            },
            d: {},
            pageLifetimes: {
                show() {
                    if (this.needReload) {
                        this.needReload = false;
                        this.t('updateFeedsItem');
                    }
                }
            },
            m: {
                emptyFunction: e.e,
                refreshNextShow() {},
                handleNavToActivity() {
                    var {
                        item: { activityNo: i, displayType: t }
                    } = this;
                    this.needReload = true;
                    (0, e.bK)(i, {
                        displayType: t,
                        activityParams: (0, e.r)(
                            {
                                _x_rec_universal_src: this.recUniversalSrc
                            },
                            {
                                clearEmptyString: true
                            }
                        )
                    });
                },
                onImpr(e) {
                    this.bh(e);
                },
                afi() {
                    var { helpSellActivityNo: i } = this.item;
                    (0, e.O)({
                        url: e.L.chainDetail,
                        params: {
                            collection_activity_no: i
                        }
                    });
                },
                afj(i) {
                    (0, e.K)({
                        type: 'live_help_sell_click',
                        tags: {
                            liveHelpSellClick: true
                        }
                    });
                    this.navToCreate(i);
                },
                afk(i) {
                    (0, e.K)({
                        type: 'live_help_sell_click',
                        tags: {
                            liveHelpSellClick: true
                        }
                    });
                    this.handleCreateHelpSell(i);
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/c9.js'
    }
);
require('./packageA/$/c9.js');
__wxRoute = 'packageA/$/d5';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/d5.js';
define(
    'packageA/$/d5.js',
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

        (0, require('../../c').p)({
            p: {
                goodsCount: [1, 0],
                showEditTips: [2, false]
            },
            d: {},
            m: {
                showGoodsList() {
                    this.$click({
                        page_el_sn: 2674680
                    });
                    this.t('onShowGoodsList');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/d5.js'
    }
);
require('./packageA/$/d5.js');
__wxRoute = 'packageA/$/da';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/da.js';
define(
    'packageA/$/da.js',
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

        var e = require('../../c');
        (0, e.p)({
            p: {
                item: [3, {}],
                showStarActivityTag: [2, false]
            },
            d: {
                playIcon: (0, e.u)('wx/3138'),
                feedsImgDisplayType: e.a0
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/da.js'
    }
);
require('./packageA/$/da.js');
__wxRoute = 'packageA/$/di';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/di.js';
define(
    'packageA/$/di.js',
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

        var o = require('../../c');
        require('../../n/bh/a');
        var t = require('fq');
        (0, o.p)({
            p: {
                goodsInfo: [3, {}],
                isB: [2, false],
                status: [1, o.M.DOING],
                showGoodsStockType: [1, t.S.LIMIT_20_SHOW],
                authGoodsStock: [2, false],
                isHelpCommander: [2, false],
                isHorizonTab: [2, false],
                showIndex: [2, false],
                liveIntroId: [
                    1,
                    -1,
                    function (o) {
                        var { goodsId: t } = this.goodsInfo || {};
                        this.s({
                            isLive: o === t
                        });
                    }
                ],
                showLiveBg: [2, false]
            },
            d: {
                ActivityStatus: o.M,
                $gray: {
                    quantityThreshold: 200
                }
            },
            m: {
                emptyFunction() {},
                pq() {
                    var { status: t, goodsInfo: i } = this;
                    var s = t === o.M.STOPPED;
                    var e = t === o.M.DELETE;
                    return !!((i && i.noStartGoodsSpike && 1 === i.goodsActivityType) || s || e);
                },
                decreaseCount() {
                    if (!this.pq()) {
                        var {
                            goodsInfo: { selectedSkuId: o, goodsId: t, collectionActivityNo: i }
                        } = this;
                        this.t('onDecrease', {
                            selectedSkuId: o,
                            goodsId: t,
                            collectionActivityNo: i
                        });
                    }
                },
                increaseCount() {
                    if (!this.pq()) {
                        var { goodsInfo: t } = this;
                        var { noStartGoodsSpike: i, goodsSpikeGoing: s, goodsActivityType: e, selectedSkuId: d, goodsId: c, collectionActivityNo: n } = t;
                        if (1 !== e || !i || s) {
                            this.t('onIncrease', {
                                selectedSkuId: d,
                                goodsId: c,
                                collectionActivityNo: n,
                                toOrder: true
                            });
                        } else {
                            (0, o.h)({
                                title: '秒杀尚未开始',
                                icon: 'none'
                            });
                        }
                    }
                },
                handleCountChange(t) {
                    var { value: i } = (0, o.g)(t);
                    var {
                        goodsInfo: { selectedSkuId: s, goodsId: e, collectionActivityNo: d }
                    } = this;
                    this.t('onCountChange', {
                        value: i,
                        selectedSkuId: s,
                        goodsId: e,
                        collectionActivityNo: d
                    });
                },
                ps(t) {
                    var { onlyBuy: i = false } = void 0 === t ? {} : t;
                    var { goodsInfo: s } = this;
                    var { noStartGoodsSpike: e, goodsSpikeGoing: d, goodsActivityType: c, goodsId: n, collectionActivityNo: a } = s;
                    1 !== c || !e || d
                        ? this.t('onShowDetail', {
                              id: n,
                              collectionActivityNo: a,
                              onlyBuy: i
                          })
                        : (0, o.h)({
                              title: '秒杀尚未开始',
                              icon: 'none'
                          });
                },
                pz(o) {
                    var { goodsId: t = '', collectionActivityNo: i } = this.goodsInfo || {};
                    if (t) {
                        this.t('spikeActivityStart', {
                            goodsId: t,
                            collectionActivityNo: i
                        });
                    }
                },
                pA(o) {
                    var { goodsId: t = '', collectionActivityNo: i } = this.goodsInfo || {};
                    if (t) {
                        this.t('spikeActivityStop', {
                            goodsId: t,
                            collectionActivityNo: i
                        });
                    }
                },
                afl() {
                    var {
                        goodsInfo: { goodsId: o, collectionActivityNo: t },
                        isLive: i
                    } = this;
                    this.t('onIntroGoods', {
                        goodsId: o,
                        collectionActivityNo: t,
                        isStart: !i
                    });
                },
                afm() {
                    var {
                        goodsInfo: { skuNum: o }
                    } = this;
                    o > 1
                        ? this.ps({
                              onlyBuy: true
                          })
                        : this.increaseCount();
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/di.js'
    }
);
require('./packageA/$/di.js');
__wxRoute = 'packageA/$/dl';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/dl.js';
define(
    'packageA/$/dl.js',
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
        var i = require('../../c');
        var e = require('k9');
        var s = require('la');
        var a = require('k8');
        var h = {};
        [
            'live_audience_num',
            'live_chat_notice',
            'live_chat',
            'live_popup',
            'live_realtime_statistic',
            'live_want_promoting',
            'live_activity_popup',
            'live_gift_chat',
            'live_chat_ext',
            'live_share_result_style',
            'live_notice_follow_style'
        ].forEach((t) => {
            h[t] = t;
        });
        var r = {};
        ['single_buy', 'enter_by_share', 'share', 'enter', 'favorite', 'group_buy', 'group_open', 'promoting_goods', 'help_success'].forEach((t) => {
            r[t] = t;
        });
        (0, i.p)({
            p: {
                chatList: [4, []],
                showId: [0, ''],
                userInfo: [
                    3,
                    {},
                    function (t) {
                        if (t && t.uid && !this.userInit) {
                            this.userInit = true;
                            this.aft();
                            this.initListener();
                        }
                    }
                ],
                isB: [2, false],
                live: [3, {}]
            },
            d: {
                placeholder: '跟主播聊点什么…',
                scrollTop: 0,
                chatListTotal: [],
                announcement: '',
                curNotice: null,
                keyboardHeight: 0,
                focus: false,
                inputVal: ''
            },
            pageLifetimes: {
                show() {
                    this.isHidden = false;
                    if (this.selfList && this.selfList.length > 0) {
                        this.afw({
                            live_chat_notice_list: this.selfList
                        });
                        this.selfList = [];
                    }
                    this.afq();
                },
                hide() {
                    this.isHidden = true;
                    this.afF();
                }
            },
            lifetimes: {
                created() {
                    this.noticeList = [];
                    this.selfList = [];
                },
                ready() {
                    var t = getCurrentPages();
                    this.page = t[t.length - 1] || {};
                    this.top = 20000;
                    this.ready = true;
                    this.afo();
                    this.afn();
                    this.isB
                        ? this.initListener()
                        : 'function' == typeof uni.onKeyboardHeightChange &&
                          uni.onKeyboardHeightChange((t) => {
                              var { height: i = 0, inputId: e } = t;
                              var { keyboardHeight: s } = this;
                              s === i ||
                                  e ||
                                  this.s({
                                      keyboardHeight: i
                                  });
                          });
                },
                detached() {
                    this.offListener();
                    this.afF();
                }
            },
            m: {
                showUser(t) {
                    var { item: i } = t.currentTarget.dataset;
                    if (this.isB) {
                        this.t('showuser', i);
                    }
                },
                afn() {
                    if (this.chatList.length > 0) {
                        this.currentIndex = 0;
                        this.scroll();
                    }
                    this.canStartScroll = true;
                    this.afq();
                },
                afo: (0, i._)(function () {
                    var that = this;
                    var { interval: e, quantity: a } = (0, s.t)(() => that.leoData.scrollParams, {});
                    that.refreshInterval = e ? 1000 * e : 1000;
                    that.refreshQuantity = a || 10;
                    that.CACHE_NUM = Math.ceil((1 + 5000 / that.refreshInterval) * that.refreshQuantity) || 5;
                    that.chatCacheList = [];
                    return (0, i.f)();
                }),
                scroll() {
                    var t = this.chatList;
                    var i = 2 + Math.round(2 * Math.random());
                    var e = t.slice(this.currentIndex, this.currentIndex + i);
                    if (e.length) {
                        this.top += 100;
                        this.s({
                            chatListTotal: this.chatListTotal.concat(e),
                            scrollTop: this.top
                        });
                        this.currentIndex += i;
                        setTimeout(() => {
                            this.scroll();
                        }, 1000);
                    }
                },
                afp() {
                    this.onFocus();
                },
                onFocus() {
                    this.s({
                        focus: true
                    });
                },
                onBlur() {
                    this.s({
                        focus: false
                    });
                },
                sendMsg: (0, i.bM)(
                    (0, i._)(function () {
                        var that = this;
                        if (that.page && that.page.commonTracking) {
                            that.page.commonTracking('click', 2675141);
                        }
                        return (0, i.o)(
                            function () {
                                var { inputVal: e, showId: a } = that;
                                var h = e.trim();
                                return h
                                    ? (0, i.f)(
                                          (0, i.b)(
                                              {
                                                  url: '/api/fanta/chat/push',
                                                  $e: true
                                              },
                                              {
                                                  show_id: a,
                                                  message: h
                                              }
                                          ),
                                          function (e) {
                                              (0, i.K)({
                                                  type: 'live_chat',
                                                  tags: {
                                                      liveChat: 'count'
                                                  },
                                                  fields: {
                                                      showId: a
                                                  }
                                              });
                                              that.s({
                                                  inputVal: ''
                                              });
                                              var { message: h, refuse_reason: r, error_msg: o, is_success: c } = e || {};
                                              h
                                                  ? that.dealChat({
                                                        live_chat_list: [
                                                            {
                                                                chat_message: h,
                                                                nickname: (0, i.c7)().nickName
                                                            }
                                                        ]
                                                    })
                                                  : that.$error({
                                                        e: {
                                                            roomId: (0, s.t)(() => that.roomId),
                                                            uid: (0, s.t)(() => (0, i.e1)()),
                                                            res: JSON.stringify(e || {})
                                                        },
                                                        msg: 'kttSendMsgFail'
                                                    });
                                              c || (!o && !r) || that.toast(o || r);
                                          }
                                      )
                                    : (that.toast('评论不能为空'),
                                      void that.s({
                                          inputVal: ''
                                      }));
                            },
                            function (i) {
                                if (i && i.error_msg) {
                                    that.toast(i.error_msg);
                                }
                            }
                        );
                    })
                ),
                onInput(t) {
                    var { value: i } = t.detail || {};
                    if (i.length > 24) {
                        i = i.substring(0, 24);
                        this.toast('不能超过24字哦～');
                    }
                    this.s({
                        inputVal: i
                    });
                },
                afq() {
                    if (this.canStartScroll) {
                        this.afF();
                        this.timeId = setInterval(() => {
                            this.chatCacheList || (this.chatCacheList = []);
                            var t = {};
                            var i = this.refreshQuantity || 2;
                            var e = this.chatCacheList.splice(0, i);
                            if (e.length) {
                                t.chatListTotal = this.chatListTotal.concat(e);
                                if (t.chatListTotal.length > 250) {
                                    (t.chatListTotal = t.chatListTotal.slice(100)), (this.top = 20000);
                                }
                                this.top += 50 * e.length;
                                t.scrollTop = this.top;
                                this.s(t);
                            }
                        }, this.refreshInterval || 1000);
                    }
                },
                afr(t) {
                    if (void 0 === t) {
                        t = {};
                    }
                    var i = this.chatListTotal;
                    if (t.chat_message) {
                        i = i.concat(t);
                    }
                    if (i.length > 250) {
                        i = i.slice(100);
                        this.top = 20000;
                    }
                    return i;
                },
                TT() {
                    this.afq();
                },
                dealChat(t) {
                    if (void 0 === t) {
                        t = {};
                    }
                    var { live_chat_list: e = [] } = t;
                    var a = e.filter((t) => !this.chatCacheList.find((i) => i.live_msg_id === t.live_msg_id));
                    var h = a.length;
                    (this.chatCacheList && this.chatCacheList.slice) ||
                        (this.$error({
                            e: {
                                roomId: (0, s.t)(() => this.roomId),
                                uid: (0, s.t)(() => (0, i.e1)()),
                                ready: this.ready,
                                data: (0, s.t)(() => JSON.stringify(t))
                            },
                            msg: 'kttChatCacheListError'
                        }),
                        (this.chatCacheList = []));
                    h >= this.CACHE_NUM
                        ? (this.chatCacheList = this.shuffle(a).slice(0, this.CACHE_NUM))
                        : (this.chatCacheList = this.chatCacheList.slice(h - this.CACHE_NUM).concat(a));
                },
                afs() {
                    this.s(
                        {
                            curNotice: null
                        },
                        () => {
                            var t = this.noticeList.shift();
                            if (t) {
                                this.s({
                                    curNotice: t
                                });
                                setTimeout(() => {
                                    this.afs();
                                }, 2000);
                            }
                        }
                    );
                },
                aft() {
                    var t = this.afD('enter', (0, i.c7)().nickName, '来了');
                    this.afz(t);
                    this.afB();
                },
                afu(e) {
                    var a = [];
                    e.forEach((e) => {
                        var { live_chat_notice_type: h, live_chat_notice_data: o = {} } = e;
                        var c = t(
                            t({}, o),
                            {},
                            {
                                type: h
                            }
                        );
                        var n = true;
                        switch (h) {
                            case r.enter:
                                var { user_list: l } = o;
                                var _ = (0, i.k)(l || [], '0') || {};
                                c = t(
                                    t(
                                        t(
                                            {
                                                actionType: 'enter'
                                            },
                                            c
                                        ),
                                        _
                                    ),
                                    {},
                                    {
                                        content: '来了'
                                    }
                                );
                                break;
                            case r.enter_by_share:
                            case r.share:
                            case r.favorite:
                                c.actionType = 'A';
                                break;
                            case r.single_buy:
                            case r.group_buy:
                            case r.group_open:
                            case r.promoting_goods:
                                c.goods_info = c.goods_info || {};
                                var d = c.goods_info.thumb_url || '';
                                c.isMe = this.isMe(o.user_list);
                                c.goods_info.thumb_url = (0, s.c)({
                                    imgUrl: d.substring(0, d.indexOf('?')) || d,
                                    width: 100
                                });
                                c.actionType = 'B';
                                break;
                            case r.help_success:
                                c.actionType = 'C';
                                break;
                            default:
                                n = false;
                        }
                        if (n) {
                            a.push(c);
                        }
                    });
                    return a;
                },
                afv() {},
                afw(t) {
                    var { live_chat_notice_list: i = [] } = t;
                    i = i.filter((t) => {
                        var { live_chat_notice_data: i = {}, live_chat_notice_type: e } = t;
                        var { user_list: s = [] } = i;
                        return !(this.isMe(s) && ('favorite' === e || 'promoting_goods' === e || 'enter' === e));
                    });
                    var e = [];
                    var s = i.filter((t) => {
                        var { live_chat_notice_data: i = {}, is_me: s } = t;
                        var { user_list: a = [] } = i;
                        var h = this.isMe(a, s);
                        if (h) {
                            e.push(t);
                        }
                        return !h;
                    });
                    if (this.isHidden) {
                        this.selfList = (this.selfList || []).concat(e);
                        e = [];
                    }
                    e.sort((t, i) => i.live_chat_notice_priority - t.live_chat_notice_priority);
                    s.sort((t, i) => i.live_chat_notice_priority - t.live_chat_notice_priority);
                    e = this.afu(e);
                    s = this.afu(s);
                    var a = e.concat(s);
                    if (a.length > 0) {
                        this.afz(a);
                        this.afB();
                    }
                },
                afx(t) {
                    var i = {};
                    if (t) {
                        var e = {
                            nickname: (0, s.f)(t.nickName),
                            chat_message: t.msg,
                            type: 'gift'
                        };
                        i.chatListTotal = this.afr(e);
                        this.top += 100;
                        i.scrollTop = this.top;
                    }
                    this.s(i);
                },
                afy(t) {
                    var { live_chat_ext_list: i = [] } = t;
                    var { orderMsgList: e = [], shareMsgList: s = [], subscribeMsgList: h = [] } = (0, a.f)(i);
                    var r = e.concat(s);
                    var o = r.length;
                    o >= this.CACHE_NUM
                        ? (this.chatCacheList = this.shuffle(r).slice(0, this.CACHE_NUM))
                        : (this.chatCacheList = this.chatCacheList.slice(o - this.CACHE_NUM).concat(r));
                    if (h.length) {
                        this.afz(h);
                        this.afB();
                    }
                },
                afz(t) {
                    this.noticeList = this.noticeList.concat(t);
                    var i = this.noticeList.length;
                    if (i > 50) {
                        this.noticeList = this.noticeList.slice(i - 50);
                    }
                },
                afA: (t) => 0 === Object.keys(t || {}).length,
                initListener() {
                    this.socketHandler ||
                        ((this.socketHandler = this.isB ? e.b : e.c),
                        (this.chatCacheList = []),
                        (this.msgHandler = (t) => {
                            t.forEach((t) => {
                                this.afC({
                                    type: t.message_type,
                                    data: t.message_data
                                });
                            });
                        }),
                        this.socketHandler.onMulticast(
                            {
                                groupId: this.showId
                            },
                            this.msgHandler
                        ));
                },
                offListener() {
                    if (this.msgHandler) {
                        this.socketHandler.offMulticast(
                            {
                                groupId: this.showId
                            },
                            this.msgHandler
                        );
                    }
                },
                afB() {
                    if (!this.curNotice) {
                        this.afs();
                    }
                },
                afC(e) {
                    var { type: s, data: a = {} } = e;
                    switch (s) {
                        case h.live_chat_notice:
                            this.afw(a);
                            this.$infoByBatch({
                                msg: 'live_chat_notice',
                                data: a
                            });
                            break;
                        case h.live_chat:
                            var { live_chat_list: r = [] } = a;
                            var o = (0, i.e1)();
                            var c = r.filter((t) => t.uid !== o);
                            if (c.length > 0) {
                                var n = t(
                                    t({}, a),
                                    {},
                                    {
                                        live_chat_list: c
                                    }
                                );
                                this.dealChat(n);
                            }
                            this.$infoByBatch({
                                msg: 'live_chat',
                                data: a
                            });
                            break;
                        case h.live_gift_chat:
                            this.afx(a);
                            break;
                        case h.live_chat_ext:
                            this.afy(a);
                            this.$infoByBatch({
                                msg: 'live_chat_ext',
                                data: a
                            });
                    }
                },
                toast(t) {
                    if (this.page && 'function' == typeof this.page.toast) {
                        this.page.toast({
                            msg: t,
                            config: {
                                topValueInFixedPosition: '35%'
                            }
                        });
                    }
                },
                shuffle(t) {
                    for (var i, e, s = t.length; 0 !== s; ) {
                        e = Math.floor(Math.random() * s);
                        i = t[(s -= 1)];
                        t[s] = t[e];
                        t[e] = i;
                    }
                    return t;
                },
                isMe: function (t, e) {
                    if (void 0 === t) {
                        t = [];
                    }
                    if (void 0 === e) {
                        e = false;
                    }
                    return e || t.some((t) => '' + t.uid == '' + (0, i.e1)());
                },
                afD: (t, i, e) => ({
                    actionType: t,
                    nickname: i,
                    content: e
                }),
                afE(t) {
                    if (void 0 === t) {
                        t = {};
                    }
                    var { title: e = '', goodsId: a, image: h, goodsLink: r, order: o } = t;
                    return {
                        actionType: 'B',
                        type: 'promoting_goods',
                        live_chat_notice_priority: 3,
                        goods_info: {
                            goods_name: (0, s.g)(e, 16),
                            goods_id: a,
                            thumb_url: h,
                            goods_order: o,
                            link_url: r
                        },
                        detail_message: [
                            {
                                text_type: 'normal',
                                text: (0, i.c7)().nickName,
                                font_color: '#FFCF56'
                            },
                            {
                                text_type: 'space'
                            },
                            {
                                text_type: 'normal',
                                text: '想看讲解',
                                font_color: '#151516'
                            }
                        ]
                    };
                },
                afF() {
                    if (this.timeId) {
                        clearInterval(this.timeId);
                        this.timeId = null;
                    }
                },
                tu: () => false,
                buy(t) {
                    var e = t.target.dataset.info;
                    var { skuId: s, goodsId: a, skuPrice: h, isSoldOut: r, collectionActivityNo: o } = e || {};
                    var c = [
                        {
                            skuId: +s,
                            goodsId: +a,
                            skuPrice: h,
                            isSoldOut: r,
                            goodsNum: 1
                        }
                    ];
                    var n = this.isB ? () => {} : () => i.J.trigger('acceptSkus', c);
                    this.hasDanmuOrder ||
                        ((0, i.K)({
                            type: 'order_filter',
                            tags: {
                                orderFilter: 'danmuOrder'
                            }
                        }),
                        (this.hasDanmuOrder = true));
                    (0, i.O)({
                        url: i.L.orderCheckout,
                        params: {
                            is_from_live: 1,
                            collection_activity_no: o
                        },
                        success: n
                    });
                },
                handleKeyboardChange(t) {
                    var { height: e } = (0, i.g)(t);
                    this.s({
                        keyboardHeight: e
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/dl.js'
    }
);
require('./packageA/$/dl.js');
__wxRoute = 'packageA/$/dm';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/dm.js';
define(
    'packageA/$/dm.js',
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

        var t = require('g1');
        var e = require('la');
        var i = require('../../c');
        var s = new (class {
            constructor() {
                this.eventObjs = {};
            }
            on(t, e, i, s) {
                this.eventObjs[t] || (this.eventObjs[t] = []);
                this.eventObjs[t].push({
                    handler: e,
                    once: i,
                    context: s
                });
                var that = this;
                return () => {
                    that.off(t, e);
                };
            }
            once(t, e, i) {
                return this.on(t, e, true, i);
            }
            off(t, e) {
                (t ? [t] : []).forEach((t) => {
                    if (e) {
                        var i = this.eventObjs[t] || [];
                        var s = [];
                        i.forEach((t) => {
                            if (t.handler !== e) {
                                s.push(t);
                            }
                        });
                        this.eventObjs[t] = s;
                    } else {
                        this.eventObjs[t] = [];
                    }
                });
                return this;
            }
            emit(t) {
                for (var e = arguments.length, i = new Array(e > 1 ? e - 1 : 0), s = 1; s < e; s++) {
                    i[s - 1] = arguments[s];
                }
                var a = this.eventObjs[t] || [];
                var o = [];
                a.forEach((t) => {
                    if (t.once && t.called) {
                        o.push(t);
                    } else {
                        t.called = true;
                        try {
                            if (t.handler) {
                                t.handler.apply(t.context, i);
                            }
                        } catch (t) {
                            console.log('CatchClause', t);
                            console.log('CatchClause', t);
                        }
                    }
                });
                o.forEach((e) => {
                    this.off(t, e.handler);
                });
            }
        })();
        (0, i.p)({
            p: {
                isHorizontal: [2, false],
                videoStyle: [0, ''],
                mode: [0, 'live'],
                autoplay: [2, true],
                muted: [2, false],
                orientation: [0, 'vertical'],
                objectFit: [0, 'fillCrop'],
                backgroundMute: [2, false],
                soundMode: [0, 'speaker'],
                autoPauseIfNavigate: [2, true],
                autoPauseIfOpenNative: [2, true],
                debug: [2, false],
                liveInfo: [3, {}],
                performance: [3, {}],
                playUrlList: [3, {}],
                banPictureModePop: [2, false]
            },
            d: {
                LIVE_STATUS: t.L,
                NAV_TOP_VALUE: 82,
                time: '',
                isStartPlay: false,
                playUrl: '',
                invite: {},
                isHorizontalStream: false,
                height: 0,
                pictureInPictureMode: ''
            },
            observers: {
                playUrlList(t) {
                    if (t && t[0]) {
                        this.playUrlList
                            ? this.disconnectId
                                ? this.s({
                                      playUrl: t[0].playUrl + '&reconnectId=' + this.disconnectId
                                  })
                                : this.liveRoomComponent && this.liveRoomComponent.resume()
                            : (this.s({
                                  playUrl: t[0].playUrl
                              }),
                              this.kH(t));
                    }
                },
                performance(t) {
                    if (t) {
                        this.pageStartTime = t.pageStartTime;
                        this.pageReadyTime = t.pageReadyTime;
                    }
                }
            },
            created() {
                this.isInPictureInPictureMode = false;
            },
            attached() {
                this.loadingEvents = [];
                this.playEvents = [];
                this.netStatusList = [];
                this.loadingNum = 0;
                this.totalLeaveTime = 0;
                var t = ['push'];
                this.banPictureModePop || t.push('pop');
                this.s({
                    pictureInPictureMode: t
                });
            },
            ready() {
                var t = getCurrentPages();
                this.page = t[t.length - 1] || {};
                var e = i.w.createLivePlayerContext('livePlayer', this);
                this.liveRoomComponent = e;
                this.resumeId = s.on('PAY_SUCCESS', () => {
                    if (this.liveRoomComponent) {
                        this.liveRoomComponent.resume();
                    }
                });
            },
            detached() {
                if (this.pageStartTime) {
                    var t = 0;
                    t = this.roomLeaveTime ? this.roomLeaveTime - this.pageStartTime : Date.now() - this.pageStartTime;
                    if (this.totalLeaveTime) {
                        t -= this.totalLeaveTime;
                    }
                    if (this.page && this.page.commonTracking) {
                        this.page.commonTracking('event', 2784515, {
                            sub_op: 'video_end',
                            played_time: t
                        });
                    }
                }
                if (this.resumeId) {
                    this.resumeId();
                }
                this.afH();
                if (this.isInPictureInPictureMode) {
                    i.J.cancel(333);
                }
            },
            m: {
                error(t) {
                    this.$error({
                        e: t,
                        msg: 'kttPlayerError',
                        data: {
                            uid: (0, e.t)(() => (0, i.e1)()),
                            roomId: (0, e.t)(() => this.liveInfo.roomId)
                        }
                    });
                },
                afG(t) {
                    this.$error({
                        e: t,
                        msg: 'kttRenderError',
                        data: {
                            uid: (0, e.t)(() => (0, i.e1)()),
                            roomId: (0, e.t)(() => this.liveInfo.roomId)
                        }
                    });
                },
                kH(t) {
                    if (t) {
                        this.playMode = 'high';
                        this.playUrlList = {
                            high: t[0],
                            low: t[1],
                            middle: t[2]
                        };
                    }
                },
                kI(t) {
                    var { detail: e } = t;
                    this.kJ(e);
                },
                kJ(t) {
                    var { code: e } = t;
                    switch ((this.playEvents.push(e), e)) {
                        case 2003:
                        case 2004:
                            this.isStartPlay ||
                                this.s({
                                    isStartPlay: true
                                });
                            this.afH();
                            2003 !== e || this.hasRecordCostTime || (this.hasRecordCostTime = true);
                            i.w
                                .setInnerAudioOption({
                                    mixWithOther: false,
                                    obeyMuteSwitch: false
                                })
                                .catch(i.e);
                            break;
                        case 2007:
                            this.loading(e);
                            break;
                        case 2008:
                            this.playStartTime = Date.now();
                            break;
                        case 2103:
                            this.loading(e);
                            this.afH();
                            break;
                        case 2104:
                        case 2105:
                            this.loading(e);
                            this.kK();
                            break;
                        case -2301:
                            this.disconnect();
                    }
                },
                kK() {
                    if ('low' !== this.playMode) {
                        if (void 0 === this.slowCount) {
                            this.slowCount = 0;
                        }
                        this.lastSlowTime && Date.now() - this.lastSlowTime >= 10000 ? (this.slowCount = 0) : (this.slowCount += 1);
                        this.lastSlowTime = Date.now();
                        if (this.slowCount >= 3) {
                            'high' === this.playMode && this.playUrlList.middle
                                ? (this.s({
                                      playUrl: this.playUrlList.middle.playUrl
                                  }),
                                  (this.playMode = 'middle'))
                                : 'middle' === this.playMode &&
                                  this.playUrlList.low &&
                                  (this.s({
                                      playUrl: this.playUrlList.low.playUrl
                                  }),
                                  (this.playMode = 'low')),
                                (this.slowCount = 0);
                        }
                    }
                },
                disconnect() {
                    this.disconnectId ? this.disconnectId++ : (this.disconnectId = 1);
                },
                loading(t) {
                    if ((!this.pageShowTime || !(Date.now() - this.pageShowTime < 2000 || this.pageShowTime - Date.now() > 2000)) && this.netStatusList.length) {
                        var e = t + '|' + this.netStatusList.reduce((t, e) => t + e + '|', '') + Date.now();
                        this.loadingEvents.push(e);
                        this.loadingNum++;
                    }
                },
                afH() {
                    if (this.forceEndTimer) {
                        clearTimeout(this.forceEndTimer);
                        this.forceEndTimer = null;
                    }
                },
                netStatus(t) {
                    var i = (0, e.t)(() => t.detail.detail.info);
                    if (i) {
                        var { videoWidth: s, videoHeight: a } = i;
                        if (+s > 0 && +a > 0) {
                            var o = +s > +a;
                            if (this.isHorizontalStream !== o) {
                                var h = {
                                    isHorizontalStream: o
                                };
                                h.height = o ? parseInt((750 * a) / s) : 0;
                                this.s(h);
                            }
                        }
                    }
                },
                afI() {
                    var { liveInfo: t } = this;
                    i.J.trigger(333, {
                        showId: null == t ? void 0 : t.showId
                    });
                    this.isInPictureInPictureMode = true;
                },
                afJ() {
                    if (this.isInPictureInPictureMode) {
                        i.J.cancel(333);
                    }
                }
            },
            pageLifetimes: {
                show() {
                    this.pageShowTime = Date.now();
                    if (this.pageStartTime && this.roomLeaveTime) {
                        this.totalLeaveTime += Date.now() - this.roomLeaveTime;
                    }
                    if (this.liveRoomComponent) {
                        this.liveRoomComponent.resume();
                    }
                    this.s({
                        muted: false
                    });
                },
                hide() {
                    this.roomLeaveTime = Date.now();
                    this.s({
                        muted: true
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/dm.js'
    }
);
require('./packageA/$/dm.js');
__wxRoute = 'packageA/$/dr';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/dr.js';
define(
    'packageA/$/dr.js',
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

        (0, require('../../c').p)({
            p: {
                item: [3, {}]
            },
            d: {},
            lifetimes: {
                attached() {}
            },
            m: {}
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/dr.js'
    }
);
require('./packageA/$/dr.js');
__wxRoute = 'packageA/$/dv';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/dv.js';
define(
    'packageA/$/dv.js',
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

        (0, require('../../c').p)({
            p: {
                defaultBarrage: [
                    0,
                    '',
                    function (t) {
                        var { barrageListData: a } = this;
                        !t ||
                            (a && 0 !== a.length && 'other' !== a[0].type) ||
                            this.s({
                                barrageListData: [
                                    {
                                        type: 'other',
                                        content: this.defaultBarrage
                                    }
                                ]
                            });
                    }
                ],
                barrageList: [
                    4,
                    [],
                    function (t) {
                        var { defaultBarrage: a, barrageListData: e } = this;
                        if (t && t.length > 0) {
                            var r = ['promise', 'buy', 'text'];
                            var i = t.filter((t) => r.includes(t.type));
                            if (i.length > 0) {
                                this.s({
                                    barrageListData: i,
                                    hideBottomBorder: true
                                });
                            }
                        } else {
                            if (a && 0 === e.length) {
                                this.s({
                                    barrageListData: [
                                        {
                                            type: 'other',
                                            content: a
                                        }
                                    ]
                                });
                            }
                        }
                    }
                ]
            },
            d: {
                barrageListData: [],
                hideBottomBorder: false
            },
            m: {
                empty() {},
                rs() {
                    this.t('onClose');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/dv.js'
    }
);
require('./packageA/$/dv.js');
__wxRoute = 'packageA/$/ec';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/ec.js';
define(
    'packageA/$/ec.js',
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

        (0, require('../../c').p)({
            p: {
                showConfirmModal: [2, false]
            },
            d: {},
            m: {
                hideShareConfirmDialg() {
                    this.s({
                        showConfirmModal: false
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/ec.js'
    }
);
require('./packageA/$/ec.js');
__wxRoute = 'packageA/$/ef';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/ef.js';
define(
    'packageA/$/ef.js',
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

        var t = require('../../@babel/runtime/a');
        var e = require('../../@babel/runtime/w');
        var i = require('../../c');
        var o = require('m1');
        var s = require('m2');
        var a = require('z');
        var n = require('k6');
        var l = require('lj');
        var c = require('y');
        var r = require('kf');
        var d = require('a1');
        var u = require('jj');
        var p = require('lb');
        var g = /^\d+$/;
        var h = (0, i.b$)({
            b: [c.q],
            m: {
                handleSelectSku(t) {
                    var { selectedSkuId: e, count: o, goodsId: s, collectionActivityNo: a } = (0, i.g)(t);
                    this.handleCountChange({
                        deltaCount: o,
                        goodsId: s,
                        selectedSkuId: e,
                        collectionActivityNo: a
                    });
                },
                handleCountInput(t) {
                    var { value: e, selectedSkuId: o, goodsId: s, skuId: a, collectionActivityNo: n } = (0, i.g)(t);
                    var l = 0;
                    if (g.test(e)) {
                        l = +e;
                    }
                    this.handleCountChange({
                        deltaCount: 0,
                        goodsId: s,
                        selectedSkuId: o || a,
                        curCount: l,
                        collectionActivityNo: n
                    });
                },
                handleCountBlur(t) {
                    var { value: e, selectedSkuId: o, skuId: s, goodsId: a, collectionActivityNo: n } = (0, i.g)(t);
                    var l = 0;
                    if (g.test(e)) {
                        l = +e;
                    }
                    this.handleCountChange({
                        deltaCount: 0,
                        goodsId: a,
                        selectedSkuId: o || s,
                        curCount: l,
                        collectionActivityNo: n
                    });
                },
                handleCountIncrease(t) {
                    var { selectedSkuId: e, goodsId: o, collectionActivityNo: s, skuId: a, toOrder: n } = (0, i.g)(t);
                    this.handleCountChange({
                        deltaCount: 1,
                        goodsId: o,
                        selectedSkuId: e || a,
                        collectionActivityNo: s,
                        toOrder: n
                    });
                },
                handleCountDecrease(t) {
                    var { selectedSkuId: e, goodsId: o, collectionActivityNo: s, skuId: a } = (0, i.g)(t);
                    this.handleCountChange({
                        deltaCount: -1,
                        goodsId: o,
                        selectedSkuId: e || a,
                        collectionActivityNo: s
                    });
                },
                fl(t, o) {
                    var { serverTime: s, collectionActivityNo: a, canPartHelpSell: l, isHelpSellAct: c, startIdx: r } = void 0 === o ? {} : o;
                    var d = 0;
                    var u = r;
                    var {
                        tabs: p,
                        tabsMap: g,
                        goodsMap: h,
                        list: v,
                        skuMap: y
                    } = (t || []).reduce(
                        (t, o, r) => {
                            var p = e({}, o);
                            var { categoryName: g, goodsId: h, skuList: v = [], displayCategoryName: y = '', marketPrice: f = 0 } = p;
                            var {
                                categoryList: S,
                                categoryListMap: I,
                                skuMap: M = {},
                                isOnePrice: k,
                                minPrice: L,
                                maxPrice: C,
                                skuNum: m,
                                totalQuantity: _,
                                skuIdList: T,
                                allSkuImgUrlArray: A,
                                costPriceYuanInterval: b,
                                maxCommissionPrice: N,
                                minCommissionPrice: H
                            } = (0, i.eJ)(v, {
                                goodsId: h
                            });
                            var O = f ? i.N.price(f, 100) : '';
                            var x = i.N.price(L, 100);
                            var P = i.N.price(C, 100);
                            var w = k ? x : x + '-' + P;
                            var q = y || g;
                            var G = encodeURIComponent(q);
                            u += 1;
                            Object.assign(
                                p,
                                e(
                                    e(
                                        e(
                                            {
                                                originIndex: r,
                                                count: 0,
                                                fmtMarketPrice: O,
                                                fmtPrice: w,
                                                selectedSkuId: m <= 1 ? T[0] : '',
                                                imgUrl: (0, n.g)(p),
                                                quantity: _,
                                                skuNum: m,
                                                skuIdList: T,
                                                skuMap: M,
                                                categoryList: S,
                                                categoryListMap: I,
                                                allSkuImgUrlArray: A,
                                                collectionActivityNo: a,
                                                canPartHelpSell: l,
                                                isHelpSellAct: c
                                            },
                                            (0, n.a)(p, s)
                                        ),
                                        this.fm({
                                            costPriceYuanInterval: b,
                                            maxCommissionPrice: N,
                                            minCommissionPrice: H
                                        })
                                    ),
                                    {},
                                    {
                                        globalIdx: u
                                    }
                                )
                            );
                            Object.assign(t.skuMap, M);
                            t.list.push(h);
                            delete p.skuList;
                            t.goodsMap[h] = p;
                            Object.assign(p, {
                                index: d++
                            });
                            t.tabsMap[G]
                                ? (t.tabsMap[G].list.push(h), t.tabsMap[G].visibleCount++)
                                : (t.tabs.push(G),
                                  (t.tabsMap[G] = {
                                      categoryName: q,
                                      formatName: q,
                                      tabKey: G,
                                      list: [h],
                                      visibleCount: 1,
                                      showTopLine: t.tabs.length - 1 > 0
                                  }));
                            return t;
                        },
                        {
                            tabs: [],
                            tabsMap: {},
                            skuMap: {},
                            goodsMap: {},
                            list: []
                        }
                    );
                    return {
                        tabs: p,
                        tabsMap: g,
                        goodsMap: h,
                        list: v,
                        skuMap: y,
                        globalIdx: u
                    };
                },
                fm(t) {
                    var { costPriceYuanInterval: e, maxCommissionPrice: o, minCommissionPrice: s } = void 0 === t ? {} : t;
                    var a = '';
                    if (e[1] - 0 > 0) a = '成本价' + (e[0] === e[1] ? '¥' + e[0] : '¥' + e[0] + '-' + e[1]);
                    else if (o > 0) {
                        var n = i.N.price(s, 100);
                        var l = i.N.price(o, 100);
                        a = s === o ? '佣金¥' + n : '佣金¥' + n + '-' + l;
                    }
                    return {
                        fmtCommissionPrice: a
                    };
                },
                _handleCountChange: (0, i._)(function (t) {
                    var { deltaCount: o, goodsId: s, selectedSkuId: a, curCount: n = 0, goodsMap: c, skuMap: r, selectedList: d, selectSkuMap: u, collectionActivityNo: p } = t;
                    var that = this;
                    var { isB: h, $gray: v } = that;
                    var y = 0;
                    var f = e({}, u);
                    var S = r[a];
                    var I = c[s];
                    var { count: M = 0 } = f[a] || {};
                    y = n || M + o;
                    var { desensitizedQuantity: k } = S;
                    return (0, i.d)(
                        function () {
                            if (!h) {
                                return (0, i.f)(
                                    that.getAvaliableQuantity({
                                        desensitizedQuantity: k,
                                        quantityThreshold: v.quantityThreshold,
                                        currentCount: y,
                                        collectionActivityNo: p,
                                        goodsId: s,
                                        selectedSkuId: a
                                    }),
                                    function (t) {
                                        S.quantity = t;
                                    }
                                );
                            }
                        },
                        function () {
                            y = (0, l.c)({
                                deltaCount: o,
                                selectedSkuId: a,
                                curCount: n,
                                selectedList: d,
                                selectSkuMap: f,
                                skuInfo: S,
                                goodsInfo: I,
                                originDeltaCount: o
                            });
                            var t = [...d];
                            d.includes(a) ||
                                ((f[a] = {
                                    count: 0
                                }),
                                t.push(a));
                            var e = y > 0 ? y : 0;
                            y || (t = t.filter((t) => t !== a));
                            f[a].count = e;
                            var { totalCount: s, currentPrice: c } = t.reduce(
                                (t, e) => {
                                    var { count: i } = f[e];
                                    var { price: o } = r[e];
                                    t.totalCount += i;
                                    t.currentPrice += o * i;
                                    return t;
                                },
                                {
                                    totalCount: 0,
                                    currentPrice: 0
                                }
                            );
                            return {
                                nextSelectCount: e,
                                currentPrice: i.N.price(c, 100),
                                totalCount: s,
                                selectedList: t
                            };
                        }
                    );
                }),
                querySkus(t) {
                    var { selectedList: e, skuMap: i, selectSkuMap: o, goodsMap: s } = t;
                    return e
                        .map((t) =>
                            this.formatSubmitSku({
                                skuId: t,
                                skuMap: i,
                                selectSkuMap: o,
                                goodsMap: s
                            })
                        )
                        .filter((t) => t.goodsNum);
                },
                _handleSubmit(t) {
                    var { goodsList: e, goodsMap: o, skuMap: s, collectionActivityNo: a, selectedList: n, selectSkuMap: l } = t;
                    var c = e.filter((t) => (this.isB ? o[t].quantity : o[t].desensitizedQuantity) > 0);
                    if (0 !== c.length) {
                        var r = c.filter((t) => !!o[t].noStartGoodsSpike);
                        var d = c.filter((t) => !!o[t].hadEndGoodsSpike);
                        if (r.length + d.length !== c.length) {
                            var u = this.querySkus({
                                selectedList: n,
                                skuMap: s,
                                selectSkuMap: l,
                                goodsMap: o
                            });
                            if (0 === u.length && c.length > 1) {
                                this.$showToast({
                                    title: '请选择商品',
                                    icon: 'none'
                                });
                                return void this.s({
                                    scrollTop: 0
                                });
                            }
                            if (e.length >= 1) {
                                for (var p = 0; p < e.length; p++) {
                                    var g = o[e[p]] || {};
                                    if (g.minBuy && g.count < g.minBuy) {
                                        var h = (0, i.eK)(g.goodsName, 8);
                                        return this.$showToast({
                                            title: h + '，必须购买',
                                            icon: 'none'
                                        });
                                    }
                                }
                            }
                            if (!u.length && 1 === c.length) {
                                var v = o[c[0]];
                                if (v.skuIdList.length > 1) {
                                    this.$showToast({
                                        title: '请选择商品',
                                        icon: 'none'
                                    });
                                    return void this.s({
                                        scrollTop: 0
                                    });
                                }
                                var y = s[v.skuIdList[0]];
                                var { skuId: f } = y;
                                u = [
                                    this.formatSubmitSku({
                                        skuId: f,
                                        targetCount: 1
                                    })
                                ];
                            }
                            this.initPayResultListener();
                            this.has2Checkout ||
                                ((0, i.K)({
                                    type: 'order_filter',
                                    tags: {
                                        orderFilter: 'directOrder'
                                    }
                                }),
                                (this.has2Checkout = true));
                            (0, i.O)({
                                url: i.L.orderCheckout,
                                params: {
                                    is_from_live: 1,
                                    collection_activity_no: a
                                },
                                success: () => {
                                    i.J.trigger('acceptSkus', u);
                                }
                            });
                        } else {
                            this.$showToast({
                                title: '商品秒杀未开始或已结束'
                            });
                        }
                    } else {
                        this.$showToast({
                            title: '商品已售罄，不能购买',
                            icon: 'none'
                        });
                    }
                },
                formatSubmitSku(t) {
                    var { skuId: e, targetCount: i, skuMap: o, selectSkuMap: s, goodsMap: a } = t;
                    var { goodsId: n, priceYuan: l, selectSkuName: c, price: r } = o[e];
                    var { goodsName: d } = a[n];
                    var { count: u = 0 } = s[e] || {};
                    return {
                        skuId: e,
                        goodsId: n,
                        goodsNum: i || u || 0,
                        goodsName: d,
                        fmtPrice: l,
                        goodsSpecification: c,
                        price: r
                    };
                },
                fn(t) {
                    var { skuMap: o, goodsMap: s, selectSkuMap: a } = t;
                    var n = e({}, a);
                    var c = {};
                    var r = [];
                    var d = 0;
                    var u = 0;
                    var p = e({}, s);
                    Object.keys(p).map((t) => {
                        p[t].count = 0;
                    });
                    Object.keys(n).map((t) => {
                        if (o[t]) {
                            var { price: i, goodsId: s, quantity: a, desensitizedQuantity: g } = o[t];
                            var h = (0, l.g)({
                                count: n[t].count,
                                goodsInfo: p[s],
                                selectedList: r,
                                skuInfo: e(
                                    e({}, o[t]),
                                    {},
                                    {
                                        quantity: this.isB ? a : g
                                    }
                                ),
                                selectSkuMap: n
                            });
                            if (h) {
                                var v = parseInt(t, 10);
                                c[t] = e(
                                    e({}, n[t]),
                                    {},
                                    {
                                        count: h
                                    }
                                );
                                r.push(v);
                                d += h;
                                u += i * h;
                                p[s].count = (p[s].count || 0) + h;
                                p[s].selectedSkuId = v;
                            }
                        }
                    });
                    return {
                        selectedList: r,
                        totalCount: d,
                        currentPrice: i.N.price(u, 100),
                        selectSkuMap: c,
                        goodsMap: p
                    };
                }
            }
        });
        var v = {
            fo: (0, i._)(function () {
                var t;
                var that = this;
                var { liveInfo: { showId: s, externalSourceId: a } = {} } = that;
                if (s && a) {
                    return (0, i.f)(
                        ((t = {
                            data: {
                                ktt_show_id: s,
                                external_source_id: a
                            }
                        }),
                        (0, i.b)(
                            e(
                                {
                                    url: '/api/ktt_group/activity_feeds/query_live_show_help_sell_feeds',
                                    $c: true
                                },
                                t
                            )
                        )).catch(i.e),
                        function (t) {
                            var { result: { activityFeeds: e = [] } = {} } = t;
                            that.setData({
                                helpSellFeedsItemList: e.map((t) => (0, i.eL)(t))
                            });
                        }
                    );
                }
            }),
            fp: (0, i._)(function () {
                var that = this;
                if (!that._freshing) {
                    that._freshing = true;
                    that.setData({
                        triggerHelpSellRefresh: true
                    });
                    return (0, i.G)(
                        (0, o._)(
                            function () {
                                return (0, i.o)(function () {
                                    return (0, i.f)(that.fo(), function () {
                                        var { helpSellFeedsItemList: e = [], TOP_CATEGORY_MAP: i } = that;
                                        if (0 === e.length) {
                                            that.setData({
                                                topCategorySelected: i.BROADCAST_GOODS
                                            });
                                        }
                                    });
                                }, i.q);
                            },
                            function (e, i) {
                                that.setData({
                                    triggerHelpSellRefresh: false
                                });
                                that._freshing = false;
                                return (0, s._)(e, i);
                            }
                        )
                    );
                }
            })
        };
        var y = (0, i.b$)({
            d: {
                helpSellFeedsItemList: [],
                triggerHelpSellRefresh: false
            },
            m: e({}, v)
        });
        var f = {
            url: '/api/ktt_group/group_query/weak_auth/query_group_info_for_customer_for_live',
            auth: false,
            anti: 'antiContent',
            logFilter: p.f
        };
        var S = 50;
        var I = {
            BROADCAST_GOODS: 'broadcastGoods',
            HELP_TO_SELL: 'helpToSell'
        };
        var M = {
            directHelpSell: 6236677,
            editHelpSell: 6236678,
            goShoppingCart: 6236679
        };
        var k = [
            {
                id: I.BROADCAST_GOODS,
                title: '直播商品',
                scrollTop: 0
            },
            {
                id: I.HELP_TO_SELL,
                title: '我要帮卖',
                scrollTop: 0
            }
        ];
        (0, i.p)({
            b: [h, a.s, i.cc, y],
            p: {
                show: [
                    2,
                    false,
                    function (t) {
                        if (t && this.isHelpCommander && this.hasShow) {
                            this.fo();
                            (0, i.K)({
                                type: 'live_top_category_select',
                                tags: {
                                    liveTopCategorySelect: I.HELP_TO_SELL
                                }
                            });
                        }
                        this.hasShow = true;
                    }
                ],
                isB: [2, false],
                liveShowActivityVolist: [
                    4,
                    [],
                    function (t) {
                        if (Array.isArray(t) && t.length) {
                            this.s(e({}, this.so(t)));
                            this.si();
                        }
                    }
                ],
                isColoumTab: [2, true],
                liveInfo: [3, {}],
                isHelpCommander: [
                    2,
                    false,
                    (0, i._)(function (t) {
                        var that = this;
                        return (0, i.D)(function () {
                            if (t) {
                                return (0, i.f)(that.fo(), function () {
                                    var t = e({}, that.sp());
                                    if (that.helpSellFeedsItemList.length > 0) {
                                        t.topCategorySelected = I.HELP_TO_SELL;
                                    }
                                    that.s(t);
                                    that.queryMyAdminPerm(false, () => {
                                        that.s({
                                            canCreateModifyGroup: that.checkPerm('create_modify_group', false, true)
                                        });
                                    });
                                });
                            }
                        });
                    })
                ],
                trackingInfo: [3, {}],
                skuTrackingInfo: [3, {}],
                introGoodsInfo: [
                    3,
                    {},
                    function (t) {
                        var { goodsId: e, activityNo: i } = t || {};
                        var { isColoumTab: o } = this;
                        if (e && i) {
                            this.st(i);
                            if (o) {
                                this.handleTabSelect({
                                    detail: {
                                        value: i
                                    }
                                });
                            }
                        }
                    }
                ]
            },
            d: {
                TOP_CATEGORY_MAP: I,
                tracking: M,
                recUniversalSrc: '10',
                topCategoryList: k,
                selectTabKey: '',
                loadActivityIndex: 0,
                showTopCategory: true,
                topCategorySelected: I.BROADCAST_GOODS,
                activityLoadIndexMap: {},
                showSkuSelector: false,
                selectGoodsInfo: {},
                activityInfoMap: {},
                curGoodsSkuMap: {},
                topCategoryTabs: [],
                topCategoryTabsMap: {},
                curActivityNo: '',
                shoppingCartLevel: {
                    'z-index': 9990
                },
                $gray: {
                    quantityThreshold: 200
                },
                activityNoList: [],
                activityTabsMap: {},
                hasMore: false,
                loadFinish: false,
                isLoading: false,
                triggerRefresh: false,
                scrollTop: 0,
                introGoodsInfo: {},
                curIntroGoodsId: '',
                introLock: false
            },
            lifetimes: {},
            hasShow: false,
            goodsIdx: 1,
            _freshing: false,
            activityNoList: '',
            m: {
                sf(t) {
                    (0, i.O)({
                        url: i.L.shoppingCart
                    });
                    this.$click({
                        page_el_sn: M.goShoppingCart
                    });
                },
                sg() {
                    var { isB: t } = this;
                    (0, i.O)({
                        url: t ? i.L.allOrderManage : i.L.myOrderList
                    });
                },
                sh: (0, i._)(function () {
                    var that = this;
                    if (!that._freshing) {
                        that.goodsIdx = 0;
                        that._freshing = true;
                        that.s({
                            triggerRefresh: true
                        });
                        return (0, i.G)(
                            (0, o._)(
                                function () {
                                    return (0, i.o)(function () {
                                        return (0, i.f)(that.loadLiveBindActivityList(), function () {
                                            var { isColoumTab: o, selectTabKey: s, activityNoList: a } = that;
                                            var n = a[0] || '';
                                            var l = {
                                                hasMore: true,
                                                loadActivityIndex: 0
                                            };
                                            if (o) {
                                                n = a.includes(s) ? s : n;
                                                l.selectTabKey = n;
                                            }
                                            l.activityLoadIndexMap = t({}, '' + n, S);
                                            return (0, i.f)(
                                                that.getActivityInfo({
                                                    collectionActivityNo: n
                                                }),
                                                function () {
                                                    that.s(l);
                                                }
                                            );
                                        });
                                    }, i.q);
                                },
                                function (t, i) {
                                    that.s({
                                        triggerRefresh: false
                                    });
                                    that._freshing = false;
                                    return (0, s._)(t, i);
                                }
                            )
                        );
                    }
                }),
                loadLiveBindActivityList: function () {
                    var that = this;
                    return (0, i.f)(
                        (0, i.o)(function () {
                            var { isColoumTab: s, liveInfo: a } = that;
                            var { showId: n, externalSourceId: l } = a || {};
                            if (l && n) {
                                return (0, i.f)(
                                    (0, r.q)({
                                        data: {
                                            ktt_show_id: n,
                                            external_source_id: l
                                        }
                                    }),
                                    function (a) {
                                        var { liveShowActivityVolist: n, listStyle: l } = (0, i.k)(a, 'result.liveShowConfigVo') || {};
                                        that.activityNoList = (n || []).map((t) => t.activityNo);
                                        var c = e(
                                            e({}, that.so(n || [])),
                                            {},
                                            {
                                                isColoumTab: !l
                                            }
                                        );
                                        if (s !== c.isColoumTab) {
                                            c.activityLoadIndexMap = t({}, '' + that.activityNoList[0], S);
                                            c.loadActivityIndex = 0;
                                        }
                                        that.s(c);
                                    }
                                );
                            }
                        }, i.q)
                    );
                },
                si: (0, i._)(function () {
                    var that = this;
                    var o = that.activityNoList[0] || '';
                    if (o) {
                        that.goodsIdx = 0;
                        return (0, i.f)(
                            that.getActivityInfo({
                                collectionActivityNo: o
                            }),
                            function () {
                                that.s({
                                    selectTabKey: o,
                                    loadActivityIndex: 0,
                                    activityLoadIndexMap: t({}, '' + o, S),
                                    hasMore: true,
                                    loadFinish: true
                                });
                            }
                        );
                    }
                }),
                loadMoreCacheList: (0, i._)(function () {
                    var that = this;
                    var { isColoumTab: o, loadActivityIndex: s, activityInfoMap: a, activityNoList: n, activityLoadIndexMap: l, selectTabKey: c } = that;
                    var r = o ? c : n[s];
                    var d = (0, i.k)(a, r + '.goodsList.length') || 0;
                    var u = l[r] < d;
                    var p = Math.min(l[r] + S, d);
                    return (0, i.D)(function () {
                        if (!o) {
                            return (0, i.D)(function () {
                                if (!u) {
                                    var o = n[s + 1];
                                    var a = !!o;
                                    return (0, i.D)(function () {
                                        if (a) {
                                            return (0, i.f)(
                                                that.getActivityInfo({
                                                    collectionActivityNo: o
                                                }),
                                                function () {
                                                    that.s(
                                                        t(
                                                            t(
                                                                {
                                                                    hasMore: true
                                                                },
                                                                'activityLoadIndexMap.' + o,
                                                                S
                                                            ),
                                                            'loadActivityIndex',
                                                            s + 1
                                                        )
                                                    );
                                                }
                                            );
                                        }
                                        that.s({
                                            hasMore: false
                                        });
                                    });
                                }
                                that.s(t(t({}, 'activityLoadIndexMap.' + r, p), 'hasMore', true));
                            });
                        }
                        that.s(t(t({}, 'activityLoadIndexMap.' + r, p), 'hasMore', u));
                    });
                }),
                getActivityInfo(o) {
                    var { collectionActivityNo: s } = o;
                    var that = this;
                    var { isB: l, isLoading: c } = this;
                    if (!c && s) {
                        this.s({
                            isLoading: true
                        });
                        var r = l ? u.g : f;
                        this.$baseRequest(
                            e(
                                e({}, r),
                                {},
                                {
                                    data: {
                                        collectionActivityNo: s
                                    }
                                }
                            )
                        )
                            .then((o) => {
                                var {
                                    goodsInfoWithSkuVoList: a = [],
                                    serverTime: c,
                                    status: r,
                                    title: d,
                                    showGoodsStockType: u,
                                    activityType: p,
                                    helpSellCopyActivity: g,
                                    canMultiCopyHs: h,
                                    multiCopyHs: v,
                                    canMultiLevelHelpSell: y,
                                    isDesignateToHelpSell: f
                                } = (0, i.k)(o || {}, 'result') || {};
                                var { canPartHelpSell: S, isHelpSellAct: I } = this.sj({
                                    activityType: p,
                                    helpSellCopyActivity: g,
                                    canMultiCopyHs: h,
                                    multiCopyHs: v,
                                    canMultiLevelHelpSell: y,
                                    isDesignateToHelpSell: f
                                });
                                var M = (a || []).filter((t) => {
                                    var { quantity: e, desensitizedQuantity: i, goodsStatus: o } = t;
                                    return o !== n.G.OFF_SHELVE && (l ? e : i) > 0;
                                });
                                var {
                                    goodsMap: k,
                                    list: L,
                                    skuMap: C,
                                    globalIdx: m
                                } = this.fl(M || [], {
                                    serverTime: c,
                                    collectionActivityNo: s,
                                    canPartHelpSell: S,
                                    isHelpSellAct: I,
                                    startIdx: this.goodsIdx
                                });
                                this.goodsIdx = m;
                                this.s(
                                    t(
                                        t(
                                            t(
                                                {},
                                                'activityInfoMap.' + s,
                                                e(
                                                    {
                                                        goodsList: L,
                                                        skuMap: C,
                                                        serverTime: c,
                                                        status: r,
                                                        title: d,
                                                        showGoodsStockType: u
                                                    },
                                                    this.sl({
                                                        collectionActivityNo: s,
                                                        skuMap: C,
                                                        goodsMap: k
                                                    })
                                                )
                                            ),
                                            'loadFinish',
                                            true
                                        ),
                                        'isLoading',
                                        false
                                    )
                                );
                            })
                            .catch(
                                (0, i._)(function (t) {
                                    that.s({
                                        loadFinish: true,
                                        isLoading: false
                                    });
                                    var { errorMsg: e } = t;
                                    return (0, i.D)(function () {
                                        if ((e || '').indexOf('非社群团员') >= 0) {
                                            return (0, i.f)(
                                                (0, i.aj)({
                                                    title: e,
                                                    icon: 'none'
                                                }),
                                                function () {
                                                    (0, i.dz)({
                                                        url: i.L.index
                                                    });
                                                }
                                            );
                                        }
                                    });
                                })
                            );
                    }
                },
                sj(t) {
                    var { activityType: e, helpSellCopyActivity: o, canMultiCopyHs: s, multiCopyHs: a, canMultiLevelHelpSell: n, isDesignateToHelpSell: l } = void 0 === t ? {} : t;
                    var c = s && a === i.co.SECOND && o && o.status;
                    return {
                        isHelpSellAct:
                            (e === i.cm.DISTRIBUTION && o && o.status) ||
                            c ||
                            (e === i.cm.SHRAE_HELP_SELL && o && o.status === i.cn.HAS_SHARE_SELL) ||
                            (n && e === i.cm.DISTRIBUTION_HELPER && o && o.status === i.cn.HAS_SHARE_SELL),
                        canPartHelpSell: l || (o && o.isDesignateToHelpSell)
                    };
                },
                close() {
                    var { topCategoryList: t } = this;
                    t.forEach((t) => {
                        t.scrollTop = 0;
                    });
                    this.s({
                        topCategoryList: t
                    });
                    this.t('hideGoodsListPanel');
                },
                sk(t) {
                    var { scrollTop: e, idx: o } = (0, i.g)(t);
                    k[o].scrollTop = e;
                },
                sl(t) {
                    var { collectionActivityNo: i, skuMap: o = {}, goodsMap: s } = t;
                    var { activityInfoMap: a } = this;
                    if (a[i]) {
                        var { selectedList: n = [], selectSkuMap: l } = a[i];
                        return n.length
                            ? (n || []).reduce(
                                  (t, i) => {
                                      var { goodsId: a } = o[i] || {};
                                      var { count: n = 0 } = l[i] || {};
                                      if (a && s[a]) {
                                          t.selectedList.push(i);
                                          t.selectSkuMap[i] = e({}, l[i]);
                                          t.goodsMap[a].count = n;
                                      }
                                      return t;
                                  },
                                  {
                                      selectedList: [],
                                      selectSkuMap: {},
                                      goodsMap: s
                                  }
                              )
                            : {
                                  selectedList: [],
                                  selectSkuMap: {},
                                  goodsMap: s
                              };
                    }
                    return {
                        selectedList: [],
                        selectSkuMap: {},
                        goodsMap: s
                    };
                },
                handleTabSelect: (0, i._)(function (e) {
                    var that = this;
                    var { value: s } = (0, i.g)(e);
                    var { selectTabKey: a, trackingInfo: n } = that;
                    if (s !== a) {
                        return (0, i.f)(
                            that.getActivityInfo({
                                collectionActivityNo: s
                            }),
                            function () {
                                that.s(
                                    t(
                                        t(
                                            {
                                                selectTabKey: s
                                            },
                                            'activityLoadIndexMap.' + s,
                                            S
                                        ),
                                        'hasMore',
                                        true
                                    )
                                );
                                if (n.categoryTab) {
                                    that.$click({
                                        page_el_sn: n.categoryTab
                                    });
                                }
                            }
                        );
                    }
                }),
                sm() {
                    var { trackingInfo: t } = this;
                    if (t.categoryTab) {
                        this.$impr({
                            page_el_sn: t.categoryTab
                        });
                    }
                },
                initPayResultListener() {
                    i.J.cancel('payResult');
                    i.J.listen('payResult', (t) => {
                        if (t && t.result) {
                            this.$showToast({
                                title: '购买成功',
                                icon: 'none'
                            });
                        }
                        this.close();
                        this.fy();
                    });
                },
                fy() {
                    var { activityInfoMap: e, selectTabKey: i } = this;
                    var { goodsMap: o = {} } = e[i] || {};
                    Object.keys(o).forEach((t) => {
                        o[t].count = 0;
                    });
                    this.s(t(t(t({}, 'activityInfoMap.' + i + '.goodsMap', o), 'activityInfoMap.' + i + '.selectedList', []), 'activityInfoMap.' + i + '.selectSkuMap', {}));
                },
                handleSubmit() {
                    var { isColoumTab: t, selectTabKey: e, activityInfoMap: o, activityNoList: s } = this;
                    if (t) {
                        this.sn({
                            collectionActivityNo: e
                        });
                    } else {
                        var a = s.filter((t) => ((0, i.k)(o || {}, t + '.selectedList') || []).length);
                        a.length > 1
                            ? this.sf()
                            : 1 === a.length
                            ? (this.sn({
                                  collectionActivityNo: a[0]
                              }),
                              this.s({
                                  selectTabKey: a[0]
                              }))
                            : this.$showToast({
                                  title: '请选择商品',
                                  icon: 'none'
                              });
                    }
                },
                sn(t) {
                    var { collectionActivityNo: e } = t;
                    var { activityInfoMap: i } = this;
                    var { goodsList: o, goodsMap: s, skuMap: a, selectedList: n = [], selectSkuMap: l } = i[e] || {};
                    n.length
                        ? this._handleSubmit({
                              goodsList: o,
                              goodsMap: s,
                              skuMap: a,
                              collectionActivityNo: e,
                              selectedList: n,
                              selectSkuMap: l
                          })
                        : this.$showToast({
                              title: '请选择商品',
                              icon: 'none'
                          });
                },
                closeSkuSelector() {
                    this.s({
                        showSkuSelector: false
                    });
                },
                handleShowDetailById(t) {
                    var { id: e, collectionActivityNo: o, onlyBuy: s } = (0, i.g)(t);
                    var { activityInfoMap: a } = this;
                    var { goodsMap: n } = a[o] || {};
                    var l = n[e];
                    if (l) {
                        this.s({
                            showSkuSelector: true,
                            selectGoodsInfo: l,
                            curActivityNo: o,
                            onlyDirectBuy: !!s
                        });
                    }
                },
                handleCountChange: (0, i.bM)(
                    (0, i._)(function (o) {
                        var { deltaCount: s, goodsId: a, selectedSkuId: n, curCount: l = 0, collectionActivityNo: c, toOrder: r } = o;
                        var that = this;
                        var { activityInfoMap: u } = that;
                        var { goodsMap: p, selectedList: g = [], selectSkuMap: h = {}, skuMap: v, goodsList: y } = u[c] || {};
                        var { count: f = 0 } = h[n] || {};
                        return (0, i.d)(
                            function () {
                                if (!r) {
                                    return (0, i.f)(
                                        that._handleCountChange({
                                            deltaCount: s,
                                            goodsId: a,
                                            selectedSkuId: n,
                                            curCount: l,
                                            goodsMap: p,
                                            skuMap: v,
                                            selectedList: g,
                                            selectSkuMap: h,
                                            collectionActivityNo: c
                                        }),
                                        function (e) {
                                            var { nextSelectCount: o, selectedList: s } = e;
                                            var l = 'activityInfoMap.' + c;
                                            var { count: r = 0 } = p[a] || {};
                                            var u = r + o - f;
                                            that.s(
                                                t(
                                                    t(t(t({}, l + '.selectedList', s), l + '.selectSkuMap.' + n + '.count', o), l + '.goodsMap.' + a + '.count', u),
                                                    l + '.goodsMap.' + a + '.selectedSkuId',
                                                    n
                                                )
                                            );
                                            that.updateSkuAmount(c, a, n, o).catch(i.e);
                                        }
                                    );
                                }
                                that._handleSubmit({
                                    goodsList: y,
                                    goodsMap: e(
                                        e({}, (0, i.dB)(p)),
                                        {},
                                        t(
                                            {},
                                            a,
                                            e(
                                                e({}, p[a]),
                                                {},
                                                {
                                                    selectedSkuId: n,
                                                    count: s
                                                }
                                            )
                                        )
                                    ),
                                    skuMap: v,
                                    collectionActivityNo: c,
                                    selectedList: [n],
                                    selectSkuMap: e(
                                        e({}, (0, i.dB)(h)),
                                        {},
                                        t({}, n, {
                                            count: s
                                        })
                                    )
                                });
                            },
                            function () {
                                that.hasAddOperate ||
                                    ((0, i.K)({
                                        type: 'order_filter',
                                        tags: {
                                            orderFilter: 'addGoods'
                                        }
                                    }),
                                    (that.hasAddOperate = true));
                            }
                        );
                    })
                ),
                ft(e) {
                    var { goodsId: o, collectionActivityNo: s } = (0, i.g)(e);
                    var a = 'activityInfoMap.' + s;
                    if (o) {
                        this.s(t(t({}, a + '.goodsMap.' + o + '.noStartGoodsSpike', false), a + 'goodsMap.' + o + '.goodsSpikeGoing', true));
                    }
                },
                fu(e) {
                    var { goodsId: o, collectionActivityNo: s } = (0, i.g)(e);
                    var a = 'activityInfoMap.' + s;
                    if (o) {
                        this.s(t(t({}, a + '.goodsMap.' + o + '.hadEndGoodsSpike', true), a + '.goodsMap.' + o + '.goodsSpikeGoing', false));
                    }
                },
                so: (t) =>
                    (t || []).reduce(
                        (t, e, i) => {
                            var { activityNo: o, title: s } = e;
                            t.activityNoList.push(o);
                            t.activityTabsMap[o] = {
                                formatName: i + 1 + '-' + (0, d.g)(s, 8),
                                title: s,
                                tabKey: o
                            };
                            return t;
                        },
                        {
                            activityNoList: [],
                            activityTabsMap: {}
                        }
                    ),
                sp: () =>
                    k.reduce(
                        (t, e) => {
                            var { id: i, title: o } = e;
                            t.topCategoryTabs.push(i);
                            t.topCategoryTabsMap[i] = {
                                formatName: o,
                                tabKey: i
                            };
                            return t;
                        },
                        {
                            topCategoryTabs: [],
                            topCategoryTabsMap: {}
                        }
                    ),
                sq(t) {
                    var { value: e } = (0, i.g)(t);
                    var { topCategorySelected: o } = this;
                    (0, i.K)({
                        tags: {
                            type: 'live_top_category_select',
                            liveTopCategorySelect: e
                        }
                    });
                    if (e !== o) {
                        this.s({
                            topCategorySelected: e,
                            topCategoryList: k
                        });
                    }
                },
                sr() {
                    this.close();
                    this.t('onEditSetting');
                },
                ss(t) {
                    var { activityNo: e } = (0, i.g)(t);
                    var { isB: o } = this;
                    (0, i.bK)(e, {
                        isSelf: o
                    });
                },
                handleIntroGoods: (0, i._)(function (t) {
                    var that = this;
                    var { goodsId: o, collectionActivityNo: s, isStart: a } = (0, i.g)(t);
                    var { liveInfo: n } = that;
                    var { showId: l } = n || {};
                    if (!that.introLock) {
                        that.introLock = true;
                        that.$showLoading();
                        return (0, i.G)(
                            (0, i.o)(
                                function () {
                                    return (0, i.f)(
                                        that.$baseRequest({
                                            url: '/api/ktt_group/live_show/introduce_goods',
                                            $c: true,
                                            data: {
                                                ktt_show_id: l,
                                                goods_id: o,
                                                activity_no: s,
                                                operate_type: a ? 0 : 1
                                            }
                                        }),
                                        function (t) {
                                            that.$hideLoading();
                                            if (null == t ? void 0 : t.success) {
                                                that.$showToast({
                                                    title: a ? '开始讲解' : '讲解结束'
                                                });
                                            }
                                            that.t('onIntroGoods', {
                                                introGoodsInfo: a
                                                    ? {
                                                          goodsId: o,
                                                          activityNo: s
                                                      }
                                                    : {}
                                            });
                                            that.introLock = false;
                                        }
                                    );
                                },
                                function () {
                                    that.$hideLoading();
                                    that.introLock = false;
                                }
                            )
                        );
                    }
                }),
                st: (0, i._)(function (o) {
                    var that = this;
                    return (0, i.G)(
                        (0, i.o)(
                            function () {
                                var { isB: a } = that;
                                var l = a ? u.g : f;
                                return (0, i.f)(
                                    that.$baseRequest(
                                        e(
                                            e({}, l),
                                            {},
                                            {
                                                data: {
                                                    collectionActivityNo: o
                                                }
                                            }
                                        )
                                    ),
                                    function (l) {
                                        var {
                                            goodsInfoWithSkuVoList: c = [],
                                            serverTime: r,
                                            status: d,
                                            title: u,
                                            showGoodsStockType: p,
                                            activityType: g,
                                            helpSellCopyActivity: h,
                                            canMultiCopyHs: v,
                                            multiCopyHs: y,
                                            canMultiLevelHelpSell: f,
                                            isDesignateToHelpSell: S
                                        } = (0, i.k)(l || {}, 'result') || {};
                                        var { canPartHelpSell: I, isHelpSellAct: M } = that.sj({
                                            activityType: g,
                                            helpSellCopyActivity: h,
                                            canMultiCopyHs: v,
                                            multiCopyHs: y,
                                            canMultiLevelHelpSell: f,
                                            isDesignateToHelpSell: S
                                        });
                                        var k = (c || []).filter((t) => {
                                            var { quantity: e, desensitizedQuantity: i, goodsStatus: o } = t;
                                            return o !== n.G.OFF_SHELVE && (a ? e : i) > 0;
                                        });
                                        var L = 0;
                                        var { activityInfoMap: C } = that;
                                        if (C[o]) {
                                            var { goodsList: m, goodsMap: _ } = C[o];
                                            var T = m[0];
                                            if (null == _ ? void 0 : _[T]) {
                                                var { globalIdx: A } = _[T];
                                                L = Math.max(A - 1, 0);
                                            }
                                        }
                                        var {
                                            goodsMap: b,
                                            list: N,
                                            skuMap: H
                                        } = that.fl(k || [], {
                                            serverTime: r,
                                            collectionActivityNo: o,
                                            canPartHelpSell: I,
                                            isHelpSellAct: M,
                                            startIdx: L
                                        });
                                        that.s(
                                            t(
                                                {},
                                                'activityInfoMap.' + o,
                                                e(
                                                    {
                                                        goodsList: N,
                                                        skuMap: H,
                                                        serverTime: r,
                                                        status: d,
                                                        title: u,
                                                        showGoodsStockType: p
                                                    },
                                                    that.sl({
                                                        collectionActivityNo: o,
                                                        skuMap: H,
                                                        goodsMap: b
                                                    })
                                                )
                                            )
                                        );
                                    }
                                );
                            },
                            function (t) {
                                that.$error({
                                    msg: 'query live info',
                                    data: t
                                });
                            }
                        )
                    );
                }),
                showCurIntroGoods: (0, i._)(function (t, e) {
                    var that = this;
                    return (0, i.G)(
                        (0, i.o)(
                            function () {
                                return (0, i.f)(that.st(e), function () {
                                    that.handleShowDetailById({
                                        detail: {
                                            id: t,
                                            collectionActivityNo: e
                                        }
                                    });
                                });
                            },
                            function (t) {
                                that.$error({
                                    msg: 'show live intro error',
                                    data: t
                                });
                            }
                        )
                    );
                }),
                su(t) {
                    var { handBuySkuInfo: e, collectionActivityNo: o } = (0, i.g)(t);
                    var { skuId: s, count: a, goodsId: n } = e;
                    this.handleCountChange({
                        deltaCount: a,
                        goodsId: n,
                        selectedSkuId: s,
                        collectionActivityNo: o,
                        toOrder: true
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/ef.js'
    }
);
require('./packageA/$/ef.js');
__wxRoute = 'packageA/$/ei';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/ei.js';
define(
    'packageA/$/ei.js',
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

        var e = require('../../c');
        require('../../n/bh/a');
        var s = 'https://promotion.pddpic.com/promo/ktt/wx/4d4f.png.slim.png';
        (0, e.p)({
            b: [e.Z],
            options: {
                multipleSlots: true
            },
            p: {
                goodsInfo: [3, {}],
                selectedSkuId: [1, 0],
                skuMap: [3, {}],
                isAcg: [2, false]
            },
            d: {
                total: 0,
                goodsImg: s,
                curIdx: 0,
                showPreview: false,
                showGoodsImg: false
            },
            lifetimes: {
                attached() {
                    this.$impr({
                        page_el_sn: 9925432
                    });
                    var {
                        selectedSkuId: e,
                        goodsInfo: { skuIdList: t, goodsCover: d },
                        isAcg: o
                    } = this;
                    var c = t.findIndex((s) => s === e);
                    var i = t.length;
                    this.s({
                        curIdx: c > 0 ? c : 0,
                        total: e ? i : i + 1,
                        goodsImg: d || (o ? 'https://promotion.pddpic.com/promo/ktt/wx/56df.png.slim.png' : s),
                        showPreview: true,
                        showGoodsImg: !e
                    });
                }
            },
            m: {
                handleChange(s) {
                    var { current: t } = (0, e.g)(s);
                    this.s({
                        curIdx: t
                    });
                    var { selectedSkuId: d, selectedSkusText: o } = this.s2();
                    this.t('change', {
                        selectedSkuId: d,
                        selectedSkusText: o
                    });
                },
                close() {
                    var { selectedSkuId: e, selectedSkusText: s } = this.s2();
                    this.t('close', {
                        skuId: e,
                        selectedSkuId: e,
                        selectedSkusText: s
                    });
                },
                s2() {
                    var {
                        curIdx: e,
                        goodsInfo: { skuIdList: s },
                        selectedSkuId: t,
                        skuMap: d
                    } = this;
                    var o = t ? e : e - 1;
                    var c = o >= 0 ? s[o] : '';
                    var i = '';
                    if (c) {
                        i = '已选择：' + (d[c] || {}).skuName;
                    }
                    return {
                        selectedSkuId: c,
                        selectedSkusText: i
                    };
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/ei.js'
    }
);
require('./packageA/$/ei.js');
__wxRoute = 'packageA/$/ej';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/ej.js';
define(
    'packageA/$/ej.js',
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

        var t = require('../../@babel/runtime/a');
        var e = require('../../@babel/runtime/w');
        var i = require('../../c');
        var s = require('e5');
        var o = require('jn');
        var a = require('lj');
        var r = require('mw');
        var n = require('gh');
        var d = require('gi');
        var u = require('fq');
        var l = require('a0');
        var c = require('f');
        var h = require('mp');
        var g = require('y');
        var S = require('ht');
        var m = require('hu');
        function p(t) {
            var { categoryList: e, categoryListMap: i, skuIdList: s, skuMap: o } = t;
            var a = Object.keys(o).reduce((t, e) => {
                var { specList: i } = o[e];
                t[i.map((t) => t.specId).join(',')] = e;
                return t;
            }, {});
            return e.length
                ? e
                      .reduce((t, e) => {
                          var s = [];
                          t.length
                              ? t.map((t) => {
                                    i[e].forEach((e) => {
                                        s.push(t + ',' + e.specId);
                                    });
                                })
                              : i[e].forEach((t) => {
                                    s.push(t.specId);
                                });
                          return s;
                      }, [])
                      .map((t) => a[t])
                      .filter((t) => !!t)
                : s;
        }
        var { screenHeight: k } = (0, i.b4)();
        var v = Math.ceil((0, i.I)(470));
        var I = -Math.ceil(0.3 * k);
        var y = {
            SKU_SELECTOR_COUNTER: 4350311
        };
        (0, i.p)({
            b: [c.o, h.d, g.q, i.a],
            p: {
                useDirectBuy: [2, false],
                showFixedAnimation: [2, true],
                show: [
                    2,
                    false,
                    function (t, e) {
                        if (t && t !== e) {
                            var i = {
                                scrollTop: 0,
                                skuSpecSelectorVisible: true,
                                showFixedAnimation: false,
                                isReminded: false,
                                isFixTop: false
                            };
                            var {
                                selectedSkuId: s,
                                targetSelectedSkuId: o,
                                skuMap: a,
                                goodsInfo: { skuIdList: n, categoryList: d, categoryListMap: u, goodsId: l },
                                disableDefaultSpec: c,
                                goodsRemindedMap: h,
                                isSingleDirectBuy: g
                            } = this;
                            if (h[l]) {
                                i.isReminded = h[l].isReminded;
                            }
                            if (s && s !== o)
                                Object.assign(i, {
                                    targetSelectedSkuId: s
                                });
                            else if (!s && !a[o]) {
                                var S = '';
                                if (d.length <= 1 && !c) {
                                    S =
                                        (0, r.g)({
                                            skuIdList: p({
                                                categoryList: d,
                                                categoryListMap: u,
                                                skuIdList: n,
                                                skuMap: a
                                            }),
                                            skuMap: a
                                        })[0] || '';
                                }
                                Object.assign(i, {
                                    targetSelectedSkuId: S
                                });
                            }
                            var m = (n || [])
                                .map((t) => {
                                    var { skuQuantityIdentifyUrl: e, skuName: i } = a[t] || {};
                                    return {
                                        skuQuantityIdentifyUrl: e,
                                        skuName: i
                                    };
                                })
                                .filter((t) => !!t.skuQuantityIdentifyUrl);
                            Object.assign(i, {
                                isFixTop: !g,
                                skuCertificationList: m
                            });
                            this.s(i, () => {
                                if (i.isFixTop) {
                                    this.doingAnimation = false;
                                    this.getGoodsNameHeight();
                                    this.queryScrollAbout();
                                }
                            });
                            this.triggerImpr();
                        }
                    }
                ],
                disableDefaultSpec: [2, false],
                enableAssist: [2, false],
                purchasedNum: [1, 0],
                groupBuyCanUse: [2, false],
                spikeCanUse: [2, false],
                selectedSkuId: [1, 0],
                orderGroupSn: [0, ''],
                collectionActivityNo: [0, ''],
                selectedList: [4, []],
                query: [3, {}],
                goodsInfo: [3, {}],
                skuMap: [3, {}],
                selectSkuMap: [3, {}],
                slow: [2, true],
                singleGroupBuyShareData: [3, {}],
                status: [1, i.M.DOING],
                noDetail: [2, false],
                nototal: [2, false],
                showImgMark: [2, false],
                isActivityC: [2, false],
                canSimpleGoodsShare: [2, false],
                watermark: [3, {}],
                showGoodsStockType: [1, u.S.LIMIT_20_SHOW],
                authGoodsStock: [2, false],
                trackingRole: [1, 0],
                inActivity: [2, false],
                isB: [2, false],
                goodsRemindedMap: [
                    3,
                    {},
                    function (t) {
                        var {
                            goodsInfo: { goodsId: e }
                        } = this;
                        if (t[e]) {
                            this.s({
                                isReminded: t[e].isReminded
                            });
                        }
                    }
                ],
                isSingleDirectBuy: [2, false],
                onlyDirectBuy: [2, false],
                goodsLimitBuyNum: [1, a.L],
                groupVideoDownloadMod: [2, false],
                showCommissionPrice: [2, false],
                skuTrackingInfo: [3, {}],
                captainUserNo: [0, ''],
                barrageList: [4, []],
                deliveryTimeType: [
                    1,
                    0,
                    function (t) {
                        (t !== S.E.Hours24 && t !== S.E.Hours48) ||
                            this.s({
                                promiseTips: '团长承诺：下单后' + m.E[t] + '内发货'
                            });
                    }
                ],
                participateCount: [1, 0]
            },
            _videoPlayTimeMap: {},
            observer: null,
            d: {
                ActivityStatus: i.M,
                ASSIST_STATUS: n.A,
                GOODS_ACTIVITY_TYPE: d.G,
                STAR_GOODS_MARK_ID: s.S,
                skuSpecSelectorVisible: false,
                targetSelectedSkuId: '',
                targetSkuImage: '',
                selectedSkusText: '',
                skuPriceText: '',
                groupPriceInYuan: '',
                scrollTop: 0,
                drawIsEnable: false,
                localSelectSkuCountMap: {},
                isPlayingVideo: false,
                showIncreaseBtns: false,
                goodsNameHeight: '',
                isReminded: false,
                currentAmount: 0,
                doingAnimation: false,
                $gray: {
                    quantityThreshold: 200
                },
                videoPauseMap: {},
                videoObserverTop: I,
                videoObserverBottom: v,
                currentPlayVideoIndex: -1,
                promiseTips: '',
                showSkuCertificationPanel: false
            },
            lifetimes: {
                created() {
                    this._videoPlayTimeMap = {};
                },
                detached() {
                    this.mt(this.currentPlayVideoIndex);
                }
            },
            pageLifetimes: {
                hide() {
                    this.mt(this.currentPlayVideoIndex);
                }
            },
            m: {
                move() {},
                closeSkuSelector() {
                    var { skuTrackingInfo: t } = this;
                    if (t.close) {
                        this.$click({
                            page_el_sn: t.close
                        });
                    }
                    this.t('close');
                    this.s({
                        skuSpecSelectorVisible: false,
                        localSelectSkuCountMap: {},
                        goodsNameHeight: 0
                    });
                },
                kA() {
                    var t;
                    var { show: e } = this;
                    e ||
                        (this.observer && ((this.doingAnimation = false), null === (t = this.observer) || void 0 === t || t.disconnect(), (this.observer = null)),
                        this.s({
                            isPlayingVideo: false,
                            showFixedAnimation: false,
                            isFixTop: false,
                            scrollTop: 0,
                            skuSpecSelectorVisible: false
                        }));
                },
                previewImage(t) {
                    var { current: e, urls: i } = t;
                    var { watermark: s } = this;
                    var { currentUrl: o, urlList: a } = (0, l.g)({
                        current: e,
                        urls: i,
                        watermark: s
                    });
                    uni.previewImage({
                        current: o,
                        urls: a
                    });
                },
                handleSelectedSkuIdChange(s) {
                    var { selectedSkuId: o, targetSkuImage: r, skuPriceText: n, groupPriceInYuan: d = '', selectedSkusText: u } = (0, i.g)(s);
                    var { skuMap: l, selectedList: c, goodsInfo: h, selectSkuMap: g, localSelectSkuCountMap: S, goodsLimitBuyNum: m, isB: p } = this;
                    var k = {
                        targetSelectedSkuId: o,
                        targetSkuImage: r,
                        skuPriceText: n,
                        groupPriceInYuan: d,
                        selectedSkusText: u
                    };
                    if (o) {
                        var { price: v = 0, quantity: I, desensitizedQuantity: y } = l[o];
                        var f =
                            (0, i.k)(S, '' + o) ||
                            (0, a.g)({
                                count: 1,
                                goodsInfo: h,
                                selectedList: c,
                                skuInfo: e(
                                    e({}, l[o]),
                                    {},
                                    {
                                        quantity: p ? I : y
                                    }
                                ),
                                selectSkuMap: g,
                                fromSkuSelector: true,
                                customLimitBuyNum: m
                            });
                        Object.assign(k, {
                            localSelectSkuCountMap: t({}, o, f),
                            currentAmount: +i.N.price(f * v, 100)
                        });
                    }
                    this.s(k);
                },
                s3() {
                    var { goodsInfo: t, status: e, isSingleDirectBuy: s, isB: o } = this;
                    var a = e === i.M.STOPPED;
                    var r = e === i.M.DOING;
                    var n = e === i.M.DELETE;
                    var { desensitizedQuantity: d, quantity: u } = t;
                    var l = o ? u : d;
                    return (
                        !!(t.noStartGoodsSpike || a || n || (r && 0 === l) || t.hadEndGoodsSpike || (t.startBuy && l < t.startBuy) || s || t.isOffShelves) &&
                        (a
                            ? this.showToast({
                                  title: '团购已结束'
                              })
                            : (r && 0 === l) || t.hadEndGoodsSpike || (t.startBuy && l < t.startBuy)
                            ? this.showToast({
                                  title: '商品已抢光'
                              })
                            : n
                            ? this.showToast({
                                  title: '团已删除'
                              })
                            : s
                            ? this.showToast({
                                  title: '卡券类商品单次限购1件。如需购买多件，请多次下单'
                              })
                            : t.isOffShelves &&
                              this.showToast({
                                  title: '商品已下架'
                              }),
                        true)
                    );
                },
                _handleCountChange: (0, i.bM)(
                    (0, i._)(function (s) {
                        var { deltaCount: o, curCount: r } = s;
                        var that = this;
                        var {
                            targetSelectedSkuId: d,
                            selectedList: u,
                            selectSkuMap: l,
                            skuMap: c,
                            goodsInfo: h,
                            localSelectSkuCountMap: g,
                            goodsLimitBuyNum: S,
                            isB: m,
                            $gray: p,
                            collectionActivityNo: k
                        } = that;
                        var v = (0, i.k)(g, '' + d) || 0;
                        var I = void 0 !== r ? +r : v + o;
                        var y = ((0, i.k)(l, d + '.count') || 0) + I;
                        var f = e({}, c[d]);
                        return (0, i.D)(function () {
                            if (d && f) {
                                var { price: e = 0, goodsId: s, desensitizedQuantity: r } = f;
                                return (0, i.d)(
                                    function () {
                                        if (!m) {
                                            return (0, i.f)(
                                                that.getAvaliableQuantity({
                                                    desensitizedQuantity: r,
                                                    quantityThreshold: p.quantityThreshold,
                                                    currentCount: y,
                                                    collectionActivityNo: k,
                                                    goodsId: s,
                                                    selectedSkuId: d
                                                }),
                                                function (t) {
                                                    f.quantity = t;
                                                }
                                            );
                                        }
                                    },
                                    function () {
                                        var s = (0, a.c)({
                                            deltaCount: I,
                                            selectedSkuId: d,
                                            selectedList: u,
                                            selectSkuMap: l,
                                            skuInfo: f,
                                            goodsInfo: h,
                                            fromSkuSelector: true,
                                            originDeltaCount: o,
                                            customLimitBuyNum: S
                                        });
                                        that.s(t(t({}, 'localSelectSkuCountMap.' + d, Math.max(1, s - ((0, i.k)(l, d + '.count') || 0))), 'currentAmount', +i.N.price(s * e, 100)));
                                    }
                                );
                            }
                        });
                    })
                ),
                decreaseCount() {
                    this.pE();
                    this.s3() ||
                        this._handleCountChange({
                            deltaCount: -1
                        });
                },
                increaseCount() {
                    var { targetSelectedSkuId: t, showFixedAnimation: e } = this;
                    this.pE();
                    if (!t && e) {
                        this.s({
                            scrollTop: 0
                        });
                    }
                    this.s3() ||
                        this._handleCountChange({
                            deltaCount: 1
                        });
                },
                handleCountChange(t) {
                    var e = (0, i.g)(t, 'value');
                    this._handleCountChange({
                        curCount: e
                    });
                },
                handleCheck(t) {
                    var {
                        targetSelectedSkuId: e,
                        selectedSkusText: s,
                        localSelectSkuCountMap: o,
                        goodsInfo: a,
                        selectSkuMap: r,
                        showFixedAnimation: n,
                        isB: d,
                        collectionActivityNo: u,
                        skuTrackingInfo: l
                    } = this;
                    var { noStartGoodsSpike: c = false, goodsId: h, startBuy: g } = a;
                    if (null == l ? void 0 : l.submit) {
                        var S = (0, i.k)(this.$currentPage, 'currentTrackInfo') || {};
                        this.$click({
                            page_el_sn: null == l ? void 0 : l.submit,
                            extParams: S
                        });
                    } else {
                        var m = {
                            page_el_sn: d ? i.a1.SKU_SELECTOR_SUBMIT : 4350313
                        };
                        d ||
                            Object.assign(m, {
                                extParams: {
                                    activity_no: u,
                                    goods_id: h
                                }
                            });
                        this.$click(m);
                    }
                    if (c)
                        this.showToast({
                            title: '秒杀还未开始'
                        });
                    else if (a.isOffShelves) {
                        this.showToast({
                            title: '商品已下架'
                        });
                    } else {
                        if (e) {
                            var p = o[e];
                            var { count: k } = r[e] || {
                                count: 0
                            };
                            if (p) {
                                if (g && k + p < g) {
                                    this.showToast({
                                        title: '该商品' + g + '件起购'
                                    });
                                } else {
                                    var v = {
                                        selectedSkuId: e,
                                        count: p,
                                        goodsId: h
                                    };
                                    this.t('onSelectSku', v);
                                    this.closeSkuSelector();
                                    if ('checkBuySimple' === t) {
                                        this.showToast({
                                            title: '已加入购物车'
                                        });
                                    }
                                }
                            } else {
                                this.showToast({
                                    title: '请选择商品数量'
                                });
                            }
                        } else {
                            this.showToast({
                                title: ('尚' + s).trim().replace('：', ' ')
                            });
                            if (n) {
                                this.s({
                                    scrollTop: 0
                                });
                            }
                        }
                        if (this.captainUserNo) {
                            (0, i.cr)(this.captainUserNo);
                        }
                    }
                },
                s4() {
                    if (this.drawIsEnable) {
                        this.t('onSubmit');
                        this.t('close');
                    }
                },
                s5(t) {
                    var { log: e } = (0, i.g)(t);
                    if (e) {
                        this.$click({
                            page_el_sn: e
                        });
                    }
                    var { targetSelectedSkuId: s, localSelectSkuCountMap: o, goodsInfo: a, selectedSkusText: r, showFixedAnimation: n } = this;
                    var { goodsId: d } = a;
                    var u = o[s] || 1;
                    if (!s) {
                        this.showToast({
                            title: ('尚' + r).trim().replace('：', ' ')
                        });
                        return void (
                            n &&
                            this.s({
                                scrollTop: 0
                            })
                        );
                    }
                    this.t('onSubmit', {
                        handBuySkuInfo: {
                            skuId: s,
                            count: u,
                            goodsId: d
                        },
                        fromSkuSelector: true
                    });
                    this.t('close');
                },
                s6() {
                    var { goodsInfo: t } = this;
                    var { goodsId: e } = t;
                    this.closeSkuSelector();
                    this.t('onAssistConfirm', {
                        goodsId: e
                    });
                },
                s7(t) {
                    if (void 0 === t) {
                        t = {};
                    }
                    var { targetSelectedSkuId: i, goodsInfo: s, localSelectSkuCountMap: o } = this;
                    var a = o[i];
                    return e(
                        e({}, t),
                        {},
                        {
                            gamePlaySn: this.orderGroupSn,
                            finishSkuSelect: true,
                            goodsInfo: s,
                            goodsCount: a,
                            targetSelectedSkuId: i
                        }
                    );
                },
                handleCheckBuySimple() {
                    this.handleCheck('checkBuySimple');
                },
                handleCheckBuyGroup: (0, i._)(function () {
                    var that = this;
                    var e = that.s7();
                    var { targetSelectedSkuId: s, selectedSkusText: o } = that;
                    if (s) {
                        return (0, i.G)(
                            (0, i.o)(
                                function () {
                                    return (0, i.f)(that.s8(), function (i) {
                                        if (i.result) {
                                            var s = i.result.orderGroupSn;
                                            that.s({
                                                orderGroupSn: s
                                            });
                                            e.gamePlaySn = s || e.gamePlaySn;
                                            that.s({
                                                localSelectSkuCountMap: {}
                                            });
                                            that.closeSkuSelector();
                                            that.t('handleCheckBuyGroup', e);
                                        }
                                    });
                                },
                                function (e) {
                                    that.showToast({
                                        title: e.errorMsg || '暂无法参与拼团'
                                    });
                                }
                            )
                        );
                    }
                    that.showToast({
                        title: ('尚' + o).trim().replace('：', ' ')
                    });
                }),
                s8: (0, i._)(function () {
                    var { query: t = {}, collectionActivityNo: s, goodsInfo: a, orderGroupSn: r } = this;
                    var { goodsId: n } = a;
                    var d = {
                        activity_no: (null == t ? void 0 : t.collection_activity_no) || s,
                        goods_id: n,
                        order_group_sn: r
                    };
                    return (0, i.b)(
                        e(
                            e({}, o.g),
                            {},
                            {
                                data: e({}, d)
                            }
                        )
                    );
                }),
                my(t) {
                    var e = (0, i.g)(t, 'index');
                    var { goodsInfo: s, isB: o } = this;
                    if (!o) {
                        this.$click({
                            page_el_sn: 9317941,
                            extParams: {
                                picture_idx: e,
                                picture_type: 1
                            }
                        });
                    }
                    this.previewImage({
                        current: s.picUrlList[e],
                        urls: s.picUrlList
                    });
                },
                showToast(t) {
                    var { title: e = '', icon: s = 'none', duration: o = 2000 } = t;
                    (0, i.h)({
                        title: e,
                        icon: s,
                        duration: o
                    });
                },
                mq() {
                    var { goodsInfo: t } = this;
                    (0, i.P)({
                        data: t.goodsDesc
                    });
                },
                s9() {
                    this.t('onGoodsShare', {
                        value: this.goodsInfo
                    });
                },
                pD(t) {
                    var { tracker: e } = (0, i.g)(t);
                    var { trackingRole: s } = this;
                    if (s) {
                        var o = s > 0 ? y : i.a1;
                        this.$impr({
                            page_el_sn: o[e]
                        });
                    }
                },
                pE() {
                    var { trackingRole: t, skuTrackingInfo: e } = this;
                    if (e.count) {
                        var s = (0, i.k)(this.$currentPage, 'currentTrackInfo') || {};
                        this.$click({
                            page_el_sn: e.count,
                            extParams: s
                        });
                    } else if (t) {
                        var o = t > 0 ? y : i.a1;
                        this.$click({
                            page_el_sn: o.SKU_SELECTOR_COUNTER
                        });
                    }
                },
                showCertificationDialog() {
                    this.t('onShowCertificationDialog');
                },
                queryElementPositon(t) {
                    var e = uni.createSelectorQuery().in(this);
                    return new Promise((s) => {
                        try {
                            e.select(t).boundingClientRect();
                            e.exec((t) => {
                                var e = (0, i.k)((t = t || {}), '[0].top') || 0;
                                var o = (0, i.k)(t, '[0].top') || 0;
                                var a = (0, i.k)(t, '[0].height') || 0;
                                s({
                                    top: e,
                                    height: a,
                                    bottom: o
                                });
                            });
                        } catch (t) {
                            console.log('CatchClause', t);
                            console.log('CatchClause', t);
                            s({
                                top: 0,
                                height: 0,
                                bottom: 0
                            });
                        }
                    });
                },
                getGoodsNameHeight: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)((0, i.eP)(that, '.goods-name-ctn'), function (e) {
                        e = e || 18;
                        that.s({
                            goodsNameHeight: e
                        });
                    });
                }),
                queryScrollAbout: (0, i._)(function () {
                    var that = this;
                    return (0,
                    i.f)(Promise.all([that.queryElementPositon('.scroll-container'), that.queryElementPositon('.scroll-container-main'), that.queryElementPositon('.amount-selector-container'), that.queryElementPositon('.sku-selector-header ')]), function (e) {
                        var [i, s, o, a] = e;
                        var { height: r, top: n } = o;
                        var { height: d } = i;
                        var { height: u } = s;
                        var { top: l, height: c } = a;
                        if (u - d >= n - l - c + r) {
                            that.resetObserver();
                        }
                    });
                }),
                resetObserver() {
                    this.observer = this.createIntersectionObserver({});
                    this.observer.relativeTo('.sku-header').observe('.amount-observer', (t) => {
                        var { intersectionRatio: e } = t || {};
                        e > 0 ? this.showAnimation() : this.hideAnimation();
                    });
                },
                showAnimation() {
                    this.doingAnimation ||
                        this.s(
                            {
                                showFixedAnimation: true
                            },
                            () => {
                                this.doingAnimation = true;
                                setTimeout(() => {
                                    this.doingAnimation = false;
                                }, 200);
                            }
                        );
                },
                hideAnimation() {
                    this.doingAnimation ||
                        this.s(
                            {
                                showFixedAnimation: false
                            },
                            () => {
                                this.doingAnimation = true;
                                setTimeout(() => {
                                    this.doingAnimation = false;
                                }, 200);
                            }
                        );
                },
                s_() {
                    var { isReminded: t } = this;
                    t ||
                        this.$impr({
                            page_el_sn: 5049027
                        });
                },
                remindCaptain() {
                    var {
                        isReminded: t,
                        goodsInfo: { goodsId: e }
                    } = this;
                    t ||
                        this.t('remindCaptain', {
                            goodsId: e,
                            isFromSku: true
                        });
                },
                triggerImpr() {
                    var { isB: t, goodsInfo: e, collectionActivityNo: s } = this;
                    var o = {
                        page_el_sn: t ? i.a1.SKU_SELECTOR_BLOCK : 4350310
                    };
                    t ||
                        Object.assign(o, {
                            extParams: {
                                activity_no: s,
                                goods_id: e.goodsId
                            }
                        });
                    this.$impr(o);
                    this.$impr({
                        page_el_sn: t ? i.a1.SKU_SELECTOR_SUBMIT : 4350313
                    });
                    this.$impr({
                        page_el_sn: t ? i.a1.SKU_SELECTOR_MUTI : 4350312
                    });
                },
                playVideo(t) {
                    var { idx: e } = (0, i.g)(t);
                    this.s({
                        currentPlayVideoIndex: e
                    });
                    this.ta(this.$click, e);
                },
                ta(t, e) {
                    var { isB: i, inActivity: s, goodsInfo: o, collectionActivityNo: a } = this;
                    if (!i && s) {
                        var r = o.videoList[e] || {};
                        t.call(this, {
                            page_el_sn: 7448064,
                            extParams: {
                                video_url: r.videoUrl || '',
                                activity_no: a,
                                goods_id: o.goodsId
                            }
                        });
                    }
                },
                mv(t) {
                    var { idx: e } = (0, i.g)(t);
                    this.mt(e);
                },
                mu(e) {
                    var { idx: s } = (0, i.g)(e);
                    this.s(t({}, 'videoPauseMap[' + s + ']', true));
                    this.mt(s);
                },
                mw(e) {
                    var { playedtime: s, idx: o, duration: a } = (0, i.g)(e);
                    this._videoPlayTimeMap[o] = {
                        playedtime: s,
                        idx: o,
                        duration: a
                    };
                    this.s(t({}, 'videoPauseMap[' + o + ']', false));
                },
                ms(t) {
                    var { idx: e } = (0, i.g)(t);
                    this.ta(this.$impr, e);
                },
                mt(t) {
                    var { isB: e, collectionActivityNo: i, inActivity: s, goodsInfo: o } = this;
                    if (!(!s || e || t < 0)) {
                        var { videoList: a, goodsId: r } = o || {};
                        var n = (a || [])[t] || {};
                        if (this._videoPlayTimeMap[t]) {
                            var { playedtime: d = 0, duration: u = 0 } = this._videoPlayTimeMap[t] || {};
                            this.$click({
                                page_el_sn: 7448065,
                                extParams: {
                                    video_url: (null == n ? void 0 : n.videoUrl) || '',
                                    real_watch_time: Math.min(d, u),
                                    activity_no: i,
                                    goods_id: r || ''
                                }
                            });
                        }
                    }
                },
                mx(t) {
                    var { index: e } = (0, i.g)(t);
                    var { isB: s } = this;
                    s ||
                        this.$impr({
                            page_el_sn: 9317941,
                            extParams: {
                                picture_idx: e,
                                picture_type: 1
                            }
                        });
                },
                mz(t) {
                    var { skuId: e } = (0, i.g)(t);
                    var s = {
                        showSkuPreviewDialog: false
                    };
                    if (e) {
                        Object.assign(s, {
                            targetSelectedSkuId: e
                        });
                    }
                    this.s(s);
                },
                handlePreviewImage() {
                    var { trackingRole: t } = this;
                    if (1 === t) {
                        this.$click({
                            page_el_sn: 9925429
                        });
                    }
                    this.s({
                        showSkuPreviewDialog: true
                    });
                },
                mE() {
                    this.s({
                        showSkuCertificationPanel: !this.showSkuCertificationPanel
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/ej.js'
    }
);
require('./packageA/$/ej.js');
__wxRoute = 'packageA/$/mh';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/mh.js';
define(
    'packageA/$/mh.js',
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

        var t = require('../../@babel/runtime/a');
        var e = require('../../@babel/runtime/w');
        var a = require('../../c');
        require('../../n/bh/a');
        var i = (0, a.b4)().windowWidth;
        (0, a.p)({
            externalClasses: ['tab-item-class', 'tab-item-container', 'normal-font', 'tabs-class', 'active-tab-item', 'inactive-tab-item'],
            p: {
                halfBetween: [2, false],
                showPop: [2, false],
                tabs: [4, []],
                tabsMap: [3, {}],
                selectTabKey: [
                    0,
                    '',
                    function (t) {
                        this.nm(t);
                    }
                ],
                height: [1, 92],
                showCnt: [2, true],
                isInitScollLeft: [2, false],
                inPanel: [2, false],
                show: [
                    2,
                    false,
                    function (t) {
                        if (t && this.inPanel) {
                            this.getLeft();
                        }
                    }
                ],
                customTabItem: [2, false]
            },
            lifetimes: {
                ready() {
                    this.domInfo = {};
                    this.getLeft();
                }
            },
            d: {
                scrollLeft: 0
            },
            domInfo: {},
            m: {
                nm(t) {
                    var e = this.domInfo;
                    if (e && t && e[t]) {
                        var { tabWidth: a, tabLeft: s } = e[t];
                        this.s({
                            scrollLeft: s + a / 2 - i / 2
                        });
                    }
                },
                getLeft() {
                    var { customTabItem: a, tabs: i } = this;
                    uni.createSelectorQuery()
                        .in(a ? wx : this)
                        .selectAll('.tab-container')
                        .boundingClientRect((s) => {
                            if (s) {
                                s.map((s) => {
                                    var { width: n, left: l } = s;
                                    var o = s.dataset.value;
                                    (a && !(null == i ? void 0 : i.includes(o))) ||
                                        (this.domInfo = e(
                                            e({}, this.domInfo),
                                            {},
                                            t({}, o, {
                                                tabWidth: n,
                                                tabLeft: l
                                            })
                                        ));
                                });
                                if (this.isInitScollLeft) {
                                    this.nm(this.selectTabKey);
                                }
                            }
                        })
                        .exec();
                },
                nn(t) {
                    var { value: e, index: i, log: s } = (0, a.g)(t);
                    this.t('onTabSelect', {
                        value: e,
                        index: i,
                        log: s
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/mh.js'
    }
);
require('./packageA/$/mh.js');
__wxRoute = 'packageA/$/mq';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/mq.js';
define(
    'packageA/$/mq.js',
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

        (0, require('../../c').p)({
            m: {
                close() {
                    this.t('close');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/mq.js'
    }
);
require('./packageA/$/mq.js');
__wxRoute = 'packageA/$/mr';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/mr.js';
define(
    'packageA/$/mr.js',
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

        var r = require('../../c');
        var e = require('a0');
        var t = {
            INPUT: 1,
            IMAGE: 2,
            SELECT: 3
        };
        (0, r.p)({
            p: {
                watermark: [3, {}],
                goodsPropertyList: [4, []]
            },
            d: {
                GOODS_PROP_TYPE: t
            },
            m: {
                my(a) {
                    var { url: s } = (0, r.g)(a);
                    var { watermark: u, goodsPropertyList: i } = this;
                    var c = (i || []).reduce((r, e) => (e.displayType === t.IMAGE ? r.concat(e.values) : r), []);
                    var { currentUrl: l, urlList: o } = (0, e.g)({
                        current: s,
                        urls: c,
                        watermark: u
                    });
                    uni.previewImage({
                        current: l,
                        urls: o
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/mr.js'
    }
);
require('./packageA/$/mr.js');
__wxRoute = 'packageA/$/ms';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/ms.js';
define(
    'packageA/$/ms.js',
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
            p: {
                groupPriceInYuan: [
                    0,
                    '',
                    function (t) {
                        if (t) {
                            this.tb();
                        }
                    }
                ],
                skuPriceText: [
                    0,
                    '',
                    function (t) {
                        if (t) {
                            this.tb();
                        }
                    }
                ],
                targetSelectedSkuCount: [
                    1,
                    1,
                    function (t) {
                        if (t >= 1) {
                            this.tb();
                        }
                    }
                ],
                singleGroupBuyShareData: [3, {}],
                query: [3, {}],
                goodsInfo: [3, {}]
            },
            d: {
                lastSkuPriceText: '',
                lastGroupPriceInYuan: ''
            },
            m: {
                tb() {
                    var { skuPriceText: e, groupPriceInYuan: i, targetSelectedSkuCount: u } = this;
                    if (i && e) {
                        this.s({
                            lastSkuPriceText: t.N.price(e * (u || 1)),
                            lastGroupPriceInYuan: t.N.price(i * (u || 1))
                        });
                    }
                },
                handleCheckBuySimple() {
                    try {
                        (0, t.K)({
                            type: 'group_buy_type',
                            tags: {
                                groupBuyType: 'simple'
                            }
                        });
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                    }
                    this.goodsInfo.isOffShelves
                        ? this.$showToast({
                              title: '商品已下架'
                          })
                        : (this.$click({
                              page_el_sn: 4282732
                          }),
                          this.t('handleCheckBuySimple'));
                },
                handleCheckBuyGroup: (0, t._)(function () {
                    var that = this;
                    try {
                        (0, t.K)({
                            type: 'group_buy_type',
                            tags: {
                                groupBuyType: 'group'
                            }
                        });
                    } catch (e) {
                        console.log('CatchClause', e);
                        console.log('CatchClause', e);
                    }
                    var { singleGroupBuyShareData: i, goodsInfo: u = {}, query: r = {} } = that;
                    if (!u.isOffShelves) {
                        var a = 4282733;
                        if (i && i.isOthersGroup) {
                            a = 4282734;
                        }
                        that.$click({
                            page_el_sn: a,
                            extParams: {
                                activity_no: r.collection_activity_no,
                                goods_id: u.goodsId
                            }
                        });
                        that.t('handleCheckBuyGroup');
                        return (0, t.f)();
                    }
                    that.$showToast({
                        title: '商品已下架'
                    });
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/ms.js'
    }
);
require('./packageA/$/ms.js');
__wxRoute = 'packageA/$/mt';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/mt.js';
define(
    'packageA/$/mt.js',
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

        (0, require('../../c').p)({
            p: {
                skuCertificationList: [4, []]
            },
            d: {},
            m: {
                close() {
                    this.t('close');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/mt.js'
    }
);
require('./packageA/$/mt.js');
__wxRoute = 'packageA/$/mu';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/mu.js';
define(
    'packageA/$/mu.js',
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
        require('../../n/bh/a');
        (0, t.p)({
            externalClasses: ['external-class'],
            p: {
                addCount: [
                    1,
                    0,
                    function (t) {
                        var { goodsItem: e } = this;
                        if (e && e.goodsStepPrice) {
                            this.qj(this.goodsItem, t);
                        }
                    }
                ],
                goodsItem: [
                    3,
                    {},
                    function (t) {
                        if (t && t.goodsStepPrice) {
                            this.qj(t, this.addCount);
                        }
                    }
                ],
                inActivity: [2, false]
            },
            d: {
                stepList: [],
                showAllStatus: false,
                scrollLeft: 0,
                diffCountObj: {
                    diffCount: 0,
                    index: 0
                }
            },
            m: {
                qj(e, i) {
                    if (void 0 === i) {
                        i = 0;
                    }
                    if (e) {
                        var o = (0, t.k)(e, 'goodsStepPrice.goodsStepPriceItemList') || [];
                        var s = ((0, t.k)(e, 'goodsStepPrice.goodsSoldQuantity') || this.calcSoldQuantity(o)) + ((0, t.k)(e, 'count') || 0);
                        s += i;
                        if (o) {
                            var r = {
                                diffCount: 0,
                                index: 0,
                                currentStep: -1
                            };
                            var d = (0, t.k)(o, '0.buyNum');
                            if (s < d) {
                                r.diffCount = d - s;
                            }
                            o.forEach((t, e) => {
                                var i = t.buyNum;
                                if (s >= i) {
                                    r.currentStep = e;
                                }
                            });
                            if (r.currentStep > 2) {
                                this.s({
                                    scrollLeft: 111 * (r.currentStep - 1)
                                });
                            }
                            this.s({
                                stepList: o,
                                diffCountObj: r
                            });
                        }
                    }
                },
                calcSoldQuantity(t) {
                    var { buyNum: e = 0, exceededNum: i = 0 } = t.filter((t) => t.isCurrentStep)[0] || {};
                    return e + i;
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/mu.js'
    }
);
require('./packageA/$/mu.js');
__wxRoute = 'packageA/$/mv';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/mv.js';
define(
    'packageA/$/mv.js',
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
        var t = require('../../c');
        var a = require('mw');
        function r(e) {
            var { skuList: a } = e;
            try {
                var { minPrice: r, maxPrice: i, isOnePrice: s } = (0, t.eJ)(a);
                return s ? t.N.price(r, 100) : t.N.price(r, 100) + '-' + t.N.price(i, 100);
            } catch (a) {
                console.log('CatchClause', a);
                console.log('CatchClause', a);
                (0, t.aJ)({
                    e: a,
                    msg: 'getSkuPriceText fail'
                });
            }
            return '';
        }
        (0, t.p)({
            p: {
                show: [
                    2,
                    false,
                    function (e, t) {
                        if (e && e !== t) {
                            this.initData({
                                targetSelectSpecMap: {}
                            });
                        }
                    }
                ],
                selectedSkuId: [
                    1,
                    0,
                    function () {
                        var { show: e, selectedSkuId: t } = this;
                        if (e && t) {
                            this.initData({
                                targetSelectSpecMap: {}
                            });
                        }
                    }
                ],
                skuMap: [3, {}],
                goodsInfo: [3, {}],
                isB: [2, false]
            },
            d: {
                targetCategoryListMap: {},
                targetSelectSpecMap: {}
            },
            m: {
                initData(i) {
                    var { selectedSkuId: s = this.selectedSkuId, targetSelectSpecMap: d = this.targetSelectSpecMap } = i;
                    var {
                        skuMap: c,
                        goodsInfo: { categoryListMap: l = {}, categoryList: p, fmtPrice: n, imgUrl: u, skuIdList: o, goodsCover: v },
                        isB: g
                    } = this;
                    var S = (0, a.g)({
                        skuIdList: o,
                        skuMap: c,
                        isB: g
                    });
                    if (s) {
                        var { parentNameMap: I, thumbUrl: k, priceInYuan: m, groupPrice: h } = c[s];
                        var M = {};
                        Object.keys(l).map((t) => {
                            var a = S.filter((e) =>
                                p
                                    .filter((e) => e !== t)
                                    .every((t) => {
                                        var a;
                                        var r;
                                        return (
                                            I[t].specId === (null === (r = null === (a = c[e]) || void 0 === a ? void 0 : a.parentNameMap[t]) || void 0 === r ? void 0 : r.specId)
                                        );
                                    })
                            ).map((e) => {
                                var a;
                                var r;
                                return null === (r = null === (a = c[e]) || void 0 === a ? void 0 : a.parentNameMap[t]) || void 0 === r ? void 0 : r.specId;
                            });
                            M[t] = l[t].map((r) =>
                                e(
                                    e({}, r),
                                    {},
                                    {
                                        isSelected: I[t].specId === r.specId,
                                        isDisabled: !a.some((e) => r.specId === e)
                                    }
                                )
                            );
                        });
                        this.s({
                            targetCategoryListMap: M,
                            targetSelectSpecMap: Object.keys(I).reduce((e, t) => ((e[t] = I[t].specId), e), {})
                        });
                        var f = t.N.price(h || 0, 100);
                        this.t('onSelectedSkuIdChange', {
                            selectedSkuId: s,
                            targetSkuImage: k || u || '',
                            skuPriceText: m,
                            groupPriceInYuan: f,
                            selectedSkusText: p.length ? '已选择：' + p.map((e) => I[e].name).join(' ') : ''
                        });
                    } else {
                        var y = {};
                        Object.keys(l).map((t) => {
                            var a = S.filter((e) =>
                                p
                                    .filter((e) => e !== t && d[e])
                                    .every((t) => {
                                        var a;
                                        var r;
                                        return d[t] === (null === (r = null === (a = c[e]) || void 0 === a ? void 0 : a.parentNameMap[t]) || void 0 === r ? void 0 : r.specId);
                                    })
                            ).map((e) => {
                                var a;
                                var r;
                                return null === (r = null === (a = c[e]) || void 0 === a ? void 0 : a.parentNameMap[t]) || void 0 === r ? void 0 : r.specId;
                            });
                            y[t] = l[t].map((r) =>
                                e(
                                    e({}, r),
                                    {},
                                    {
                                        isSelected: d[t] === r.specId,
                                        isDisabled: !a.some((e) => r.specId === e)
                                    }
                                )
                            );
                        });
                        this.s({
                            targetCategoryListMap: y,
                            targetSelectSpecMap: d
                        });
                        this.t('onSelectedSkuIdChange', {
                            selectedSkuId: '',
                            targetSkuImage: v || (o.length && c[o[0]].thumbUrl) || (0, t.ed)(),
                            skuPriceText: n || r(o.map((e) => c[e])),
                            selectedSkusText: p.length ? '未选择：' + p.filter((e) => !d[e]).join(' ') : ''
                        });
                    }
                },
                handleSelectSku(a) {
                    var r;
                    var that = this;
                    var { index: s, category: d } = (0, t.g)(a);
                    var {
                        targetCategoryListMap: c,
                        targetSelectSpecMap: l,
                        skuMap: p,
                        goodsInfo: { skuIdList: n, categoryList: u }
                    } = this;
                    var o = null === (r = c[d]) || void 0 === r ? void 0 : r[s];
                    if (o && !o.isDisabled) {
                        var v = e({}, l);
                        o.isSelected ? delete v[d] : (v[d] = o.specId);
                        var g = Object.keys(v);
                        if (g.length === u.length) {
                            for (
                                var S,
                                    I = function (e) {
                                        if (
                                            g.every((t) => {
                                                var a;
                                                var r;
                                                return (
                                                    v[t] ===
                                                    (null === (r = null === (a = p[n[e]]) || void 0 === a ? void 0 : a.parentNameMap[t]) || void 0 === r ? void 0 : r.specId)
                                                );
                                            })
                                        ) {
                                            return {
                                                v: that.initData({
                                                    selectedSkuId: n[e]
                                                })
                                            };
                                        }
                                    },
                                    k = 0,
                                    m = n.length;
                                k < m;
                                k++
                            ) {
                                if ((S = I(k))) {
                                    return S.v;
                                }
                            }
                            this.$errorV2({
                                name: 'no_target_sku_select',
                                data: {
                                    skuIdList: n,
                                    nextTargetSelectSpecList: g,
                                    skuMapList: n.map((e) => p[e])
                                },
                                errorCode: 17728201
                            });
                        } else {
                            this.initData({
                                selectedSkuId: '',
                                targetSelectSpecMap: v
                            });
                        }
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/mv.js'
    }
);
require('./packageA/$/mv.js');
