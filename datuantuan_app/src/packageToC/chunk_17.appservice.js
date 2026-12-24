$gwx14_XC_9 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_9 || [];
        function gz$gwx14_XC_9_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'isFromActivity']],
                    [
                        [2, '!'],
                        [[7], [3, 'isBrand']]
                    ]
                ]);
                Z([3, 'tz']);
                Z([3, 'gk']);
                Z([[7], [3, 'isBrand']]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'visibleArr']], [3, 'length']],
                    [1, 1]
                ]);
                Z([
                    a,
                    [3, 'a3i '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'visibleArr']], [3, 'length']],
                            [1, 2]
                        ],
                        [1, 'a2x'],
                        [1, '']
                    ]
                ]);
                Z([a, [3, 'margin-top: '], [[7], [3, 'marginTop']]]);
                Z([[6], [[7], [3, 'wordMouthInfo']], [3, 'markId']]);
                Z([[6], [[7], [3, 'tracking']], [3, 'publicPraiseCell']]);
                Z([3, 'tC']);
                Z([3, 'a2y']);
                Z(z[8]);
                Z([3, 'heightFix']);
                Z([[6], [[7], [3, 'wordMouthInfo']], [3, 'iconUrl']]);
                Z([3, 'a3s']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'wordMouthInfo']], [3, 'status']],
                        [[6], [[7], [3, 'PUBLIC_PRAISR_STATUS']], [3, 'LOCKED']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'showPraiseInfo']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '||'],
                        [[7], [3, 'showSupplyIntro']],
                        [[7], [3, 'helpSellApplyIsUnderReview']]
                    ],
                    [[7], [3, 'isFromActivity']]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'helpSellApplyIsUnderReview']],
                    [1, 'showApplyToast'],
                    [1, 'e9']
                ]);
                Z([3, 'a3k']);
                Z([[7], [3, 'helpSellApplyIsUnderReview']]);
                Z([[7], [3, 'showHelpSellBtn']]);
                Z([[6], [[7], [3, 'vipEntryInfo']], [3, 'visible']]);
                Z([3, 'onImpr']);
                Z([3, 'GROUP_VIP_ENTRY']);
                Z([
                    [2, '!'],
                    [[7], [3, 'mallStyle']]
                ]);
                Z([3, 'goToMyMemberCard']);
                Z([
                    a,
                    [3, 'a2y vip '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'vipEntryInfo']], [3, 'vipRuleStatus']],
                            [[6], [[7], [3, 'VIP_STATUS_MAP']], [3, 'CLOSED']]
                        ],
                        [1, 'a3h'],
                        [1, '']
                    ]
                ]);
                Z(z[23]);
                Z([
                    [2, '!'],
                    [[7], [3, 'disableVipForward']]
                ]);
                Z(z[25]);
                Z([a, [3, 'a3p vip '], z[26][2]]);
                Z(z[23]);
                Z(z[28]);
                Z([[6], [[7], [3, 'pointMallEntryInfo']], [3, 'visible']]);
                Z(z[22]);
                Z([3, 'GROUP_POINT_MALL_ENTRY']);
                Z([
                    [2, '=='],
                    [[6], [[7], [3, 'visibleArr']], [3, 'length']],
                    [1, 1]
                ]);
                Z(z[16]);
                Z(z[17]);
                Z(z[18]);
                Z(z[19]);
                Z(z[21]);
                Z(z[22]);
                Z([3, 'VIP_ENTRY']);
                Z([3, 'width: 100%']);
                Z(z[25]);
                Z([a, [3, 'a2y vip-ext-cls a26 vip '], z[26][2]]);
                Z(z[43]);
                Z([3, 'a27']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'vipEntryInfo']], [3, 'vipRuleStatus']],
                    [[6], [[7], [3, 'VIP_STATUS_MAP']], [3, 'OPEN']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'vipEntryInfo']], [3, 'vipRuleStatus']],
                    [[6], [[7], [3, 'VIP_STATUS_MAP']], [3, 'CLOSED']]
                ]);
                Z(z[28]);
                Z(z[33]);
                Z(z[22]);
                Z([3, 'POINT_MALL_ENTRY']);
                Z(z[44]);
                Z(z[7]);
                Z(z[8]);
                Z(z[44]);
                Z(z[9]);
                Z([3, 'a2y a26 ll']);
                Z(z[8]);
                Z([[7], [3, 'showPraiseInfo']]);
                Z(z[48]);
                Z(z[12]);
                Z(z[13]);
                Z(z[14]);
                Z([[6], [[7], [3, 'bubbleList']], [3, 'length']]);
                Z(z[48]);
                Z(z[12]);
                Z(z[13]);
                Z(z[14]);
                Z([[6], [[7], [3, 'reputationData']], [3, 'isUnlk']]);
                Z([[6], [[7], [3, 'reputationData']], [3, 'shpRtoDiff']]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'reputationData']], [3, 'shpRto']],
                    [
                        [2, '-'],
                        [1, 1]
                    ]
                ]);
                Z([[6], [[7], [3, 'reputationData']], [3, 'weightedCrtAfsRtoDiff']]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'reputationData']], [3, 'weightedCrtAfsRto']],
                    [
                        [2, '-'],
                        [1, 1]
                    ]
                ]);
                Z([[6], [[7], [3, 'reputationData']], [3, 'scrCnt']]);
                Z([[6], [[7], [3, 'reputationData']], [3, 'ngtiveScrRtoDiff']]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'reputationData']], [3, 'ngtiveScrRto']],
                    [
                        [2, '-'],
                        [1, 1]
                    ]
                ]);
                Z(z[20]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '!'],
                                [[7], [3, 'isBrand']]
                            ],
                            [[7], [3, 'reputationHintVisible']]
                        ],
                        [[6], [[7], [3, 'wordMouthInfo']], [3, 'markId']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'showPraiseInfo']]
                    ]
                ]);
                Z([[7], [3, 'auditHelpSell']]);
                Z([3, 'bC']);
                Z([3, 'submitApplyHelpSellDialog']);
                Z([[7], [3, 'captainData']]);
                Z([[7], [3, 'showPublicPraise']]);
                Z([3, 'handleShowPublicPraise']);
                Z([[7], [3, 'publicPraiseInfo']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1;
        }
        function gz$gwx14_XC_9_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_9_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_9_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_9_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '$onPageViewTouchEnd']);
                Z([3, 'g7c']);
                Z([
                    [12],
                    [[6], [[7], [3, 'style']], [3, 'attachCssVars']],
                    [
                        [5],
                        [
                            [8],
                            'isAcgTheme',
                            [
                                [2, '==='],
                                [[7], [3, 'subActivityType']],
                                [1, 9]
                            ]
                        ]
                    ]
                ]);
                Z([3, '我的']);
                Z([[6], [[7], [3, 'organizer']], [3, 'userNo']]);
                Z([[7], [3, 'collectionActivityNo']]);
                Z([[6], [[7], [3, 'ACTION_PROP']], [3, 'MY_ORDER_LIST_OF_ACTIVITY']]);
                Z(z[5]);
                Z(z[5]);
                Z([3, 'dy']);
                Z([3, 'fo']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'organizer']], [3, 'avatar']],
                    [1, 'wx/f49c']
                ]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'organizer']], [3, 'userName']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'vipInfo']], [3, 'visible']],
                    [[6], [[7], [3, 'pointMallInfo']], [3, 'visible']]
                ]);
                Z([3, '_g']);
                Z([3, '_h']);
                Z([[7], [3, 'pointMallInfo']]);
                Z([[7], [3, 'vipInfo']]);
                Z([3, 'tab']);
                Z([[7], [3, 'TABS']]);
                Z([3, 'index']);
                Z([3, 'handleTabChange']);
                Z([
                    a,
                    [3, 'tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'tab']], [3, 'tabKey']],
                            [[7], [3, 'activeTabKey']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'tab']], [3, 'tabKey']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'tab']], [3, 'isUnPaid']],
                    [[7], [3, 'hasUnPaidOrder']]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'activeTabKey']],
                        [[6], [[7], [3, 'TAB_KEY']], [3, 'ORDER']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'activeTabKey']],
                        [[6], [[7], [3, 'TAB_KEY']], [3, 'TO_PAY']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'orderList']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'orderList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'loadOrderList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'pageLoading']]);
                Z([3, '']);
                Z([1, 250]);
                Z([[7], [3, 'orderList']]);
                Z([3, 'parentOrderSn']);
                Z([3, 'onPublishShareOrder']);
                Z([3, 'selectEditRemark']);
                Z([3, 'qO']);
                Z([3, 'updateOrderListItem']);
                Z([[6], [[7], [3, '$gray']], [3, 'orderListIgnoreEmoji']]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([1, false]);
                Z([[7], [3, 'trackingInfo']]);
                Z(z[32]);
                Z([3, 'order']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'subActivityType']],
                        [1, 9]
                    ],
                    [1, 'https://promotion.pddpic.com/promo/ktt/wx/34e8.png.slim.png'],
                    [1, 'https://promotion.pddpic.com/promo/ktt/wx/5a3a.png.slim.png']
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeTabKey']],
                    [[6], [[7], [3, 'TAB_KEY']], [3, 'COUPON']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'couponList']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'couponList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'Y4']);
                Z(z[30]);
                Z(z[31]);
                Z(z[32]);
                Z(z[33]);
                Z([[7], [3, 'couponList']]);
                Z(z[22]);
                Z(z[42]);
                Z([3, '暂无优惠']);
                Z([3, 'goods']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'subActivityType']],
                        [1, 9]
                    ],
                    [1, 'https://promotion.pddpic.com/promo/ktt/wx/5266.png.slim.png'],
                    [1, 'https://promotion.pddpic.com/promo/ktt/wx/5a3a.png.slim.png']
                ]);
                Z(z[6]);
                Z([[7], [3, 'TRACKING_INFO']]);
                Z(z[6]);
                Z([3, 'g05']);
                Z([3, 'hot-sell-block']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [
                                [2, '||'],
                                [[7], [3, 'hasActivity']],
                                [
                                    [2, '&&'],
                                    [
                                        [2, '==='],
                                        [[7], [3, 'activeTabKey']],
                                        [[6], [[7], [3, 'TAB_KEY']], [3, 'ORDER']]
                                    ],
                                    [[6], [[7], [3, 'orderList']], [3, 'length']]
                                ]
                            ],
                            [
                                [2, '&&'],
                                [
                                    [2, '==='],
                                    [[7], [3, 'activeTabKey']],
                                    [[6], [[7], [3, 'TAB_KEY']], [3, 'COUPON']]
                                ],
                                [[6], [[7], [3, 'couponList']], [3, 'length']]
                            ]
                        ],
                        [[6], [[7], [3, 'activityFeedList']], [3, 'length']]
                    ],
                    [
                        [2, '&&'],
                        [[7], [3, 'hotFeedsInited']],
                        [[7], [3, 'hasMoreHotFeeds']]
                    ]
                ]);
                Z([[7], [3, 'remarkDialogVisible']]);
                Z([3, 'hideRemarkDialog']);
                Z([3, 'submitRemark']);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'selectItem']], [3, 'buyerMemo']]
                    ]
                ]);
                Z([[6], [[7], [3, 'selectItem']], [3, 'buyerMemo']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'selectItem']], [3, 'ownerUserNo']],
                    [[7], [3, 'dialogShow']]
                ]);
                Z([3, 'closeDialog']);
                Z(z[6]);
                Z([[7], [3, 'publicNumber']]);
                Z([[7], [3, 'dialogShow']]);
                Z([[6], [[7], [3, 'selectItem']], [3, 'ownerUserNo']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_9_2);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_9_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_9 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_9 = true;
        var x = ['./packageToC/$/ey.wxml', 'ex.wxml', 'ez.wxml', './packageToC/pages/personCenterToC/personCenterToC.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_9_1();
            var aRP = _v();
            _(r, aRP);
            if (_oz(z, 0, e, s, gg)) {
                aRP.wxVkey = 1;
                var bUP = e_[x[0]].j;
                _ic(x[1], e_, x[0], e, s, aRP, gg);
                bUP.pop();
            } else {
                aRP.wxVkey = 2;
                var oVP = _mz(z, 'v', ['bindtouchstart', 1, 'class', 1], [], e, s, gg);
                var xWP = _v();
                _(oVP, xWP);
                if (_oz(z, 3, e, s, gg)) {
                    xWP.wxVkey = 1;
                    var fYP = e_[x[0]].j;
                    _ic(x[2], e_, x[0], e, s, xWP, gg);
                    fYP.pop();
                } else if (_oz(z, 4, e, s, gg)) {
                    xWP.wxVkey = 2;
                    var cZP = _mz(z, 'v', ['class', 5, 'style', 1], [], e, s, gg);
                    var h1P = _v();
                    _(cZP, h1P);
                    if (_oz(z, 7, e, s, gg)) {
                        h1P.wxVkey = 1;
                        var a6P = _mz(z, 'e', ['useNew', -1, 'log', 8], [], e, s, gg);
                        var t7P = _mz(z, 'v', ['bindtap', 9, 'class', 1, 'data-log', 2], [], e, s, gg);
                        var b9P = _mz(z, 'a', ['mode', 12, 'src', 1, 'vClass', 2], [], e, s, gg);
                        _(t7P, b9P);
                        var e8P = _v();
                        _(t7P, e8P);
                        if (_oz(z, 15, e, s, gg)) {
                            e8P.wxVkey = 1;
                        }
                        e8P.wxXCkey = 1;
                        _(a6P, t7P);
                        _(h1P, a6P);
                    }
                    var o2P = _v();
                    _(cZP, o2P);
                    if (_oz(z, 16, e, s, gg)) {
                        o2P.wxVkey = 1;
                        var o0P = _mz(z, 'v', ['bindtap', 17, 'class', 1], [], e, s, gg);
                        var xAQ = _v();
                        _(o0P, xAQ);
                        if (_oz(z, 19, e, s, gg)) {
                            xAQ.wxVkey = 1;
                        }
                        xAQ.wxXCkey = 1;
                        _(o2P, o0P);
                    }
                    var c3P = _v();
                    _(cZP, c3P);
                    if (_oz(z, 20, e, s, gg)) {
                        c3P.wxVkey = 1;
                    }
                    var o4P = _v();
                    _(cZP, o4P);
                    if (_oz(z, 21, e, s, gg)) {
                        o4P.wxVkey = 1;
                        var oBQ = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 22, 'data-tracking-key', 1], [], e, s, gg);
                        var fCQ = _v();
                        _(oBQ, fCQ);
                        if (_oz(z, 24, e, s, gg)) {
                            fCQ.wxVkey = 1;
                            var cDQ = _mz(z, 'v', ['bindtap', 25, 'class', 1, 'data-tracking-key', 2], [], e, s, gg);
                            var hEQ = _v();
                            _(cDQ, hEQ);
                            if (_oz(z, 28, e, s, gg)) {
                                hEQ.wxVkey = 1;
                            }
                            hEQ.wxXCkey = 1;
                            _(fCQ, cDQ);
                        } else {
                            fCQ.wxVkey = 2;
                            var oFQ = _mz(z, 'v', ['bindtap', 29, 'class', 1, 'data-tracking-key', 2], [], e, s, gg);
                            var cGQ = _v();
                            _(oFQ, cGQ);
                            if (_oz(z, 32, e, s, gg)) {
                                cGQ.wxVkey = 1;
                            }
                            cGQ.wxXCkey = 1;
                            _(fCQ, oFQ);
                        }
                        fCQ.wxXCkey = 1;
                        _(o4P, oBQ);
                    }
                    var l5P = _v();
                    _(cZP, l5P);
                    if (_oz(z, 33, e, s, gg)) {
                        l5P.wxVkey = 1;
                        var oHQ = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 34, 'data-tracking-key', 1], [], e, s, gg);
                        _(l5P, oHQ);
                    }
                    h1P.wxXCkey = 1;
                    h1P.wxXCkey = 3;
                    o2P.wxXCkey = 1;
                    c3P.wxXCkey = 1;
                    o4P.wxXCkey = 1;
                    o4P.wxXCkey = 3;
                    l5P.wxXCkey = 1;
                    l5P.wxXCkey = 3;
                    _(xWP, cZP);
                } else if (_oz(z, 36, e, s, gg)) {
                    xWP.wxVkey = 3;
                    var lIQ = _v();
                    _(xWP, lIQ);
                    if (_oz(z, 37, e, s, gg)) {
                        lIQ.wxVkey = 1;
                        var tKQ = _mz(z, 'v', ['bindtap', 38, 'class', 1], [], e, s, gg);
                        var eLQ = _v();
                        _(tKQ, eLQ);
                        if (_oz(z, 40, e, s, gg)) {
                            eLQ.wxVkey = 1;
                        }
                        eLQ.wxXCkey = 1;
                        _(lIQ, tKQ);
                    }
                    var aJQ = _v();
                    _(xWP, aJQ);
                    if (_oz(z, 41, e, s, gg)) {
                        aJQ.wxVkey = 1;
                        var bMQ = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 42, 'data-tracking-key', 1, 'style', 2], [], e, s, gg);
                        var oNQ = _mz(z, 'v', ['bindtap', 45, 'class', 1, 'data-tracking-key', 2], [], e, s, gg);
                        var oPQ = _n('v');
                        _rz(z, oPQ, 'class', 48, e, s, gg);
                        var fQQ = _v();
                        _(oPQ, fQQ);
                        if (_oz(z, 49, e, s, gg)) {
                            fQQ.wxVkey = 1;
                        }
                        var cRQ = _v();
                        _(oPQ, cRQ);
                        if (_oz(z, 50, e, s, gg)) {
                            cRQ.wxVkey = 1;
                        }
                        fQQ.wxXCkey = 1;
                        cRQ.wxXCkey = 1;
                        _(oNQ, oPQ);
                        var xOQ = _v();
                        _(oNQ, xOQ);
                        if (_oz(z, 51, e, s, gg)) {
                            xOQ.wxVkey = 1;
                        }
                        xOQ.wxXCkey = 1;
                        _(bMQ, oNQ);
                        _(aJQ, bMQ);
                    } else if (_oz(z, 52, e, s, gg)) {
                        aJQ.wxVkey = 2;
                        var hSQ = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 53, 'data-tracking-key', 1, 'style', 2], [], e, s, gg);
                        _(aJQ, hSQ);
                    } else if (_oz(z, 56, e, s, gg)) {
                        aJQ.wxVkey = 3;
                        var oTQ = _mz(z, 'e', ['useNew', -1, 'log', 57, 'style', 1], [], e, s, gg);
                        var cUQ = _mz(z, 'v', ['bindtap', 59, 'class', 1, 'data-log', 2], [], e, s, gg);
                        var oVQ = _v();
                        _(cUQ, oVQ);
                        if (_oz(z, 62, e, s, gg)) {
                            oVQ.wxVkey = 1;
                            var lWQ = _n('v');
                            _rz(z, lWQ, 'class', 63, e, s, gg);
                            var tYQ = _mz(z, 'a', ['mode', 64, 'src', 1, 'vClass', 2], [], e, s, gg);
                            _(lWQ, tYQ);
                            var aXQ = _v();
                            _(lWQ, aXQ);
                            if (_oz(z, 67, e, s, gg)) {
                                aXQ.wxVkey = 1;
                            }
                            aXQ.wxXCkey = 1;
                            _(oVQ, lWQ);
                        } else {
                            oVQ.wxVkey = 2;
                            var eZQ = _n('v');
                            _rz(z, eZQ, 'class', 68, e, s, gg);
                            var o2Q = _mz(z, 'a', ['mode', 69, 'src', 1, 'vClass', 2], [], e, s, gg);
                            _(eZQ, o2Q);
                            var b1Q = _v();
                            _(eZQ, b1Q);
                            if (_oz(z, 72, e, s, gg)) {
                                b1Q.wxVkey = 1;
                            } else if (_oz(z, 73, e, s, gg)) {
                                b1Q.wxVkey = 2;
                                var x3Q = _v();
                                _(b1Q, x3Q);
                                if (_oz(z, 74, e, s, gg)) {
                                    x3Q.wxVkey = 1;
                                }
                                x3Q.wxXCkey = 1;
                            } else if (_oz(z, 75, e, s, gg)) {
                                b1Q.wxVkey = 3;
                                var o4Q = _v();
                                _(b1Q, o4Q);
                                if (_oz(z, 76, e, s, gg)) {
                                    o4Q.wxVkey = 1;
                                }
                                o4Q.wxXCkey = 1;
                            } else if (_oz(z, 77, e, s, gg)) {
                                b1Q.wxVkey = 4;
                            } else if (_oz(z, 78, e, s, gg)) {
                                b1Q.wxVkey = 5;
                                var f5Q = _v();
                                _(b1Q, f5Q);
                                if (_oz(z, 79, e, s, gg)) {
                                    f5Q.wxVkey = 1;
                                }
                                f5Q.wxXCkey = 1;
                            }
                            b1Q.wxXCkey = 1;
                            _(oVQ, eZQ);
                        }
                        oVQ.wxXCkey = 1;
                        oVQ.wxXCkey = 3;
                        oVQ.wxXCkey = 3;
                        _(oTQ, cUQ);
                        _(aJQ, oTQ);
                    } else if (_oz(z, 80, e, s, gg)) {
                        aJQ.wxVkey = 4;
                    }
                    lIQ.wxXCkey = 1;
                    aJQ.wxXCkey = 1;
                    aJQ.wxXCkey = 3;
                    aJQ.wxXCkey = 3;
                    aJQ.wxXCkey = 3;
                }
                var oXP = _v();
                _(oVP, oXP);
                if (_oz(z, 81, e, s, gg)) {
                    oXP.wxVkey = 1;
                }
                xWP.wxXCkey = 1;
                xWP.wxXCkey = 3;
                xWP.wxXCkey = 3;
                oXP.wxXCkey = 1;
                _(aRP, oVP);
            }
            var tSP = _v();
            _(r, tSP);
            if (_oz(z, 82, e, s, gg)) {
                tSP.wxVkey = 1;
                var c6Q = _mz(z, 'ea', ['isFromApplyHelpSell', -1, 'bind:close', 83, 'bind:submit', 1, 'organizer', 2], [], e, s, gg);
                _(tSP, c6Q);
            }
            var eTP = _v();
            _(r, eTP);
            if (_oz(z, 86, e, s, gg)) {
                eTP.wxVkey = 1;
                var h7Q = _mz(z, 'eb', ['bind:close', 87, 'publicPraiseInfo', 1], [], e, s, gg);
                _(eTP, h7Q);
            }
            aRP.wxXCkey = 1;
            aRP.wxXCkey = 3;
            tSP.wxXCkey = 1;
            tSP.wxXCkey = 3;
            eTP.wxXCkey = 1;
            eTP.wxXCkey = 3;
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[3]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_9_2();
            var c9Q = _n('r');
            _rz(z, c9Q, 'style', 0, e, s, gg);
            var aBR = _mz(z, 'v', ['bind:touchend', 1, 'class', 1, 'style', 2], [], e, s, gg);
            var xGR = _mz(z, 'el', ['usePlace', -1, 'title', 4], [], e, s, gg);
            _(aBR, xGR);
            var tCR = _v();
            _(aBR, tCR);
            if (_oz(z, 5, e, s, gg)) {
                tCR.wxVkey = 1;
                var oHR = _mz(z, 'cs', ['collectionActivityNo', 6, 'publicNumber', 1, 'refresh', 2, 'userNo', 3], [], e, s, gg);
                _(tCR, oHR);
            }
            var fIR = _n('v');
            _rz(z, fIR, 'class', 10, e, s, gg);
            var hKR = _n('v');
            _rz(z, hKR, 'class', 11, e, s, gg);
            var cMR = _mz(z, 'a', ['src', 12, 'vClass', 1], [], e, s, gg);
            _(hKR, cMR);
            var oLR = _v();
            _(hKR, oLR);
            if (_oz(z, 14, e, s, gg)) {
                oLR.wxVkey = 1;
            }
            oLR.wxXCkey = 1;
            _(fIR, hKR);
            var cJR = _v();
            _(fIR, cJR);
            if (_oz(z, 15, e, s, gg)) {
                cJR.wxVkey = 1;
                var oNR = _mz(z, 'jn', ['bind:goToMyMemberCard', 16, 'bind:goToPointMall', 1, 'pointMallEntryInfo', 2, 'vipEntryInfo', 3], [], e, s, gg);
                _(cJR, oNR);
            }
            cJR.wxXCkey = 1;
            cJR.wxXCkey = 3;
            _(aBR, fIR);
            var lOR = _v();
            _(aBR, lOR);
            var aPR = function (eRR, tQR, bSR, gg) {
                var xUR = _mz(z, 'v', ['bind:tap', 23, 'class', 1, 'data-tab-key', 2], [], eRR, tQR, gg);
                var oVR = _v();
                _(xUR, oVR);
                if (_oz(z, 26, eRR, tQR, gg)) {
                    oVR.wxVkey = 1;
                }
                oVR.wxXCkey = 1;
                _(bSR, xUR);
                return bSR;
            };
            lOR.wxXCkey = 2;
            _2z(z, 21, aPR, e, s, gg, lOR, 'tab', 'index', 'index');
            var eDR = _v();
            _(aBR, eDR);
            if (_oz(z, 27, e, s, gg)) {
                eDR.wxVkey = 1;
                var fWR = _v();
                _(eDR, fWR);
                if (_oz(z, 28, e, s, gg)) {
                    fWR.wxVkey = 1;
                    var cXR = _mz(z, 's', ['bind:loadMore', 29, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                    var hYR = _v();
                    _(cXR, hYR);
                    var oZR = function (o2R, c1R, l3R, gg) {
                        var t5R = _mz(
                            z,
                            'b2',
                            [
                                'fromMyOrderList',
                                -1,
                                'needAutoSendCard',
                                -1,
                                'bind:onPublishShareOrder',
                                36,
                                'bind:remark',
                                1,
                                'bind:remove',
                                2,
                                'bind:update',
                                3,
                                'ignoreEmoji',
                                4,
                                'index',
                                5,
                                'item',
                                6,
                                'showActivity',
                                7,
                                'tracking',
                                8
                            ],
                            [],
                            o2R,
                            c1R,
                            gg
                        );
                        _(l3R, t5R);
                        return l3R;
                    };
                    hYR.wxXCkey = 4;
                    _2z(z, 34, oZR, e, s, gg, hYR, 'item', 'index', 'parentOrderSn');
                    _(fWR, cXR);
                } else {
                    fWR.wxVkey = 2;
                    var e6R = _mz(z, 'bw', ['hintText', 45, 'type', 1, 'url', 2], [], e, s, gg);
                    _(fWR, e6R);
                }
                fWR.wxXCkey = 1;
                fWR.wxXCkey = 3;
                fWR.wxXCkey = 3;
            } else if (_oz(z, 48, e, s, gg)) {
                eDR.wxVkey = 2;
                var b7R = _v();
                _(eDR, b7R);
                if (_oz(z, 49, e, s, gg)) {
                    b7R.wxVkey = 1;
                    var o8R = _mz(z, 's', ['bind:loadMore', 50, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                    var x9R = _v();
                    _(o8R, x9R);
                    var o0R = function (cBS, fAS, hCS, gg) {
                        var cES = _mz(z, 'vg', ['hideUseBtn', -1, 'item', 57], [], cBS, fAS, gg);
                        _(hCS, cES);
                        return hCS;
                    };
                    x9R.wxXCkey = 4;
                    _2z(z, 55, o0R, e, s, gg, x9R, 'item', 'index', 'index');
                    _(b7R, o8R);
                } else {
                    b7R.wxVkey = 2;
                    var oFS = _mz(z, 'bw', ['hintText', 58, 'type', 1, 'url', 2], [], e, s, gg);
                    _(b7R, oFS);
                }
                b7R.wxXCkey = 1;
                b7R.wxXCkey = 3;
                b7R.wxXCkey = 3;
            }
            var bER = _v();
            _(aBR, bER);
            if (_oz(z, 61, e, s, gg)) {
                bER.wxVkey = 1;
                var lGS = _mz(z, 'f6', ['customLoad', -1, 'TRACKING_INFO', 62, 'collectionActivityNo', 1, 'externalClass', 2, 'id', 3], [], e, s, gg);
                _(bER, lGS);
            }
            var oFR = _v();
            _(aBR, oFR);
            if (_oz(z, 66, e, s, gg)) {
                oFR.wxVkey = 1;
                var aHS = _n('t');
                _(oFR, aHS);
            }
            tCR.wxXCkey = 1;
            tCR.wxXCkey = 3;
            eDR.wxXCkey = 1;
            eDR.wxXCkey = 3;
            eDR.wxXCkey = 3;
            bER.wxXCkey = 1;
            bER.wxXCkey = 3;
            oFR.wxXCkey = 1;
            oFR.wxXCkey = 3;
            _(c9Q, aBR);
            var o0Q = _v();
            _(c9Q, o0Q);
            if (_oz(z, 67, e, s, gg)) {
                o0Q.wxVkey = 1;
                var tIS = _mz(z, 'ct', ['bind:close', 68, 'bind:submit', 1, 'isModify', 2, 'remark', 3], [], e, s, gg);
                _(o0Q, tIS);
            }
            var lAR = _v();
            _(c9Q, lAR);
            if (_oz(z, 72, e, s, gg)) {
                lAR.wxVkey = 1;
                var eJS = _mz(z, 'cs', ['bind:closeDialog', 73, 'collectionActivityNo', 1, 'publicNumber', 2, 'refresh', 3, 'userNo', 4], [], e, s, gg);
                _(lAR, eJS);
            }
            var bKS = _n('an');
            _rz(z, bKS, 'id', 78, e, s, gg);
            _(c9Q, bKS);
            o0Q.wxXCkey = 1;
            o0Q.wxXCkey = 3;
            lAR.wxXCkey = 1;
            lAR.wxXCkey = 3;
            _(r, c9Q);
            return r;
        };
        e_[x[3]] = {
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
                g = '$gwx14_XC_9';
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
    $gwx14_XC_9();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/ey.wxml'] = [$gwx14_XC_9, './packageToC/$/ey.wxml'];
} else {
    __wxAppCode__['packageToC/$/ey.wxml'] = $gwx14_XC_9('./packageToC/$/ey.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/personCenterToC/personCenterToC.wxml'] = [$gwx14_XC_9, './packageToC/pages/personCenterToC/personCenterToC.wxml'];
} else {
    __wxAppCode__['packageToC/pages/personCenterToC/personCenterToC.wxml'] = $gwx14_XC_9('./packageToC/pages/personCenterToC/personCenterToC.wxml');
}
__wxRoute = 'packageToC/$/ey';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/$/ey.js';
define(
    'packageToC/$/ey.js',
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

        var i = require('../../@babel/runtime/w');
        var t = require('../../@babel/runtime/a');
        var e = require('ih');
        var s = require('ig');
        var r = require('../../c');
        var l = require('ar');
        require('../../n/bh/a');
        var a = require('d');
        var n = require('b8');
        var o = require('x');
        var { screenWidth: h } = (0, r.b4)();
        var p = t(
            t(
                t({}, r.f1.page_sn, {
                    GROUP_POINT_MALL_ENTRY: 4415459,
                    POINT_MALL_ENTRY: 4415457,
                    GROUP_VIP_ENTRY: 4415458,
                    VIP_ENTRY: 4415456
                }),
                r.f3.page_sn,
                r.a1
            ),
            r.f2.page_sn,
            l.c
        );
        var c = (0, r.I)(48);
        var d = {
            HAD_RECEIVE: 1,
            LOCKED: 0
        };
        (0, r.p)({
            externalClasses: ['vip-ext-cls', 'vip-ext-right-arrow-cls'],
            b: [
                (0, r.bI)({
                    mapState: {
                        userInfo: r.bL
                    }
                }),
                r.cd,
                a.b,
                n.a,
                o.p
            ],
            scrollWidth: 0,
            p: {
                mallStyle: [2, false],
                userNo: [0, ''],
                isSelf: [2, false],
                showHelpSellBtn: [
                    2,
                    false,
                    function (i) {
                        if (i) {
                            this.$impr({
                                page_el_sn: l.c.recommendHelpSellBtnEle,
                                extParams: {}
                            });
                        }
                    }
                ],
                isHelpSell: [2, false],
                helpSellApplyIsUnderReview: [
                    2,
                    false,
                    function () {
                        this.tB();
                    }
                ],
                isFromActivity: [2, false],
                isFromCaptain: [2, false],
                showSupplyIntro: [
                    2,
                    false,
                    function () {
                        this.tB();
                    }
                ],
                isB: [2, false],
                markExtInfo: [
                    4,
                    [],
                    function (t) {
                        if (t) {
                            var e = (0, r.f0)(t);
                            if (e) {
                                var { subType: s, status: l } = e || {};
                                var a = l === d.LOCKED ? 62 : s;
                                this.s({
                                    wordMouthInfo: i(
                                        i({}, (0, r.f0)(t)),
                                        {},
                                        {
                                            iconUrl: (r.cp[a] || {}).icon || r.cp.defaultIcon
                                        }
                                    )
                                });
                            }
                        }
                    }
                ],
                vipEntryInfo: [
                    3,
                    {},
                    function () {
                        this.tB();
                    }
                ],
                pointMallEntryInfo: [
                    3,
                    {},
                    function () {
                        this.tB();
                    }
                ],
                isBrand: [2, false],
                captainData: [3, {}],
                marginTop: [0, ''],
                disableVipForward: [2, false],
                hidePositiveInfo: [2, false]
            },
            d: {
                VIP_STATUS_MAP: e.V,
                POINT_MALL_STATUS: s.P,
                PUBLIC_PRAISR_STATUS: d,
                visibleArr: [],
                recommendHelpSellBtnEle: l.c.recommendHelpSellBtnEle,
                reputationHintVisible: false,
                tracking: {},
                showPraiseInfo: false,
                publicPraiseInfo: {},
                hasNoScoreList: false,
                auditHelpSell: false,
                bubbleList: [],
                innerTrackLeft: 0,
                wordMouthInfo: {},
                showPublicPraise: false
            },
            lifetimes: {
                created() {
                    this.scrollWidth = 0;
                },
                ready() {
                    this.tx();
                    var { userInfo: i, wordMouthInfo: e, isHelpSell: s, isSelf: l, isB: a, userNo: n } = this;
                    if (e && e.markId) {
                        s || (i.isStrictCaptain && !l && !a)
                            ? (this.s({
                                  showPraiseInfo: true
                              }),
                              this.bY(n))
                            : this.loadExrcsInfo();
                    }
                    var o = this.$currentPage;
                    if (o) {
                        var h = o.pageProperties.page_sn;
                        this.s({
                            tracking:
                                t(
                                    t({}, r.f1.page_sn, {
                                        publicPraiseCell: 5493764
                                    }),
                                    r.f2.page_sn,
                                    {
                                        publicPraiseCell: 6215768
                                    }
                                )[h] || {}
                        });
                    }
                }
            },
            m: {
                tx() {
                    uni.getStorage({
                        key: '82',
                        success: (i) => {
                            if (i.data && i.data + 604800000 < new Date()) {
                                this.ty();
                            }
                        },
                        fail: () => {
                            this.ty();
                        }
                    });
                },
                tm() {
                    this.t('showRecommendDialog');
                    this.$click({
                        page_el_sn: l.c.recommendHelpSellBtnEle,
                        extParams: {}
                    });
                },
                ty() {
                    this.s({
                        reputationHintVisible: true
                    });
                    uni.setStorage({
                        key: '82',
                        data: Date.now()
                    });
                },
                tz() {
                    this.s({
                        reputationHintVisible: false
                    });
                },
                goToMyMemberCard(i) {
                    this.onClick(i);
                    this.t('goToMyMemberCard');
                },
                goToPointMall(i) {
                    this.onClick(i);
                    this.t('goToPointMall');
                },
                onClick(i) {
                    var { trackingKey: t } = (0, r.g)(i);
                    var e = this.tA();
                    var s = p[e];
                    var l = null == s ? void 0 : s[t];
                    if (l) {
                        this.$click({
                            page_el_sn: l
                        });
                    }
                },
                onImpr(i) {
                    var { trackingKey: t } = (0, r.g)(i);
                    var e = this.tA();
                    var s = p[e];
                    var l = null == s ? void 0 : s[t];
                    if (l) {
                        this.$impr({
                            page_el_sn: l
                        });
                    }
                },
                tA() {
                    return this.$currentPage && this.$currentPage.pageProperties ? this.$currentPage.pageProperties.page_sn : '';
                },
                showApplyToast() {
                    (0, r.h)({
                        title: '团长审核中，请耐心等待',
                        icon: 'none'
                    });
                },
                tB() {
                    var {
                        markExtInfo: i,
                        showHelpSellBtn: t,
                        isHelpSell: e,
                        helpSellApplyIsUnderReview: s,
                        isFromActivity: l,
                        isFromCaptain: a,
                        isSelf: n,
                        hidePositiveInfo: o,
                        pointMallEntryInfo: h,
                        isBrand: p,
                        showSupplyIntro: c,
                        wordMouthInfo: d
                    } = this;
                    if (p && 'number' == typeof (null == h ? void 0 : h.point)) {
                        this.pointMallEntryInfo.point = h.point.toFixed(0);
                    }
                    var u = !!(0, r.k)(d, 'markId');
                    l
                        ? ((a && u && !o) || (a && n)) && ((this.vipEntryInfo.visible = false), (this.pointMallEntryInfo.visible = false))
                        : (s || c || t || u || (l && e) || (a && e && u && !o) || (a && n)) && ((this.vipEntryInfo.visible = false), (this.pointMallEntryInfo.visible = false));
                    if (o || a) {
                        u = false;
                    }
                    var f = t && n;
                    var I = [l && (c || s), f, u, this.vipEntryInfo.visible, this.pointMallEntryInfo.visible].filter((i) => !!i);
                    var v = [
                        u ? 'hadHelpSellTag' : '',
                        this.vipEntryInfo.visible ? 'vipEntryInfo' : '',
                        this.pointMallEntryInfo.visible ? 'pointMallEntryInfo' : '',
                        f ? 'showHelpSellBtn' : ''
                    ].filter((i) => !!i);
                    this.s(
                        {
                            markExtInfo: u ? i : [],
                            visibleArr: I,
                            visibleItemArr: v,
                            vipEntryInfo: this.vipEntryInfo,
                            pointMallEntryInfo: this.pointMallEntryInfo
                        },
                        () => {
                            this.tD();
                        }
                    );
                },
                tC(i) {
                    var { isHelpSell: t, userNo: e, isB: s, userInfo: l } = this;
                    this.standardLogClick(i);
                    t && e
                        ? (0, r.O)({
                              url: r.L.evaluateSingleSupply,
                              params: {
                                  user_no: e,
                                  need_back: 1
                              }
                          })
                        : s
                        ? (0, r.T)({
                              pageName: 'ktt_help_sell_word_of_mouth'
                          })
                        : l.isStrictCaptain
                        ? this.handleShowPublicPraise()
                        : (0, r.O)({
                              url: r.L.hsAllComments
                          });
                },
                handleShowPublicPraise() {
                    this.s({
                        showPublicPraise: !this.showPublicPraise
                    });
                },
                handleScroll(i) {
                    if (this.tE()) {
                        var { scrollLeft: t } = (0, r.g)(i);
                        var e = (t / this.scrollWidth) * c;
                        this.s({
                            innerTrackLeft: e
                        });
                    }
                },
                showRecommendHelpSellDialog() {
                    (0, r.O)({
                        url: r.L.setRecoCommison
                    });
                },
                tD() {
                    if (this.tE()) {
                        var i = uni.createSelectorQuery().in(this);
                        i.select('#banner-wrap').boundingClientRect();
                        i.exec((i) => {
                            if (i && i[0]) {
                                var { width: t } = i[0];
                                this.scrollWidth = t - h;
                            }
                        });
                    }
                },
                tE() {
                    var { isBrand: i, visibleArr: t, isFromActivity: e } = this;
                    return i && (null == t ? void 0 : t.length) > 2 && e;
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/$/ey.js'
    }
);
require('./packageToC/$/ey.js');
__wxRoute = 'packageToC/pages/personCenterToC/personCenterToC';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/personCenterToC/personCenterToC.js';
define(
    'packageToC/pages/personCenterToC/personCenterToC.js',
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

        var t = require('../../../@babel/runtime/w');
        var e = require('../../../c');
        var i = require('../../$/ju');
        var a = require('../../$/i7');
        var r = require('../../c');
        var o = require('../../$/ll');
        var n = require('../../$/ig');
        var s = require('../../$/ih');
        var u = require('../../$/f9');
        var c = require('../../$/km');
        var l = {
            ORDER: 1,
            COUPON: 2,
            TO_PAY: 3
        };
        var d = [
            {
                tabKey: l.ORDER,
                tabDesc: '跟团订单'
            },
            {
                tabKey: l.TO_PAY,
                tabDesc: '待支付',
                isUnPaid: true
            },
            {
                tabKey: l.COUPON,
                tabDesc: '跟团优惠'
            }
        ];
        var v = d.filter((t) => (null == t ? void 0 : t.tabKey) !== l.TO_PAY);
        (0, e.f_)({
            pageProperties: {
                page_sn: 85010,
                page_name: 'ktt_person_center_to_c'
            },
            behaviors: [e.e9, e.ea, e.fc],
            initProperties: {
                pageNumber: 1,
                query: {},
                offset: void 0
            },
            data: {
                POINT_MALL_STATUS: n.P,
                VIP_STATUS_MAP: s.V,
                ACTION_PROP: e.bJ,
                publicNumber: e.bJ.INDEX_ORDER,
                dialogShow: false,
                trackingInfo: {
                    groupBuyShareBtn: 4960545,
                    closeOrderBtn: 4962096,
                    goPayBtn: 4962116,
                    closeOrderReason: 4962244
                },
                TRACKING_INFO: {
                    HOT_FEED_ITEM_IMPR: 5458606,
                    HOT_FEED_ITEM_CLICK: 5458607
                },
                pageLoading: true,
                status: '',
                hasMore: true,
                orderList: [],
                isCaptain: false,
                selectItem: {},
                selectIndex: -1,
                ActivityStatus: e.M,
                collectionActivityNo: '',
                orderTab: true,
                couponTab: false,
                vipInfo: {},
                pointMallInfo: {},
                hasUnPaidOrder: false,
                TAB_KEY: l,
                TABS: v,
                COUPON_STATUS_TAGS: u.C,
                activeTabKey: d[0].tabKey,
                activeCouponStatus: e.ee.UNUSED,
                couponList: [],
                subActivityType: e.S.NORMAL,
                $gray: {
                    orderListIgnoreEmoji: false
                },
                organizer: {}
            },
            methods: {
                onSign: (0, e._)(function (t) {
                    if (void 0 === t) {
                        t = {};
                    }
                    var that = this;
                    var a = (null == t ? void 0 : t.collection_activity_no) || '';
                    that.query = {
                        collectionActivityNo: a
                    };
                    if (9 === Number(null == t ? void 0 : t.sub_activity_type)) {
                        (0, e.b5)((0, e.eN)(true));
                        that.s({
                            subActivityType: 9
                        });
                    }
                    that.s({
                        activeTabKey: +t.tab_key || d[0].tabKey
                    });
                    (0, e.g2)();
                    return (0, e.a8)(that.initData());
                }),
                initData: (0, e._)(function () {
                    var that = this;
                    that.s({
                        pageLoading: true,
                        collectionActivityNo: that.query.collectionActivityNo
                    });
                    that.$showLoading({
                        title: '加载中'
                    });
                    that.s({
                        TABS: d
                    });
                    return (0, e.f)(that.loadActivityInfo(), function () {
                        return (0, e.f)(that._e(), function () {
                            that._d();
                            that._f();
                            that.$hideLoading();
                            that.s({
                                pageLoading: false
                            });
                            that.reloadHotFeeds();
                        });
                    });
                }),
                reloadHotFeeds() {
                    var t;
                    var e;
                    null === (e = null === (t = this.zpSelectComponent('#hot-sell-block')) || void 0 === t ? void 0 : t.reloadHotFeeds) || void 0 === e || e.call(t);
                },
                loadActivityInfo: (0, e._)(function () {
                    var i;
                    var r = false;
                    var that = this;
                    var { collectionActivityNo: n } = that.query;
                    return (0, e.n)(
                        (0, e.o)(
                            function () {
                                return (0, e.f)(
                                    (0, e.b)(
                                        t(
                                            t({}, a.g),
                                            {},
                                            {
                                                data: {
                                                    collectionActivityNo: n
                                                }
                                            }
                                        )
                                    ),
                                    function (t) {
                                        i = t;
                                    }
                                );
                            },
                            function () {
                                (0, e.h)({
                                    title: '团购不存在',
                                    icon: 'none'
                                });
                                return (0, e.f)((0, e.cP)(1000), function () {
                                    getCurrentPages().length > 1
                                        ? (0, e.dy)()
                                        : (0, e.O)({
                                              url: e.L.index
                                          });
                                    r = true;
                                });
                            }
                        ),
                        function (t) {
                            if (r) {
                                return t;
                            }
                            var { organizer: a, subActivityType: n } = (i && (null == i ? void 0 : i.result)) || {};
                            if (9 === n) {
                                (0, e.b5)((0, e.eN)(true));
                            }
                            that.s({
                                organizer: a || {},
                                isCaptain: (0, e.cf)((a || {}).userNo),
                                subActivityType: n
                            });
                        }
                    );
                }),
                _c() {
                    var { activeTabKey: t, subActivityType: i } = this;
                    return t === l.TO_PAY ? (i === e.S.ACG_GOODS ? r.ag : r.ah) : c.o;
                },
                _d: (0, e._)(function () {
                    var that = this;
                    var { collectionActivityNo: a } = that.query;
                    return (0, e.G)(
                        (0, e.o)(function () {
                            var { subActivityType: o } = that;
                            var n = o === e.S.ACG_GOODS ? r.ag : r.ah;
                            return (0, e.f)(
                                that.$baseRequest(
                                    t(
                                        t({}, n),
                                        {},
                                        {
                                            data: {
                                                activityNo: a,
                                                pageSize: 1,
                                                pageNumber: 1
                                            }
                                        }
                                    )
                                ),
                                function (t) {
                                    var a = (0, e.k)(t, 'result.list') || [];
                                    that.s({
                                        hasUnPaidOrder: a.length > 0
                                    });
                                }
                            );
                        }, e.q)
                    );
                }),
                loadOrderList: (0, e._)(function () {
                    var that = this;
                    var { collectionActivityNo: a } = that.query;
                    var r = 1 === that.pageNumber;
                    return (0, e.G)(
                        (0, e.o)(function () {
                            return (0, e.f)(
                                (0, e.b)(
                                    t(
                                        t({}, that._c()),
                                        {},
                                        {
                                            data: {
                                                activityNo: a,
                                                pageSize: 10,
                                                pageNumber: that.pageNumber++
                                            }
                                        }
                                    )
                                ),
                                function (t) {
                                    var a = ((0, e.k)(t, 'result.list') || []).map(e.ec);
                                    var o = {};
                                    o.hasMore = !!a.length;
                                    o.orderList = r ? a : (that.orderList || []).concat(a);
                                    that.s(o);
                                }
                            );
                        }, e.q)
                    );
                }),
                _e() {
                    var { activeTabKey: t } = this;
                    this.s({
                        hasMore: true
                    });
                    t === l.COUPON ? ((this.offset = 0), this.Y4()) : ((this.pageNumber = 1), this.loadOrderList());
                },
                Y4: (0, e._)(function () {
                    var that = this;
                    var { collectionActivityNo: r } = that.query;
                    var { activeCouponStatus: o } = that;
                    var n = 0 === that.offset;
                    return (0, e.f)(
                        (0, e.b)(
                            t(
                                t({}, i.q),
                                {},
                                {
                                    data: {
                                        activityNo: r,
                                        size: 10,
                                        offset: that.offset,
                                        couponStatus: o
                                    }
                                }
                            )
                        ).catch(e.e),
                        function (t) {
                            var i = (0, e.k)((t = t || {}), 'result.couponList') || [];
                            var r = (0, e.k)(t, 'result.offset') || [];
                            var s = (0, e.k)(t, 'result.hasMore') || false;
                            var u = i
                                .map((t) => that.formatCoupon(t, o))
                                .filter(
                                    (t) =>
                                        !(n ? [] : that.couponList).find((e) => {
                                            var { couponId: i } = e;
                                            return i === t.couponId;
                                        })
                                );
                            that.s({
                                couponList: (n ? [] : that.couponList).concat(u),
                                hasMore: s
                            });
                            if (r) {
                                that.offset = r;
                            }
                        }
                    );
                }),
                _f: (0, e._)(function () {
                    var that = this;
                    var { organizer: i = {}, isCaptain: a } = that;
                    var { collection_activity_no: r } = that.$query;
                    return (0, e.f)((0, o.q)(a, i.userNo, r), function (e) {
                        if (e) {
                            that.s({
                                vipInfo: e.vipEntryInfo,
                                pointMallInfo: e.pointMallEntryInfo
                            });
                        }
                    });
                }),
                selectEditRemark(t) {
                    var { item: i, index: a } = (0, e.g)(t);
                    this.s({
                        selectIndex: a,
                        selectItem: i
                    });
                    this._aR();
                },
                submitRemark: (0, e._)(function (t) {
                    var that = this;
                    var { remark: a } = t.detail;
                    var { selectIndex: r, selectItem: o } = that;
                    var { parentOrderSn: n } = o;
                    return (0, e.f)(
                        that._aS({
                            remark: a,
                            parentOrderSn: n
                        }),
                        function (t) {
                            if (t) {
                                that.updateListItem({
                                    index: r,
                                    payload: {
                                        buyerMemo: a
                                    }
                                });
                                that.updatePublicNumberGuide(e.bJ.INDEX_COMMENT_DIALOG);
                            }
                        }
                    );
                }),
                hideRemarkDialog() {
                    this.s({
                        selectIndex: -1
                    });
                    this._aT();
                },
                updatePublicNumberGuide(t) {
                    this.s({
                        dialogShow: true,
                        publicNumber: t
                    });
                },
                closeDialog() {
                    this.s({
                        dialogShow: false
                    });
                },
                forwardToMyOrderList() {
                    (0, e.O)({
                        url: e.L.myOrderList
                    });
                },
                onShareAppMessage(t) {
                    var i = (0, e.g)(t, 'info');
                    return e.gk.call(
                        this,
                        {},
                        {
                            shareinfo: i
                        }
                    );
                },
                _g() {
                    var {
                        organizer: { userNo: t },
                        vipInfo: i
                    } = this;
                    if (i.vipRuleStatus === s.V.OPEN && t) {
                        (0, e.O)({
                            url: e.L.myMembershipCards,
                            params: {
                                group_owner_user_no: t
                            }
                        });
                    }
                },
                _h() {
                    var {
                        organizer: { userNo: t },
                        pointMallInfo: i
                    } = this;
                    if (i.status === n.P.OPEN && t) {
                        (0, e.T)({
                            pageName: 'ktt_point_mall',
                            params: {
                                owner_user_no: t
                            }
                        });
                    }
                },
                handleTabChange(t) {
                    var { tabKey: i } = (0, e.g)(t);
                    var { activeTabKey: a } = this;
                    if (i !== a) {
                        this.s({
                            activeTabKey: i
                        });
                        if (i !== l.COUPON) {
                            this._d();
                        }
                        this._e();
                    }
                },
                _i(t) {
                    var { couponStatus: i } = (0, e.g)(t);
                    var { activeCouponStatus: a } = this;
                    if (i !== a) {
                        this.s({
                            activeCouponStatus: i
                        });
                        this._e();
                    }
                },
                qO(t) {
                    var { index: i } = (0, e.g)(t);
                    var { orderList: a } = this;
                    a.splice(i, 1);
                    this.s({
                        orderList: a
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/personCenterToC/personCenterToC.js'
    }
);
require('./packageToC/pages/personCenterToC/personCenterToC.js');
