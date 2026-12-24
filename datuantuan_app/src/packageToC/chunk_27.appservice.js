$gwx14_XC_20 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_20 || [];
        function gz$gwx14_XC_20_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_20_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_20_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_20_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'ax7']);
                Z([3, 'bso']);
                Z([3, 'nl']);
                Z([3, 'dx']);
                Z([[7], [3, 'selectDisable']]);
                Z([[7], [3, 'selectStatus']]);
                Z([3, 'showSkuSelector']);
                Z([
                    a,
                    [3, 'r5 '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'isOver']],
                            [[7], [3, 'isSoldOut']]
                        ],
                        [1, 'ahd'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'orderingSkuGivingGoods']], [3, 'givingGoodsNumber']],
                        [1, 'bsx'],
                        [1, '']
                    ]
                ]);
                Z([3, 'sk']);
                Z([[7], [3, 'index']]);
                Z([3, 'un']);
                Z([
                    [2, '?:'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'isOver']],
                        [[7], [3, 'isSoldOut']]
                    ],
                    [1, 'bsg'],
                    [1, '']
                ]);
                Z(z[8]);
                Z([3, 'aspectFill']);
                Z([3, '286']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'skuInfo']], [3, 'thumbUrl']],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'imgUrl']]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'isOver']],
                        [[7], [3, 'isSoldOut']]
                    ],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'isOffShelves']]
                ]);
                Z([[7], [3, 'skuInfo']]);
                Z([[7], [3, 'showGoodsStockType']]);
                Z([3, 'age']);
                Z([3, 'agc']);
                Z([3, '_a']);
                Z([[7], [3, 'doImpr']]);
                Z([3, 'ahX']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'skuInfo']], [3, 'selectSkuName']],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'goodsDesc']]
                ]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'skuInfo']], [3, 'isOnSpike']],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'isOver']]
                    ]
                ]);
                Z([3, 'right']);
                Z([[6], [[7], [3, 'skuInfo']], [3, 'isMoreThanTenHours']]);
                Z([3, 'handleActivityStop']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'spikeEndTime']]);
                Z([3, 'bhf']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'limitBuy']],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'minBuy']]
                    ],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'startBuy']]
                ]);
                Z([3, 'goods-content-bottom']);
                Z([3, 'bst']);
                Z([3, 'ep']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'sourceType']],
                    [1, 6]
                ]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'fmtMarketPrice']]);
                Z([
                    [2, '!'],
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'isOver']],
                            [[7], [3, 'isSoldOut']]
                        ],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'isOffShelves']]
                    ]
                ]);
                Z([3, 'move']);
                Z([3, 'ahc']);
                Z([[6], [[7], [3, 'selectSkuInfo']], [3, 'count']]);
                Z(z[40]);
                Z(z[40]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [
                            [2, '||'],
                            [
                                [2, '||'],
                                [[6], [[7], [3, 'goodsInfo']], [3, 'isOver']],
                                [[7], [3, 'isSoldOut']]
                            ],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'isOffShelves']]
                        ]
                    ],
                    [[6], [[7], [3, 'skuInfo']], [3, 'discountPrice']]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'orderingSkuGivingGoods']], [3, 'givingGoodsNumber']],
                    [[6], [[7], [3, 'orderingSkuGivingGoods']], [3, 'giveNum']]
                ]);
                Z([3, 'ay8']);
                Z([[6], [[6], [[7], [3, 'goodsInfo']], [3, 'giveawayEditable']], [3, 'goodsCover']]);
                Z(z[46]);
                Z([3, 'width:68rpx; height:68rpx']);
                Z(z[13]);
                Z([3, '136']);
                Z(z[46]);
                Z([[6], [[7], [3, 'orderingSkuGivingGoods']], [3, 'givingGoodsNumber']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_20_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_20_1;
        }
        function gz$gwx14_XC_20_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_20_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_20_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_20_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '购物车']);
                Z([[7], [3, 'activityNum']]);
                Z([3, 'loadMoreShopCart']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[6], [[7], [3, 'activityList']], [3, 'length']]);
                Z([3, 'activityIndex']);
                Z([3, 'activityItem']);
                Z([[7], [3, 'activityList']]);
                Z([3, 'activityNo']);
                Z([3, 'g7u']);
                Z([a, [3, 'activity-'], [[6], [[7], [3, 'activityItem']], [3, 'activityNo']]]);
                Z([3, 'clickChooseActivity']);
                Z([3, 'e3t']);
                Z(z[14][2]);
                Z([3, 'left']);
                Z([[6], [[7], [3, 'activitySelectMap']], [[6], [[7], [3, 'activityItem']], [3, 'activityNo']]]);
                Z([[6], [[7], [3, 'activityItem']], [3, 'avatar']]);
                Z([3, 'bd9']);
                Z([3, 'go2Activiy']);
                Z([3, 'ek']);
                Z(z[14][2]);
                Z([[6], [[7], [3, 'activityItem']], [3, 'status']]);
                Z([3, 'activityImpr']);
                Z(z[25]);
                Z([[6], [[6], [[7], [3, 'activityItem']], [3, 'firstLineDiscount']], [3, 'length']]);
                Z([3, 'toggleDiscountInfo']);
                Z([
                    a,
                    [3, 'g7v '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'activityItem']], [3, 'showDiscountInfo']],
                        [1, 'h4'],
                        [1, 't6']
                    ]
                ]);
                Z([[7], [3, 'activityIndex']]);
                Z([[6], [[7], [3, 'activityItem']], [3, 'discountWithWrap']]);
                Z([3, 'wx/22e1']);
                Z([3, 'duq']);
                Z([
                    [2, '&&'],
                    [[6], [[6], [[7], [3, 'activityItem']], [3, 'secondLineDiscount']], [3, 'length']],
                    [[6], [[7], [3, 'activityItem']], [3, 'showDiscountInfo']]
                ]);
                Z([[6], [[7], [3, 'activityErrorMap']], [[6], [[7], [3, 'activityItem']], [3, 'activityNo']]]);
                Z([3, 'wx/0abb']);
                Z([3, 'g7x']);
                Z([[6], [[7], [3, 'activityItem']], [3, 'showActivityCountdown']]);
                Z([3, 'handleActivityStop']);
                Z([[6], [[7], [3, 'activityItem']], [3, 'endTime']]);
                Z([3, 'bhf']);
                Z([3, 'skuItem']);
                Z([[6], [[7], [3, 'activityItem']], [3, 'validSkuList']]);
                Z([3, 'uniKey']);
                Z(z[14][2]);
                Z([3, 'handleCountInput']);
                Z([3, 'handleCountDecrease']);
                Z([3, 'handleCountIncrease']);
                Z([3, 'handleChooseSku']);
                Z([3, 'handleShowGoodsDetail']);
                Z([[6], [[7], [3, 'goodsInfoMap']], [[6], [[7], [3, 'skuItem']], [3, 'fakeGoodsId']]]);
                Z([[7], [3, 'index']]);
                Z([[6], [[6], [[7], [3, 'skuInfoMap']], [[6], [[7], [3, 'skuItem']], [3, 'uniKey']]], [3, 'isSoldOut']]);
                Z([[6], [[6], [[7], [3, 'goodsInfoMap']], [[6], [[7], [3, 'skuItem']], [3, 'fakeGoodsId']]], [3, 'giveawayEditable']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isEdit']]
                    ],
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'skuInfoMap']], [[6], [[7], [3, 'skuItem']], [3, 'uniKey']]], [3, 'isSoldOut']],
                        [[6], [[6], [[7], [3, 'goodsInfoMap']], [[6], [[7], [3, 'skuItem']], [3, 'fakeGoodsId']]], [3, 'noStartGoodsSpike']]
                    ]
                ]);
                Z([[6], [[7], [3, 'skuCountMap']], [[6], [[7], [3, 'skuItem']], [3, 'uniKey']]]);
                Z([[6], [[7], [3, 'skuSelectMap']], [[6], [[7], [3, 'skuItem']], [3, 'uniKey']]]);
                Z([[7], [3, 'serverTime']]);
                Z([[6], [[7], [3, 'activityItem']], [3, 'showGoodsStockType']]);
                Z([[6], [[7], [3, 'skuItem']], [3, 'skuId']]);
                Z([[6], [[7], [3, 'skuInfoMap']], [[6], [[7], [3, 'skuItem']], [3, 'uniKey']]]);
                Z(z[43]);
                Z([[6], [[7], [3, 'activityItem']], [3, 'invalidSkuList']]);
                Z(z[45]);
                Z([3, 'ax7']);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'activityItem']], [3, 'invalidSkuListExpand']],
                    [1, true],
                    [
                        [2, '<'],
                        [[7], [3, 'index']],
                        [1, 1]
                    ]
                ]);
                Z(z[14][2]);
                Z(z[47]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[52]);
                Z(z[53]);
                Z(z[54]);
                Z(z[55]);
                Z(z[56]);
                Z(z[57]);
                Z(z[58]);
                Z(z[59]);
                Z(z[60]);
                Z(z[61]);
                Z(z[62]);
                Z([
                    [2, '&&'],
                    [
                        [2, '<'],
                        [[7], [3, 'index']],
                        [
                            [2, '-'],
                            [[6], [[6], [[7], [3, 'activityItem']], [3, 'invalidSkuList']], [3, 'length']],
                            [1, 1]
                        ]
                    ],
                    [
                        [2, '!'],
                        [
                            [2, '&&'],
                            [
                                [2, '!'],
                                [[6], [[7], [3, 'activityItem']], [3, 'invalidSkuListExpand']]
                            ],
                            [
                                [2, '>'],
                                [[6], [[6], [[7], [3, 'activityItem']], [3, 'invalidSkuList']], [3, 'length']],
                                [1, 1]
                            ]
                        ]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'activityItem']], [3, 'invalidSkuListExpand']]
                        ],
                        [
                            [2, '>'],
                            [[6], [[6], [[7], [3, 'activityItem']], [3, 'invalidSkuList']], [3, 'length']],
                            [1, 1]
                        ]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [1, 0]
                    ]
                ]);
                Z([[9], [[8], 'activityItem', [[7], [3, 'activityItem']]], [[8], 'tracking', [[7], [3, 'tracking']]]]);
                Z([3, 'captainRecommendItem']);
                Z([[6], [[7], [3, 'invalidActivityList']], [3, 'length']]);
                Z([3, 'handleDeleteInvalid']);
                Z([3, 'bkq']);
                Z([3, '8528118']);
                Z(z[9]);
                Z(z[10]);
                Z([[7], [3, 'invalidActivityList']]);
                Z(z[12]);
                Z(z[13]);
                Z(z[16]);
                Z(z[18]);
                Z(z[14][2]);
                Z(z[20]);
                Z(z[21]);
                Z(z[22]);
                Z(z[23]);
                Z(z[14][2]);
                Z(z[25]);
                Z(z[26]);
                Z(z[25]);
                Z(z[43]);
                Z([[6], [[7], [3, 'activityItem']], [3, 'skuList']]);
                Z(z[45]);
                Z(z[66]);
                Z(z[67]);
                Z(z[14][2]);
                Z(z[52]);
                Z(z[53]);
                Z(z[55]);
                Z(z[57]);
                Z(z[61]);
                Z(z[62]);
                Z([
                    [2, '&&'],
                    [
                        [2, '<'],
                        [[7], [3, 'index']],
                        [
                            [2, '-'],
                            [[6], [[6], [[7], [3, 'activityItem']], [3, 'skuList']], [3, 'length']],
                            [1, 1]
                        ]
                    ],
                    [
                        [2, '!'],
                        [
                            [2, '&&'],
                            [
                                [2, '!'],
                                [[6], [[7], [3, 'activityItem']], [3, 'invalidSkuListExpand']]
                            ],
                            [
                                [2, '>'],
                                [[6], [[6], [[7], [3, 'activityItem']], [3, 'skuList']], [3, 'length']],
                                [1, 1]
                            ]
                        ]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'activityItem']], [3, 'invalidSkuListExpand']]
                        ],
                        [
                            [2, '>'],
                            [[6], [[6], [[7], [3, 'activityItem']], [3, 'skuList']], [3, 'length']],
                            [1, 1]
                        ]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'expandInvalidSkuList']);
                Z([3, 'ccw']);
                Z([3, 'invalid']);
                Z(z[31]);
                Z([[6], [[7], [3, 'tracking']], [3, 'inValidExpand']]);
                Z(z[87]);
                Z(z[88]);
                Z([[7], [3, 'bannerText']]);
                Z([1, 162]);
                Z([3, 'ha']);
                Z(z[130]);
                Z([[7], [3, 'hasInvalidTips']]);
                Z([3, 'cy5']);
                Z(z[18]);
                Z([[7], [3, 'isEdit']]);
                Z([3, 'handleChooseAll']);
                Z([3, 'dx']);
                Z([[7], [3, 'isAllSelect']]);
                Z([3, 'right']);
                Z(z[137]);
                Z(z[137]);
                Z([[7], [3, 'couponPrice']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'loadError']],
                    [
                        [2, '!'],
                        [[7], [3, 'activityNum']]
                    ]
                ]);
                Z([3, 'wx/66c8']);
                Z([3, 'bl4']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'loadFinish']],
                        [
                            [2, '!'],
                            [[7], [3, 'activityNum']]
                        ]
                    ],
                    [[6], [[7], [3, 'hotFeedsListData']], [3, 'length']]
                ]);
                Z([3, 'g78']);
                Z(z[146]);
                Z(z[147]);
                Z([3, 'e45']);
                Z([3, '9483694']);
                Z([3, 'bs']);
                Z([[7], [3, 'hotFeedsHasMore']]);
                Z([[7], [3, 'hotFeedsLoading']]);
                Z([3, '没有更多了']);
                Z(z[7]);
                Z([[7], [3, 'hotFeedsListData']]);
                Z(z[12]);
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
                Z(z[53]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'hotTrackingInfo']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [[7], [3, 'loadFinish']],
                            [
                                [2, '!'],
                                [[7], [3, 'activityNum']]
                            ]
                        ],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'hotFeedsListData']], [3, 'length']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hotFeedsLoading']]
                    ]
                ]);
                Z(z[146]);
                Z(z[147]);
                Z([3, 'bu']);
                Z([[7], [3, 'hotShareParams']]);
                Z([[7], [3, 'hotShowShare']]);
                Z([[6], [[7], [3, 'hotShareParams']], [3, 'shareScene']]);
                Z([3, '_wxModal']);
                Z(z[88]);
                Z([[6], [[7], [3, 'activityItem']], [3, 'captainMoreList']]);
                Z([3, 'goToCaptainRecommend']);
                Z([3, 'g7s']);
                Z(z[20]);
                Z([[6], [[6], [[7], [3, 'activityItem']], [3, 'captainMoreList']], [3, 'ownerUserNo']]);
                Z([3, 'ur']);
                Z([1, false]);
                Z([1, 26]);
                Z([[6], [[7], [3, 'tracking']], [3, 'captainMoreActivity']]);
                Z([[6], [[6], [[7], [3, 'activityItem']], [3, 'captainMoreList']], [3, 'moreGoods']]);
                Z(z[12]);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'image']]);
                Z([3, 'iy']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_20_2);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_20_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_20 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_20 = true;
        var x = ['./packageToC/b/l/a.wxml', './packageToC/pages/shoppingCart/shoppingCart.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_20_1();
            var o00 = _n('v');
            _rz(z, o00, 'class', 0, e, s, gg);
            var oBAB = _n('v');
            _rz(z, oBAB, 'class', 1, e, s, gg);
            var lCAB = _mz(z, 'v', ['catch:tap', 2, 'class', 1], [], e, s, gg);
            var aDAB = _mz(z, 'm', ['disabled', 4, 'select', 1], [], e, s, gg);
            _(lCAB, aDAB);
            _(oBAB, lCAB);
            var tEAB = _mz(z, 'v', ['bind:tap', 6, 'class', 1], [], e, s, gg);
            var eFAB = _mz(z, 'v', ['class', 8, 'data-index', 1], [], e, s, gg);
            var oHAB = _mz(z, 'j', ['externalClass', 10, 'maskClass', 1], [], e, s, gg);
            var xIAB = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 12, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], e, s, gg);
            _(oHAB, xIAB);
            _(eFAB, oHAB);
            var bGAB = _v();
            _(eFAB, bGAB);
            if (_oz(z, 16, e, s, gg)) {
                bGAB.wxVkey = 1;
            } else {
                bGAB.wxVkey = 2;
                var oJAB = _mz(z, 'ck', ['goodsInfo', 17, 'showGoodsStockType', 1], [], e, s, gg);
                _(bGAB, oJAB);
            }
            bGAB.wxXCkey = 1;
            bGAB.wxXCkey = 3;
            _(tEAB, eFAB);
            var fKAB = _n('v');
            _rz(z, fKAB, 'class', 19, e, s, gg);
            var cLAB = _n('v');
            _rz(z, cLAB, 'class', 20, e, s, gg);
            var oPAB = _n('v');
            _rz(z, oPAB, 'class', 21, e, s, gg);
            var lQAB = _v();
            _(oPAB, lQAB);
            if (_oz(z, 22, e, s, gg)) {
                lQAB.wxVkey = 1;
                var aRAB = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 23], [], e, s, gg);
                _(lQAB, aRAB);
            } else {
                lQAB.wxVkey = 2;
            }
            lQAB.wxXCkey = 1;
            lQAB.wxXCkey = 3;
            _(cLAB, oPAB);
            var hMAB = _v();
            _(cLAB, hMAB);
            if (_oz(z, 24, e, s, gg)) {
                hMAB.wxVkey = 1;
            }
            var oNAB = _v();
            _(cLAB, oNAB);
            if (_oz(z, 25, e, s, gg)) {
                oNAB.wxVkey = 1;
                var tSAB = _n('v');
                _rz(z, tSAB, 'class', 26, e, s, gg);
                var eTAB = _v();
                _(tSAB, eTAB);
                if (_oz(z, 27, e, s, gg)) {
                    eTAB.wxVkey = 1;
                } else {
                    eTAB.wxVkey = 2;
                    var bUAB = _mz(z, 'q', ['bind:activityStop', 28, 'endTime', 1, 'timeWrapStyle', 2], [], e, s, gg);
                    _(eTAB, bUAB);
                }
                eTAB.wxXCkey = 1;
                eTAB.wxXCkey = 3;
                _(oNAB, tSAB);
            }
            var cOAB = _v();
            _(cLAB, cOAB);
            if (_oz(z, 31, e, s, gg)) {
                cOAB.wxVkey = 1;
            }
            hMAB.wxXCkey = 1;
            oNAB.wxXCkey = 1;
            oNAB.wxXCkey = 3;
            cOAB.wxXCkey = 1;
            _(fKAB, cLAB);
            var oVAB = _n('v');
            _rz(z, oVAB, 'class', 32, e, s, gg);
            var oXAB = _n('v');
            _rz(z, oXAB, 'class', 33, e, s, gg);
            var cZAB = _n('v');
            _rz(z, cZAB, 'class', 34, e, s, gg);
            var h1AB = _v();
            _(cZAB, h1AB);
            if (_oz(z, 35, e, s, gg)) {
                h1AB.wxVkey = 1;
            }
            var o2AB = _v();
            _(cZAB, o2AB);
            if (_oz(z, 36, e, s, gg)) {
                o2AB.wxVkey = 1;
            }
            h1AB.wxXCkey = 1;
            o2AB.wxXCkey = 1;
            _(oXAB, cZAB);
            var fYAB = _v();
            _(oXAB, fYAB);
            if (_oz(z, 37, e, s, gg)) {
                fYAB.wxVkey = 1;
                var c3AB = _mz(z, 'v', ['catch:tap', 38, 'class', 1], [], e, s, gg);
                var o4AB = _v();
                _(c3AB, o4AB);
                if (_oz(z, 40, e, s, gg)) {
                    o4AB.wxVkey = 1;
                }
                var l5AB = _v();
                _(c3AB, l5AB);
                if (_oz(z, 41, e, s, gg)) {
                    l5AB.wxVkey = 1;
                }
                var a6AB = _v();
                _(c3AB, a6AB);
                if (_oz(z, 42, e, s, gg)) {
                    a6AB.wxVkey = 1;
                }
                o4AB.wxXCkey = 1;
                l5AB.wxXCkey = 1;
                a6AB.wxXCkey = 1;
                _(fYAB, c3AB);
            }
            fYAB.wxXCkey = 1;
            _(oVAB, oXAB);
            var xWAB = _v();
            _(oVAB, xWAB);
            if (_oz(z, 43, e, s, gg)) {
                xWAB.wxVkey = 1;
            }
            xWAB.wxXCkey = 1;
            _(fKAB, oVAB);
            _(tEAB, fKAB);
            _(oBAB, tEAB);
            _(o00, oBAB);
            var cAAB = _v();
            _(o00, cAAB);
            if (_oz(z, 44, e, s, gg)) {
                cAAB.wxVkey = 1;
                var t7AB = _n('v');
                _rz(z, t7AB, 'class', 45, e, s, gg);
                var e8AB = _v();
                _(t7AB, e8AB);
                if (_oz(z, 46, e, s, gg)) {
                    e8AB.wxVkey = 1;
                    var o0AB = _n('j');
                    var xABB = _mz(z, 'g', ['data-src', 47, 'externalStyle', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], e, s, gg);
                    _(o0AB, xABB);
                    _(e8AB, o0AB);
                }
                var b9AB = _v();
                _(t7AB, b9AB);
                if (_oz(z, 52, e, s, gg)) {
                    b9AB.wxVkey = 1;
                }
                e8AB.wxXCkey = 1;
                e8AB.wxXCkey = 3;
                b9AB.wxXCkey = 1;
                _(cAAB, t7AB);
            }
            cAAB.wxXCkey = 1;
            cAAB.wxXCkey = 3;
            _(r, o00);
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
        d_[x[1]]['captainRecommendItem'] = function (e, s, r, gg) {
            var z = gz$gwx14_XC_20_2();
            var b = x[1] + ':captainRecommendItem';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageToC/pages/shoppingCart/shoppingCart.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[1]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _v();
                _(r, oB);
                if (_oz(z, 178, e, s, gg)) {
                    oB.wxVkey = 1;
                    var xC = _mz(z, 'v', ['bind:tap', 179, 'class', 1, 'data-avatar', 2, 'data-captain-user-no', 3], [], e, s, gg);
                    var oD = _mz(z, 'dm', ['avatarWrapClass', 183, 'showAnimation', 1, 'width', 2], [], e, s, gg);
                    _(xC, oD);
                    var fE = _mz(z, 'e', ['useNew', -1, 'log', 186], [], e, s, gg);
                    var cF = _v();
                    _(fE, cF);
                    var hG = function (cI, oH, oJ, gg) {
                        var aL = _mz(z, 'a', ['lazyLoad', -1, 'mode', 189, 'src', 1, 'vClass', 2], [], cI, oH, gg);
                        _(oJ, aL);
                        return oJ;
                    };
                    cF.wxXCkey = 4;
                    _2z(z, 187, hG, e, s, gg, cF, 'item', 'index', 'activityNo');
                    _(xC, fE);
                    _(oB, xC);
                }
                oB.wxXCkey = 1;
                oB.wxXCkey = 3;
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_20_2();
            var fCBB = _n('r');
            _rz(z, fCBB, 'style', 0, e, s, gg);
            var hEBB = _mz(z, 'el', ['enableScrollTop', -1, 'usePlace', -1, 'title', 1], [], e, s, gg);
            _(fCBB, hEBB);
            var cDBB = _v();
            _(fCBB, cDBB);
            if (_oz(z, 2, e, s, gg)) {
                cDBB.wxVkey = 1;
                var oFBB = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var cGBB = _v();
                _(oFBB, cGBB);
                if (_oz(z, 8, e, s, gg)) {
                    cGBB.wxVkey = 1;
                    var aJBB = _v();
                    _(cGBB, aJBB);
                    var tKBB = function (bMBB, eLBB, oNBB, gg) {
                        var oPBB = _mz(z, 'v', ['class', 13, 'id', 1], [], bMBB, eLBB, gg);
                        var cUBB = _mz(z, 'v', ['catch:tap', 15, 'class', 1, 'data-activity-no', 2], [], bMBB, eLBB, gg);
                        var oVBB = _n('v');
                        _rz(z, oVBB, 'class', 18, bMBB, eLBB, gg);
                        var lWBB = _n('m');
                        _rz(z, lWBB, 'select', 19, bMBB, eLBB, gg);
                        _(oVBB, lWBB);
                        var aXBB = _mz(z, 'a', ['src', 20, 'vClass', 1], [], bMBB, eLBB, gg);
                        _(oVBB, aXBB);
                        _(cUBB, oVBB);
                        var tYBB = _mz(z, 'v', ['catch:tap', 22, 'class', 1, 'data-activity-no', 2, 'data-status', 3], [], bMBB, eLBB, gg);
                        var eZBB = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 26, 'data-status', 1], [], bMBB, eLBB, gg);
                        _(tYBB, eZBB);
                        _(cUBB, tYBB);
                        _(oPBB, cUBB);
                        var fQBB = _v();
                        _(oPBB, fQBB);
                        if (_oz(z, 28, bMBB, eLBB, gg)) {
                            fQBB.wxVkey = 1;
                            var b1BB = _mz(z, 'v', ['bind:tap', 29, 'class', 1, 'data-index', 2], [], bMBB, eLBB, gg);
                            var o2BB = _v();
                            _(b1BB, o2BB);
                            if (_oz(z, 32, bMBB, eLBB, gg)) {
                                o2BB.wxVkey = 1;
                                var x3BB = _mz(z, 'a', ['src', 33, 'vClass', 1], [], bMBB, eLBB, gg);
                                _(o2BB, x3BB);
                            }
                            o2BB.wxXCkey = 1;
                            o2BB.wxXCkey = 3;
                            _(fQBB, b1BB);
                        }
                        var cRBB = _v();
                        _(oPBB, cRBB);
                        if (_oz(z, 35, bMBB, eLBB, gg)) {
                            cRBB.wxVkey = 1;
                        }
                        var hSBB = _v();
                        _(oPBB, hSBB);
                        if (_oz(z, 36, bMBB, eLBB, gg)) {
                            hSBB.wxVkey = 1;
                            var o4BB = _mz(z, 'a', ['src', 37, 'vClass', 1], [], bMBB, eLBB, gg);
                            _(hSBB, o4BB);
                        }
                        var oTBB = _v();
                        _(oPBB, oTBB);
                        if (_oz(z, 39, bMBB, eLBB, gg)) {
                            oTBB.wxVkey = 1;
                            var f5BB = _mz(z, 'q', ['bind:activityStop', 40, 'endTime', 1, 'timeWrapStyle', 2], [], bMBB, eLBB, gg);
                            _(oTBB, f5BB);
                        }
                        var c6BB = _v();
                        _(oPBB, c6BB);
                        var h7BB = function (c9BB, o8BB, o0BB, gg) {
                            var aBCB = _mz(
                                z,
                                'du',
                                [
                                    'doImpr',
                                    -1,
                                    'activityNo',
                                    46,
                                    'bind:countChange',
                                    1,
                                    'bind:decrease',
                                    2,
                                    'bind:increase',
                                    3,
                                    'bind:onSelect',
                                    4,
                                    'bind:onShowDetail',
                                    5,
                                    'goodsInfo',
                                    6,
                                    'index',
                                    7,
                                    'isSoldOut',
                                    8,
                                    'orderingSkuGivingGoods',
                                    9,
                                    'selectDisable',
                                    10,
                                    'selectSkuInfo',
                                    11,
                                    'selectStatus',
                                    12,
                                    'serverTime',
                                    13,
                                    'showGoodsStockType',
                                    14,
                                    'skuId',
                                    15,
                                    'skuInfo',
                                    16
                                ],
                                [],
                                c9BB,
                                o8BB,
                                gg
                            );
                            _(o0BB, aBCB);
                            return o0BB;
                        };
                        c6BB.wxXCkey = 4;
                        _2z(z, 44, h7BB, bMBB, eLBB, gg, c6BB, 'skuItem', 'index', 'uniKey');
                        var tCCB = _v();
                        _(oPBB, tCCB);
                        var eDCB = function (oFCB, bECB, xGCB, gg) {
                            var fICB = _n('v');
                            _rz(z, fICB, 'class', 66, oFCB, bECB, gg);
                            var cJCB = _v();
                            _(fICB, cJCB);
                            if (_oz(z, 67, oFCB, bECB, gg)) {
                                cJCB.wxVkey = 1;
                                var cMCB = _mz(
                                    z,
                                    'du',
                                    [
                                        'doImpr',
                                        -1,
                                        'activityNo',
                                        68,
                                        'bind:countChange',
                                        1,
                                        'bind:decrease',
                                        2,
                                        'bind:increase',
                                        3,
                                        'bind:onSelect',
                                        4,
                                        'bind:onShowDetail',
                                        5,
                                        'goodsInfo',
                                        6,
                                        'index',
                                        7,
                                        'isSoldOut',
                                        8,
                                        'orderingSkuGivingGoods',
                                        9,
                                        'selectDisable',
                                        10,
                                        'selectSkuInfo',
                                        11,
                                        'selectStatus',
                                        12,
                                        'serverTime',
                                        13,
                                        'showGoodsStockType',
                                        14,
                                        'skuId',
                                        15,
                                        'skuInfo',
                                        16
                                    ],
                                    [],
                                    oFCB,
                                    bECB,
                                    gg
                                );
                                _(cJCB, cMCB);
                            }
                            var hKCB = _v();
                            _(fICB, hKCB);
                            if (_oz(z, 85, oFCB, bECB, gg)) {
                                hKCB.wxVkey = 1;
                            }
                            var oLCB = _v();
                            _(fICB, oLCB);
                            if (_oz(z, 86, oFCB, bECB, gg)) {
                                oLCB.wxVkey = 1;
                            }
                            cJCB.wxXCkey = 1;
                            cJCB.wxXCkey = 3;
                            hKCB.wxXCkey = 1;
                            oLCB.wxXCkey = 1;
                            _(xGCB, fICB);
                            return xGCB;
                        };
                        tCCB.wxXCkey = 4;
                        _2z(z, 64, eDCB, bMBB, eLBB, gg, tCCB, 'skuItem', 'index', 'uniKey');
                        var oNCB = _v();
                        _(oPBB, oNCB);
                        var lOCB = _oz(z, 88, bMBB, eLBB, gg);
                        var aPCB = _gd(x[1], lOCB, e_, d_);
                        if (aPCB) {
                            var tQCB = _1z(z, 87, bMBB, eLBB, gg) || {};
                            var cur_globalf = gg.f;
                            oNCB.wxXCkey = 3;
                            aPCB(tQCB, tQCB, oNCB, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(lOCB, x[1], 3, 4490);
                        }
                        fQBB.wxXCkey = 1;
                        fQBB.wxXCkey = 3;
                        cRBB.wxXCkey = 1;
                        hSBB.wxXCkey = 1;
                        hSBB.wxXCkey = 3;
                        oTBB.wxXCkey = 1;
                        oTBB.wxXCkey = 3;
                        _(oNBB, oPBB);
                        return oNBB;
                    };
                    aJBB.wxXCkey = 4;
                    _2z(z, 11, tKBB, e, s, gg, aJBB, 'activityItem', 'activityIndex', 'activityNo');
                }
                var oHBB = _v();
                _(oFBB, oHBB);
                if (_oz(z, 89, e, s, gg)) {
                    oHBB.wxVkey = 1;
                    var eRCB = _mz(z, 'v', ['bind:tap', 90, 'class', 1], [], e, s, gg);
                    var bSCB = _mz(z, 'e', ['useNew', -1, 'log', 92], [], e, s, gg);
                    _(eRCB, bSCB);
                    _(oHBB, eRCB);
                    var oTCB = _v();
                    _(oHBB, oTCB);
                    var xUCB = function (fWCB, oVCB, cXCB, gg) {
                        var oZCB = _n('v');
                        _rz(z, oZCB, 'class', 97, fWCB, oVCB, gg);
                        var c1CB = _n('v');
                        _rz(z, c1CB, 'class', 98, fWCB, oVCB, gg);
                        var o2CB = _mz(z, 'v', ['class', 99, 'data-activity-no', 1], [], fWCB, oVCB, gg);
                        var l3CB = _n('m');
                        l3CB.attr['disabled'] = true;
                        _(o2CB, l3CB);
                        var a4CB = _mz(z, 'a', ['src', 101, 'vClass', 1], [], fWCB, oVCB, gg);
                        _(o2CB, a4CB);
                        _(c1CB, o2CB);
                        var t5CB = _mz(z, 'v', ['bind:tap', 103, 'class', 1, 'data-activity-no', 2, 'data-status', 3], [], fWCB, oVCB, gg);
                        var e6CB = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 107, 'data-status', 1], [], fWCB, oVCB, gg);
                        _(t5CB, e6CB);
                        _(c1CB, t5CB);
                        _(oZCB, c1CB);
                        var b7CB = _v();
                        _(oZCB, b7CB);
                        var o8CB = function (o0CB, x9CB, fADB, gg) {
                            var hCDB = _n('v');
                            _rz(z, hCDB, 'class', 112, o0CB, x9CB, gg);
                            var oDDB = _v();
                            _(hCDB, oDDB);
                            if (_oz(z, 113, o0CB, x9CB, gg)) {
                                oDDB.wxVkey = 1;
                                var lGDB = _mz(
                                    z,
                                    'du',
                                    [
                                        'doImpr',
                                        -1,
                                        'selectDisable',
                                        -1,
                                        'activityNo',
                                        114,
                                        'goodsInfo',
                                        1,
                                        'index',
                                        2,
                                        'orderingSkuGivingGoods',
                                        3,
                                        'selectSkuInfo',
                                        4,
                                        'skuId',
                                        5,
                                        'skuInfo',
                                        6
                                    ],
                                    [],
                                    o0CB,
                                    x9CB,
                                    gg
                                );
                                _(oDDB, lGDB);
                            }
                            var cEDB = _v();
                            _(hCDB, cEDB);
                            if (_oz(z, 121, o0CB, x9CB, gg)) {
                                cEDB.wxVkey = 1;
                            }
                            var oFDB = _v();
                            _(hCDB, oFDB);
                            if (_oz(z, 122, o0CB, x9CB, gg)) {
                                oFDB.wxVkey = 1;
                                var aHDB = _mz(z, 'v', ['bind:tap', 123, 'class', 1, 'data-from', 2, 'data-idx', 3], [], o0CB, x9CB, gg);
                                var tIDB = _mz(z, 'e', ['useNew', -1, 'log', 127], [], o0CB, x9CB, gg);
                                _(aHDB, tIDB);
                                _(oFDB, aHDB);
                            }
                            oDDB.wxXCkey = 1;
                            oDDB.wxXCkey = 3;
                            cEDB.wxXCkey = 1;
                            oFDB.wxXCkey = 1;
                            oFDB.wxXCkey = 3;
                            _(fADB, hCDB);
                            return fADB;
                        };
                        b7CB.wxXCkey = 4;
                        _2z(z, 110, o8CB, fWCB, oVCB, gg, b7CB, 'skuItem', 'index', 'uniKey');
                        var eJDB = _v();
                        _(oZCB, eJDB);
                        var bKDB = _oz(z, 129, fWCB, oVCB, gg);
                        var oLDB = _gd(x[1], bKDB, e_, d_);
                        if (oLDB) {
                            var xMDB = _1z(z, 128, fWCB, oVCB, gg) || {};
                            var cur_globalf = gg.f;
                            eJDB.wxXCkey = 3;
                            oLDB(xMDB, xMDB, eJDB, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(bKDB, x[1], 3, 6351);
                        }
                        _(cXCB, oZCB);
                        return cXCB;
                    };
                    oTCB.wxXCkey = 4;
                    _2z(z, 95, xUCB, e, s, gg, oTCB, 'activityItem', 'activityIndex', 'activityNo');
                }
                var lIBB = _v();
                _(oFBB, lIBB);
                if (_oz(z, 130, e, s, gg)) {
                    lIBB.wxVkey = 1;
                }
                var oNDB = _n('t');
                _rz(z, oNDB, 'deltaHeight', 131, e, s, gg);
                _(oFBB, oNDB);
                cGBB.wxXCkey = 1;
                cGBB.wxXCkey = 3;
                oHBB.wxXCkey = 1;
                oHBB.wxXCkey = 3;
                lIBB.wxXCkey = 1;
                _(cDBB, oFBB);
                var fODB = _n('v');
                _rz(z, fODB, 'class', 132, e, s, gg);
                var cPDB = _v();
                _(fODB, cPDB);
                if (_oz(z, 133, e, s, gg)) {
                    cPDB.wxVkey = 1;
                    var hQDB = _v();
                    _(cPDB, hQDB);
                    if (_oz(z, 134, e, s, gg)) {
                        hQDB.wxVkey = 1;
                    }
                    hQDB.wxXCkey = 1;
                }
                var oRDB = _n('v');
                _rz(z, oRDB, 'class', 135, e, s, gg);
                var cSDB = _n('v');
                _rz(z, cSDB, 'class', 136, e, s, gg);
                var oTDB = _v();
                _(cSDB, oTDB);
                if (_oz(z, 137, e, s, gg)) {
                    oTDB.wxVkey = 1;
                    var lUDB = _mz(z, 'v', ['bind:tap', 138, 'class', 1], [], e, s, gg);
                    var aVDB = _n('m');
                    _rz(z, aVDB, 'select', 140, e, s, gg);
                    _(lUDB, aVDB);
                    _(oTDB, lUDB);
                } else {
                    oTDB.wxVkey = 2;
                }
                oTDB.wxXCkey = 1;
                oTDB.wxXCkey = 3;
                _(oRDB, cSDB);
                var tWDB = _n('v');
                _rz(z, tWDB, 'class', 141, e, s, gg);
                var eXDB = _v();
                _(tWDB, eXDB);
                if (_oz(z, 142, e, s, gg)) {
                    eXDB.wxVkey = 1;
                }
                var bYDB = _v();
                _(tWDB, bYDB);
                if (_oz(z, 143, e, s, gg)) {
                    bYDB.wxVkey = 1;
                } else {
                    bYDB.wxVkey = 2;
                    var oZDB = _v();
                    _(bYDB, oZDB);
                    if (_oz(z, 144, e, s, gg)) {
                        oZDB.wxVkey = 1;
                    }
                    oZDB.wxXCkey = 1;
                }
                eXDB.wxXCkey = 1;
                bYDB.wxXCkey = 1;
                _(oRDB, tWDB);
                _(fODB, oRDB);
                var x1DB = _n('t');
                _(fODB, x1DB);
                cPDB.wxXCkey = 1;
                _(cDBB, fODB);
            } else if (_oz(z, 145, e, s, gg)) {
                cDBB.wxVkey = 2;
                var o2DB = _mz(z, 'a', ['src', 146, 'vClass', 1], [], e, s, gg);
                _(cDBB, o2DB);
            } else if (_oz(z, 148, e, s, gg)) {
                cDBB.wxVkey = 3;
                var f3DB = _n('v');
                _rz(z, f3DB, 'class', 149, e, s, gg);
                var c4DB = _mz(z, 'a', ['src', 150, 'vClass', 1], [], e, s, gg);
                _(f3DB, c4DB);
                var h5DB = _n('v');
                _rz(z, h5DB, 'class', 152, e, s, gg);
                var o6DB = _mz(z, 'e', ['useNew', -1, 'log', 153], [], e, s, gg);
                _(h5DB, o6DB);
                var c7DB = _mz(z, 's', ['bind:loadMore', 154, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var o8DB = _v();
                _(c7DB, o8DB);
                var l9DB = function (tAEB, a0DB, eBEB, gg) {
                    var oDEB = _mz(
                        z,
                        'h0',
                        [
                            'enableFeedsHpV1G2',
                            -1,
                            'showHelpSellSelfGroup',
                            -1,
                            'bind:onClick',
                            161,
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
                        tAEB,
                        a0DB,
                        gg
                    );
                    _(eBEB, oDEB);
                    return eBEB;
                };
                o8DB.wxXCkey = 4;
                _2z(z, 159, l9DB, e, s, gg, o8DB, 'item', 'index', 'activityNo');
                _(h5DB, c7DB);
                _(f3DB, h5DB);
                _(cDBB, f3DB);
            } else if (_oz(z, 169, e, s, gg)) {
                cDBB.wxVkey = 4;
                var xEEB = _mz(z, 'a', ['src', 170, 'vClass', 1], [], e, s, gg);
                _(cDBB, xEEB);
            }
            var oFEB = _mz(z, 'eu', ['canShowShortLink', -1, 'externalLink', -1, 'newVersion', -1, 'bind:close', 172, 'shareParams', 1, 'show', 2, 'type', 3], [], e, s, gg);
            _(fCBB, oFEB);
            var fGEB = _n('an');
            _rz(z, fGEB, 'id', 176, e, s, gg);
            _(fCBB, fGEB);
            cDBB.wxXCkey = 1;
            cDBB.wxXCkey = 3;
            cDBB.wxXCkey = 3;
            cDBB.wxXCkey = 3;
            cDBB.wxXCkey = 3;
            _(r, fCBB);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx14_XC_20';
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
    $gwx14_XC_20();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/b/l/a.wxml'] = [$gwx14_XC_20, './packageToC/b/l/a.wxml'];
} else {
    __wxAppCode__['packageToC/b/l/a.wxml'] = $gwx14_XC_20('./packageToC/b/l/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/shoppingCart/shoppingCart.wxml'] = [$gwx14_XC_20, './packageToC/pages/shoppingCart/shoppingCart.wxml'];
} else {
    __wxAppCode__['packageToC/pages/shoppingCart/shoppingCart.wxml'] = $gwx14_XC_20('./packageToC/pages/shoppingCart/shoppingCart.wxml');
}
__wxRoute = 'packageToC/b/l/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/b/l/a.js';
define(
    'packageToC/b/l/a.js',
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

        var s = require('../../../c');
        var o = require('../../$/fq');
        (0, s.p)({
            p: {
                goodsInfo: [3, {}],
                skuInfo: [3, {}],
                selectSkuInfo: [3, {}],
                skuId: [1, 0],
                isSoldOut: [2, false],
                isB: [2, false],
                orderingSkuGivingGoods: [3, {}],
                selectStatus: [2, false],
                selectDisable: [2, false],
                serverTime: [1, Date.now()],
                showGoodsStockType: [1, o.S.LIMIT_20_SHOW],
                doImpr: [2, false],
                index: [1, 0]
            },
            d: {
                $gray: {
                    quantityThreshold: 200
                }
            },
            m: {
                decreaseCount(s) {
                    var {
                        skuId: o,
                        goodsInfo: { goodsId: d },
                        skuInfo: { uniKey: e }
                    } = this;
                    this.t('decrease', {
                        skuId: o,
                        goodsId: d,
                        uniKey: e
                    });
                },
                increaseCount(s) {
                    var {
                        skuId: o,
                        goodsInfo: { goodsId: d },
                        skuInfo: { uniKey: e }
                    } = this;
                    this.t('increase', {
                        skuId: o,
                        goodsId: d,
                        uniKey: e
                    });
                },
                showSkuSelector() {
                    var {
                        goodsInfo: { goodsId: s },
                        skuInfo: { uniKey: o },
                        skuId: d,
                        index: e
                    } = this;
                    this.$click({
                        page_el_sn: 8497093,
                        extParams: {
                            goods_id: s,
                            idx: e
                        }
                    });
                    this.t('onShowDetail', {
                        id: s,
                        selectedSkuId: d,
                        uniKey: o
                    });
                },
                move() {},
                handleCountChange(o) {
                    var d = (0, s.g)(o, 'value');
                    var {
                        skuId: e,
                        goodsInfo: { goodsId: i },
                        skuInfo: { uniKey: t }
                    } = this;
                    this.t('countChange', {
                        value: d,
                        skuId: e,
                        goodsId: i,
                        uniKey: t
                    });
                },
                nl() {
                    var {
                        skuId: s,
                        goodsInfo: { goodsId: o },
                        skuInfo: { uniKey: d },
                        index: e
                    } = this;
                    this.t('onSelect', {
                        goodsId: o,
                        skuId: s,
                        uniKey: d,
                        index: e
                    });
                },
                handleActivityStop() {
                    this.s({
                        'skuInfo.isOnSpike': false
                    });
                },
                ahX() {
                    if (this.doImpr) {
                        var {
                            skuId: s,
                            goodsInfo: { goodsId: o, isOver: d, isOffShelves: e },
                            skuInfo: { discountPrice: i, activityNo: t },
                            isSoldOut: n,
                            index: u
                        } = this;
                        var a = !!i;
                        this.$impr({
                            page_el_sn: 8497093,
                            extParams: {
                                sku_id: s,
                                goods_id: o,
                                has_reduction: a,
                                show_reduction: !(d || n || e) && a,
                                activity_no: t,
                                goods_status: n ? 1 : e ? 2 : d ? 3 : 4,
                                idx: u
                            }
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/b/l/a.js'
    }
);
require('./packageToC/b/l/a.js');
__wxRoute = 'packageToC/pages/shoppingCart/shoppingCart';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/shoppingCart/shoppingCart.js';
define(
    'packageToC/pages/shoppingCart/shoppingCart.js',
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
        var i = require('../../../c');
        var a = require('../../$/m1');
        var s = require('../../$/m2');
        var n = require('../../$/a5');
        var o = require('../../c');
        var r = require('../../$/j8');
        var u = require('../../$/j9');
        require('../../../n/bh/a');
        var c = require('../../$/lj');
        var l = require('../../$/k6');
        var d = require('../../$/z');
        var h = require('../../$/y');
        var v = {
            url: '/api/ktt_order_core/customer/batch_activity/ordering/shopping_cart',
            $s: true,
            $c: true,
            $e: true
        };
        function p(t, e) {
            return '' + t + e;
        }
        function y(t, e, i) {
            if (void 0 === i) {
                i = 200;
            }
            var { desensitizedQuantity: a = 200, quantity: s = 0 } = t || {};
            return s || (a < i ? a : e);
        }
        var S = {
            deleteBtn: 5412824,
            selectAllBtn: 5412823,
            buyBtn: 5412820,
            countChangeBtn: 6833450,
            selectSku: 6833448,
            activityCard: 6833449,
            captainMoreActivity: 8622794,
            goToCaptainMoreLand: 8622796,
            inValidExpand: 8622793
        };
        var { navBarHeight: f } = (0, i.H)();
        var k = 'ensureSelectedSkusLoaded wait in-flight request timeout';
        var g = {
            url: '/api/ktt_gateway/shopcart/query/page',
            $s: true,
            $c: true,
            logFilter: i.jR,
            $e: true
        };
        class M extends i.B {
            formatList(t) {
                this.lastResult = t;
                return (null == t ? void 0 : t.shopCartItemList) || [];
            }
        }
        (0, n.p)({
            mixins: [d.m, h.a, i.gf],
            pageProperties: o.ai,
            behaviors: [i.j0, i.ge],
            data: {
                activityList: [],
                invalidActivityList: [],
                skuCountMap: {},
                skuSelectMap: {},
                activitySelectMap: {},
                skuInfoMap: {},
                loadFinish: false,
                loadError: false,
                totalCount: 0,
                selectAmount: 0,
                isEdit: false,
                isAllSelect: false,
                invalidSkuCount: 0,
                navBarHeight: f,
                goodsInfoMap: {},
                $gray: {
                    quantityThreshold: 200
                },
                bannerText: '',
                couponPrice: '',
                payPrice: 0,
                canBuy: true,
                activityErrorMap: {},
                hasMore: true,
                isLoading: false,
                tracking: S
            },
            validSkuKVMap: {},
            activityInfoMap: {},
            activitySkuIdMapList: {},
            paySkus: [],
            activityList: [],
            invalidActivityList: [],
            totalActivityCnt: 0,
            validSkuCount: 0,
            invalidSkuCount: 0,
            emptyPageCount: 0,
            fetchSeq: 0,
            goodsInfoMap: {},
            skuInfoMap: {},
            skuCountMap: {},
            shopCartModel: void 0,
            captainMoreUsedMap: {},
            cachedCaptItemList: [],
            pendingSkuSelect: {},
            onLoad() {
                this.initGetHotSellFeedsData();
                this.queryShopCartInfo(true);
                (0, i.K)({
                    type: 'shopping',
                    tags: {
                        shopping: this.$query.refer_page_name
                    }
                });
                (0, i.g2)();
            },
            onUnload() {
                i.J.cancel('payResult');
                i.J.triggerOnce(153);
            },
            onPullDownRefresh: (0, i._)(function () {
                var that = this;
                if (!that.isLoading) {
                    return (0, i.f)(that.queryShopCartInfo(), function () {
                        that.getActivityOrderDicount();
                        setTimeout(uni.stopPullDownRefresh);
                    });
                }
                setTimeout(uni.stopPullDownRefresh);
            }),
            goToCaptainRecommend(t) {
                var { captainUserNo: e, avatar: a } = (0, i.g)(t);
                this.i({
                    _x_rec_universal_src: '99'
                });
                (0, i.O)({
                    url: i.L.captainRecommendFeeds,
                    params: {
                        owner_user_no: e,
                        avatar: a
                    }
                });
                this.$click({
                    page_el_sn: S.goToCaptainMoreLand
                });
            },
            expandInvalidSkuList(e) {
                var { idx: a, from: s } = (0, i.g)(e);
                var n = ('invalid' === s ? this.invalidActivityList : this.activityList)[a];
                if (n) {
                    n.invalidSkuListExpand = true;
                    this.setData(t({}, ('invalid' === s ? 'invalidActivityList' : 'activityList') + '[' + a + '].invalidSkuListExpand', true));
                    this.$click({
                        page_el_sn: S.inValidExpand
                    });
                }
            },
            fmtCaptItemList(t) {
                try {
                    return t.map((t) => {
                        var { moreGoods: a = [], visitUsrCnt: s = 0 } = t;
                        t.moreGoods = a.map((t) => {
                            var { abstractTitle: a = '' } = t || {};
                            return e(
                                e({}, t),
                                {},
                                {
                                    abstractTitle: a.length > 6 ? (0, i.eK)(a, 6) : a
                                }
                            );
                        });
                        t.fmtFollowerCnt = (0, i.fJ)(s >= 100000 ? 100000 : s);
                        return t;
                    });
                } catch (t) {
                    console.log('CatchClause', t);
                    console.log('CatchClause', t);
                    this.$errorV2({
                        error: t,
                        name: 'fmtCaptItemList error'
                    });
                }
                return t;
            },
            getShopCartModel() {
                this.shopCartModel ||
                    (this.shopCartModel = new M({
                        requestConfig: e({}, g),
                        pageSize: 8,
                        useListId: true,
                        key: 'activityNo',
                        name: 'ShopCartPageModel'
                    }));
                return this.shopCartModel;
            },
            queryShopCartInfo: (0, i._)(function (t) {
                if (void 0 === t) {
                    t = false;
                }
                var that = this;
                var n = that.getShopCartModel();
                var o = ++that.fetchSeq;
                var r = t ? 0 : that.activityList.length + that.invalidActivityList.length;
                n.reset();
                that.setData({
                    isLoading: true
                });
                that.$showLoading({
                    title: '加载中',
                    mask: true
                });
                return (0, i.G)(
                    (0, a._)(
                        function () {
                            return (0, i.o)(
                                function () {
                                    return (0, i.f)(that.fetchShopCartPage(), function (a) {
                                        return (0, i.D)(function () {
                                            if (a) {
                                                that.showWarnModal(a.totalActivityCnt, a.maxGroupNum);
                                                return (0, i.d)(
                                                    function () {
                                                        if (!t) {
                                                            var s = false;
                                                            var o = a;
                                                            var u = 0;
                                                            return (0, i.n)(
                                                                (0, i.eT)(
                                                                    function () {
                                                                        return !s && !!n.hasMore && that.activityList.length + that.invalidActivityList.length < r && u < 2;
                                                                    },
                                                                    void 0,
                                                                    function () {
                                                                        return (0, i.f)(that.fetchShopCartPage(), function (t) {
                                                                            t ? ((o = t), u++) : (s = true);
                                                                        });
                                                                    }
                                                                ),
                                                                function () {
                                                                    that.renderShopCartWholesale(o);
                                                                }
                                                            );
                                                        }
                                                        that.renderShopCartWholesale(a);
                                                    },
                                                    function () {
                                                        that.getActivityOrderDicount();
                                                        that.getCurrentSelectAmount();
                                                        that.checkSelectAllStatus();
                                                    }
                                                );
                                            }
                                        });
                                    });
                                },
                                function (t) {
                                    that.$errorV2({
                                        error: t,
                                        name: 'get shop cart info fail'
                                    });
                                    that.handleShopCartQueryError(t, o);
                                    if (o === that.fetchSeq) {
                                        that.setData({
                                            loadFinish: true,
                                            loadError: true
                                        });
                                    }
                                }
                            );
                        },
                        function (t, i) {
                            if (o === that.fetchSeq) {
                                that.setData({
                                    isLoading: false,
                                    hasMore: n.hasMore
                                });
                                that.$hideLoading();
                            }
                            return (0, s._)(t, i);
                        }
                    )
                );
            }),
            fetchShopCartPage: (0, i._)(function () {
                var that = this;
                var s = that.getShopCartModel();
                var { $gray: n } = that;
                return (0, i.f)(s.getNextPage(), function (o) {
                    var { abort: r, list: u = [], isFirstPage: d } = o;
                    if (!r) {
                        var { captItemList: h = [], totalActivityCnt: v, validSkuCount: S, invalidSkuCount: f, maxGroupNum: k } = s.lastResult || {};
                        if (h && h.length) {
                            that.cachedCaptItemList = h;
                        }
                        var g = (h && h.length ? h : that.cachedCaptItemList) || [];
                        if (d) {
                            that.captainMoreUsedMap = {};
                            that.totalActivityCnt = v || 0;
                            that.validSkuCount = S || 0;
                            that.invalidSkuCount = f || 0;
                            that.emptyPageCount = 0;
                        }
                        s.hasMore && !u.length ? (that.emptyPageCount++, that.emptyPageCount >= 5 && s.updateHasMore(false)) : (that.emptyPageCount = 0);
                        var M = (function (a) {
                            var { shopCartItemList: s = [], skuSelectMap: n = {}, quantityThreshold: o = 200, captItemList: r = [], prevState: u, captainMoreUsedMap: d = {} } = a;
                            var h = (0, i.am)();
                            var {
                                activityList: v = [],
                                invalidActivityList: S = [],
                                activityInfoMap: f = {},
                                skuCountMap: k = {},
                                skuInfoMap: g = {},
                                activitySkuIdMapList: M = {},
                                goodsInfoMap: I = {},
                                validSkuKVMap: m = {}
                            } = u || {};
                            var C = (s || []).reduce(
                                (a, s) => {
                                    var {
                                        invalidActivityList: r,
                                        activityInfoMap: u,
                                        skuCountMap: d,
                                        activityList: v,
                                        skuInfoMap: S,
                                        activitySkuIdMapList: f,
                                        goodsInfoMap: k,
                                        validSkuKVMap: g,
                                        skuSelect: M,
                                        activitySelect: I,
                                        newActivityItems: m,
                                        newInvalidActivityItems: C,
                                        hasMiddleInsert: L
                                    } = a;
                                    var { activityNo: A, status: _, ownerUserNo: w, endTime: T, promoInfo: $, quantityDiscountInfo: D, displayType: x, skuDetail: q } = s;
                                    var b = s.skuList;
                                    var { goodsMap: E, skuMap: P } = (0, l.f)({
                                        goodsList: q || [],
                                        serverTime: h
                                    });
                                    var O = (function (t) {
                                        return ![i.M.STOPPED, i.M.DELETE].includes(t);
                                    })(_);
                                    if (!b.length || (0, i.jQ)(x)) {
                                        return a;
                                    }
                                    var {
                                        skuIdList: N,
                                        isSelectAllSku: K,
                                        noGoodsInfoIdList: G
                                    } = b.reduce(
                                        (a, r) => {
                                            var { skuId: u, amount: l, goodsId: v, priceSnapshot: f } = r;
                                            if (!E[v] || !P[u]) {
                                                a.noGoodsInfoIdList.push(v);
                                                return a;
                                            }
                                            a.skuIdList.push(u);
                                            var I = p(u, A);
                                            var m = p(v, A);
                                            var C =
                                                (0, c.g)({
                                                    count: l,
                                                    goodsInfo: E[v],
                                                    selectedList: [],
                                                    skuInfo: e(
                                                        e({}, P[u]),
                                                        {},
                                                        {
                                                            quantity: y(P[u], l, o)
                                                        }
                                                    ),
                                                    selectSkuMap: t({}, u, {
                                                        count: l
                                                    })
                                                }) || l;
                                            if (O) {
                                                g[I] = u;
                                                d[I] = {
                                                    count: C
                                                };
                                            }
                                            var L = n[I];
                                            r.uniKey = I;
                                            r.fakeGoodsId = m;
                                            var { spikeEndTime: _ } = E[v];
                                            var { price: w } = P[u];
                                            var T = f > w ? +i.N.price(f - w, 100) : '';
                                            var $ = _ > h;
                                            var D = $ && _ - h > 36000000 ? i.N.formatTime(_, 'M月d日 hh:mm') : '';
                                            var x = !(P[u].desensitizedQuantity > 0);
                                            var q = 5 === E[v].goodsStatus;
                                            if (x || q || !O) {
                                                s.hasInvalidGoods = true;
                                            }
                                            S[I] = e(
                                                e(e({}, P[u]), r),
                                                {},
                                                {
                                                    isOnSpike: $,
                                                    isMoreThanTenHours: D,
                                                    isSoldOut: x,
                                                    isOffShelves: q,
                                                    fakeGoodsId: m,
                                                    discountPrice: T
                                                }
                                            );
                                            L || S[I].isSoldOut || (a.isSelectAllSku = false);
                                            if (!S[I].isSoldOut && O) {
                                                M[I] = L;
                                            }
                                            k[m]
                                                ? (k[m].count += C)
                                                : (k[m] = e(
                                                      e({}, E[v]),
                                                      {},
                                                      {
                                                          isOver: !O,
                                                          count: C || 0
                                                      }
                                                  ));
                                            return a;
                                        },
                                        {
                                            skuIdList: [],
                                            isSelectAllSku: true,
                                            noGoodsInfoIdList: []
                                        }
                                    );
                                    s.skuList = b.filter((t) => !G.includes(null == t ? void 0 : t.goodsId));
                                    if (!s.skuList.length) {
                                        return a;
                                    }
                                    var B = s.skuList.every((t) => {
                                        var { isSoldOut: e, fakeGoodsId: i } = S[t.uniKey];
                                        var { noStartGoodsSpike: a } = k[i];
                                        return e || a;
                                    });
                                    s.invalidSkuList = s.skuList.filter((t) => S[t.uniKey].isSoldOut || S[t.uniKey].isOffShelves);
                                    s.validSkuList = s.skuList.filter((t) => !S[t.uniKey].isSoldOut && !S[t.uniKey].isOffShelves);
                                    I[A] = !B && K;
                                    var V = (0, i.k)(D || {}, 'ruleList') || [];
                                    var R = (0, i.k)($ || {}, 'discountInfoMap.' + i.fR.FULL_REDUCTION) || [];
                                    var W = V.concat(R);
                                    Number(T) - h < 259200000 ? (s.showActivityCountdown = true) : (delete s.startTime, delete s.endTime);
                                    if (W.length) {
                                        s.discountInfoList = W;
                                        var { isWrap: j, wrapIndex: U } = (function (t) {
                                            var { isWrap: e, wrapIndex: a } = t.reduce(
                                                (t, e, a) => {
                                                    var { discountDesc: s } = e;
                                                    var n = (0, i.ei)(s || '', 22) + 22;
                                                    t.totalWith = t.totalWith + n;
                                                    if (!t.isWrap && t.totalWith > 520) {
                                                        t.isWrap = true;
                                                        t.wrapIndex = a;
                                                    }
                                                    return t;
                                                },
                                                {
                                                    totalWith: 0,
                                                    isWrap: false,
                                                    wrapIndex: 0
                                                }
                                            );
                                            return {
                                                isWrap: e,
                                                wrapIndex: a
                                            };
                                        })(W);
                                        s.discountWithWrap = j;
                                        s.showDiscountInfo = !j;
                                        s.wrapIndex = U;
                                        s.firstLineDiscount = W.slice(0, U);
                                        s.secondLineDiscount = W.slice(U);
                                    }
                                    f[A] = N;
                                    delete s.skuDetail;
                                    s.title = (0, i.eK)(s.title || '', 20);
                                    u[A] = e(
                                        e({}, s),
                                        {},
                                        {
                                            goodsMap: E
                                        }
                                    );
                                    var F = O ? v : r;
                                    var H = F.map((t) => t.ownerUserNo).lastIndexOf(w);
                                    H < 0 ? F.push(s) : (F.splice(H + 1, 0, s), H + 1 !== F.length - 1 && (L[O ? 'activity' : 'invalid'] = true));
                                    O ? m.push(s) : C.push(s);
                                    return {
                                        invalidActivityList: r,
                                        activityInfoMap: u,
                                        skuCountMap: d,
                                        activityList: v,
                                        skuInfoMap: S,
                                        activitySkuIdMapList: f,
                                        goodsInfoMap: k,
                                        validSkuKVMap: g,
                                        skuSelect: M,
                                        activitySelect: I,
                                        newActivityItems: m,
                                        newInvalidActivityItems: C,
                                        hasMiddleInsert: L
                                    };
                                },
                                {
                                    invalidActivityList: S,
                                    activityInfoMap: f,
                                    skuCountMap: k,
                                    activityList: v,
                                    skuInfoMap: g,
                                    activitySkuIdMapList: M,
                                    goodsInfoMap: I,
                                    validSkuKVMap: m,
                                    skuSelect: {},
                                    activitySelect: {},
                                    newActivityItems: [],
                                    newInvalidActivityItems: [],
                                    hasMiddleInsert: {
                                        activity: false,
                                        invalid: false
                                    }
                                }
                            );
                            try {
                                var L = C.newActivityItems.concat(C.newInvalidActivityItems);
                                for (var A of r) {
                                    var { ownerUserNo: _ } = A;
                                    if (!d[_]) {
                                        for (var w of L) {
                                            if (w.hasInvalidGoods && _ === w.ownerUserNo) {
                                                w.captainMoreList = A;
                                                d[_] = true;
                                                break;
                                            }
                                        }
                                    }
                                }
                            } catch (t) {
                                console.log('CatchClause', t);
                                console.log('CatchClause', t);
                                (0, i.aJ)({
                                    msg: 'formatFlatActivityList insert captainMoreList error',
                                    e: t
                                });
                            }
                            return C;
                        })({
                            shopCartItemList: u,
                            skuSelectMap: that.skuSelectMap,
                            quantityThreshold: n.quantityThreshold,
                            captItemList: that.fmtCaptItemList(g),
                            prevState: d
                                ? void 0
                                : {
                                      activityList: that.activityList,
                                      invalidActivityList: that.invalidActivityList,
                                      activityInfoMap: that.activityInfoMap,
                                      skuCountMap: that.skuCountMap,
                                      skuInfoMap: that.skuInfoMap,
                                      activitySkuIdMapList: that.activitySkuIdMapList,
                                      goodsInfoMap: that.goodsInfoMap,
                                      validSkuKVMap: that.validSkuKVMap
                                  },
                            captainMoreUsedMap: that.captainMoreUsedMap
                        });
                        that.activityInfoMap = M.activityInfoMap;
                        that.activitySkuIdMapList = M.activitySkuIdMapList;
                        that.validSkuKVMap = M.validSkuKVMap;
                        that.activityList = M.activityList;
                        that.goodsInfoMap = M.goodsInfoMap;
                        that.skuInfoMap = M.skuInfoMap;
                        that.invalidActivityList = M.invalidActivityList;
                        that.skuCountMap = M.skuCountMap;
                        that.pendingSkuSelect = d ? M.skuSelect : e(e({}, that.pendingSkuSelect), M.skuSelect);
                        return {
                            isFirstPage: !!d,
                            result: M,
                            hasMore: s.hasMore,
                            totalActivityCnt: v,
                            maxGroupNum: k
                        };
                    }
                });
            }),
            calcActivitySelectMap(t, e) {
                var { isEdit: i } = this;
                var a = {};
                e.forEach((e) => {
                    var s = (this.activitySkuIdMapList[e] || []).filter((t) => {
                        var a = p(t, e);
                        var { isSoldOut: s, isOffShelves: n, fakeGoodsId: o } = this.skuInfoMap[a] || {};
                        var { noStartGoodsSpike: r } = this.goodsInfoMap[o] || {};
                        return i || !(s || n || r);
                    });
                    a[e] = s.length > 0 && s.every((i) => !!t[p(i, e)]);
                });
                return a;
            },
            renderShopCartWholesale(t) {
                var { hasMore: e } = t;
                var { skuSelectMap: a } = this;
                var s = {};
                Object.keys(this.pendingSkuSelect).forEach((t) => {
                    if (a[t]) {
                        s[t] = true;
                    }
                });
                Object.keys(a).forEach((t) => {
                    if (a[t] && !this.skuInfoMap[t]) {
                        s[t] = true;
                    }
                });
                var n = this.calcActivitySelectMap(
                    s,
                    this.activityList.map((t) => t.activityNo)
                );
                this.setData({
                    loadFinish: true,
                    loadError: false,
                    serverTime: (0, i.am)(),
                    totalCount: this.validSkuCount,
                    invalidSkuCount: this.invalidSkuCount,
                    skuSelectMap: s,
                    activitySelectMap: n,
                    activityNum: this.activityList.length + this.invalidActivityList.length,
                    activityList: this.activityList,
                    invalidActivityList: this.invalidActivityList,
                    skuCountMap: this.skuCountMap,
                    goodsInfoMap: this.goodsInfoMap,
                    skuInfoMap: this.skuInfoMap,
                    hasMore: e
                });
            },
            renderShopCartIncremental(t) {
                var { result: e, hasMore: i } = t;
                var a = {
                    invalidSkuCount: this.invalidSkuCount,
                    activityNum: e.activityList.length + e.invalidActivityList.length,
                    hasMore: i
                };
                var s = (t, i, s) => {
                    if (s) {
                        a[t] = e[t];
                    } else {
                        var n = e[t].length - i.length;
                        i.forEach((e, i) => {
                            a[t + '[' + (n + i) + ']'] = e;
                        });
                    }
                };
                s('activityList', e.newActivityItems, e.hasMiddleInsert.activity);
                s('invalidActivityList', e.newInvalidActivityItems, e.hasMiddleInsert.invalid);
                var n = (t, e) => {
                    var { skuList: i = [] } = t;
                    i.forEach((t) => {
                        var { uniKey: i, fakeGoodsId: s } = t;
                        a['goodsInfoMap.' + s] = this.goodsInfoMap[s];
                        a['skuInfoMap.' + i] = this.skuInfoMap[i];
                        if (e) {
                            a['skuCountMap.' + i] = this.skuCountMap[i];
                        }
                    });
                };
                e.newActivityItems.forEach((t) => {
                    n(t, true);
                });
                e.newInvalidActivityItems.forEach((t) => {
                    n(t, false);
                });
                var { skuSelectMap: o } = this;
                var r = {};
                Object.keys(e.skuSelect).forEach((t) => {
                    r[t] = !!o[t];
                    a['skuSelectMap.' + t] = r[t];
                });
                var u = this.calcActivitySelectMap(
                    r,
                    e.newActivityItems.map((t) => t.activityNo)
                );
                Object.keys(u).forEach((t) => {
                    a['activitySelectMap.' + t] = u[t];
                });
                this.setData(a);
            },
            loadMoreShopCart: (0, i._)(function () {
                var that = this;
                var e = that.getShopCartModel();
                if (e.hasMore && !that.isLoading) {
                    var n = ++that.fetchSeq;
                    that.setData({
                        isLoading: true
                    });
                    return (0, i.G)(
                        (0, a._)(
                            function () {
                                return (0, i.o)(
                                    function () {
                                        return (0, i.f)(that.fetchShopCartPage(), function (e) {
                                            if (e) {
                                                e.isFirstPage
                                                    ? (that.renderShopCartWholesale(e), that.getActivityOrderDicount(), that.getCurrentSelectAmount(), that.checkSelectAllStatus())
                                                    : (that.renderShopCartIncremental(e),
                                                      that.getActivityOrderDicount(),
                                                      that.getCurrentSelectAmount(),
                                                      that.checkSelectAllStatus());
                                            }
                                        });
                                    },
                                    function (e) {
                                        that.$errorV2({
                                            error: e,
                                            name: 'load shop cart page fail'
                                        });
                                        that.handleShopCartQueryError(e, n);
                                    }
                                );
                            },
                            function (i, a) {
                                if (n === that.fetchSeq) {
                                    that.setData({
                                        isLoading: false,
                                        hasMore: e.hasMore
                                    });
                                }
                                return (0, s._)(i, a);
                            }
                        )
                    );
                }
            }),
            handleChooseSku(e) {
                var { uniKey: a, goodsId: s, index: n } = (0, i.g)(e);
                var { skuSelectMap: o } = this;
                var { skuInfoMap: r } = this;
                var { activityNo: u } = r[a] || {};
                if (u) {
                    var c = !o[a];
                    this.$click({
                        page_el_sn: S.selectSku,
                        extParams: {
                            goods_id: s,
                            idx: n
                        }
                    });
                    if (this.checkSkuIsAvaliable(a, true)) {
                        (c && !this.checkMultActSelectLimit(u, a)) ||
                            (this.setData(t({}, 'skuSelectMap.' + a, c)),
                            this.checkActivitySelectStatus(u),
                            this.checkSelectAllStatus(),
                            this.getActivityOrderDicount(),
                            this.getCurrentSelectAmount());
                    }
                }
            },
            checkActivitySelectStatus(e) {
                var { skuSelectMap: i } = this;
                var a = this.activitySkuIdMapList[e];
                var s = this.getValidSkuIdList(a, e).every((t) => {
                    var a = p(t, e);
                    return i[a];
                });
                this.setData(t({}, 'activitySelectMap.' + e, s));
            },
            checkSkuIsAvaliable(t, e) {
                if (void 0 === e) {
                    e = false;
                }
                var { isEdit: i, goodsInfoMap: a } = this;
                var { skuInfoMap: s } = this;
                var { isSoldOut: n, fakeGoodsId: o, isOffShelves: r } = s[t] || {};
                var { noStartGoodsSpike: u } = a[o] || {};
                return !(
                    !i &&
                    (n ||
                        r ||
                        (u &&
                            (e &&
                                this.$showToast({
                                    title: '秒杀暂未开始'
                                }),
                            1)))
                );
            },
            getValidSkuIdList(t, e) {
                return (t || []).filter((t) => {
                    var i = p(t, e);
                    return this.checkSkuIsAvaliable(i);
                });
            },
            checkSelectAllStatus() {
                var { skuSelectMap: t, isEdit: e } = this;
                if (e) {
                    this.setData({
                        isAllSelect: !Object.keys(this.validSkuKVMap).some((e) => !t[e])
                    });
                }
            },
            checkMultActSelectLimit(t, e) {
                if (void 0 === e) {
                    e = '';
                }
                var i = this.getSelectSkus();
                var a = this.getSelectActivity();
                var s = a.includes(t) ? a.length : a.length + 1;
                var n = e ? i.length + 1 : i.length;
                var { isEdit: o } = this;
                if (o) {
                    return true;
                }
                if (s > 5) {
                    this.$showToast({
                        title: '最多可选5个团合并支付',
                        icon: 'none'
                    });
                    return false;
                }
                if (s > 1) {
                    if (n > 30) {
                        this.$showToast({
                            title: '最多可选择30个商品合并支付',
                            icon: 'none'
                        });
                        return false;
                    }
                } else if (n > c.L) {
                    this.$showToast({
                        title: '最多可选' + c.L + '个商品',
                        icon: 'none'
                    });
                    return false;
                }
                return true;
            },
            getSelectSkus() {
                var { skuSelectMap: t } = this;
                return Object.keys(t).filter((e) => t[e]);
            },
            getSelectActivity() {
                var { skuInfoMap: t } = this;
                var e = this.getSelectSkus()
                    .map((e) => {
                        var { activityNo: i } = t[e] || {};
                        return i;
                    })
                    .filter((t) => !!t);
                return [...new Set(e)];
            },
            clickChooseActivity(t) {
                var { activityNo: e } = (0, i.g)(t);
                this.handleChooseActivity(e);
            },
            handleChooseActivity(t) {
                var { activitySelectMap: e, isEdit: i } = this;
                var a = !e[t];
                var s = this.activitySkuIdMapList[t];
                var n = this.getValidSkuIdList(s, t);
                if ((i || n.length) && (!a || this.checkMultActSelectLimit(t))) {
                    var o = this.getSelectActivity();
                    var r = (o.includes(t) ? o.length : +a + o.length) > 1 ? 30 : c.L;
                    var u = this.getSelectSkus();
                    var l = u.length;
                    var d = n.reduce((e, s) => {
                        var n = p(s, t);
                        if (!i && a) {
                            if (l >= r) {
                                this.$showToast({
                                    title: '最多可选择' + r + '个商品合并支付',
                                    icon: 'none'
                                });
                                return e;
                            }
                            if (!u.includes(n) && l < r) {
                                e['skuSelectMap.' + n] = a;
                                l++;
                            }
                        } else {
                            e['skuSelectMap.' + n] = a;
                        }
                        return e;
                    }, {});
                    this.setData(d);
                    this.checkActivitySelectStatus(t);
                    this.checkSelectAllStatus();
                    this.getActivityOrderDicount();
                    this.getCurrentSelectAmount();
                }
            },
            getCurrentSelectAmount() {
                var { skuSelectMap: t } = this;
                var { skuCountMap: e } = this;
                var i = Object.keys(t).reduce((i, a) => {
                    var s;
                    if (t[a]) {
                        i += (null === (s = e[a]) || void 0 === s ? void 0 : s.count) || 0;
                    }
                    return i;
                }, 0);
                this.setData({
                    selectAmount: i
                });
            },
            handleChooseAll() {
                var { isAllSelect: t } = this;
                var e = this.activityList;
                this.$click({
                    page_el_sn: S.selectAllBtn
                });
                var i = !t;
                var a = {
                    isAllSelect: i,
                    skuSelectMap: {},
                    activitySelectMap: {}
                };
                if (i) {
                    var { skuSelectMap: s, activitySelectMap: n } = e.reduce(
                        (t, e) => {
                            var { activityNo: i, skuList: a } = e;
                            var { skuSelectMap: s, activitySelectMap: n } = t;
                            n[i] = true;
                            a.forEach((t) => {
                                var { uniKey: e } = t;
                                s[e] = true;
                            });
                            return {
                                skuSelectMap: s,
                                activitySelectMap: n
                            };
                        },
                        {
                            skuSelectMap: {},
                            activitySelectMap: {}
                        }
                    );
                    a.skuSelectMap = s;
                    a.activitySelectMap = n;
                }
                this.setData(a);
            },
            ensureSelectedSkusLoaded: (0, i._)(function () {
                var that = this;
                var e = that.getShopCartModel();
                var n = () => that.getSelectSkus().some((e) => !that.skuInfoMap[e]);
                if (n()) {
                    var o = ++that.fetchSeq;
                    that.setData({
                        isLoading: true
                    });
                    that.$showLoading({
                        title: '加载中',
                        mask: true
                    });
                    var r = 0;
                    return (0, a._)(
                        function () {
                            return (0, i.eT)(
                                function () {
                                    return !!e.hasMore && !!n();
                                },
                                void 0,
                                function () {
                                    return (0, i.f)(that.fetchShopCartPage(), function (e) {
                                        return (0, i.d)(
                                            function () {
                                                if (!e) {
                                                    if (++r > 100) {
                                                        throw new Error(k);
                                                    }
                                                    return (0, i.a8)((0, i.cP)(50));
                                                }
                                            },
                                            function (i) {
                                                r = 0;
                                                e.isFirstPage
                                                    ? (that.renderShopCartWholesale(e), that.getActivityOrderDicount(), that.getCurrentSelectAmount())
                                                    : that.renderShopCartIncremental(e);
                                                that.checkSelectAllStatus();
                                            }
                                        );
                                    });
                                }
                            );
                        },
                        function (i, a) {
                            if (o === that.fetchSeq) {
                                that.setData({
                                    isLoading: false,
                                    hasMore: e.hasMore
                                });
                                that.$hideLoading();
                            }
                            return (0, s._)(i, a);
                        }
                    );
                }
            }),
            handleBuy: (0, i._)(function () {
                var t = false;
                var that = this;
                return (0, i.n)(
                    (0, i.o)(
                        function () {
                            return (0, i.a8)(that.ensureSelectedSkusLoaded());
                        },
                        function (s) {
                            var n = s instanceof Error && s.message === k;
                            that.$errorV2(
                                e(
                                    {
                                        error: s,
                                        name: 'ensure selected skus loaded fail'
                                    },
                                    n
                                        ? {
                                              module: i.aD.NETWORK
                                          }
                                        : {}
                                )
                            );
                            that.$showToast({
                                title: '网络异常，请稍后重试',
                                icon: 'none'
                            });
                            t = true;
                        }
                    ),
                    function (e) {
                        if (t) {
                            return e;
                        }
                        var s = that.querySkus();
                        var n = that.getSelectActivity();
                        var { canBuy: o, bannerText: r } = that;
                        var u = (s || []).map((t) => t.goodsId);
                        that.$click({
                            page_el_sn: S.buyBtn,
                            extParams: {
                                goods_list: u,
                                goods_id_list: u
                            }
                        });
                        if (s.length) {
                            if (o) {
                                var c = (0, i.bO)();
                                that.$infoByBatch({
                                    msg: 'global shop cart handleBuy start',
                                    data: {
                                        eventId: c
                                    }
                                });
                                that.refreshNextShow();
                                that.i({
                                    _x_rec_universal_src: '23'
                                });
                                if (1 === n.length) {
                                    that.paySkus = s;
                                    (0, i.O)({
                                        url: i.L.orderCheckout,
                                        params: {
                                            collection_activity_no: n[0]
                                        },
                                        success: () => {
                                            that.triggerCheckoutSkus(s);
                                        }
                                    });
                                    (0, i.K)({
                                        type: 'multi_activity_pay',
                                        tags: {
                                            multiActivityPay: '1'
                                        }
                                    });
                                } else {
                                    var { activitySkus: l, skuList: d } = that.getMultiActivitySkus();
                                    i.J.cancel('acceptSkus');
                                    i.J.trigger('acceptSkus', l);
                                    that.initPayResultListener();
                                    that.paySkus = d;
                                    (0, i.O)({
                                        url: i.L.multiOrderCheckout
                                    });
                                    (0, i.K)({
                                        type: 'multi_activity_pay',
                                        tags: {
                                            multiActivityPay: '' + l.length
                                        }
                                    });
                                }
                                that.$infoByBatch({
                                    msg: 'global shop cart handleBuy success',
                                    data: {
                                        skus: s,
                                        eventId: c
                                    }
                                });
                            } else {
                                that.$showToast({
                                    title: r
                                });
                            }
                        } else {
                            that.$showToast({
                                title: '请先勾选要购买的商品'
                            });
                        }
                    }
                );
            }),
            getMultiActivitySkus() {
                var { skuCountMap: t } = this;
                var e = this.getSelectActivity();
                var i = this.getSelectSkus();
                return e.reduce(
                    (e, a) => {
                        var { skuList: s = [] } = this.activityInfoMap[a];
                        var n = s
                            .filter((t) => i.includes(t.uniKey))
                            .map((e) => {
                                var i;
                                var { goodsId: a, skuId: s, uniKey: n } = e;
                                return {
                                    skuId: s,
                                    goodsId: a,
                                    goodsNum: null === (i = t[n]) || void 0 === i ? void 0 : i.count
                                };
                            });
                        e.activitySkus.push({
                            activityNo: a,
                            skus: n
                        });
                        e.skuList = e.skuList.concat(n);
                        return e;
                    },
                    {
                        activitySkus: [],
                        skuList: []
                    }
                );
            },
            initPayResultListener() {
                i.J.cancel('payResult');
                i.J.listen('payResult', () => {
                    this.initState();
                    var t = (this.paySkus || []).map((t) => t.skuId);
                    this.deleteSku(t);
                });
            },
            triggerCheckoutSkus(t) {
                this.initPayResultListener();
                i.J.trigger('acceptSkus', t);
            },
            querySkus() {
                var { skuSelectMap: t } = this;
                var { skuInfoMap: e, skuCountMap: i } = this;
                return this.getSelectSkus().reduce((a, s) => {
                    if (t[s]) {
                        var n = e[s];
                        if (!n) {
                            return a;
                        }
                        var { goodsId: o, skuId: r } = n;
                        var { count: u = 0 } = i[s] || {};
                        if (u) {
                            a.push({
                                goodsId: o,
                                skuId: r,
                                goodsNum: u
                            });
                        }
                    }
                    return a;
                }, []);
            },
            refreshNextShow() {
                this.$addNextShowCallback(() => {
                    this.queryShopCartInfo();
                });
            },
            initState() {
                this.setData({
                    skuSelectMap: {},
                    isAllSelect: false,
                    activitySelectMap: {},
                    selectAmount: 0,
                    payPrice: 0,
                    bannerText: ''
                });
            },
            handleCountIncrease(t) {
                var { skuId: e, goodsId: a, uniKey: s } = (0, i.g)(t);
                this.handleCountChange({
                    goodsId: a,
                    skuId: e,
                    deltaCount: 1,
                    uniKey: s,
                    curCount: 0
                });
            },
            handleCountDecrease(t) {
                var { skuId: e, goodsId: a, uniKey: s } = (0, i.g)(t);
                this.handleCountChange({
                    goodsId: a,
                    skuId: e,
                    deltaCount: -1,
                    uniKey: s,
                    curCount: 0
                });
            },
            handleCountInput(t) {
                var { value: e, skuId: a, goodsId: s, uniKey: n } = (0, i.g)(t);
                this.handleCountChange({
                    goodsId: s,
                    skuId: a,
                    deltaCount: 0,
                    uniKey: n,
                    curCount: e
                });
            },
            handleCountChange: (0, i.bM)(
                (0, i._)(function (t) {
                    var a;
                    var { goodsId: s, skuId: n, uniKey: o, deltaCount: r, curCount: u } = t;
                    var that = this;
                    var { goodsInfoMap: d, skuSelectMap: h, $gray: v } = that;
                    var { skuInfoMap: y, skuCountMap: f } = that;
                    var { activityNo: k, fakeGoodsId: g } = y[o] || {};
                    that.$click({
                        page_el_sn: S.countChangeBtn
                    });
                    if (k && g) {
                        var M = that.activitySkuIdMapList[k] || [];
                        var { selectedList: I, selectSkuMap: m } = M.reduce(
                            (t, e) => {
                                var { selectedList: i, selectSkuMap: a } = t;
                                var s = p(e, k);
                                if (h[s] || e === n) {
                                    i.push(e);
                                    a[e] = f[s];
                                }
                                return {
                                    selectedList: i,
                                    selectSkuMap: a
                                };
                            },
                            {
                                selectedList: [],
                                selectSkuMap: {}
                            }
                        );
                        var C = e({}, y[o]);
                        var { desensitizedQuantity: L } = C;
                        var A = u || ((null === (a = m[n]) || void 0 === a ? void 0 : a.count) || 0) + r;
                        return (0, i.f)(
                            that.getAvaliableQuantity({
                                desensitizedQuantity: L,
                                quantityThreshold: v.quantityThreshold,
                                currentCount: A,
                                collectionActivityNo: k,
                                goodsId: s,
                                selectedSkuId: n
                            }),
                            function (t) {
                                C.quantity = t;
                                var e = (0, c.c)({
                                    deltaCount: r,
                                    selectedSkuId: n,
                                    curCount: u,
                                    selectedList: I,
                                    selectSkuMap: m,
                                    skuInfo: C,
                                    goodsInfo: d[g],
                                    originDeltaCount: r
                                });
                                return (0, i.D)(function () {
                                    if (!(e > 0)) {
                                        return (0, i.f)(that.updateSkuAmount(k, s, n, 0).catch(i.e), function () {
                                            that.queryShopCartInfo();
                                        });
                                    }
                                    that.interUpdateSkuAmount({
                                        goodsId: s,
                                        skuId: n,
                                        amount: e,
                                        uniKey: o
                                    });
                                });
                            }
                        );
                    }
                    that.$errorV2({
                        error: JSON.stringify({
                            goodsId: s,
                            skuId: n,
                            uniKey: o,
                            deltaCount: r,
                            curCount: u,
                            skuInfo: y[o]
                        }),
                        name: 'invalid shopping cart count change'
                    });
                })
            ),
            interUpdateSkuAmount(e) {
                var a;
                var { goodsId: s, skuId: n, amount: o, uniKey: r } = e;
                var { skuSelectMap: u, totalCount: c } = this;
                var { skuInfoMap: l, skuCountMap: d } = this;
                var h = l[r];
                var v = d[r];
                if (h && v) {
                    var { activityNo: p, fakeGoodsId: y } = h;
                    var S = u[r];
                    var f = (null == v ? void 0 : v.count) || 0;
                    var k = null !== (a = h.amount) && void 0 !== a ? a : f;
                    h.amount = o;
                    d[r].count = o;
                    this.setData(
                        t(
                            t(t(t({}, 'skuCountMap.' + r + '.count', o), 'skuInfoMap.' + r + '.amount', o), 'totalCount', c + (o - k)),
                            'goodsInfoMap.' + y + '.count',
                            this.getGoodsTotalCount(p, d, y)
                        )
                    );
                    if (S) {
                        this.getActivityOrderDicount();
                        this.getCurrentSelectAmount();
                    }
                    this.updateSkuAmount(p, s, n, o).catch(i.e);
                }
            },
            getGoodsTotalCount(t, e, i) {
                var { goodsInfoMap: a } = this;
                return (a[i].skuIdList || []).reduce((i, a) => {
                    var s = p(a, t);
                    var { count: n = 0 } = e[s] || {};
                    return i + n;
                }, 0);
            },
            deleteSku(t) {
                if (t && t.length) {
                    this.$baseRequest(
                        e(
                            e({}, u.d),
                            {},
                            {
                                data: {
                                    skuIdList: t
                                }
                            }
                        )
                    )
                        .then(() => {
                            this.queryShopCartInfo();
                        })
                        .catch(i.e);
                }
            },
            handleActivityStop() {
                this.isLoading || this.queryShopCartInfo();
            },
            clearInvalidActivity() {
                var that = this;
                var a = this.getShopCartModel().listId;
                a
                    ? (0, i.b)(
                          e(
                              e({}, r.d),
                              {},
                              {
                                  data: {
                                      listId: a
                                  }
                              }
                          )
                      )
                          .then(
                              (0, i._)(function () {
                                  that.setData({
                                      invalidActivityList: [],
                                      invalidSkuCount: 0
                                  });
                                  that.invalidActivityList = [];
                                  return (0, i.f)(that.queryShopCartInfo(), function () {
                                      that.$showToast({
                                          title: '失效商品已清空'
                                      });
                                  });
                              })
                          )
                          .catch(i.e)
                    : this.$showToast({
                          title: '暂不支持清除失效商品',
                          icon: 'none'
                      });
            },
            go2Home() {
                (0, i.dz)({
                    url: i.L.index
                });
            },
            retryLoadCart() {
                this.setData({
                    loadError: false,
                    loadFinish: false
                });
                this.queryShopCartInfo(true);
            },
            handleShopCartQueryError(t, e) {
                var { errorCode: a, errorMsg: s } = t || {};
                35300 === a
                    ? e === this.fetchSeq &&
                      this.$showModal({
                          content: s || '购物车已过期，请刷新后查看',
                          showCancel: true,
                          confirmText: '刷新',
                          cancelText: '取消'
                      })
                          .then((t) => {
                              t.confirm
                                  ? (0, i.dz)({
                                        url: i.L.shoppingCart
                                    })
                                  : (0, i.dy)();
                          })
                          .catch(i.e)
                    : this.$showToast({
                          title: s || '网络异常，请重试~',
                          icon: 'none',
                          duration: 2500
                      });
            },
            go2Activiy(t) {
                var { activityNo: e, status: a } = (0, i.g)(t);
                var s = this.activityInfoMap[e];
                if (s) {
                    var { displayType: n } = s;
                    var o = (0, i.jQ)(n);
                    this.refreshNextShow();
                    this.$click({
                        page_el_sn: S.activityCard,
                        extParams: {
                            goods_num: this.totalActivityCnt,
                            activity_status: a
                        }
                    });
                    (0, i.O)({
                        url: o ? i.L.captainShop : i.L.activity,
                        params: {
                            collection_activity_no: e
                        }
                    });
                }
            },
            deleteSelectSku: (0, i._)(function () {
                var that = this;
                that.$click({
                    page_el_sn: S.deleteBtn
                });
                return (0, i.f)(
                    that.$showModal({
                        content: '确定清除所选商品吗？',
                        cancelText: '取消',
                        confirmText: '确定'
                    }),
                    function (e) {
                        if (e.confirm) {
                            var { skuSelectMap: i } = that;
                            var a = Object.keys(i).reduce((e, a) => {
                                if (i[a]) {
                                    var s = that.validSkuKVMap[a];
                                    if (s) {
                                        e.push(s);
                                    }
                                }
                                return e;
                            }, []);
                            that.deleteSku(a);
                            that.$showToast({
                                title: '所选商品已删除'
                            });
                        }
                    }
                );
            }),
            handleDeleteInvalid: (0, i._)(function () {
                var that = this;
                that.$click({
                    page_el_sn: 8528118
                });
                return (0, i.f)(
                    that.$showModal({
                        content: '确定清除所有失效商品吗？',
                        cancelText: '取消',
                        confirmText: '确定'
                    }),
                    function (e) {
                        if (e.confirm) {
                            that.clearInvalidActivity();
                        }
                    }
                );
            }),
            toggleEditStatus() {
                this.setData({
                    isEdit: !this.isEdit
                });
                this.initState();
            },
            handleShowGoodsDetail(t) {
                var { id: e, uniKey: a } = (0, i.g)(t);
                var { skuInfoMap: s } = this;
                var { activityNo: n } = s[a] || {};
                this.$click({
                    page_el_sn: S.activityCard,
                    extParams: {
                        goods_num: this.totalActivityCnt
                    }
                });
                if (n) {
                    this.refreshNextShow();
                    var { displayType: o } = this.activityInfoMap[n];
                    var r = (0, i.jQ)(o);
                    (0, i.O)({
                        url: r ? i.L.captainShop : i.L.activity,
                        params: {
                            collection_activity_no: n,
                            goods_id: e
                        }
                    });
                }
            },
            go2Redit() {
                var { activityErrorMap: t } = this;
                var e = Object.keys(t);
                this.scrollToActivity(e[0]);
            },
            scrollToActivity: (0, i._)(function (t) {
                var { kttHeader: e } = this;
                return (0, i.f)((0, i.dL)(this, '#activity-' + t), function (t) {
                    uni.pageScrollTo({
                        scrollTop: Math.max(0, t - e.navBarHeightRpx - 92)
                    });
                });
            }),
            toggleDiscountInfo(e) {
                var { index: a } = (0, i.g)(e);
                var s = this.activityList[a];
                if (s && s.discountWithWrap) {
                    var n = !s.showDiscountInfo;
                    if (this.activityList[a]) {
                        this.activityList[a].showDiscountInfo = n;
                    }
                    this.setData(t({}, 'activityList[' + a + '].showDiscountInfo', n));
                }
            },
            getPostSelectInfo() {
                var { isEdit: t } = this;
                var { skuCountMap: e } = this;
                if (!t) {
                    var i = this.getSelectActivity();
                    var a = this.getSelectSkus();
                    if (a.length && i.length) {
                        return i.reduce((t, i) => {
                            var { skuList: s = [] } = this.activityInfoMap[i];
                            var n = s
                                .filter((t) => a.includes(t.uniKey))
                                .map((t) => {
                                    var i;
                                    var { goodsId: a, skuId: s, uniKey: n } = t;
                                    return {
                                        skuId: s,
                                        goodsId: a,
                                        goodsNumber: null === (i = e[n]) || void 0 === i ? void 0 : i.count
                                    };
                                });
                            t.push({
                                activityNo: i,
                                goodsSkuList: n
                            });
                            return t;
                        }, []);
                    }
                    this.setData({
                        couponPrice: '',
                        payPrice: 0,
                        canBuy: false,
                        bannerText: '',
                        activityErrorMap: {},
                        hasInvalidTips: false
                    });
                }
            },
            getActivityOrderDicount: (0, i.bV)(
                (0, i._)(function () {
                    var that = this;
                    return (0, i.o)(
                        function () {
                            var a = that.getPostSelectInfo();
                            if (a) {
                                return (0, i.f)(
                                    that.$baseRequest(
                                        e(
                                            e({}, v),
                                            {},
                                            {
                                                data: {
                                                    activityGoodsList: a
                                                }
                                            }
                                        )
                                    ),
                                    function (e) {
                                        var { bannerText: a = '', couponPrice: s = 0, payPrice: n = 0, canBuy: o = true, activityItemList: r = [] } = e.result || {};
                                        var {
                                            activityErrorMap: u,
                                            hasInvalidGoods: c,
                                            hasInvalidActivity: l
                                        } = r.reduce(
                                            (t, e) => {
                                                var { activityNo: i, errorMessage: a, goodsList: s = [] } = e;
                                                var { activityErrorMap: n } = t;
                                                var o = t.hasInvalidGoods;
                                                var r = t.hasInvalidActivity;
                                                if (a) {
                                                    r = true;
                                                }
                                                n[i] ? (n[i] += ',' + a) : (n[i] = a);
                                                o || (o = !!(s || []).filter((t) => 41003 === t.errorCode).length);
                                                return {
                                                    activityErrorMap: n,
                                                    hasInvalidGoods: o,
                                                    hasInvalidActivity: r
                                                };
                                            },
                                            {
                                                activityErrorMap: {},
                                                hasInvalidGoods: false,
                                                hasInvalidActivity: false
                                            }
                                        );
                                        that.setData({
                                            couponPrice: s ? i.N.price(s || 0, 100) : '',
                                            payPrice: n ? i.N.price(n || 0, 100) : that.calcSelectGoodsAmount(),
                                            canBuy: o,
                                            bannerText: a,
                                            activityErrorMap: u,
                                            hasInvalidTips: l || c
                                        });
                                        return (0, i.D)(function () {
                                            if (c) {
                                                return (0, i.a8)(that.queryShopCartInfo());
                                            }
                                        });
                                    }
                                );
                            }
                        },
                        function (e) {
                            that.setData({
                                couponPrice: '',
                                payPrice: that.calcSelectGoodsAmount(),
                                canBuy: true,
                                bannerText: '',
                                activityErrorMap: {},
                                hasInvalidTips: false
                            });
                            if (e && 41003 === e.errorCode) {
                                that.queryShopCartInfo();
                            }
                        }
                    );
                }),
                200
            ),
            calcSelectGoodsAmount() {
                var t = this.getSelectSkus();
                var { skuInfoMap: e, skuCountMap: a } = this;
                var s = t.reduce((t, i) => {
                    var { price: s = 0 } = e[i] || {};
                    var { count: n = 0 } = a[i] || {};
                    return t + s * n;
                }, 0);
                return i.N.price(s || 0, 100);
            },
            activityImpr(t) {
                var { status: e } = (0, i.g)(t);
                this.$impr({
                    page_el_sn: S.activityCard,
                    extParams: {
                        goods_num: this.totalActivityCnt,
                        activity_status: e
                    }
                });
            },
            initGetHotSellFeedsData() {
                this.br().reset();
                this.bs();
            },
            onShareAppMessage() {
                return this.$share({
                    type: 9,
                    extUrlParams: {
                        _x_ref_share_src: (0, i.k)(this, 'pageProperties.page_sn') + '_sharepanel_card'
                    }
                });
            },
            navToGroupByEvent(t) {
                var { activityNo: e, displayType: a } = (0, i.g)(t);
                (0, i.bK)(e, {
                    displayType: a,
                    activityParams: {
                        _x_rec_universal_src: '106'
                    }
                });
            },
            goHistory() {
                this.$click({
                    page_el_sn: 9735019
                });
                (0, i.O)({
                    url: i.L.viewHistory
                });
            },
            clickMoveHistoryBtn: (0, i._)(function () {
                var that = this;
                that.$click({
                    page_el_sn: 9735009
                });
                var { skuSelectMap: e } = that;
                var a = {};
                Object.keys(e).forEach((i) => {
                    if (e[i]) {
                        var s = that.validSkuKVMap[i];
                        if (s) {
                            var n = i.replace(String(s), '');
                            var o = a[n];
                            a[n] = o ? [...o, s] : [s];
                        }
                    }
                });
                return 0 === Object.keys(a).length
                    ? that.$showToast({
                          title: '请先选择要移入收藏的商品'
                      })
                    : (0, i.f)(
                          that.$showModal({
                              content: '确定将所选团购移入收藏吗？',
                              cancelText: '取消',
                              confirmText: '确定'
                          }),
                          function (e) {
                              if (e.confirm) {
                                  that.$baseRequest({
                                      url: '/api/ktt_gateway/user/common/bookmark/batch/add',
                                      data: {
                                          mark_no_map: a
                                      }
                                  })
                                      .then(() => {
                                          that.queryShopCartInfo();
                                          that.$showToast({
                                              title: '移入成功'
                                          });
                                      })
                                      .catch(i.e);
                              }
                          }
                      );
            }),
            showWarnModal: (0, i._)(function (t, e) {
                var that = this;
                var s = t || 0;
                if (e) {
                    return (0, i.D)(function () {
                        return s >= e
                            ? (that.$impr({
                                  page_el_sn: 9735010
                              }),
                              (0, i.a8)(
                                  that.$showModal({
                                      showCancel: false,
                                      title: '购物车已满',
                                      content: '若继续加购购物车历史商品会被删除，请及时处理',
                                      confirmText: '我知道了'
                                  })
                              ))
                            : (0, i.D)(function () {
                                  if (s > e - 5) {
                                      that.$impr({
                                          page_el_sn: 9735011
                                      });
                                      return (0, i.a8)(
                                          that.$showModal({
                                              showCancel: false,
                                              title: '购物车快满了',
                                              content: '抽空清理一下购物车哦',
                                              confirmText: '我知道了'
                                          })
                                      );
                                  }
                              });
                    });
                }
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/shoppingCart/shoppingCart.js'
    }
);
require('./packageToC/pages/shoppingCart/shoppingCart.js');
