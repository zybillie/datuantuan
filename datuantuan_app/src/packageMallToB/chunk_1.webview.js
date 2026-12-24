$gwx16_XC_1 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_1 || [];
        function gz$gwx16_XC_1_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'external-class']);
                Z([
                    a,
                    [3, 'width: '],
                    [[7], [3, 'width']],
                    [3, 'rpx; height:'],
                    [[7], [3, 'width']],
                    [3, 'rpx; border-radius:'],
                    [[7], [3, 'borderRadius']],
                    [3, 'rpx; overflow: hidden']
                ]);
                Z([3, 'width:100%;height:100%;']);
                Z([3, 'aspectFill']);
                Z([
                    [2, '*'],
                    [
                        [2, '/'],
                        [[7], [3, 'width']],
                        [1, 2]
                    ],
                    [1, 3]
                ]);
                Z([[7], [3, 'src']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1;
        }
        function gz$gwx16_XC_1_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'a0v '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isLast']],
                        [1, 'huk'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'info']], [3, 'goodsActivityType']],
                            [[6], [[7], [3, 'GOODS_ACTIVITY_TYPE']], [3, 'SPIKE']]
                        ],
                        [1, 'e92'],
                        [1, '']
                    ]
                ]);
                Z([3, 'gk']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'info']], [3, 'goodsActivityType']],
                    [[6], [[7], [3, 'GOODS_ACTIVITY_TYPE']], [3, 'SPIKE']]
                ]);
                Z([[7], [3, 'notStart']]);
                Z([3, 'handleSpikeStart']);
                Z([[6], [[7], [3, 'info']], [3, 'spikeStartTime']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isSpikeEnd']]
                ]);
                Z([3, 'handleSpikeEnd']);
                Z([[6], [[7], [3, 'info']], [3, 'spikeEndTime']]);
                Z([3, 'a0w']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'info']], [3, 'imgUrl']],
                    [[7], [3, 'defaultGoodsImg']]
                ]);
                Z([3, '168']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isSolding']],
                    [[6], [[7], [3, 'info']], [3, 'topRank']]
                ]);
                Z([3, 'bvm']);
                Z([3, '已置顶']);
                Z([3, 'dd']);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'mallHelpSellGoodsType']],
                        [[6], [[7], [3, 'MALL_HELP_SELL_GOODS_TYPE']], [3, 'SUPPLY']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'mallHelpSellGoodsType']],
                        [[6], [[7], [3, 'MALL_HELP_SELL_GOODS_TYPE']], [3, 'HELP_SELL']]
                    ]
                ]);
                Z([3, 'fzd']);
                Z([3, 'c2f']);
                Z([
                    a,
                    [3, 'left '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'mallHelpSellGoodsType']],
                            [[6], [[7], [3, 'MALL_HELP_SELL_GOODS_TYPE']], [3, 'SUPPLY']]
                        ],
                        [1, 'hum'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'mallHelpSellGoodsType']],
                            [[6], [[7], [3, 'MALL_HELP_SELL_GOODS_TYPE']], [3, 'SUPPLY']]
                        ],
                        [1, '可'],
                        [1, '']
                    ],
                    [3, '帮卖']
                ]);
                Z([
                    a,
                    [3, 'right '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[6], [[7], [3, 'info']], [3, 'fmtCommisionAmount']], [3, 'length']],
                            [1, 11]
                        ],
                        [1, 'j5'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [3, '佣金¥'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'info']], [3, 'fmtCommisionAmount']],
                        [1, 0]
                    ]
                ]);
                Z([
                    a,
                    [3, 'adg '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[7], [3, 'mallHelpSellGoodsType']],
                                [[6], [[7], [3, 'MALL_HELP_SELL_GOODS_TYPE']], [3, 'SUPPLY']]
                            ],
                            [
                                [2, '==='],
                                [[7], [3, 'mallHelpSellGoodsType']],
                                [[6], [[7], [3, 'MALL_HELP_SELL_GOODS_TYPE']], [3, 'HELP_SELL']]
                            ]
                        ],
                        [1, 'hul'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'info']], [3, 'goodsActivityType']],
                        [[6], [[7], [3, 'GOODS_ACTIVITY_TYPE']], [3, 'SPIKE']]
                    ],
                    [[6], [[7], [3, 'info']], [3, 'promoInfo']]
                ]);
                Z([3, 'huo']);
                Z(z[2]);
                Z(z[3]);
                Z([3, 'by3 huq']);
                Z([3, '即将秒杀']);
                Z([[7], [3, 'isSpikeEnd']]);
                Z([3, 'by3 hur']);
                Z([3, '秒杀结束']);
                Z([3, 'by3 hus']);
                Z([3, '正在秒杀']);
                Z([[6], [[7], [3, 'info']], [3, 'promoInfo']]);
                Z([
                    a,
                    [3, 'by3 hup '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'info']], [3, 'goodsActivityType']],
                            [[6], [[7], [3, 'GOODS_ACTIVITY_TYPE']], [3, 'SPIKE']]
                        ],
                        [1, ''],
                        [1, 'd_']
                    ]
                ]);
                Z([a, [[6], [[6], [[7], [3, 'info']], [3, 'promoInfo']], [3, 'promotionEventName']]]);
                Z([3, 'j2']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'info']], [3, 'goodsName']],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'info']], [3, 'goodsDesc']]);
                Z([3, 'dl']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'info']], [3, 'goodsDesc']],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'info']], [3, 'skuInfoList']]);
                Z([3, 'dsl']);
                Z(z[43]);
                Z([3, 'index']);
                Z([3, 'd9d']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'parentName']],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'parentName']],
                        [1, '默认规格']
                    ]
                ]);
                Z([3, 'ag5']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'parentName']], [3, ':']]);
                Z(z[49]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'specs']]]);
                Z([3, 'abb']);
                Z([3, 'hut']);
                Z([a, [3, 'ID:'], [[6], [[7], [3, 'info']], [3, 'goodsId']]]);
                Z([3, 'copyGoodsId']);
                Z([3, 'ga']);
                Z([[6], [[7], [3, 'info']], [3, 'goodsId']]);
                Z([3, '复制']);
                Z([3, 'agp']);
                Z([
                    a,
                    [3, '库存 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'info']], [3, 'quantityType']],
                            [1, 1]
                        ],
                        [1, '不限'],
                        [
                            [2, '||'],
                            [[6], [[7], [3, 'info']], [3, 'quantity']],
                            [1, 0]
                        ]
                    ]
                ]);
                Z([3, 'ct1']);
                Z([3, 'tm']);
                Z([3, 'au_']);
                Z([3, '￥']);
                Z([3, 'ep']);
                Z([a, [[6], [[7], [3, 'info']], [3, 'fmtPrice']]]);
                Z([[6], [[7], [3, 'info']], [3, 'fmtMarketPrice']]);
                Z([3, '_z']);
                Z([a, [[6], [[7], [3, 'info']], [3, 'fmtMarketPrice']]]);
                Z([3, 'e1j']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'info']], [3, 'isGoodsBlocked']],
                    [
                        [2, '!'],
                        [[7], [3, 'isSolding']]
                    ]
                ]);
                Z([3, 'd53']);
                Z([3, '商品屏蔽中']);
                Z([3, 'hun']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isSolding']]
                ]);
                Z([3, 'handleOn']);
                Z([3, 'bm1']);
                Z([3, 'd4']);
                Z([3, '上架']);
                Z([[7], [3, 'isSolding']]);
                Z([3, 'handleActionClick']);
                Z([3, 'dlp']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isSolding']],
                    [
                        [2, '==='],
                        [[7], [3, 'mallHelpSellGoodsType']],
                        [[6], [[7], [3, 'MALL_HELP_SELL_GOODS_TYPE']], [3, 'SUPPLY']]
                    ]
                ]);
                Z([3, 'handleInviteShareClick']);
                Z(z[78]);
                Z(z[79]);
                Z([3, '邀请帮卖']);
                Z([3, 'handleEdit']);
                Z(z[78]);
                Z(z[79]);
                Z([3, '编辑']);
                Z(z[76]);
                Z([3, 'handleDelete']);
                Z(z[78]);
                Z(z[79]);
                Z([3, '删除']);
                Z(z[81]);
                Z([3, 'handleShareClick']);
                Z(z[78]);
                Z(z[79]);
                Z([3, '分享']);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_2);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_2;
        }
        function gz$gwx16_XC_1_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'a1e']);
                Z([
                    a,
                    [3, 'padding-top: '],
                    [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']],
                    [3, 'rpx;margin-top:-'],
                    [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']],
                    [3, 'rpx']
                ]);
                Z([[7], [3, 'tabs']]);
                Z([3, 'tabKey']);
                Z([3, 'changeTab']);
                Z([
                    a,
                    [3, 'a1f '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'tabKey']],
                            [[7], [3, 'selectTabKey']]
                        ],
                        [1, 'a1g'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'tabKey']]);
                Z([3, 'a97']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'value']]]);
                Z([3, 'ahj']);
                Z([3, 'a1f huu']);
                Z([3, '分类管理']);
                Z([3, 'huv']);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_3);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_3;
        }
        function gz$gwx16_XC_1_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_4 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '店铺商品']);
                Z([3, 'feq']);
                Z([a, [3, 'padding-top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeight']], [3, 'px;']]);
                Z([3, 'fer']);
                Z([a, [3, 'top: '], z[3][2], z[3][3]]);
                Z([3, 'search-title']);
                Z([3, 'handleSearch']);
                Z([3, 'du4']);
                Z([3, 'search-input']);
                Z([3, '搜索商品名称']);
                Z([3, 'color: #9C9C9C']);
                Z([3, 'Oh']);
                Z([3, 'fes']);
                Z([3, 'fet']);
                Z([[6], [[7], [3, 'GOODS_STATUS']], [3, 'SOLDING']]);
                Z([
                    a,
                    [3, 'feu '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'selectTab']],
                            [[6], [[7], [3, 'GOODS_STATUS']], [3, 'SOLDING']]
                        ],
                        [1, 'h7'],
                        [1, '']
                    ]
                ]);
                Z(z[15]);
                Z([3, '销售中']);
                Z(z[14]);
                Z([[6], [[7], [3, 'GOODS_STATUS']], [3, 'SOLDOUT']]);
                Z([
                    a,
                    z[16][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'selectTab']],
                            [[6], [[7], [3, 'GOODS_STATUS']], [3, 'SOLDOUT']]
                        ],
                        [1, 'h7'],
                        [1, '']
                    ]
                ]);
                Z(z[20]);
                Z([3, '已下架']);
                Z([[7], [3, 'showMallHelpSellTab']]);
                Z([3, 'Oi']);
                Z([3, 'fev']);
                Z([
                    a,
                    z[16][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'helpSellTabType']],
                            [[6], [[7], [3, 'HELP_SELL_STATUS']], [3, 'ALL']]
                        ],
                        [1, 'h7'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'HELP_SELL_STATUS']], [3, 'ALL']]);
                Z([3, '全部']);
                Z([
                    a,
                    z[16][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'helpSellTabType']],
                            [[6], [[7], [3, 'HELP_SELL_STATUS']], [3, 'PUBLISHED']]
                        ],
                        [1, 'h7'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'HELP_SELL_STATUS']], [3, 'PUBLISHED']]);
                Z([3, '我发布的']);
                Z([
                    a,
                    z[16][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'helpSellTabType']],
                            [[6], [[7], [3, 'HELP_SELL_STATUS']], [3, 'HELP_SELL']]
                        ],
                        [1, 'h7'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'HELP_SELL_STATUS']], [3, 'HELP_SELL']]);
                Z([3, '我帮卖的']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isSearch']],
                    [[6], [[6], [[6], [[7], [3, 'searchTabBarList']], [[7], [3, 'helpSellTabType']]], [[6], [[7], [3, 'tabsBarMap']], [[7], [3, 'selectTab']]]], [3, 'isInit']],
                    [[6], [[6], [[6], [[7], [3, 'tabBarList']], [[7], [3, 'helpSellTabType']]], [[6], [[7], [3, 'tabsBarMap']], [[7], [3, 'selectTab']]]], [3, 'isInit']]
                ]);
                Z([3, 'list-container']);
                Z([
                    [2, '&&'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isSearch']],
                        [
                            [2, '==='],
                            [
                                [6],
                                [
                                    [6],
                                    [[6], [[6], [[7], [3, 'searchTabBarList']], [[7], [3, 'helpSellTabType']]], [[6], [[7], [3, 'tabsBarMap']], [[7], [3, 'selectTab']]]],
                                    [3, 'tabs']
                                ],
                                [3, 'length']
                            ],
                            [1, 1]
                        ],
                        [
                            [2, '==='],
                            [
                                [6],
                                [[6], [[6], [[6], [[7], [3, 'tabBarList']], [[7], [3, 'helpSellTabType']]], [[6], [[7], [3, 'tabsBarMap']], [[7], [3, 'selectTab']]]], [3, 'tabs']],
                                [3, 'length']
                            ],
                            [1, 1]
                        ]
                    ],
                    [
                        [2, '!'],
                        [
                            [2, '?:'],
                            [[7], [3, 'isSearch']],
                            [
                                [6],
                                [
                                    [6],
                                    [
                                        [6],
                                        [
                                            [6],
                                            [[6], [[6], [[7], [3, 'searchTabBarList']], [[7], [3, 'helpSellTabType']]], [[6], [[7], [3, 'tabsBarMap']], [[7], [3, 'selectTab']]]],
                                            [3, 'tabs']
                                        ],
                                        [1, 0]
                                    ],
                                    [3, 'list']
                                ],
                                [3, 'length']
                            ],
                            [
                                [6],
                                [
                                    [6],
                                    [
                                        [6],
                                        [
                                            [6],
                                            [[6], [[6], [[7], [3, 'tabBarList']], [[7], [3, 'helpSellTabType']]], [[6], [[7], [3, 'tabsBarMap']], [[7], [3, 'selectTab']]]],
                                            [3, 'tabs']
                                        ],
                                        [1, 0]
                                    ],
                                    [3, 'list']
                                ],
                                [3, 'length']
                            ]
                        ]
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'selectTab']],
                        [[6], [[7], [3, 'GOODS_STATUS']], [3, 'SOLDING']]
                    ],
                    [1, '快去添加吧'],
                    [1, '']
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'selectTab']],
                        [[6], [[7], [3, 'GOODS_STATUS']], [3, 'SOLDING']]
                    ],
                    [1, ''],
                    [1, '还没有下架的商品']
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'selectTab']],
                        [[6], [[7], [3, 'GOODS_STATUS']], [3, 'SOLDING']]
                    ],
                    [1, '还没有销售中的商品哦'],
                    [1, '']
                ]);
                Z([3, 'goods']);
                Z([[7], [3, 'activityNo']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isSearch']],
                    [[6], [[6], [[6], [[7], [3, 'searchTabBarList']], [[7], [3, 'helpSellTabType']]], [[6], [[7], [3, 'tabsBarMap']], [[7], [3, 'selectTab']]]], [3, 'tabs']],
                    [[6], [[6], [[6], [[7], [3, 'tabBarList']], [[7], [3, 'helpSellTabType']]], [[6], [[7], [3, 'tabsBarMap']], [[7], [3, 'selectTab']]]], [3, 'tabs']]
                ]);
                Z([3, 'handleChangeTab']);
                Z([3, 'handleTabBarListChange']);
                Z([[6], [[7], [3, 'tabsBarMap']], [[7], [3, 'selectTab']]]);
                Z([[7], [3, 'kttHeader']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isSearch']],
                    [
                        [6],
                        [[6], [[6], [[7], [3, 'searchTabBarList']], [[7], [3, 'helpSellTabType']]], [[6], [[7], [3, 'tabsBarMap']], [[7], [3, 'selectTab']]]],
                        [3, 'selectTabKey']
                    ],
                    [[6], [[6], [[6], [[7], [3, 'tabBarList']], [[7], [3, 'helpSellTabType']]], [[6], [[7], [3, 'tabsBarMap']], [[7], [3, 'selectTab']]]], [3, 'selectTabKey']]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isSearch']],
                    [[6], [[6], [[6], [[7], [3, 'searchTabBarList']], [[7], [3, 'helpSellTabType']]], [[6], [[7], [3, 'tabsBarMap']], [[7], [3, 'selectTab']]]], [3, 'soldType']],
                    [[6], [[6], [[6], [[7], [3, 'tabBarList']], [[7], [3, 'helpSellTabType']]], [[6], [[7], [3, 'tabsBarMap']], [[7], [3, 'selectTab']]]], [3, 'soldType']]
                ]);
                Z(z[44]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'showMallHelpSellTab']],
                    [1, 'fex'],
                    [1, 'abd']
                ]);
                Z([
                    a,
                    z[3][1],
                    [
                        [2, '+'],
                        [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']],
                        [1, 96]
                    ],
                    [3, 'rpx;margin-top:-'],
                    [
                        [2, '+'],
                        [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']],
                        [1, 96]
                    ],
                    [3, 'rpx']
                ]);
                Z([3, 'listIndex']);
                Z([3, 'tabItem']);
                Z(z[44]);
                Z([3, 'tabKey']);
                Z(z[36]);
                Z([
                    a,
                    [3, 'few '],
                    [
                        [2, '?:'],
                        [
                            [2, '?:'],
                            [[7], [3, 'isSearch']],
                            [
                                [2, '!=='],
                                [
                                    [6],
                                    [[6], [[6], [[7], [3, 'searchTabBarList']], [[7], [3, 'helpSellTabType']]], [[6], [[7], [3, 'tabsBarMap']], [[7], [3, 'selectTab']]]],
                                    [3, 'selectTabKey']
                                ],
                                [[6], [[7], [3, 'tabItem']], [3, 'tabKey']]
                            ],
                            [
                                [2, '!=='],
                                [
                                    [6],
                                    [[6], [[6], [[7], [3, 'tabBarList']], [[7], [3, 'helpSellTabType']]], [[6], [[7], [3, 'tabsBarMap']], [[7], [3, 'selectTab']]]],
                                    [3, 'selectTabKey']
                                ],
                                [[6], [[7], [3, 'tabItem']], [3, 'tabKey']]
                            ]
                        ],
                        [1, 'ae2'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'tabItem']], [3, 'top']]);
                Z([3, 'loadData']);
                Z(z[47]);
                Z([[7], [3, 'listIndex']]);
                Z([3, 'bux']);
                Z([[6], [[7], [3, 'tabItem']], [3, 'hasMore']]);
                Z([[6], [[7], [3, 'tabItem']], [3, 'loading']]);
                Z([3, '#ffffff']);
                Z([3, '没有更多了']);
                Z([[6], [[7], [3, 'tabItem']], [3, 'list']]);
                Z([3, 'goodsId']);
                Z([3, 'handleSelectedChange']);
                Z([3, 'abe']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsId']]);
                Z([3, 'dyv']);
                Z([[6], [[7], [3, 'selectListMap']], [[6], [[7], [3, 'item']], [3, 'goodsId']]]);
                Z(z[43]);
                Z([3, 'OK']);
                Z([3, 'handleShowSharePanel']);
                Z([3, 'handleDelete']);
                Z([3, 'handleGoodsEdit']);
                Z([3, 'handleSetTop']);
                Z([3, 'Oq']);
                Z([3, 'Op']);
                Z([3, 'handleUnsetTop']);
                Z([3, 'a0v']);
                Z([[7], [3, 'index']]);
                Z(z[47]);
                Z(z[63]);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'index']],
                    [
                        [2, '-'],
                        [[6], [[6], [[7], [3, 'tabItem']], [3, 'list']], [3, 'length']],
                        [1, 1]
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectTab']],
                    [[6], [[7], [3, 'GOODS_STATUS']], [3, 'SOLDING']]
                ]);
                Z([[6], [[7], [3, 'tabLists']], [3, 'tabs']]);
                Z([[7], [3, 'transportChargeByWeight']]);
                Z([1, 114]);
                Z([3, 'footer-container']);
                Z([
                    [2, '!'],
                    [[7], [3, 'hasSelectGoods']]
                ]);
                Z([3, 'ha']);
                Z([3, 'handleImportGoods']);
                Z([3, 'btn-library bm1']);
                Z([3, '从商品库导入']);
                Z([3, 'handleAddGoods']);
                Z([3, 'edn bm1']);
                Z([3, '添加商品']);
                Z([3, 'fey']);
                Z([3, 'Os']);
                Z([3, 'fe1']);
                Z([3, 'fez']);
                Z([[7], [3, 'isSelectAll']]);
                Z([3, ' 全选 ']);
                Z([3, 'fe0']);
                Z([3, 'Or']);
                Z([3, 'a76 fe2']);
                Z([3, '取消']);
                Z([3, 'Ou']);
                Z([3, 'fe3 fe2']);
                Z([3, '批量管理']);
                Z([3, 'Ot']);
                Z([3, 'rK']);
                Z([[7], [3, 'disabledMap']]);
                Z([[7], [3, 'operateList']]);
                Z([[7], [3, 'showBatchPanel']]);
                Z([3, 'OL']);
                Z([3, 'handleItemActionConfirm']);
                Z([[7], [3, 'actionList']]);
                Z([[7], [3, 'showItemActionPanel']]);
                Z([3, 'OD']);
                Z([[7], [3, 'showBatchModifyCategary']]);
                Z([1, false]);
                Z([3, '批量分类']);
                Z([3, 'fe4']);
                Z([3, 'body']);
                Z([3, 'fe5']);
                Z([3, 'fe6']);
                Z([[7], [3, 'batchTabs']]);
                Z(z[57]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'tabKey']],
                    [[7], [3, 'allTabKey']]
                ]);
                Z([3, 'OG']);
                Z([
                    a,
                    [3, 'fe7 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'batchSelectTabName']],
                            [[7], [3, 'item']]
                        ],
                        [1, 'h7'],
                        [1, '']
                    ]
                ]);
                Z(z[89]);
                Z([a, [[7], [3, 'item']]]);
                Z([3, 'OE']);
                Z([3, 'fe7 fe8']);
                Z([3, '添加分类']);
                Z([3, 'OI']);
                Z([3, 'fe9']);
                Z([3, 'fe_']);
                Z([3, '确定']);
                Z([[7], [3, 'showAddCategary']]);
                Z([3, 'OF']);
                Z([3, 'inner']);
                Z([3, 'fe-']);
                Z([3, 't']);
                Z(z[143]);
                Z([3, 'dd']);
                Z([3, 'handleStandardBlur']);
                Z([3, 'L']);
                Z([3, 'fe7']);
                Z([3, 'addCategaryName']);
                Z([3, '请输入分类名称']);
                Z([3, 'c']);
                Z([[7], [3, 'addCategaryName']]);
                Z([3, 'OJ']);
                Z([3, 'uo']);
                Z(z[147]);
                Z([[7], [3, 'showBatchModifyGoodHelpSell']]);
                Z([3, 'Oy']);
                Z([3, 'fd1']);
                Z([3, '批量设置商品帮卖']);
                Z([3, 'o']);
                Z([3, 'fee']);
                Z([a, [3, '已选择'], [[7], [3, 'selectedCnt']], [3, '件商品，请输入商品佣金比例，设置后商品将允许帮卖']]);
                Z([3, 'ckq']);
                Z([3, 'OA']);
                Z([3, 'batch-help-sell-input']);
                Z([3, '请输入']);
                Z([3, 'digit']);
                Z([[7], [3, 'batchHelpSellProportion']]);
                Z([3, '% ']);
                Z([3, 'Oz']);
                Z([3, 'b-']);
                Z(z[147]);
                Z([3, 'hideSharePanel']);
                Z(z[128]);
                Z([[6], [[7], [3, '$shareInfoPosterMap']], [3, 'default']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'sharePanelShown']],
                    [
                        [2, '==='],
                        [[6], [[7], [3, '$shareConfig']], [3, 'type']],
                        [1, 'default']
                    ]
                ]);
                Z([3, 'default']);
                Z([3, 'sharePosterbtnAction']);
                Z(z[182]);
                Z(z[128]);
                Z([[7], [3, 'shareParams']]);
                Z([[7], [3, 'chooseShareVisible']]);
                Z([3, 'mallMultiGoodShare']);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'Z']);
                Z([3, '_']);
                Z([[7], [3, 'needCheckItems']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_4);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_4;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_1 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_1 = true;
        var x = [
            './packageMallToB/$/ci.wxml',
            './packageMallToB/pages/mallGoods/a/a.wxml',
            './packageMallToB/pages/mallGoods/b/a.wxml',
            './packageMallToB/pages/mallGoods/mallGoods.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_1_1();
            var b5F = _mz(z, 'v', ['class', 0, 'style', 1], [], e, s, gg);
            var o6F = _n('j');
            var x7F = _mz(z, 'g', ['lazyLoad', -1, 'externalStyle', 2, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], e, s, gg);
            _(o6F, x7F);
            _(b5F, o6F);
            _(r, b5F);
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
            var z = gz$gwx16_XC_1_2();
            var f9F = _n('v');
            _rz(z, f9F, 'class', 0, e, s, gg);
            var c0F = _n('v');
            _rz(z, c0F, 'class', 1, e, s, gg);
            var hAG = _v();
            _(c0F, hAG);
            if (_oz(z, 2, e, s, gg)) {
                hAG.wxVkey = 1;
                var oBG = _n('view');
                oBG.attr['hidden'] = true;
                var cCG = _v();
                _(oBG, cCG);
                if (_oz(z, 3, e, s, gg)) {
                    cCG.wxVkey = 1;
                    var oDG = _mz(z, 'cx', ['bind:end', 4, 'endTime', 1], [], e, s, gg);
                    _(cCG, oDG);
                } else if (_oz(z, 6, e, s, gg)) {
                    cCG.wxVkey = 2;
                    var lEG = _mz(z, 'cx', ['bind:end', 7, 'endTime', 1], [], e, s, gg);
                    _(cCG, lEG);
                }
                cCG.wxXCkey = 1;
                cCG.wxXCkey = 3;
                cCG.wxXCkey = 3;
                _(hAG, oBG);
            }
            var aFG = _n('v');
            _rz(z, aFG, 'class', 9, e, s, gg);
            var eHG = _mz(z, 'nc', ['src', 10, 'width', 1], [], e, s, gg);
            _(aFG, eHG);
            var tGG = _v();
            _(aFG, tGG);
            if (_oz(z, 12, e, s, gg)) {
                tGG.wxVkey = 1;
                var bIG = _n('text');
                _rz(z, bIG, 'class', 13, e, s, gg);
                var oJG = _oz(z, 14, e, s, gg);
                _(bIG, oJG);
                _(tGG, bIG);
            }
            tGG.wxXCkey = 1;
            _(c0F, aFG);
            var xKG = _n('v');
            _rz(z, xKG, 'class', 15, e, s, gg);
            var oLG = _v();
            _(xKG, oLG);
            if (_oz(z, 16, e, s, gg)) {
                oLG.wxVkey = 1;
                var fMG = _n('v');
                _rz(z, fMG, 'class', 17, e, s, gg);
                var cNG = _n('v');
                _rz(z, cNG, 'class', 18, e, s, gg);
                var hOG = _n('v');
                _rz(z, hOG, 'class', 19, e, s, gg);
                var oPG = _oz(z, 20, e, s, gg);
                _(hOG, oPG);
                _(cNG, hOG);
                var cQG = _n('v');
                _rz(z, cQG, 'class', 21, e, s, gg);
                var oRG = _oz(z, 22, e, s, gg);
                _(cQG, oRG);
                _(cNG, cQG);
                _(fMG, cNG);
                _(oLG, fMG);
            }
            var lSG = _n('v');
            _rz(z, lSG, 'class', 23, e, s, gg);
            var aTG = _v();
            _(lSG, aTG);
            if (_oz(z, 24, e, s, gg)) {
                aTG.wxVkey = 1;
                var bWG = _n('v');
                _rz(z, bWG, 'class', 25, e, s, gg);
                var oXG = _v();
                _(bWG, oXG);
                if (_oz(z, 26, e, s, gg)) {
                    oXG.wxVkey = 1;
                    var oZG = _v();
                    _(oXG, oZG);
                    if (_oz(z, 27, e, s, gg)) {
                        oZG.wxVkey = 1;
                        var f1G = _n('v');
                        _rz(z, f1G, 'class', 28, e, s, gg);
                        var c2G = _oz(z, 29, e, s, gg);
                        _(f1G, c2G);
                        _(oZG, f1G);
                    } else if (_oz(z, 30, e, s, gg)) {
                        oZG.wxVkey = 2;
                        var h3G = _n('v');
                        _rz(z, h3G, 'class', 31, e, s, gg);
                        var o4G = _oz(z, 32, e, s, gg);
                        _(h3G, o4G);
                        _(oZG, h3G);
                    } else {
                        oZG.wxVkey = 3;
                        var c5G = _n('v');
                        _rz(z, c5G, 'class', 33, e, s, gg);
                        var o6G = _oz(z, 34, e, s, gg);
                        _(c5G, o6G);
                        _(oZG, c5G);
                    }
                    oZG.wxXCkey = 1;
                }
                var xYG = _v();
                _(bWG, xYG);
                if (_oz(z, 35, e, s, gg)) {
                    xYG.wxVkey = 1;
                    var l7G = _n('v');
                    _rz(z, l7G, 'class', 36, e, s, gg);
                    var a8G = _oz(z, 37, e, s, gg);
                    _(l7G, a8G);
                    _(xYG, l7G);
                }
                oXG.wxXCkey = 1;
                xYG.wxXCkey = 1;
                _(aTG, bWG);
            }
            var t9G = _n('v');
            _rz(z, t9G, 'class', 38, e, s, gg);
            var e0G = _oz(z, 39, e, s, gg);
            _(t9G, e0G);
            _(lSG, t9G);
            var tUG = _v();
            _(lSG, tUG);
            if (_oz(z, 40, e, s, gg)) {
                tUG.wxVkey = 1;
                var bAH = _n('v');
                _rz(z, bAH, 'class', 41, e, s, gg);
                var oBH = _oz(z, 42, e, s, gg);
                _(bAH, oBH);
                _(tUG, bAH);
            }
            var eVG = _v();
            _(lSG, eVG);
            if (_oz(z, 43, e, s, gg)) {
                eVG.wxVkey = 1;
                var xCH = _n('v');
                _rz(z, xCH, 'class', 44, e, s, gg);
                var oDH = _v();
                _(xCH, oDH);
                var fEH = function (hGH, cFH, oHH, gg) {
                    var oJH = _n('v');
                    _rz(z, oJH, 'class', 47, hGH, cFH, gg);
                    var lKH = _v();
                    _(oJH, lKH);
                    if (_oz(z, 48, hGH, cFH, gg)) {
                        lKH.wxVkey = 1;
                        var aLH = _n('text');
                        _rz(z, aLH, 'class', 49, hGH, cFH, gg);
                        var tMH = _oz(z, 50, hGH, cFH, gg);
                        _(aLH, tMH);
                        _(lKH, aLH);
                    }
                    var eNH = _n('text');
                    _rz(z, eNH, 'class', 51, hGH, cFH, gg);
                    var bOH = _oz(z, 52, hGH, cFH, gg);
                    _(eNH, bOH);
                    _(oJH, eNH);
                    lKH.wxXCkey = 1;
                    _(oHH, oJH);
                    return oHH;
                };
                oDH.wxXCkey = 2;
                _2z(z, 45, fEH, e, s, gg, oDH, 'item', 'index', 'index');
                _(eVG, xCH);
            }
            var oPH = _n('v');
            _rz(z, oPH, 'class', 53, e, s, gg);
            var xQH = _n('text');
            _rz(z, xQH, 'class', 54, e, s, gg);
            var oRH = _oz(z, 55, e, s, gg);
            _(xQH, oRH);
            _(oPH, xQH);
            var fSH = _mz(z, 'v', ['catchtap', 56, 'class', 1, 'data-goods-id', 2], [], e, s, gg);
            var cTH = _oz(z, 59, e, s, gg);
            _(fSH, cTH);
            _(oPH, fSH);
            _(lSG, oPH);
            var hUH = _n('v');
            _rz(z, hUH, 'class', 60, e, s, gg);
            var oVH = _oz(z, 61, e, s, gg);
            _(hUH, oVH);
            _(lSG, hUH);
            var cWH = _n('v');
            _rz(z, cWH, 'class', 62, e, s, gg);
            var lYH = _n('v');
            _rz(z, lYH, 'class', 63, e, s, gg);
            var aZH = _n('text');
            _rz(z, aZH, 'class', 64, e, s, gg);
            var t1H = _oz(z, 65, e, s, gg);
            _(aZH, t1H);
            _(lYH, aZH);
            var e2H = _n('text');
            _rz(z, e2H, 'class', 66, e, s, gg);
            var b3H = _oz(z, 67, e, s, gg);
            _(e2H, b3H);
            _(lYH, e2H);
            _(cWH, lYH);
            var oXH = _v();
            _(cWH, oXH);
            if (_oz(z, 68, e, s, gg)) {
                oXH.wxVkey = 1;
                var o4H = _n('v');
                _rz(z, o4H, 'class', 69, e, s, gg);
                var x5H = _oz(z, 70, e, s, gg);
                _(o4H, x5H);
                _(oXH, o4H);
            }
            oXH.wxXCkey = 1;
            _(lSG, cWH);
            aTG.wxXCkey = 1;
            tUG.wxXCkey = 1;
            eVG.wxXCkey = 1;
            _(xKG, lSG);
            oLG.wxXCkey = 1;
            _(c0F, xKG);
            hAG.wxXCkey = 1;
            hAG.wxXCkey = 3;
            _(f9F, c0F);
            var o6H = _n('v');
            _rz(z, o6H, 'class', 71, e, s, gg);
            var f7H = _v();
            _(o6H, f7H);
            if (_oz(z, 72, e, s, gg)) {
                f7H.wxVkey = 1;
                var c8H = _n('v');
                _rz(z, c8H, 'class', 73, e, s, gg);
                var h9H = _oz(z, 74, e, s, gg);
                _(c8H, h9H);
                _(f7H, c8H);
            }
            var o0H = _n('v');
            _rz(z, o0H, 'class', 75, e, s, gg);
            var cAI = _v();
            _(o0H, cAI);
            if (_oz(z, 76, e, s, gg)) {
                cAI.wxVkey = 1;
                var eFI = _mz(z, 'v', ['catchtap', 77, 'class', 1], [], e, s, gg);
                var bGI = _n('v');
                _rz(z, bGI, 'class', 79, e, s, gg);
                var oHI = _oz(z, 80, e, s, gg);
                _(bGI, oHI);
                _(eFI, bGI);
                _(cAI, eFI);
            }
            var oBI = _v();
            _(o0H, oBI);
            if (_oz(z, 81, e, s, gg)) {
                oBI.wxVkey = 1;
                var xII = _mz(z, 'v', ['catchtap', 82, 'class', 1], [], e, s, gg);
                _(oBI, xII);
            }
            var lCI = _v();
            _(o0H, lCI);
            if (_oz(z, 84, e, s, gg)) {
                lCI.wxVkey = 1;
                var oJI = _mz(z, 'v', ['catchtap', 85, 'class', 1], [], e, s, gg);
                var fKI = _n('v');
                _rz(z, fKI, 'class', 87, e, s, gg);
                var cLI = _oz(z, 88, e, s, gg);
                _(fKI, cLI);
                _(oJI, fKI);
                _(lCI, oJI);
            }
            var hMI = _mz(z, 'v', ['catchtap', 89, 'class', 1], [], e, s, gg);
            var oNI = _n('v');
            _rz(z, oNI, 'class', 91, e, s, gg);
            var cOI = _oz(z, 92, e, s, gg);
            _(oNI, cOI);
            _(hMI, oNI);
            _(o0H, hMI);
            var aDI = _v();
            _(o0H, aDI);
            if (_oz(z, 93, e, s, gg)) {
                aDI.wxVkey = 1;
                var oPI = _mz(z, 'v', ['catchtap', 94, 'class', 1], [], e, s, gg);
                var lQI = _n('v');
                _rz(z, lQI, 'class', 96, e, s, gg);
                var aRI = _oz(z, 97, e, s, gg);
                _(lQI, aRI);
                _(oPI, lQI);
                _(aDI, oPI);
            }
            var tEI = _v();
            _(o0H, tEI);
            if (_oz(z, 98, e, s, gg)) {
                tEI.wxVkey = 1;
                var tSI = _mz(z, 'v', ['catchtap', 99, 'class', 1], [], e, s, gg);
                var eTI = _n('v');
                _rz(z, eTI, 'class', 101, e, s, gg);
                var bUI = _oz(z, 102, e, s, gg);
                _(eTI, bUI);
                _(tSI, eTI);
                _(tEI, tSI);
            }
            cAI.wxXCkey = 1;
            oBI.wxXCkey = 1;
            lCI.wxXCkey = 1;
            aDI.wxXCkey = 1;
            tEI.wxXCkey = 1;
            _(o6H, o0H);
            f7H.wxXCkey = 1;
            _(f9F, o6H);
            _(r, f9F);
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
            var z = gz$gwx16_XC_1_3();
            var xWI = _mz(z, 'v', ['class', 0, 'style', 1], [], e, s, gg);
            var oXI = _v();
            _(xWI, oXI);
            var fYI = function (h1I, cZI, o2I, gg) {
                var o4I = _mz(z, 'v', ['bindtap', 4, 'class', 1, 'data-index', 2, 'data-tab', 3], [], h1I, cZI, gg);
                var l5I = _n('v');
                _rz(z, l5I, 'class', 8, h1I, cZI, gg);
                var a6I = _oz(z, 9, h1I, cZI, gg);
                _(l5I, a6I);
                _(o4I, l5I);
                _(o2I, o4I);
                return o2I;
            };
            oXI.wxXCkey = 2;
            _2z(z, 2, fYI, e, s, gg, oXI, 'item', 'index', 'tabKey');
            var t7I = _mz(z, 'v', ['bindtap', 10, 'class', 1], [], e, s, gg);
            var e8I = _oz(z, 12, e, s, gg);
            _(t7I, e8I);
            _(xWI, t7I);
            var b9I = _n('v');
            _rz(z, b9I, 'class', 13, e, s, gg);
            _(xWI, b9I);
            var o0I = _n('t');
            _(xWI, o0I);
            _(r, xWI);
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
            var z = gz$gwx16_XC_1_4();
            var oBJ = _n('r');
            _rz(z, oBJ, 'style', 0, e, s, gg);
            var oFJ = _n('el');
            _rz(z, oFJ, 'title', 1, e, s, gg);
            _(oBJ, oFJ);
            var cGJ = _mz(z, 'v', ['class', 2, 'style', 1], [], e, s, gg);
            var lIJ = _mz(z, 'v', ['class', 4, 'style', 1], [], e, s, gg);
            var tKJ = _n('v');
            _rz(z, tKJ, 'class', 6, e, s, gg);
            var eLJ = _mz(z, 'eg', ['bind:onSearch', 7, 'exClsSearchClass', 1, 'inputClass', 2, 'placeholder', 3, 'placeholderStyle', 4], [], e, s, gg);
            _(tKJ, eLJ);
            _(lIJ, tKJ);
            var bMJ = _mz(z, 'v', ['bindtap', 12, 'class', 1], [], e, s, gg);
            var oNJ = _mz(z, 'v', ['class', 14, 'data-type', 1], [], e, s, gg);
            var xOJ = _mz(z, 'v', ['class', 16, 'data-type', 1], [], e, s, gg);
            var oPJ = _oz(z, 18, e, s, gg);
            _(xOJ, oPJ);
            _(oNJ, xOJ);
            _(bMJ, oNJ);
            var fQJ = _mz(z, 'v', ['class', 19, 'data-type', 1], [], e, s, gg);
            var cRJ = _mz(z, 'v', ['class', 21, 'data-type', 1], [], e, s, gg);
            var hSJ = _oz(z, 23, e, s, gg);
            _(cRJ, hSJ);
            _(fQJ, cRJ);
            _(bMJ, fQJ);
            _(lIJ, bMJ);
            var aJJ = _v();
            _(lIJ, aJJ);
            if (_oz(z, 24, e, s, gg)) {
                aJJ.wxVkey = 1;
                var oTJ = _mz(z, 'v', ['bindtap', 25, 'class', 1], [], e, s, gg);
                var cUJ = _mz(z, 'v', ['class', 27, 'data-type', 1], [], e, s, gg);
                var oVJ = _oz(z, 29, e, s, gg);
                _(cUJ, oVJ);
                _(oTJ, cUJ);
                var lWJ = _mz(z, 'v', ['class', 30, 'data-type', 1], [], e, s, gg);
                var aXJ = _oz(z, 32, e, s, gg);
                _(lWJ, aXJ);
                _(oTJ, lWJ);
                var tYJ = _mz(z, 'v', ['class', 33, 'data-type', 1], [], e, s, gg);
                var eZJ = _oz(z, 35, e, s, gg);
                _(tYJ, eZJ);
                _(oTJ, tYJ);
                _(aJJ, oTJ);
            }
            aJJ.wxXCkey = 1;
            _(cGJ, lIJ);
            var oHJ = _v();
            _(cGJ, oHJ);
            if (_oz(z, 36, e, s, gg)) {
                oHJ.wxVkey = 1;
                var b1J = _n('v');
                _rz(z, b1J, 'class', 37, e, s, gg);
                var o2J = _v();
                _(b1J, o2J);
                if (_oz(z, 38, e, s, gg)) {
                    o2J.wxVkey = 1;
                    var x3J = _mz(z, 'bw', ['content', 39, 'hintText', 1, 'title', 2, 'type', 3], [], e, s, gg);
                    _(o2J, x3J);
                } else {
                    o2J.wxVkey = 2;
                    var o4J = _mz(
                        z,
                        'mk',
                        [
                            'activityNo',
                            43,
                            'allTabsList',
                            1,
                            'bind:onChangeTab',
                            2,
                            'bind:onTabBarListChange',
                            3,
                            'data-index',
                            4,
                            'kttHeader',
                            5,
                            'selectTabKey',
                            6,
                            'soldType',
                            7,
                            'tabs',
                            8
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(o2J, o4J);
                    var f5J = _mz(z, 'v', ['class', 52, 'style', 1], [], e, s, gg);
                    var c6J = _v();
                    _(f5J, c6J);
                    var h7J = function (c9J, o8J, o0J, gg) {
                        var aBK = _v();
                        _(o0J, aBK);
                        if (_oz(z, 58, c9J, o8J, gg)) {
                            aBK.wxVkey = 1;
                            var tCK = _mz(z, 'scroll-view', ['scrollX', -1, 'scrollY', -1, 'class', 59, 'scrollTop', 1], [], c9J, o8J, gg);
                            var eDK = _mz(
                                z,
                                's',
                                [
                                    'bind:loadMore',
                                    61,
                                    'data-index',
                                    1,
                                    'data-list-index',
                                    2,
                                    'exClsNoMoreClass',
                                    3,
                                    'hasMore',
                                    4,
                                    'loading',
                                    5,
                                    'noMoreBgColor',
                                    6,
                                    'noMoreText',
                                    7
                                ],
                                [],
                                c9J,
                                o8J,
                                gg
                            );
                            var bEK = _v();
                            _(eDK, bEK);
                            var oFK = function (oHK, xGK, fIK, gg) {
                                var hKK = _mz(z, 'v', ['bindtap', 71, 'class', 1, 'data-goods-id', 2], [], oHK, xGK, gg);
                                var oLK = _mz(z, 'm', ['class', 74, 'select', 1], [], oHK, xGK, gg);
                                _(hKK, oLK);
                                var cMK = _mz(
                                    z,
                                    'pw',
                                    [
                                        'activityNo',
                                        76,
                                        'bind:callActionPanel',
                                        1,
                                        'bind:callSharePanel',
                                        2,
                                        'bind:onGoodsDelete',
                                        3,
                                        'bind:onGoodsEdit',
                                        4,
                                        'bind:onSetTop',
                                        5,
                                        'bind:onShelfOff',
                                        6,
                                        'bind:onShelfOn',
                                        7,
                                        'bind:onUnsetTop',
                                        8,
                                        'class',
                                        9,
                                        'data-goods-index',
                                        10,
                                        'data-index',
                                        11,
                                        'data-list-index',
                                        12,
                                        'info',
                                        13,
                                        'isLast',
                                        14,
                                        'isSolding',
                                        15,
                                        'tabs',
                                        16,
                                        'transportChargeByWeight',
                                        17
                                    ],
                                    [],
                                    oHK,
                                    xGK,
                                    gg
                                );
                                _(hKK, cMK);
                                _(fIK, hKK);
                                return fIK;
                            };
                            bEK.wxXCkey = 4;
                            _2z(z, 69, oFK, c9J, o8J, gg, bEK, 'item', 'index', 'goodsId');
                            _(tCK, eDK);
                            var oNK = _n('t');
                            _rz(z, oNK, 'default', 94, c9J, o8J, gg);
                            _(tCK, oNK);
                            _(aBK, tCK);
                        }
                        aBK.wxXCkey = 1;
                        aBK.wxXCkey = 3;
                        return o0J;
                    };
                    c6J.wxXCkey = 4;
                    _2z(z, 56, h7J, e, s, gg, c6J, 'tabItem', 'listIndex', 'tabKey');
                    _(o2J, f5J);
                }
                o2J.wxXCkey = 1;
                o2J.wxXCkey = 3;
                o2J.wxXCkey = 3;
                _(oHJ, b1J);
            }
            var lOK = _n('v');
            _rz(z, lOK, 'class', 95, e, s, gg);
            var aPK = _v();
            _(lOK, aPK);
            if (_oz(z, 96, e, s, gg)) {
                aPK.wxVkey = 1;
                var tQK = _n('v');
                _rz(z, tQK, 'class', 97, e, s, gg);
                var eRK = _mz(z, 'v', ['bindtap', 98, 'class', 1], [], e, s, gg);
                var bSK = _oz(z, 100, e, s, gg);
                _(eRK, bSK);
                _(tQK, eRK);
                var oTK = _mz(z, 'v', ['bindtap', 101, 'class', 1], [], e, s, gg);
                var xUK = _oz(z, 103, e, s, gg);
                _(oTK, xUK);
                _(tQK, oTK);
                _(aPK, tQK);
            } else {
                aPK.wxVkey = 2;
                var oVK = _n('v');
                _rz(z, oVK, 'class', 104, e, s, gg);
                var fWK = _mz(z, 'v', ['bindtap', 105, 'class', 1], [], e, s, gg);
                var cXK = _mz(z, 'm', ['class', 107, 'select', 1], [], e, s, gg);
                _(fWK, cXK);
                var hYK = _oz(z, 109, e, s, gg);
                _(fWK, hYK);
                _(oVK, fWK);
                var oZK = _n('v');
                _rz(z, oZK, 'class', 110, e, s, gg);
                var c1K = _mz(z, 'v', ['bindtap', 111, 'class', 1], [], e, s, gg);
                var o2K = _oz(z, 113, e, s, gg);
                _(c1K, o2K);
                _(oZK, c1K);
                var l3K = _mz(z, 'v', ['bindtap', 114, 'class', 1], [], e, s, gg);
                var a4K = _oz(z, 116, e, s, gg);
                _(l3K, a4K);
                _(oZK, l3K);
                _(oVK, oZK);
                _(aPK, oVK);
            }
            var t5K = _n('t');
            _(lOK, t5K);
            aPK.wxXCkey = 1;
            aPK.wxXCkey = 3;
            _(cGJ, lOK);
            oHJ.wxXCkey = 1;
            oHJ.wxXCkey = 3;
            _(oBJ, cGJ);
            var e6K = _mz(z, 'd2', ['bind:cancel', 117, 'bind:chooseChange', 1, 'disabledMap', 2, 'options', 3, 'show', 4], [], e, s, gg);
            _(oBJ, e6K);
            var b7K = _mz(z, 'd2', ['bind:cancel', 122, 'bind:chooseChange', 1, 'options', 2, 'show', 3], [], e, s, gg);
            _(oBJ, b7K);
            var o8K = _mz(z, 'p', ['slow', -1, 'bind:close', 126, 'show', 1, 'showGrayBottomLine', 2, 'title', 3], [], e, s, gg);
            var x9K = _mz(z, 'v', ['class', 130, 'slot', 1], [], e, s, gg);
            var o0K = _mz(z, 'scroll-view', ['scrollX', -1, 'scrollY', -1, 'class', 132], [], e, s, gg);
            var fAL = _n('v');
            _rz(z, fAL, 'class', 133, e, s, gg);
            var cBL = _v();
            _(fAL, cBL);
            var hCL = function (cEL, oDL, oFL, gg) {
                var aHL = _v();
                _(oFL, aHL);
                if (_oz(z, 136, cEL, oDL, gg)) {
                    aHL.wxVkey = 1;
                    var tIL = _mz(z, 'v', ['bindtap', 137, 'class', 1, 'data-value', 2], [], cEL, oDL, gg);
                    var eJL = _oz(z, 140, cEL, oDL, gg);
                    _(tIL, eJL);
                    _(aHL, tIL);
                }
                aHL.wxXCkey = 1;
                return oFL;
            };
            cBL.wxXCkey = 2;
            _2z(z, 134, hCL, e, s, gg, cBL, 'item', 'index', 'tabKey');
            var bKL = _mz(z, 'v', ['bindtap', 141, 'class', 1], [], e, s, gg);
            var oLL = _oz(z, 143, e, s, gg);
            _(bKL, oLL);
            _(fAL, bKL);
            _(o0K, fAL);
            _(x9K, o0K);
            var xML = _mz(z, 'v', ['bindtap', 144, 'class', 1], [], e, s, gg);
            var oNL = _n('v');
            _rz(z, oNL, 'class', 146, e, s, gg);
            var fOL = _oz(z, 147, e, s, gg);
            _(oNL, fOL);
            _(xML, oNL);
            _(x9K, xML);
            var cPL = _n('t');
            _(x9K, cPL);
            _(o8K, x9K);
            _(oBJ, o8K);
            var fCJ = _v();
            _(oBJ, fCJ);
            if (_oz(z, 148, e, s, gg)) {
                fCJ.wxVkey = 1;
                var hQL = _mz(z, 'c', ['bind:close', 149, 'closeType', 1], [], e, s, gg);
                var oRL = _n('v');
                _rz(z, oRL, 'class', 151, e, s, gg);
                var cSL = _n('v');
                _rz(z, cSL, 'class', 152, e, s, gg);
                var oTL = _oz(z, 153, e, s, gg);
                _(cSL, oTL);
                _(oRL, cSL);
                var lUL = _n('v');
                _rz(z, lUL, 'class', 154, e, s, gg);
                var aVL = _mz(z, 'input', ['bindblur', 155, 'bindinput', 1, 'class', 2, 'data-path', 3, 'placeholder', 4, 'placeholderClass', 5, 'value', 6], [], e, s, gg);
                _(lUL, aVL);
                _(oRL, lUL);
                var tWL = _mz(z, 'v', ['bindtap', 162, 'class', 1], [], e, s, gg);
                var eXL = _oz(z, 164, e, s, gg);
                _(tWL, eXL);
                _(oRL, tWL);
                _(hQL, oRL);
                _(fCJ, hQL);
            }
            var cDJ = _v();
            _(oBJ, cDJ);
            if (_oz(z, 165, e, s, gg)) {
                cDJ.wxVkey = 1;
                var bYL = _mz(z, 'i', ['overHeader', -1, 'showClose', -1, 'bindclose', 166, 'contentClass', 1, 'title', 2], [], e, s, gg);
                var oZL = _n('v');
                _rz(z, oZL, 'class', 169, e, s, gg);
                var x1L = _n('v');
                _rz(z, x1L, 'class', 170, e, s, gg);
                var o2L = _oz(z, 171, e, s, gg);
                _(x1L, o2L);
                _(oZL, x1L);
                var f3L = _n('v');
                _rz(z, f3L, 'class', 172, e, s, gg);
                var c4L = _mz(z, 'input', ['bindinput', 173, 'id', 1, 'placeholder', 2, 'type', 3, 'value', 4], [], e, s, gg);
                _(f3L, c4L);
                var h5L = _oz(z, 178, e, s, gg);
                _(f3L, h5L);
                _(oZL, f3L);
                var o6L = _mz(z, 'v', ['bindtap', 179, 'class', 1], [], e, s, gg);
                var c7L = _oz(z, 181, e, s, gg);
                _(o6L, c7L);
                _(oZL, o6L);
                _(bYL, oZL);
                _(cDJ, bYL);
            }
            var o8L = _mz(z, 'eu', ['bindclose', 182, 'preLoad', 1, 'shareParams', 2, 'show', 3, 'type', 4], [], e, s, gg);
            _(oBJ, o8L);
            var l9L = _mz(
                z,
                'eu',
                ['supportPreview', -1, 'useWxShareImageMenu', -1, 'bind:sharePosterbtnAction', 187, 'bindclose', 1, 'preLoad', 2, 'shareParams', 3, 'show', 4, 'type', 5],
                [],
                e,
                s,
                gg
            );
            _(oBJ, l9L);
            var hEJ = _v();
            _(oBJ, hEJ);
            if (_oz(z, 193, e, s, gg)) {
                hEJ.wxVkey = 1;
                var a0L = _mz(z, 'a1', ['bind:close', 194, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(hEJ, a0L);
            }
            var tAM = _n('an');
            _rz(z, tAM, 'id', 197, e, s, gg);
            _(oBJ, tAM);
            fCJ.wxXCkey = 1;
            fCJ.wxXCkey = 3;
            cDJ.wxXCkey = 1;
            cDJ.wxXCkey = 3;
            hEJ.wxXCkey = 1;
            hEJ.wxXCkey = 3;
            _(r, oBJ);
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
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx16_XC_1';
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
    $gwx16_XC_1();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/$/ci.wxml'] = [$gwx16_XC_1, './packageMallToB/$/ci.wxml'];
} else {
    __wxAppCode__['packageMallToB/$/ci.wxml'] = $gwx16_XC_1('./packageMallToB/$/ci.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/mallGoods/a/a.wxml'] = [$gwx16_XC_1, './packageMallToB/pages/mallGoods/a/a.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/mallGoods/a/a.wxml'] = $gwx16_XC_1('./packageMallToB/pages/mallGoods/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/mallGoods/b/a.wxml'] = [$gwx16_XC_1, './packageMallToB/pages/mallGoods/b/a.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/mallGoods/b/a.wxml'] = $gwx16_XC_1('./packageMallToB/pages/mallGoods/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/mallGoods/mallGoods.wxml'] = [$gwx16_XC_1, './packageMallToB/pages/mallGoods/mallGoods.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/mallGoods/mallGoods.wxml'] = $gwx16_XC_1('./packageMallToB/pages/mallGoods/mallGoods.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageMallToB/$/ci.wxss'] = setCssToHead([], undefined, {
        path: './packageMallToB/$/ci.wxss'
    });
    __wxAppCode__['packageMallToB/pages/mallGoods/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a0v{background-color:#fff;padding:',
            [0, 28],
            ' 0 0 ',
            [0, 24],
            '}\n.',
            [1],
            'a0v.',
            [1],
            'huk .',
            [1],
            'e1j{border:none}\n.',
            [1],
            'a0v .',
            [1],
            'gk{align-items:flex-start;display:flex}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'a0w{flex-shrink:0;position:relative}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'bvm{background-color:rgba(0,0,0,.5);border-bottom-left-radius:',
            [0, 8],
            ';border-bottom-right-radius:',
            [0, 8],
            ';bottom:0;color:#fff;font-size:',
            [0, 24],
            ';height:',
            [0, 34],
            ';left:0;line-height:',
            [0, 34],
            ';position:absolute;right:0;text-align:center}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd{flex-grow:1;height:100%;margin-left:',
            [0, 16],
            ';position:relative}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'adg{min-height:',
            [0, 168],
            ';padding-right:',
            [0, 32],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'hul{min-height:',
            [0, 128],
            ';padding-right:',
            [0, 32],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'fzd{display:flex;flex-grow:0;flex-shrink:1;height:',
            [0, 32],
            ';margin-bottom:',
            [0, 8],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'fzd .',
            [1],
            'c2f{align-items:center;border:1px solid #ff6722;border-radius:',
            [0, 4],
            ';color:#ff6722;display:flex;flex-grow:0;flex-shrink:1;font-size:',
            [0, 22],
            ';font-weight:400;line-height:',
            [0, 32],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'fzd .',
            [1],
            'c2f .',
            [1],
            'left{align-items:center;background:#ff6722;color:#fff;display:flex;height:',
            [0, 32],
            ';justify-content:center;width:',
            [0, 56],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'fzd .',
            [1],
            'c2f .',
            [1],
            'hum{width:',
            [0, 78],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'fzd .',
            [1],
            'c2f .',
            [1],
            'right{align-items:center;border-bottom-right-radius:',
            [0, 4],
            ';border-top-right-radius:',
            [0, 4],
            ';display:flex;justify-content:center;padding:0 ',
            [0, 4],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'fzd .',
            [1],
            'c2f .',
            [1],
            'j5{font-size:',
            [0, 20],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'j2{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#151516;display:-webkit-box;font-size:',
            [0, 28],
            ';line-height:',
            [0, 36],
            ';max-height:',
            [0, 80],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'dl,.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'j2{overflow:hidden;text-overflow:ellipsis;width:',
            [0, 268],
            ';word-break:break-all}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 26],
            ';height:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 8],
            ';white-space:normal}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'dsl{margin-top:',
            [0, 12],
            ';width:',
            [0, 268],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'dsl .',
            [1],
            'd9d{align-items:center;display:flex;flex-wrap:wrap}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'dsl .',
            [1],
            'd9d,.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'dsl .',
            [1],
            'd9d wx-text{height:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;word-break:break-all}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'dsl .',
            [1],
            'd9d wx-text{color:#9c9c9c;font-size:',
            [0, 26],
            ';font-weight:400;max-width:',
            [0, 134],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'agp{color:#9c9c9c;font-size:',
            [0, 26],
            ';font-weight:400;height:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'ct1{align-items:flex-end;align-items:center;display:flex;flex-wrap:wrap;justify-content:space-between;margin-top:',
            [0, 14],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'ct1 .',
            [1],
            'tm{color:#ff6722;font-size:0;font-weight:700;line-height:',
            [0, 40],
            ';line-height:1;margin-left:',
            [0, -2],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'ct1 .',
            [1],
            'au_{flex-shrink:0;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'ct1 .',
            [1],
            'ep{font-size:',
            [0, 32],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'gk .',
            [1],
            'dd .',
            [1],
            'ct1 .',
            [1],
            '_z{color:#9c9c9c;font-size:',
            [0, 26],
            ';font-weight:400;line-height:',
            [0, 36],
            ';margin-left:',
            [0, 8],
            ';text-decoration:line-through}\n.',
            [1],
            'a0v .',
            [1],
            'e1j{align-items:center;border-bottom:1px solid #f4f4f4;color:var(--theme-color-green,#07c160);display:flex;height:',
            [0, 102],
            ';justify-content:space-between;padding-right:',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'a0v .',
            [1],
            'e1j,.',
            [1],
            'a0v .',
            [1],
            'e1j .',
            [1],
            'd53{font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'a0v .',
            [1],
            'e1j .',
            [1],
            'd53{color:#fa5151}\n.',
            [1],
            'a0v .',
            [1],
            'e1j .',
            [1],
            'hun{flex-grow:1;flex-wrap:nowrap;justify-content:flex-end}\n.',
            [1],
            'a0v .',
            [1],
            'e1j .',
            [1],
            'bm1,.',
            [1],
            'a0v .',
            [1],
            'e1j .',
            [1],
            'hun{align-items:center;display:flex}\n.',
            [1],
            'a0v .',
            [1],
            'e1j .',
            [1],
            'bm1 .',
            [1],
            'd4{border:1px solid rgba(0,0,0,.16);border-radius:',
            [0, 4],
            ';color:#58595b;font-size:',
            [0, 26],
            ';padding:',
            [0, 8],
            ' ',
            [0, 10],
            ';white-space:nowrap}\n.',
            [1],
            'a0v .',
            [1],
            'e1j .',
            [1],
            'bm1 + .',
            [1],
            'bm1{margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'huo{display:flex;padding-bottom:',
            [0, 8],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'huo .',
            [1],
            'by3{border-radius:',
            [0, 4],
            ';color:#fff;flex-shrink:0;font-size:',
            [0, 22],
            ';height:',
            [0, 32],
            ';line-height:',
            [0, 32],
            ';padding:0 ',
            [0, 6],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'huo .',
            [1],
            'by3 + .',
            [1],
            'by3{margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'huo .',
            [1],
            'hup{border:1px solid #ff6722;color:#ff6722;max-width:',
            [0, 164],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'huo .',
            [1],
            'hup.',
            [1],
            'd_{max-width:',
            [0, 272],
            '}\n.',
            [1],
            'a0v .',
            [1],
            'huo .',
            [1],
            'hup{line-height:',
            [0, 28],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'a0v.',
            [1],
            'e92 .',
            [1],
            'huq{background-color:#ff9500}\n.',
            [1],
            'a0v.',
            [1],
            'e92 .',
            [1],
            'hur{background-color:rgba(0,0,0,.31)}\n.',
            [1],
            'a0v.',
            [1],
            'e92 .',
            [1],
            'hus{background-color:#ff6722}\n.',
            [1],
            'a0v .',
            [1],
            'dlp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4e48.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;border-radius:',
            [0, 8],
            ';height:',
            [0, 42],
            ';margin-right:',
            [0, 24],
            ';overflow:hidden;width:',
            [0, 58],
            '}\n.',
            [1],
            'abb{align-items:center;display:flex}\n.',
            [1],
            'abb .',
            [1],
            'hut{margin-right:',
            [0, 8],
            '}\n.',
            [1],
            'abb .',
            [1],
            'ga,.',
            [1],
            'abb .',
            [1],
            'hut{color:#58595b;font-size:',
            [0, 24],
            '}\n.',
            [1],
            'abb .',
            [1],
            'ga{align-items:center;border:',
            [0, 2],
            ' solid rgba(0,0,0,.24);border-radius:',
            [0, 4],
            ';display:flex;height:',
            [0, 36],
            ';justify-content:center;line-height:1;width:',
            [0, 64],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageMallToB/pages/mallGoods/a/a.wxss:1:1915)',
        {
            path: './packageMallToB/pages/mallGoods/a/a.wxss'
        }
    );
    __wxAppCode__['packageMallToB/pages/mallGoods/b/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a1e{background-color:#f4f4f4;height:100vh;height:calc(100vh - ',
            [0, 306],
            ');overflow-y:auto;position:absolute;width:',
            [0, 178],
            '}\n.',
            [1],
            'a1e .',
            [1],
            'a1f{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 36],
            ';padding:',
            [0, 30],
            ' ',
            [0, 2],
            ' ',
            [0, 30],
            ' ',
            [0, 4],
            ';position:relative;text-align:center}\n.',
            [1],
            'a1e .',
            [1],
            'a1f .',
            [1],
            'a97{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;max-width:',
            [0, 178],
            ';overflow:hidden;text-overflow:ellipsis;white-space:normal;word-break:break-all}\n.',
            [1],
            'a1e .',
            [1],
            'a1f.',
            [1],
            'a1g{background:#fff;color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'a1e .',
            [1],
            'a1f.',
            [1],
            'a1g::before{background:var(--theme-color-green,#07c160);content:"";height:100%;left:0;position:absolute;top:0;width:',
            [0, 8],
            '}\n.',
            [1],
            'a1e .',
            [1],
            'huu{align-items:center;color:#151516;display:flex;justify-content:center}\n.',
            [1],
            'a1e .',
            [1],
            'huu::after{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/9889.png");background-position:100%;background-repeat:no-repeat;background-size:contain;content:"";display:inline-block;height:',
            [0, 18],
            ';width:',
            [0, 18],
            '}\n.',
            [1],
            'a1e .',
            [1],
            'huv{background-color:initial;height:',
            [0, 138],
            ';width:100%}\n'
        ],
        undefined,
        {
            path: './packageMallToB/pages/mallGoods/b/a.wxss'
        }
    );
    __wxAppCode__['packageMallToB/pages/mallGoods/mallGoods.wxss'] = setCssToHead(
        [
            'body{width:100%}\n.',
            [1],
            'feq,body{display:flex;flex-direction:column;min-height:100vh}\n.',
            [1],
            'feq{background-color:#fff}\n.',
            [1],
            'feq .',
            [1],
            'fer{position:-webkit-sticky;position:sticky;z-index:1}\n.',
            [1],
            'feq .',
            [1],
            'fes{align-items:flex-start;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.04);display:flex;font-size:',
            [0, 30],
            ';justify-content:space-around;line-height:1}\n.',
            [1],
            'feq .',
            [1],
            'fes .',
            [1],
            'fet{display:flex;justify-content:center;width:50%}\n.',
            [1],
            'feq .',
            [1],
            'fes .',
            [1],
            'feu{padding:',
            [0, 18],
            ' 0 ',
            [0, 30],
            '}\n.',
            [1],
            'feq .',
            [1],
            'fes .',
            [1],
            'h7{border-bottom:2px solid #07c160;color:#07c160;font-weight:700}\n.',
            [1],
            'feq .',
            [1],
            'fev{background:#fff;box-shadow:inset 0 ',
            [0, -2],
            ' 0 0 rgba(0,0,0,.03);height:',
            [0, 96],
            ';justify-content:space-between;padding:',
            [0, 18],
            ' ',
            [0, 32],
            ';width:',
            [0, 750],
            '}\n.',
            [1],
            'feq .',
            [1],
            'fev,.',
            [1],
            'feq .',
            [1],
            'fev .',
            [1],
            'feu{align-items:center;display:flex}\n.',
            [1],
            'feq .',
            [1],
            'fev .',
            [1],
            'feu{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 60],
            ';justify-content:center;line-height:',
            [0, 28],
            ';width:',
            [0, 218],
            '}\n.',
            [1],
            'feq .',
            [1],
            'fev .',
            [1],
            'feu.',
            [1],
            'h7{background:rgba(7,193,96,.12);color:#07c160;font-weight:500}\n.',
            [1],
            'feq .',
            [1],
            'list-container{flex:1;overflow:hidden;position:relative}\n.',
            [1],
            'feq .',
            [1],
            'ae2{display:none}\n.',
            [1],
            'feq .',
            [1],
            'abd{height:calc(100vh - ',
            [0, 208],
            ');padding-left:',
            [0, 178],
            '}\n.',
            [1],
            'feq .',
            [1],
            'abd .',
            [1],
            'few{height:100%}\n.',
            [1],
            'feq .',
            [1],
            'fex{height:calc(100vh - ',
            [0, 314],
            ')!important;padding-left:',
            [0, 178],
            '}\n.',
            [1],
            'feq .',
            [1],
            'fex .',
            [1],
            'few{height:100%}\n.',
            [1],
            'feq .',
            [1],
            'abe{align-items:flex-start;display:flex}\n.',
            [1],
            'feq .',
            [1],
            'dyv{align-items:center;display:flex;height:',
            [0, 168],
            ';margin-left:',
            [0, 24],
            ';margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'feq .',
            [1],
            'a0v{flex-grow:1}\n.',
            [1],
            'feq .',
            [1],
            'footer-container{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;line-height:1;padding:',
            [0, 24],
            ' 0;position:fixed;right:0;text-align:center;z-index:10}\n.',
            [1],
            'feq .',
            [1],
            'footer-container .',
            [1],
            'ha{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'feq .',
            [1],
            'footer-container .',
            [1],
            'bm1{border:1px solid #07c160;border-radius:',
            [0, 8],
            ';color:#07c160;font-size:',
            [0, 34],
            ';margin:0 ',
            [0, 11],
            ';padding:',
            [0, 28],
            ';width:',
            [0, 340],
            '}\n.',
            [1],
            'feq .',
            [1],
            'fey{align-items:center;display:flex;justify-content:space-between;padding:0 ',
            [0, 24],
            ' 0 ',
            [0, 32],
            '}\n.',
            [1],
            'feq .',
            [1],
            'fey .',
            [1],
            'fez{color:#58595b;font-size:',
            [0, 28],
            ';margin-right:',
            [0, 12],
            '}\n.',
            [1],
            'feq .',
            [1],
            'fey .',
            [1],
            'fe0,.',
            [1],
            'feq .',
            [1],
            'fey .',
            [1],
            'fe1{align-items:center;display:flex}\n.',
            [1],
            'feq .',
            [1],
            'fey .',
            [1],
            'fe2{border:1px solid #07c160;border-radius:',
            [0, 8],
            ';color:#07c160;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';margin-left:',
            [0, 24],
            ';width:',
            [0, 234],
            '}\n.',
            [1],
            'feq .',
            [1],
            'fey .',
            [1],
            'fe3{background-color:#07c160;color:#fff}\n.',
            [1],
            'fe4{background-color:#fff}\n.',
            [1],
            'fe4 .',
            [1],
            'fe5{height:',
            [0, 596],
            ';padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'fe4 .',
            [1],
            'fe5 .',
            [1],
            'fe6{display:flex;flex-wrap:wrap}\n.',
            [1],
            'fe4 .',
            [1],
            'fe5 .',
            [1],
            'fe7{align-items:center;background-color:#f5f5f5;border-radius:',
            [0, 8],
            ';display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 80],
            ';justify-content:center;margin:',
            [0, 8],
            ' ',
            [0, 22],
            ' ',
            [0, 16],
            ' 0;width:',
            [0, 332],
            '}\n.',
            [1],
            'fe4 .',
            [1],
            'fe5 .',
            [1],
            'fe7.',
            [1],
            'h7{background-color:rgba(7,193,96,.1);color:#07c160}\n.',
            [1],
            'fe4 .',
            [1],
            'fe5 .',
            [1],
            'fe8{background-color:#fff;border:1px solid #07c160;color:#07c160}\n.',
            [1],
            'fe4 .',
            [1],
            'fe5 .',
            [1],
            'fe8:before{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/e548.png.slim.png");background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 40],
            ';margin-right:',
            [0, 4],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'fe4 .',
            [1],
            'fe9{font-size:',
            [0, 34],
            ';padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'fe4 .',
            [1],
            'fe9 .',
            [1],
            'fe_{background-color:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center}\n.',
            [1],
            'fe-{background-color:#fff;border-radius:',
            [0, 16],
            ';padding:',
            [0, 48],
            ' ',
            [0, 44],
            ';width:',
            [0, 590],
            '}\n.',
            [1],
            'fe- .',
            [1],
            't{font-size:',
            [0, 34],
            ';text-align:center}\n.',
            [1],
            'fe- .',
            [1],
            'dd{border-bottom:1px solid rgba(0,0,0,.04);margin:',
            [0, 36],
            ' auto 0}\n.',
            [1],
            'fe- .',
            [1],
            'dd,.',
            [1],
            'fe- .',
            [1],
            'dd .',
            [1],
            'fe7{height:',
            [0, 82],
            ';width:100%}\n.',
            [1],
            'fe- .',
            [1],
            'dd .',
            [1],
            'fe7{font-size:',
            [0, 30],
            ';font-weight:400;line-height:',
            [0, 82],
            ';text-align:left}\n.',
            [1],
            'fe- .',
            [1],
            'dd .',
            [1],
            'c{color:#9c9c9c}\n.',
            [1],
            'fe- .',
            [1],
            'uo{background-color:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';margin-top:',
            [0, 48],
            ';text-align:center}\n.',
            [1],
            'o{align-items:center;display:flex;flex-direction:column}\n.',
            [1],
            'o .',
            [1],
            'fee{color:#58595b;font-size:',
            [0, 30],
            ';font-weight:400;line-height:',
            [0, 40],
            ';text-align:center;width:',
            [0, 516],
            '}\n.',
            [1],
            'o .',
            [1],
            'ckq{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';display:flex;height:',
            [0, 90],
            ';justify-content:space-between;margin-bottom:',
            [0, 40],
            ';margin-top:',
            [0, 24],
            ';padding-left:',
            [0, 24],
            ';padding-right:',
            [0, 24],
            ';width:',
            [0, 516],
            '}\n.',
            [1],
            'o .',
            [1],
            'ckq wx-input{text-align:left;width:',
            [0, 350],
            '}\n.',
            [1],
            'o .',
            [1],
            'b-{align-items:center;background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';font-weight:400;height:',
            [0, 90],
            ';justify-content:center;line-height:',
            [0, 34],
            ';text-align:center;width:',
            [0, 516],
            '}\n.',
            [1],
            'fd1{padding:',
            [0, 48],
            ' 0!important}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageMallToB/pages/mallGoods/mallGoods.wxss:1:3892)',
        {
            path: './packageMallToB/pages/mallGoods/mallGoods.wxss'
        }
    );
}
