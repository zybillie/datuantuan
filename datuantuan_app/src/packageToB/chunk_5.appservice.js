$gwx7_XC_59 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_59 || [];
        function gz$gwx7_XC_59_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'doNothing']);
                Z([3, 'vl']);
                Z(z[1]);
                Z([3, 'vm']);
                Z([[7], [3, 'options']]);
                Z([3, '*this']);
                Z([3, 'nh']);
                Z([[7], [3, 'index']]);
                Z([3, 'position: relative']);
                Z([[6], [[7], [3, 'tips']], [[7], [3, 'index']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_1;
        }
        function gz$gwx7_XC_59_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([1, false]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_2;
        }
        function gz$gwx7_XC_59_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'orderTab']);
                Z([[7], [3, 'orderTabList']]);
                Z([3, 'id']);
                Z([3, 'handleTapTab']);
                Z([
                    a,
                    [3, 'a96 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'currentTab']], [3, 'id']],
                            [[6], [[7], [3, 'orderTab']], [3, 'id']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'orderTab']]);
                Z([
                    a,
                    [3, 'width: '],
                    [
                        [2, '/'],
                        [1, 100],
                        [[6], [[7], [3, 'orderTabList']], [3, 'length']]
                    ],
                    [3, '%']
                ]);
                Z([3, 'a97']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'orderTab']], [3, 'id']],
                        [[6], [[7], [3, 'ORDER_TAB_MAP']], [3, 'AFTER_SALES']]
                    ],
                    [
                        [2, '>'],
                        [[7], [3, 'afterSalesTotalCount']],
                        [1, 0]
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'orderTab']], [3, 'id']],
                    [[6], [[7], [3, 'ORDER_TAB_MAP']], [3, 'AFTER_SALES']]
                ]);
                Z([
                    [2, '>'],
                    [
                        [6],
                        [[12], [[6], [[7], [3, 'util']], [3, 'getSubTabList']], [[5], [[5], [[6], [[7], [3, 'currentTab']], [3, 'id']]], [[7], [3, 'orderTabList']]]],
                        [3, 'length']
                    ],
                    [1, 0]
                ]);
                Z([
                    [9],
                    [
                        [9],
                        [
                            [9],
                            [
                                [8],
                                'subTabList',
                                [[12], [[6], [[7], [3, 'util']], [3, 'getSubTabList']], [[5], [[5], [[6], [[7], [3, 'currentTab']], [3, 'id']]], [[7], [3, 'orderTabList']]]]
                            ],
                            [[8], 'ORDER_TAB_MAP', [[7], [3, 'ORDER_TAB_MAP']]]
                        ],
                        [[8], 'currentTab', [[7], [3, 'currentTab']]]
                    ],
                    [[8], 'showCount', [[7], [3, 'showCount']]]
                ]);
                Z([3, 'sub-tab-item']);
                Z(z[12]);
                Z([3, 'subTabItem']);
                Z([[7], [3, 'subTabList']]);
                Z([3, 'subId']);
                Z([3, 'handleTapSubTab']);
                Z([
                    a,
                    [3, 'a9- '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'subTabItem']], [3, 'id']],
                            [1, 'acg_unpay']
                        ],
                        [1, 'heb'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'currentTab']], [3, 'subId']],
                            [[6], [[7], [3, 'subTabItem']], [3, 'subId']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'subTabList']], [3, 'length']],
                            [1, 3]
                        ],
                        [1, 'btm'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'subTabItem']]);
                Z([[6], [[7], [3, 'subTabItem']], [3, 'canSort']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_3);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_3;
        }
        function gz$gwx7_XC_59_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_4 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'footer-container h4j']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'uploadShipTipsVisible']],
                    [
                        [2, '==='],
                        [[7], [3, 'uploadShipStatus']],
                        [[6], [[7], [3, 'UPLOAD_SHIP_STATUS_MAP']], [3, 'ONGOING']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '||'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'exportOrderTableInfo']], [3, 'status']],
                            [[6], [[7], [3, 'EXPORT_ORDER_TABLE_STATUS']], [3, 'ONGOING']]
                        ],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'exportOrderTableInfo']], [3, 'status']],
                            [[6], [[7], [3, 'EXPORT_ORDER_TABLE_STATUS']], [3, 'SUCCESS']]
                        ]
                    ],
                    [[7], [3, 'exportTableTipsVisible']]
                ]);
                Z([3, 'ha']);
                Z([[7], [3, 'showPurchaseEntry']]);
                Z([3, 'Wq']);
                Z([
                    [2, '||'],
                    [[7], [3, 'isLogistics']],
                    [[7], [3, 'isLocalExpress']]
                ]);
                Z([[7], [3, 'isCommunity']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isSiteCommission']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isLocalLife']]
                    ],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'groupBaseInfo']], [3, 'subActivityType']],
                        [1, 9]
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'groupBaseInfo']], [3, 'subActivityType']],
                    [1, 9]
                ]);
                Z([3, 'W2']);
                Z([3, 'bfs']);
                Z([[7], [3, 'showOrderManageMergeOrderEnrtyNew']]);
                Z([3, 'a4-']);
                Z(z[1]);
                Z(z[2]);
                Z([3, '128']);
                Z([[7], [3, 'shipOrderVisible']]);
                Z([3, 'Ww']);
                Z([3, 'W0']);
                Z([3, 'openEmailDialog']);
                Z([3, 'WW']);
                Z([3, 'WH']);
                Z([3, 'WC']);
                Z([[7], [3, 'collectionActivityNo']]);
                Z([3, 'shipOperatePanel']);
                Z(z[10]);
                Z([[7], [3, 'isDeal72ToShipOrder']]);
                Z([[7], [3, 'isJoinOrderRecordExist']]);
                Z(z[18]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'shipOperatePanel']]);
                Z([[7], [3, 'uploadShipStatus']]);
                Z([3, 'closeCustomizePanel']);
                Z([3, 'hideExportOrderInfoPanel']);
                Z([3, 'WV']);
                Z([3, 'WU']);
                Z([3, 'WT']);
                Z(z[21]);
                Z([3, 'submitExportOrderInfo']);
                Z([3, 'setOrderExportFilterCondition']);
                Z(z[25]);
                Z([[7], [3, 'currentTab']]);
                Z([[7], [3, 'selectExpress']]);
                Z([[7], [3, 'selectActivity']]);
                Z(z[7]);
                Z([[7], [3, 'isMention']]);
                Z([[7], [3, 'orderExportFilterCondition']]);
                Z([[7], [3, 'searchValue']]);
                Z([[7], [3, 'exportOrderInfoPanelVisible']]);
                Z([[7], [3, 'skuIdList']]);
                Z([[7], [3, 'skuNameList']]);
                Z([[7], [3, 'customizeOrderInfoPanelVisible']]);
                Z(z[33]);
                Z(z[35]);
                Z(z[36]);
                Z(z[21]);
                Z(z[25]);
                Z([[7], [3, 'exportOrderTableInfo']]);
                Z([[7], [3, 'hasPassword']]);
                Z(z[10]);
                Z([[7], [3, 'isDistributionFreePricing']]);
                Z([[7], [3, 'isHelpDistributionActivity']]);
                Z(z[47]);
                Z(z[52]);
                Z([[7], [3, 'purchasePanelVisible']]);
                Z(z[25]);
                Z([3, 'Wr']);
                Z([3, 'openPushSuccessDialog']);
                Z([[7], [3, 'showNoteList']]);
                Z([3, 'Wz']);
                Z([3, 'Wx']);
                Z([[7], [3, 'noteList']]);
                Z([[7], [3, 'emailDialogVisible']]);
                Z(z[25]);
                Z([3, 'WP']);
                Z(z[34]);
                Z([[7], [3, 'emailFileType']]);
                Z(z[47]);
                Z([[7], [3, 'postData']]);
                Z([[7], [3, 'copyShareDialogVisible']]);
                Z([1, false]);
                Z([3, '_wxModal']);
                Z([3, 'checkExportPwdModal']);
                Z([3, 'exportPwdInputModal']);
                Z([[7], [3, 'pushSuccessDialogVisible']]);
                Z([3, 'W1']);
                Z([3, 'goPurchaseList']);
                Z([3, 'push']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_4);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_4;
        }
        function gz$gwx7_XC_59_5() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_5) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_5;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_5 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'lt']);
                Z([3, 'checkExportPwdModal']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'forceSetPassword']],
                    [[7], [3, 'isAdmin']]
                ]);
                Z([3, 'h1o']);
                Z([3, 'fk2']);
                Z(z[2]);
                Z(z[2]);
                Z([3, 'bal']);
                Z([[7], [3, 'settingCodeUrl']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_5);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_5;
        }
        function gz$gwx7_XC_59_6() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_6) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_6;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_6 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'show']]);
                Z([3, 'onCancel']);
                Z([3, 'onClose']);
                Z([3, 'onConfirm']);
                Z([3, '取消']);
                Z([3, '确定']);
                Z([3, 'lt']);
                Z([3, 'h1o']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_6);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_6;
        }
        function gz$gwx7_XC_59_7() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_7) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_7;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_7 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'aq4']);
                Z([[6], [[7], [3, 'postData']], [3, 'warningTip']]);
                Z([[7], [3, 'lastEmailDownloadUrl']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_7);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_7;
        }
        function gz$gwx7_XC_59_8() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_8) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_8;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_8 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '导出订单数据表格']);
                Z([3, 'h4z']);
                Z([3, 'body']);
                Z([3, 'a6q']);
                Z([
                    [2, '==='],
                    [[7], [3, 'lastChoice']],
                    [[6], [[7], [3, 'TAB_TYPE']], [3, 'CUSTIOMIZE']]
                ]);
                Z([3, 'titleIndex']);
                Z([3, 'titleItem']);
                Z([[7], [3, 'CATEGORY_TITLE']]);
                Z([3, '*this']);
                Z([[12], [[6], [[7], [3, 'tools']], [3, 'getRenderData']], [[5], [[5], [[5], [[7], [3, 'tableData']]], [[7], [3, 'titleIndex']]], [[7], [3, 'isAcgActivity']]]]);
                Z([3, 'title']);
                Z([3, 'W8']);
                Z([3, 'h47']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'typeArray']],
                    [[4], [[5]]]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'type']]);
                Z([
                    [2, '||'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'type']],
                            [[6], [[7], [3, 'CUSTOMIZE_TYPE']], [3, 'PRIVATE_REMARK']]
                        ],
                        [[7], [3, 'isHelpDistributionActivity']]
                    ],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'type']],
                            [[6], [[7], [3, 'CUSTOMIZE_TYPE']], [3, 'GOODS_SUPPLY_PRICE']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'isDistributionFreePricing']]
                        ]
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'isCustomizeDefaultSelected']]);
                Z([[6], [[7], [3, 'item']], [3, 'tip']]);
                Z([3, 'mj']);
                Z([[7], [3, 'tableData']]);
                Z(z[12]);
                Z([
                    [12],
                    [[6], [[7], [3, 'tools']], [3, 'isVisible']],
                    [[5], [[5], [[5], [[5], [[7], [3, 'TAB_TYPE']]], [[7], [3, 'lastChoice']]], [[7], [3, 'item']]], [[7], [3, 'isAcgActivity']]]
                ]);
                Z(z[21]);
                Z(z[12]);
                Z(z[23]);
                Z([3, 'e0u']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'lastChoice']],
                    [[6], [[7], [3, 'TAB_TYPE']], [3, 'COMPLETE']]
                ]);
                Z(z[28]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_8);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_8;
        }
        function gz$gwx7_XC_59_9() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_9) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_9;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_9 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([[7], [3, 'panelTitle']]);
                Z([3, 'hzb']);
                Z([3, 'body']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showExportPanel']],
                    [
                        [2, '!'],
                        [[7], [3, 'showDatePanel']]
                    ]
                ]);
                Z([3, 'h5j']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'conditionList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([[7], [3, 'isCommunity']]);
                Z([3, 'h5r']);
                Z([3, 'Xt']);
                Z([3, 'fl1']);
                Z([[6], [[7], [3, 'COMMUNITY_EXPORT_TYPES']], [3, 'ONLINE']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'communityExportType']],
                    [[6], [[7], [3, 'COMMUNITY_EXPORT_TYPES']], [3, 'ONLINE']]
                ]);
                Z(z[10]);
                Z(z[11]);
                Z([[6], [[7], [3, 'COMMUNITY_EXPORT_TYPES']], [3, 'DOWNLOAD']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'communityExportType']],
                    [[6], [[7], [3, 'COMMUNITY_EXPORT_TYPES']], [3, 'DOWNLOAD']]
                ]);
                Z(z[10]);
                Z(z[11]);
                Z([[6], [[7], [3, 'COMMUNITY_EXPORT_TYPES']], [3, 'EMAIL']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'communityExportType']],
                    [[6], [[7], [3, 'COMMUNITY_EXPORT_TYPES']], [3, 'EMAIL']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'showExportPanel']]
                    ],
                    [[7], [3, 'showDatePanel']]
                ]);
                Z([3, 'wz']);
                Z([3, 'changeStartDate']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isCustomTime']],
                    [1, '#fff'],
                    [1, '#9c9c9c']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isCustomTime']],
                    [1, ''],
                    [1, '开始时间']
                ]);
                Z([[7], [3, 'startDate']]);
                Z([3, 'changeEndDate']);
                Z(z[25]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isCustomTime']],
                    [1, ''],
                    [1, '结束时间']
                ]);
                Z([[7], [3, 'endDate']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_9);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_9;
        }
        function gz$gwx7_XC_59_10() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_10) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_10;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_10 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '||'],
                    [
                        [2, '>'],
                        [[7], [3, 'totalGoods']],
                        [1, 0]
                    ],
                    [[7], [3, 'hasTriggerSearch']]
                ]);
                Z([3, 'h5t aa']);
                Z([
                    [2, '&&'],
                    [
                        [2, '<='],
                        [[7], [3, 'totalGoods']],
                        [1, 0]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasTriggerSearch']]
                    ]
                ]);
                Z([3, 'h5x']);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'searchInputVisible']]
                    ],
                    [[7], [3, 'selectNumbers']]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'searchInput']], [3, 'length']],
                    [1, 0]
                ]);
                Z([
                    a,
                    [3, 'h5u '],
                    [
                        [2, '?:'],
                        [[7], [3, 'expended']],
                        [1, 'gth'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'needExpend']],
                        [1, 'h5v'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'expended']]
                    ],
                    [[7], [3, 'needExpend']]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'originGoodsList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([3, '']);
                Z([[7], [3, 'originGoodsList']]);
                Z([3, 'index']);
                Z([3, 'handleSelect']);
                Z([3, 'goods-item-wrapper']);
                Z([[7], [3, 'item']]);
                Z([
                    [9],
                    [[9], [[8], 'item', [[7], [3, 'item']]], [[8], 'selected', [[6], [[7], [3, 'selectGoodsMap']], [[6], [[7], [3, 'item']], [3, 'skuId']]]]],
                    [
                        [8],
                        'onlyOne',
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'originGoodsList']], [3, 'length']],
                            [1, 1]
                        ]
                    ]
                ]);
                Z([3, 'goods-item']);
                Z([[7], [3, 'searchInput']]);
                Z([[7], [3, 'needExpend']]);
                Z(z[18]);
                Z([[7], [3, 'searchInputFocus']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_10);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_10;
        }
        function gz$gwx7_XC_59_11() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_11) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_11;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_11 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '发起推单']);
                Z([3, 'h58']);
                Z([3, 'body']);
                Z([[7], [3, 'supplierUserInfo']]);
                Z([3, 'g3']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'supplierUserInfo']], [3, 'avatar']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_11);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_11;
        }
        function gz$gwx7_XC_59_12() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_12) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_12;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_12 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'show']]);
                Z([3, 'XB']);
                Z([3, 'h6f']);
                Z([3, 'XD']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_12);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_12;
        }
        function gz$gwx7_XC_59_13() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_13) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_13;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_13 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([[7], [3, 'show']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '!'],
                        [[7], [3, 'isFrom72ToShip']]
                    ],
                    [1, '批量发货'],
                    [1, '我要发货']
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isFrom72ToShip']]
                ]);
                Z([3, 'h4z']);
                Z([3, 'body']);
                Z([[7], [3, 'isJoinOrderRecordExist']]);
                Z([3, 'h6h']);
                Z([
                    a,
                    [3, 'margin-bottom:'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isAcgActivity']],
                        [1, '0'],
                        [1, '20rpx']
                    ]
                ]);
                Z([3, 'cl5']);
                Z([3, 'XK']);
                Z([3, 'dx']);
                Z([[6], [[7], [3, 'EXPORT_TEMPLATE_TYPE']], [3, 'ORDER']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'fileType']],
                    [[6], [[7], [3, 'EXPORT_TEMPLATE_TYPE']], [3, 'ORDER']]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isAcgActivity']]
                ]);
                Z(z[10]);
                Z(z[11]);
                Z([[6], [[7], [3, 'EXPORT_TEMPLATE_TYPE']], [3, 'GOODS']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'fileType']],
                    [[6], [[7], [3, 'EXPORT_TEMPLATE_TYPE']], [3, 'GOODS']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'uploadStatus']],
                    [[6], [[7], [3, 'UPLOAD_SHIP_STATUS']], [3, 'ONGOING']]
                ]);
                Z(z[14]);
                Z([[7], [3, 'showSendOther']]);
                Z([3, '#fff']);
                Z([3, 'h6o']);
                Z(z[5]);
                Z(z[19]);
                Z(z[22]);
                Z([3, 'check-ligistics-number']);
                Z([3, 'XL']);
                Z([3, 'h6q']);
                Z([1, 28]);
                Z([[7], [3, 'checkAbnormalToken']]);
                Z(z[30]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_13);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_13;
        }
        function gz$gwx7_XC_59_14() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_14) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_14;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_14 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'XN']);
                Z([[7], [3, 'totalLevel']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_14);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_14;
        }
        function gz$gwx7_XC_59_15() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_15) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_15;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_15 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '$onPageViewTouchEnd']);
                Z([3, 'gsk']);
                Z([3, '订单管理']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'ready']],
                    [[7], [3, 'orderMgrPerm']]
                ]);
                Z([3, 'navToVirtualNotice']);
                Z([3, 'f30']);
                Z([3, '通知：用户真实手机号将改为“中间4位数字打码”的形式，同时新增“虚拟手机号”']);
                Z([3, '26']);
                Z([3, '634']);
                Z([[7], [3, 'collectionActivityNo']]);
                Z([[6], [[7], [3, 'ACTION_PROP']], [3, 'ORDER_MANAGE']]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'subscribe']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showCollectionTitle']],
                    [[6], [[7], [3, 'groupBaseInfo']], [3, 'title']]
                ]);
                Z([3, 'goToActivity']);
                Z([3, 'gsm']);
                Z([
                    [2, '!'],
                    [[7], [3, 'shieldGoToActivity']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'supplyInfo']],
                    [[7], [3, 'viewSupplyInfo']]
                ]);
                Z([3, 'gso']);
                Z([3, 'handleToSupplyComments']);
                Z([3, 'gsp']);
                Z([3, 'a_9']);
                Z([[6], [[7], [3, 'supplyInfo']], [3, 'supplyAvatar']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'supplyCommentsInfo']],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'supplyCommentsInfo']], [3, 'showScoreEntry']],
                        [[6], [[7], [3, 'SUPPLY_COMMENTS_STATUS']], [3, 'HIDE']]
                    ]
                ]);
                Z([3, 'handleSupplyCommentsEntryImpr']);
                Z([[6], [[7], [3, 'supplyCommentsInfo']], [3, 'showScoreCard']]);
                Z([3, 'supply-comments-wrap']);
                Z([3, 'handleSupplyCommentsBlockImpr']);
                Z([3, 'handleSupplyCommentsChangeScore']);
                Z([3, 'handleSupplyCommentsRefresh']);
                Z([[6], [[7], [3, 'supplyCommentsInfo']], [3, 'scoreNum']]);
                Z([[7], [3, 'groupBaseInfo']]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'supplyComments']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'isDistributionActivity']],
                    [[7], [3, 'canShowExpressSelector']]
                ]);
                Z([3, 'fwn']);
                Z([[7], [3, 'isDistributionActivity']]);
                Z([[7], [3, 'canShowExpressSelector']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'commissionTabs']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'commissionTabs']], [3, 'length']],
                        [1, 1]
                    ]
                ]);
                Z([[7], [3, 'commissionTabs']]);
                Z([3, 'index']);
                Z([3, 'handleClickCommissionType']);
                Z([
                    a,
                    [3, 'fl1 '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '>'],
                                [[6], [[7], [3, 'commissionTabs']], [3, 'length']],
                                [1, 1]
                            ],
                            [
                                [2, '==='],
                                [[7], [3, 'selectCommissionType']],
                                [[6], [[7], [3, 'item']], [3, 'type']]
                            ]
                        ],
                        [1, 'gs2'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'commissionTabs']], [3, 'length']],
                        [1, 1]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'selectCommissionType']],
                        [[6], [[7], [3, 'item']], [3, 'type']]
                    ]
                ]);
                Z([[7], [3, 'isSiteCommission']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isWheelActivity']]
                ]);
                Z([3, 'gss']);
                Z([3, 'handleTapOrderMoney']);
                Z([3, 'gsw']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '>'],
                                [[7], [3, 'subsidyNumber']],
                                [1, 0]
                            ],
                            [
                                [2, '!'],
                                [[6], [[7], [3, 'selectExpress']], [3, 'siteNo']]
                            ]
                        ],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'selectExpress']], [3, 'expressType']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'selectActivity']], [3, 'helpSellUserNo']]
                    ]
                ]);
                Z(z[49]);
                Z([[7], [3, 'couponCount']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'collectionActivityNo']],
                        [
                            [2, '!'],
                            [[7], [3, 'isLocalLife']]
                        ]
                    ],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'groupBaseInfo']], [3, 'subActivityType']],
                        [1, 9]
                    ]
                ]);
                Z(z[10]);
                Z([3, 'handleGoodsSelector']);
                Z([3, 'goodsSelectorComp']);
                Z([[7], [3, 'isShareHelpSell']]);
                Z(z[44]);
                Z([[7], [3, 'selectActivity']]);
                Z([[7], [3, 'selectExpress']]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'goodsSelector']]);
                Z([3, 'handleSearch']);
                Z([3, 'search-input']);
                Z([3, 'epl']);
                Z([3, 't8']);
                Z([[7], [3, 'searchValue']]);
                Z([3, 'openRemarkPopover']);
                Z([3, 'gs0']);
                Z([[7], [3, 'showRemarkPopover']]);
                Z([3, 'btg']);
                Z([3, 'handleRemarkPopover']);
                Z([3, 'btf']);
                Z(z[10]);
                Z([3, 'handleSetCurrentTab']);
                Z([3, 'handleTabChange']);
                Z([[7], [3, 'canAfterSales']]);
                Z([[7], [3, 'currentTab']]);
                Z([3, 'orderTabListComp']);
                Z([[7], [3, 'isJoinOrderRecordExist']]);
                Z([[6], [[7], [3, 'groupBaseInfo']], [3, 'subActivityType']]);
                Z([3, 'aj6']);
                Z([
                    [2, '>'],
                    [[7], [3, 'toShipRemindCount']],
                    [1, 0]
                ]);
                Z([3, 'handleClose72ToShip']);
                Z([3, 'handleDeal72ToShip']);
                Z(z[76]);
                Z([[7], [3, 'toShipRemindCount']]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'shipGuide']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'currentTab']], [3, 'id']],
                    [[6], [[7], [3, 'ORDER_TAB_MAP']], [3, 'ACG_UNPAY']]
                ]);
                Z([3, 'ub']);
                Z([[6], [[7], [3, 'orderList']], [3, 'length']]);
                Z([3, 'loadMoreFunc']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isFetching']]);
                Z([3, '']);
                Z([1, 1000]);
                Z([[7], [3, 'orderList']]);
                Z([3, 'parentOrderSn']);
                Z(z[10]);
                Z([3, 'updateListItem']);
                Z([3, 'updateListItemWithData']);
                Z([[6], [[7], [3, '$gray']], [3, 'orderListIgnoreEmoji']]);
                Z([[7], [3, 'index']]);
                Z(z[44]);
                Z(z[42]);
                Z([3, 'item-wrap']);
                Z([[6], [[7], [3, 'trackingData']], [3, 'orderCard']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'firstLoaded']],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'orderList']], [3, 'length']]
                    ]
                ]);
                Z([3, '暂无相关订单~']);
                Z([3, 'order']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isShareHelpSell']]
                ]);
                Z([3, 'refreshTabList']);
                Z(z[10]);
                Z(z[76]);
                Z([[7], [3, 'expressList']]);
                Z(z[31]);
                Z([3, 'bottomBar']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'groupBaseInfo']], [3, 'subActivityType']],
                    [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'ACG_GOODS']]
                ]);
                Z([[7], [3, 'isCommunity']]);
                Z([[7], [3, 'isDistributionFreePricing']]);
                Z([[7], [3, '$isGroupAdmin']]);
                Z([[7], [3, 'isHelpDistributionActivity']]);
                Z(z[78]);
                Z([[7], [3, 'isLocalLife']]);
                Z(z[44]);
                Z(z[65]);
                Z(z[58]);
                Z(z[59]);
                Z([[7], [3, 'skuIdList']]);
                Z([[7], [3, 'skuNameList']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'ready']],
                    [
                        [2, '!'],
                        [[7], [3, 'orderMgrPerm']]
                    ]
                ]);
                Z([3, '可联系团长开启']);
                Z([3, '暂无相关权限']);
                Z(z[109]);
                Z(z[35]);
                Z(z[10]);
                Z([3, 'changeActivityNo']);
                Z([3, 'closeChangeOrderMask']);
                Z([[7], [3, 'helpSellActivityList']]);
                Z(z[58]);
                Z([[7], [3, 'showChangeOrderMask']]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'activitySelector']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isSiteCommission']],
                    [[7], [3, 'collectionActivityNo']]
                ]);
                Z(z[10]);
                Z([3, 'onAddressSiteChange']);
                Z([3, 'closeChangeCommissionSiteDrawer']);
                Z(z[59]);
                Z([[7], [3, 'changeCommissionSiteDrawerVisible']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'canShowExpressSelector']],
                    [[7], [3, 'collectionActivityNo']]
                ]);
                Z(z[10]);
                Z([3, 'onExpressChange']);
                Z([3, 'closeExpressSelector']);
                Z(z[114]);
                Z([[7], [3, 'helpSellActivityNo']]);
                Z([[7], [3, 'helpSellUserNo']]);
                Z([3, 'expressSelectorComp']);
                Z(z[118]);
                Z(z[59]);
                Z([[7], [3, 'expressSelectorVisible']]);
                Z(z[4]);
                Z(z[10]);
                Z([[6], [[7], [3, 'ACTION_PROP']], [3, 'ORDER_MANAGE_DIALOG']]);
                Z([[6], [[7], [3, 'userInfo']], [3, 'userNo']]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showTipsDataModal']]);
                Z([3, 'closeShowTipsDataModal']);
                Z([3, '知道了']);
                Z([[6], [[7], [3, 'tipsData']], [3, 'title']]);
                Z([[6], [[7], [3, 'tipsData']], [3, 'tips']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_15);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_15;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_59 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_59 = true;
        var x = [
            './packageToB/$/ch.wxml',
            './packageToB/$/d2.wxml',
            './packageToB/$/nl.wxml',
            './packageToB/pages/orderManage/b/a.wxml',
            './packageToB/pages/orderManage/b/b/a.wxml',
            './packageToB/pages/orderManage/b/c/a.wxml',
            './packageToB/pages/orderManage/d/a.wxml',
            './packageToB/pages/orderManage/e/a.wxml',
            './packageToB/pages/orderManage/f/c.wxml',
            './packageToB/pages/orderManage/g/a.wxml',
            './packageToB/pages/orderManage/i/a.wxml',
            './packageToB/pages/orderManage/j/a.wxml',
            './packageToB/pages/orderManage/k/a.wxml',
            './packageToB/pages/orderManage/l/a.wxml',
            './packageToB/pages/orderManage/orderManage.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_59_1();
            var oT7B = _mz(z, 'v', ['catchtap', 0, 'catchtouchmove', 1, 'class', 1], [], e, s, gg);
            var fU7B = _mz(z, 'v', ['catchtap', 3, 'class', 1], [], e, s, gg);
            var cV7B = _v();
            _(fU7B, cV7B);
            var hW7B = function (cY7B, oX7B, oZ7B, gg) {
                var a27B = _mz(z, 'form', ['reportSubmit', -1, 'bindsubmit', 7, 'data-idx', 1, 'style', 2], [], cY7B, oX7B, gg);
                var t37B = _v();
                _(a27B, t37B);
                if (_oz(z, 10, cY7B, oX7B, gg)) {
                    t37B.wxVkey = 1;
                }
                t37B.wxXCkey = 1;
                _(oZ7B, a27B);
                return oZ7B;
            };
            cV7B.wxXCkey = 2;
            _2z(z, 5, hW7B, e, s, gg, cV7B, 'item', 'index', '*this');
            _(oT7B, fU7B);
            _(r, oT7B);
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
            var z = gz$gwx7_XC_59_2();
            var b57B = _mz(z, 'c', ['useDefaultBg', -1, 'showClose', 0], [], e, s, gg);
            _(r, b57B);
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
        d_[x[2]]['sub-tab-item'] = function (e, s, r, gg) {
            var z = gz$gwx7_XC_59_3();
            var b = x[2] + ':sub-tab-item';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageToB/$/nl.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[2]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _v();
                _(r, oB);
                var xC = function (fE, oD, cF, gg) {
                    var oH = _mz(z, 'v', ['bind:tap', 17, 'class', 1, 'data-sub-tab', 2], [], fE, oD, gg);
                    var cI = _v();
                    _(oH, cI);
                    if (_oz(z, 20, fE, oD, gg)) {
                        cI.wxVkey = 1;
                    }
                    cI.wxXCkey = 1;
                    _(cF, oH);
                    return cF;
                };
                oB.wxXCkey = 2;
                _2z(z, 15, xC, e, s, gg, oB, 'subTabItem', 'index', 'subId');
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_59_3();
            var o87B = _v();
            _(r, o87B);
            var f97B = function (hA8B, c07B, oB8B, gg) {
                var oD8B = _mz(z, 'v', ['bind:tap', 3, 'class', 1, 'data-tab', 2, 'style', 3], [], hA8B, c07B, gg);
                var lE8B = _n('v');
                _rz(z, lE8B, 'class', 7, hA8B, c07B, gg);
                var tG8B = _mz(z, 'b4', ['pureText', -1, 'dot', 8], [], hA8B, c07B, gg);
                _(lE8B, tG8B);
                var aF8B = _v();
                _(lE8B, aF8B);
                if (_oz(z, 9, hA8B, c07B, gg)) {
                    aF8B.wxVkey = 1;
                }
                aF8B.wxXCkey = 1;
                _(oD8B, lE8B);
                _(oB8B, oD8B);
                return oB8B;
            };
            o87B.wxXCkey = 4;
            _2z(z, 1, f97B, e, s, gg, o87B, 'orderTab', 'index', 'id');
            var x77B = _v();
            _(r, x77B);
            if (_oz(z, 10, e, s, gg)) {
                x77B.wxVkey = 1;
                var eH8B = _v();
                _(x77B, eH8B);
                var bI8B = _oz(z, 12, e, s, gg);
                var oJ8B = _gd(x[2], bI8B, e_, d_);
                if (oJ8B) {
                    var xK8B = _1z(z, 11, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    eH8B.wxXCkey = 3;
                    oJ8B(xK8B, xK8B, eH8B, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(bI8B, x[2], 3, 148);
                }
            }
            x77B.wxXCkey = 1;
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
            var z = gz$gwx7_XC_59_4();
            var aT8B = _n('v');
            _rz(z, aT8B, 'class', 0, e, s, gg);
            var tU8B = _v();
            _(aT8B, tU8B);
            if (_oz(z, 1, e, s, gg)) {
                tU8B.wxVkey = 1;
            }
            var eV8B = _v();
            _(aT8B, eV8B);
            if (_oz(z, 2, e, s, gg)) {
                eV8B.wxVkey = 1;
            }
            var bW8B = _n('v');
            _rz(z, bW8B, 'class', 3, e, s, gg);
            var oX8B = _v();
            _(bW8B, oX8B);
            if (_oz(z, 4, e, s, gg)) {
                oX8B.wxVkey = 1;
                var o48B = _n('e');
                _rz(z, o48B, 'bind:onImpr', 5, e, s, gg);
                _(oX8B, o48B);
            }
            var xY8B = _v();
            _(bW8B, xY8B);
            if (_oz(z, 6, e, s, gg)) {
                xY8B.wxVkey = 1;
            }
            var oZ8B = _v();
            _(bW8B, oZ8B);
            if (_oz(z, 7, e, s, gg)) {
                oZ8B.wxVkey = 1;
            }
            var f18B = _v();
            _(bW8B, f18B);
            if (_oz(z, 8, e, s, gg)) {
                f18B.wxVkey = 1;
            }
            var c28B = _v();
            _(bW8B, c28B);
            if (_oz(z, 9, e, s, gg)) {
                c28B.wxVkey = 1;
            }
            var h38B = _v();
            _(bW8B, h38B);
            if (_oz(z, 10, e, s, gg)) {
                h38B.wxVkey = 1;
                var c58B = _mz(z, 'v', ['bind:tap', 11, 'class', 1], [], e, s, gg);
                var o68B = _v();
                _(c58B, o68B);
                if (_oz(z, 13, e, s, gg)) {
                    o68B.wxVkey = 1;
                }
                o68B.wxXCkey = 1;
                _(h38B, c58B);
            }
            oX8B.wxXCkey = 1;
            oX8B.wxXCkey = 3;
            xY8B.wxXCkey = 1;
            oZ8B.wxXCkey = 1;
            f18B.wxXCkey = 1;
            c28B.wxXCkey = 1;
            h38B.wxXCkey = 1;
            _(aT8B, bW8B);
            var l78B = _n('t');
            _(aT8B, l78B);
            tU8B.wxXCkey = 1;
            eV8B.wxXCkey = 1;
            _(r, aT8B);
            var a88B = _n('v');
            _rz(z, a88B, 'class', 14, e, s, gg);
            var t98B = _v();
            _(a88B, t98B);
            if (_oz(z, 15, e, s, gg)) {
                t98B.wxVkey = 1;
            }
            var e08B = _v();
            _(a88B, e08B);
            if (_oz(z, 16, e, s, gg)) {
                e08B.wxVkey = 1;
            }
            var bA9B = _n('t');
            _rz(z, bA9B, 'deltaHeight', 17, e, s, gg);
            _(a88B, bA9B);
            t98B.wxXCkey = 1;
            e08B.wxXCkey = 1;
            _(r, a88B);
            var fM8B = _v();
            _(r, fM8B);
            if (_oz(z, 18, e, s, gg)) {
                fM8B.wxVkey = 1;
                var oB9B = _mz(
                    z,
                    'w7',
                    [
                        'bind:cancel',
                        19,
                        'bind:onCopyLogisticsTemplate',
                        1,
                        'bind:onDownloadTemplateChange',
                        2,
                        'bind:onGenShareLink',
                        3,
                        'bind:onTapUploadLogistics',
                        4,
                        'bind:onUpdateUploadShipStatus',
                        5,
                        'collectionActivityNo',
                        6,
                        'id',
                        7,
                        'isAcgActivity',
                        8,
                        'isFrom72ToShip',
                        9,
                        'isJoinOrderRecordExist',
                        10,
                        'show',
                        11,
                        'trackingData',
                        12,
                        'uploadStatus',
                        13
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(fM8B, oB9B);
            }
            var xC9B = _mz(
                z,
                'w5',
                [
                    'bind:closeCustomizePanel',
                    33,
                    'bind:hide',
                    1,
                    'bind:onExportOnGoing',
                    2,
                    'bind:onSetExportOrderTableInfo',
                    3,
                    'bind:openCustomizePanel',
                    4,
                    'bind:openEmailDialog',
                    5,
                    'bind:submit',
                    6,
                    'bind:updateFilterCondition',
                    7,
                    'collectionActivityNo',
                    8,
                    'currentTab',
                    9,
                    'express',
                    10,
                    'helpsellActivity',
                    11,
                    'isCommunity',
                    12,
                    'isMention',
                    13,
                    'orderExportFilterCondition',
                    14,
                    'searchValue',
                    15,
                    'show',
                    16,
                    'skuIdList',
                    17,
                    'skuNameList',
                    18
                ],
                [],
                e,
                s,
                gg
            );
            _(r, xC9B);
            var cN8B = _v();
            _(r, cN8B);
            if (_oz(z, 52, e, s, gg)) {
                cN8B.wxVkey = 1;
                var oD9B = _mz(
                    z,
                    'w6',
                    [
                        'bind:close',
                        53,
                        'bind:onExportOnGoing',
                        1,
                        'bind:onSetExportOrderTableInfo',
                        2,
                        'bind:openEmailDialog',
                        3,
                        'collectionActivityNo',
                        4,
                        'exportOrderTableInfo',
                        5,
                        'hasPassword',
                        6,
                        'isAcgActivity',
                        7,
                        'isDistributionFreePricing',
                        8,
                        'isHelpDistributionActivity',
                        9,
                        'orderExportFilterCondition',
                        10,
                        'show',
                        11
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(cN8B, oD9B);
            }
            var hO8B = _v();
            _(r, hO8B);
            if (_oz(z, 65, e, s, gg)) {
                hO8B.wxVkey = 1;
                var fE9B = _mz(z, 'w8', ['activityNo', 66, 'bind:close', 1, 'bind:success', 2], [], e, s, gg);
                _(hO8B, fE9B);
            }
            var oP8B = _v();
            _(r, oP8B);
            if (_oz(z, 69, e, s, gg)) {
                oP8B.wxVkey = 1;
                var cF9B = _mz(z, 'w3', ['bind:cancel', 70, 'bind:chooseChange', 1, 'options', 2], [], e, s, gg);
                _(oP8B, cF9B);
            }
            var cQ8B = _v();
            _(r, cQ8B);
            if (_oz(z, 73, e, s, gg)) {
                cQ8B.wxVkey = 1;
                var hG9B = _mz(
                    z,
                    'w4',
                    ['activityNo', 74, 'bind:close', 1, 'bind:hideExportOrderInfoPanel', 2, 'fileType', 3, 'orderExportFilterCondition', 4, 'postData', 5],
                    [],
                    e,
                    s,
                    gg
                );
                _(cQ8B, hG9B);
            }
            var oR8B = _v();
            _(r, oR8B);
            if (_oz(z, 80, e, s, gg)) {
                oR8B.wxVkey = 1;
                var oH9B = _n('c');
                _rz(z, oH9B, 'showClose', 81, e, s, gg);
                _(oR8B, oH9B);
            }
            var cI9B = _n('an');
            _rz(z, cI9B, 'id', 82, e, s, gg);
            _(r, cI9B);
            var oJ9B = _n('w9');
            _rz(z, oJ9B, 'id', 83, e, s, gg);
            _(r, oJ9B);
            var lK9B = _n('w_');
            _rz(z, lK9B, 'id', 84, e, s, gg);
            _(r, lK9B);
            var lS8B = _v();
            _(r, lS8B);
            if (_oz(z, 85, e, s, gg)) {
                lS8B.wxVkey = 1;
                var aL9B = _mz(z, 'se', ['bind:complete', 86, 'bind:goPurchaseList', 1, 'type', 2], [], e, s, gg);
                _(lS8B, aL9B);
            }
            fM8B.wxXCkey = 1;
            fM8B.wxXCkey = 3;
            cN8B.wxXCkey = 1;
            cN8B.wxXCkey = 3;
            hO8B.wxXCkey = 1;
            hO8B.wxXCkey = 3;
            oP8B.wxXCkey = 1;
            oP8B.wxXCkey = 3;
            cQ8B.wxXCkey = 1;
            cQ8B.wxXCkey = 3;
            oR8B.wxXCkey = 1;
            oR8B.wxXCkey = 3;
            lS8B.wxXCkey = 1;
            lS8B.wxXCkey = 3;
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
            var z = gz$gwx7_XC_59_5();
            var eN9B = _mz(z, 'i', ['overDialog', -1, 'wxModal', -1, 'contentClass', 0, 'id', 1, 'showClose', 1, 'wrapClass', 2], [], e, s, gg);
            var bO9B = _mz(z, 'v', ['slot', -1, 'class', 4], [], e, s, gg);
            var oP9B = _v();
            _(bO9B, oP9B);
            if (_oz(z, 5, e, s, gg)) {
                oP9B.wxVkey = 1;
            }
            var xQ9B = _v();
            _(bO9B, xQ9B);
            if (_oz(z, 6, e, s, gg)) {
                xQ9B.wxVkey = 1;
                var oR9B = _mz(z, 'g', ['externalClass', 7, 'src', 1], [], e, s, gg);
                _(xQ9B, oR9B);
            }
            oP9B.wxXCkey = 1;
            xQ9B.wxXCkey = 1;
            xQ9B.wxXCkey = 3;
            _(eN9B, bO9B);
            _(r, eN9B);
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
            var z = gz$gwx7_XC_59_6();
            var cT9B = _v();
            _(r, cT9B);
            if (_oz(z, 0, e, s, gg)) {
                cT9B.wxVkey = 1;
                var hU9B = _mz(
                    z,
                    'i',
                    ['overDialog', -1, 'bind:cancel', 1, 'bind:close', 1, 'bind:confirm', 2, 'cancelText', 3, 'confirmText', 4, 'contentClass', 5, 'wrapClass', 6],
                    [],
                    e,
                    s,
                    gg
                );
                _(cT9B, hU9B);
            }
            cT9B.wxXCkey = 1;
            cT9B.wxXCkey = 3;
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
            var z = gz$gwx7_XC_59_7();
            var cW9B = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var oX9B = _n('v');
            _rz(z, oX9B, 'class', 2, e, s, gg);
            var lY9B = _v();
            _(oX9B, lY9B);
            if (_oz(z, 3, e, s, gg)) {
                lY9B.wxVkey = 1;
            }
            var aZ9B = _v();
            _(oX9B, aZ9B);
            if (_oz(z, 4, e, s, gg)) {
                aZ9B.wxVkey = 1;
            }
            lY9B.wxXCkey = 1;
            aZ9B.wxXCkey = 1;
            _(cW9B, oX9B);
            _(r, cW9B);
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
            var z = gz$gwx7_XC_59_8();
            var e29B = _mz(z, 'p', ['overHeader', -1, 'slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var b39B = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var o49B = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 5], [], e, s, gg);
            var x59B = _v();
            _(o49B, x59B);
            if (_oz(z, 6, e, s, gg)) {
                x59B.wxVkey = 1;
                var o69B = _v();
                _(x59B, o69B);
                var f79B = function (h99B, c89B, o09B, gg) {
                    var oB0B = _v();
                    _(o09B, oB0B);
                    var lC0B = function (tE0B, aD0B, eF0B, gg) {
                        var oH0B = _mz(z, 'v', ['bind:tap', 13, 'class', 1, 'data-array', 2, 'data-type', 3], [], tE0B, aD0B, gg);
                        var oJ0B = _mz(z, 'm', ['disabled', 17, 'select', 1], [], tE0B, aD0B, gg);
                        _(oH0B, oJ0B);
                        var xI0B = _v();
                        _(oH0B, xI0B);
                        if (_oz(z, 19, tE0B, aD0B, gg)) {
                            xI0B.wxVkey = 1;
                        }
                        xI0B.wxXCkey = 1;
                        _(eF0B, oH0B);
                        return eF0B;
                    };
                    oB0B.wxXCkey = 4;
                    _2z(z, 11, lC0B, h99B, c89B, gg, oB0B, 'item', 'index', 'title');
                    return o09B;
                };
                o69B.wxXCkey = 4;
                _2z(z, 9, f79B, e, s, gg, o69B, 'titleItem', 'titleIndex', '*this');
            }
            var fK0B = _n('v');
            _rz(z, fK0B, 'class', 20, e, s, gg);
            var cL0B = _v();
            _(fK0B, cL0B);
            var hM0B = function (cO0B, oN0B, oP0B, gg) {
                var aR0B = _v();
                _(oP0B, aR0B);
                if (_oz(z, 23, cO0B, oN0B, gg)) {
                    aR0B.wxVkey = 1;
                }
                aR0B.wxXCkey = 1;
                return oP0B;
            };
            cL0B.wxXCkey = 2;
            _2z(z, 21, hM0B, e, s, gg, cL0B, 'item', 'index', 'title');
            var tS0B = _v();
            _(fK0B, tS0B);
            var eT0B = function (oV0B, bU0B, xW0B, gg) {
                var fY0B = _v();
                _(xW0B, fY0B);
                if (_oz(z, 26, oV0B, bU0B, gg)) {
                    fY0B.wxVkey = 1;
                }
                fY0B.wxXCkey = 1;
                return xW0B;
            };
            tS0B.wxXCkey = 2;
            _2z(z, 24, eT0B, e, s, gg, tS0B, 'item', 'index', 'title');
            _(o49B, fK0B);
            var cZ0B = _n('v');
            _rz(z, cZ0B, 'class', 27, e, s, gg);
            var h10B = _v();
            _(cZ0B, h10B);
            if (_oz(z, 28, e, s, gg)) {
                h10B.wxVkey = 1;
            }
            var o20B = _v();
            _(cZ0B, o20B);
            if (_oz(z, 29, e, s, gg)) {
                o20B.wxVkey = 1;
            }
            h10B.wxXCkey = 1;
            o20B.wxXCkey = 1;
            _(o49B, cZ0B);
            x59B.wxXCkey = 1;
            x59B.wxXCkey = 3;
            _(b39B, o49B);
            _(e29B, b39B);
            _(r, e29B);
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
            var z = gz$gwx7_XC_59_9();
            var o40B = _mz(z, 'p', ['overHeader', -1, 'slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var l50B = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var a60B = _v();
            _(l50B, a60B);
            if (_oz(z, 5, e, s, gg)) {
                a60B.wxVkey = 1;
                var e80B = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 6], [], e, s, gg);
                var b90B = _v();
                _(e80B, b90B);
                if (_oz(z, 7, e, s, gg)) {
                    b90B.wxVkey = 1;
                }
                var o00B = _v();
                _(e80B, o00B);
                if (_oz(z, 8, e, s, gg)) {
                    o00B.wxVkey = 1;
                    var xAAC = _n('v');
                    _rz(z, xAAC, 'class', 9, e, s, gg);
                    var oBAC = _mz(z, 'v', ['catch:tap', 10, 'class', 1, 'data-type', 2], [], e, s, gg);
                    var fCAC = _n('m');
                    _rz(z, fCAC, 'select', 13, e, s, gg);
                    _(oBAC, fCAC);
                    _(xAAC, oBAC);
                    var cDAC = _mz(z, 'v', ['catch:tap', 14, 'class', 1, 'data-type', 2], [], e, s, gg);
                    var hEAC = _n('m');
                    _rz(z, hEAC, 'select', 17, e, s, gg);
                    _(cDAC, hEAC);
                    _(xAAC, cDAC);
                    var oFAC = _mz(z, 'v', ['catch:tap', 18, 'class', 1, 'data-type', 2], [], e, s, gg);
                    var cGAC = _n('m');
                    _rz(z, cGAC, 'select', 21, e, s, gg);
                    _(oFAC, cGAC);
                    _(xAAC, oFAC);
                    _(o00B, xAAC);
                } else {
                    o00B.wxVkey = 2;
                }
                b90B.wxXCkey = 1;
                o00B.wxXCkey = 1;
                o00B.wxXCkey = 3;
                _(a60B, e80B);
            }
            var t70B = _v();
            _(l50B, t70B);
            if (_oz(z, 22, e, s, gg)) {
                t70B.wxVkey = 1;
                var oHAC = _n('v');
                _rz(z, oHAC, 'class', 23, e, s, gg);
                var lIAC = _mz(z, 'g3', ['bind:change', 24, 'customTextColor', 1, 'showText', 2, 'value', 3], [], e, s, gg);
                _(oHAC, lIAC);
                var aJAC = _mz(z, 'g3', ['bind:change', 28, 'customTextColor', 1, 'showText', 2, 'value', 3], [], e, s, gg);
                _(oHAC, aJAC);
                _(t70B, oHAC);
            }
            var tKAC = _n('t');
            _(l50B, tKAC);
            a60B.wxXCkey = 1;
            a60B.wxXCkey = 3;
            t70B.wxXCkey = 1;
            t70B.wxXCkey = 3;
            _(o40B, l50B);
            _(r, o40B);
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
        d_[x[9]]['goods-item'] = function (e, s, r, gg) {
            var z = gz$gwx7_XC_59_10();
            var b = x[9] + ':goods-item';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageToB/pages/orderManage/g/a.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[9]);
                return;
            }
            p_[b] = true;
            try {
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m9 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_59_10();
            var bMAC = _v();
            _(r, bMAC);
            if (_oz(z, 0, e, s, gg)) {
                bMAC.wxVkey = 1;
                var xOAC = _n('v');
                _rz(z, xOAC, 'class', 1, e, s, gg);
                var oPAC = _v();
                _(xOAC, oPAC);
                if (_oz(z, 2, e, s, gg)) {
                    oPAC.wxVkey = 1;
                } else {
                    oPAC.wxVkey = 2;
                    var cRAC = _n('v');
                    _rz(z, cRAC, 'class', 3, e, s, gg);
                    var hSAC = _v();
                    _(cRAC, hSAC);
                    if (_oz(z, 4, e, s, gg)) {
                        hSAC.wxVkey = 1;
                    } else {
                        hSAC.wxVkey = 2;
                        var oTAC = _v();
                        _(hSAC, oTAC);
                        if (_oz(z, 5, e, s, gg)) {
                            oTAC.wxVkey = 1;
                        }
                        oTAC.wxXCkey = 1;
                    }
                    hSAC.wxXCkey = 1;
                    _(oPAC, cRAC);
                    var cUAC = _mz(z, 'scroll-view', ['class', 6, 'scrollY', 1], [], e, s, gg);
                    var oVAC = _v();
                    _(cUAC, oVAC);
                    if (_oz(z, 8, e, s, gg)) {
                        oVAC.wxVkey = 1;
                        var lWAC = _mz(z, 's', ['bind:loadMore', 9, 'hasMore', 1, 'noMoreText', 2], [], e, s, gg);
                        var aXAC = _v();
                        _(lWAC, aXAC);
                        var tYAC = function (b1AC, eZAC, o2AC, gg) {
                            var o4AC = _mz(z, 'v', ['bindtap', 14, 'class', 1, 'data-item', 2], [], b1AC, eZAC, gg);
                            var f5AC = _v();
                            _(o4AC, f5AC);
                            var c6AC = _oz(z, 18, b1AC, eZAC, gg);
                            var h7AC = _gd(x[9], c6AC, e_, d_);
                            if (h7AC) {
                                var o8AC = _1z(z, 17, b1AC, eZAC, gg) || {};
                                var cur_globalf = gg.f;
                                f5AC.wxXCkey = 3;
                                h7AC(o8AC, o8AC, f5AC, gg);
                                gg.f = cur_globalf;
                            } else {
                                _w(c6AC, x[9], 1, 1661);
                            }
                            _(o2AC, o4AC);
                            return o2AC;
                        };
                        aXAC.wxXCkey = 2;
                        _2z(z, 12, tYAC, e, s, gg, aXAC, 'item', 'index', 'index');
                        _(oVAC, lWAC);
                    } else if (_oz(z, 19, e, s, gg)) {
                        oVAC.wxVkey = 2;
                    }
                    oVAC.wxXCkey = 1;
                    oVAC.wxXCkey = 3;
                    _(oPAC, cUAC);
                    var fQAC = _v();
                    _(oPAC, fQAC);
                    if (_oz(z, 20, e, s, gg)) {
                        fQAC.wxVkey = 1;
                    }
                    fQAC.wxXCkey = 1;
                }
                oPAC.wxXCkey = 1;
                oPAC.wxXCkey = 3;
                _(bMAC, xOAC);
            }
            var oNAC = _v();
            _(r, oNAC);
            if (_oz(z, 22, e, s, gg)) {
                oNAC.wxVkey = 1;
            }
            bMAC.wxXCkey = 1;
            bMAC.wxXCkey = 3;
            oNAC.wxXCkey = 1;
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
            var z = gz$gwx7_XC_59_11();
            var o0AC = _mz(z, 'p', ['overHeader', -1, 'slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var lABC = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var aBBC = _v();
            _(lABC, aBBC);
            if (_oz(z, 5, e, s, gg)) {
                aBBC.wxVkey = 1;
                var tCBC = _mz(z, 'j', ['externalClass', 6, 'mode', 1, 'src', 2], [], e, s, gg);
                _(aBBC, tCBC);
            }
            var eDBC = _n('t');
            _(lABC, eDBC);
            aBBC.wxXCkey = 1;
            aBBC.wxXCkey = 3;
            _(o0AC, lABC);
            _(r, o0AC);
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
            var z = gz$gwx7_XC_59_12();
            var oFBC = _v();
            _(r, oFBC);
            if (_oz(z, 0, e, s, gg)) {
                oFBC.wxVkey = 1;
                var xGBC = _mz(z, 'v', ['bind:tap', 1, 'class', 1], [], e, s, gg);
                var oHBC = _n('e');
                _rz(z, oHBC, 'bind:onImpr', 3, e, s, gg);
                _(xGBC, oHBC);
                _(oFBC, xGBC);
            }
            oFBC.wxXCkey = 1;
            oFBC.wxXCkey = 3;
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
        d_[x[12]]['check-ligistics-number'] = function (e, s, r, gg) {
            var z = gz$gwx7_XC_59_13();
            var b = x[12] + ':check-ligistics-number';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageToB/pages/orderManage/k/a.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[12]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _mz(z, 'v', ['bind:tap', 28, 'class', 1], [], e, s, gg);
                var xC = _mz(z, 'm', ['height', 30, 'select', 1, 'width', 2], [], e, s, gg);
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
        var m12 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_59_13();
            var cJBC = _mz(z, 'p', ['overHeader', -1, 'slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var hKBC = _v();
            _(cJBC, hKBC);
            if (_oz(z, 3, e, s, gg)) {
                hKBC.wxVkey = 1;
                var oLBC = _mz(z, 'v', ['class', 4, 'slot', 1], [], e, s, gg);
                var cMBC = _v();
                _(oLBC, cMBC);
                if (_oz(z, 6, e, s, gg)) {
                    cMBC.wxVkey = 1;
                }
                var aPBC = _mz(z, 'v', ['class', 7, 'style', 1], [], e, s, gg);
                var eRBC = _n('v');
                _rz(z, eRBC, 'class', 9, e, s, gg);
                var oTBC = _mz(z, 'v', ['catch:tap', 10, 'class', 1, 'data-type', 2], [], e, s, gg);
                var xUBC = _n('m');
                _rz(z, xUBC, 'select', 13, e, s, gg);
                _(oTBC, xUBC);
                _(eRBC, oTBC);
                var bSBC = _v();
                _(eRBC, bSBC);
                if (_oz(z, 14, e, s, gg)) {
                    bSBC.wxVkey = 1;
                    var oVBC = _mz(z, 'v', ['catch:tap', 15, 'class', 1, 'data-type', 2], [], e, s, gg);
                    var fWBC = _n('m');
                    _rz(z, fWBC, 'select', 18, e, s, gg);
                    _(oVBC, fWBC);
                    _(bSBC, oVBC);
                }
                bSBC.wxXCkey = 1;
                bSBC.wxXCkey = 3;
                _(aPBC, eRBC);
                var tQBC = _v();
                _(aPBC, tQBC);
                if (_oz(z, 19, e, s, gg)) {
                    tQBC.wxVkey = 1;
                }
                tQBC.wxXCkey = 1;
                _(oLBC, aPBC);
                var oNBC = _v();
                _(oLBC, oNBC);
                if (_oz(z, 20, e, s, gg)) {
                    oNBC.wxVkey = 1;
                }
                var lOBC = _v();
                _(oLBC, lOBC);
                if (_oz(z, 21, e, s, gg)) {
                    lOBC.wxVkey = 1;
                }
                var cXBC = _n('t');
                _rz(z, cXBC, 'bgColor', 22, e, s, gg);
                _(oLBC, cXBC);
                cMBC.wxXCkey = 1;
                oNBC.wxXCkey = 1;
                lOBC.wxXCkey = 1;
                _(hKBC, oLBC);
            } else {
                hKBC.wxVkey = 2;
                var hYBC = _mz(z, 'v', ['class', 23, 'slot', 1], [], e, s, gg);
                var oZBC = _v();
                _(hYBC, oZBC);
                if (_oz(z, 25, e, s, gg)) {
                    oZBC.wxVkey = 1;
                }
                var c1BC = _n('t');
                _rz(z, c1BC, 'bgColor', 26, e, s, gg);
                _(hYBC, c1BC);
                oZBC.wxXCkey = 1;
                _(hKBC, hYBC);
            }
            hKBC.wxXCkey = 1;
            hKBC.wxXCkey = 3;
            hKBC.wxXCkey = 3;
            _(r, cJBC);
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
        var m13 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_59_14();
            var l3BC = _mz(z, 'ef', ['bind:onValueChange', 0, 'value', 1], [], e, s, gg);
            _(r, l3BC);
            return r;
        };
        e_[x[13]] = {
            f: m13,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[14]] = {};
        var m14 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_59_15();
            var t5BC = _n('r');
            _rz(z, t5BC, 'style', 0, e, s, gg);
            var fACC = _mz(z, 'v', ['bind:touchend', 1, 'class', 1], [], e, s, gg);
            var oDCC = _mz(z, 'el', ['usePlace', -1, 'title', 3], [], e, s, gg);
            _(fACC, oDCC);
            var cBCC = _v();
            _(fACC, cBCC);
            if (_oz(z, 4, e, s, gg)) {
                cBCC.wxVkey = 1;
                var xMCC = _mz(z, 'v', ['bindtap', 5, 'class', 1], [], e, s, gg);
                var oNCC = _mz(z, 'h5', ['isActive', -1, 'content', 7, 'fontSize', 1, 'maxWidth', 2], [], e, s, gg);
                _(xMCC, oNCC);
                _(cBCC, xMCC);
                var fOCC = _mz(z, 'cs', ['collectionActivityNo', 10, 'publicNumber', 1, 'trackingData', 2], [], e, s, gg);
                _(cBCC, fOCC);
                var cECC = _v();
                _(cBCC, cECC);
                if (_oz(z, 13, e, s, gg)) {
                    cECC.wxVkey = 1;
                    var cPCC = _mz(z, 'v', ['bind:tap', 14, 'class', 1], [], e, s, gg);
                    var hQCC = _v();
                    _(cPCC, hQCC);
                    if (_oz(z, 16, e, s, gg)) {
                        hQCC.wxVkey = 1;
                    }
                    hQCC.wxXCkey = 1;
                    _(cECC, cPCC);
                }
                var oFCC = _v();
                _(cBCC, oFCC);
                if (_oz(z, 17, e, s, gg)) {
                    oFCC.wxVkey = 1;
                    var oRCC = _n('v');
                    _rz(z, oRCC, 'class', 18, e, s, gg);
                    var oTCC = _mz(z, 'v', ['bind:tap', 19, 'class', 1], [], e, s, gg);
                    var aVCC = _mz(z, 'j', ['externalClass', 21, 'src', 1], [], e, s, gg);
                    _(oTCC, aVCC);
                    var lUCC = _v();
                    _(oTCC, lUCC);
                    if (_oz(z, 23, e, s, gg)) {
                        lUCC.wxVkey = 1;
                        var tWCC = _n('e');
                        _rz(z, tWCC, 'bind:onImpr', 24, e, s, gg);
                        _(lUCC, tWCC);
                    }
                    lUCC.wxXCkey = 1;
                    lUCC.wxXCkey = 3;
                    _(oRCC, oTCC);
                    var cSCC = _v();
                    _(oRCC, cSCC);
                    if (_oz(z, 25, e, s, gg)) {
                        cSCC.wxVkey = 1;
                        var eXCC = _n('v');
                        _rz(z, eXCC, 'class', 26, e, s, gg);
                        var bYCC = _n('e');
                        _rz(z, bYCC, 'bind:onImpr', 27, e, s, gg);
                        _(eXCC, bYCC);
                        var oZCC = _mz(z, 'uv', ['bind:onChangeScore', 28, 'bind:onRefresh', 1, 'commentsCount', 2, 'groupBaseInfo', 3, 'trackingData', 4], [], e, s, gg);
                        _(eXCC, oZCC);
                        _(cSCC, eXCC);
                    }
                    cSCC.wxXCkey = 1;
                    cSCC.wxXCkey = 3;
                    _(oFCC, oRCC);
                }
                var lGCC = _v();
                _(cBCC, lGCC);
                if (_oz(z, 33, e, s, gg)) {
                    lGCC.wxVkey = 1;
                    var x1CC = _n('v');
                    _rz(z, x1CC, 'class', 34, e, s, gg);
                    var o2CC = _v();
                    _(x1CC, o2CC);
                    if (_oz(z, 35, e, s, gg)) {
                        o2CC.wxVkey = 1;
                    }
                    var f3CC = _v();
                    _(x1CC, f3CC);
                    if (_oz(z, 36, e, s, gg)) {
                        f3CC.wxVkey = 1;
                    }
                    o2CC.wxXCkey = 1;
                    f3CC.wxXCkey = 1;
                    _(lGCC, x1CC);
                }
                var aHCC = _v();
                _(cBCC, aHCC);
                if (_oz(z, 37, e, s, gg)) {
                    aHCC.wxVkey = 1;
                    var c4CC = _v();
                    _(aHCC, c4CC);
                    var h5CC = function (c7CC, o6CC, o8CC, gg) {
                        var a0CC = _mz(z, 'v', ['bind:tap', 40, 'class', 1, 'data-tab', 2], [], c7CC, o6CC, gg);
                        var tADC = _v();
                        _(a0CC, tADC);
                        if (_oz(z, 43, c7CC, o6CC, gg)) {
                            tADC.wxVkey = 1;
                        }
                        tADC.wxXCkey = 1;
                        _(o8CC, a0CC);
                        return o8CC;
                    };
                    c4CC.wxXCkey = 2;
                    _2z(z, 38, h5CC, e, s, gg, c4CC, 'item', 'index', 'index');
                }
                var tICC = _v();
                _(cBCC, tICC);
                if (_oz(z, 44, e, s, gg)) {
                    tICC.wxVkey = 1;
                }
                var eJCC = _v();
                _(cBCC, eJCC);
                if (_oz(z, 45, e, s, gg)) {
                    eJCC.wxVkey = 1;
                    var eBDC = _n('v');
                    _rz(z, eBDC, 'class', 46, e, s, gg);
                    var oDDC = _mz(z, 'v', ['bind:tap', 47, 'class', 1], [], e, s, gg);
                    var xEDC = _v();
                    _(oDDC, xEDC);
                    if (_oz(z, 49, e, s, gg)) {
                        xEDC.wxVkey = 1;
                    }
                    xEDC.wxXCkey = 1;
                    _(eBDC, oDDC);
                    var bCDC = _v();
                    _(eBDC, bCDC);
                    if (_oz(z, 50, e, s, gg)) {
                        bCDC.wxVkey = 1;
                        var oFDC = _v();
                        _(bCDC, oFDC);
                        if (_oz(z, 51, e, s, gg)) {
                            oFDC.wxVkey = 1;
                        }
                        oFDC.wxXCkey = 1;
                    }
                    bCDC.wxXCkey = 1;
                    _(eJCC, eBDC);
                }
                var bKCC = _v();
                _(cBCC, bKCC);
                if (_oz(z, 52, e, s, gg)) {
                    bKCC.wxVkey = 1;
                    var fGDC = _mz(
                        z,
                        'ur',
                        ['activityNo', 53, 'bind:confirm', 1, 'id', 2, 'isShareHelpSell', 3, 'isSiteCommission', 4, 'selectActivity', 5, 'selectExpress', 6, 'trackingData', 7],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(bKCC, fGDC);
                }
                var cHDC = _mz(z, 'by', ['bind:onSearch', 61, 'inputClass', 1, 'searchAreaClass', 2, 'searchClass', 3, 'searchValue', 4], [], e, s, gg);
                var hIDC = _mz(z, 'v', ['bindtap', 66, 'class', 1], [], e, s, gg);
                var oJDC = _v();
                _(hIDC, oJDC);
                if (_oz(z, 68, e, s, gg)) {
                    oJDC.wxVkey = 1;
                    var cKDC = _mz(z, 'bq', ['arrowClass', 69, 'bind:close', 1, 'popoverClass', 2], [], e, s, gg);
                    _(oJDC, cKDC);
                }
                oJDC.wxXCkey = 1;
                oJDC.wxXCkey = 3;
                _(cHDC, hIDC);
                _(cBCC, cHDC);
                var oLDC = _mz(
                    z,
                    'bz',
                    [
                        'canToShipSort',
                        -1,
                        'activityNo',
                        72,
                        'bind:onSetCurrentTab',
                        1,
                        'bind:onTabChange',
                        2,
                        'canAfterSales',
                        3,
                        'currentTab',
                        4,
                        'id',
                        5,
                        'isJoinOrderRecordExist',
                        6,
                        'subActivityType',
                        7
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(cBCC, oLDC);
                var lMDC = _n('v');
                _rz(z, lMDC, 'class', 80, e, s, gg);
                var aNDC = _v();
                _(lMDC, aNDC);
                if (_oz(z, 81, e, s, gg)) {
                    aNDC.wxVkey = 1;
                    var ePDC = _mz(z, 'uu', ['bind:onCloseToShip', 82, 'bind:onDeal72ToShip', 1, 'currentTab', 2, 'toShipRemindCount', 3, 'trackingData', 4], [], e, s, gg);
                    _(aNDC, ePDC);
                }
                var tODC = _v();
                _(lMDC, tODC);
                if (_oz(z, 87, e, s, gg)) {
                    tODC.wxVkey = 1;
                }
                var bQDC = _n('v');
                _rz(z, bQDC, 'class', 88, e, s, gg);
                var oRDC = _v();
                _(bQDC, oRDC);
                if (_oz(z, 89, e, s, gg)) {
                    oRDC.wxVkey = 1;
                    var oTDC = _mz(z, 's', ['bind:loadMore', 90, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                    var fUDC = _v();
                    _(oTDC, fUDC);
                    var cVDC = function (oXDC, hWDC, cYDC, gg) {
                        var l1DC = _mz(
                            z,
                            'ts',
                            [
                                'activityNo',
                                98,
                                'bind:updateListItem',
                                1,
                                'bind:updateListItemWithData',
                                2,
                                'ignoreEmoji',
                                3,
                                'index',
                                4,
                                'isSiteCommission',
                                5,
                                'item',
                                6,
                                'itemWrapClass',
                                7,
                                'trackingData',
                                8
                            ],
                            [],
                            oXDC,
                            hWDC,
                            gg
                        );
                        _(cYDC, l1DC);
                        return cYDC;
                    };
                    fUDC.wxXCkey = 4;
                    _2z(z, 96, cVDC, e, s, gg, fUDC, 'item', 'index', 'parentOrderSn');
                    _(oRDC, oTDC);
                }
                var xSDC = _v();
                _(bQDC, xSDC);
                if (_oz(z, 107, e, s, gg)) {
                    xSDC.wxVkey = 1;
                    var a2DC = _mz(z, 'bw', ['hintText', 108, 'type', 1], [], e, s, gg);
                    _(xSDC, a2DC);
                }
                oRDC.wxXCkey = 1;
                oRDC.wxXCkey = 3;
                xSDC.wxXCkey = 1;
                xSDC.wxXCkey = 3;
                _(lMDC, bQDC);
                aNDC.wxXCkey = 1;
                aNDC.wxXCkey = 3;
                tODC.wxXCkey = 1;
                _(cBCC, lMDC);
                var oLCC = _v();
                _(cBCC, oLCC);
                if (_oz(z, 110, e, s, gg)) {
                    oLCC.wxVkey = 1;
                    var t3DC = _mz(
                        z,
                        'uq',
                        [
                            'bind:refreshList',
                            111,
                            'collectionActivityNo',
                            1,
                            'currentTab',
                            2,
                            'expressList',
                            3,
                            'groupBaseInfo',
                            4,
                            'id',
                            5,
                            'isAcgActivity',
                            6,
                            'isCommunity',
                            7,
                            'isDistributionFreePricing',
                            8,
                            'isGroupAdmin',
                            9,
                            'isHelpDistributionActivity',
                            10,
                            'isJoinOrderRecordExist',
                            11,
                            'isLocalLife',
                            12,
                            'isSiteCommission',
                            13,
                            'searchValue',
                            14,
                            'selectActivity',
                            15,
                            'selectExpress',
                            16,
                            'skuIdList',
                            17,
                            'skuNameList',
                            18
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(oLCC, t3DC);
                }
                cECC.wxXCkey = 1;
                oFCC.wxXCkey = 1;
                oFCC.wxXCkey = 3;
                lGCC.wxXCkey = 1;
                aHCC.wxXCkey = 1;
                tICC.wxXCkey = 1;
                eJCC.wxXCkey = 1;
                bKCC.wxXCkey = 1;
                bKCC.wxXCkey = 3;
                oLCC.wxXCkey = 1;
                oLCC.wxXCkey = 3;
            }
            var hCCC = _v();
            _(fACC, hCCC);
            if (_oz(z, 130, e, s, gg)) {
                hCCC.wxVkey = 1;
                var e4DC = _mz(z, 'bw', ['content', 131, 'title', 1, 'type', 2], [], e, s, gg);
                _(hCCC, e4DC);
            }
            cBCC.wxXCkey = 1;
            cBCC.wxXCkey = 3;
            hCCC.wxXCkey = 1;
            hCCC.wxXCkey = 3;
            _(t5BC, fACC);
            var e6BC = _v();
            _(t5BC, e6BC);
            if (_oz(z, 134, e, s, gg)) {
                e6BC.wxVkey = 1;
                var b5DC = _mz(
                    z,
                    'us',
                    ['activityNo', 135, 'bind:changeActivityNo', 1, 'bind:close', 2, 'helpSellActivityList', 3, 'selectActivity', 4, 'show', 5, 'trackingData', 6],
                    [],
                    e,
                    s,
                    gg
                );
                _(e6BC, b5DC);
            }
            var b7BC = _v();
            _(t5BC, b7BC);
            if (_oz(z, 142, e, s, gg)) {
                b7BC.wxVkey = 1;
                var o6DC = _mz(z, 'ut', ['activityNo', 143, 'bind:change', 1, 'bind:close', 2, 'selectAddress', 3, 'show', 4], [], e, s, gg);
                _(b7BC, o6DC);
            }
            var o8BC = _v();
            _(t5BC, o8BC);
            if (_oz(z, 148, e, s, gg)) {
                o8BC.wxVkey = 1;
                var x7DC = _mz(
                    z,
                    'uo',
                    [
                        'activityNo',
                        149,
                        'bind:change',
                        1,
                        'bind:close',
                        2,
                        'expressList',
                        3,
                        'helpSellActivityNo',
                        4,
                        'helpSellUserNo',
                        5,
                        'id',
                        6,
                        'isCommunity',
                        7,
                        'selectExpress',
                        8,
                        'show',
                        9
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(o8BC, x7DC);
            }
            var x9BC = _v();
            _(t5BC, x9BC);
            if (_oz(z, 159, e, s, gg)) {
                x9BC.wxVkey = 1;
                var o8DC = _mz(z, 'cs', ['collectionActivityNo', 160, 'publicNumber', 1, 'userNo', 2], [], e, s, gg);
                _(x9BC, o8DC);
            }
            var f9DC = _n('an');
            _rz(z, f9DC, 'id', 163, e, s, gg);
            _(t5BC, f9DC);
            var o0BC = _v();
            _(t5BC, o0BC);
            if (_oz(z, 164, e, s, gg)) {
                o0BC.wxVkey = 1;
                var c0DC = _mz(z, 'i', ['overDialog', -1, 'showTipsDataModal', -1, 'bind:confirm', 165, 'confirmText', 1, 'title', 2], [], e, s, gg);
                var hAEC = _v();
                _(c0DC, hAEC);
                if (_oz(z, 168, e, s, gg)) {
                    hAEC.wxVkey = 1;
                }
                hAEC.wxXCkey = 1;
                _(o0BC, c0DC);
            }
            e6BC.wxXCkey = 1;
            e6BC.wxXCkey = 3;
            b7BC.wxXCkey = 1;
            b7BC.wxXCkey = 3;
            o8BC.wxXCkey = 1;
            o8BC.wxXCkey = 3;
            x9BC.wxXCkey = 1;
            x9BC.wxXCkey = 3;
            o0BC.wxXCkey = 1;
            o0BC.wxXCkey = 3;
            _(r, t5BC);
            return r;
        };
        e_[x[14]] = {
            f: m14,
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
                g = '$gwx7_XC_59';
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
    $gwx7_XC_59();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/$/ch.wxml'] = [$gwx7_XC_59, './packageToB/$/ch.wxml'];
} else {
    __wxAppCode__['packageToB/$/ch.wxml'] = $gwx7_XC_59('./packageToB/$/ch.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/$/d2.wxml'] = [$gwx7_XC_59, './packageToB/$/d2.wxml'];
} else {
    __wxAppCode__['packageToB/$/d2.wxml'] = $gwx7_XC_59('./packageToB/$/d2.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/$/nl.wxml'] = [$gwx7_XC_59, './packageToB/$/nl.wxml'];
} else {
    __wxAppCode__['packageToB/$/nl.wxml'] = $gwx7_XC_59('./packageToB/$/nl.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/orderManage/b/a.wxml'] = [$gwx7_XC_59, './packageToB/pages/orderManage/b/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/orderManage/b/a.wxml'] = $gwx7_XC_59('./packageToB/pages/orderManage/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/orderManage/b/b/a.wxml'] = [$gwx7_XC_59, './packageToB/pages/orderManage/b/b/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/orderManage/b/b/a.wxml'] = $gwx7_XC_59('./packageToB/pages/orderManage/b/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/orderManage/b/c/a.wxml'] = [$gwx7_XC_59, './packageToB/pages/orderManage/b/c/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/orderManage/b/c/a.wxml'] = $gwx7_XC_59('./packageToB/pages/orderManage/b/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/orderManage/d/a.wxml'] = [$gwx7_XC_59, './packageToB/pages/orderManage/d/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/orderManage/d/a.wxml'] = $gwx7_XC_59('./packageToB/pages/orderManage/d/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/orderManage/e/a.wxml'] = [$gwx7_XC_59, './packageToB/pages/orderManage/e/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/orderManage/e/a.wxml'] = $gwx7_XC_59('./packageToB/pages/orderManage/e/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/orderManage/f/c.wxml'] = [$gwx7_XC_59, './packageToB/pages/orderManage/f/c.wxml'];
} else {
    __wxAppCode__['packageToB/pages/orderManage/f/c.wxml'] = $gwx7_XC_59('./packageToB/pages/orderManage/f/c.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/orderManage/g/a.wxml'] = [$gwx7_XC_59, './packageToB/pages/orderManage/g/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/orderManage/g/a.wxml'] = $gwx7_XC_59('./packageToB/pages/orderManage/g/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/orderManage/i/a.wxml'] = [$gwx7_XC_59, './packageToB/pages/orderManage/i/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/orderManage/i/a.wxml'] = $gwx7_XC_59('./packageToB/pages/orderManage/i/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/orderManage/j/a.wxml'] = [$gwx7_XC_59, './packageToB/pages/orderManage/j/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/orderManage/j/a.wxml'] = $gwx7_XC_59('./packageToB/pages/orderManage/j/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/orderManage/k/a.wxml'] = [$gwx7_XC_59, './packageToB/pages/orderManage/k/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/orderManage/k/a.wxml'] = $gwx7_XC_59('./packageToB/pages/orderManage/k/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/orderManage/l/a.wxml'] = [$gwx7_XC_59, './packageToB/pages/orderManage/l/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/orderManage/l/a.wxml'] = $gwx7_XC_59('./packageToB/pages/orderManage/l/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/orderManage/orderManage.wxml'] = [$gwx7_XC_59, './packageToB/pages/orderManage/orderManage.wxml'];
} else {
    __wxAppCode__['packageToB/pages/orderManage/orderManage.wxml'] = $gwx7_XC_59('./packageToB/pages/orderManage/orderManage.wxml');
}
__wxRoute = 'packageToB/$/ch';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/$/ch.js';
define(
    'packageToB/$/ch.js',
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
            d: {},
            p: {
                options: [4, []],
                tips: [4, []]
            },
            observers: {},
            lifetimes: {},
            m: {
                nh: function (t) {
                    this.t('chooseChange', {
                        idx: t.currentTarget.dataset.idx,
                        formId: t.detail.formId
                    });
                },
                cancel: function () {
                    this.t('cancel');
                },
                doNothing() {}
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/$/ch.js'
    }
);
require('./packageToB/$/ch.js');
__wxRoute = 'packageToB/$/d2';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/$/d2.js';
define(
    'packageToB/$/d2.js',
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
                type: [0, '']
            },
            d: {},
            lifetimes: {},
            m: {
                handleComplete() {
                    this.t('complete');
                },
                goPurchaseList() {
                    this.t('goPurchaseList');
                },
                goHasPurchaseList() {
                    this.t('goHasPurchaseList');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/$/d2.js'
    }
);
require('./packageToB/$/d2.js');
__wxRoute = 'packageToB/$/nl';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/$/nl.js';
define(
    'packageToB/$/nl.js',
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
        var a = require('../../c');
        var s = require('../c');
        var i = {
            id: a.cE.GROUP_BUY,
            title: '拼团',
            isGroupBuy: true,
            subTabList: [
                {
                    subId: a.cE.GROUP_BUY_ONGOING,
                    id: a.cE.GROUP_BUY,
                    title: '拼团中',
                    count: 0,
                    isGroupBuy: true,
                    fetchParams: {
                        groupStatus: a.ds.ONGOING
                    }
                },
                {
                    subId: a.cE.GROUP_BUY_SUCCESS,
                    id: a.cE.GROUP_BUY,
                    title: '拼团成功',
                    count: 0,
                    isGroupBuy: true,
                    fetchParams: {
                        groupStatus: a.ds.COMPLETED
                    }
                },
                {
                    subId: a.cE.GROUP_BUY_FAIL,
                    id: a.cE.GROUP_BUY,
                    title: '拼团失败',
                    count: 0,
                    isGroupBuy: true,
                    fetchParams: {
                        groupStatus: a.ds.EXPIRED
                    }
                }
            ]
        };
        var r = {
            id: a.cE.ACG_UNPAY,
            title: '未支付',
            subTabList: [
                {
                    subId: a.cE.PART_SHIP,
                    id: a.cE.ACG_UNPAY,
                    title: '全部',
                    fetchParams: {
                        acgOrderPayStatus: 0
                    }
                },
                {
                    subId: a.cE.ACG_ORDER_PAYMENT_PROOF_1,
                    id: a.cE.ACG_UNPAY,
                    title: '已上传支付凭证',
                    fetchParams: {
                        acgOrderPayStatus: 0,
                        acgOrderPaymentProof: 1
                    }
                },
                {
                    subId: a.cE.ACG_ORDER_PAYMENT_PROOF_0,
                    id: a.cE.ACG_UNPAY,
                    title: '未上传支付凭证',
                    showShipTips: true,
                    fetchParams: {
                        acgOrderPayStatus: 0,
                        acgOrderPaymentProof: 0
                    }
                }
            ]
        };
        (0, a.p)({
            b: [a.Z],
            p: {
                isJoinOrderRecordExist: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this.oB();
                        }
                    }
                ],
                subActivityType: [
                    1,
                    void 0,
                    function (t) {
                        if (9 === t) {
                            this.oA(t);
                        }
                    }
                ],
                activityNo: String,
                canAfterSales: [2, true],
                showCount: [2, true],
                currentTab: [3, {}],
                canToShipSort: [2, false]
            },
            d: {
                ORDER_TAB_MAP: a.cE,
                orderTabList: [],
                afterSalesTotalCount: 0
            },
            hasInitGroupBuy: false,
            lifetimes: {
                attached() {
                    var { subActivityType: t } = this;
                    this.oA(t);
                }
            },
            m: {
                oA(t) {
                    var { canToShipSort: s } = this;
                    var i = [];
                    if (9 === t) {
                        a.dt.forEach((t) => {
                            if (t.id === a.cE.ALL) {
                                i.push(t);
                                i.push(r);
                            } else {
                                if (t.id !== a.cE.VERIFICATION) {
                                    i.push(t);
                                }
                            }
                        });
                    } else {
                        i = [...a.dt];
                    }
                    if (s) {
                        i.forEach((t) => {
                            if (t.id === a.cE.LOGISTICS) {
                                t.subTabList.forEach((t) => {
                                    if (t.subId === a.cE.TO_SHIP) {
                                        Object.assign(t, {
                                            canSort: true
                                        });
                                    }
                                });
                            }
                        });
                    }
                    this.s({
                        orderTabList: i
                    });
                    this.nF();
                },
                oB() {
                    if (!this.hasInitGroupBuy) {
                        this.hasInitGroupBuy = true;
                        var { orderTabList: t } = this;
                        t.splice(1, 0, i);
                        this.s({
                            orderTabList: t
                        });
                    }
                },
                nG() {
                    var t;
                    var { activityNo: s, subActivityType: i } = this;
                    this.$click({
                        page_el_sn: a.cL[a.cE.AFTER_SALES_LIST]
                    });
                    null === (t = this.$currentPage) ||
                        void 0 === t ||
                        t.$addNextShowCallback(() => {
                            this.nF();
                        });
                    (0, a.O)({
                        url: a.L.afterSalesList,
                        params: {
                            activity_no: s,
                            sub_activity_type: i
                        }
                    });
                },
                handleTapTab(t) {
                    var { currentTab: s } = this;
                    var { tab: i } = (0, a.g)(t);
                    var r = {};
                    Object.assign(r, i);
                    this.$click({
                        page_el_sn: a.cL[i.id]
                    });
                    if (r.id !== a.cE.AFTER_SALES) {
                        if (s.id !== r.id) {
                            i.subTabList && i.subTabList.length > 0 && (r = i.subTabList[0]),
                                this.t('onTabChange', {
                                    tab: r
                                });
                        }
                    } else {
                        this.nG();
                    }
                },
                handleTapSubTab: (0, a.bX)(function (t) {
                    var { currentTab: s } = this;
                    var { subTab: i } = (0, a.g)(t);
                    if (i.subId !== s.subId || i.canSort) {
                        this.$click({
                            page_el_sn: a.cL[i.subId]
                        });
                        var r = false;
                        var e = false;
                        if (i.subId === s.subId && i.canSort) {
                            e = !(0, a.k)(i, 'fetchParams.sortOrder');
                            r = true;
                            (0, a.c5)(i, 'fetchParams.sortOrder', e);
                            this._updateSubTab(i);
                            this.$showToast({
                                title: '按时间' + (e ? '从近到远' : '从远到近') + '排序',
                                mask: true
                            });
                        }
                        this.t('onTabChange', {
                            tab: i,
                            hasToast: r
                        });
                    }
                }, 800),
                _updateSubTab(a) {
                    var { orderTabList: s } = this;
                    var i = s.map((s) => (s.id === a.id && (s.subTabList = (s.subTabList || []).map((s) => (s.subId === a.subId && (s = t(t({}, s), a)), s))), s));
                    this.s({
                        orderTabList: i
                    });
                },
                _setTabCount(t, a) {
                    var { orderTabList: s } = this;
                    s.forEach((s) => {
                        s.subTabList.forEach((s) => {
                            if (s.subId === t) {
                                s.count = a;
                            }
                        });
                    });
                    this.s({
                        orderTabList: s
                    });
                },
                nF: (0, a._)(function () {
                    var that = this;
                    var { activityNo: r, canAfterSales: e } = that;
                    if (e) {
                        return (0, a.f)(
                            that
                                .$baseRequest(
                                    t(
                                        t({}, r ? s.q : a.cT),
                                        {},
                                        {
                                            noErrorToast: true,
                                            data: {
                                                pageSize: 1,
                                                pageNumber: 1,
                                                onlyRedDot: true,
                                                activityNo: r || null,
                                                queryRole: 4,
                                                applyTimeDescend: false
                                            }
                                        }
                                    )
                                )
                                .catch(a.e),
                            function (t) {
                                if (null == t ? void 0 : t.result) {
                                    that.s({
                                        afterSalesTotalCount: t.result.total || 0
                                    });
                                }
                            }
                        );
                    }
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/$/nl.js'
    }
);
require('./packageToB/$/nl.js');
__wxRoute = 'packageToB/pages/orderManage/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/orderManage/b/a.js';
define(
    'packageToB/pages/orderManage/b/a.js',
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
        var s = require('../../../c');
        var o = require('../../../$/f2');
        var r = s.cl.bottomBar;
        var a = e(e(e(e({}, i.bE.express, '发货通知(快递)'), i.bE.mention, '提货通知(顾客自提)'), i.bE.noLogistics, '发货通知(无需物流)'), i.bE.local, '发货通知(同城配送)');
        (0, i.p)({
            p: {
                collectionActivityNo: [0, ''],
                expressList: [
                    4,
                    [],
                    function (t) {
                        this.Wn(t);
                    }
                ],
                isGroupAdmin: Boolean,
                isCommunity: Boolean,
                isLocalLife: Boolean,
                groupBaseInfo: [
                    3,
                    {},
                    function (t) {
                        if (t) {
                            this.Wo(t);
                        }
                    }
                ],
                isSiteCommission: Boolean,
                isJoinOrderRecordExist: Boolean,
                selectActivity: Object,
                selectExpress: Object,
                skuIdList: Array,
                skuNameList: Array,
                currentTab: Object,
                searchValue: String,
                isHelpDistributionActivity: Boolean,
                isDistributionFreePricing: Boolean,
                isAcgActivity: Boolean
            },
            d: {
                trackingData: s.cl,
                noteList: [],
                showNoteList: false,
                isMention: false,
                isLogistics: false,
                isLocalExpress: false,
                isNoLogistics: false,
                showSupplyPurchaseRedPoint: false,
                uploadShipStatus: s.cm.SUCCESS,
                uploadShipTipsVisible: true,
                UPLOAD_SHIP_STATUS_MAP: s.cm,
                orderExportFilterCondition: {
                    startDate: (0, s.cn)(),
                    endDate: new Date().getTime() + 86400000,
                    isSelectAllDate: true
                },
                exportTableTipsVisible: true,
                exportOrderTableInfo: {
                    status: o.E.NONE,
                    url: '',
                    previewType: s.co.ONLINE
                },
                postData: {},
                EXPORT_ORDER_TABLE_STATUS: o.E,
                PREVIEW_EXPORT_ORDER_TABLE_TYPE: s.co,
                emailFileType: s.aD.ORDER,
                emailDialogVisible: false,
                exportToEmailOptions: {
                    visible: false,
                    options: []
                },
                otherSendOutInfo: {
                    url: '',
                    pwd: ''
                },
                copyShareDialogVisible: false,
                purchasePanelVisible: false,
                isDeal72ToShipOrder: false,
                hasPassword: false,
                pushSuccessDialogVisible: false,
                showOrderManageMergeOrderEnrtyNew: false
            },
            checkAbnormalToken: null,
            pollingUploadShipStatusLock: false,
            lifetimes: {
                ready() {
                    this.WB();
                    this.W3();
                }
            },
            m: {
                Wn(t) {
                    var e = t.map((t) => a[t.expressType]);
                    this.s({
                        noteList: e,
                        isMention: !!t.find((t) => t.expressType === i.bE.mention),
                        isLogistics: !!t.find((t) => t.expressType === i.bE.express),
                        isLocalExpress: !!t.find((t) => t.expressType === i.bE.local),
                        isNoLogistics: !!t.find((t) => t.expressType === i.bE.noLogistics)
                    });
                },
                Wo: (0, i._)(function (t) {
                    var that = this;
                    var { activityType: s } = t || {};
                    if (s !== i.cm.DISTRIBUTION_HELPER) {
                        return (0, i.f)(that.Wp(), function (t) {
                            if ((0, i.k)(t, 'result.canUsePurchase') && (0, i.k)(t, 'result.canPushOrder')) {
                                that.s({
                                    showPurchaseEntry: true
                                });
                            }
                        });
                    }
                }),
                Wp() {
                    var { collectionActivityNo: e } = this;
                    return this.$baseRequest(
                        t(
                            t({}, s.cp),
                            {},
                            {
                                data: {
                                    activityNo: e
                                }
                            }
                        )
                    )
                        .then((t) => t)
                        .catch(() => {});
                },
                Wq() {
                    this.$impr({
                        page_el_sn: r.purchaseEntryBtn
                    });
                },
                Wr() {
                    this.$click({
                        page_el_sn: r.purchaseEntryBtn
                    });
                    this.s({
                        purchasePanelVisible: !this.purchasePanelVisible
                    });
                },
                Ws() {
                    if (this.$getCurrentProxyUserNo()) {
                        this.$showToast({
                            title: '批量退款仅限团长本人操作'
                        });
                    } else {
                        var { collectionActivityNo: t } = this;
                        (0, i.O)({
                            url: i.L.orderBatchRefund,
                            params: {
                                activity_no: t
                            }
                        });
                    }
                },
                goPurchase() {
                    this.$click({
                        page_el_sn: r.purchaseEntryBtn
                    });
                    var { collectionActivityNo: t } = this;
                    (0, i.O)({
                        url: i.L.purchaseManage,
                        params: {
                            activity_no: t
                        }
                    });
                    this.$addNextShowCallback(() => {
                        this.Wt();
                    });
                },
                Wt: (0, i._)(function () {
                    var that = this;
                    var { collectionActivityNo: o } = that;
                    return (0, i.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, s.cr),
                                    {},
                                    {
                                        data: {
                                            activityNo: o,
                                            redPointType: [2]
                                        }
                                    }
                                )
                            )
                            .catch(() => {}),
                        function (t) {
                            if (t && t.result) {
                                var { activityHasNotPurchase: i } = t.result;
                                that.s({
                                    showSupplyPurchaseRedPoint: !!i
                                });
                            }
                        }
                    );
                }),
                Wu() {
                    this.$click({
                        page_el_sn: r.sendNoteBtn
                    });
                    var { expressList: t = [], isSiteCommission: e } = this;
                    if (e) this.Wy(i.bE.mention);
                    else if (t.length > 1) {
                        this.s({
                            showNoteList: true
                        });
                    } else {
                        var s = t[0];
                        if (s) {
                            this.Wy(s.expressType);
                        }
                    }
                },
                Wv() {
                    this.$click({
                        page_el_sn: r.batchOrderBtn
                    });
                    this.s({
                        shipOrderVisible: true
                    });
                },
                Ww() {
                    this.s({
                        shipOrderVisible: false,
                        isDeal72ToShipOrder: false
                    });
                },
                handleDeal72ToShip() {
                    this.s({
                        isDeal72ToShipOrder: true,
                        shipOrderVisible: true
                    });
                },
                Wx(t) {
                    var { idx: e } = t.detail;
                    var { expressList: i } = this;
                    var s = i[e];
                    s ? this.Wy(s.expressType) : this.Wz();
                },
                Wy(t) {
                    var { isSiteCommission: e, collectionActivityNo: s, isCommunity: o } = this;
                    (0, i.O)({
                        url: i.L.informNotice,
                        params: {
                            collection_activity_no: s,
                            express_type: t,
                            is_site_commission: e ? 1 : '',
                            is_community: o ? 1 : ''
                        }
                    });
                },
                Wz() {
                    this.s({
                        showNoteList: false
                    });
                },
                WA() {
                    this.$click({
                        page_el_sn: r.verifyBtn
                    });
                    if ((0, i.dr)('goods_verification')) {
                        if (this.isGroupAdmin) {
                            (0, i.h)({
                                title: '团管理员暂无核销权限'
                            });
                        } else {
                            var { isMention: t, groupBaseInfo: e = {}, isSiteCommission: s, collectionActivityNo: o, isJoinOrderRecordExist: a } = this;
                            var n = e.activityType;
                            (0, i.O)({
                                url: i.L.orderManagerBySearch,
                                params: {
                                    collection_no: o,
                                    activity_type: n,
                                    is_mention: t ? '1' : '',
                                    is_site_commission: s ? '1' : '',
                                    has_group_order: a ? '1' : ''
                                }
                            });
                        }
                    }
                },
                WB() {
                    var { isSiteCommission: t } = this;
                    this.getUploadLogistics();
                    t || this.getExportOrderTableInfo();
                },
                WC: (0, i.t)(function () {
                    this.getUploadLogistics({
                        needToast: true,
                        needUpdateList: true
                    });
                }),
                getUploadLogistics: (0, i._)(function (e) {
                    var that = this;
                    var { needToast: r = false, needUpdateList: a = false } = e || {};
                    var { collectionActivityNo: n } = that;
                    return (0, i.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, s.ct),
                                    {},
                                    {
                                        data: {
                                            activityNo: n
                                        }
                                    }
                                )
                            )
                            .catch((t) => t),
                        function (t) {
                            var { result: e = {}, errorMsg: n = '' } = t;
                            if (r) {
                                var c = '';
                                n ? (c = n) : e && (c = (0, s.cs)(e.status));
                                if (c) {
                                    (0, i.h)({
                                        title: c
                                    });
                                }
                            }
                            e
                                ? (a && e.status === s.cm.SUCCESS && that.t('refreshList'),
                                  that.s({
                                      uploadShipStatus: e.status
                                  }))
                                : that.s({
                                      uploadShipStatus: s.cm.FAIL
                                  });
                        }
                    );
                }),
                WD() {
                    this.s({
                        uploadShipTipsVisible: false
                    });
                },
                WE: (0, i.t)(function () {
                    this.getExportOrderTableInfo({
                        noErrorToast: false
                    });
                }),
                getExportOrderTableInfo: (0, i._)(function (e) {
                    var that = this;
                    var { noErrorToast: a = true } = e || {};
                    var { collectionActivityNo: n } = that;
                    return (0, i.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, s.cv),
                                    {},
                                    {
                                        noErrorToast: a,
                                        data: {
                                            activityNo: n
                                        }
                                    }
                                )
                            )
                            .catch(() => {}),
                        function (t) {
                            if (t && t.success) {
                                var e;
                                var { result: n } = t;
                                e = n
                                    ? {
                                          status: n.status,
                                          previewType: n.previewType,
                                          url: n.url
                                      }
                                    : {
                                          status: o.E.NONE,
                                          url: ''
                                      };
                                that.s({
                                    exportOrderTableInfo: e
                                });
                                if (false === a) {
                                    var c = (0, s.cu)(n.status, n.previewType);
                                    if (c) {
                                        (0, i.h)({
                                            title: c
                                        });
                                    }
                                }
                            } else {
                                that.s({
                                    exportOrderTableInfo: {
                                        status: o.E.NONE
                                    }
                                });
                            }
                        }
                    );
                }),
                WF() {
                    this.s({
                        exportTableTipsVisible: false
                    });
                },
                WG() {
                    var { exportOrderTableInfo: t } = this;
                    s.cq.call(this, t.previewType, t.url);
                    this.WF();
                },
                WH: (0, i._)(function (t) {
                    var that = this;
                    var { uploadShipStatus: o } = that;
                    if (o !== s.cm.ONGOING) {
                        var { checkAbnormalToken: r } = t.detail;
                        that.checkAbnormalToken = r;
                        that.Ww();
                        return (0, i.f)(
                            that.WJ().catch(() => {}),
                            function (t) {
                                if (t) {
                                    that.WI(t);
                                }
                            }
                        );
                    }
                }),
                WI: (0, i._)(function (t) {
                    var that = this;
                    that.pollingUploadShipStatusLock = true;
                    return (0, i.f)(
                        that.WK(t).catch(() => {}),
                        function (t) {
                            var o = (0, i._)(function (r) {
                                var a;
                                var n;
                                if (void 0 === r) {
                                    r = '';
                                }
                                var c = new Promise((t) => {
                                    setTimeout(() => {
                                        that.pollingUploadShipStatusLock = false;
                                        t({
                                            status: s.cm.ONGOING,
                                            title: '正在上传运单号，成功后顾客将在微信收到发货通知'
                                        });
                                    }, 30000);
                                });
                                var l = new Promise((i, s) => {
                                    that.WL(t, r)
                                        .then((t) => i(t))
                                        .catch((t) => s(t));
                                });
                                (0, i.i)({
                                    mask: true,
                                    title: '正在导入'
                                });
                                return (0, i.f)(
                                    Promise.race([l, c]).catch((t) => t),
                                    function (t) {
                                        var r = false;
                                        t = t || {};
                                        (0, i.j)();
                                        if (null == t ? void 0 : t.abnormalToken) {
                                            that.$showModal({
                                                content:
                                                    '您上传的物流单号含字母和数字之外的字符，可能导致物流轨迹查询失败，请检查~\n若您希望继续上传，可以取消勾选【校验物流单号】后再次上传',
                                                showCancel: false,
                                                confirmText: '知道了'
                                            });
                                        }
                                        return (0, i.d)(
                                            function () {
                                                if (null == t ? void 0 : t.pwdErr) {
                                                    return (0, i.f)(
                                                        null === (n = null === (a = that.zpSelectComponent('#exportPwdInputModal')) || void 0 === a ? void 0 : a.showModal) ||
                                                            void 0 === n
                                                            ? void 0
                                                            : n.call(a),
                                                        function (t) {
                                                            return (function () {
                                                                if (null == t ? void 0 : t.password) {
                                                                    return (0, i.f)(o(null == t ? void 0 : t.password), function () {
                                                                        r = true;
                                                                    });
                                                                }
                                                            })();
                                                        }
                                                    );
                                                }
                                                that.$showModal({
                                                    content: t && t.title ? t.title : '系统错误，请重试',
                                                    showCancel: false,
                                                    confirmText: '知道了'
                                                });
                                            },
                                            function (i) {
                                                if (r) {
                                                    return i;
                                                }
                                                that.s({
                                                    uploadShipStatus: t ? t.status : s.cm.ONGOING
                                                });
                                                if (t && t.status === s.cm.SUCCESS) {
                                                    that.t('refreshList');
                                                }
                                            }
                                        );
                                    }
                                );
                            });
                            return (0, i.cV)(o);
                        }
                    );
                }),
                WJ: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(
                        i.w
                            .chooseMessageFile({
                                count: 1,
                                type: 'file',
                                extension: ['xls', 'xlsx']
                            })
                            .catch((e) => {
                                that.$error({
                                    e: e,
                                    msg: 'chooseMessageFile fail'
                                });
                            }),
                        function (t) {
                            if (t) {
                                var e = t.tempFiles[0] || {};
                                var i = e.name;
                                if (/(\.xlsx)$/.test(i)) {
                                    return e;
                                }
                                uni.showModal({
                                    title: '系统仅支持导入文件名后缀为xlsx的文件',
                                    content: '',
                                    showCancel: false
                                });
                            }
                        }
                    );
                }),
                WK: (0, i._)(function (t) {
                    return (0, i.f)(
                        this.WN(t).catch(() => ({})),
                        function (t) {
                            var { url: e = '' } = t;
                            return e;
                        }
                    );
                }),
                WL: (0, i._)(function (t, e) {
                    if (void 0 === t) {
                        t = '';
                    }
                    if (void 0 === e) {
                        e = '';
                    }
                    var that = this;
                    return (0, i.f)(
                        that.WM(t, e).catch(() => ({
                            success: false
                        })),
                        function (t) {
                            var { success: e } = t;
                            if (!e) {
                                throw {
                                    title: '系统错误，请重试',
                                    status: s.cm.FAIL
                                };
                            }
                            return (0, i.o)(
                                function () {
                                    var t = {};
                                    return (0, i.n)(
                                        (0, s.cw)(
                                            function () {
                                                return (0, i.f)(that.WO(), function (e) {
                                                    t = e;
                                                    return (0, i.a8)((0, i.cP)(2000));
                                                });
                                            },
                                            function () {
                                                return !!t.needPoll && !!that.pollingUploadShipStatusLock;
                                            }
                                        ),
                                        function () {
                                            return {
                                                status: t.status,
                                                title: (0, s.cs)(t.status)
                                            };
                                        }
                                    );
                                },
                                function (t) {
                                    return Promise.reject(t);
                                }
                            );
                        }
                    );
                }),
                WM: (0, i._)(function (e, o) {
                    if (void 0 === e) {
                        e = '';
                    }
                    if (void 0 === o) {
                        o = '';
                    }
                    var that = this;
                    return (0, i.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, s.cx),
                                    {},
                                    {
                                        data: {
                                            activityNo: that.collectionActivityNo,
                                            logisticsUrl: e,
                                            checkAbnormalToken: that.checkAbnormalToken,
                                            password: o || null
                                        }
                                    }
                                )
                            )
                            .catch(i.e),
                        function (t) {
                            return (null == t ? void 0 : t.success)
                                ? {
                                      success: true
                                  }
                                : {
                                      success: false
                                  };
                        }
                    );
                }),
                WN: (0, i._)(function (t) {
                    var that = this;
                    var { path: o, size: r } = t || {};
                    return (0, i.f)((0, i.jG)('chain_sell').catch(i.e), function (t) {
                        var a = new Date();
                        var n = null;
                        var c = false;
                        return (0, i.f)(
                            i.w
                                .uploadFile({
                                    url: i.aC.fileDomain + '/general_file',
                                    filePath: o,
                                    name: 'file',
                                    formData: {
                                        sign: t
                                    }
                                })
                                .catch((t) => {
                                    n = new Date();
                                    c = true;
                                    (0, i.jF)({
                                        error: t,
                                        name: 'uploadFile fail in upload ship xlsx',
                                        data: (0, s.cy)(n, a, r)
                                    });
                                }),
                            function (t) {
                                n = new Date();
                                return t && t.data
                                    ? (that.$infoByBatch({
                                          msg: 'upload ship xlsx time',
                                          data: (0, s.cy)(n, a, r)
                                      }),
                                      JSON.parse(t.data) || {})
                                    : (c ||
                                          that.$error({
                                              msg: 'uploadFile fail in upload ship xlsx',
                                              data: (0, s.cy)(n, a, r),
                                              e: new Error()
                                          }),
                                      {});
                            }
                        );
                    });
                }),
                WO: (0, i._)(function () {
                    var { collectionActivityNo: e } = this;
                    return (0, i.f)(
                        this.$baseRequest(
                            t(
                                t({}, s.ct),
                                {},
                                {
                                    data: {
                                        activityNo: e
                                    }
                                }
                            )
                        ).catch((t) => t),
                        function (t) {
                            var { result: e = {}, errorMsg: i = '', errorCode: o } = t;
                            if (10000001 === o) {
                                throw {
                                    status: s.cm.FAIL,
                                    title: i || '',
                                    abnormalToken: true
                                };
                            }
                            if (11090000 === o) {
                                throw {
                                    status: s.cm.FAIL,
                                    title: i || '',
                                    pwdErr: true
                                };
                            }
                            if (i || !e) {
                                throw {
                                    status: s.cm.FAIL,
                                    title: i || ''
                                };
                            }
                            return e.status === s.cm.ONGOING
                                ? {
                                      needPoll: true,
                                      status: e.status
                                  }
                                : {
                                      needPoll: false,
                                      status: e.status
                                  };
                        }
                    );
                }),
                openEmailDialog: (0, i._)(function (t) {
                    var that = this;
                    var { type: s, postData: o = {}, needCheckExportPwd: r } = (0, i.g)(t);
                    return (0, i.f)(
                        r && that.WQ(),
                        function (t) {
                            (r && !t) ||
                                that.s({
                                    emailDialogVisible: true,
                                    emailFileType: s,
                                    postData: o
                                });
                        },
                        !r
                    );
                }),
                setOrderExportFilterCondition(t) {
                    var { orderExportFilterCondition: e } = this;
                    Object.assign(e, t.detail || {});
                    this.s({
                        orderExportFilterCondition: e
                    });
                },
                WP() {
                    this.s({
                        emailDialogVisible: false,
                        postData: {}
                    });
                },
                WQ: (0, i._)(function (e, o) {
                    if (void 0 === e) {
                        e = true;
                    }
                    if (void 0 === o) {
                        o = 'password';
                    }
                    var r;
                    var a;
                    var n;
                    var c;
                    var that = this;
                    return (0, i.f)(that.$baseRequest(t({}, s.cz)).catch(i.e), function (t) {
                        var s = false;
                        var { forceSetPassword: u, hasPassword: d, remindGetPermission: h } = (null == t ? void 0 : t.result) || {};
                        that.s({
                            hasPassword: d
                        });
                        return (0, i.d)(
                            function () {
                                return e && h && 'orderExport' === o
                                    ? (0, i.f)(
                                          null === (a = null === (r = that.zpSelectComponent('#checkExportPwdModal')) || void 0 === r ? void 0 : r.showModal) || void 0 === a
                                              ? void 0
                                              : a.call(r, false, h),
                                          function (t) {
                                              return (0, i.D)(function () {
                                                  if (null == t ? void 0 : t.confirm) {
                                                      return (0, i.f)(that.WQ(false), function (t) {
                                                          if (t) {
                                                              that.WS();
                                                          }
                                                      });
                                                  }
                                              });
                                          }
                                      )
                                    : u
                                    ? (0, i.f)(
                                          null === (c = null === (n = that.zpSelectComponent('#checkExportPwdModal')) || void 0 === n ? void 0 : n.showModal) || void 0 === c
                                              ? void 0
                                              : c.call(n, u),
                                          function (t) {
                                              if (null == t ? void 0 : t.confirm) {
                                                  if (!u) {
                                                      s = true;
                                                      return true;
                                                  }
                                                  (0, i.O)({
                                                      url: i.L.orderExportSetting
                                                  });
                                              }
                                          }
                                      )
                                    : (null == t ? void 0 : t.success)
                                    ? ((s = true), true)
                                    : void 0;
                            },
                            function (t) {
                                return !!s && t;
                            }
                        );
                    });
                }),
                WR: (0, i._)(function () {
                    var that = this;
                    that.$click({
                        page_el_sn: r.exportOrderBtn
                    });
                    return (0, i.f)(that.WQ(true, 'orderExport'), function (e) {
                        if (e) {
                            that.WS();
                        }
                    });
                }),
                WS() {
                    this.s({
                        exportOrderInfoPanelVisible: true
                    });
                },
                hideExportOrderInfoPanel() {
                    this.s({
                        exportOrderInfoPanelVisible: false
                    });
                    this.closeCustomizePanel();
                },
                closeCustomizePanel() {
                    this.s({
                        customizeOrderInfoPanelVisible: false
                    });
                },
                WT() {
                    this.s({
                        customizeOrderInfoPanelVisible: true
                    });
                },
                WU(t) {
                    var e = t.detail;
                    this.s({
                        exportOrderTableInfo: e,
                        exportTableTipsVisible: true
                    });
                },
                WV() {
                    this.closeCustomizePanel();
                    this.hideExportOrderInfoPanel();
                },
                WW: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(that.WQ(), function (e) {
                        if (e) {
                            return (0, i.f)(
                                (0, s.cA)({
                                    data: {
                                        activityNo: that.collectionActivityNo
                                    }
                                }).catch(i.e),
                                function (e) {
                                    if (e && e.success) {
                                        that.WZ();
                                        var { pwd: s = '', token: o } = e.result || {};
                                        var { pcDomain: r } = i.aC;
                                        var a = (0, i.eG)(r + '/orders/stranger_export', {
                                            token: o,
                                            activity_no: that.collectionActivityNo
                                        });
                                        that.s({
                                            otherSendOutInfo: {
                                                url: a,
                                                pwd: s
                                            }
                                        });
                                    }
                                }
                            );
                        }
                    });
                }),
                WX() {
                    var { pwd: t, url: e } = this.otherSendOutInfo || {};
                    if (t && e) {
                        var s = '请前往电脑端打开链接并输入密码\n链接：' + this.otherSendOutInfo.url + '\n密码：' + this.otherSendOutInfo.pwd;
                        (0, i.P)({
                            data: s,
                            success: () => {
                                this.WY();
                            }
                        });
                    }
                },
                WY() {
                    this.s({
                        copyShareDialogVisible: false
                    });
                },
                WZ() {
                    this.s({
                        copyShareDialogVisible: true
                    });
                },
                W0: (0, i._)(function () {
                    var t;
                    var e;
                    var that = this;
                    return (0, i.f)(that.WQ(), function (i) {
                        if (i) {
                            null === (e = null === (t = that.zpSelectComponent('#shipOperatePanel')) || void 0 === t ? void 0 : t.copyLogisticsTemplate) ||
                                void 0 === e ||
                                e.call(t);
                        }
                    });
                }),
                openPushSuccessDialog() {
                    this.s({
                        pushSuccessDialogVisible: true
                    });
                },
                W1() {
                    this.s({
                        pushSuccessDialogVisible: false
                    });
                },
                goPurchaseList() {
                    (0, i.O)({
                        url: i.L.purchaseOrderList
                    });
                },
                W2() {
                    try {
                        if (this.showOrderManageMergeOrderEnrtyNew) {
                            i.w.setStorage({
                                key: 'order_manage_merge_order_entry',
                                data: true
                            });
                            this.s({
                                showOrderManageMergeOrderEnrtyNew: false
                            });
                        }
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                    }
                    this.$addNextShowCallback(() => {
                        this.t('refreshList');
                    });
                    (0, i.O)({
                        url: i.L.makeGoodsMergeOrder,
                        params: {
                            activity_no: this.collectionActivityNo
                        }
                    });
                },
                W3() {
                    try {
                        i.w.getStorageSync('order_manage_merge_order_entry') ||
                            this.s({
                                showOrderManageMergeOrderEnrtyNew: true
                            });
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/orderManage/b/a.js'
    }
);
require('./packageToB/pages/orderManage/b/a.js');
__wxRoute = 'packageToB/pages/orderManage/b/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/orderManage/b/b/a.js';
define(
    'packageToB/pages/orderManage/b/b/a.js',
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

        var t = require('../../../../../c');
        (0, t.p)({
            d: {
                forceSetPassword: false,
                remindOrderExportPermission: false,
                isAdmin: false,
                title: '',
                content: '',
                settingCodeUrl: 'https://promotion.pddpic.com/promo/ktt/wx/6907.png'
            },
            m: {
                showModal(t, o) {
                    var e;
                    if (void 0 === t) {
                        t = false;
                    }
                    if (void 0 === o) {
                        o = false;
                    }
                    var r = !!this.$getCurrentProxyUserNo();
                    var i = '';
                    var s = '';
                    var d = '';
                    var n = '';
                    o
                        ? ((i = ''), (s = '团长设置路径：「个人中心-团员-管理员-权限设置/订单管理」开启 导出订单报表权限'), (d = '取消'), (n = '继续导出'))
                        : r
                        ? ((i = '为保护团员信息安全，导出带有团员敏感信息的报表，需使用密码查看。请将下方小程序码提供给团长，团长设置密码后再导出报表。'),
                          (s = '团长设置路径：「个人中心-设置-订单设置-导出设置」'))
                        : ((i = '为保护团员信息安全，导出带有团员敏感信息的报表，需使用密码查看。请先前往设置密码再导出报表。'),
                          (s = '团长设置路径：「个人中心-设置-订单设置-导出设置」'),
                          (d = '取消'),
                          (n = '前往设置'));
                    this.s({
                        forceSetPassword: t,
                        remindOrderExportPermission: o,
                        isAdmin: r,
                        title: i,
                        content: s
                    });
                    return null === (e = this.zpSelectComponent('#checkExportPwdModal')) || void 0 === e
                        ? void 0
                        : e.showModal({
                              cancelText: d,
                              confirmText: n,
                              showClose: t && r
                          });
                },
                W4() {
                    (0, t.Q)(this.settingCodeUrl)
                        .then(() => {
                            var t;
                            this.$showToast({
                                title: '保存成功'
                            });
                            null === (t = this.zpSelectComponent('#checkExportPwdModal')) || void 0 === t || t._wxModalAction('close');
                        })
                        .catch(t.e);
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/orderManage/b/b/a.js'
    }
);
require('./packageToB/pages/orderManage/b/b/a.js');
__wxRoute = 'packageToB/pages/orderManage/b/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/orderManage/b/c/a.js';
define(
    'packageToB/pages/orderManage/b/c/a.js',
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

        var s = require('../../../../../c');
        (0, s.p)({
            d: {
                show: false,
                password: ''
            },
            eventId: '',
            m: {
                onClose() {
                    this._W5('close');
                },
                onCancel() {
                    this._W5('cancel');
                },
                onConfirm() {
                    var { password: s } = this;
                    if (!s) {
                        return this.$showToast({
                            title: '请输入密码'
                        });
                    }
                    this._W5('confirm');
                },
                _W5(t) {
                    if (this.eventId) {
                        s.J.triggerOnce(this.eventId, t);
                    }
                },
                showModal() {
                    this.s({
                        show: true,
                        password: ''
                    });
                    this.eventId = 'exportPwdInputModal_' + (0, s.bO)();
                    return new Promise((t) => {
                        s.J.listenOnce(this.eventId, (s) => {
                            this.eventId = '';
                            this.s({
                                show: false
                            });
                            t({
                                password: 'confirm' === s ? this.password : ''
                            });
                        });
                    });
                },
                onChange(t) {
                    var { value: e } = (0, s.g)(t);
                    this.s({
                        password: e
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/orderManage/b/c/a.js'
    }
);
require('./packageToB/pages/orderManage/b/c/a.js');
__wxRoute = 'packageToB/pages/orderManage/d/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/orderManage/d/a.js';
define(
    'packageToB/pages/orderManage/d/a.js',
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

        var e = require('../../../../@babel/runtime/w');
        var t = require('../../../../c');
        var a = require('../../../c');
        (0, t.p)({
            b: [t.af],
            p: {
                activityNo: [0, ''],
                fileType: [1, a.aD.ORDER],
                orderExportFilterCondition: [
                    3,
                    {
                        startDate: (0, a.cn)(),
                        endDate: 0,
                        isSelectOrderSn: false,
                        startOrderSn: '',
                        endOrderSn: '',
                        conditionList: []
                    }
                ],
                postData: [3, {}]
            },
            d: {
                emailValue: '',
                endDate: 0
            },
            attached: (0, t._)(function () {
                var that = this;
                return (0, t.f)((0, t.ah)().catch(t.e), function (t) {
                    if (t && t.emailAddress) {
                        that.s({
                            emailValue: t.emailAddress
                        });
                    }
                    that.endDate ||
                        that.s({
                            endDate: new Date().getTime() + 86400000
                        });
                    var i = a.cB[that.fileType];
                    if (i) {
                        that.P(i);
                    }
                });
            }),
            m: {
                close() {
                    this.t('close');
                },
                lC(e) {
                    var t = e.detail.value;
                    this.s({
                        emailValue: t
                    });
                },
                send: (0, t._)(function () {
                    var that = this;
                    var { emailValue: r, activityNo: s, fileType: n, orderExportFilterCondition: d, postData: o } = that;
                    var { startDate: c, endDate: l, isSelectOrderSn: u, startOrderSn: D, endOrderSn: O, conditionList: f } = d;
                    var m = (0, a.aB)(f);
                    var p = {};
                    Object.assign(
                        p,
                        e({}, m),
                        u
                            ? {
                                  participateNoStart: D,
                                  participateNoEnd: O
                              }
                            : {}
                    );
                    var E;
                    var S = (r || '').trim().replace(/ /g, '');
                    if (!((E = S) && E.indexOf('@') > 0)) {
                        that.$showToast({
                            title: '邮箱格式不正确！'
                        });
                        return void that.$error({
                            msg: 'invalid email address',
                            e: new Error(),
                            data: {
                                message: S
                            }
                        });
                    }
                    that.$showLoading({
                        title: '发送中'
                    });
                    var v = [a.aD.EXPRESS, a.aD.GOODS_LOGISTICS_TEMPLATE].includes(n);
                    var g = {
                        emailAddress: S,
                        fileType: n,
                        activityNo: s
                    };
                    var h = a.cD;
                    n === a.aD.MENTION_ORDER ? (h = a.cE) : v ? (h = a.cF) : n === a.aD.GOODS ? (h = a.cG) : n === a.aD.MENTION_GOODS && (h = a.cH);
                    v
                        ? Object.assign(
                              g,
                              e(
                                  {
                                      startDate: 0
                                  },
                                  o
                              )
                          )
                        : Object.assign(
                              g,
                              e(
                                  {
                                      startDate: c,
                                      endDate: l
                                  },
                                  p
                              )
                          );
                    return (0, t.G)(
                        (0, t.o)(
                            function () {
                                var r = {
                                    success: false
                                };
                                return (0, t.d)(
                                    function () {
                                        return n === a.aD.ORDER
                                            ? (0, t.f)(
                                                  (0, a.cC)({
                                                      data: e(
                                                          e(e({}, o), p),
                                                          {},
                                                          {
                                                              emailAddress: S
                                                          }
                                                      )
                                                  }),
                                                  function (e) {
                                                      r = e;
                                                  }
                                              )
                                            : (0, t.f)(
                                                  that.$baseRequest(
                                                      e(
                                                          e({}, h),
                                                          {},
                                                          {
                                                              data: g
                                                          }
                                                      )
                                                  ),
                                                  function (e) {
                                                      r = e;
                                                  }
                                              );
                                    },
                                    function () {
                                        that.$hideLoading();
                                        r && r.success
                                            ? (that.$showToast({
                                                  title: '操作成功，正在导出到邮箱'
                                              }),
                                              that.close(),
                                              setTimeout(() => {
                                                  that.t('hideExportOrderInfoPanel');
                                              }, 500))
                                            : that.$error({
                                                  msg: 'send email fail',
                                                  e: new Error(),
                                                  data: {
                                                      message: S
                                                  }
                                              });
                                    }
                                );
                            },
                            function (e) {
                                that.$hideLoading();
                                that.$error({
                                    msg: 'invalid email address',
                                    e: e
                                });
                            }
                        )
                    );
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/orderManage/d/a.js'
    }
);
require('./packageToB/pages/orderManage/d/a.js');
__wxRoute = 'packageToB/pages/orderManage/e/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/orderManage/e/a.js';
define(
    'packageToB/pages/orderManage/e/a.js',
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

        var e = require('../../../../@babel/runtime/w');
        var t = require('../../../../@babel/runtime/a');
        var r = require('../../../../c');
        require('../../../../n/bh/a');
        var i = require('../../../c');
        var o = require('../../../$/f2');
        var { orderExport: a } = i.cl;
        var { exportOrderTable: n } = a;
        (0, r.p)({
            p: {
                show: [2, false],
                collectionActivityNo: [0, ''],
                isHelpDistributionActivity: Boolean,
                isDistributionFreePricing: Boolean,
                orderExportFilterCondition: [
                    3,
                    {
                        startDate: (0, i.cn)(),
                        endDate: 0,
                        isSelectOrderSn: false,
                        startOrderSn: '',
                        endOrderSn: '',
                        conditionList: []
                    }
                ],
                exportOrderTableInfo: [
                    3,
                    {
                        status: o.E.NONE,
                        url: '',
                        previewType: i.co.ONLINE
                    }
                ],
                hasPassword: [2, false],
                isAcgActivity: [2, false]
            },
            b: [i.cI, r.cj],
            d: {
                ORDER_TITLE: i.cJ,
                CATEGORY_TITLE: i.cK,
                TAB_TYPE: i.cL,
                CUSTOMIZE_TYPE: i.cM,
                tableData: i.cN,
                lastChoice: i.cL.COMPLETE,
                filterCanceledOrder: 0,
                mergeCustomer: 0,
                goodsInRow: 0,
                exportInGameplay: 0,
                PREVIEW_EXPORT_ORDER_TABLE_TYPE: i.co,
                freqShowStore: {
                    adminOrderExportPwd: false
                }
            },
            pollingLock: false,
            lifetimes: {
                attached() {
                    this.init();
                }
            },
            m: {
                init: (0, r._)(function () {
                    var that = this;
                    return (0, r.n)(
                        (0, r.o)(function () {
                            return (0, r.A)(i.cO, function (t) {
                                var { columnSet: o = [], filterCanceledOrder: a = 0, mergeCustomer: n = 0, goodsInRow: c = 0, lastChoice: l = i.cL.COMPLETE } = t.result || {};
                                var { tableData: s, isDistributionFreePricing: d, isHelpDistributionActivity: u, isAcgActivity: E } = that;
                                var { conditionList: p = [] } = that.orderExportFilterCondition || {};
                                var f = E ? s.concat(i.cP) : s;
                                if (o.includes(i.cM.SHIPMENT_FEE)) {
                                    o.push(i.cM.DISCOUNT);
                                }
                                var C = l === i.cL.SIMPLE ? 'isSimpleDefaultSelected' : 'isCustomizeDefaultSelected';
                                f.forEach((e) => {
                                    if (e.type !== i.cM.GOODS_SUPPLY_PRICE || d) {
                                        (e.type === i.cM.PRIVATE_REMARK && u) ||
                                            (l !== i.cL.COMPLETE && (e[C] = o.includes(e.type)),
                                            e.type === i.cM.PRIVATE_REMARK &&
                                                p.find((e) => {
                                                    var t;
                                                    return (null === (t = e.originalData) || void 0 === t ? void 0 : t.subId) === r.cE.PRIVATE_REMARK;
                                                }) &&
                                                (e.isCustomizeDefaultSelected = true));
                                    }
                                });
                                that.s({
                                    filterCanceledOrder: a,
                                    mergeCustomer: n,
                                    goodsInRow: c,
                                    tableData: f,
                                    lastChoice: l
                                });
                            });
                        }, r.q),
                        function () {
                            that.checkFrequencyShow('adminOrderExportPwd');
                        }
                    );
                }),
                close() {
                    this.t('close');
                },
                handleChangeTab(e) {
                    var { tabtype: t = i.cL.COMPLETE } = (0, r.g)(e);
                    var o = 0;
                    switch (t) {
                        case i.cL.COMPLETE:
                            o = n.completeExport;
                            break;
                        case i.cL.SIMPLE:
                            o = n.retrenchExport;
                            break;
                        case i.cL.CUSTIOMIZE:
                            o = n.customExport;
                    }
                    if (o) {
                        this.$click({
                            page_el_sn: o
                        });
                    }
                    this.s({
                        lastChoice: t
                    });
                },
                W6: (0, r._)(function (e) {
                    var that = this;
                    var a = (0, r.g)(e, 'previewType');
                    that.$click({
                        page_el_sn: a === i.co.ONLINE ? n.viewOnline : n.downloadLink
                    });
                    var { exportOrderTableInfo: c } = that;
                    if (c.status === o.E.ONGOING) {
                        var { previewType: l } = c;
                        (0, r.h)({
                            title: '正在生成' + (l === i.co.ONLINE ? '在线查看订单数据' : '下载链接') + '\n请耐心等待',
                            icon: 'none'
                        });
                        return void that.t('onExportOnGoing');
                    }
                    that.pollingLock = false;
                    return (0, r.f)(that.Xa(), function () {
                        that.W7(a);
                    });
                }),
                W7: (0, r._)(function (e) {
                    var that = this;
                    var {
                        lastChoice: i,
                        tableData: a,
                        collectionActivityNo: n,
                        orderExportFilterCondition: c,
                        mergeCustomer: l,
                        goodsInRow: s,
                        filterCanceledOrder: d,
                        exportInGameplay: u
                    } = that;
                    var E = that.jf({
                        tableData: a,
                        lastChoice: i,
                        activityNo: n,
                        mergeCustomer: l,
                        goodsInRow: s,
                        filterCanceledOrder: d,
                        exportInGameplay: u,
                        orderExportFilterCondition: c
                    });
                    return (0, r.f)(that.jd(e, E), function (r) {
                        if (r) {
                            var { result: i, url: a } = r;
                            var n = i === o.E.SUCCESS ? o.E.NONE : i;
                            that.t('onSetExportOrderTableInfo', {
                                status: n,
                                url: a,
                                previewType: e
                            });
                            if (i === o.E.ONGOING) {
                                that.t('onExportOnGoing');
                            }
                        }
                    });
                }),
                W8(e) {
                    var { type: t = 1, array: o = [] } = (0, r.g)(e);
                    var { tableData: a, isHelpDistributionActivity: n, isDistributionFreePricing: c } = this;
                    if ((t !== i.cM.PRIVATE_REMARK || !n) && (t !== i.cM.GOODS_SUPPLY_PRICE || c)) {
                        if (o.length > 0)
                            a.forEach((e) => {
                                if (o.includes(e.type)) {
                                    e.isCustomizeDefaultSelected = !e.isCustomizeDefaultSelected;
                                }
                            });
                        else if (t) {
                            var l = a.findIndex((e) => e.type === t);
                            if (l >= 0) {
                                a[l].isCustomizeDefaultSelected = !a[l].isCustomizeDefaultSelected;
                            }
                            var s = a[l].isCustomizeDefaultSelected;
                            if (t === i.cM.GOODS_PROFIT && s) {
                                var d = a.findIndex((e) => e.type === i.cM.GOODS_COST);
                                a[d].isCustomizeDefaultSelected = true;
                            }
                        }
                        this.s({
                            tableData: a
                        });
                    }
                },
                W9(e) {
                    var { tip: t = '' } = (0, r.g)(e);
                    this.$showModal({
                        content: t,
                        showCancel: false,
                        confirmText: '我知道了',
                        isInPage: true
                    });
                },
                handleSwitch(e) {
                    var { filtername: i = '', value: o } = (0, r.g)(e);
                    var { goodsInRow: a, mergeCustomer: n } = this;
                    if (('mergeCustomer' === i && !a) || ('goodsInRow' === i && n)) {
                        this.s({
                            filterCanceledOrder: 1
                        });
                    }
                    this.s(t({}, i, +o));
                },
                W_: (0, r._)(function () {
                    var that = this;
                    var { exportInGameplay: t } = that;
                    return (0, r.D)(function () {
                        if (!t) {
                            return (0, r.f)(
                                that.$showModal({
                                    title: '若未开启免拼，24小时后拼团失败将自动退款',
                                    isInPage: true
                                }),
                                function (t) {
                                    if (t.confirm) {
                                        that.s({
                                            exportInGameplay: 1
                                        });
                                    }
                                }
                            );
                        }
                        that.s({
                            exportInGameplay: 0
                        });
                    });
                }),
                submit: (0, r._)(function () {
                    var that = this;
                    that.$click({
                        page_el_sn: n.exportToMailbox
                    });
                    var {
                        lastChoice: o,
                        tableData: a,
                        collectionActivityNo: c,
                        orderExportFilterCondition: l,
                        mergeCustomer: s,
                        goodsInRow: d,
                        filterCanceledOrder: u,
                        exportInGameplay: E
                    } = that;
                    var p = that.jf({
                        tableData: a,
                        lastChoice: o,
                        activityNo: c,
                        mergeCustomer: s,
                        goodsInRow: d,
                        filterCanceledOrder: u,
                        exportInGameplay: E,
                        orderExportFilterCondition: l
                    });
                    var f = p.columnSet.find((e) => e === i.cM.PRIVATE_REMARK) ? '所选报表类型包含私密备注' : '';
                    return (0, r.f)(that.Xa(), function () {
                        that.t('openEmailDialog', {
                            postData: e(
                                e({}, p),
                                {},
                                {
                                    warningTip: f
                                }
                            ),
                            type: i.aD.ORDER
                        });
                    });
                }),
                Xa: (0, r._)(function () {
                    var that = this;
                    var { hasPassword: t, freqShowStore: i } = that;
                    return (0, r.D)(function () {
                        if (that.$getCurrentProxyUserNo() && t && i.adminOrderExportPwd) {
                            return (0, r.f)(
                                that.$showModal({
                                    title: '导出的报表若含有收件人、电话、详细地址，需使用密码查看。如您是管理员请联系团长获取密码。',
                                    content: '密码可在团长账号「个人中心-设置-订单设置-导出设置」查看',
                                    confirmText: '我知道了',
                                    showCancel: false,
                                    isInPage: true
                                }),
                                function () {
                                    that.hideFrequencyShow('adminOrderExportPwd');
                                }
                            );
                        }
                    });
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/orderManage/e/a.js'
    }
);
require('./packageToB/pages/orderManage/e/a.js');
__wxRoute = 'packageToB/pages/orderManage/f/c';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/orderManage/f/c.js';
define(
    'packageToB/pages/orderManage/f/c.js',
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

        var t;
        var e;
        var a;
        var i = require('../../../../@babel/runtime/w');
        var s = require('../../../../c');
        var n = require('../../../c');
        var r = require('../../../$/f2');
        var l = [
            {
                title: '订单数据表格',
                type: n.aD.ORDER
            },
            {
                title: '商品汇总单',
                type: n.aD.GOODS
            },
            {
                title: '自提点商品汇总单',
                type: n.aD.MENTION_GOODS
            },
            {
                title: '自提点订单',
                type: n.aD.MENTION_ORDER
            },
            {
                title: '订单小票',
                type: n.aD.ORDER_RECEIPT
            }
        ];
        var d = {
            ALL: 0,
            TODAY: 1,
            YESTERDAY: 2,
            THIS_WEEK: 3
        };
        var o = [
            {
                title: '近3个月',
                displayLabel: '近3个月',
                type: d.ALL,
                selected: true
            },
            {
                title: '今日',
                displayLabel: '今日',
                type: d.TODAY,
                selected: false
            },
            {
                title: '昨日',
                displayLabel: '昨日',
                type: d.YESTERDAY,
                selected: false
            },
            {
                title: '本周',
                displayLabel: '本周',
                type: d.THIS_WEEK,
                selected: false
            }
        ];
        var D = [s.cE.ALL, s.cE.GROUP_BUY_ONGOING, s.cE.GROUP_BUY_SUCCESS, s.cE.GROUP_BUY_FAIL];
        var c = {
            ONLINE: 'online',
            DOWNLOAD: 'download',
            EMAIL: 'email'
        };
        var h = (0, s.b$)({
            p: {
                helpsellActivity: [
                    3,
                    {},
                    function () {
                        this.initConditionList();
                    }
                ],
                express: [
                    3,
                    {},
                    function () {
                        this.initConditionList();
                    }
                ],
                skuIdList: [
                    4,
                    [],
                    function (t) {
                        var { skuNameList: e } = this;
                        this.jg(t, e);
                    }
                ],
                skuNameList: [
                    4,
                    [],
                    function (t) {
                        var { skuIdList: e } = this;
                        this.jg(e, t);
                    }
                ],
                currentTab: [
                    3,
                    {},
                    function () {
                        this.initConditionList();
                    }
                ],
                searchValue: [
                    0,
                    '',
                    function () {
                        this.initConditionList();
                    }
                ]
            },
            d: {
                conditionList: [],
                skuList: []
            },
            m: {
                jg(t, e) {
                    if (e.length === t.length) {
                        this.s({
                            skuList: t.map((t, a) => ({
                                skuId: t || '',
                                name: e[a] || ''
                            }))
                        });
                        this.initConditionList();
                    }
                },
                initConditionList: (0, s.bV)(function () {
                    var { show: t } = this;
                    if (t) {
                        var e = [];
                        var { helpsellActivity: a, express: i, skuList: s, currentTab: r, searchValue: l } = this;
                        var d = (t, a, i) => {
                            e.push({
                                id: Math.random(),
                                originalData: t,
                                type: a,
                                text: i
                            });
                        };
                        if (a && a.label && a.label !== n.D) {
                            d(a, n.cQ.HELP_SELL, a.label);
                        }
                        if (i && i.expressType) {
                            d(i, n.cQ.EXPRESS, i.displayName);
                        }
                        if (s.length > 0) {
                            s.forEach((t) => {
                                d(t, n.cQ.SKU_ITEM, t.name);
                            });
                        }
                        if (D.indexOf(r.id) <= -1) {
                            d(r, n.cQ.ORDER_STATUS, r.title);
                        }
                        if (l) {
                            d(l, n.cQ.SEARCH_VALUE, l);
                        }
                        this.s({
                            conditionList: e
                        });
                        this.updateFilterCondition({
                            conditionList: e
                        });
                        return null;
                    }
                }, 50),
                jh(t) {
                    var { conditionList: e } = this;
                    var a = (0, s.g)(t, 'id');
                    var i = -1;
                    e.find((t, e) => t.id === a && ((i = e), true));
                    if (!(i < 0)) {
                        var n = e.slice(0, i).concat(e.slice(i + 1));
                        this.s({
                            conditionList: n
                        });
                        this.updateFilterCondition({
                            conditionList: n
                        });
                    }
                },
                updateFilterCondition(t) {
                    this.t('updateFilterCondition', t);
                },
                ji() {
                    this.s({
                        conditionList: []
                    });
                }
            }
        });
        var p = 86400000;
        (0, s.p)({
            b: [h, n.cI],
            p: {
                show: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this.initConditionList();
                        }
                    }
                ],
                collectionActivityNo: [0, ''],
                isMention: [
                    2,
                    true,
                    function () {
                        this.Xb();
                    }
                ],
                isCommunity: Boolean,
                orderExportFilterCondition: [
                    3,
                    {
                        startDate: (0, n.cn)(),
                        endDate: 0
                    }
                ]
            },
            lifetimes: {
                attached() {
                    this.s({
                        realStartDateStamp: (0, n.cn)(),
                        realEndDateStamp: new Date().getTime() + p
                    });
                }
            },
            d: i(
                i(
                    {
                        orderInfoOptions: l,
                        defaultDateOptions: o,
                        titleConfig: {
                            exportPanel: {
                                title: '导出订单',
                                type: 0
                            },
                            datePanel: {
                                title: '选择日期',
                                type: 1
                            }
                        },
                        panelType: 'exportPanel',
                        panelTitle: '导出订单',
                        showExportPanel: true,
                        showDatePanel: false,
                        communityExportType: c.ONLINE,
                        COMMUNITY_EXPORT_TYPES: c,
                        realStartDateStamp: (0, n.cn)(),
                        realEndDateStamp: new Date().getTime() + p
                    },
                    ((t = s.N.formatTime(Date.now() / 1000, 'YYYY-MM-dd') + ' 00:00'),
                    (e = (0, s.bW)(t).getTime()),
                    (a = s.N.formatTime(Date.now() / 1000, 'YYYY-MM-dd') + ' 23:59'),
                    {
                        startDate: t,
                        startDateStamp: e,
                        endDate: a,
                        endDateStamp: (0, s.bW)(a).getTime()
                    })
                ),
                {},
                {
                    isCustomTime: false,
                    selectedDefaultDateItem: {},
                    customizeOrderInfoPanelVisible: false,
                    dateDisplayLabel: '',
                    startOrderSn: '',
                    endOrderSn: '',
                    isSelectOrderSn: false,
                    isSelectAllDate: true
                }
            ),
            lockClick: false,
            pollingLock: false,
            m: {
                Xb() {
                    var { orderInfoOptions: t, isMention: e } = this;
                    if (e) {
                        this.s({
                            orderInfoOptions: l
                        });
                    } else {
                        var a = [n.aD.MENTION_GOODS, n.aD.MENTION_ORDER];
                        var i = t.filter((t) => !a.includes(t.type));
                        this.s({
                            orderInfoOptions: i
                        });
                    }
                },
                close() {
                    this.t('hide');
                    this.ji();
                    this.Xd();
                },
                Xc() {
                    this.s({
                        showExportPanel: false,
                        showDatePanel: true
                    });
                },
                Xd() {
                    this.s({
                        showExportPanel: true,
                        showDatePanel: false,
                        panelTitle: '导出订单'
                    });
                },
                changeStartDate(t) {
                    var { value: e } = (0, s.g)(t);
                    var a = {};
                    var i = (0, s.bW)(e).getTime();
                    if (i > this.endDateStamp) {
                        a.endDateStamp = i + p - 1;
                        a.endDate = e;
                    }
                    a.startDate = e;
                    a.startDateStamp = i;
                    var n = this.defaultDateOptions.concat();
                    n.forEach((t) => {
                        t.selected = false;
                    });
                    a.defaultDateOptions = n;
                    a.isCustomTime = true;
                    a.isSelectAllDate = false;
                    this.s(a);
                    this.Xl();
                },
                changeEndDate(t) {
                    var { value: e } = (0, s.g)(t);
                    var a = {};
                    var i = (0, s.bW)(e).getTime();
                    if (i < this.startDateStamp) {
                        a.startDateStamp = i;
                        a.startDate = e;
                    }
                    a.endDate = e;
                    a.endDateStamp = i;
                    var n = this.defaultDateOptions.concat();
                    n.forEach((t) => {
                        t.selected = false;
                    });
                    a.defaultDateOptions = n;
                    a.isCustomTime = true;
                    a.isSelectAllDate = false;
                    this.s(a);
                    this.Xl();
                },
                selectDefaultTime(t) {
                    var { index: e } = (0, s.g)(t);
                    var a = {};
                    var i = this.defaultDateOptions.concat();
                    i.forEach((t) => {
                        t.selected = false;
                    });
                    i[e].selected = !i[e].selected;
                    a.defaultDateOptions = i;
                    a.selectedDefaultDateItem = i[e];
                    a.isCustomTime = false;
                    a.isSelectAllDate = i[e].type === d.ALL;
                    this.s(a);
                    this.Xl();
                },
                submitDate() {
                    if (this.isSelectOrderSn) this.Xe();
                    else if (this.isCustomTime) {
                        var { startDate: t, endDate: e, startDateStamp: a, endDateStamp: i } = this;
                        this.chooseDate({
                            startDate: a,
                            endDate: i + 60000 - 1,
                            dateItem: {
                                displayLabel: t + ' ~ ' + e
                            },
                            isSelectAllDate: false
                        });
                    } else {
                        var { type: s = d.ALL } = this.selectedDefaultDateItem;
                        var { startDate: n, endDate: r } = this.getDefaultDateRange(s);
                        this.chooseDate({
                            startDate: n,
                            endDate: r,
                            dateItem: this.selectedDefaultDateItem,
                            isSelectAllDate: s === d.ALL
                        });
                    }
                },
                Xe() {
                    var { startOrderSn: t = '', endOrderSn: e = '' } = this;
                    var a = new s.bN();
                    a.add('onlyNumber', t.trim(), '开始跟团号必须是正整数');
                    a.add('onlyNumber', e.trim(), '结束跟团号必须是正整数');
                    a.add('required', t, '开始跟团号不得为空');
                    a.add('required', e, '结束跟团号不得为空');
                    a.add('minValue', e, t, '开始跟团号不得大于结束跟团号');
                    var i = a.validate();
                    i
                        ? this.$showToast({
                              title: i
                          })
                        : (this.Xd(),
                          this.s({
                              dateDisplayLabel: '跟团号' + t + '~' + e
                          }),
                          this.updateFilterCondition({
                              startOrderSn: t,
                              endOrderSn: e,
                              isSelectOrderSn: true,
                              isSelectAllDate: false
                          }));
                },
                chooseDate(t) {
                    var { startDate: e, endDate: a, dateItem: i, isSelectAllDate: s } = t;
                    var n = {};
                    n.dateDisplayLabel = i.displayLabel;
                    n.realStartDateStamp = e;
                    n.realEndDateStamp = a;
                    this.s(n);
                    this.Xd();
                    this.updateFilterCondition({
                        startDate: e,
                        endDate: a,
                        isSelectOrderSn: false,
                        isSelectAllDate: s
                    });
                },
                getDefaultDateRange(t) {
                    switch (t) {
                        case d.ALL:
                            return {
                                startDate: (0, n.cn)(),
                                endDate: Date.now() + p
                            };
                        case d.TODAY:
                            var e = (0, s.dC)();
                            return {
                                startDate: e,
                                endDate: e + p - 1
                            };
                        case d.YESTERDAY:
                            var a = (0, s.dC)() - p;
                            return {
                                startDate: a,
                                endDate: a + p - 1
                            };
                        case d.THIS_WEEK:
                            var i = (0, s.dC)();
                            var r = (0, s.cX)().day || 7;
                            return {
                                startDate: i - (r - 1) * p,
                                endDate: i + (7 - r) * p + p - 1
                            };
                        default:
                            var l = (0, s.dC)();
                            return {
                                startDate: l,
                                endDate: l
                            };
                    }
                },
                openEmailDialog(t) {
                    if (void 0 === t) {
                        t = n.aD.ORDER;
                    }
                    this.t('openEmailDialog', {
                        type: t,
                        startDate: this.realStartDateStamp,
                        endDate: this.realEndDateStamp
                    });
                },
                Xf: (0, s._)(function (t) {
                    var that = this;
                    that.Xs(t);
                    if (!that.lockClick) {
                        that.lockClick = true;
                        var { type: a, index: i } = (0, s.g)(t);
                        that.lockClick = false;
                        0 === i ? that.t('openCustomizePanel') : a === n.aD.ORDER_RECEIPT ? that.Xg() : that.openEmailDialog(a);
                        return (0, s.f)();
                    }
                }),
                Xg() {
                    var { collectionActivityNo: t, realStartDateStamp: e, realEndDateStamp: a, conditionList: i, isSelectOrderSn: n, startOrderSn: r, endOrderSn: l } = this;
                    s.J.trigger(116, {
                        collectionActivityNo: t,
                        startDate: e,
                        endDate: a,
                        filterCondition: i,
                        isSelectOrderSn: n,
                        startOrderSn: r,
                        endOrderSn: l
                    });
                    (0, s.O)({
                        url: s.L.customPrint
                    });
                },
                Xh() {
                    this.t('closeCustomizePanel');
                },
                Xi() {
                    this.Xk();
                },
                Xj() {
                    this.Xk();
                },
                Xk() {
                    var { defaultDateOptions: t } = this;
                    var e = (t = t.map((t) =>
                        i(
                            i({}, t),
                            {},
                            {
                                selected: t.type === d.ALL
                            }
                        )
                    ))[0];
                    this.s({
                        defaultDateOptions: t,
                        selectedDefaultDateItem: e,
                        isSelectOrderSn: true,
                        isCustomTime: false,
                        isSelectAllDate: false
                    });
                },
                Xl() {
                    this.s({
                        isSelectOrderSn: false,
                        startOrderSn: '',
                        endOrderSn: ''
                    });
                },
                Xm() {
                    var { defaultDateOptions: t } = this;
                    var e = (t = t.map((t) =>
                        i(
                            i({}, t),
                            {},
                            {
                                selected: t.type === d.ALL
                            }
                        )
                    ))[0];
                    this.s({
                        defaultDateOptions: t,
                        selectedDefaultDateItem: e,
                        isSelectOrderSn: false,
                        isSelectAllDate: true,
                        isCustomTime: false
                    });
                },
                Xn(t) {
                    this.Xk();
                    this.s({
                        startOrderSn: t.detail.value
                    });
                },
                Xo(t) {
                    var e = t.detail.value;
                    var { endOrderSn: a } = this;
                    this.s({
                        startOrderSn: e
                    });
                    e || a || this.Xm();
                },
                Xp(t) {
                    this.Xk();
                    this.s({
                        endOrderSn: t.detail.value
                    });
                },
                Xq(t) {
                    var e = t.detail.value;
                    var { startOrderSn: a } = this;
                    this.s({
                        endOrderSn: e
                    });
                    a || e || this.Xm();
                },
                Xr: (0, s._)(function () {
                    return (0, s.a8)(
                        (0, s.P)({
                            data: 'https://ktt.pinduoduo.com'
                        }).catch(s.e)
                    );
                }),
                Xs(t) {
                    var { type: e } = (0, s.g)(t);
                    var { orderExport: a } = n.cl;
                    var i = 0;
                    switch (e) {
                        case n.aD.ORDER_RECEIPT:
                            i = a.ordersReceiptsBtn;
                            break;
                        case n.aD.GOODS:
                            i = a.summaryListOfGoodsBtn;
                            break;
                        case n.aD.ORDER:
                            i = a.exportOrderTableBtn;
                    }
                    if (i) {
                        this.$click({
                            page_el_sn: i
                        });
                    }
                },
                Xt(t) {
                    var { type: e } = (0, s.g)(t);
                    this.s({
                        communityExportType: e
                    });
                },
                Xu() {
                    var { communityExportType: t } = this;
                    var { collectionActivityNo: e, orderExportFilterCondition: a } = this;
                    var i = this.jf({
                        activityNo: e,
                        orderExportFilterCondition: a
                    });
                    t === c.ONLINE
                        ? this.W7(n.co.ONLINE, i)
                        : t === c.DOWNLOAD
                        ? this.W7(n.co.COPY, i)
                        : this.t('openEmailDialog', {
                              postData: i,
                              type: n.aD.ORDER
                          });
                },
                W7: (0, s._)(function (t, e) {
                    var that = this;
                    return (0, s.f)(that.jd(t, e), function (e) {
                        if (e) {
                            var { result: i, url: s } = e;
                            var n = i === r.E.SUCCESS ? r.E.NONE : i;
                            that.t('onSetExportOrderTableInfo', {
                                status: n,
                                url: s,
                                previewType: t
                            });
                            if (i === r.E.ONGOING) {
                                that.t('onExportOnGoing');
                            }
                        }
                    });
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/orderManage/f/c.js'
    }
);
require('./packageToB/pages/orderManage/f/c.js');
__wxRoute = 'packageToB/pages/orderManage/g/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/orderManage/g/a.js';
define(
    'packageToB/pages/orderManage/g/a.js',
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

        var e = require('../../../../@babel/runtime/w');
        var t = require('../../../../c');
        var s = require('../../../c');
        (0, t.p)({
            options: {},
            b: [s.cR],
            p: {
                activityNo: [0, ''],
                isSiteCommission: [2, false],
                isShareHelpSell: [2, false],
                selectExpress: [
                    3,
                    s.cS,
                    function (e, t) {
                        (e.siteNo === t.siteNo && e.expressType === t.expressType) || this.Xw();
                    }
                ],
                selectActivity: [
                    3,
                    {},
                    function (e, t) {
                        (e.activityNo === t.activityNo && e.helpSellUserNo === t.helpSellUserNo) || this.Xw();
                    }
                ],
                trackingData: [3, {}]
            },
            d: {
                originGoodsList: [],
                selectGoodsMap: {},
                expended: false,
                selectNumbers: 0,
                totalGoods: 0,
                hasMore: false,
                isFetching: false,
                hasTriggerSearch: false
            },
            page: 1,
            lifetimes: {
                attached() {
                    this.page = 1;
                    this.initDataWithDebounce();
                }
            },
            m: {
                Xv: () => ({
                    selectNumbers: 0,
                    selectGoodsMap: {},
                    searchInputVisible: false,
                    searchInput: '',
                    searchInputFocus: false,
                    sortStrategy: s.cT.DEFAULT
                }),
                initDataWithDebounce: (0, t.bV)(function () {
                    this.initData();
                }, 300),
                resetData: (0, t._)(function (s) {
                    var that = this;
                    var { resetExpend: a = false } = s || {};
                    var { expended: o } = that;
                    that.s(
                        e(
                            e({}, that.Xv()),
                            {},
                            {
                                expended: !a && o
                            }
                        )
                    );
                    return (0, t.a8)(that.initData().catch(t.e));
                }),
                Xw: (0, t.bV)(function () {
                    this.resetData();
                }, 300),
                getListParams() {
                    var { activityNo: e, selectExpress: i, selectActivity: a, isSiteCommission: o, isShareHelpSell: r, searchInput: n, sortStrategy: c } = this;
                    var d = r ? (0, t.ae)() || '' : a.helpSellUserNo || '';
                    return {
                        activityNo: e,
                        selfSiteNo: i.siteNo,
                        expressType: i.expressType,
                        querySelfSiteManagerOrder: !!o,
                        helpSellActivityNo: a.activityNo || '',
                        helpSellShareUid: d,
                        pageSize: s.cU,
                        pageNumber: this.page,
                        keyword: n,
                        sortStrategy: c
                    };
                },
                initData: (0, t._)(function () {
                    var that = this;
                    that.page = 1;
                    var { searchInput: a, isFetching: o } = that;
                    if (!o) {
                        that.s({
                            isFetching: true
                        });
                        return (0, t.G)(
                            (0, t.o)(
                                function () {
                                    return (0, t.f)(
                                        that.$baseRequest(
                                            e(
                                                e({}, s.cV),
                                                {},
                                                {
                                                    noErrorToast: true,
                                                    data: e({}, that.getListParams())
                                                }
                                            )
                                        ),
                                        function (e) {
                                            that.page++;
                                            var { totalGoods: t = 0, goodsOrderStatisticsList: o = [], totalGoodsToVerify: r = 0 } = e.result || {};
                                            var n = (0, s.cW)(o);
                                            var c = o.length === s.cU;
                                            that.s({
                                                totalGoods: t,
                                                totalGoodsToVerify: r,
                                                hasTriggerSearch: !!a,
                                                allVerifyText: r ? '待核销' + r + '件' : '已全部核销',
                                                originGoodsList: n,
                                                needExpend: n.length > 5,
                                                hasMore: c,
                                                isFetching: false
                                            });
                                        }
                                    );
                                },
                                function () {
                                    that.s({
                                        hasMore: false,
                                        isFetching: false
                                    });
                                }
                            )
                        );
                    }
                }),
                loadMore: (0, t._)(function () {
                    var that = this;
                    if (!that.isFetching) {
                        that.s({
                            isFetching: true
                        });
                        return (0, t.G)(
                            (0, t.o)(
                                function () {
                                    return (0, t.f)(
                                        that.$baseRequest(
                                            e(
                                                e({}, s.cV),
                                                {},
                                                {
                                                    noErrorToast: true,
                                                    data: e({}, that.getListParams())
                                                }
                                            )
                                        ),
                                        function (e) {
                                            e = e || {};
                                            that.page++;
                                            var { totalGoods: t = 0, goodsOrderStatisticsList: a = [], totalGoodsToVerify: o = 0 } = e.result || {};
                                            var { originGoodsList: r } = that;
                                            that.s({
                                                totalGoods: t,
                                                totalGoodsToVerify: o,
                                                allVerifyText: o ? '待核销' + o + '件' : '已全部核销',
                                                originGoodsList: r.concat((0, s.cW)(a)),
                                                hasMore: a.length === s.cU,
                                                isFetching: false
                                            });
                                        }
                                    );
                                },
                                function () {
                                    that.s({
                                        hasMore: false,
                                        isFetching: false
                                    });
                                }
                            )
                        );
                    }
                }),
                handleExpend() {
                    var { expended: e } = this;
                    this.s({
                        expended: !e
                    });
                },
                updateGoodsMap(e) {
                    var { selectGoodsMap: t } = this;
                    return e.reduce((e, s) => (t[s.skuId] && (e[s.skuId] = true), e), {});
                },
                handleSelect(e) {
                    var { item: s } = (0, t.g)(e);
                    var { selectGoodsMap: i, selectNumbers: a } = this;
                    var o = {
                        searchInputVisible: false
                    };
                    var r = !i[s.skuId];
                    o['selectGoodsMap.' + s.skuId] = r;
                    o.selectNumbers = r ? a + 1 : a - 1;
                    this.s(o);
                    this.Xx();
                },
                handleReset() {
                    this.resetData();
                    this.t('confirm', {
                        skuIdList: [],
                        skuNameList: [],
                        needFetch: true
                    });
                },
                Xx: (0, t.bV)(function () {
                    var { originGoodsList: e, selectGoodsMap: t } = this;
                    var s = e.filter((e) => t[e.skuId]);
                    this.t('confirm', {
                        skuIdList: s.map((e) => e.skuId),
                        skuNameList: s.map((e) => e.showName),
                        needFetch: true
                    });
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/orderManage/g/a.js'
    }
);
require('./packageToB/pages/orderManage/g/a.js');
__wxRoute = 'packageToB/pages/orderManage/i/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/orderManage/i/a.js';
define(
    'packageToB/pages/orderManage/i/a.js',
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

        var e = require('../../../../@babel/runtime/w');
        var t = require('../../../../c');
        var s = require('../../../c');
        var r = {
            url: '/api/purchase/order/push',
            $c: true,
            $s: true
        };
        var i = {
            url: '/api/purchase/order/push/push_progress',
            $c: true,
            $s: true
        };
        (0, t.p)({
            p: {
                activityNo: String
            },
            d: {
                show: false,
                lastParticipateNo: 0,
                startOrderSn: 1,
                endOrderSn: null,
                supplierUserInfo: null
            },
            timer: 0,
            pushProgressCheckTime: 0,
            lifetimes: {
                attached() {
                    var { activityNo: r } = this;
                    this.$showLoading({
                        title: '加载中'
                    });
                    this.$baseRequest(
                        e(
                            e({}, s.d4),
                            {},
                            {
                                data: {
                                    activityNoList: [r]
                                }
                            }
                        )
                    )
                        .then((e) => {
                            this.$hideLoading();
                            var s = (0, t.k)(e, 'result.purchasedActivityInfo.0');
                            if (s) {
                                var { participateNoMax: r, supplierUserInfo: i } = s;
                                this.s({
                                    lastParticipateNo: r,
                                    startOrderSn: r + 1,
                                    supplierUserInfo: i
                                });
                            }
                        })
                        .catch(() => {
                            this.$hideLoading();
                        });
                    this.s({
                        show: true
                    });
                }
            },
            m: {
                close() {
                    this.t('close');
                },
                Xy() {
                    var { startOrderSn: e, endOrderSn: t } = this;
                    t && t < e
                        ? this.$showToast({
                              title: '结束跟团号需大于起始跟团号'
                          })
                        : (this.$click({
                              page_el_sn: 5564828
                          }),
                          this.createPushOrder());
                },
                createPushOrder: (0, t._)(function () {
                    var that = this;
                    var { supplierUserInfo: i } = that;
                    if (null == i ? void 0 : i.userNo) {
                        that.$showLoading({
                            title: '准备推单'
                        });
                        return (0, t.f)(
                            that
                                .$baseRequest(
                                    e(
                                        e({}, r),
                                        {},
                                        {
                                            data: that.getPayInfoSupplierRequest(0)
                                        }
                                    )
                                )
                                .catch(t.e),
                            function (e) {
                                var { result: r } = e || {};
                                return (0, t.d)(
                                    function () {
                                        if (r && r.ticketId) {
                                            that.pushProgressCheckTime = 0;
                                            return (0, t.f)(that.checkPushSyncProgress(r.ticketId), function (e) {
                                                r = e;
                                            });
                                        }
                                    },
                                    function () {
                                        r && 1 === r.status
                                            ? (that.$hideLoading(), that.openPushSuccessDialog())
                                            : (that.$hideLoading(),
                                              r &&
                                                  that.$showToast({
                                                      title: r.errorMsg || '推单生成中，稍后可在采购订单列表查看'
                                                  }));
                                        that.close();
                                    }
                                );
                            }
                        );
                    }
                }),
                checkPushSyncProgress: (0, t._)(function (s) {
                    var that = this;
                    that.$showLoading({
                        title: '推单中'
                    });
                    return (0, t.f)((0, t.cP)(500), function () {
                        that.pushProgressCheckTime++;
                        return (0, t.f)(
                            that
                                .$baseRequest(
                                    e(
                                        e({}, i),
                                        {},
                                        {
                                            data: {
                                                ticketId: s
                                            }
                                        }
                                    )
                                )
                                .catch(t.e),
                            function (e) {
                                var { result: t } = e || {};
                                return t && 0 === t.status && t.ticketId && that.pushProgressCheckTime < 30 ? that.checkPushSyncProgress(t.ticketId) : t;
                            }
                        );
                    });
                }),
                openPushSuccessDialog() {
                    this.t('success');
                },
                getPayInfoSupplierRequest(e) {
                    var { activityNo: t, startOrderSn: s, endOrderSn: r, supplierUserInfo: i } = this;
                    return {
                        supplierUserNo: null == i ? void 0 : i.userNo,
                        purchasePayInfoSupplierRequest: {
                            supplierUserNo: null == i ? void 0 : i.userNo,
                            activityNodeRequestList: [
                                {
                                    activityNo: t,
                                    supplyParticipateNoLow: s,
                                    supplyParticipateNoHigh: r
                                }
                            ]
                        },
                        purchaseType: e
                    };
                },
                Xz(e) {
                    var t = parseInt(e.detail.value);
                    this.s({
                        startOrderSn: t || ''
                    });
                },
                XA(e) {
                    var t = parseInt(e.detail.value);
                    this.s({
                        endOrderSn: t || ''
                    });
                },
                oX() {
                    this.$click({
                        page_el_sn: 5564827
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/orderManage/i/a.js'
    }
);
require('./packageToB/pages/orderManage/i/a.js');
__wxRoute = 'packageToB/pages/orderManage/j/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/orderManage/j/a.js';
define(
    'packageToB/pages/orderManage/j/a.js',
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

        var a = require('../../../../c');
        (0, a.p)({
            p: {
                currentTab: [
                    3,
                    {},
                    function (t, i) {
                        if (i.id !== t.id) {
                            this.manualClose72ToShip ||
                                (t.id === a.cE.ALL || t.id === a.cE.TO_SHIP || t.id === a.cE.SHIP
                                    ? this.s({
                                          show: true
                                      })
                                    : this.s({
                                          show: false
                                      }));
                        }
                    }
                ],
                toShipRemindCount: [1, 0],
                trackingData: [3, {}]
            },
            d: {
                show: true,
                manualClose72ToShip: false
            },
            m: {
                XB() {
                    var { trackingData: a } = this;
                    if (a.deal72Btn) {
                        this.$click({
                            page_el_sn: a.deal72Btn
                        });
                    }
                    this.t('onDeal72ToShip');
                },
                XC() {
                    var { trackingData: a } = this;
                    if (a.close72Btn) {
                        this.$click({
                            page_el_sn: a.close72Btn
                        });
                    }
                    this.s({
                        show: false,
                        manualClose72ToShip: true
                    });
                    this.t('onCloseToShip');
                },
                XD() {
                    var { trackingData: a } = this;
                    if (a.deal72Btn) {
                        this.$impr({
                            page_el_sn: a.deal72Btn
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/orderManage/j/a.js'
    }
);
require('./packageToB/pages/orderManage/j/a.js');
__wxRoute = 'packageToB/pages/orderManage/k/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/orderManage/k/a.js';
define(
    'packageToB/pages/orderManage/k/a.js',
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
        var i = require('../../../c');
        var n = {
            ORDER: i.aD.EXPRESS,
            GOODS: i.aD.GOODS_LOGISTICS_TEMPLATE
        };
        (0, e.p)({
            options: {
                multipleSlots: true
            },
            p: {
                collectionActivityNo: String,
                show: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this.XM();
                        }
                    }
                ],
                uploadStatus: [1, i.cm.SUCCESS],
                isJoinOrderRecordExist: [2, false],
                isFrom72ToShip: [2, false],
                trackingData: [3, {}],
                isAcgActivity: [2, false]
            },
            d: {
                UPLOAD_SHIP_STATUS: i.cm,
                tableData: [
                    {
                        title: '快递公司(必填)',
                        content: '韵达快递'
                    },
                    {
                        title: '快递单号(必填)',
                        content: '88888888'
                    },
                    {
                        title: '订单号(勿删)',
                        content: '88888-999999999'
                    },
                    {
                        title: '是否自动修正物流信息',
                        content: '是'
                    },
                    {
                        title: '跟团号',
                        content: '1'
                    },
                    {
                        title: '商品名称',
                        content: '马来西亚猫山王B果2只装(白)+1;'
                    },
                    {
                        title: '商品种类数',
                        content: '1'
                    },
                    {
                        title: '团长备注',
                        content: ''
                    },
                    {
                        title: '订单备注',
                        content: ''
                    },
                    {
                        title: '支付时间',
                        content: '2020-12-17 00:01:37'
                    },
                    {
                        title: '物流方式',
                        content: '快递'
                    },
                    {
                        title: '收货人',
                        content: '张三'
                    },
                    {
                        title: '联系电话',
                        content: '19999999999'
                    },
                    {
                        title: '省',
                        content: '北京市'
                    },
                    {
                        title: '市',
                        content: '北京市'
                    },
                    {
                        title: '区',
                        content: '丰台区'
                    },
                    {
                        title: '详细地址',
                        content: '心愿小区6号楼809室'
                    }
                ],
                onlyExport72ToShip: true,
                fileType: n.ORDER,
                EXPORT_TEMPLATE_TYPE: n,
                showSendOther: false,
                checkAbnormalToken: true
            },
            ticket: '',
            taskTimer: 0,
            lifeTimes: {
                detached() {
                    this.clearTaskTimer();
                }
            },
            m: {
                cancel: function () {
                    var { trackingData: t, isFrom72ToShip: e } = this;
                    if (e && t.closeDialogFrom72) {
                        this.$click({
                            page_el_sn: t.closeDialogFrom72
                        });
                    }
                    this.t('cancel');
                },
                WH() {
                    var { trackingData: t, isFrom72ToShip: e } = this;
                    e
                        ? t.uploadLogisticsFrom72Btn &&
                          this.$click({
                              page_el_sn: t.uploadLogisticsFrom72Btn
                          })
                        : t.uploadLogisticsBtn &&
                          this.$click({
                              page_el_sn: t.uploadLogisticsBtn
                          });
                    this.t('onTapUploadLogistics', {
                        checkAbnormalToken: true
                    });
                },
                XE() {
                    this.t('onUpdateUploadShipStatus');
                },
                XF() {
                    var { isFrom72ToShip: t, onlyExport72ToShip: e, fileType: i } = this;
                    var n = {
                        endDate: e && t ? new Date().getTime() - 259200000 : new Date().getTime() + 86400000,
                        fileType: i
                    };
                    if (t) {
                        n.shippingAggregateStatus = 1;
                    }
                    return n;
                },
                XG() {
                    var { trackingData: t, isFrom72ToShip: e, fileType: i } = this;
                    e
                        ? t.exportToEmailFrom72Btn &&
                          this.$click({
                              page_el_sn: t.exportToEmailFrom72Btn
                          })
                        : t.exportToEmailBtn &&
                          this.$click({
                              page_el_sn: t.exportToEmailBtn
                          });
                    this.t('onDownloadTemplateChange', {
                        type: i,
                        postData: this.XF(),
                        needCheckExportPwd: true
                    });
                },
                W0() {
                    var { trackingData: t, isFrom72ToShip: e, fileType: i } = this;
                    e
                        ? t.copyDownloadLinkFrom72Btn &&
                          this.$click({
                              page_el_sn: t.copyDownloadLinkFrom72Btn
                          })
                        : t.copyDownloadLinkBtn &&
                          this.$click({
                              page_el_sn: t.copyDownloadLinkBtn
                          });
                    this.t('onCopyLogisticsTemplate', {
                        type: i,
                        postData: this.XF()
                    });
                },
                copyLogisticsTemplate: (0, e._)(function () {
                    var that = this;
                    var o = that.XF();
                    that.$showLoading();
                    return (0, e.G)(
                        (0, e.o)(
                            function () {
                                return (0, e.f)(
                                    that.$baseRequest(
                                        t(
                                            t({}, i.d5),
                                            {},
                                            {
                                                data: t(
                                                    {
                                                        activityNo: that.collectionActivityNo,
                                                        startDate: 0
                                                    },
                                                    o
                                                )
                                            }
                                        )
                                    ),
                                    function (t) {
                                        var i = (0, e.k)(t, 'result.ticket');
                                        if (i) {
                                            that.ticket = i;
                                            that.XH();
                                        }
                                    }
                                );
                            },
                            function (t) {
                                that.$hideLoading();
                                that.$showToast({
                                    title: t.errorMsg || '系统错误'
                                });
                            }
                        )
                    );
                }),
                clearTaskTimer() {
                    if (this.taskTimer) {
                        clearTimeout(this.taskTimer);
                    }
                },
                XH() {
                    var that = this;
                    this.clearTaskTimer();
                    this.taskTimer = setTimeout(
                        (0, e._)(function () {
                            return (0, e.f)(that.S(), function (i) {
                                (i = i || {}).status === e.js.SUCCEED
                                    ? (that.$hideLoading(),
                                      (0, e.P)({
                                          data: i.url
                                      }),
                                      that.cancel())
                                    : i.status === e.js.RUNNING
                                    ? that.XH()
                                    : (that.$hideLoading(), that.clearTaskTimer());
                            });
                        }),
                        2000
                    );
                },
                S() {
                    return this.$baseRequest(
                        t(
                            t({}, i.j),
                            {},
                            {
                                data: {
                                    ticket: this.ticket
                                }
                            }
                        )
                    )
                        .then((t) => t.result)
                        .catch(e.e);
                },
                WW() {
                    var { trackingData: t } = this;
                    if (t.copyAndGenLinkBtn) {
                        this.$click({
                            page_el_sn: t.copyAndGenLinkBtn
                        });
                    }
                    this.t('onGenShareLink');
                },
                XI(t) {
                    this.s({
                        onlyExport72ToShip: (0, e.g)(t, 'type')
                    });
                },
                XJ() {
                    this.s({
                        showSendOther: !this.showSendOther
                    });
                },
                XK(t) {
                    var { type: i } = (0, e.g)(t);
                    this.s({
                        fileType: i
                    });
                },
                XL() {
                    var { checkAbnormalToken: t } = this;
                    this.s({
                        checkAbnormalToken: !t
                    });
                },
                XM: (0, e._)(function () {
                    try {
                        this.s({
                            checkAbnormalToken: true
                        });
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                    }
                    return (0, e.f)();
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/orderManage/k/a.js'
    }
);
require('./packageToB/pages/orderManage/k/a.js');
__wxRoute = 'packageToB/pages/orderManage/l/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/orderManage/l/a.js';
define(
    'packageToB/pages/orderManage/l/a.js',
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
        var n = require('../../../c');
        (0, e.p)({
            b: [e.fd],
            p: {
                commentsCount: [1, 0],
                groupBaseInfo: [3, {}],
                trackingData: [3, {}]
            },
            d: {
                totalLevel: 0,
                MIN_GOOD_LEVEL: n.d6,
                starTwink: false,
                countTwink: false,
                hide: false
            },
            submited: false,
            lastCommentAnony: false,
            lifetimes: {
                attached() {
                    this.submited = false;
                }
            },
            m: {
                XN: (0, e._)(function (a) {
                    var that = this;
                    var { trackingData: i } = that;
                    that.$click({
                        page_el_sn: i.fastCommentBlock
                    });
                    var s = a.detail;
                    if (!(s < n.d6)) {
                        var { groupBaseInfo: r = {} } = that;
                        var { supplyActivityNo: c, supplyUserNo: u, activityNo: l } = r;
                        return (0, e.f)(that.cJ(), function (a) {
                            return (0, e.G)(
                                (0, e.o)(
                                    function () {
                                        (0, e.i)();
                                        return (0, e.f)(
                                            that.$baseRequest(
                                                t(
                                                    t({}, n.d7),
                                                    {},
                                                    {
                                                        data: {
                                                            score_act_no: l,
                                                            supplier_act_no: c,
                                                            supplier_act_uin: u,
                                                            total_score: s,
                                                            after_sale_score: s,
                                                            logistics_score: s,
                                                            qua_score: s,
                                                            is_anonymous: +a || 0
                                                        }
                                                    }
                                                )
                                            ),
                                            function () {
                                                (0, e.j)();
                                                that.s({
                                                    starTwink: !that.starTwink
                                                });
                                                return (0, e.f)((0, e.cP)(200), function () {
                                                    that.s({
                                                        totalLevel: s
                                                    });
                                                    return (0, e.f)((0, e.cP)(500), function () {
                                                        that.s({
                                                            countTwink: !that.countTwink
                                                        });
                                                        return (0, e.f)((0, e.cP)(200), function () {
                                                            that.s({
                                                                commentsCount: that.commentsCount + 1
                                                            });
                                                            return (0, e.f)((0, e.cP)(500), function () {
                                                                that.s({
                                                                    hide: !that.hide
                                                                });
                                                                return (0, e.f)((0, e.cP)(600), function () {
                                                                    that.t('onChangeScore', {
                                                                        level: s
                                                                    });
                                                                });
                                                            });
                                                        });
                                                    });
                                                });
                                            }
                                        );
                                    },
                                    function () {
                                        (0, e.j)();
                                    }
                                )
                            );
                        });
                    }
                    that.XO(s);
                }),
                XO(t) {
                    this.$addNextShowCallback(() => {
                        this.t('onRefresh');
                    });
                    (0, e.O)({
                        url: e.L.supplyComments,
                        params: {
                            total_lvevl: t,
                            user_no: (0, e.k)(this, 'data.groupBaseInfo.supplyUserNo') || '',
                            collection_activity_no: (0, e.k)(this, 'data.groupBaseInfo.activityNo') || '',
                            supply_activity_id: (0, e.k)(this, 'data.groupBaseInfo.supplyActivityNo') || ''
                        }
                    });
                },
                close() {
                    this.t('onClose');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/orderManage/l/a.js'
    }
);
require('./packageToB/pages/orderManage/l/a.js');
__wxRoute = 'packageToB/pages/orderManage/orderManage';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/orderManage/orderManage.js';
define(
    'packageToB/pages/orderManage/orderManage.js',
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

        var e = require('../../../@babel/runtime/a');
        var t = require('../../../@babel/runtime/w');
        var i = require('../../../c');
        var s = require('../../$/a5');
        var a = require('../../c');
        require('../../../n/bh/a');
        var r = i.dt[0];
        var o = t(
            {
                data: t(
                    {},
                    {
                        currentTab: r,
                        orderList: [],
                        firstLoaded: false,
                        isFetching: false,
                        hasMore: true,
                        searchValue: '',
                        keywordType: i.cG.ALL,
                        showRemarkPopover: false,
                        selectedRemarkFilter: i.cI[0],
                        REMARK_FILTER_LIST: i.cI
                    }
                )
            },
            {
                initTab() {
                    var { tab: e, ship_tab: t } = this.$query;
                    if (1 === parseInt(e, 10)) {
                        this.forwardAfterSaleList();
                    }
                    var s = parseInt(t, 10);
                    if (!Number.isNaN(s)) {
                        var a = (0, i.fn)(s, 'ship_tab');
                        if (a) {
                            this.setData({
                                currentTab: a
                            });
                        }
                    }
                },
                getListParams() {
                    var { selectExpress: e, currentTab: s, collectionActivityNo: a, selectedRemarkFilter: r } = this;
                    return t(
                        t(t({}, s.fetchParams || {}), r.fetchParams),
                        {},
                        {
                            activityNo: a,
                            selfSiteNo: e.siteNo,
                            keyWord: this.searchValue,
                            keywordType: this.keywordType || i.cG.ALL,
                            expressType: e.expressType,
                            skuIdList: this.skuIdList,
                            helpSellActivityNo: this.helpSellActivityNo,
                            helpSellUserNo: this.helpSellUserNo,
                            commissionType: this.isSiteCommission ? 1 : 0
                        }
                    );
                },
                updateTapOrderCount(e, t) {
                    this.orderTabListComp || (this.orderTabListComp = this.zpSelectComponent('#orderTabListComp') || null);
                    if (this.orderTabListComp) {
                        this.orderTabListComp._setTabCount(e, t);
                    }
                },
                getListHelper() {
                    this.listHelper ||
                        (this.listHelper = new i.ap({
                            uniqueKey: 'parentOrderSn'
                        }));
                    return this.listHelper;
                },
                initFirstPageOrderList: (0, i._)(function (e) {
                    if (void 0 === e) {
                        e = true;
                    }
                    var that = this;
                    that.pageNumber = 1;
                    if (!that.isFetching) {
                        if (e) {
                            that.$showLoading();
                        }
                        that.setData({
                            firstLoaded: false,
                            isFetching: true
                        });
                        var r = that.getListHelper();
                        r.reset();
                        var { currentTab: o } = that;
                        return (0, i.d)(
                            function () {
                                return o.isGroupBuy
                                    ? (0, i.a8)(
                                          that
                                              .getGroupBuyOrderList({
                                                  resetList: true
                                              })
                                              .catch(() => {})
                                      )
                                    : (0, i.a8)(
                                          that
                                              .$baseRequest(
                                                  t(
                                                      t({}, a.H),
                                                      {},
                                                      {
                                                          data: t(
                                                              t({}, that.getListParams()),
                                                              {},
                                                              {
                                                                  pageNumber: 1,
                                                                  pageSize: 10
                                                              }
                                                          ),
                                                          noErrorToast: true
                                                      }
                                                  )
                                              )
                                              .then((e) => {
                                                  var { list: t = [], total: a = 0 } = (null == e ? void 0 : e.result) || {};
                                                  that.updateTapOrderCount(o.subId, a || 0);
                                                  if (t && t.length > 0) {
                                                      that.pageNumber++;
                                                      var n = {
                                                          hasMore: t.length > 0,
                                                          orderList: r.formatListData(t.map(i.cM))
                                                      };
                                                      that.setData(n);
                                                  } else {
                                                      that.setData({
                                                          hasMore: false,
                                                          orderList: []
                                                      });
                                                  }
                                              })
                                              .catch(
                                                  (0, i._)(function (e) {
                                                      return (0, i.f)(
                                                          i.w.showModal({
                                                              title: e.errorMsg || '系统错误',
                                                              showCancel: false
                                                          }),
                                                          function () {
                                                              if (e.errorCode === a.cX) {
                                                                  that.handleFetchPermissionDenied();
                                                                  getCurrentPages().length <= 1
                                                                      ? (0, i.bk)({
                                                                            url: i.L.index
                                                                        })
                                                                      : (0, i.dy)();
                                                              }
                                                          }
                                                      );
                                                  })
                                              )
                                      );
                            },
                            function () {
                                if (e) {
                                    that.$hideLoading();
                                }
                                that.setData({
                                    firstLoaded: true,
                                    isFetching: false
                                });
                            }
                        );
                    }
                }),
                loadMoreOrderList: (0, i._)(function () {
                    var e = false;
                    var that = this;
                    if (!that.isFetching) {
                        that.setData({
                            isFetching: true,
                            loadMoreError: false
                        });
                        var r = that.getListHelper();
                        var { currentTab: o } = that;
                        return (0, i.d)(
                            function () {
                                if (o.isGroupBuy) {
                                    return (0, i.f)(
                                        that
                                            .getGroupBuyOrderList({
                                                showLoading: false
                                            })
                                            .catch(() => {}),
                                        function () {
                                            that.setData({
                                                isFetching: false
                                            });
                                            e = true;
                                        }
                                    );
                                }
                            },
                            function (n) {
                                if (e) {
                                    return n;
                                }
                                var { orderList: l } = that;
                                return (0, i.f)(
                                    that
                                        .$baseRequest(
                                            t(
                                                t({}, a.H),
                                                {},
                                                {
                                                    data: t(
                                                        t({}, that.getListParams()),
                                                        {},
                                                        {
                                                            pageNumber: that.pageNumber,
                                                            pageSize: 10
                                                        }
                                                    )
                                                }
                                            )
                                        )
                                        .then((e) => {
                                            var { list: t = [], total: a = 0 } = (null == e ? void 0 : e.result) || {};
                                            that.updateTapOrderCount(o.subId, a || 0);
                                            if (t && t.length > 0) {
                                                that.pageNumber++;
                                                var n = r.formatListData(t.map(i.cM));
                                                var c = {
                                                    hasMore: t.length > 0,
                                                    orderList: l.concat(n)
                                                };
                                                that.setData(c);
                                            } else {
                                                that.setData({
                                                    hasMore: false
                                                });
                                            }
                                        })
                                        .catch((e) => {
                                            if (e.errorCode === a.cX) {
                                                that.handleFetchPermissionDenied();
                                            }
                                            that.setData({
                                                loadMoreError: true
                                            });
                                        }),
                                    function () {
                                        that.setData({
                                            isFetching: false
                                        });
                                    }
                                );
                            }
                        );
                    }
                }),
                handleFetchPermissionDenied() {
                    this.setData({
                        hasMore: false
                    });
                },
                handleTabChange(e) {
                    var { tab: t, hasToast: i } = e.detail;
                    this.setData({
                        currentTab: t
                    });
                    this.initFirstPageOrderList(!i);
                },
                handleSetCurrentTab(e) {
                    this.setData({
                        currentTab: e.detail
                    });
                },
                updateListItem: (0, i._)(function (s) {
                    var that = this;
                    var { index: r, payload: o = {} } = s.detail;
                    if (o && o.isCancelFromB) {
                        setTimeout(() => {
                            that.goodsSelectorComp.resetData();
                        }, 3000);
                    }
                    var { orderList: n } = that;
                    var l = n[r];
                    if (l) {
                        return (0, i.f)(that.getOrderDetailItem(l).catch(i.e), function (i) {
                            if (null == i ? void 0 : i.parentOrderSn) {
                                var s = that.orderList.findIndex((e) => e.parentOrderSn === i.parentOrderSn);
                                if (s >= 0) {
                                    that.setData(e({}, 'orderList[' + s + ']', t(t({}, that.orderList[s]), i)));
                                }
                            }
                        });
                    }
                    that.$error({
                        msg: 'orderManage updateListItem error index',
                        data: {
                            index: r,
                            payload: o
                        },
                        e: new Error()
                    });
                }),
                updateListItemWithData(s) {
                    var { index: a, updateInfo: r } = (0, i.g)(s);
                    var o = this.orderList[a];
                    if (o) {
                        this.setData(e({}, 'orderList[' + a + ']', t(t({}, o), r)));
                    }
                },
                getOrderDetailItem: (0, i._)(function (e) {
                    var { parentOrderSn: s = '' } = e;
                    var that = this;
                    var { collectionActivityNo: o } = that;
                    return (0, i.o)(function () {
                        return (0, i.f)(
                            that.$baseRequest(
                                t(
                                    t({}, a.H),
                                    {},
                                    {
                                        data: {
                                            activityNo: o,
                                            pageNumber: 1,
                                            pageSize: 1,
                                            parentOrderSn: s,
                                            commissionType: that.isSiteCommission ? 1 : 0
                                        }
                                    }
                                )
                            ),
                            function (e) {
                                var { list: t = [] } = (null == e ? void 0 : e.result) || {};
                                return (0, i.cM)(t[0] || {});
                            }
                        );
                    }, i.q);
                }),
                getGroupBuyOrderList: (0, i._)(function (e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    var that = this;
                    var { showLoading: r = true, resetList: o = false } = e;
                    var { orderList: n = [], currentTab: l } = that;
                    if (r) {
                        that.$showLoading();
                    }
                    return (0, i.a8)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, a.cY),
                                    {},
                                    {
                                        data: t(
                                            t({}, that.getListParams()),
                                            {},
                                            {
                                                pageNumber: that.pageNumber,
                                                pageSize: 10
                                            }
                                        )
                                    }
                                )
                            )
                            .then((e) => {
                                that.isFetching = false;
                                if (r) {
                                    (0, i.j)();
                                }
                                var { list: t = [], total: a = 0 } = (null == e ? void 0 : e.result) || {};
                                var c = {};
                                t && t.length > 0
                                    ? (that.pageNumber++,
                                      Object.assign(c, {
                                          hasMore: t.length > 0,
                                          orderList: o ? t.map(i.cM) : n.concat(t.map(i.cM))
                                      }))
                                    : Object.assign(
                                          c,
                                          {
                                              hasMore: false
                                          },
                                          o
                                              ? {
                                                    orderList: []
                                                }
                                              : null
                                      );
                                that.setData(c);
                                that.updateTapOrderCount(l.subId, a);
                            })
                            .catch(() => {
                                that.isFetching = false;
                                if (r) {
                                    (0, i.j)();
                                }
                            })
                    );
                }),
                handleSearch: (0, i.bV)(function (e) {
                    var { value: t, type: s } = (0, i.g)(e);
                    if (this.goodsSelectorComp) {
                        this.goodsSelectorComp.resetData();
                    }
                    var a = this.setDefaultExpress();
                    this.setData(
                        {
                            skuIdList: [],
                            skuNameList: [],
                            searchValue: t,
                            keywordType: s,
                            helpSellActivityNo: '',
                            selectActivity: {},
                            helpSellUserNo: '',
                            selectExpress: a
                        },
                        () => {
                            this.refreshPageData();
                        }
                    );
                    return null;
                }, 500),
                openRemarkPopover() {
                    this.setData({
                        showRemarkPopover: true
                    });
                },
                handleRemarkPopover() {
                    this.setData({
                        showRemarkPopover: false
                    });
                },
                handleRemarkFilterChange(e) {
                    var { item: t } = (0, i.g)(e);
                    t.title !== this.selectedRemarkFilter.title
                        ? (this.setData({
                              selectedRemarkFilter: t,
                              showRemarkPopover: false
                          }),
                          this.refreshPageData())
                        : this.setData({
                              showRemarkPopover: false
                          });
                },
                forwardAfterSaleList() {
                    (0, i.O)({
                        url: i.L.afterSalesList,
                        params: {
                            activity_no: this.collectionActivityNo
                        }
                    });
                }
            }
        );
        var n = t(
            {
                data: {
                    orderCountWithoutCancel: 0,
                    totalAmount: 0,
                    orderRefundAmt: 0
                }
            },
            {
                getActivityStatistic: (0, i._)(function () {
                    var that = this;
                    var { selectActivity: s, activityType: r, isShareHelpSell: o, isSiteCommission: n, selectExpress: l } = that;
                    var c = {
                        activity_no: that.activityNo,
                        self_site_no: l.siteNo,
                        express_type: l.expressType
                    };
                    if (void 0 === c.express_type) {
                        c.express_type = '';
                    }
                    if (s) {
                        if (s.activityNo) {
                            c.activity_no = s.activityNo;
                        }
                        if (r === i.cm.SHRAE_HELP_SELL && s.helpSellUserNo) {
                            c.help_sell_user_no = s.helpSellUserNo;
                        }
                        if (s.filterHelpSell) {
                            c.filter_help_sell = s.filterHelpSell;
                        }
                    }
                    o ? (c.character = 2) : n && (c.character = 3);
                    return (0, i.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, a.cZ),
                                    {},
                                    {
                                        data: c
                                    }
                                )
                            )
                            .catch(() => ({})),
                        function (t) {
                            var { orderTotalAmount: s, orderCountWithoutCancel: a = 0, orderRefundAmt: r = 0 } = t || {};
                            that.setData({
                                totalAmount: i.N.price(s || 0, 100),
                                orderCountWithoutCancel: a,
                                orderRefundAmt: i.N.price(r || 0, 100)
                            });
                        }
                    );
                }),
                handleTapOrderSum() {
                    try {
                        i.w.showModal(a.c_.SUM);
                    } catch (e) {
                        console.log('CatchClause', e);
                        console.log('CatchClause', e);
                    }
                }
            }
        );
        var l = t(
            {
                data: {
                    isShareHelpSell: false,
                    isSiteCommission: false,
                    selectCommissionType: null,
                    commissionTabs: [],
                    changeCommissionSiteDrawerVisible: false
                }
            },
            {
                initShareAndSiteHelpSell() {
                    var e;
                    var { isShareHelpSell: t, isSiteCommission: i } = this;
                    var s = [];
                    if (i) {
                        s.push({
                            name: '我的自提点订单',
                            type: 1
                        });
                    }
                    if (t) {
                        s.push({
                            name: '分享帮卖订单',
                            type: 2
                        });
                    }
                    if (1 === s.length && i) {
                        s.pop();
                    }
                    e = (s[0] || {}).type || null;
                    this.setData({
                        isShareHelpSell: !i && t,
                        isSiteCommission: i,
                        selectCommissionType: e,
                        commissionTabs: s
                    });
                },
                _changeCommissionTabType(e) {
                    var { selectCommissionType: t } = this;
                    var i = e.type;
                    return (
                        t !== i &&
                        (1 === i
                            ? this.setData({
                                  selectCommissionType: e.type,
                                  isSiteCommission: true,
                                  isShareHelpSell: false
                              })
                            : 2 === i &&
                              this.setData({
                                  selectCommissionType: e.type,
                                  isSiteCommission: false,
                                  isShareHelpSell: true
                              }),
                        true)
                    );
                },
                openChangeCommissionSiteDrawer() {
                    this.setData({
                        changeCommissionSiteDrawerVisible: true
                    });
                },
                closeChangeCommissionSiteDrawer() {
                    this.setData({
                        changeCommissionSiteDrawerVisible: false
                    });
                },
                onAddressSiteChange(e) {
                    var { site: t } = e.detail;
                    this.setData(
                        {
                            skuIdList: [],
                            skuNameList: [],
                            selectExpress: t,
                            searchValue: '',
                            keywordType: i.cG.ALL
                        },
                        () => {
                            this.refreshPageData();
                        }
                    );
                }
            }
        );
        var c = t(
            {
                data: {
                    supplyCommentsInfo: void 0,
                    SUPPLY_COMMENTS_STATUS: a.c$,
                    manualCloseSupplyComments: false
                }
            },
            {
                handleToSupplyComments() {
                    var { supplyCommentsInfo: e } = this;
                    if (e && e.showScoreEntry !== a.c$.HIDE) {
                        this.$click({
                            page_el_sn: a.cl.supplyComments.entryBtnEle
                        });
                        this.$addNextShowCallback(() => {
                            this.handleSupplyCommentsRefresh();
                        });
                        (0, i.O)({
                            url: e.showScoreEntry === a.c$.EDIT ? i.L.supplyCommentFeeds : i.L.supplyComments,
                            params: {
                                user_no: (0, i.k)(this, 'data.groupBaseInfo.supplyUserNo') || '',
                                collection_activity_no: this.activityNo,
                                supply_activity_id: (0, i.k)(this, 'data.groupBaseInfo.supplyActivityNo') || ''
                            }
                        });
                    }
                },
                checkSupplyComments: function () {
                    var that = this;
                    return (0, i.f)(
                        (0, i.o)(function () {
                            var { groupBaseInfo: s } = that;
                            if (s.supplyUserNo) {
                                return (0, i.f)(
                                    that.$baseRequest(
                                        t(
                                            t({}, a.d0),
                                            {},
                                            {
                                                data: {
                                                    activity_no: that.activityNo,
                                                    supplier_activity_no: s.supplyActivityNo,
                                                    supplier_uin: s.supplyUserNo
                                                }
                                            }
                                        )
                                    ),
                                    function (t) {
                                        var { showScoreCard: s, showScoreEntry: r, scoreNum: o } = (0, i.k)(t, 'result');
                                        that.setData({
                                            supplyCommentsInfo: {
                                                showScoreCard: s,
                                                showScoreEntry: r,
                                                scoreNum: o,
                                                entryText: r === a.c$.CREATE ? '评价' : '查看评价',
                                                animation: ''
                                            }
                                        });
                                    }
                                );
                            }
                        }, i.q)
                    );
                },
                handleSupplyCommentsChangeScore: (0, i._)(function (e) {
                    var that = this;
                    var { level: s } = (0, i.g)(e);
                    that.setData({
                        'supplyCommentsInfo.animation': 'twink'
                    });
                    return (0, i.f)((0, i.cP)(200), function () {
                        that.setData({
                            'supplyCommentsInfo.showScoreCard': false,
                            'supplyCommentsInfo.showScoreEntry': a.c$.EDIT,
                            'supplyCommentsInfo.scoreNum': s,
                            'supplyCommentsInfo.entryText': '已评' + s + '颗星'
                        });
                        return (0, i.f)((0, i.cP)(1300), function () {
                            that.setData({
                                'supplyCommentsInfo.entryText': '查看评价'
                            });
                        });
                    });
                }),
                handleSupplyCommentsRefresh() {
                    this.checkSupplyComments();
                },
                handleSupplyCommentsEntryImpr() {
                    this.$impr({
                        page_el_sn: a.cl.supplyComments.entryBtnEle
                    });
                },
                handleSupplyCommentsBlockImpr() {
                    this.$impr({
                        page_el_sn: a.cl.supplyComments.fastCommentBlock
                    });
                }
            }
        );
        var p = {
            activityNo: '',
            helpSellUserNo: ''
        };
        (0, s.p)({
            pageProperties: i.dl,
            mixins: [i.h9, i.gf, o, a.d1, n, l, c],
            data: {
                orderMgrPerm: false,
                ready: false,
                isSiteCommission: false,
                isShareHelpSell: false,
                canAfterSales: false,
                groupBaseInfo: {},
                ACTION_PROP: i.bJ,
                trackingData: a.cl,
                showCollectionTitle: false,
                expressList: [],
                isOnlyMention: false,
                isShipExpress: false,
                selectExpress: a.cS,
                showChangeOrderMask: false,
                siteLabel: '自提点',
                userInfo: {},
                collectionActivityNo: '',
                helpSellUserNo: '',
                activityType: 0,
                viewGroupbalance: true,
                isCommunity: false,
                isLocalLife: false,
                isDistributionActivity: false,
                isHelpDistributionActivity: false,
                isDistributionFreePricing: false,
                selectActivity: t({}, p),
                helpSellActivityNo: '',
                orderTitleText: '我的团订单',
                skuIdList: [],
                skuNameList: [],
                canRefund: true,
                isJoinOrderRecordExist: false,
                shieldGoToActivity: false,
                isWheelActivity: false,
                toShipRemindCount: 0,
                supplyInfo: null,
                $gray: {
                    orderListIgnoreEmoji: false
                },
                showTipsDataModal: false,
                tipsData: {},
                ORDER_TAB_MAP: i.cE
            },
            query: {},
            activityNo: '',
            firstInit: false,
            pageNumber: 1,
            isFetching: false,
            goodsSelectorComp: null,
            bottomBar: null,
            onSignIn: (0, i._)(function () {
                var that = this;
                (0, i.g2)();
                that.query = that.$query;
                that.activityNo = that.query.collection_activity_no || '';
                that.setData({
                    collectionActivityNo: that.activityNo
                });
                that.$showLoading();
                return (0, i.f)(Promise.all([that.queryActivityRole(that.activityNo), that.initAdminPerm()]), function (i) {
                    var [s, a] = i;
                    that.$hideLoading();
                    that.setData(
                        t(
                            t(
                                {
                                    ready: true
                                },
                                s
                            ),
                            a
                        )
                    );
                    if (a.orderMgrPerm) {
                        that.goodsSelectorComp = that.zpSelectComponent('#goodsSelectorComp') || null;
                        that.bottomBar = that.zpSelectComponent('#bottomBar') || null;
                        that.initShareAndSiteHelpSell();
                        that.initTab();
                        that.initData();
                        that.initExtraInfo();
                    }
                });
            }),
            queryActivityRole: (0, i._)(function (e) {
                return (0, i.f)(
                    (0, a.I)({
                        data: {
                            collectionActivityNo: e
                        }
                    }).catch(i.e),
                    function (e) {
                        var t = {
                            canAfterSales: true
                        };
                        if ((e = e || {}).isSelfSiteManager) {
                            t.isSiteCommission = true;
                            t.canAfterSales = false;
                        }
                        if (e.isSharedOrganizer) {
                            t.isShareHelpSell = true;
                            t.canAfterSales = false;
                        }
                        return t;
                    }
                );
            }),
            initAdminPerm: (0, i._)(function () {
                var that = this;
                return (0, i.f)(that.queryMyAdminPerm(), function () {
                    return {
                        viewGroupbalance: that.checkPerm('view_groupbalance', false),
                        viewSupplyInfo: that.checkPerm('jump_supply_act_in_act', false),
                        orderMgrPerm: that.checkPerm('order_management', false)
                    };
                });
            }),
            initExtraInfo() {
                this.checkShowTitle();
            },
            queryBaseGroup() {
                return this.$baseRequest(
                    t(
                        t({}, i.jv),
                        {},
                        {
                            data: {
                                collectionActivityNo: this.activityNo
                            }
                        }
                    )
                )
                    .then(function (e) {
                        if (void 0 === e) {
                            e = {};
                        }
                        return e.result;
                    })
                    .catch(() => {});
            },
            initData: (0, i._)(function () {
                var that = this;
                var { isShareHelpSell: t, isSiteCommission: s } = that;
                return (0, i.d)(
                    function () {
                        return t || s
                            ? (that.getActivityStatistic(),
                              that.initFirstPageOrderList(),
                              (0, i.D)(function () {
                                  if (t) {
                                      return (0, i.f)(that.queryBaseGroup(), function (t) {
                                          that.querySupplyInfo(t.userNo);
                                      });
                                  }
                              }))
                            : (0, i.f)(
                                  Promise.all([
                                      that.queryBaseGroup(),
                                      (0, a.c)({
                                          data: {
                                              activity_no: that.activityNo,
                                              filter_help_sell: 0
                                          }
                                      })
                                  ]),
                                  function (t) {
                                      var [s, a] = t;
                                      var { expressStatsList: r = [] } = a || {};
                                      var { activityType: o, isSupplierGroup: n, canMultiLevelHelpSell: l, displayType: c, subActivityType: p } = s || {};
                                      var u = p === i.S.COMMUNITY_PUBLIC;
                                      var h = p === i.S.LOCAL_LIFE;
                                      that.setData({
                                          isSupplierGroup: n,
                                          groupBaseInfo: s,
                                          activityType: o,
                                          isCommunity: u,
                                          isLocalLife: h,
                                          siteLabel: u ? '小区' : '自提点',
                                          canMultiLevelHelpSell: l,
                                          isWheelActivity: c === i.bG.wheel,
                                          shieldGoToActivity: that.isShieldGoToActivity(c)
                                      });
                                      that.setBottomBarData(r);
                                      that.getActivityStatistic();
                                      that.initFirstPageOrderList();
                                      that.getCouponStatisticsInfo();
                                      that.getHelpSellInfo(s);
                                      that.checkIsDistributionFreePricing(s);
                                      that.check72ToShipStatus();
                                  }
                              );
                    },
                    function () {
                        that.firstInit = true;
                        that.initGroupBuyStatus();
                    }
                );
            }),
            initGroupBuyStatus: (0, i._)(function () {
                var that = this;
                var { collectionActivityNo: s } = that;
                return (0, i.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, a.n),
                                {},
                                {
                                    data: {
                                        activity_no: s
                                    }
                                }
                            )
                        )
                        .catch((e) => e),
                    function (t) {
                        if (t && t.success) {
                            var {
                                result: { isJoinOrderRecordExist: i = false }
                            } = t;
                            that.setData({
                                isJoinOrderRecordExist: i
                            });
                        }
                    }
                );
            }),
            getHelpSellInfo(e) {
                var { activityType: t, supplyUserNo: s, canMultiCopyHs: a, helpSellRelationType: r } = e || {};
                if (t === i.cm.DISTRIBUTION || t === i.cm.SHRAE_HELP_SELL || (t === i.cm.DISTRIBUTION_HELPER && a)) {
                    this.setData({
                        isDistributionActivity: true
                    });
                }
                if (t === i.cm.DISTRIBUTION_HELPER) {
                    this.setData({
                        isHelpDistributionActivity: true
                    });
                    if (r === i.cu.NEW_GUIDE_GROUP) {
                        return;
                    }
                    this.querySupplyInfo(s);
                    this.checkSupplyComments();
                }
            },
            checkIsDistributionFreePricing(e) {
                var { supplyTypeList: t } = e || {};
                if ((t || []).indexOf(i.j4.DISTRIBUTION_FREE_PRICING) >= 0) {
                    this.setData({
                        isDistributionFreePricing: true
                    });
                }
            },
            querySupplyInfo: (0, i._)(function (e) {
                var that = this;
                if (e) {
                    return (0, i.f)(
                        (0, a.d2)({
                            data: {
                                userNo: e
                            }
                        }),
                        function (e) {
                            var { avatar: i, nickname: s } = e || {};
                            that.setData({
                                supplyInfo: {
                                    supplyAvatar: i,
                                    supplyUserName: s
                                }
                            });
                        }
                    );
                }
            }),
            refreshPageData() {
                this.getActivityStatistic();
                this.initFirstPageOrderList();
            },
            getInitialCondition() {
                var e;
                null === (e = this.goodsSelectorComp) || void 0 === e || e.resetData();
                var s = this.setDefaultExpress();
                return {
                    skuIdList: [],
                    skuNameList: [],
                    currentTab: r,
                    searchValue: '',
                    keywordType: i.cG.ALL,
                    helpSellActivityNo: '',
                    helpSellUserNo: '',
                    selectActivity: t({}, p),
                    selectExpress: s
                };
            },
            getCouponStatisticsInfo: (0, i._)(function () {
                var that = this;
                var { collectionActivityNo: s } = that || {};
                return (0, i.f)(
                    that.$baseRequest(
                        t(
                            t({}, a.bS),
                            {},
                            {
                                data: {
                                    activity_no: s,
                                    coupon_type: 1
                                }
                            }
                        )
                    ),
                    function (t) {
                        t = t || {};
                        that.setData({
                            subsidyNumber: i.N.price(t.couponAmt, 100),
                            couponCount: t.couponCount
                        });
                    }
                );
            }),
            setBottomBarData(e) {
                var t = 1 === e.length && e[0].expressType === i.bE.mention;
                var s = e.length > 1 || t;
                var a = e.some((e) => e.expressType === i.bE.express || e.expressType === i.bE.local);
                this.setData({
                    expressList: e,
                    isOnlyMention: t,
                    isShipExpress: a,
                    canShowExpressSelector: s
                });
                this.setDefaultExpress(true);
            },
            setDefaultExpress(e) {
                if (void 0 === e) {
                    e = false;
                }
                var t;
                var { isOnlyMention: i, siteLabel: s } = this;
                t = i
                    ? {
                          displayName: '全部' + s,
                          expressType: '',
                          siteNo: '',
                          siteName: '全部' + s
                      }
                    : a.cS;
                if (e) {
                    this.setData({
                        selectExpress: t
                    });
                }
                this.refreshExpressSelector();
                return t;
            },
            handleDeal72ToShip() {
                this.bottomBar = this.zpSelectComponent('#bottomBar');
                if (this.bottomBar) {
                    this.bottomBar.handleDeal72ToShip();
                }
            },
            loadMoreFunc() {
                this.loadMoreOrderList();
            },
            handleGoodsSelector(e) {
                var { skuIdList: t, skuNameList: s } = (0, i.g)(e);
                this.setData(
                    {
                        skuIdList: t,
                        skuNameList: s,
                        searchValue: '',
                        keywordType: i.cG.ALL
                    },
                    () => {
                        this.initFirstPageOrderList(false);
                    }
                );
            },
            refreshTabList() {
                this.setData(t({}, this.getInitialCondition()), () => {
                    this.initFirstPageOrderList(false);
                    this.check72ToShipStatus();
                });
            },
            onPullDownRefresh() {
                this.firstInit && this.orderMgrPerm
                    ? this.setData(t({}, this.getInitialCondition()), () => {
                          this.refreshPageData();
                          if (this.goodsSelectorComp) {
                              this.goodsSelectorComp.resetData({
                                  resetExpend: true
                              });
                          }
                          this.check72ToShipStatus();
                          setTimeout(() => {
                              uni.stopPullDownRefresh();
                          });
                      })
                    : setTimeout(() => {
                          uni.stopPullDownRefresh();
                      });
            },
            refreshExpressSelector() {
                var e = this.zpSelectComponent('#expressSelectorComp') || null;
                if (e) {
                    e.refresh();
                }
            },
            openChangeOrderMask() {
                this.setData({
                    showChangeOrderMask: true
                });
            },
            closeChangeOrderMask() {
                this.setData({
                    showChangeOrderMask: false
                });
            },
            handleClickCommissionType(e) {
                var { tab: t } = (0, i.g)(e);
                if (this._changeCommissionTabType(t)) {
                    this.setData(
                        {
                            selectExpress: a.cS,
                            skuIdList: [],
                            skuNameList: []
                        },
                        () => {
                            this.initFirstPageOrderList(true);
                            this.getActivityStatistic();
                        }
                    );
                }
            },
            changeActivityNo(e) {
                var { item: t } = (0, i.g)(e);
                var { activityNo: s, helpSellUserNo: a } = t;
                var r = this.setDefaultExpress();
                this.setData(
                    {
                        skuIdList: [],
                        skuNameList: [],
                        selectActivity: t,
                        helpSellActivityNo: s || '',
                        helpSellUserNo: a || '',
                        searchValue: '',
                        keywordType: i.cG.ALL,
                        selectExpress: r
                    },
                    () => {
                        this.refreshPageData();
                    }
                );
                this.closeChangeOrderMask();
            },
            openExpressSelector() {
                this.setData({
                    expressSelectorVisible: true
                });
            },
            onExpressChange(e) {
                var t = e.detail;
                this.setData(
                    {
                        skuIdList: [],
                        skuNameList: [],
                        selectExpress: t,
                        searchValue: '',
                        keywordType: i.cG.ALL
                    },
                    () => {
                        this.refreshPageData();
                    }
                );
            },
            closeExpressSelector() {
                this.setData({
                    expressSelectorVisible: false
                });
            },
            checkShowTitle() {
                var e = getCurrentPages() || [];
                e.pop();
                this.setData({
                    showCollectionTitle: !e[e.length - 1]
                });
            },
            goToActivity() {
                this.shieldGoToActivity ||
                    (0, i.O)({
                        url: i.L.chainDetail,
                        params: {
                            collection_activity_no: this.activityNo
                        }
                    });
            },
            isShieldGoToActivity: (e) => [i.bG.pointMall, i.bG.wheel].includes(e),
            handleClose72ToShip() {
                i.w.setStorageSync('62', new Date().getTime());
            },
            check72ToShipStatus: (0, i._)(function () {
                var that = this;
                var { collectionActivityNo: s, isShipExpress: r } = that;
                var o = i.w.getStorageSync('62');
                var n = new Date().getTime() - o > 86400000;
                return (function () {
                    if (r && n) {
                        var o = new Date().getTime() - 259200000;
                        return (0, i.f)(
                            that
                                .$baseRequest(
                                    t(
                                        t({}, a.d3),
                                        {},
                                        {
                                            data: {
                                                activity_no: s,
                                                start_date: 0,
                                                end_date: o
                                            },
                                            noErrorToast: true
                                        }
                                    )
                                )
                                .catch(() => {}),
                            function (t) {
                                if (t && t.success) {
                                    var { result: i } = t;
                                    var { total: s = 0 } = i || {};
                                    that.setData({
                                        toShipRemindCount: s
                                    });
                                }
                            }
                        );
                    }
                })();
            }),
            closeShowTipsDataModal() {
                this.setData({
                    showTipsDataModal: false
                });
            },
            handleTapOrderMoney() {
                var { groupBaseInfo: e } = this;
                var t = 9 === e.subActivityType ? a.c_.ACG_MONEY : a.c_.MONEY;
                this.setData({
                    tipsData: t,
                    showTipsDataModal: true
                });
            },
            handleOrderRefund() {
                var { groupBaseInfo: e } = this;
                var t = 9 === e.subActivityType ? a.c_.ACG_CANCEL : a.c_.REFUND;
                this.setData({
                    tipsData: t,
                    showTipsDataModal: true
                });
            },
            handleToCheckOrderPay() {
                var e;
                var t;
                var { groupBaseInfo: s } = this;
                var { activityNo: a, title: r } = s;
                null === (e = this.$currentPage) || void 0 === e || e.$eventChannel.cancel(19);
                null === (t = this.$currentPage) ||
                    void 0 === t ||
                    t.$eventChannel.emitPromise(19, {
                        selectActivity: {
                            activityNo: a,
                            activityTitle: r,
                            tagName: r,
                            id: a,
                            fetchParams: {
                                activityNo: a
                            }
                        }
                    });
                (0, i.O)({
                    url: i.L.checkAcgOrderPay
                });
            },
            navToVirtualNotice() {
                (0, i.T)({
                    pageName: 'ktt_virtual_phone_notice'
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/orderManage/orderManage.js'
    }
);
require('./packageToB/pages/orderManage/orderManage.js');
