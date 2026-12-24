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
                function Z(ops) {
                    z.push(ops);
                }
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
                Z([[6], [[7], [3, 'info']], [3, 'promoInfo']]);
                Z([[6], [[7], [3, 'info']], [3, 'goodsDesc']]);
                Z([[6], [[7], [3, 'info']], [3, 'skuInfoList']]);
                Z(z[21]);
                Z([3, 'index']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'parentName']],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'parentName']],
                        [1, '默认规格']
                    ]
                ]);
                Z([[6], [[7], [3, 'info']], [3, 'fmtMarketPrice']]);
                Z([3, 'e1j']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'info']], [3, 'isGoodsBlocked']],
                    [
                        [2, '!'],
                        [[7], [3, 'isSolding']]
                    ]
                ]);
                Z([3, 'hun']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isSolding']]
                ]);
                Z([[7], [3, 'isSolding']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isSolding']],
                    [
                        [2, '==='],
                        [[7], [3, 'mallHelpSellGoodsType']],
                        [[6], [[7], [3, 'MALL_HELP_SELL_GOODS_TYPE']], [3, 'SUPPLY']]
                    ]
                ]);
                Z(z[29]);
                Z(z[30]);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_2);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_2;
        }
        function gz$gwx16_XC_1_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_3 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_3);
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
                Z([3, 'handleSearch']);
                Z([3, 'du4']);
                Z([3, 'search-input']);
                Z([3, '搜索商品名称']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'showMallHelpSellTab']]);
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
                Z(z[20]);
                Z([3, 'listIndex']);
                Z([3, 'tabItem']);
                Z(z[20]);
                Z([3, 'tabKey']);
                Z(z[12]);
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
                Z(z[23]);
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
                Z(z[19]);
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
                Z(z[23]);
                Z(z[37]);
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
                Z([3, 'Os']);
                Z([3, 'fe1']);
                Z([3, 'fez']);
                Z([[7], [3, 'isSelectAll']]);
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
                Z([[7], [3, 'batchTabs']]);
                Z(z[31]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'tabKey']],
                    [[7], [3, 'allTabKey']]
                ]);
                Z([[7], [3, 'showAddCategary']]);
                Z([3, 'OF']);
                Z([3, 'inner']);
                Z([[7], [3, 'showBatchModifyGoodHelpSell']]);
                Z([3, 'Oy']);
                Z([3, 'fd1']);
                Z([3, '批量设置商品帮卖']);
                Z([3, 'hideSharePanel']);
                Z(z[86]);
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
                Z(z[100]);
                Z(z[86]);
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
            var oNC = _n('j');
            var xOC = _mz(z, 'g', ['lazyLoad', -1, 'externalStyle', 0, 'mode', 1, 'resizeWidth', 1, 'src', 2], [], e, s, gg);
            _(oNC, xOC);
            _(r, oNC);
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
            var fQC = _n('v');
            _rz(z, fQC, 'class', 0, e, s, gg);
            var cRC = _n('v');
            _rz(z, cRC, 'class', 1, e, s, gg);
            var hSC = _v();
            _(cRC, hSC);
            if (_oz(z, 2, e, s, gg)) {
                hSC.wxVkey = 1;
                var oTC = _n('view');
                oTC.attr['hidden'] = true;
                var cUC = _v();
                _(oTC, cUC);
                if (_oz(z, 3, e, s, gg)) {
                    cUC.wxVkey = 1;
                    var oVC = _mz(z, 'cx', ['bind:end', 4, 'endTime', 1], [], e, s, gg);
                    _(cUC, oVC);
                } else if (_oz(z, 6, e, s, gg)) {
                    cUC.wxVkey = 2;
                    var lWC = _mz(z, 'cx', ['bind:end', 7, 'endTime', 1], [], e, s, gg);
                    _(cUC, lWC);
                }
                cUC.wxXCkey = 1;
                cUC.wxXCkey = 3;
                cUC.wxXCkey = 3;
                _(hSC, oTC);
            }
            var aXC = _n('v');
            _rz(z, aXC, 'class', 9, e, s, gg);
            var eZC = _mz(z, 'nc', ['src', 10, 'width', 1], [], e, s, gg);
            _(aXC, eZC);
            var tYC = _v();
            _(aXC, tYC);
            if (_oz(z, 12, e, s, gg)) {
                tYC.wxVkey = 1;
            }
            tYC.wxXCkey = 1;
            _(cRC, aXC);
            var b1C = _n('v');
            _rz(z, b1C, 'class', 13, e, s, gg);
            var o2C = _v();
            _(b1C, o2C);
            if (_oz(z, 14, e, s, gg)) {
                o2C.wxVkey = 1;
            }
            var x3C = _n('v');
            _rz(z, x3C, 'class', 15, e, s, gg);
            var o4C = _v();
            _(x3C, o4C);
            if (_oz(z, 16, e, s, gg)) {
                o4C.wxVkey = 1;
                var o8C = _n('v');
                _rz(z, o8C, 'class', 17, e, s, gg);
                var c9C = _v();
                _(o8C, c9C);
                if (_oz(z, 18, e, s, gg)) {
                    c9C.wxVkey = 1;
                }
                var o0C = _v();
                _(o8C, o0C);
                if (_oz(z, 19, e, s, gg)) {
                    o0C.wxVkey = 1;
                }
                c9C.wxXCkey = 1;
                o0C.wxXCkey = 1;
                _(o4C, o8C);
            }
            var f5C = _v();
            _(x3C, f5C);
            if (_oz(z, 20, e, s, gg)) {
                f5C.wxVkey = 1;
            }
            var c6C = _v();
            _(x3C, c6C);
            if (_oz(z, 21, e, s, gg)) {
                c6C.wxVkey = 1;
                var lAD = _v();
                _(c6C, lAD);
                var aBD = function (eDD, tCD, bED, gg) {
                    var xGD = _v();
                    _(bED, xGD);
                    if (_oz(z, 24, eDD, tCD, gg)) {
                        xGD.wxVkey = 1;
                    }
                    xGD.wxXCkey = 1;
                    return bED;
                };
                lAD.wxXCkey = 2;
                _2z(z, 22, aBD, e, s, gg, lAD, 'item', 'index', 'index');
            }
            var h7C = _v();
            _(x3C, h7C);
            if (_oz(z, 25, e, s, gg)) {
                h7C.wxVkey = 1;
            }
            o4C.wxXCkey = 1;
            f5C.wxXCkey = 1;
            c6C.wxXCkey = 1;
            h7C.wxXCkey = 1;
            _(b1C, x3C);
            o2C.wxXCkey = 1;
            _(cRC, b1C);
            hSC.wxXCkey = 1;
            hSC.wxXCkey = 3;
            _(fQC, cRC);
            var oHD = _n('v');
            _rz(z, oHD, 'class', 26, e, s, gg);
            var fID = _v();
            _(oHD, fID);
            if (_oz(z, 27, e, s, gg)) {
                fID.wxVkey = 1;
            }
            var cJD = _n('v');
            _rz(z, cJD, 'class', 28, e, s, gg);
            var hKD = _v();
            _(cJD, hKD);
            if (_oz(z, 29, e, s, gg)) {
                hKD.wxVkey = 1;
            }
            var oLD = _v();
            _(cJD, oLD);
            if (_oz(z, 30, e, s, gg)) {
                oLD.wxVkey = 1;
            }
            var cMD = _v();
            _(cJD, cMD);
            if (_oz(z, 31, e, s, gg)) {
                cMD.wxVkey = 1;
            }
            var oND = _v();
            _(cJD, oND);
            if (_oz(z, 32, e, s, gg)) {
                oND.wxVkey = 1;
            }
            var lOD = _v();
            _(cJD, lOD);
            if (_oz(z, 33, e, s, gg)) {
                lOD.wxVkey = 1;
            }
            hKD.wxXCkey = 1;
            oLD.wxXCkey = 1;
            cMD.wxXCkey = 1;
            oND.wxXCkey = 1;
            lOD.wxXCkey = 1;
            _(oHD, cJD);
            fID.wxXCkey = 1;
            _(fQC, oHD);
            _(r, fQC);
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
            var tQD = _n('t');
            _(r, tQD);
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
            var bSD = _n('r');
            _rz(z, bSD, 'style', 0, e, s, gg);
            var fWD = _n('el');
            _rz(z, fWD, 'title', 1, e, s, gg);
            _(bSD, fWD);
            var cXD = _mz(z, 'v', ['class', 2, 'style', 1], [], e, s, gg);
            var oZD = _mz(z, 'v', ['class', 4, 'style', 1], [], e, s, gg);
            var o2D = _mz(z, 'eg', ['bind:onSearch', 6, 'exClsSearchClass', 1, 'inputClass', 2, 'placeholder', 3, 'placeholderStyle', 4], [], e, s, gg);
            _(oZD, o2D);
            var c1D = _v();
            _(oZD, c1D);
            if (_oz(z, 11, e, s, gg)) {
                c1D.wxVkey = 1;
            }
            c1D.wxXCkey = 1;
            _(cXD, oZD);
            var hYD = _v();
            _(cXD, hYD);
            if (_oz(z, 12, e, s, gg)) {
                hYD.wxVkey = 1;
                var l3D = _n('v');
                _rz(z, l3D, 'class', 13, e, s, gg);
                var a4D = _v();
                _(l3D, a4D);
                if (_oz(z, 14, e, s, gg)) {
                    a4D.wxVkey = 1;
                    var t5D = _mz(z, 'bw', ['content', 15, 'hintText', 1, 'title', 2, 'type', 3], [], e, s, gg);
                    _(a4D, t5D);
                } else {
                    a4D.wxVkey = 2;
                    var e6D = _mz(
                        z,
                        'mk',
                        [
                            'activityNo',
                            19,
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
                    _(a4D, e6D);
                    var b7D = _v();
                    _(a4D, b7D);
                    var o8D = function (o0D, x9D, fAE, gg) {
                        var hCE = _v();
                        _(fAE, hCE);
                        if (_oz(z, 32, o0D, x9D, gg)) {
                            hCE.wxVkey = 1;
                            var oDE = _mz(z, 'scroll-view', ['scrollX', -1, 'scrollY', -1, 'class', 33, 'scrollTop', 1], [], o0D, x9D, gg);
                            var cEE = _mz(
                                z,
                                's',
                                [
                                    'bind:loadMore',
                                    35,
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
                                o0D,
                                x9D,
                                gg
                            );
                            var oFE = _v();
                            _(cEE, oFE);
                            var lGE = function (tIE, aHE, eJE, gg) {
                                var oLE = _mz(z, 'v', ['bindtap', 45, 'class', 1, 'data-goods-id', 2], [], tIE, aHE, gg);
                                var xME = _mz(z, 'm', ['class', 48, 'select', 1], [], tIE, aHE, gg);
                                _(oLE, xME);
                                var oNE = _mz(
                                    z,
                                    'pw',
                                    [
                                        'activityNo',
                                        50,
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
                                    tIE,
                                    aHE,
                                    gg
                                );
                                _(oLE, oNE);
                                _(eJE, oLE);
                                return eJE;
                            };
                            oFE.wxXCkey = 4;
                            _2z(z, 43, lGE, o0D, x9D, gg, oFE, 'item', 'index', 'goodsId');
                            _(oDE, cEE);
                            var fOE = _n('t');
                            _rz(z, fOE, 'default', 68, o0D, x9D, gg);
                            _(oDE, fOE);
                            _(hCE, oDE);
                        }
                        hCE.wxXCkey = 1;
                        hCE.wxXCkey = 3;
                        return fAE;
                    };
                    b7D.wxXCkey = 4;
                    _2z(z, 30, o8D, e, s, gg, b7D, 'tabItem', 'listIndex', 'tabKey');
                }
                a4D.wxXCkey = 1;
                a4D.wxXCkey = 3;
                a4D.wxXCkey = 3;
                _(hYD, l3D);
            }
            var cPE = _n('v');
            _rz(z, cPE, 'class', 69, e, s, gg);
            var hQE = _v();
            _(cPE, hQE);
            if (_oz(z, 70, e, s, gg)) {
                hQE.wxVkey = 1;
            } else {
                hQE.wxVkey = 2;
                var oRE = _mz(z, 'v', ['bindtap', 71, 'class', 1], [], e, s, gg);
                var cSE = _mz(z, 'm', ['class', 73, 'select', 1], [], e, s, gg);
                _(oRE, cSE);
                _(hQE, oRE);
            }
            var oTE = _n('t');
            _(cPE, oTE);
            hQE.wxXCkey = 1;
            hQE.wxXCkey = 3;
            _(cXD, cPE);
            hYD.wxXCkey = 1;
            hYD.wxXCkey = 3;
            _(bSD, cXD);
            var lUE = _mz(z, 'd2', ['bind:cancel', 75, 'bind:chooseChange', 1, 'disabledMap', 2, 'options', 3, 'show', 4], [], e, s, gg);
            _(bSD, lUE);
            var aVE = _mz(z, 'd2', ['bind:cancel', 80, 'bind:chooseChange', 1, 'options', 2, 'show', 3], [], e, s, gg);
            _(bSD, aVE);
            var tWE = _mz(z, 'p', ['slow', -1, 'bind:close', 84, 'show', 1, 'showGrayBottomLine', 2, 'title', 3], [], e, s, gg);
            var eXE = _mz(z, 'v', ['class', 88, 'slot', 1], [], e, s, gg);
            var bYE = _v();
            _(eXE, bYE);
            var oZE = function (o2E, x1E, f3E, gg) {
                var h5E = _v();
                _(f3E, h5E);
                if (_oz(z, 92, o2E, x1E, gg)) {
                    h5E.wxVkey = 1;
                }
                h5E.wxXCkey = 1;
                return f3E;
            };
            bYE.wxXCkey = 2;
            _2z(z, 90, oZE, e, s, gg, bYE, 'item', 'index', 'tabKey');
            var o6E = _n('t');
            _(eXE, o6E);
            _(tWE, eXE);
            _(bSD, tWE);
            var oTD = _v();
            _(bSD, oTD);
            if (_oz(z, 93, e, s, gg)) {
                oTD.wxVkey = 1;
                var c7E = _mz(z, 'c', ['bind:close', 94, 'closeType', 1], [], e, s, gg);
                _(oTD, c7E);
            }
            var xUD = _v();
            _(bSD, xUD);
            if (_oz(z, 96, e, s, gg)) {
                xUD.wxVkey = 1;
                var o8E = _mz(z, 'i', ['overHeader', -1, 'showClose', -1, 'bindclose', 97, 'contentClass', 1, 'title', 2], [], e, s, gg);
                _(xUD, o8E);
            }
            var l9E = _mz(z, 'eu', ['bindclose', 100, 'preLoad', 1, 'shareParams', 2, 'show', 3, 'type', 4], [], e, s, gg);
            _(bSD, l9E);
            var a0E = _mz(
                z,
                'eu',
                ['supportPreview', -1, 'useWxShareImageMenu', -1, 'bind:sharePosterbtnAction', 105, 'bindclose', 1, 'preLoad', 2, 'shareParams', 3, 'show', 4, 'type', 5],
                [],
                e,
                s,
                gg
            );
            _(bSD, a0E);
            var oVD = _v();
            _(bSD, oVD);
            if (_oz(z, 111, e, s, gg)) {
                oVD.wxVkey = 1;
                var tAF = _mz(z, 'a1', ['bind:close', 112, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(oVD, tAF);
            }
            var eBF = _n('an');
            _rz(z, eBF, 'id', 115, e, s, gg);
            _(bSD, eBF);
            oTD.wxXCkey = 1;
            oTD.wxXCkey = 3;
            xUD.wxXCkey = 1;
            xUD.wxXCkey = 3;
            oVD.wxXCkey = 1;
            oVD.wxXCkey = 3;
            _(r, bSD);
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
                g = '$gwx16_XC_1';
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
__wxRoute = 'packageMallToB/$/ci';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMallToB/$/ci.js';
define(
    'packageMallToB/$/ci.js',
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
            externalClasses: ['external-class'],
            p: {
                width: [1, 0],
                src: [0, ''],
                borderRadius: [1, 8]
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageMallToB/$/ci.js'
    }
);
require('./packageMallToB/$/ci.js');
__wxRoute = 'packageMallToB/pages/mallGoods/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMallToB/pages/mallGoods/a/a.js';
define(
    'packageMallToB/pages/mallGoods/a/a.js',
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
        var e = require('../../../../@babel/runtime/y');
        var i = require('../../../../c');
        var o = require('../../../$/fn');
        var a = require('../../../$/gi');
        var n = require('../../../$/g7');
        var s = ['rawData'];
        var l = ['goodsImageUrlList'];
        export default {
            data() {
                return {
                    defaultGoodsImg: (0, i.ed)(),
                    GOODS_ACTIVITY_TYPE: a.G,
                    notStart: true,
                    isSpikeEnd: false,
                    MALL_HELP_SELL_GOODS_TYPE: n.M,
                    actionList: [],
                    mallHelpSellGoodsType: ''
                };
            },
            props: {
                info: {
                    type: Object,
                    default: () => ({})
                },
                choosedGoodsListMap: {
                    type: Object,
                    default: () => ({})
                },
                isSolding: {
                    type: Boolean,
                    default: false
                },
                isLast: {
                    type: Boolean,
                    default: false
                },
                activityNo: {
                    type: String,
                    default: ''
                },
                tabs: {
                    type: Array,
                    default: () => []
                }
            },
            methods: {
                handleSpikeStart() {
                    this.setData({
                        notStart: false
                    });
                },
                handleSpikeEnd() {
                    this.setData({
                        isSpikeEnd: true
                    });
                },
                handleEdit() {
                    var { activityNo: a, info: n, tabs: r } = this;
                    var { rawData: d } = n;
                    var h = e(n, s);
                    i.J.cancel(129);
                    i.J.listen(129, (i) => {
                        var { goodsImageUrlList: o } = i;
                        var a = e(i, l);
                        this.$emit('onGoodsEdit', {
                            detail: {
                                goodsInfo: t(
                                    t({}, a),
                                    {},
                                    {
                                        picUrlList: o
                                    }
                                ),
                                preGoodsInfo: h
                            }
                        });
                    });
                    i.J.trigger(46, {
                        goodsInfo: t(
                            t({}, h),
                            {},
                            {
                                description: h.goodsDesc,
                                imageUrls: h.picUrlList,
                                skuList: h.skuList.map((e) =>
                                    t(
                                        t({}, e),
                                        {},
                                        {
                                            quantity: e.totalQuantity
                                        }
                                    )
                                )
                            }
                        ),
                        tabs: r.slice(1)
                    });
                    (0, i.O)({
                        url: i.L.addGoods,
                        params: {
                            collection_activity_no: a,
                            goods_id: h.goodsId,
                            group_type: o.G.mall,
                            is_charge_by_weight: '1',
                            mall_help_sell_enable: '1',
                            is_from_mall: 1
                        }
                    });
                },
                handleDelete: (0, i.t)(function () {
                    var { info: t } = this;
                    if (t.isGoodsBlocked) {
                        (0, i.h)({
                            title: '商品处罚中，暂不支持操作'
                        });
                    } else {
                        this.$emit('onGoodsDelete');
                    }
                }),
                handleOff: (0, i.t)(function () {
                    this.$emit('onShelfOff');
                }),
                handleOn: (0, i.t)(function () {
                    var { info: t } = this;
                    t.isGoodsBlocked
                        ? (0, i.h)({
                              title: '商品处罚中，暂不支持操作'
                          })
                        : this.$emit('onShelfOn');
                }),
                handleSetTop: (0, i.t)(function () {
                    this.$emit('onSetTop');
                }),
                handleUnsetTop: (0, i.t)(function () {
                    this.$emit('onUnsetTop');
                }),
                handleActionClick: (0, i.t)(function () {
                    var t = [];
                    var { isSolding: e, info: i } = this;
                    if (e && !i.topRank) {
                        t.push({
                            title: '置顶',
                            eventName: 'onSetTop'
                        });
                    }
                    if (e && i.topRank) {
                        t.push({
                            title: '取消置顶',
                            eventName: 'onUnsetTop'
                        });
                    }
                    if (e) {
                        t.push({
                            title: '下架',
                            eventName: 'onShelfOff'
                        });
                    }
                    e ||
                        (t.push({
                            title: '上架',
                            eventName: 'onShelfOn'
                        }),
                        t.push({
                            title: '删除',
                            eventName: 'onGoodsDelete'
                        }));
                    this.$emit('callActionPanel', {
                        detail: {
                            actionList: t
                        }
                    });
                }),
                handleShareClick: (0, i.t)(function () {
                    var { info: t } = this;
                    this.$emit('callSharePanel', {
                        detail: {
                            item: t,
                            scene: 'commonShare'
                        }
                    });
                }),
                handleInviteShareClick: (0, i.t)(function () {
                    var { info: t } = this;
                    this.$emit('callSharePanel', {
                        detail: {
                            item: t,
                            scene: 'inviteShare'
                        }
                    });
                }),
                copyGoodsId(t) {
                    var { goodsId: e } = (0, i.g)(t);
                    (0, i.P)({
                        data: String(e)
                    });
                }
            },
            created: function () {},
            watch: {
                info: {
                    handler: function (t) {
                        if (t.goodsActivityType === a.G.SPIKE) {
                            var e = (0, i.am)();
                            this.setData({
                                notStart: e < t.spikeStartTime,
                                isSpikeEnd: e > t.spikeEndTime
                            });
                        }
                        if (t.helpSellGoodsVo) {
                            this.setData({
                                mallHelpSellGoodsType: t.helpSellGoodsVo.mallHelpSellGoodsType
                            });
                        } else {
                            this.setData({
                                mallHelpSellGoodsType: 0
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
        currentFile: 'packageMallToB/pages/mallGoods/a/a.js'
    }
);
require('./packageMallToB/pages/mallGoods/a/a.js');
__wxRoute = 'packageMallToB/pages/mallGoods/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMallToB/pages/mallGoods/b/a.js';
define(
    'packageMallToB/pages/mallGoods/b/a.js',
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

        var a = require('../../../../@babel/runtime/w');
        var e = require('../../../../c');
        var t = require('../../../$/gj');
        (0, e.p)({
            p: {
                tabs: [4, []],
                allTabsList: [4, []],
                selectTabKey: [0, ''],
                kttHeader: [3, {}],
                activityNo: [0, ''],
                soldType: [1, t.G.SOLDING]
            },
            m: {
                changeTab(a) {
                    var { tab: t, index: i } = (0, e.g)(a);
                    this.t('onChangeTab', {
                        tab: t,
                        tabIndex: i
                    });
                },
                ahj() {
                    var { tabs: t } = this;
                    if (1 !== t.length) {
                        e.J.trigger(49, t.slice(1));
                        e.J.cancel(48);
                        e.J.listen(48, (e) => {
                            this.handleTabsChange(
                                e.map((e, t) =>
                                    a(
                                        a({}, e),
                                        {},
                                        {
                                            index: t,
                                            value: e.oldCategory,
                                            newValue: e.value
                                        }
                                    )
                                )
                            );
                        });
                        (0, e.O)({
                            url: e.L.mallCategory
                        });
                    }
                },
                handleTabsChange: (0, e._)(function (a) {
                    var that = this;
                    that.$showLoading();
                    var { soldType: i } = that;
                    return (0, e.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/activity_goods/modify_category',
                                $c: true,
                                $s: true,
                                data: {
                                    activityNo: that.activityNo,
                                    categoryVolist: a.map((a) => {
                                        var { newValue: e, value: t } = a;
                                        return {
                                            oldCategory: t,
                                            newCategory: e
                                        };
                                    }),
                                    goodsStatus: i
                                }
                            })
                            .catch(e.e),
                        function (e) {
                            if (e && e.success) {
                                that.t('onTabBarListChange', {
                                    tabs: a
                                });
                            }
                            that.$hideLoading();
                        }
                    );
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageMallToB/pages/mallGoods/b/a.js'
    }
);
require('./packageMallToB/pages/mallGoods/b/a.js');
__wxRoute = 'packageMallToB/pages/mallGoods/mallGoods';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMallToB/pages/mallGoods/mallGoods.js';
define(
    'packageMallToB/pages/mallGoods/mallGoods.js',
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

        var t = require('../../../@babel/runtime/y');
        var e = require('../../../@babel/runtime/a');
        var a = require('../../../@babel/runtime/w');
        var s = require('../../../c');
        var i = require('../../$/gj');
        var r = require('../../$/fn');
        var o = require('../../$/k6');
        var l = require('../../c');
        var n = require('../../$/fw');
        var c = require('../../$/g7');
        var h = require('../../$/kg');
        var d = require('../../$/o');
        var u = require('../../$/p');
        var b = ['rawData'];
        class p extends s.B {
            constructor(t) {
                super({
                    requestConfig: a(
                        {
                            url: '/api/ktt_group/activity_goods/query_for_business',
                            $c: true,
                            $s: true
                        },
                        t
                    ),
                    key: 'goodsId',
                    name: 'MallGoods'
                });
            }
            formatData(t) {
                var {
                    result: { goodsInfoWithSkuList: e, serverTime: s }
                } = t;
                this.setHasMore(null == t ? void 0 : t.result);
                return e.map((t) =>
                    a(
                        a({}, this.formatItem(t, s)),
                        {},
                        {
                            rawData: t
                        }
                    )
                );
            }
            formatItem(t, e) {
                return (0, o.b)({
                    goodsInfo: t,
                    serverTime: e
                }).goodsInfo;
            }
        }
        var g = (0, s._)(function () {
            return (0, s.f)(
                (0, s.b)({
                    url: '/api/ktt_gateway/business/activity/user_config',
                    $e: true,
                    $c: true
                })
                    .then((t) => t.result.maxGoodsRate / 1000)
                    .catch(s.e),
                function (t) {
                    return t || y;
                }
            );
        });
        var y = 50;
        var T = 'batchCostTemplateSetting';
        var f = 'batchGoodHelpSellSetting';
        var v = 'default';
        var _ = {
            value: '全部',
            tabKey: v,
            list: [],
            hasMore: true,
            loading: false,
            needUpdate: false,
            page: 1,
            top: 0,
            isInit: false
        };
        var S = {
            ALL: 0,
            PUBLISHED: 1,
            HELP_SELL: 2
        };
        var m = e(e(e({}, S.ALL, 7524128), S.PUBLISHED, 7524129), S.HELP_SELL, 7524130);
        var L = e(e({}, i.G.SOLDING, 7524126), i.G.SOLDOUT, 7524127);
        function O(t) {
            if (void 0 === t) {
                t = {};
            }
            return a(a({}, _), t);
        }
        var I = {
            noCostTemplateSetting: {
                批量修改运费模板: {
                    key: T,
                    title: '批量修改运费模板',
                    subtitle: '(店铺未设置快递，不可修改)',
                    disable: true
                }
            },
            disableHelpSell: {
                批量设置商品帮卖: {
                    key: f,
                    title: '批量设置商品帮卖',
                    subtitle: '(店铺未开启分销，不可修改)',
                    disable: true
                }
            },
            hasSonBatchHelpSellItem: {
                批量设置满减: {
                    key: 'disabledBatchAccountKey',
                    title: '批量设置满减',
                    disable: true,
                    disableClickMsg: '帮卖商品仅支持修改分类'
                },
                批量修改运费模板: {
                    key: T,
                    title: '批量修改运费模板',
                    disable: true,
                    disableClickMsg: '帮卖商品仅支持修改分类'
                },
                批量设置商品帮卖: {
                    key: f,
                    title: '批量设置商品帮卖',
                    disable: true,
                    disableClickMsg: '帮卖商品仅支持修改分类'
                }
            }
        };
        (0, s.f_)({
            pageProperties: l.c,
            behaviors: [s.Z, s.s, d.m, u.m],
            initProperties: {
                tabsBarMap: e(e({}, i.G.SOLDING, 0), i.G.SOLDOUT, 1),
                modelMap: {},
                selectGoodsId: '',
                selectedCategoryName: '',
                targetEvent: null,
                goodStatusTabInfo: e(e({}, i.G.SOLDING, S.ALL), i.G.SOLDOUT, S.ALL),
                shelfOffLocks: {},
                curGoodsId: ''
            },
            data: {
                batchHelpSellProportion: void 0,
                selectTab: i.G.SOLDING,
                GOODS_STATUS: i.G,
                HELP_SELL_STATUS: S,
                helpSellTabType: S.ALL,
                isSearch: false,
                searchValue: '',
                activityNo: '',
                targetGoodsId: '',
                targetE: {},
                allTabKey: v,
                tabBarList: new Array(3).fill([
                    {
                        tabs: [O()],
                        soldType: i.G.SOLDING,
                        selectTabKey: v,
                        isInit: false,
                        needUpdateTabs: false
                    },
                    {
                        tabs: [O()],
                        soldType: i.G.SOLDOUT,
                        selectTabKey: v,
                        isInit: false,
                        needUpdateTabs: false
                    }
                ]),
                tabsBarMap: e(e({}, i.G.SOLDING, 0), i.G.SOLDOUT, 1),
                selectListMap: {},
                batchTabs: [],
                hasSelectGoods: false,
                isSelectAll: false,
                searchTabBarList: new Array(3).fill([
                    {
                        tabs: [O()],
                        soldType: i.G.SOLDING,
                        selectTabKey: v,
                        isInit: false,
                        needUpdateTabs: false
                    },
                    {
                        tabs: [O()],
                        soldType: i.G.SOLDOUT,
                        selectTabKey: v,
                        isInit: false,
                        needUpdateTabs: false
                    }
                ]),
                operateList: [],
                showBatchPanel: false,
                showAddCategary: false,
                showBatchModifyCategary: false,
                addCategaryName: '',
                transportChargeByWeight: false,
                hasCostTemplateSetting: false,
                disabledMap: e({}, T, 1),
                useMallTemplate: false,
                itemMap: {},
                maxHelpSellProportion: y,
                showMallHelpSellTab: false,
                actionList: [],
                showItemActionPanel: false,
                batchSelectTabName: void 0,
                enableHelpSell: false,
                costTemplateId: void 0,
                isEdit: false
            },
            methods: {
                onSign() {
                    var { nav_tab: t = i.G.SOLDING, collection_activity_no: e, is_charge_by_weight: a } = this.$query;
                    var r = parseInt(t, 10) === i.G.SOLDOUT ? i.G.SOLDOUT : i.G.SOLDING;
                    this.shelfOffLocks = {};
                    this.s({
                        selectTab: r,
                        activityNo: e,
                        transportChargeByWeight: !!a
                    });
                    this.init();
                    this.initMaxCommissionRate();
                    this.getMallTemplateGray();
                    (0, s.g2)();
                },
                getMallTemplateGray: (0, s._)(function () {
                    var that = this;
                    return (0, s.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/freight/v2/query_mall_template_gray',
                                method: 'POST',
                                $c: true,
                                $s: true,
                                $e: true
                            })
                            .catch(s.e),
                        function (e) {
                            var a = (0, s.k)((e = e || {}), 'result.useNew');
                            that.s({
                                useMallTemplate: !!a
                            });
                            if (a) {
                                that.N9();
                            }
                        }
                    );
                }),
                N9() {
                    this.$baseRequest({
                        url: '/api/ktt_shop/shop_query/query_shop_express',
                        method: 'POST',
                        $c: true,
                        $s: true,
                        data: {
                            activityNo: this.$query.collection_activity_no
                        }
                    }).then((t) => {
                        var { result: e } = t || {};
                        var { expressList: a = [] } = e || {};
                        if (a.length > 0) {
                            var i = {
                                mallExpressText: (0, n.g)(a),
                                costTemplateName: '',
                                costTemplateId: '',
                                showTempalte: false
                            };
                            a.forEach((t) => {
                                var { expressStatus: e, expressType: a, costTemplateDesc: r, costTemplateId: o } = t;
                                if (1 === e && a === s.bE.logistics) {
                                    i.costTemplateName = '0' === o ? '全国包邮' : r;
                                    i.costTemplateId = o;
                                    i.showTempalte = true;
                                }
                            });
                            if (i.showTempalte) {
                                this.s({
                                    hasCostTemplateSetting: true,
                                    disabledMap: {}
                                });
                            }
                        }
                    });
                },
                onUnload() {
                    s.J.cancel(118);
                    s.J.trigger('editChainDetail', {});
                },
                onPullDownRefresh: (0, s._)(function () {
                    return (0, s.f)(this.reset(), function () {
                        setTimeout(() => {
                            uni.stopPullDownRefresh();
                        });
                    });
                }),
                handleDelete: (0, s._)(function (t) {
                    var that = this;
                    var { goodsId: a } = that._Oj(t);
                    return (0, s.f)(
                        that.$showModal({
                            title: '确认删除此商品吗？',
                            confirmText: '删除'
                        }),
                        function (s) {
                            if (s && s.confirm) {
                                that.s({
                                    targetGoodsId: a,
                                    targetE: t
                                });
                                that.handleGoodsDelete(t);
                            }
                        }
                    );
                }),
                N_() {
                    var { isSearch: t, tabBarList: e, searchTabBarList: a } = this;
                    return t
                        ? {
                              target: a,
                              targetText: 'searchTabBarList'
                          }
                        : {
                              target: e,
                              targetText: 'tabBarList'
                          };
                },
                init: (0, s._)(function () {
                    var t;
                    var e;
                    var that = this;
                    var { collection_activity_no: i } = that.$query;
                    (0, s.i)();
                    that.fetchCategory();
                    return (0, s.f)((0, h.f)(i), function (i) {
                        var r = null === (t = null == i ? void 0 : i.result) || void 0 === t ? void 0 : t.hadHelpSellGoods;
                        that.s({
                            showMallHelpSellTab: r,
                            enableHelpSell: null === (e = null == i ? void 0 : i.result) || void 0 === e ? void 0 : e.enableHelpSell
                        });
                        return (0, s.f)(that.Oa().catch(s.e), function () {
                            (0, s.j)();
                        });
                    });
                }),
                Oa() {
                    var { showMallHelpSellTab: t } = this;
                    var e = t
                        ? [
                              [i.G.SOLDING, S.ALL],
                              [i.G.SOLDOUT, S.ALL],
                              [i.G.SOLDING, S.HELP_SELL],
                              [i.G.SOLDOUT, S.HELP_SELL],
                              [i.G.SOLDING, S.PUBLISHED],
                              [i.G.SOLDOUT, S.PUBLISHED]
                          ]
                        : [
                              [i.G.SOLDING, S.ALL],
                              [i.G.SOLDOUT, S.ALL]
                          ];
                    return Promise.all([...e.map((t) => this.Ob(...t)), this.Of()]);
                },
                Ob: (0, s._)(function (t, i) {
                    var that = this;
                    var o = t || that.selectTab;
                    var { targetText: l, target: n } = that.N_();
                    var { searchValue: c, isSearch: h } = that;
                    return (0, s.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/activity_goods/weak_auth/query_category',
                                $c: true,
                                $s: true,
                                data: {
                                    activityNo: that.$query.collection_activity_no,
                                    goodsStatus: o,
                                    goodsType: i,
                                    keyword: h ? c : ''
                                }
                            })
                            .catch(s.e),
                        function (t) {
                            var c = (0, s.k)(t || {}, 'result.categoryNameList');
                            var h = n[i][that.tabsBarMap[o]];
                            var { tabs: d, selectTabKey: u } = h;
                            var b = d.slice(1);
                            var p = d
                                .slice(0, 1)
                                .concat(
                                    (c || []).map((t) => {
                                        var e = that.Od(t, b);
                                        return O(
                                            a(
                                                a({}, e),
                                                {},
                                                {
                                                    tabKey: e.tabKey || (0, s.bO)(),
                                                    value: t
                                                }
                                            )
                                        );
                                    })
                                )
                                .filter((t) => t.value);
                            if (c) {
                                that.s(
                                    e(
                                        e(
                                            e(
                                                e({}, l + '[' + i + '][' + that.tabsBarMap[o] + '].isInit', true),
                                                l + '[' + i + '][' + that.tabsBarMap[o] + '].needUpdateTabs',
                                                false
                                            ),
                                            l + '[' + i + '][' + that.tabsBarMap[o] + '].tabs',
                                            p
                                        ),
                                        l + '[' + i + '][' + that.tabsBarMap[o] + '].selectTabKey',
                                        p.some((t) => t.tabKey === u) ? u : v
                                    )
                                );
                            }
                        }
                    );
                }),
                fetchCategory: (0, s._)(function () {
                    var that = this;
                    return (0, s.f)(that.Oc(i.G.SOLDING), function (e) {
                        return (0, s.f)(that.Oc(i.G.SOLDOUT), function (a) {
                            that.s({
                                batchTabs: Array.from(new Set(e.concat(a)))
                            });
                        });
                    });
                }),
                Oc: (0, s._)(function (t) {
                    return (0, s.f)(
                        this.$baseRequest({
                            url: '/api/ktt_group/activity_goods/weak_auth/query_category',
                            $c: true,
                            $s: true,
                            data: {
                                activityNo: this.$query.collection_activity_no,
                                goodsStatus: t,
                                keyword: ''
                            }
                        }).catch(s.e),
                        function (t) {
                            return (0, s.k)(t || {}, 'result.categoryNameList') || [];
                        }
                    );
                }),
                Od: (t, e) => e.filter((e) => e.value === t)[0] || {},
                Oe: (t, e) => e.findIndex((e) => e.value === t),
                getModel(t) {
                    var { selectTab: e, tabKey: a, isSearch: i, helpSellTabType: r } = t;
                    var { modelMap: o } = this;
                    var l = (0, s.k)(o, i + '.' + e + '.' + r + '.' + a);
                    if (l) {
                        return l;
                    }
                    var n = new p({
                        data: {
                            activityNo: this.$query.collection_activity_no,
                            goodsStatus: e,
                            goodsType: r,
                            requestChannel: 1
                        }
                    });
                    (0, s.c5)(o, i + '.' + e + '.' + r + '.' + a, n);
                    return n;
                },
                Of() {
                    var { targetText: i, target: r } = this.N_();
                    var { selectTab: o, helpSellTabType: l, searchValue: n, isSearch: c } = this;
                    var { tabsBarMap: h } = this;
                    var d = h[o];
                    var { tabs: u, selectTabKey: p } = r[l][d];
                    var g = u.findIndex((t) => t.tabKey === p);
                    if (g >= 0) {
                        var { tabKey: y, value: T, page: f } = r[l][d].tabs[g];
                        this.s(e({}, i + '[' + l + '][' + d + '].tabs[' + g + '].loading', true));
                        this.getModel({
                            selectTab: o,
                            tabKey: y,
                            isSearch: c,
                            helpSellTabType: l
                        })
                            .getNextPage({
                                data: {
                                    keyword: n || '',
                                    pageNumber: f,
                                    categoryName: y === v ? '' : T
                                }
                            })
                            .then((o) => {
                                var { list: n, originList: c, abort: h, hasMore: u } = o || {};
                                var p = {};
                                var T = n.map((e) => {
                                    var a = e || {};
                                    var { rawData: s } = a;
                                    var i = t(a, b);
                                    p['itemMap.' + (null == s ? void 0 : s.goodsId)] = s;
                                    return i;
                                });
                                h
                                    ? this.s(e({}, i + '[' + l + '][' + d + '].tabs[' + g + '].loading', true))
                                    : y === (0, s.k)(r, '.' + l + '.' + d + '.tabs.' + g + '.tabKey')
                                    ? this.s(
                                          e(
                                              e(
                                                  e(
                                                      e(
                                                          {},
                                                          i + '[' + l + '][' + d + '].tabs[' + g + '].list',
                                                          1 === f ? c : (0, s.k)(r, '.' + l + '.' + d + '.tabs.' + g + '.list').concat(T)
                                                      ),
                                                      i + '[' + l + '][' + d + '].tabs[' + g + '].loading',
                                                      false
                                                  ),
                                                  i + '[' + l + '][' + d + '].tabs[' + g + '].hasMore',
                                                  c.length || u
                                              ),
                                              i + '[' + l + '][' + d + '].tabs[' + g + '].page',
                                              f + 1
                                          )
                                      )
                                    : this.s(e({}, i + '[' + l + '][' + d + '].tabs[' + g + '].loading', false));
                                this.s(a({}, p));
                            })
                            .catch(() => {
                                this.s(e({}, i + '[' + l + '][' + d + '].tabs[' + g + '].loading', true));
                            });
                    }
                },
                handleChangeTab(t) {
                    var { tab: a, index: i, tabIndex: r } = (0, s.g)(t);
                    var { targetText: o, target: l } = this.N_();
                    var { helpSellTabType: n } = this;
                    this.Or();
                    this.s(e({}, o + '[' + n + '][' + i + '].selectTabKey', a));
                    this.Og({
                        target: l,
                        tabIndex: r,
                        index: i,
                        targetText: o,
                        helpSellTabType: n
                    });
                },
                Og(t) {
                    var { target: a, targetText: i, index: r, tabIndex: o, helpSellTabType: l } = t;
                    if (a && (0, s.k)(a, l + '.' + r + '.tabs.' + o + '.needUpdate')) {
                        this.s(e({}, i + '[' + l + '][' + r + '].tabs[' + o + '].hasMore', true));
                        this.Of();
                    }
                },
                handleTabBarListChange(t) {
                    var { tabs: i } = (0, s.g)(t);
                    var { tabBarList: r, searchTabBarList: o, selectTab: l, helpSellTabType: n } = this;
                    var c = r[n][this.tabsBarMap[l]].tabs;
                    var h = c.slice(1);
                    var d = o[n][this.tabsBarMap[l]].tabs;
                    var u = d.slice(1);
                    this.s(
                        e(
                            e(
                                {},
                                'tabBarList[' + n + '][' + this.tabsBarMap[l] + '].tabs',
                                [c[0]].concat(
                                    i.map((t) =>
                                        a(
                                            a({}, this.Od(t.value, h)),
                                            {},
                                            {
                                                value: t.newValue
                                            }
                                        )
                                    )
                                )
                            ),
                            'searchTabBarList[' + n + '][' + this.tabsBarMap[l] + '].tabs',
                            [d[0]].concat(
                                i
                                    .filter((t) => u.some((e) => e.value === t.value))
                                    .map((t) =>
                                        a(
                                            a({}, this.Od(t.value, u)),
                                            {},
                                            {
                                                value: t.newValue
                                            }
                                        )
                                    )
                            )
                        )
                    );
                },
                Oh(t) {
                    var { type: e = i.G.SOLDING } = (0, s.g)(t);
                    this.$click({
                        page_el_sn: L[e]
                    });
                    var { target: a, targetText: r } = this.N_();
                    var { selectTab: o, helpSellTabType: l } = this;
                    this.Or();
                    if (e !== o) {
                        this.goodStatusTabInfo[o] = l;
                        var n = this.goodStatusTabInfo[e];
                        this.s({
                            selectTab: e,
                            helpSellTabType: n
                        });
                    }
                    if ((0, s.k)(a, l + '.' + this.tabsBarMap[e] + '.isInit')) {
                        var c = this.tabsBarMap[e];
                        if ((0, s.k)(a, l + '.' + this.tabsBarMap[e] + '.needUpdateTabs')) {
                            this.Ob(e, l);
                        }
                        this.Og({
                            target: a,
                            tabIndex: a[l][c].tabs.findIndex((t) => t.tabKey === a[l][c].selectTabKey),
                            index: this.tabsBarMap[e],
                            targetText: r,
                            helpSellTabType: l
                        });
                    } else {
                        this.Ob(e, l);
                        this.Of();
                    }
                },
                Oi(t) {
                    var { type: e = S.ALL } = (0, s.g)(t);
                    var { target: a, targetText: i } = this.N_();
                    var { helpSellTabType: r, selectTab: o } = this;
                    this.goodStatusTabInfo[o] = e;
                    this.Or();
                    this.$click({
                        page_el_sn: m[e]
                    });
                    if (e !== r) {
                        this.s({
                            helpSellTabType: e
                        });
                    }
                    if ((0, s.k)(a, e + '.' + this.tabsBarMap[o] + '.isInit')) {
                        var l = this.tabsBarMap[o];
                        if ((0, s.k)(a, e + '.' + this.tabsBarMap[e] + '.needUpdateTabs')) {
                            this.Ob(o, e);
                        }
                        this.Og({
                            target: a,
                            tabIndex: a[e][l].tabs.findIndex((t) => t.tabKey === a[e][l].selectTabKey),
                            index: this.tabsBarMap[o],
                            targetText: i
                        });
                    } else {
                        this.Ob(o, e);
                        this.Of();
                    }
                },
                loadData() {
                    this.Of();
                },
                handleSearch(t) {
                    var { value: e } = (0, s.g)(t);
                    var { searchValue: a, isSearch: i } = this;
                    this.Or();
                    e
                        ? e !== a &&
                          (this.s({
                              isSearch: true,
                              searchValue: e
                          }),
                          this.init())
                        : i &&
                          (this.s({
                              isSearch: false,
                              searchValue: ''
                          }),
                          this.Oa());
                },
                _Oj(t) {
                    var { index: e, listIndex: a, goodsIndex: i } = (0, s.g)(t);
                    var { tabBarList: r, searchTabBarList: o, isSearch: l, helpSellTabType: n } = this;
                    return (0, s.k)(l ? o : r, n + '.' + e + '.tabs.' + a + '.list.' + i);
                },
                _Ok(t) {
                    var { goodsId: a, index: i, listIndex: r, target: o, targetText: l, helpSellTabIndex: n, widthRelate: c = true } = t;
                    var h = (0, s.k)(o, n + '.' + i + '.tabs.' + r);
                    var d = (0, s.k)(h, 'list') || [];
                    var u = d.findIndex((t) => t.goodsId === a);
                    var b = d[u];
                    var { tabs: p, soldType: g } = o[n][i];
                    if (u >= 0) {
                        if (d.length <= 1 && 0 !== r) {
                            p.splice(r, 1);
                            this.s(e(e({}, l + '[' + n + '][' + i + '].tabs', p), l + '[' + n + '][' + i + '].selectTabKey', v));
                        } else {
                            var { list: y, page: T } = p[r];
                            y.splice(u, 1);
                            this.s(e(e({}, l + '[' + n + '][' + i + '].tabs[' + r + '].list', y), l + '[' + n + '][' + i + '].tabs[' + r + '].page', Math.max(T - 1, 1)));
                        }
                        if (c) {
                            if (0 !== r) {
                                var f = ((0, s.k)(o, i + '.tabs.0.list') || []).findIndex((t) => t.goodsId === a);
                                if (f >= 0) {
                                    p[0].list.splice(f, 1);
                                    this.s(e({}, l + '[' + n + '][' + i + '].tabs[0].list', p[0].list));
                                }
                            } else {
                                this._Ol({
                                    target: o,
                                    targetText: l,
                                    goodsId: a,
                                    index: i,
                                    tabName: b.categoryName,
                                    helpSellTabIndex: n
                                });
                            }
                        }
                    } else {
                        var { helpSellTabType: _ } = this;
                        this.Ob(g, _);
                    }
                },
                _Ol(t) {
                    var { helpSellTabIndex: e, target: a, targetText: s, goodsId: i, index: r, tabName: o } = t;
                    var { tabs: l, soldType: n } = a[e][r];
                    var c = this.Oe(o, l);
                    if (c >= 0) {
                        this._Ok({
                            goodsId: i,
                            helpSellTabIndex: e,
                            index: r,
                            listIndex: c,
                            target: a,
                            targetText: s,
                            widthRelate: false
                        });
                    } else {
                        var { helpSellTabType: h } = this;
                        this.Ob(n, h);
                    }
                },
                Om(t, e) {
                    var { goodsId: a } = e;
                    var { helpSellTabType: i } = this;
                    var { index: r, listIndex: o, goodsIndex: l } = (0, s.g)(t);
                    var { targetText: n, target: c } = this.N_();
                    var h = (0, s.k)(c, i + '.' + r + '.tabs.' + o);
                    var d = (0, s.k)(h, 'list') || [];
                    if ((0, s.k)(d, l + '.goodsId') === a) {
                        this._Ok({
                            goodsId: a,
                            index: r,
                            listIndex: o,
                            target: c,
                            targetText: n,
                            helpSellTabIndex: i
                        });
                        if ('searchTabBarList' === n) {
                            this.On({
                                goodsId: a,
                                index: r,
                                tabName: h.value,
                                helpSellTabIndex: i
                            });
                        }
                    }
                },
                On(t) {
                    var { goodsId: e, index: a, tabName: s, widthRelate: i, helpSellTabIndex: r } = t;
                    var { tabBarList: o } = this;
                    var l = o[r][a].tabs;
                    var n = this.Oe(s, l);
                    if (n >= 0) {
                        this._Ok({
                            goodsId: e,
                            index: a,
                            listIndex: n,
                            target: o,
                            targetText: 'tabBarList',
                            widthRelate: i,
                            helpSellTabIndex: r
                        });
                    }
                },
                handleGoodsDelete: (0, s._)(function (t) {
                    var that = this;
                    var { targetGoodsId: a, targetE: r } = that;
                    return (0, s.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/activity_goods/modify_status',
                                $c: true,
                                $s: true,
                                data: {
                                    activityNo: that.$query.collection_activity_no,
                                    goodsId: a,
                                    status: i.G.DELETE
                                }
                            })
                            .catch(s.e),
                        function (t) {
                            if (t && t.success) {
                                that.Om(r, {
                                    goodsId: a
                                });
                            }
                        }
                    );
                }),
                Oo(t) {
                    var { target: a, targetText: s, index: i, goodsInfo: r, goodsId: o, listIndex: l, widthRelate: n = true } = t;
                    var c = ((a[i].tabs[l] || {}).list || []).findIndex((t) => t.goodsId === o);
                    if (c >= 0) {
                        this.s(e({}, s + '[' + i + '].tabs[' + l + '].list[' + c + ']', r));
                    }
                    if (n && 0 !== l) {
                        this.Oo({
                            target: a,
                            targetText: s,
                            index: i,
                            goodsInfo: r,
                            goodsId: o,
                            listIndex: 0,
                            widthRelate: false
                        });
                    }
                },
                handleGoodsEdit() {
                    this.reset();
                },
                Op: (0, s._)(function (t) {
                    var that = this;
                    var { goodsId: a, categoryName: r } = that._Oj(t);
                    that.$showLoading({
                        title: ''
                    });
                    return (0, s.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/activity_goods/modify_status',
                                $c: true,
                                $s: true,
                                data: {
                                    activityNo: that.$query.collection_activity_no,
                                    goodsId: a,
                                    status: i.G.SOLDING
                                }
                            })
                            .catch(s.e),
                        function (o) {
                            that.$hideLoading();
                            if (o && o.success) {
                                that.Om(t, {
                                    goodsId: a
                                });
                                that.updateTabBarList({
                                    tabName: r,
                                    goodsStatus: i.G.SOLDING
                                });
                                (0, s.h)({
                                    title: '已成功上架该商品',
                                    icon: 'none'
                                });
                            }
                        }
                    );
                }),
                updateTabBarList(t) {
                    var a;
                    var s;
                    var { tabName: i, goodsStatus: r, widthRelate: o = true } = t;
                    var { tabBarList: l, searchTabBarList: n, helpSellTabType: c } = this;
                    var h = this.tabsBarMap[r];
                    var d = null === (a = null == l ? void 0 : l[c]) || void 0 === a ? void 0 : a[h];
                    var u = null === (s = null == n ? void 0 : n[c]) || void 0 === s ? void 0 : s[h];
                    var b = !!d && Array.isArray(d.tabs);
                    var p = !!u && Array.isArray(u.tabs);
                    if (b || p) {
                        b ||
                            this.$info({
                                msg: 'mallGoods_updateTabBarList_invalid_tab',
                                data: {
                                    helpSellTabType: c,
                                    tabIndex: h,
                                    goodsStatus: r,
                                    tabBarListLen: null == l ? void 0 : l.length
                                }
                            });
                        p ||
                            this.$info({
                                msg: 'mallGoods_updateTabBarList_invalid_search',
                                data: {
                                    helpSellTabType: c,
                                    tabIndex: h,
                                    goodsStatus: r,
                                    searchTabBarListLen: null == n ? void 0 : n.length
                                }
                            });
                        var g = b ? d.tabs.findIndex((t) => t.value === i) : -1;
                        var y = p ? u.tabs.findIndex((t) => t.value === i) : -1;
                        if (g >= 0) {
                            var { tabKey: T } = d.tabs[g];
                            var f = e(e({}, 'tabBarList[' + c + '][' + h + '].tabs[' + g + '].needUpdate', true), 'tabBarList[' + c + '][' + h + '].tabs[' + g + '].page', 1);
                            this.getModel({
                                selectTab: h,
                                tabKey: T,
                                isSearch: false,
                                helpSellTabType: c
                            }).reset();
                            if (o) {
                                Object.assign(f, e(e({}, 'tabBarList[' + c + '][' + h + '].tabs[0].needUpdate', true), 'tabBarList[' + c + '][' + h + '].tabs[0].page', 1));
                                this.getModel({
                                    selectTab: h,
                                    tabKey: T,
                                    isSearch: false,
                                    helpSellTabType: c
                                }).reset();
                            }
                            this.s(f);
                        } else if (b) {
                            var _ = e({}, 'tabBarList[' + c + '][' + h + '].needUpdateTabs', true);
                            if (o) {
                                Object.assign(_, e(e({}, 'tabBarList[' + c + '][' + h + '].tabs[0].needUpdate', true), 'tabBarList[' + c + '][' + h + '].tabs[0].page', 1));
                                this.getModel({
                                    selectTab: h,
                                    tabKey: v,
                                    isSearch: false,
                                    helpSellTabType: c
                                }).reset();
                            }
                            this.s(_);
                        }
                        if (y >= 0) {
                            var { tabKey: S } = u.tabs[y];
                            var m = e(
                                e({}, 'searchTabBarList[' + c + '][' + h + '].tabs[' + y + '].needUpdate', true),
                                'searchTabBarList[' + c + '][' + h + '].tabs[' + y + '].page',
                                1
                            );
                            this.getModel({
                                selectTab: h,
                                tabKey: S,
                                isSearch: true,
                                helpSellTabType: c
                            }).reset();
                            if (o) {
                                Object.assign(
                                    m,
                                    e(e({}, 'searchTabBarList[' + c + '][' + h + '].tabs[0].needUpdate', true), 'searchTabBarList[' + c + '][' + h + '].tabs[0].page', 1)
                                );
                                this.getModel({
                                    selectTab: h,
                                    tabKey: v,
                                    isSearch: true,
                                    helpSellTabType: c
                                }).reset();
                            }
                            this.s(m);
                        } else if (p) {
                            var L = e({}, 'searchTabBarList[' + c + '][' + h + '].needUpdateTabs', true);
                            if (o) {
                                Object.assign(
                                    L,
                                    e(e({}, 'searchTabBarList[' + c + '][' + h + '].tabs[0].needUpdate', true), 'searchTabBarList[' + c + '][' + h + '].tabs[0].page', 1)
                                );
                                this.getModel({
                                    selectTab: h,
                                    tabKey: v,
                                    isSearch: true,
                                    helpSellTabType: c
                                }).reset();
                            }
                            this.s(L);
                        }
                    } else {
                        this.$info({
                            msg: 'mallGoods_updateTabBarList_invalid',
                            data: {
                                helpSellTabType: c,
                                tabIndex: h,
                                goodsStatus: r,
                                tabBarListLen: null == l ? void 0 : l.length,
                                searchTabBarListLen: null == n ? void 0 : n.length
                            }
                        });
                    }
                },
                Oq: (0, s._)(function (t) {
                    var that = this;
                    var { goodsId: a, categoryName: r } = that._Oj(t);
                    (0, s.i)();
                    if (!that.shelfOffLocks[a]) {
                        that.shelfOffLocks[a] = true;
                        return (0, s.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_group/activity_goods/modify_status',
                                    $c: true,
                                    $s: true,
                                    data: {
                                        activityNo: that.$query.collection_activity_no,
                                        goodsId: a,
                                        status: i.G.SOLDOUT
                                    }
                                })
                                .then((t) => ((that.shelfOffLocks[a] = false), (0, s.j)(), t))
                                .catch(() => {
                                    that.shelfOffLocks[a] = false;
                                    (0, s.j)(true);
                                }),
                            function (o) {
                                if (o && o.success) {
                                    that.Om(t, {
                                        goodsId: a
                                    });
                                    that.updateTabBarList({
                                        tabName: r,
                                        goodsStatus: i.G.SOLDOUT
                                    });
                                    (0, s.h)({
                                        title: '已成功下架该商品',
                                        icon: 'none'
                                    });
                                }
                            }
                        );
                    }
                }),
                handleImportGoods() {
                    s.J.cancel(118);
                    this.$addNextShowCallback(() => {
                        s.J.listen(118, (t) => {
                            var { goodsLibraryList: e } = t;
                            s.J.cancel(118);
                            if (e && e.length) {
                                this.reset();
                                (0, s.h)({
                                    title: e.length + '件商品已添加',
                                    icon: 'none'
                                });
                            }
                        });
                    });
                    (0, s.O)({
                        url: s.L.goodsLibrary,
                        params: {
                            group_type: r.G.mall,
                            collection_activity_no: this.$query.collection_activity_no
                        }
                    });
                },
                _reset: (t) =>
                    t.map((t) =>
                        t.map((t) =>
                            a(
                                a({}, t),
                                {},
                                {
                                    needUpdateTabs: true,
                                    tabs: t.tabs.map((t) =>
                                        a(
                                            a({}, t),
                                            {},
                                            {
                                                hasMore: true,
                                                loading: false,
                                                needUpdate: true,
                                                page: 1,
                                                top: 0
                                            }
                                        )
                                    )
                                }
                            )
                        )
                    ),
                reset() {
                    var { tabBarList: t, searchTabBarList: e } = this;
                    this.modelMap = {};
                    this.shelfOffLocks = {};
                    this.s({
                        tabBarList: this._reset(t),
                        searchTabBarList: this._reset(e),
                        selectListMap: {},
                        hasSelectGoods: false,
                        isSelectAll: false
                    });
                    return this.Oa();
                },
                handleAddGoods() {
                    this.$addNextShowCallback(() => {
                        this.reset();
                    });
                    (0, s.O)({
                        url: s.L.addGoods,
                        params: {
                            group_type: r.G.mall,
                            collection_activity_no: this.$query.collection_activity_no,
                            is_charge_by_weight: '1',
                            xc_material_import: '1',
                            mall_help_sell_enable: '1'
                        }
                    });
                },
                handleSetTop(t) {
                    (0, s.i)();
                    this.$baseRequest({
                        url: '/api/ktt_group/activity_goods/top',
                        $c: true,
                        $s: true,
                        data: {
                            goodsId: t,
                            activityNo: this.$query.collection_activity_no
                        }
                    })
                        .then(() => {
                            this.reset();
                            (0, s.j)();
                            (0, s.h)({
                                title: '置顶成功'
                            });
                        })
                        .catch(() => {
                            (0, s.j)(true);
                        });
                },
                handleUnsetTop(t) {
                    (0, s.i)();
                    this.$baseRequest({
                        url: '/api/ktt_group/activity_goods/un_top',
                        $c: true,
                        $s: true,
                        data: {
                            goodsId: t,
                            activityNo: this.$query.collection_activity_no
                        }
                    })
                        .then(() => {
                            this.reset();
                            (0, s.j)();
                            (0, s.h)({
                                title: '取消置顶成功'
                            });
                        })
                        .catch(() => {
                            (0, s.j)(true);
                        });
                },
                handleSelectedChange(t) {
                    var { goodsId: e } = (0, s.g)(t);
                    var { selectListMap: a } = this;
                    !a[e] && (Object.values(a || {}) || []).filter((t) => !!t).length >= 50
                        ? (0, s.h)({
                              title: '最多选择50个商品'
                          })
                        : ((a[e] = !a[e]),
                          this.s({
                              selectListMap: a,
                              hasSelectGoods: Object.values(a).some((t) => t)
                          }));
                },
                Or() {
                    this.s({
                        selectListMap: {},
                        hasSelectGoods: false,
                        isSelectAll: false
                    });
                },
                Os() {
                    var { target: t } = this.N_();
                    var { selectTab: e, isSelectAll: a, helpSellTabType: i } = this;
                    var r = t[i][this.tabsBarMap[e]];
                    var { selectTabKey: o, tabs: l } = r;
                    var n = l.findIndex((t) => t.tabKey === o);
                    if (a) {
                        this.Or();
                        this.s({
                            isSelectAll: false
                        });
                    } else if (n > -1) {
                        var c = l[n].list;
                        var h = {};
                        var d = false;
                        c.forEach((t, e) => {
                            e < 50 ? (h[t.goodsId] = true) : (d = true);
                        });
                        (0, s.h)(
                            d
                                ? {
                                      title: '最多选择50个商品'
                                  }
                                : {
                                      title: '已为您选中' + c.length + '个商品'
                                  }
                        );
                        this.s({
                            isSelectAll: true,
                            selectListMap: h,
                            hasSelectGoods: true
                        });
                    }
                },
                Ot() {
                    this.s({
                        showBatchPanel: false
                    });
                },
                Ou() {
                    var { enableHelpSell: t, selectTab: s, hasCostTemplateSetting: r, useMallTemplate: o } = this;
                    var { hasSonBatchHelpSellItem: l } = this.Ow();
                    var n = [];
                    n = o
                        ? s === i.G.SOLDING
                            ? ['批量设置满减', '批量分类', '批量修改运费模板', '批量设置商品帮卖', '批量下架', '批量删除']
                            : ['批量设置满减', '批量分类', '批量修改运费模板', '批量设置商品帮卖', '批量上架', '批量删除']
                        : ['批量设置满减', '批量分类', '批量下架', '批量删除'];
                    var c = (function (t, e, s) {
                        var i = {};
                        if (t) {
                            i = I.noCostTemplateSetting;
                        }
                        if (e) {
                            i = a(a({}, i), I.disableHelpSell);
                        }
                        if (s) {
                            i = a(a({}, i), I.hasSonBatchHelpSellItem);
                        }
                        return i;
                    })(!r, !t, l);
                    n = n.map((t) => (c[t] ? c[t] : t));
                    this.s({
                        showBatchPanel: true,
                        operateList: n,
                        disabledMap: Object.values(c).reduce((t, s) => a(a({}, t), {}, e({}, s.key, s)), {})
                    });
                },
                Ov() {
                    var { selectListMap: t } = this;
                    return Object.keys(t)
                        .filter((e) => t[e])
                        .map((t) => +t);
                },
                rK: (0, s._)(function (t) {
                    var that = this;
                    var a = (0, s.g)(t, 'key');
                    var r = that.Ov();
                    return (0, s.D)(function () {
                        if ('批量设置满减' !== a) {
                            return (0, s.D)(function () {
                                return '批量下架' === a
                                    ? (that.s({
                                          showBatchPanel: false
                                      }),
                                      (0, s.f)(
                                          s.w.showModal({
                                              title: '已选' + r.length + '个商品',
                                              content: '请确定是否批量下架',
                                              cancelText: '取消',
                                              confirmText: '确定',
                                              cancelColor: '#9C9C9C',
                                              confirmColor: '#07C160'
                                          }),
                                          function (t) {
                                              if (t.confirm) {
                                                  (0, s.i)();
                                                  that.$baseRequest({
                                                      url: '/api/ktt_group/activity_goods/modify_status_batch',
                                                      $c: true,
                                                      $s: true,
                                                      data: {
                                                          goodsIdList: r,
                                                          status: i.G.SOLDOUT,
                                                          activityNo: that.$query.collection_activity_no
                                                      }
                                                  })
                                                      .then(() => {
                                                          (0, s.j)();
                                                          (0, s.h)({
                                                              title: '下架成功\n可在 [已下架]中重新上架'
                                                          });
                                                          that.reset();
                                                      })
                                                      .catch((t) => {
                                                          (0, s.j)(true);
                                                      });
                                              }
                                          }
                                      ))
                                    : (0, s.D)(function () {
                                          return '批量上架' === a
                                              ? (that.s({
                                                    showBatchPanel: false
                                                }),
                                                (0, s.f)(
                                                    s.w.showModal({
                                                        title: '已选' + r.length + '个商品',
                                                        content: '请确定是否批量上架',
                                                        cancelText: '取消',
                                                        confirmText: '确定',
                                                        cancelColor: '#9C9C9C',
                                                        confirmColor: '#07C160'
                                                    }),
                                                    function (t) {
                                                        if (t.confirm) {
                                                            (0, s.i)();
                                                            that.$baseRequest({
                                                                url: '/api/ktt_group/activity_goods/modify_status_batch',
                                                                $c: true,
                                                                $s: true,
                                                                data: {
                                                                    goodsIdList: r,
                                                                    status: i.G.SOLDING,
                                                                    activityNo: that.$query.collection_activity_no
                                                                }
                                                            })
                                                                .then(() => {
                                                                    (0, s.j)();
                                                                    (0, s.h)({
                                                                        title: '上架成功'
                                                                    });
                                                                    that.reset();
                                                                })
                                                                .catch((t) => {
                                                                    (0, s.j)(true);
                                                                });
                                                        }
                                                    }
                                                ))
                                              : (0, s.D)(function () {
                                                    if ('批量删除' === a) {
                                                        that.s({
                                                            showBatchPanel: false
                                                        });
                                                        return (0, s.f)(
                                                            s.w.showModal({
                                                                title: '已选' + r.length + '个商品',
                                                                content: '请确定是否批量删除',
                                                                cancelText: '取消',
                                                                confirmText: '确定',
                                                                cancelColor: '#9C9C9C',
                                                                confirmColor: '#07C160'
                                                            }),
                                                            function (t) {
                                                                if (t.confirm) {
                                                                    (0, s.i)();
                                                                    that.$baseRequest({
                                                                        url: '/api/ktt_group/activity_goods/modify_status_batch',
                                                                        $c: true,
                                                                        $s: true,
                                                                        data: {
                                                                            goodsIdList: r,
                                                                            status: i.G.DELETE,
                                                                            activityNo: that.$query.collection_activity_no
                                                                        }
                                                                    })
                                                                        .then(() => {
                                                                            (0, s.j)();
                                                                            (0, s.h)({
                                                                                title: '删除成功'
                                                                            });
                                                                            that.reset();
                                                                        })
                                                                        .catch((t) => {
                                                                            (0, s.j)(true);
                                                                        });
                                                                }
                                                            }
                                                        );
                                                    }
                                                    '批量分类' === a
                                                        ? that.s({
                                                              showBatchModifyCategary: true,
                                                              showBatchPanel: false,
                                                              batchSelectTabName: that._OC()
                                                          })
                                                        : '批量修改运费模板' === a
                                                        ? that.OB(r)
                                                        : '批量设置商品帮卖' === a && that.Ox();
                                                });
                                      });
                            });
                        }
                        that.s({
                            showBatchPanel: false
                        });
                        s.J.listenOnce(94, (t) => {
                            var { promotionEventSn: a = '' } = t;
                            (0, s.i)();
                            that.$baseRequest({
                                url: '/api/ktt_group/activity_goods/enroll_promotion_event_for_batch_goods',
                                $c: true,
                                $s: true,
                                $e: false,
                                data: {
                                    promotionEventSn: a,
                                    goodsIdList: r,
                                    activityNo: that.$query.collection_activity_no
                                }
                            })
                                .then(() => {
                                    (0, s.j)();
                                    (0, s.h)({
                                        title: '满减设置成功'
                                    });
                                    that.reset();
                                })
                                .catch(() => {
                                    (0, s.j)(true);
                                });
                            s.J.cancelEvent(94);
                        });
                        (0, s.O)({
                            url: s.L.mallDiscountList,
                            params: {
                                collection_activity_no: that.$query.collection_activity_no
                            }
                        });
                    });
                }),
                Ow() {
                    var { selectListMap: t, itemMap: e } = this;
                    var a = 0;
                    return {
                        hasSonBatchHelpSellItem:
                            Object.keys(t).filter((s) => {
                                if (!t[s]) {
                                    return false;
                                }
                                a++;
                                var { helpSellGoodsVo: i } = e[s] || {};
                                if (!i) {
                                    return false;
                                }
                                var { mallHelpSellGoodsType: r } = i || {};
                                return ![c.M.SUPPLY, c.M.COMMON].includes(r);
                            }).length > 0,
                        selectedCnt: a
                    };
                },
                Ox: (0, s._)(function () {
                    var that = this;
                    return (0, s.f)(that.signHelpSellProtocol(), function (e) {
                        var { success: a } = e;
                        if (a) {
                            var { hasSonBatchHelpSellItem: s, selectedCnt: i } = that.Ow();
                            s
                                ? that.$showToast({
                                      title: '部分商品为帮卖商品，仅支持修改分类，请重新选择'
                                  })
                                : that.s({
                                      selectedCnt: i,
                                      showBatchPanel: false,
                                      showBatchModifyGoodHelpSell: true
                                  });
                        }
                    });
                }),
                Oy() {
                    this.s({
                        showBatchModifyGoodHelpSell: false,
                        batchHelpSellProportion: '',
                        selectedCnt: 0
                    });
                },
                initMaxCommissionRate: function () {
                    var that = this;
                    return (0, s.A)(g, function (e) {
                        that.s({
                            maxHelpSellProportion: e
                        });
                    });
                },
                Oz: (0, s._)(function () {
                    var that = this;
                    var { selectListMap: e, itemMap: i, batchHelpSellProportion: r, maxHelpSellProportion: o } = that;
                    if (r) {
                        return r > o
                            ? (that.$showToast({
                                  title: '佣金比例最高不可超过' + o + '%'
                              }),
                              void that.s({
                                  batchHelpSellProportion: o
                              }))
                            : (that.$showLoading(),
                              (0, s.f)(
                                  that
                                      .$baseRequest(
                                          {
                                              url: '/api/ktt_group/activity_goods/modify',
                                              $c: true,
                                              $s: true,
                                              $e: true
                                          },
                                          {
                                              activityNo: that.$query.collection_activity_no,
                                              goodsList: Object.keys(e)
                                                  .filter((t) => !!e[t])
                                                  .map((t) =>
                                                      a(
                                                          a(
                                                              {},
                                                              (function (t) {
                                                                  var { categoryInfo: e } = t || {};
                                                                  return a(
                                                                      a({}, t),
                                                                      {},
                                                                      {
                                                                          goodsImageUrlList: null == t ? void 0 : t.picUrlList,
                                                                          catId: null == e ? void 0 : e.catId
                                                                      }
                                                                  );
                                                              })(i[t])
                                                          ),
                                                          {},
                                                          {
                                                              mallSupplyGoodsConfig: {
                                                                  enableHelpSell: true,
                                                                  commissionRate: 1000 * r
                                                              }
                                                          }
                                                      )
                                                  )
                                          }
                                      )
                                      .catch((e) => {
                                          that.handleCreateHelpSellError(e);
                                      }),
                                  function (e) {
                                      return (0, s.d)(
                                          function () {
                                              if (null == e ? void 0 : e.success) {
                                                  return (0, s.f)(that.checkReady(), function () {
                                                      that.$hideLoading();
                                                      that.$showToast({
                                                          title: '修改商品帮卖成功'
                                                      });
                                                      return (0, s.f)(that.reset(), function () {
                                                          that.Oy();
                                                      });
                                                  });
                                              }
                                          },
                                          function () {
                                              that.$hideLoading();
                                          }
                                      );
                                  }
                              ));
                    }
                    that.$showToast({
                        title: '请输入佣金比例'
                    });
                }),
                checkReady(t) {
                    if (void 0 === t) {
                        t = 1;
                    }
                    var { isEdit: e } = this;
                    return new Promise((a, i) => {
                        var that = this;
                        try {
                            if (t > 50) {
                                this.$showToast({
                                    title: '修改失败，请稍后再试'
                                });
                                return i();
                            }
                            setTimeout(
                                (0, s._)(function () {
                                    return that.$unLoad
                                        ? i()
                                        : (0, s.f)(
                                              that
                                                  .$baseRequest({
                                                      url: '/api/ktt_group/activity_goods/query_alter',
                                                      $c: true,
                                                      $s: true,
                                                      data: {
                                                          activityNo: that.$query.collection_activity_no,
                                                          alterType: 2
                                                      }
                                                  })
                                                  .catch(s.e),
                                              function (o) {
                                                  var l = (0, s.k)(o || {}, 'result.status');
                                                  return 1 === l
                                                      ? a(that.checkReady(t + 1))
                                                      : 2 === l
                                                      ? a(o)
                                                      : (that.$showToast({
                                                            title: (e ? '修改' : '创建') + '失败，请稍后再试'
                                                        }),
                                                        i());
                                              }
                                          );
                                }),
                                1000
                            );
                        } catch (t) {
                            console.log('CatchClause', t);
                            console.log('CatchClause', t);
                            this.$showToast({
                                title: (e ? '修改' : '创建') + '失败，请稍后再试'
                            });
                            i(t);
                        }
                    });
                },
                OA(t) {
                    var { value: e } = t.detail;
                    e && 0 === parseInt(e)
                        ? this.$showToast({
                              title: '帮卖佣金率不能设置为0'
                          })
                        : this.s({
                              batchHelpSellProportion: e
                          });
                },
                OB(t) {
                    this.$addNextShowCallback(() => {
                        this.$eventChannel.once(73, (e) => {
                            var { templateId: a = 0 } = e;
                            var { selectTab: r } = this;
                            (0, s.i)();
                            this.$baseRequest({
                                url: '/api/ktt_group/activity_goods/batch_set_mall_goods_template',
                                method: 'POST',
                                $c: true,
                                $s: true,
                                $e: true,
                                data: {
                                    goodsIdList: t,
                                    templateId: a,
                                    activityNo: this.$query.collection_activity_no,
                                    status: r === i.G.SOLDING ? 1 : 4
                                }
                            })
                                .then(() => {
                                    this.Or();
                                    (0, s.j)();
                                    (0, s.h)({
                                        title: '修改成功'
                                    });
                                    this.reset();
                                })
                                .catch((t) => {
                                    (0, s.h)({
                                        title: '修改失败'
                                    });
                                    (0, s.j)(true);
                                });
                        });
                    });
                    (0, s.O)({
                        url: s.L.deliverManage,
                        params: {
                            create_mall_template: 1,
                            is_from_goods: 1,
                            cost_template_id: this.costTemplateId
                        }
                    });
                },
                _OC() {
                    var { target: t } = this.N_();
                    var { selectTab: e, helpSellTabType: a } = this;
                    var i = t[a][this.tabsBarMap[e]];
                    return (0, s.k)(
                        i.tabs.filter((t) => t.tabKey === i.selectTabKey),
                        '0.value'
                    );
                },
                OD() {
                    this.s({
                        showBatchModifyCategary: false
                    });
                },
                OE() {
                    this.s({
                        showAddCategary: true,
                        showBatchModifyCategary: false
                    });
                },
                OF() {
                    this.s({
                        showAddCategary: false
                    });
                },
                OG(t) {
                    var { value: e } = (0, s.g)(t);
                    this.s({
                        batchSelectTabName: e
                    });
                },
                _OH: (0, s._)(function (t) {
                    var { status: e, categoryName: a } = t;
                    var that = this;
                    (0, s.i)();
                    return (0, s.a8)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/activity_goods/modify_category_for_batch_goods',
                                $c: true,
                                $s: true,
                                data: {
                                    goodsIdList: that.Ov(),
                                    status: e,
                                    categoryName: a,
                                    activityNo: that.$query.collection_activity_no
                                }
                            })
                            .then(() => {
                                that.Or();
                                (0, s.j)();
                                that.fetchCategory();
                                (0, s.h)({
                                    title: '分类修改成功'
                                });
                                that.reset();
                            })
                            .catch((t) => {
                                (0, s.j)(true);
                            })
                    );
                }),
                OI: (0, s._)(function () {
                    var that = this;
                    var { batchSelectTabName: e, selectTab: a } = that;
                    return (0, s.d)(
                        function () {
                            if (e !== that._OC() || '全部' === e) {
                                return (0, s.a8)(
                                    that
                                        ._OH({
                                            status: a,
                                            categoryName: e
                                        })
                                        .catch(s.e)
                                );
                            }
                        },
                        function () {
                            that.s({
                                showBatchModifyCategary: false
                            });
                        }
                    );
                }),
                OJ: (0, s._)(function () {
                    var that = this;
                    var { addCategaryName: e, selectTab: a } = that;
                    return (0, s.d)(
                        function () {
                            if (e) {
                                return (0, s.a8)(
                                    that
                                        ._OH({
                                            status: a,
                                            categoryName: e
                                        })
                                        .catch(s.e)
                                );
                            }
                        },
                        function () {
                            that.s({
                                showAddCategary: false
                            });
                        }
                    );
                }),
                OK(t) {
                    var { actionList: e } = (0, s.g)(t);
                    var { goodsId: a, categoryName: i } = this._Oj(t);
                    this.selectGoodsId = a;
                    this.selectedCategoryName = i;
                    this.targetEvent = t;
                    this.s({
                        actionList: e,
                        showItemActionPanel: true
                    });
                },
                OL() {
                    this.s({
                        showItemActionPanel: false
                    });
                },
                handleItemActionConfirm(t) {
                    switch ((0, s.g)(t, 'type')) {
                        case '置顶':
                            this.handleSetTop(this.selectGoodsId);
                            break;
                        case '取消置顶':
                            this.handleUnsetTop(this.selectGoodsId);
                            break;
                        case '下架':
                            this.Oq(this.targetEvent);
                            break;
                        case '上架':
                            this.Op(this.targetEvent);
                            break;
                        case '删除':
                            this.handleDelete(this.targetEvent);
                    }
                },
                onShareAppMessage(t) {
                    var e = this.getRefShareSrc(t);
                    var { type: a, currentIndex: i } = (0, s.g)(t);
                    return a === s.gn.mallMultiGoodShare
                        ? this.OM(i, e)
                        : this.$share({
                              type: a,
                              extUrlParams: {
                                  _x_ref_share_src: e
                              }
                          });
                },
                OM(t, e) {
                    if (void 0 === t) {
                        t = 0;
                    }
                    if (void 0 === e) {
                        e = '';
                    }
                    var a = this.curGoodsId;
                    var i = this.$shareInfoMessageMap[a] || {};
                    var { url: r } = (0, s.k)(i, 'shareImages[' + t + ']') || {};
                    var o = this.$share({
                        type: a,
                        extUrlParams: {
                            _x_ref_share_src: e
                        }
                    });
                    o.imageUrl = r || o.imageUrl;
                    return o;
                },
                sharePosterbtnAction: (0, s._)(function () {
                    var that = this;
                    var e = that.curGoodsId;
                    var i = that.$shareInfoPosterMap[e] || {};
                    return (0, s.d)(
                        function () {
                            if (!i.imageUrl) {
                                that.$showLoading({
                                    title: '图片生成中...'
                                });
                                return (0, s.f)(that.multiScenePrepareShare('poster'), function () {
                                    that.$hideLoading();
                                });
                            }
                        },
                        function () {
                            var s = that.$shareInfoPosterMap[e] || {};
                            that.s({
                                'shareParams.multiShareParams.sharePoster': a(
                                    a({}, s),
                                    {},
                                    {
                                        imageUrls: (s.shareImages || []).map((t) => t.url)
                                    }
                                )
                            });
                        }
                    );
                }),
                getRefShareSrc(t) {
                    if (void 0 === t) {
                        t = {};
                    }
                    var e = 'center';
                    if ('menu' === t.from) {
                        e = 'menu';
                    }
                    return (0, s.k)(this, '$currentPage.pageProperties.page_sn') + '_' + e + '_card';
                },
                multiScenePrepareShare(t) {
                    var { collection_activity_no: e } = this.$query;
                    var a = (0, s.ae)();
                    var i = this.$getCurrentProxyUserNo() && this.$getCurrentProxyUserNo() !== a ? this.$getCurrentProxyUserNo() : a;
                    var r = this.curGoodsId;
                    var o = {
                        path: s.L.captainShop,
                        shareScene: 35,
                        collection_activity_no: e,
                        goods_id: r,
                        params: {
                            collection_activity_no: e,
                            goods_id: r,
                            user_no: i
                        }
                    };
                    if ('poster' === t) {
                        var l = (0, s.k)(this, '$currentPage.pageProperties.page_sn') + '_sharepanel_poster';
                        o.params._x_ref_share_src = l;
                    }
                    var n =
                        'poster' === t
                            ? {
                                  posterMsgFromServer: o
                              }
                            : {
                                  cardMsgFromServer: o
                              };
                    return this.$prepareShare(n, r);
                },
                handleShowSharePanel: (0, s.t)(
                    (0, s._)(function (t) {
                        var e;
                        var that = this;
                        that.$showLoading();
                        var { collection_activity_no: r } = that.$query;
                        var o = (0, s.ae)();
                        var l = that.$getCurrentProxyUserNo() && that.$getCurrentProxyUserNo() !== o ? that.$getCurrentProxyUserNo() : o;
                        var { item: n, scene: c } = (0, s.g)(t);
                        return (0, s.n)(
                            (0, s.c3)(c, [
                                [
                                    function () {
                                        return 'commonShare';
                                    },
                                    function () {
                                        that.s({
                                            chooseShareVisible: true,
                                            shareParams: {}
                                        });
                                        that.curGoodsId = n.goodsId;
                                        return (0, s.d)(
                                            function () {
                                                if (!(null === (e = that.$shareInfoMessageMap[n.goodsId]) || void 0 === e ? void 0 : e.imageUrl)) {
                                                    return (0, s.a8)(that.multiScenePrepareShare('card'));
                                                }
                                            },
                                            function () {
                                                var t = that.$shareInfoMessageMap[n.goodsId] || {};
                                                that.s({
                                                    shareParams: {
                                                        multiShareParams: {
                                                            shareCard: a(
                                                                a({}, t),
                                                                {},
                                                                {
                                                                    imageUrls: (t.shareImages || []).map((t) => t.url)
                                                                }
                                                            )
                                                        }
                                                    }
                                                });
                                            }
                                        );
                                    }
                                ],
                                [
                                    function () {
                                        return 'inviteShare';
                                    },
                                    function () {
                                        that.$showShare('default');
                                        return (0, s.f)(that.bz(r, null == n ? void 0 : n.goodsId, l), function () {
                                            that.handleShareBtnClick();
                                        });
                                    }
                                ]
                            ]),
                            function () {
                                that.$hideLoading();
                            }
                        );
                    }),
                    300
                )
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageMallToB/pages/mallGoods/mallGoods.js'
    }
);
require('./packageMallToB/pages/mallGoods/mallGoods.js');
