$gwx10_XC_12 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_12 || [];
        function gz$gwx10_XC_12_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'confirm']);
                Z([3, '仍然创建']);
                Z([3, '去修改']);
                Z([3, 'lt']);
                Z([3, 'oG']);
                Z([3, 'gm']);
                Z([[7], [3, 'noNotice']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_1;
        }
        function gz$gwx10_XC_12_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeDialog']);
                Z([3, 'inner']);
                Z([3, 'bk']);
                Z([3, 'qC']);
                Z([3, 'widthFix']);
                Z([[7], [3, 'url']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'orderChance']],
                    [1, ''],
                    [1, 'bvi']
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'noChance']],
                    [[7], [3, 'showMyPrizeEntry']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_2;
        }
        function gz$gwx10_XC_12_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'list']]);
                Z([3, 'index']);
                Z([3, 'a30']);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'couponCanTake']],
                            [1, false]
                        ],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'item']], [3, 'prizeType']],
                                [1, 1]
                            ],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'item']], [3, 'prizeType']],
                                [1, 2]
                            ]
                        ]
                    ],
                    [1, 'opacity: 0.5;'],
                    [1, '']
                ]);
                Z([3, 'bks']);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeType']],
                        [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'coupon']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeType']],
                        [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'full']]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeType']],
                        [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'self']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeType']],
                        [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'goods']]
                    ]
                ]);
                Z([3, 'bkw']);
                Z([[6], [[7], [3, 'item']], [3, 'couponDurationDays']]);
                Z([[6], [[7], [3, 'item']], [3, 'redeemDays']]);
                Z([[6], [[7], [3, 'item']], [3, 'redeemWxId']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeType']],
                    [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'goods']]
                ]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'prizePics']],
                    [[6], [[6], [[7], [3, 'item']], [3, 'prizePics']], [3, 'length']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'couponCanTake']],
                        [1, false]
                    ],
                    [
                        [2, '||'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'prizeType']],
                            [1, 1]
                        ],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'prizeType']],
                            [1, 2]
                        ]
                    ]
                ]);
                Z([3, 'wx/1c09.png']);
                Z([3, 'hpo']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_3);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_3;
        }
        function gz$gwx10_XC_12_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_4 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([[7], [3, 'list']]);
                Z([3, 'index']);
                Z([3, 'bc']);
                Z([[6], [[7], [3, 'item']], [3, 'couponDurationDays']]);
                Z([[6], [[7], [3, 'item']], [3, 'redeemDays']]);
                Z([[6], [[7], [3, 'item']], [3, 'redeemWxId']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeType']],
                    [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'goods']]
                ]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'prizePics']],
                    [[6], [[6], [[7], [3, 'item']], [3, 'prizePics']], [3, 'length']]
                ]);
                Z([3, 'previewPrizePic']);
                Z([3, 'm4']);
                Z([[6], [[7], [3, 'item']], [3, 'prizePics']]);
                Z([[6], [[6], [[6], [[7], [3, 'item']], [3, 'prizePics']], [1, 0]], [3, 'url']]);
                Z([3, 'bm']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_4);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_4;
        }
        function gz$gwx10_XC_12_5() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_5) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_5;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_5 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'style']);
                Z([[7], [3, 'wheelStyleList']]);
                Z([3, '*this']);
                Z([3, 'setValue']);
                Z([3, 'fl1']);
                Z([[7], [3, 'style']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'wheelStyle']],
                    [[7], [3, 'style']]
                ]);
                Z([[6], [[6], [[7], [3, 'WHEEL_STYLE_MAP']], [[7], [3, 'style']]], [3, 'logo']]);
                Z([3, 'hpt']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_5);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_5;
        }
        function gz$gwx10_XC_12_6() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_6) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_6;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_6 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '选择奖品类型']);
                Z([3, 'ibh']);
                Z([3, 'body']);
                Z([[7], [3, 'PRIZE_LIST']]);
                Z([3, 'index']);
                Z([3, 'changeType']);
                Z([
                    a,
                    [3, 'ibi '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'item']], [3, 'type']],
                                [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'self']]
                            ],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'item']], [3, 'type']],
                                [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'goods']]
                            ]
                        ],
                        [1, 'ibj'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'type']]);
                Z([3, 'dde']);
                Z([[6], [[7], [3, 'item']], [3, 'icon']]);
                Z([3, 'gp']);
                Z([3, 'ek9']);
                Z([[6], [[7], [3, 'item']], [3, 'name']]);
                Z([[6], [[7], [3, 'item']], [3, 'tips']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectType']],
                    [[6], [[7], [3, 'item']], [3, 'type']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_6);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_6;
        }
        function gz$gwx10_XC_12_7() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_7) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_7;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_7 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleStandardBlur']);
                Z([3, 'wheelStyle']);
                Z([[7], [3, 'wheelStyle']]);
                Z([[7], [3, 'wheelStyleList']]);
                Z([3, 'aiy hpu']);
                Z([[6], [[7], [3, 'prizeList']], [3, 'length']]);
                Z([[7], [3, 'prizeList']]);
                Z([3, 'index']);
                Z([3, 'hp0']);
                Z([3, 'hpv']);
                Z([3, 'hi1']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeType']],
                    [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'coupon']]
                ]);
                Z([3, 'wx/ce3a.png']);
                Z([3, 'gp']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeType']],
                    [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'full']]
                ]);
                Z([3, 'wx/654e.png']);
                Z(z[13]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeType']],
                    [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'self']]
                ]);
                Z([3, 'wx/4f4b.png']);
                Z(z[13]);
                Z([3, 'editPrizeName']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'redeemName']]);
                Z([[6], [[7], [3, 'item']], [3, 'prizeType']]);
                Z([3, 'wx/f99a.png']);
                Z([3, 'ap2']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeType']],
                    [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'goods']]
                ]);
                Z([3, 'wx/ada8.png']);
                Z(z[13]);
                Z(z[26]);
                Z(z[26]);
                Z([3, 'addOrModifyGoodsPrize']);
                Z([3, 'r5']);
                Z(z[21]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[6], [[7], [3, 'item']], [3, 'prizePics']], [1, 0]], [3, 'url']],
                    [[7], [3, 'DEFAULT_GOODS_IMGS']]
                ]);
                Z([3, 'fj']);
                Z(z[11]);
                Z(z[14]);
                Z(z[26]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'prizeModelId']],
                    [[6], [[7], [3, 'item']], [3, 'totalQuantity']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'winRate']]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeType']],
                        [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'coupon']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeType']],
                        [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'full']]
                    ]
                ]);
                Z(z[17]);
                Z(z[26]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeType']],
                        [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'self']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeType']],
                        [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'goods']]
                    ]
                ]);
                Z([3, 'editInterceptor']);
                Z([3, 'bc hqb']);
                Z(z[21]);
                Z([3, 'changePrizePics']);
                Z(z[21]);
                Z([[6], [[7], [3, 'item']], [3, 'prizePics']]);
                Z([1, 8]);
                Z([1, 116]);
                Z(z[52]);
                Z([[7], [3, 'MAX_PRIZE_PIC_NUM']]);
                Z([
                    [2, '<'],
                    [[6], [[7], [3, 'prizeList']], [3, 'length']],
                    [[7], [3, 'MAX_PRIZES_NUM']]
                ]);
                Z([3, 'showAddPrizePanel']);
                Z([3, 'ef2']);
                Z([3, 'wx/9441.png']);
                Z([3, 'ax3']);
                Z([3, 'hqc']);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'hqd']);
                Z([3, 'mustBeLucky']);
                Z([
                    [2, '!'],
                    [[7], [3, 'mustBeLucky']]
                ]);
                Z(z[64]);
                Z([[7], [3, 'showSelfSetName']]);
                Z(z[61]);
                Z([3, 'setPrizeName']);
                Z([[7], [3, 'curPrizeName']]);
                Z([3, 'showSelfSetName']);
                Z([
                    [2, '==='],
                    [[7], [3, 'curPrizeType']],
                    [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'self']]
                ]);
                Z([3, 'addPrizeData']);
                Z(z[61]);
                Z([3, 'showSelectPrize']);
                Z([[7], [3, 'showSelectPrize']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_7);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_7;
        }
        function gz$gwx10_XC_12_8() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_8) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_8;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_8 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'confirm']);
                Z([3, '取消']);
                Z([3, '确认']);
                Z([3, 'lt']);
                Z([3, 'h1o']);
                Z([[6], [[7], [3, 'prizeName']], [3, 'length']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_8);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_8;
        }
        function gz$gwx10_XC_12_9() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_9) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_9;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_9 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_9);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_9;
        }
        function gz$gwx10_XC_12_10() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_10) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_10;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_10 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hqm']);
                Z([
                    [2, '||'],
                    [[7], [3, 'totalCount']],
                    [[7], [3, 'searchValue']]
                ]);
                Z([[7], [3, 'fillCount']]);
                Z([3, 'background-color: rgba(0,0,0,0.03);']);
                Z([3, 'handleSearch']);
                Z([3, 'c8i']);
                Z([3, '搜索兑换码/中奖序号']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([[6], [[7], [3, 'winRecordList']], [3, 'length']]);
                Z([[7], [3, 'winRecordList']]);
                Z([3, 'index']);
                Z([3, 'ctl']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'cml']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeType']],
                    [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'self']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'statusName']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeType']],
                    [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'goods']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeType']],
                    [[6], [[7], [3, 'PRIZE_TYPE']], [3, 'full']]
                ]);
                Z(z[17]);
                Z(z[17]);
                Z([[7], [3, 'hasMore']]);
                Z([3, 'ag5']);
                Z([3, 'c8n']);
                Z([3, 'wx/045e.png']);
                Z([3, 'dv7']);
                Z([3, 'tt']);
                Z(z[8]);
                Z([3, '请输入正确的兑换码或中奖序号(如“X782392”或“10”)']);
                Z([3, '暂无搜索结果']);
                Z([3, 'search']);
                Z([3, '暂无中奖记录']);
                Z([3, 'order']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_10);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_10;
        }
        function gz$gwx10_XC_12_11() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_11) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_11;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_11 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleCustomBack']);
                Z([3, '抽奖活动']);
                Z([[7], [3, 'showGuide']]);
                Z([3, 'd_m']);
                Z([3, 'wx/0c88.png']);
                Z([3, 'cql']);
                Z([3, 'wx/3729.png']);
                Z([3, 'cqm']);
                Z([3, 'wx/6854.png']);
                Z([3, 'd_n']);
                Z([3, '138']);
                Z([3, 'd_p']);
                Z([3, 'hideGuidePage']);
                Z([3, 'wx/2128.png']);
                Z([3, 'd_o']);
                Z([[7], [3, 'showCouponCannotTake']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'luckyStatus']],
                    [[6], [[7], [3, 'LUCKY_STATUS']], [3, 'created']]
                ]);
                Z([3, 'd_0']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'wheelStatus']],
                    [[6], [[7], [3, 'WHEEL_STATUS']], [3, 'notBind']]
                ]);
                Z([3, 'handlePrizeRecordLoaded']);
                Z([[7], [3, 'collectionActivityNo']]);
                Z([3, 'usingLucky']);
                Z([[7], [3, 'prizeList']]);
                Z([[7], [3, 'wheelId']]);
                Z([3, 'd_1']);
                Z([
                    [2, '==='],
                    [[7], [3, 'wheelStatus']],
                    [[6], [[7], [3, 'WHEEL_STATUS']], [3, 'notBind']]
                ]);
                Z([[7], [3, 'expressList']]);
                Z([[7], [3, 'freeLotteryNumber']]);
                Z([[7], [3, 'orderAddNumber']]);
                Z([[7], [3, 'prizeLimitNumber']]);
                Z(z[23]);
                Z([[7], [3, 'wheelStyle']]);
                Z(z[19]);
                Z([3, 'd_v']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'wheelStatus']],
                        [[6], [[7], [3, 'WHEEL_STATUS']], [3, 'going']]
                    ],
                    [[7], [3, 'collectionActivityNo']]
                ]);
                Z([3, 'd_r']);
                Z([3, 'luck-whell-wrap']);
                Z([[7], [3, 'stepList']]);
                Z([3, 'step']);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeStep']],
                    [[6], [[7], [3, 'SET_STEP']], [3, 'step1']]
                ]);
                Z(z[27]);
                Z([3, 'setPrizeComp']);
                Z(z[23]);
                Z(z[32]);
                Z([[7], [3, 'wheelStyleList']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeStep']],
                    [[6], [[7], [3, 'SET_STEP']], [3, 'step2']]
                ]);
                Z(z[28]);
                Z([3, 'setPrizeNumberComp']);
                Z(z[29]);
                Z(z[30]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeStep']],
                    [[6], [[7], [3, 'SET_STEP']], [3, 'step3']]
                ]);
                Z(z[27]);
                Z(z[28]);
                Z(z[29]);
                Z(z[30]);
                Z(z[23]);
                Z([3, 'd_t a9d']);
                Z(z[32]);
                Z([
                    [2, '==='],
                    [[7], [3, 'luckyStatus']],
                    [[6], [[7], [3, 'LUCKY_STATUS']], [3, 'preview']]
                ]);
                Z([[7], [3, 'lwAmimation']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'wheelStyle']],
                    [[6], [[7], [3, 'WHEEL_STYLE']], [3, 'wheel']]
                ]);
                Z([3, 'toggleLwAmimation']);
                Z([3, 'toggleLwPrizeDialog']);
                Z([3, 'rollingEnd']);
                Z([[7], [3, 'lwStatus']]);
                Z([[6], [[7], [3, 'lwPrizelist']], [3, 'length']]);
                Z([[7], [3, 'lwChance']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'wheelStyle']],
                    [[6], [[7], [3, 'WHEEL_STYLE']], [3, 'machine']]
                ]);
                Z(z[63]);
                Z(z[64]);
                Z(z[65]);
                Z([[7], [3, 'lwPrizelist']]);
                Z(z[66]);
                Z(z[67]);
                Z(z[68]);
                Z([[7], [3, 'lwDialog']]);
                Z([[6], [[7], [3, 'lwCurPrize']], [3, 'prizeLevel']]);
                Z([3, 'toggleLwDialog']);
                Z(z[63]);
                Z([[7], [3, 'lwCurPrize']]);
                Z(z[79]);
                Z(z[63]);
                Z([[6], [[7], [3, 'lwCurPrize']], [3, 'noChance']]);
                Z(z[29]);
                Z([[7], [3, 'lwPrizeDialog']]);
                Z(z[64]);
                Z(z[27]);
                Z(z[73]);
                Z([3, 'ha']);
                Z([3, 'd_q']);
                Z(z[60]);
                Z([
                    [2, '!=='],
                    [[7], [3, 'activeStep']],
                    [[6], [[7], [3, 'SET_STEP']], [3, 'step1']]
                ]);
                Z([3, '162']);
                Z([3, '_wxModal']);
                Z([3, 'toggleWheelStylePanel']);
                Z([[7], [3, 'showWheelStylePanel']]);
                Z([3, '选择玩法皮肤']);
                Z([3, 'd_8']);
                Z([3, 'body']);
                Z([3, 'handleStandardBlur']);
                Z([3, 'wheelStyleTemp']);
                Z([[7], [3, 'wheelStyleTemp']]);
                Z(z[46]);
                Z([[7], [3, 'showCouponControlModal']]);
                Z([3, 'handleContinue']);
                Z([3, 'aQ']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_11);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_11;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_12 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_12 = true;
        var x = [
            './packageCreate/$/cl.wxml',
            './packageCreate/$/mo.wxml',
            './packageCreate/pages/luckyWheel/b/a.wxml',
            './packageCreate/pages/luckyWheel/e/a.wxml',
            './packageCreate/pages/luckyWheel/f/a.wxml',
            './packageCreate/pages/luckyWheel/g/c/a.wxml',
            './packageCreate/pages/luckyWheel/g/d.wxml',
            './packageCreate/pages/luckyWheel/g/e/a.wxml',
            './packageCreate/pages/luckyWheel/h/b.wxml',
            './packageCreate/pages/luckyWheel/i/a.wxml',
            './packageCreate/pages/luckyWheel/luckyWheel.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_12_1();
            var aRW = _mz(z, 'i', ['overDialog', -1, 'bind:cancel', 0, 'bind:confirm', 1, 'cancelText', 1, 'confirmText', 2, 'contentClass', 3], [], e, s, gg);
            var tSW = _mz(z, 'v', ['catchtap', 5, 'class', 1], [], e, s, gg);
            var eTW = _n('m');
            _rz(z, eTW, 'select', 7, e, s, gg);
            _(tSW, eTW);
            _(aRW, tSW);
            _(r, aRW);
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
            var z = gz$gwx10_XC_12_2();
            var oVW = _mz(z, 'c', ['showClose', -1, 'bind:close', 0, 'closeType', 1], [], e, s, gg);
            var xWW = _n('v');
            _rz(z, xWW, 'class', 2, e, s, gg);
            var fYW = _mz(z, 'a', ['catch:tap', 3, 'mode', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
            _(xWW, fYW);
            var oXW = _v();
            _(xWW, oXW);
            if (_oz(z, 7, e, s, gg)) {
                oXW.wxVkey = 1;
            }
            oXW.wxXCkey = 1;
            _(oVW, xWW);
            _(r, oVW);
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
            var z = gz$gwx10_XC_12_3();
            var h1W = _v();
            _(r, h1W);
            var o2W = function (o4W, c3W, l5W, gg) {
                var t7W = _mz(z, 'v', ['class', 2, 'style', 1], [], o4W, c3W, gg);
                var b9W = _n('v');
                _rz(z, b9W, 'class', 4, o4W, c3W, gg);
                var o0W = _v();
                _(b9W, o0W);
                if (_oz(z, 5, o4W, c3W, gg)) {
                    o0W.wxVkey = 1;
                }
                var xAX = _v();
                _(b9W, xAX);
                if (_oz(z, 6, o4W, c3W, gg)) {
                    xAX.wxVkey = 1;
                }
                o0W.wxXCkey = 1;
                xAX.wxXCkey = 1;
                _(t7W, b9W);
                var oBX = _n('v');
                _rz(z, oBX, 'class', 7, o4W, c3W, gg);
                var fCX = _v();
                _(oBX, fCX);
                if (_oz(z, 8, o4W, c3W, gg)) {
                    fCX.wxVkey = 1;
                }
                var cDX = _v();
                _(oBX, cDX);
                if (_oz(z, 9, o4W, c3W, gg)) {
                    cDX.wxVkey = 1;
                }
                var hEX = _v();
                _(oBX, hEX);
                if (_oz(z, 10, o4W, c3W, gg)) {
                    hEX.wxVkey = 1;
                }
                var oFX = _v();
                _(oBX, oFX);
                if (_oz(z, 11, o4W, c3W, gg)) {
                    oFX.wxVkey = 1;
                }
                var cGX = _v();
                _(oBX, cGX);
                if (_oz(z, 12, o4W, c3W, gg)) {
                    cGX.wxVkey = 1;
                }
                fCX.wxXCkey = 1;
                cDX.wxXCkey = 1;
                hEX.wxXCkey = 1;
                oFX.wxXCkey = 1;
                cGX.wxXCkey = 1;
                _(t7W, oBX);
                var e8W = _v();
                _(t7W, e8W);
                if (_oz(z, 13, o4W, c3W, gg)) {
                    e8W.wxVkey = 1;
                    var oHX = _mz(z, 'a', ['src', 14, 'vClass', 1], [], o4W, c3W, gg);
                    _(e8W, oHX);
                }
                e8W.wxXCkey = 1;
                e8W.wxXCkey = 3;
                _(l5W, t7W);
                return l5W;
            };
            h1W.wxXCkey = 4;
            _2z(z, 0, o2W, e, s, gg, h1W, 'item', 'index', 'index');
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
            var z = gz$gwx10_XC_12_4();
            var aJX = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var tKX = _v();
            _(aJX, tKX);
            var eLX = function (oNX, bMX, xOX, gg) {
                var fQX = _n('v');
                _rz(z, fQX, 'class', 4, oNX, bMX, gg);
                var cRX = _v();
                _(fQX, cRX);
                if (_oz(z, 5, oNX, bMX, gg)) {
                    cRX.wxVkey = 1;
                }
                var hSX = _v();
                _(fQX, hSX);
                if (_oz(z, 6, oNX, bMX, gg)) {
                    hSX.wxVkey = 1;
                }
                var oTX = _v();
                _(fQX, oTX);
                if (_oz(z, 7, oNX, bMX, gg)) {
                    oTX.wxVkey = 1;
                }
                var cUX = _v();
                _(fQX, cUX);
                if (_oz(z, 8, oNX, bMX, gg)) {
                    cUX.wxVkey = 1;
                }
                var oVX = _v();
                _(fQX, oVX);
                if (_oz(z, 9, oNX, bMX, gg)) {
                    oVX.wxVkey = 1;
                    var lWX = _mz(z, 'v', ['bind:tap', 10, 'class', 1, 'data-pics', 2], [], oNX, bMX, gg);
                    var aXX = _mz(z, 'a', ['src', 13, 'vClass', 1], [], oNX, bMX, gg);
                    _(lWX, aXX);
                    _(oVX, lWX);
                }
                cRX.wxXCkey = 1;
                hSX.wxXCkey = 1;
                oTX.wxXCkey = 1;
                cUX.wxXCkey = 1;
                oVX.wxXCkey = 1;
                oVX.wxXCkey = 3;
                _(xOX, fQX);
                return xOX;
            };
            tKX.wxXCkey = 4;
            _2z(z, 2, eLX, e, s, gg, tKX, 'item', 'index', 'index');
            _(r, aJX);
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
            var z = gz$gwx10_XC_12_5();
            var eZX = _v();
            _(r, eZX);
            var b1X = function (x3X, o2X, o4X, gg) {
                var c6X = _mz(z, 'v', ['bind:tap', 3, 'class', 1, 'data-value', 2], [], x3X, o2X, gg);
                var h7X = _n('m');
                _rz(z, h7X, 'select', 6, x3X, o2X, gg);
                _(c6X, h7X);
                var o8X = _mz(z, 'a', ['src', 7, 'vClass', 1], [], x3X, o2X, gg);
                _(c6X, o8X);
                _(o4X, c6X);
                return o4X;
            };
            eZX.wxXCkey = 4;
            _2z(z, 1, b1X, e, s, gg, eZX, 'style', 'index', '*this');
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
            var z = gz$gwx10_XC_12_6();
            var o0X = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var lAY = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var aBY = _v();
            _(lAY, aBY);
            var tCY = function (bEY, eDY, oFY, gg) {
                var oHY = _mz(z, 'v', ['bindtap', 7, 'class', 1, 'data-type', 2], [], bEY, eDY, gg);
                var cJY = _n('v');
                _rz(z, cJY, 'class', 10, bEY, eDY, gg);
                var hKY = _mz(z, 'a', ['src', 11, 'vClass', 1], [], bEY, eDY, gg);
                _(cJY, hKY);
                var oLY = _n('v');
                _rz(z, oLY, 'class', 13, bEY, eDY, gg);
                var cMY = _v();
                _(oLY, cMY);
                if (_oz(z, 14, bEY, eDY, gg)) {
                    cMY.wxVkey = 1;
                }
                var oNY = _v();
                _(oLY, oNY);
                if (_oz(z, 15, bEY, eDY, gg)) {
                    oNY.wxVkey = 1;
                }
                cMY.wxXCkey = 1;
                oNY.wxXCkey = 1;
                _(cJY, oLY);
                _(oHY, cJY);
                var fIY = _v();
                _(oHY, fIY);
                if (_oz(z, 16, bEY, eDY, gg)) {
                    fIY.wxVkey = 1;
                }
                fIY.wxXCkey = 1;
                _(oFY, oHY);
                return oFY;
            };
            aBY.wxXCkey = 4;
            _2z(z, 5, tCY, e, s, gg, aBY, 'item', 'index', 'index');
            _(o0X, lAY);
            _(r, o0X);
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
            var z = gz$gwx10_XC_12_7();
            var tQY = _mz(z, 'mm', ['bind:wheelStyleChange', 0, 'data-path', 1, 'wheelStyle', 1, 'wheelStyleList', 2], [], e, s, gg);
            _(r, tQY);
            var eRY = _n('v');
            _rz(z, eRY, 'class', 4, e, s, gg);
            var bSY = _v();
            _(eRY, bSY);
            if (_oz(z, 5, e, s, gg)) {
                bSY.wxVkey = 1;
                var xUY = _v();
                _(bSY, xUY);
                var oVY = function (cXY, fWY, hYY, gg) {
                    var c1Y = _n('v');
                    _rz(z, c1Y, 'class', 8, cXY, fWY, gg);
                    var l3Y = _n('v');
                    _rz(z, l3Y, 'class', 9, cXY, fWY, gg);
                    var t5Y = _n('v');
                    _rz(z, t5Y, 'class', 10, cXY, fWY, gg);
                    var e6Y = _v();
                    _(t5Y, e6Y);
                    if (_oz(z, 11, cXY, fWY, gg)) {
                        e6Y.wxVkey = 1;
                        var b7Y = _mz(z, 'a', ['src', 12, 'vClass', 1], [], cXY, fWY, gg);
                        _(e6Y, b7Y);
                    } else if (_oz(z, 14, cXY, fWY, gg)) {
                        e6Y.wxVkey = 2;
                        var o8Y = _mz(z, 'a', ['src', 15, 'vClass', 1], [], cXY, fWY, gg);
                        _(e6Y, o8Y);
                    } else if (_oz(z, 17, cXY, fWY, gg)) {
                        e6Y.wxVkey = 3;
                        var x9Y = _mz(z, 'a', ['src', 18, 'vClass', 1], [], cXY, fWY, gg);
                        _(e6Y, x9Y);
                        var o0Y = _mz(z, 'a', ['bind:tap', 20, 'data-index', 1, 'data-prize-name', 2, 'data-prize-type', 3, 'src', 4, 'vClass', 5], [], cXY, fWY, gg);
                        _(e6Y, o0Y);
                    } else if (_oz(z, 26, cXY, fWY, gg)) {
                        e6Y.wxVkey = 4;
                        var fAZ = _mz(z, 'a', ['src', 27, 'vClass', 1], [], cXY, fWY, gg);
                        _(e6Y, fAZ);
                    }
                    e6Y.wxXCkey = 1;
                    e6Y.wxXCkey = 3;
                    e6Y.wxXCkey = 3;
                    e6Y.wxXCkey = 3;
                    e6Y.wxXCkey = 3;
                    _(l3Y, t5Y);
                    var a4Y = _v();
                    _(l3Y, a4Y);
                    if (_oz(z, 29, cXY, fWY, gg)) {
                        a4Y.wxVkey = 1;
                    }
                    a4Y.wxXCkey = 1;
                    _(c1Y, l3Y);
                    var o2Y = _v();
                    _(c1Y, o2Y);
                    if (_oz(z, 30, cXY, fWY, gg)) {
                        o2Y.wxVkey = 1;
                        var cBZ = _mz(z, 'v', ['catch:tap', 31, 'class', 1, 'data-index', 2], [], cXY, fWY, gg);
                        var hCZ = _mz(z, 'a', ['src', 34, 'vClass', 1], [], cXY, fWY, gg);
                        _(cBZ, hCZ);
                        _(o2Y, cBZ);
                    } else {
                        o2Y.wxVkey = 2;
                        var oDZ = _v();
                        _(o2Y, oDZ);
                        if (_oz(z, 36, cXY, fWY, gg)) {
                            oDZ.wxVkey = 1;
                        }
                        var cEZ = _v();
                        _(o2Y, cEZ);
                        if (_oz(z, 37, cXY, fWY, gg)) {
                            cEZ.wxVkey = 1;
                        }
                        var oFZ = _v();
                        _(o2Y, oFZ);
                        if (_oz(z, 38, cXY, fWY, gg)) {
                            oFZ.wxVkey = 1;
                        }
                        var lGZ = _v();
                        _(o2Y, lGZ);
                        if (_oz(z, 39, cXY, fWY, gg)) {
                            lGZ.wxVkey = 1;
                        }
                        var aHZ = _v();
                        _(o2Y, aHZ);
                        if (_oz(z, 40, cXY, fWY, gg)) {
                            aHZ.wxVkey = 1;
                        }
                        var tIZ = _v();
                        _(o2Y, tIZ);
                        if (_oz(z, 41, cXY, fWY, gg)) {
                            tIZ.wxVkey = 1;
                        }
                        var eJZ = _v();
                        _(o2Y, eJZ);
                        if (_oz(z, 42, cXY, fWY, gg)) {
                            eJZ.wxVkey = 1;
                        }
                        var bKZ = _v();
                        _(o2Y, bKZ);
                        if (_oz(z, 43, cXY, fWY, gg)) {
                            bKZ.wxVkey = 1;
                        }
                        var oLZ = _v();
                        _(o2Y, oLZ);
                        if (_oz(z, 44, cXY, fWY, gg)) {
                            oLZ.wxVkey = 1;
                            var xMZ = _mz(z, 'v', ['bind:tap', 45, 'class', 1, 'data-index', 2], [], cXY, fWY, gg);
                            var oNZ = _mz(
                                z,
                                'ee',
                                [
                                    'canEdit',
                                    -1,
                                    'noGrayBg',
                                    -1,
                                    'useDefaultUpload',
                                    -1,
                                    'bind:onGalleryUrlChange',
                                    48,
                                    'data-index',
                                    1,
                                    'galleryUrl',
                                    2,
                                    'itemBorderRadius',
                                    3,
                                    'itemHeight',
                                    4,
                                    'itemWidth',
                                    5,
                                    'length',
                                    6
                                ],
                                [],
                                cXY,
                                fWY,
                                gg
                            );
                            _(xMZ, oNZ);
                            _(oLZ, xMZ);
                        }
                        oDZ.wxXCkey = 1;
                        cEZ.wxXCkey = 1;
                        oFZ.wxXCkey = 1;
                        lGZ.wxXCkey = 1;
                        aHZ.wxXCkey = 1;
                        tIZ.wxXCkey = 1;
                        eJZ.wxXCkey = 1;
                        bKZ.wxXCkey = 1;
                        oLZ.wxXCkey = 1;
                        oLZ.wxXCkey = 3;
                    }
                    o2Y.wxXCkey = 1;
                    o2Y.wxXCkey = 3;
                    o2Y.wxXCkey = 3;
                    _(hYY, c1Y);
                    return hYY;
                };
                xUY.wxXCkey = 4;
                _2z(z, 6, oVY, e, s, gg, xUY, 'item', 'index', 'index');
            }
            var oTY = _v();
            _(eRY, oTY);
            if (_oz(z, 55, e, s, gg)) {
                oTY.wxVkey = 1;
                var fOZ = _mz(z, 'v', ['catch:tap', 56, 'class', 1], [], e, s, gg);
                var cPZ = _mz(z, 'a', ['src', 58, 'vClass', 1], [], e, s, gg);
                _(fOZ, cPZ);
                _(oTY, fOZ);
            }
            var hQZ = _n('v');
            _rz(z, hQZ, 'class', 60, e, s, gg);
            var cSZ = _mz(z, 'v', ['bind:tap', 61, 'class', 1, 'data-path', 2], [], e, s, gg);
            var oTZ = _n('m');
            _rz(z, oTZ, 'select', 64, e, s, gg);
            _(cSZ, oTZ);
            _(hQZ, cSZ);
            var oRZ = _v();
            _(hQZ, oRZ);
            if (_oz(z, 65, e, s, gg)) {
                oRZ.wxVkey = 1;
            }
            oRZ.wxXCkey = 1;
            _(eRY, hQZ);
            bSY.wxXCkey = 1;
            bSY.wxXCkey = 3;
            oTY.wxXCkey = 1;
            oTY.wxXCkey = 3;
            _(r, eRY);
            var aPY = _v();
            _(r, aPY);
            if (_oz(z, 66, e, s, gg)) {
                aPY.wxVkey = 1;
                var lUZ = _mz(z, 'wq', ['bind:cancel', 67, 'bind:setName', 1, 'curPrizeName', 2, 'data-path', 3, 'isCustomize', 4], [], e, s, gg);
                _(aPY, lUZ);
            }
            var aVZ = _mz(z, 'wr', ['bind:addPrizeData', 72, 'bind:close', 1, 'data-path', 2, 'show', 3], [], e, s, gg);
            _(r, aVZ);
            var tWZ = _n('an');
            _rz(z, tWZ, 'id', 76, e, s, gg);
            _(r, tWZ);
            aPY.wxXCkey = 1;
            aPY.wxXCkey = 3;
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
            var z = gz$gwx10_XC_12_8();
            var bYZ = _mz(z, 'i', ['bind:cancel', 0, 'bind:confirm', 1, 'cancelText', 1, 'confirmText', 2, 'contentClass', 3, 'wrapClass', 4], [], e, s, gg);
            var oZZ = _v();
            _(bYZ, oZZ);
            if (_oz(z, 6, e, s, gg)) {
                oZZ.wxVkey = 1;
            }
            oZZ.wxXCkey = 1;
            _(r, bYZ);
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
            var z = gz$gwx10_XC_12_9();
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
            var z = gz$gwx10_XC_12_10();
            var f3Z = _n('v');
            _rz(z, f3Z, 'class', 0, e, s, gg);
            var c4Z = _v();
            _(f3Z, c4Z);
            if (_oz(z, 1, e, s, gg)) {
                c4Z.wxVkey = 1;
                var o6Z = _v();
                _(c4Z, o6Z);
                if (_oz(z, 2, e, s, gg)) {
                    o6Z.wxVkey = 1;
                }
                var c7Z = _mz(z, 'cq', ['backStyle', 3, 'bind:onSearch', 1, 'externalClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
                _(c4Z, c7Z);
                o6Z.wxXCkey = 1;
            }
            var h5Z = _v();
            _(f3Z, h5Z);
            if (_oz(z, 9, e, s, gg)) {
                h5Z.wxVkey = 1;
                var l9Z = _v();
                _(h5Z, l9Z);
                var a0Z = function (eB1, tA1, bC1, gg) {
                    var xE1 = _n('v');
                    _rz(z, xE1, 'class', 12, eB1, tA1, gg);
                    var oF1 = _mz(z, 'j', ['externalClass', 13, 'src', 1], [], eB1, tA1, gg);
                    _(xE1, oF1);
                    var fG1 = _n('v');
                    _rz(z, fG1, 'class', 15, eB1, tA1, gg);
                    var cH1 = _v();
                    _(fG1, cH1);
                    if (_oz(z, 16, eB1, tA1, gg)) {
                        cH1.wxVkey = 1;
                        var hI1 = _v();
                        _(cH1, hI1);
                        if (_oz(z, 17, eB1, tA1, gg)) {
                            hI1.wxVkey = 1;
                        }
                        hI1.wxXCkey = 1;
                    } else if (_oz(z, 18, eB1, tA1, gg)) {
                        cH1.wxVkey = 2;
                    } else if (_oz(z, 19, eB1, tA1, gg)) {
                        cH1.wxVkey = 3;
                        var oJ1 = _v();
                        _(cH1, oJ1);
                        if (_oz(z, 20, eB1, tA1, gg)) {
                            oJ1.wxVkey = 1;
                        }
                        oJ1.wxXCkey = 1;
                    } else {
                        cH1.wxVkey = 4;
                        var cK1 = _v();
                        _(cH1, cK1);
                        if (_oz(z, 21, eB1, tA1, gg)) {
                            cK1.wxVkey = 1;
                        }
                        cK1.wxXCkey = 1;
                    }
                    cH1.wxXCkey = 1;
                    _(xE1, fG1);
                    _(bC1, xE1);
                    return bC1;
                };
                l9Z.wxXCkey = 4;
                _2z(z, 10, a0Z, e, s, gg, l9Z, 'item', 'index', 'index');
                var o8Z = _v();
                _(h5Z, o8Z);
                if (_oz(z, 22, e, s, gg)) {
                    o8Z.wxVkey = 1;
                    var oL1 = _mz(z, 'v', ['bindtap', 23, 'class', 1], [], e, s, gg);
                    var lM1 = _mz(z, 'a', ['src', 25, 'vClass', 1], [], e, s, gg);
                    _(oL1, lM1);
                    _(o8Z, oL1);
                }
                o8Z.wxXCkey = 1;
                o8Z.wxXCkey = 3;
            } else {
                h5Z.wxVkey = 2;
                var aN1 = _n('v');
                _rz(z, aN1, 'class', 27, e, s, gg);
                var tO1 = _v();
                _(aN1, tO1);
                if (_oz(z, 28, e, s, gg)) {
                    tO1.wxVkey = 1;
                    var eP1 = _mz(z, 'bw', ['content', 29, 'title', 1, 'type', 2], [], e, s, gg);
                    _(tO1, eP1);
                } else {
                    tO1.wxVkey = 2;
                    var bQ1 = _mz(z, 'bw', ['hintText', 32, 'type', 1], [], e, s, gg);
                    _(tO1, bQ1);
                }
                tO1.wxXCkey = 1;
                tO1.wxXCkey = 3;
                tO1.wxXCkey = 3;
                _(h5Z, aN1);
            }
            c4Z.wxXCkey = 1;
            c4Z.wxXCkey = 3;
            h5Z.wxXCkey = 1;
            h5Z.wxXCkey = 3;
            h5Z.wxXCkey = 3;
            _(r, f3Z);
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
            var z = gz$gwx10_XC_12_11();
            var xS1 = _n('r');
            _rz(z, xS1, 'style', 0, e, s, gg);
            var cV1 = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bind:back', 1, 'title', 1], [], e, s, gg);
            _(xS1, cV1);
            var oT1 = _v();
            _(xS1, oT1);
            if (_oz(z, 3, e, s, gg)) {
                oT1.wxVkey = 1;
                var hW1 = _n('v');
                _rz(z, hW1, 'class', 4, e, s, gg);
                var oX1 = _mz(z, 'a', ['src', 5, 'vClass', 1], [], e, s, gg);
                _(hW1, oX1);
                var cY1 = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
                _(hW1, cY1);
                var oZ1 = _mz(z, 'a', ['src', 9, 'vClass', 1], [], e, s, gg);
                _(hW1, oZ1);
                var l11 = _n('t');
                _rz(z, l11, 'deltaHeight', 11, e, s, gg);
                _(hW1, l11);
                var a21 = _n('v');
                _rz(z, a21, 'class', 12, e, s, gg);
                var t31 = _mz(z, 'a', ['bind:tap', 13, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(a21, t31);
                var e41 = _n('t');
                _(a21, e41);
                _(hW1, a21);
                _(oT1, hW1);
            } else {
                oT1.wxVkey = 2;
                var b51 = _v();
                _(oT1, b51);
                if (_oz(z, 16, e, s, gg)) {
                    b51.wxVkey = 1;
                }
                var o61 = _v();
                _(oT1, o61);
                if (_oz(z, 17, e, s, gg)) {
                    o61.wxVkey = 1;
                    var x71 = _n('v');
                    _rz(z, x71, 'class', 18, e, s, gg);
                    var o81 = _v();
                    _(x71, o81);
                    if (_oz(z, 19, e, s, gg)) {
                        o81.wxVkey = 1;
                        var c01 = _mz(z, 'mq', ['bind:prizeRecordLoad', 20, 'collectionActivityNo', 1, 'id', 2, 'prizeList', 3, 'wheelId', 4], [], e, s, gg);
                        _(o81, c01);
                    }
                    var hA2 = _n('v');
                    _rz(z, hA2, 'class', 25, e, s, gg);
                    var oB2 = _v();
                    _(hA2, oB2);
                    if (_oz(z, 26, e, s, gg)) {
                        oB2.wxVkey = 1;
                    }
                    var cC2 = _mz(
                        z,
                        'mp',
                        ['setted', -1, 'expressList', 27, 'freeLotteryNumber', 1, 'orderAddNumber', 2, 'prizeLimitNumber', 3, 'prizeList', 4, 'wheelStyle', 5],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(hA2, cC2);
                    oB2.wxXCkey = 1;
                    _(x71, hA2);
                    var f91 = _v();
                    _(x71, f91);
                    if (_oz(z, 33, e, s, gg)) {
                        f91.wxVkey = 1;
                        var oD2 = _n('v');
                        _rz(z, oD2, 'class', 34, e, s, gg);
                        var lE2 = _v();
                        _(oD2, lE2);
                        if (_oz(z, 35, e, s, gg)) {
                            lE2.wxVkey = 1;
                        }
                        var aF2 = _n('t');
                        _(oD2, aF2);
                        lE2.wxXCkey = 1;
                        _(f91, oD2);
                    }
                    o81.wxXCkey = 1;
                    o81.wxXCkey = 3;
                    f91.wxXCkey = 1;
                    f91.wxXCkey = 3;
                    _(o61, x71);
                } else {
                    o61.wxVkey = 2;
                    var tG2 = _mz(z, 'v', ['class', 36, 'id', 1], [], e, s, gg);
                    var oJ2 = _v();
                    _(tG2, oJ2);
                    var xK2 = function (fM2, oL2, cN2, gg) {
                        var oP2 = _v();
                        _(cN2, oP2);
                        if (_oz(z, 40, fM2, oL2, gg)) {
                            oP2.wxVkey = 1;
                        }
                        oP2.wxXCkey = 1;
                        return cN2;
                    };
                    oJ2.wxXCkey = 2;
                    _2z(z, 38, xK2, e, s, gg, oJ2, 'item', 'index', 'step');
                    var eH2 = _v();
                    _(tG2, eH2);
                    if (_oz(z, 41, e, s, gg)) {
                        eH2.wxVkey = 1;
                        var cQ2 = _mz(z, 'mn', ['expressList', 42, 'id', 1, 'prizeList', 2, 'wheelStyle', 3, 'wheelStyleList', 4], [], e, s, gg);
                        _(eH2, cQ2);
                    } else if (_oz(z, 47, e, s, gg)) {
                        eH2.wxVkey = 2;
                        var oR2 = _mz(z, 'mo', ['freeLotteryNumber', 48, 'id', 1, 'orderAddNumber', 2, 'prizeLimitNumber', 3], [], e, s, gg);
                        _(eH2, oR2);
                    } else if (_oz(z, 52, e, s, gg)) {
                        eH2.wxVkey = 3;
                        var lS2 = _mz(
                            z,
                            'mp',
                            ['expressList', 53, 'freeLotteryNumber', 1, 'orderAddNumber', 2, 'prizeLimitNumber', 3, 'prizeList', 4, 'titleClass', 5, 'wheelStyle', 6],
                            [],
                            e,
                            s,
                            gg
                        );
                        _(eH2, lS2);
                    }
                    var bI2 = _v();
                    _(tG2, bI2);
                    if (_oz(z, 60, e, s, gg)) {
                        bI2.wxVkey = 1;
                        var aT2 = _v();
                        _(bI2, aT2);
                        if (_oz(z, 61, e, s, gg)) {
                            aT2.wxVkey = 1;
                            var tU2 = _v();
                            _(aT2, tU2);
                            if (_oz(z, 62, e, s, gg)) {
                                tU2.wxVkey = 1;
                                var eV2 = _mz(
                                    z,
                                    'e1',
                                    ['selfMock', -1, 'bind:close', 63, 'bind:myPrize', 1, 'bind:rollingEnd', 2, 'lwStatus', 3, 'prizeCount', 4, 'times', 5],
                                    [],
                                    e,
                                    s,
                                    gg
                                );
                                _(tU2, eV2);
                            } else if (_oz(z, 69, e, s, gg)) {
                                tU2.wxVkey = 2;
                                var bW2 = _mz(
                                    z,
                                    'e2',
                                    ['selfMock', -1, 'bind:close', 70, 'bind:myPrize', 1, 'bind:rollingEnd', 2, 'lwPrizelist', 3, 'lwStatus', 4, 'prizeCount', 5, 'times', 6],
                                    [],
                                    e,
                                    s,
                                    gg
                                );
                                _(tU2, bW2);
                            }
                            tU2.wxXCkey = 1;
                            tU2.wxXCkey = 3;
                            tU2.wxXCkey = 3;
                        } else if (_oz(z, 77, e, s, gg)) {
                            aT2.wxVkey = 2;
                            var oX2 = _v();
                            _(aT2, oX2);
                            if (_oz(z, 78, e, s, gg)) {
                                oX2.wxVkey = 1;
                                var xY2 = _mz(z, 'e3', ['selfMock', -1, 'bind:close', 79, 'bind:success', 1, 'prizeInfo', 2], [], e, s, gg);
                                _(oX2, xY2);
                            } else {
                                oX2.wxVkey = 2;
                                var oZ2 = _mz(z, 'e4', ['selfMock', -1, 'bind:close', 82, 'bind:success', 1, 'noChance', 2, 'orderChance', 3], [], e, s, gg);
                                _(oX2, oZ2);
                            }
                            oX2.wxXCkey = 1;
                            oX2.wxXCkey = 3;
                            oX2.wxXCkey = 3;
                        } else if (_oz(z, 86, e, s, gg)) {
                            aT2.wxVkey = 3;
                            var f12 = _mz(z, 'mr', ['bind:close', 87, 'expressList', 1, 'prizeList', 2], [], e, s, gg);
                            _(aT2, f12);
                        }
                        aT2.wxXCkey = 1;
                        aT2.wxXCkey = 3;
                        aT2.wxXCkey = 3;
                        aT2.wxXCkey = 3;
                    }
                    var c22 = _n('v');
                    _rz(z, c22, 'class', 90, e, s, gg);
                    var h32 = _n('v');
                    _rz(z, h32, 'class', 91, e, s, gg);
                    var o42 = _v();
                    _(h32, o42);
                    if (_oz(z, 92, e, s, gg)) {
                        o42.wxVkey = 1;
                    } else {
                        o42.wxVkey = 2;
                        var c52 = _v();
                        _(o42, c52);
                        if (_oz(z, 93, e, s, gg)) {
                            c52.wxVkey = 1;
                        }
                        c52.wxXCkey = 1;
                    }
                    o42.wxXCkey = 1;
                    _(c22, h32);
                    var o62 = _n('t');
                    _(c22, o62);
                    _(tG2, c22);
                    eH2.wxXCkey = 1;
                    eH2.wxXCkey = 3;
                    eH2.wxXCkey = 3;
                    eH2.wxXCkey = 3;
                    bI2.wxXCkey = 1;
                    bI2.wxXCkey = 3;
                    _(o61, tG2);
                }
                var l72 = _n('t');
                _rz(z, l72, 'deltaHeight', 94, e, s, gg);
                _(oT1, l72);
                b51.wxXCkey = 1;
                o61.wxXCkey = 1;
                o61.wxXCkey = 3;
                o61.wxXCkey = 3;
            }
            var a82 = _n('an');
            _rz(z, a82, 'id', 95, e, s, gg);
            _(xS1, a82);
            var t92 = _mz(z, 'p', ['slow', -1, 'bind:close', 96, 'show', 1, 'title', 2], [], e, s, gg);
            var e02 = _mz(z, 'v', ['class', 99, 'slot', 1], [], e, s, gg);
            var bA3 = _mz(z, 'mm', ['bind:wheelStyleChange', 101, 'data-path', 1, 'wheelStyle', 2, 'wheelStyleList', 3], [], e, s, gg);
            _(e02, bA3);
            var oB3 = _n('t');
            _(e02, oB3);
            _(t92, e02);
            _(xS1, t92);
            var fU1 = _v();
            _(xS1, fU1);
            if (_oz(z, 105, e, s, gg)) {
                fU1.wxVkey = 1;
                var xC3 = _mz(z, 'ca', ['bind:cancel', 106, 'bind:confirm', 1], [], e, s, gg);
                _(fU1, xC3);
            }
            oT1.wxXCkey = 1;
            oT1.wxXCkey = 3;
            oT1.wxXCkey = 3;
            fU1.wxXCkey = 1;
            fU1.wxXCkey = 3;
            _(r, xS1);
            return r;
        };
        e_[x[10]] = {
            f: m10,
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
                g = '$gwx10_XC_12';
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
    $gwx10_XC_12();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/$/cl.wxml'] = [$gwx10_XC_12, './packageCreate/$/cl.wxml'];
} else {
    __wxAppCode__['packageCreate/$/cl.wxml'] = $gwx10_XC_12('./packageCreate/$/cl.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/$/mo.wxml'] = [$gwx10_XC_12, './packageCreate/$/mo.wxml'];
} else {
    __wxAppCode__['packageCreate/$/mo.wxml'] = $gwx10_XC_12('./packageCreate/$/mo.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/luckyWheel/b/a.wxml'] = [$gwx10_XC_12, './packageCreate/pages/luckyWheel/b/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/luckyWheel/b/a.wxml'] = $gwx10_XC_12('./packageCreate/pages/luckyWheel/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/luckyWheel/e/a.wxml'] = [$gwx10_XC_12, './packageCreate/pages/luckyWheel/e/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/luckyWheel/e/a.wxml'] = $gwx10_XC_12('./packageCreate/pages/luckyWheel/e/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/luckyWheel/f/a.wxml'] = [$gwx10_XC_12, './packageCreate/pages/luckyWheel/f/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/luckyWheel/f/a.wxml'] = $gwx10_XC_12('./packageCreate/pages/luckyWheel/f/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/luckyWheel/g/c/a.wxml'] = [$gwx10_XC_12, './packageCreate/pages/luckyWheel/g/c/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/luckyWheel/g/c/a.wxml'] = $gwx10_XC_12('./packageCreate/pages/luckyWheel/g/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/luckyWheel/g/d.wxml'] = [$gwx10_XC_12, './packageCreate/pages/luckyWheel/g/d.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/luckyWheel/g/d.wxml'] = $gwx10_XC_12('./packageCreate/pages/luckyWheel/g/d.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/luckyWheel/g/e/a.wxml'] = [$gwx10_XC_12, './packageCreate/pages/luckyWheel/g/e/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/luckyWheel/g/e/a.wxml'] = $gwx10_XC_12('./packageCreate/pages/luckyWheel/g/e/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/luckyWheel/h/b.wxml'] = [$gwx10_XC_12, './packageCreate/pages/luckyWheel/h/b.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/luckyWheel/h/b.wxml'] = $gwx10_XC_12('./packageCreate/pages/luckyWheel/h/b.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/luckyWheel/i/a.wxml'] = [$gwx10_XC_12, './packageCreate/pages/luckyWheel/i/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/luckyWheel/i/a.wxml'] = $gwx10_XC_12('./packageCreate/pages/luckyWheel/i/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/luckyWheel/luckyWheel.wxml'] = [$gwx10_XC_12, './packageCreate/pages/luckyWheel/luckyWheel.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/luckyWheel/luckyWheel.wxml'] = $gwx10_XC_12('./packageCreate/pages/luckyWheel/luckyWheel.wxml');
}
__wxRoute = 'packageCreate/$/cl';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/$/cl.js';
define(
    'packageCreate/$/cl.js',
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
            d: {
                noNotice: false
            },
            m: {
                cancel() {
                    this.confirm();
                    this.t('cancel');
                },
                confirm() {
                    this.t('confirm', {
                        noNotice: this.noNotice
                    });
                },
                oG() {
                    this.s({
                        noNotice: !this.noNotice
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/$/cl.js'
    }
);
require('./packageCreate/$/cl.js');
__wxRoute = 'packageCreate/$/mo';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/$/mo.js';
define(
    'packageCreate/$/mo.js',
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
                firstTitle: [0, '很遗憾'],
                secondTitle: [0, '你和奖品擦肩而过了'],
                buttonText: [0, '再抽一次'],
                url: [0, 'https://promotion.pddpic.com/promo/ktt/wx/4c4d.png.slim.png'],
                orderChance: [1, 0],
                noChance: [
                    2,
                    false,
                    function (t) {
                        this.formatInfo(t);
                    }
                ],
                showMyPrizeEntry: [2, false]
            },
            d: {
                wheelId: ''
            },
            lifetimes: {
                attached() {
                    this.$impr({
                        page_el_sn: this.noChance ? 4123690 : 4123688,
                        extParams: {
                            wheelId: this.wheelId
                        }
                    });
                }
            },
            m: {
                formatInfo(t) {
                    t
                        ? this.s({
                              firstTitle: '下单得' + this.orderChance + '次机会',
                              secondTitle: this.orderChance ? '大奖数量有限，事不宜迟哦' : '期待下次的福利吧',
                              buttonText: this.orderChance ? '立即下单' : '好的',
                              url: 'https://promotion.pddpic.com/promo/ktt/wx/960c.png.slim.png'
                          })
                        : this.s({
                              firstTitle: '很遗憾',
                              secondTitle: '你和奖品擦肩而过了',
                              buttonText: '再抽一次',
                              url: 'https://promotion.pddpic.com/promo/ktt/wx/4c4d.png.slim.png'
                          });
                },
                rotate() {
                    this.$click({
                        page_el_sn: this.noChance ? 4123690 : 4123688,
                        extParams: {
                            wheelId: this.wheelId
                        }
                    });
                    if (this.noChance) {
                        var { orderChance: t } = this;
                        var e = {};
                        if (t) {
                            e.orderChance = t;
                        }
                        this.t('close', e);
                    } else {
                        this.t('success');
                    }
                },
                closeDialog() {
                    this.noChance ? this.t('close') : this.t('success');
                },
                qC() {},
                qD() {
                    this.t('myPrize', {
                        fromOrderChance: true
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/$/mo.js'
    }
);
require('./packageCreate/$/mo.js');
__wxRoute = 'packageCreate/pages/luckyWheel/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/luckyWheel/b/a.js';
define(
    'packageCreate/pages/luckyWheel/b/a.js',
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
        var r = require('../../../c');
        (0, e.p)({
            externalClasses: ['title-class'],
            b: [r.d5],
            p: {
                setted: [2, false],
                freeLotteryNumber: [0, ''],
                orderAddNumber: [0, ''],
                prizeLimitNumber: [0, '']
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/luckyWheel/b/a.js'
    }
);
require('./packageCreate/pages/luckyWheel/b/a.js');
__wxRoute = 'packageCreate/pages/luckyWheel/e/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/luckyWheel/e/a.js';
define(
    'packageCreate/pages/luckyWheel/e/a.js',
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
        var r = require('../../../c');
        (0, e.p)({
            b: [r.d5],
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
        currentFile: 'packageCreate/pages/luckyWheel/e/a.js'
    }
);
require('./packageCreate/pages/luckyWheel/e/a.js');
__wxRoute = 'packageCreate/pages/luckyWheel/f/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/luckyWheel/f/a.js';
define(
    'packageCreate/pages/luckyWheel/f/a.js',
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
        var l = require('../../../$/fr');
        var t = require('../../../$/fu');
        (0, e.p)({
            p: {
                wheelStyle: [1, l.W.wheel],
                wheelStyleList: [4, []]
            },
            d: {
                WHEEL_STYLE_MAP: t.W
            },
            m: {
                setValue(l) {
                    var { value: t } = (0, e.g)(l);
                    if (t !== this.wheelStyle) {
                        this.t('wheelStyleChange', {
                            value: t
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/luckyWheel/f/a.js'
    }
);
require('./packageCreate/pages/luckyWheel/f/a.js');
__wxRoute = 'packageCreate/pages/luckyWheel/g/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/luckyWheel/g/c/a.js';
define(
    'packageCreate/pages/luckyWheel/g/c/a.js',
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

        var e = require('../../../../../c');
        var t = require('../../../../c');
        (0, e.p)({
            p: {
                show: [2, false]
            },
            d: {
                PRIZE_LIST: t.dj,
                selectType: t.d7.coupon,
                PRIZE_TYPE: t.d7
            },
            m: {
                close() {
                    this.t('close');
                },
                changeType(t) {
                    var { type: s } = (0, e.g)(t);
                    this.s({
                        selectType: s
                    });
                },
                addPrizeData() {
                    this.t('addPrizeData', {
                        type: this.selectType
                    });
                    this.close();
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/luckyWheel/g/c/a.js'
    }
);
require('./packageCreate/pages/luckyWheel/g/c/a.js');
__wxRoute = 'packageCreate/pages/luckyWheel/g/d';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/luckyWheel/g/d.js';
define(
    'packageCreate/pages/luckyWheel/g/d.js',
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
        var t = require('../../../../@babel/runtime/w');
        var a = require('../../../../c');
        require('../../../../n/bh/a');
        var i = require('../../../$/fr');
        var d = require('../../../$/fw');
        var s = require('../../../$/fu');
        var r = require('../../../c');
        (0, a.p)({
            b: [
                a.a,
                a.s,
                {
                    data() {
                        return {
                            showSelectPrize: false,
                            showSelfSetName: false,
                            curIndex: -1,
                            curPrizeName: '',
                            curPrizeType: null
                        };
                    },
                    methods: {
                        showAddPrizePanel() {
                            var { prizeList: e } = this;
                            e.length >= r.dk
                                ? this.$showToast('最多可添加' + r.dk + '个奖品')
                                : this.setData({
                                      showSelectPrize: true
                                  });
                        },
                        addPrizeData(e) {
                            var { type: i } = (0, a.g)(e);
                            if (i === r.d7.goods) this.addOrModifyGoodsPrize();
                            else if (i === r.d7.self) {
                                this.setData({
                                    showSelfSetName: true,
                                    curPrizeName: '',
                                    curPrizeType: i
                                });
                            } else {
                                var { prizeList: d } = this;
                                this.setData(
                                    {
                                        prizeList: d.concat(t({}, r.d8[i])),
                                        curPrizeType: i
                                    },
                                    this.pageScrollToBottom
                                );
                            }
                        },
                        editPrizeName(e) {
                            var { index: t, prizeName: i, prizeType: d } = (0, a.g)(e);
                            this.setData({
                                showSelfSetName: true,
                                curIndex: t,
                                curPrizeName: i,
                                curPrizeType: d
                            });
                        },
                        setPrizeName(i) {
                            var { prizeName: d, isEdit: s } = (0, a.g)(i);
                            var { prizeList: o, curIndex: l, curPrizeType: u } = this;
                            if (s) {
                                this.setData(e({}, 'prizeList[' + l + '].redeemName', d));
                            } else {
                                var n = t(
                                    t({}, r.d8[u]),
                                    {},
                                    {
                                        redeemName: d
                                    }
                                );
                                if (u === r.d7.self) {
                                    var h = (o || []).find((e) => e.prizeType === r.d7.self && e.redeemWxId);
                                    if (h && h.redeemWxId) {
                                        n.redeemWxId = h.redeemWxId;
                                    }
                                }
                                this.setData(
                                    {
                                        prizeList: o.concat(n)
                                    },
                                    this.pageScrollToBottom
                                );
                            }
                        },
                        deletePrize(e) {
                            var { index: i } = (0, a.g)(e);
                            var { prizeList: d = [] } = this;
                            d.splice(i, 1);
                            this.setData(
                                t(
                                    {
                                        prizeList: d
                                    },
                                    this.getLuckyRate(d)
                                )
                            );
                        },
                        pageScrollToBottom() {
                            uni.createSelectorQuery()
                                .in(uni)
                                .select('#luck-whell-wrap')
                                .boundingClientRect()
                                .exec((e) => {
                                    if (e) {
                                        uni.pageScrollTo({
                                            scrollTop: e.bottom
                                        });
                                    }
                                });
                        }
                    }
                },
                {
                    methods: {
                        addCouponAmountRule(e, t) {
                            e.add('required', t, '请输入立减金额');
                            e.add('shouldBePrice', t, '请输入正确的立减金额');
                            e.add('minValue', t, 1, '立减金额不能小于1元');
                            e.add('maxValue', t, 10000, '立减金额不能大于10000元');
                        },
                        addMinCouponAmountRule(e, t, a) {
                            e.add('required', t, '请输入满减券使用门槛');
                            e.add('shouldBePrice', t, '请输入正确的满减券使用门槛');
                            e.add('minValue', t, 1, '满减券的使用门槛不能小于1元');
                            e.add('maxValue', t, 99999, '满减券的使用门槛不能大于99999元');
                            if (a) {
                                e.add('minValue', t, a, '满减券的立减金额需小于使用门槛');
                                e.add('minValue', 100 * parseFloat(a), t, '满减券的立减金额需高于使用门槛的1%');
                            }
                        },
                        addTotalQuantityRule(e, t, a) {
                            e.add('required', t, '请输入奖品数量');
                            e.add('onlyNumber', t, '奖品数量需为整数');
                            e.add('minValue', t, 1, '奖品数量不能小于1');
                            e.add('maxValue', t, 9999, '奖品数量不能大于9999');
                            if (a) {
                                e.add('minValue', t, a, '奖品数量不能少于已发出的奖品数量');
                            }
                        },
                        addWinRateRule(e, t, a) {
                            e.add('required', t, '请输入中奖概率');
                            e.add('strictPrice', t, '请输入正确的中奖概率');
                            e.add('moreThan', t, 0, '中奖概率不能小于0');
                            e.add('maxValue', t, 100, '中奖概率不能大于100%');
                            if (a) {
                                e.add('maxValue', a, 100, '总中奖概率不能大于100%');
                            }
                        },
                        addCouponDurationDaysRule(e, t) {
                            e.add('required', t, '请输入使用期限');
                            e.add('onlyNumber', t, '输入的使用期限应该是整数');
                            e.add('minValue', t, 1, '输入的使用期限不能小于1');
                            e.add('maxValue', t, 30, '输入的使用期限不能大于30');
                        },
                        addRedeemDaysRule(e, t) {
                            e.add('required', t, '请输入兑换期限');
                            e.add('onlyNumber', t, '输入的兑换期限应该是整数');
                            e.add('minValue', t, 1, '输入的兑换期限不能小于1');
                            e.add('maxValue', t, 99, '输入的兑换期限不能大于99');
                        },
                        addRedeemWxIdRule(e, t) {
                            e.add('required', t, '请输入兑换微信号');
                        },
                        addRedeemNameRule(e, t) {
                            e.add('required', t, '请输入实物奖品名称');
                        },
                        addExpressListRule(e, t) {
                            e.add('required', t, '请选择物流方式');
                        },
                        addTotalWinRateRule(e, t, a) {
                            e.add('maxValue', t, 100, '总中奖概率不能大于100%');
                            if (a) {
                                e.add('minValue', t, 100, '总中奖概率与不中奖概率不匹配');
                            }
                        },
                        addPrizesNumRule(e, t) {
                            e.add('minValue', t, 1, '请设置至少1个奖品');
                        }
                    }
                }
            ],
            p: {
                wheelStyle: [1, i.W.wheel],
                wheelStyleList: [4, []],
                prizeList: [4, []],
                expressList: [4, []]
            },
            d: {
                PRIZE_TYPE: r.d7,
                WHEEL_STYLE: i.W,
                WHEEL_STYLE_MAP: s.W,
                MAX_PRIZES_NUM: r.dk,
                MAX_PRIZE_PIC_NUM: r.dl,
                wheelStyle: i.W.wheel,
                prizeList: [],
                expressList: [],
                expressText: '',
                mustBeLucky: false,
                totalLuckyRate: 0,
                unLuckyRate: 100,
                DEFAULT_GOODS_IMGS: a.ar
            },
            lifetimes: {
                attached() {
                    var { wheelStyle: e, prizeList: i, expressList: s } = this;
                    this.s(
                        t(
                            t(
                                {
                                    wheelStyle: e,
                                    prizeList: (0, a.dB)(i)
                                },
                                this.getLuckyRate(i)
                            ),
                            {},
                            {
                                expressList: (0, a.dB)(s),
                                expressText: (0, d.g)(s)
                            }
                        )
                    );
                }
            },
            m: {
                changeCouponAmount(e) {
                    this.validateSet(e, this.addCouponAmountRule);
                },
                changeMinCouponAmount(e) {
                    this.validateSet(e, this.addMinCouponAmountRule);
                },
                changeTotalQuantity(e) {
                    var { index: t } = (0, a.g)(e);
                    var { wonQuantity: i = 0 } = this.prizeList[t] || {};
                    this.validateSet(e, (e, t) => {
                        this.addTotalQuantityRule(e, t, i);
                    });
                },
                setWinRate(i) {
                    var { index: d, value: s } = (0, a.g)(i);
                    var r = {};
                    if (s && /^(0|[1-9]\d*)($|\.\d+$)/.test(s)) {
                        var o = String(parseFloat(s));
                        var l = o.indexOf('.');
                        var u = o.slice(l + 1).length;
                        l < 0
                            ? ((r.allRateNumber = 100), (r.showRateNumber = s))
                            : 1 === u
                            ? ((r.allRateNumber = 1000), (r.showRateNumber = parseInt(10 * parseFloat(s))))
                            : 2 === u && ((r.allRateNumber = 10000), (r.showRateNumber = parseInt(100 * parseFloat(s))));
                    }
                    var { prizeList: n } = this;
                    Object.assign(
                        n[d],
                        t(
                            {
                                winRate: s
                            },
                            r
                        )
                    );
                    this.s(t(e({}, 'prizeList[' + d + ']', n[d]), this.getLuckyRate(n)));
                },
                changeWinRate(e) {
                    var { prizeList: t } = this;
                    var { totalLuckyRate: a } = this.getLuckyRate(t);
                    this.validateSet(
                        e,
                        (e, t) => {
                            this.addWinRateRule(e, t, a);
                        },
                        () => this.setWinRate(e)
                    );
                },
                changeCouponDurationDays(e) {
                    this.validateSet(e, this.addCouponDurationDaysRule);
                },
                changeRedeemDays(e) {
                    this.validateSet(e, this.addRedeemDaysRule);
                },
                changeRedeemWxId(e) {
                    var { value: t } = (0, a.g)(e);
                    var { prizeList: i } = this;
                    i.forEach((e) => {
                        e.prizeType !== r.d7.self || e.redeemWxId || (e.redeemWxId = t);
                    });
                    this.validateSet(e, this.addRedeemWxIdRule, () =>
                        this.s({
                            prizeList: i
                        })
                    );
                },
                changePrizePics(t) {
                    var { index: i, galleryUrl: d = [] } = (0, a.g)(t);
                    d.forEach((e) => (e.showChangeHint = false));
                    this.s(e({}, 'prizeList[' + i + '].prizePics', d));
                },
                changeLogistics() {
                    var that = this;
                    var { expressList: t } = this;
                    t.length
                        ? this.$showModal({
                              title: '确认要修改物流方式吗？',
                              content: '修改后，该转盘所有实物奖品均使用此物流方式',
                              cancelText: '再想想',
                              confirmText: '确认'
                          }).then(function (t) {
                              var { confirm: a } = void 0 === t ? {} : t;
                              if (a) {
                                  that.gotoModifyLogistics();
                              }
                          })
                        : this.gotoModifyLogistics();
                },
                editInterceptor(e) {
                    var { index: t } = (0, a.g)(e);
                    var { prizeModelId: i } = this.prizeList[t] || {};
                    if (i) {
                        this.$showToast({
                            title: '不可修改'
                        });
                    }
                    return !i;
                },
                gotoModifyLogistics() {
                    a.J.cancelEvent(62);
                    if (this.cancelSetLogisticsMethod) {
                        this.cancelSetLogisticsMethod();
                    }
                    this.cancelSetLogisticsMethod = a.J.listenOnce(62, (e) => {
                        var { expressList: t } = e;
                        this.s({
                            expressList: t,
                            expressText: (0, d.g)(t)
                        });
                    });
                    var { expressList: e } = this;
                    a.J.trigger(63, {
                        expressList: e,
                        canSelectMultiLogistics: true,
                        mentionManagerEnabled: false,
                        cannotSetShipping: true
                    });
                    (0, a.O)({
                        url: a.L.logisticsMethod
                    });
                },
                validatePrizeList() {
                    var { prizeList: e = [], expressList: t, mustBeLucky: i } = this;
                    var d = '';
                    e.some((e, i) => {
                        var s = new a.bN({
                            errorPrefix: '奖品' + (i + 1)
                        });
                        var { prizeType: o, totalQuantity: l, winRate: u, wonQuantity: n = 0 } = e;
                        if ([r.d7.coupon, r.d7.full].includes(o)) {
                            this.addCouponAmountRule(s, e.couponAmountYuan);
                            this.addCouponDurationDaysRule(s, e.couponDurationDays);
                        }
                        if (o === r.d7.full) {
                            this.addMinCouponAmountRule(s, e.couponMinAmountYuan, e.couponAmountYuan);
                        }
                        this.addTotalQuantityRule(s, l, n);
                        this.addWinRateRule(s, u);
                        if (o === r.d7.self) {
                            this.addRedeemDaysRule(s, e.redeemDays);
                            this.addRedeemNameRule(s, e.redeemName);
                            this.addRedeemWxIdRule(s, e.redeemWxId);
                        }
                        if (o === r.d7.goods) {
                            this.addRedeemNameRule(s, e.redeemName);
                            this.addExpressListRule(s, t.length);
                        }
                        return !!(d = s.validate());
                    });
                    if (!d) {
                        var s = new a.bN();
                        var { totalLuckyRate: o } = this.getLuckyRate(e);
                        this.addTotalWinRateRule(s, o, i);
                        this.addPrizesNumRule(s, e.length);
                        d = s.validate();
                    }
                    if (d) {
                        this.$showToast({
                            title: d
                        });
                    }
                    return !d;
                },
                getPrizeValidResult() {
                    var { prizeList: e, wheelStyle: t, expressList: a } = this;
                    return {
                        prizeList: e,
                        wheelStyle: t,
                        expressList: a
                    };
                },
                getLuckyRate(e, t, a) {
                    var i = e.reduce((e, i, d) => e + (100 * parseFloat(d === t ? a : i.winRate) || 0), 0);
                    return {
                        totalLuckyRate: i / 100,
                        unLuckyRate: Math.max(10000 - i, 0) / 100
                    };
                },
                validateSet(e, t, i) {
                    var { value: d } = (0, a.g)(e);
                    var s = new a.bN();
                    t(s, d);
                    var r = s.validate();
                    r
                        ? this.$showToast({
                              title: r
                          })
                        : i
                        ? i(e)
                        : this.handleStandardBlur(e);
                },
                addOrModifyGoodsPrize(i) {
                    var { index: s } = (0, a.g)(i);
                    var { prizeList: o = [], expressList: l } = this;
                    var u = o[s] || {};
                    var { redeemName: n, prizePics: h } = u;
                    var c = s >= 0;
                    this.$currentPage.$eventChannel.cancel(54);
                    this.$currentPage.$eventChannel.emitPromise(54, {
                        goodsInfo: t(
                            t({}, u),
                            {},
                            {
                                goodsCover: (0, a.k)(h, '0.url') || '',
                                goodsName: n
                            }
                        ),
                        expressList: l
                    });
                    this.$currentPage.$eventChannel.cancel(53);
                    this.$currentPage.$eventChannel.onceOnShow(53, (a) => {
                        var { goodsInfo: i, expressList: l } = a;
                        var { goodsName: n, winRate: h, totalQuantity: m, externalSkuId: p, goodsPropertyList: g, categoryInfo: R, goodsImg: L } = i;
                        var x = c ? s : o.length;
                        this.s(
                            e(
                                e(
                                    e(
                                        {},
                                        'prizeList[' + x + ']',
                                        t(
                                            t(t({}, r.d8[r.d7.goods]), u),
                                            {},
                                            {
                                                redeemName: n,
                                                prizePics: (null == L ? void 0 : L.url) ? [L] : [],
                                                winRate: h,
                                                totalQuantity: m,
                                                externalSkuId: p,
                                                goodsPropertyList: g,
                                                categoryInfo: R,
                                                catId: (null == R ? void 0 : R.catId) || ''
                                            }
                                        )
                                    ),
                                    'expressList',
                                    l
                                ),
                                'expressText',
                                (0, d.g)(l)
                            )
                        );
                    });
                    (0, a.O)({
                        url: a.L.addGiftEdit,
                        params: {
                            is_from_lucky_wheel: 1
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/luckyWheel/g/d.js'
    }
);
require('./packageCreate/pages/luckyWheel/g/d.js');
__wxRoute = 'packageCreate/pages/luckyWheel/g/e/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/luckyWheel/g/e/a.js';
define(
    'packageCreate/pages/luckyWheel/g/e/a.js',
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

        var e = require('../../../../../c');
        require('../../../../../n/bh/a');
        (0, e.p)({
            p: {
                curPrizeName: [
                    0,
                    '',
                    function (e) {
                        this.s({
                            prizeName: e
                        });
                    }
                ],
                isCustomize: [2, false]
            },
            d: {
                prizeName: ''
            },
            m: {
                changeValue(e) {
                    var { value: i } = e.detail;
                    this.s({
                        prizeName: i
                    });
                },
                confirm() {
                    var i;
                    var { prizeName: a, curPrizeName: t } = this;
                    a ? a.length > 12 && (i = '奖品名称不能大于12个字') : (i = '请输入奖品名称');
                    i
                        ? (0, e.h)({
                              title: i,
                              icon: 'none'
                          })
                        : (this.cancel(),
                          this.t('setName', {
                              prizeName: a,
                              isEdit: !!t
                          }));
                },
                cancel() {
                    this.t('cancel');
                },
                G4() {
                    this.s({
                        prizeName: ''
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/luckyWheel/g/e/a.js'
    }
);
require('./packageCreate/pages/luckyWheel/g/e/a.js');
__wxRoute = 'packageCreate/pages/luckyWheel/h/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/luckyWheel/h/b.js';
define(
    'packageCreate/pages/luckyWheel/h/b.js',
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
        var d = require('../../../../c');
        (0, d.p)({
            b: [
                d.s,
                {
                    methods: {
                        addFreeNumberRule(e, d) {
                            e.add('required', d || 0 === d, '请输入免费抽奖次数');
                            e.add('onlyNumber', d, '免费抽奖次数需为整数');
                            e.add('maxValue', d, 10, '免费抽奖次数不能大于10');
                            e.add('minValue', d, 0, '免费抽奖次数不能小于0');
                        },
                        addAddNumberRule(e, d) {
                            e.add('required', d, '请输入下单增加次数');
                            e.add('onlyNumber', d, '下单增加次数需为整数');
                            e.add('maxValue', d, 10, '下单增加次数不能大于10');
                            e.add('minValue', d, 1, '下单增加次数不能小于1');
                        },
                        addPrizeLimitRule(e, d) {
                            e.add('required', d, '请输入每位用户最多中奖次数');
                            e.add('onlyNumber', d, '每位用户最多中奖次数需为整数');
                            e.add('maxValue', d, 10, '每位用户最多中奖次数不能大于10');
                            e.add('minValue', d, 1, '每位用户最多中奖次数不能小于1');
                        }
                    }
                }
            ],
            p: {
                orderAddNumber: [0, ''],
                freeLotteryNumber: [0, ''],
                prizeLimitNumber: [0, '']
            },
            d: {
                orderAddNumber: '',
                freeLotteryNumber: '',
                prizeLimitNumber: ''
            },
            lifetimes: {
                attached() {
                    var { orderAddNumber: e, freeLotteryNumber: d, prizeLimitNumber: r } = this;
                    this.s({
                        orderAddNumber: e,
                        freeLotteryNumber: d,
                        prizeLimitNumber: r
                    });
                }
            },
            m: {
                validateFreeNumber(e) {
                    this.validateSet(e, this.addFreeNumberRule);
                },
                validateAddNumber(e) {
                    this.validateSet(e, this.addAddNumberRule);
                },
                validatePrizeLimit(e) {
                    this.validateSet(e, this.addPrizeLimitRule);
                },
                validatePrizeNumbers() {
                    var { freeLotteryNumber: e, orderAddNumber: r, prizeLimitNumber: a } = this;
                    var i = new d.bN();
                    this.addFreeNumberRule(i, e);
                    this.addAddNumberRule(i, r);
                    this.addPrizeLimitRule(i, a);
                    var t = i.validate();
                    if (t) {
                        this.$showToast({
                            title: t
                        });
                    }
                    return !t;
                },
                getPrizeNumbersValidResult() {
                    return e({}, this);
                },
                validateSet(e, r) {
                    var { value: a } = (0, d.g)(e);
                    var i = new d.bN();
                    r(i, a);
                    var t = i.validate();
                    t
                        ? this.$showToast({
                              title: t
                          })
                        : this.handleStandardBlur(e);
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/luckyWheel/h/b.js'
    }
);
require('./packageCreate/pages/luckyWheel/h/b.js');
__wxRoute = 'packageCreate/pages/luckyWheel/i/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/luckyWheel/i/a.js';
define(
    'packageCreate/pages/luckyWheel/i/a.js',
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
            p: {
                collectionActivityNo: [0, ''],
                wheelId: [0, '']
            },
            d: {
                PRIZE_TYPE: a.d7,
                WHEEL_STATUS: a.dd,
                searchValue: '',
                totalCount: 0,
                fillCount: 0,
                winRecordList: [],
                hasMore: true
            },
            lifetimes: {
                attached: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(that.resetData(), function () {
                        var { fillCount: t } = that;
                        if (t) {
                            that.$impr({
                                page_el_sn: 4903951
                            });
                        }
                    });
                })
            },
            m: {
                resetData: (0, t._)(function () {
                    var that = this;
                    that.pageNumber = 1;
                    that.loading = false;
                    return (0, t.a8)(that.ag5());
                }),
                handleSearch(e) {
                    this.$click({
                        page_el_sn: a.d6.search
                    });
                    var { value: r } = (0, t.g)(e);
                    this.s({
                        searchValue: r
                    });
                    this.resetData();
                },
                ag5: (0, t._)(function () {
                    var that = this;
                    var { wheelId: i, searchValue: o } = that;
                    if (!that.loading) {
                        that.loading = true;
                        var n = that.pageNumber;
                        return (0, t.f)(
                            that
                                .$baseRequest(
                                    e(
                                        e({}, a.dn),
                                        {},
                                        {
                                            data: {
                                                wheel_id: i,
                                                page: n,
                                                size: 10,
                                                search_keyword: o || ''
                                            }
                                        }
                                    )
                                )
                                .catch(t.e),
                            function (i) {
                                if (i && i.result) {
                                    var { totalCount: o, records: s, serverTime: l, needExpressGoodsPrizeCount: u } = i.result || {};
                                    var [d, c] = [false, false];
                                    var m = (s || []).map((r) => {
                                        var { prizeType: i, couponPrize: o, customPrize: n, goodsPrize: s, createdAt: u, userInfo: m = {}, serialNo: h } = r;
                                        var p = e(
                                            {
                                                prizeType: i,
                                                createdTime: t.N.timeSpan(u / 1000, l / 1000) + '前',
                                                serialNo: h
                                            },
                                            m
                                        );
                                        if (o) {
                                            var { minAmount: f, discountAmount: v, prizeStatus: g } = o;
                                            if (g !== a.dm.normal) {
                                                p.statusName = g === a.dm.overTime ? '已过期' : '已使用';
                                            }
                                            p = e(
                                                e({}, p),
                                                {},
                                                {
                                                    minAmountYuan: t.N.price(f, 100),
                                                    discountAmountYuan: t.N.price(v, 100)
                                                }
                                            );
                                        }
                                        if (n) {
                                            d = true;
                                            var { customPrizeName: _, redeemWxId: z, redeemCode: N, prizeStatus: w } = n;
                                            if (w !== a.dm.normal) {
                                                p.statusName = w === a.dm.overTime ? '已过期' : '已核销';
                                            }
                                            p = e(
                                                e({}, p),
                                                {},
                                                {
                                                    customPrizeName: _,
                                                    redeemWxId: z,
                                                    redeemCode: N
                                                }
                                            );
                                        }
                                        if (s) {
                                            c = true;
                                            p = e(e({}, p), s);
                                        }
                                        return p;
                                    });
                                    var { winRecordList: h = [], fillCount: p } = that;
                                    h = 1 === n ? m : h.concat(m);
                                    p = 1 === n ? u : p;
                                    that.s({
                                        fillCount: p,
                                        totalCount: o,
                                        winRecordList: h,
                                        hasMore: m.length && h.length < o
                                    });
                                    that.pageNumber = n + 1;
                                    that.t('prizeRecordLoad', {
                                        hasCustomPrize: d,
                                        hasGoodsPrize: c
                                    });
                                }
                                that.loading = false;
                            }
                        );
                    }
                }),
                goToDetail() {
                    var { wheelId: e, fillCount: a, collectionActivityNo: r } = this;
                    (0, t.O)({
                        url: t.L.lwPrizeDetail,
                        params: {
                            wheel_id: e,
                            lw_fill_count: a,
                            collection_activity_no: r
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/luckyWheel/i/a.js'
    }
);
require('./packageCreate/pages/luckyWheel/i/a.js');
__wxRoute = 'packageCreate/pages/luckyWheel/luckyWheel';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/luckyWheel/luckyWheel.js';
define(
    'packageCreate/pages/luckyWheel/luckyWheel.js',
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

        var e = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var i = require('../../$/a5');
        var a = require('../../c');
        var o = require('../../$/g');
        var r = require('../../$/aw');
        var n = require('../../$/fu');
        var s = require('../../$/fr');
        var l = {
            data: {
                showGuide: false
            },
            toggleGuidePageShow() {
                var e = !this.showGuide;
                if (e) {
                    this.$impr({
                        page_el_sn: a.d6.imprGuide
                    });
                }
                this.setData({
                    showGuide: e
                });
            },
            checkGuidePageShow() {
                var e = (0, t.aF)(() => uni.getStorageSync('54'), 0);
                this.showGuideNum = +e || 0;
                this.showGuideNum || this.toggleGuidePageShow();
            },
            hideGuidePage() {
                this.toggleGuidePageShow();
                this.hasShowGuide ||
                    ((0, t.aF)(() => {
                        uni.setStorage({
                            key: '54',
                            data: this.showGuideNum + 1
                        });
                    }),
                    (this.hasShowGuide = true));
            }
        };
        var u = {
            sourceToView(i) {
                if (void 0 === i) {
                    i = {};
                }
                var {
                    prizeModelId: o,
                    couponDiscountAmount: r,
                    prizeType: n,
                    couponMinAmount: s,
                    couponDurationDays: l,
                    customPrizeName: u,
                    redeemDays: c,
                    redeemWxId: d,
                    totalQuantity: h,
                    couponCanTake: p,
                    wonQuantity: m,
                    winRateDecimal: w,
                    goodsPrizeName: g,
                    prizePics: f = []
                } = i;
                var y = w / 10000;
                var v = 100;
                var S = y;
                var _ = String(parseFloat(y));
                var z = _.indexOf('.');
                if (z > 0) {
                    1 === _.slice(z + 1).length ? ((v = 1000), (S = 10 * y)) : ((v = 10000), (S = 100 * y));
                }
                var P = u || g;
                if ([a.d7.full, a.d7.coupon].includes(n)) {
                    P = a.d8[n].redeemName || '';
                }
                return e(
                    e({}, i),
                    {},
                    {
                        prizeModelId: o,
                        prizeType: n,
                        couponDurationDays: l,
                        redeemDays: c,
                        redeemWxId: d,
                        totalQuantity: h,
                        wonQuantity: m,
                        couponCanTake: p,
                        winRate: y,
                        remainQuantity: h - m,
                        couponAmountYuan: t.N.price(r, 100),
                        couponMinAmountYuan: t.N.price(s, 100),
                        redeemName: P,
                        allRateNumber: v,
                        showRateNumber: S,
                        prizePics: f.map((e) => ({
                            url: e
                        }))
                    }
                );
            },
            viewToSource(e) {
                if (void 0 === e) {
                    e = {};
                }
                var {
                    prizeType: t,
                    totalQuantity: i,
                    winRate: o,
                    prizeModelId: r,
                    couponAmountYuan: n,
                    couponDurationDays: s,
                    couponMinAmountYuan: l,
                    redeemName: u,
                    redeemDays: c,
                    redeemWxId: d,
                    externalSkuId: h,
                    prizePics: p = [],
                    goodsPropertyList: m,
                    categoryInfo: w
                } = e;
                var g = {
                    prizeType: t,
                    totalQuantity: i,
                    winRateDecimal: parseInt(10000 * o) || 0,
                    prizeModelId: r || ''
                };
                if ([a.d7.full, a.d7.coupon].includes(t)) {
                    g.couponDiscountAmount = 100 * parseFloat(n);
                    g.couponDurationDays = s;
                }
                if (t === a.d7.full) {
                    g.couponMinAmount = 100 * parseFloat(l);
                }
                if ([a.d7.self, a.d7.goods].includes(t)) {
                    g.prizePics = p.map((e) => e.url);
                }
                if (t === a.d7.self) {
                    g.customPrizeName = u;
                    g.redeemDays = c;
                    g.redeemWxId = d;
                }
                if (t === a.d7.goods) {
                    Object.assign(g, {
                        goodsPrizeName: u,
                        externalSkuId: h,
                        goodsPropertyList: m,
                        categoryInfo: w,
                        catId: (null == w ? void 0 : w.catId) || ''
                    });
                }
                return g;
            }
        };
        var c = {
            data: {
                lwChance: 10,
                lwStatus: 1,
                lwCurPrize: {},
                lwPrizelist: [],
                lwAmimation: false,
                lwDialog: false,
                lwPrizeDialog: false,
                showWheelStylePanel: false,
                wheelStyleTemp: null
            },
            initLuckyDraw() {
                var { prizeList: e, freeLotteryNumber: t } = this;
                this.setData({
                    lwAmimation: true,
                    lwPrizelist: this.formatLwPrizelist(e),
                    lwChance: t
                });
            },
            toggleLwAmimation() {
                var e = {
                    lwAmimation: !this.lwAmimation
                };
                if (e.lwAmimation) {
                    Object.assign(e, {
                        lwDialog: false,
                        lwPrizeDialog: false
                    });
                }
                this.setData(e);
            },
            toggleLwDialog() {
                this.setData({
                    lwDialog: !this.lwDialog
                });
            },
            toggleLwPrizeDialog() {
                var { lwPrizeDialog: e } = this;
                this.setData({
                    lwPrizeDialog: !e,
                    lwAmimation: e
                });
            },
            rollingEnd(e) {
                var { lwPrizelist: i } = this;
                var a = (0, t.g)(e);
                var o = a.prizeLevel;
                o && o <= i.length ? Object.assign(a, i[o - 1]) : (a.prizeLevel = 0);
                var { lwChance: r } = this;
                if (r) {
                    r--;
                }
                this.setData({
                    lwAmimation: false,
                    lwDialog: true,
                    lwCurPrize: a,
                    lwChance: r
                });
            },
            toggleWheelStylePanel() {
                var { showWheelStylePanel: e, wheelStyle: t } = this;
                this.setData({
                    showWheelStylePanel: !e,
                    lwAmimation: e,
                    wheelStyleTemp: e ? null : t
                });
            },
            switchWheelStyle() {
                var { wheelStyleTemp: e } = this;
                this.setData({
                    wheelStyle: e,
                    showWheelStylePanel: false,
                    lwAmimation: true
                });
            },
            getEndTime: (e) => Date.now() + 24 * (e || 0) * 3600 * 1000,
            formatLwPrizelist(t) {
                return t.map((t, i) => {
                    var {
                        prizeType: o,
                        couponDiscountAmount: r,
                        couponMinAmount: n,
                        couponDurationDays: s,
                        customPrizeName: l,
                        redeemDays: c,
                        redeemWxId: d,
                        goodsPrizeName: h,
                        prizePics: p
                    } = u.viewToSource(t);
                    var m = e(
                        e({}, t),
                        {},
                        {
                            prizeType: o,
                            prizeLevel: i + 1
                        }
                    );
                    if ([a.d7.full, a.d7.coupon].includes(o)) {
                        m.couponPrize = {
                            discountAmount: r,
                            minAmount: n,
                            endTime: this.getEndTime(s)
                        };
                    }
                    if (o === a.d7.self) {
                        m.customPrize = {
                            customPrizeName: l,
                            prizePics: p,
                            redeemWxId: d,
                            redeemDeadline: this.getEndTime(c)
                        };
                    }
                    if (o === a.d7.goods) {
                        m.goodsPrize = {
                            goodsPrizeName: h,
                            prizePics: p
                        };
                    }
                    return m;
                });
            }
        };
        var d = {
            sourceToView(t) {
                var {
                    wheelStyle: i,
                    wheelPrizeModels: a,
                    expressList: o,
                    wheelStatus: r,
                    initialChance: n,
                    orderIncrChance: s,
                    maxWinLimit: l,
                    shadowActivityNo: c
                } = void 0 === t ? {} : t;
                var d = (a || []).map(u.sourceToView) || [];
                var h = d.find((e) => false === e.couponCanTake);
                return {
                    wheelStyle: i,
                    prizeList: d,
                    wheelStatus: r,
                    freeLotteryNumber: n,
                    orderAddNumber: s,
                    prizeLimitNumber: l,
                    expressList: (o || []).map((t) =>
                        e(
                            e({}, t),
                            {},
                            {
                                isNew: false
                            }
                        )
                    ),
                    shadowActivityNo: c,
                    showCouponCannotTake: h
                };
            },
            viewToSource: function (e) {
                var { wheelStyle: t, prizeList: i, expressList: a, freeLotteryNumber: o, orderAddNumber: n, prizeLimitNumber: s } = void 0 === e ? {} : e;
                return {
                    wheel_style: t,
                    initial_chance: o,
                    order_incr_chance: n,
                    max_win_limit: s,
                    wheel_prize_models: (i || []).map(u.viewToSource),
                    express_list: (0, r.f)(a || [])
                };
            }
        };
        var h = {
            createLuckyWheel: (0, t._)(function () {
                var that = this;
                that.$click({
                    page_el_sn: a.d6.create
                });
                if (!that.creating) {
                    that.creating = true;
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, a.d9),
                                    {},
                                    {
                                        data: d.viewToSource(that)
                                    }
                                )
                            )
                            .catch(t.e),
                        function (e) {
                            return (0, t.d)(
                                function () {
                                    if (e && e.result) {
                                        var { wheelId: a } = e.result || {};
                                        return (0, t.a8)(that.afterSettingLuckyWheel(a, false));
                                    }
                                },
                                function () {
                                    that.creating = false;
                                }
                            );
                        }
                    );
                }
            }),
            modifyLuckyWheel: (0, t._)(function () {
                var that = this;
                that.$click({
                    page_el_sn: a.d6.modify
                });
                if (!that.isModifying) {
                    that.isModifying = true;
                    var { wheelId: o } = that;
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, a.da),
                                    {},
                                    {
                                        data: e(
                                            e({}, d.viewToSource(that)),
                                            {},
                                            {
                                                wheel_id: o
                                            }
                                        )
                                    }
                                )
                            )
                            .catch(t.e),
                        function (e) {
                            return (0, t.d)(
                                function () {
                                    if (e && e.result) {
                                        return (0, t.a8)(that.afterSettingLuckyWheel(o, true));
                                    }
                                },
                                function () {
                                    that.isModifying = false;
                                }
                            );
                        }
                    );
                }
            }),
            afterSettingLuckyWheel: (0, t._)(function (i, o) {
                var that = this;
                var { lw_is_from_mall: n, collection_activity_no: s } = that.$query;
                return (0, t.D)(function () {
                    return n
                        ? (0, t.G)(
                              (0, t.o)(function () {
                                  return (0, t.f)(
                                      that.$baseRequest(
                                          e(
                                              e({}, a.db),
                                              {},
                                              {
                                                  data: {
                                                      activity_no: s,
                                                      wheel_id: i
                                                  }
                                              }
                                          )
                                      ),
                                      function () {
                                          return (0, t.a8)(that.triggerBack(i, o));
                                      }
                                  );
                              }, t.q)
                          )
                        : (0, t.a8)(that.triggerBack(i, o));
                });
            }),
            triggerBack: (0, t._)(function (e, i) {
                return (0, t.f)(
                    (0, t.aj)({
                        title: (i ? '修改' : '创建') + '成功'
                    }),
                    function () {
                        t.J.trigger(183, {
                            wheelId: e
                        });
                        (0, t.dy)();
                    }
                );
            })
        };
        var p = e(
            {
                data: {}
            },
            h
        );
        var m = {
            onShow() {
                if (this.hasNavToConfirm) {
                    this.hasNavToConfirm = false;
                    var e = this.zpSelectComponent('#usingLucky');
                    if (e) {
                        e.resetData();
                    }
                }
            },
            queryLuckWheel: (0, t._)(function () {
                var that = this;
                return (0, t.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, a.dc),
                                {},
                                {
                                    data: {
                                        wheel_id: that.wheelId
                                    }
                                }
                            )
                        )
                        .catch(t.e),
                    function (e) {
                        if (e && e.result) {
                            that.setData(d.sourceToView(e.result));
                        }
                    }
                );
            }),
            switchLuckyWheel: (0, t._)(function () {
                var i = false;
                var that = this;
                var { wheelStatus: r, wheelId: s, wheelStyle: l } = that;
                var [u, c, d] = r === a.dd.going ? [a.dd.close, '关闭', a.d6.close] : [a.dd.going, '开启', a.d6.start];
                that.$click({
                    page_el_sn: d
                });
                return (0, t.d)(
                    function () {
                        if (u === a.dd.close) {
                            return (0, t.f)(
                                that.$showModal({
                                    title: '确定关闭' + n.W[l].name + '吗？',
                                    content: '关闭后团员不可抽奖，下单不累计次数，已经派发的奖励不会收回'
                                }),
                                function (e) {
                                    (e && e.confirm) || (i = true);
                                }
                            );
                        }
                    },
                    function (r) {
                        return i
                            ? r
                            : (0, t.f)(
                                  that
                                      .$baseRequest(
                                          e(
                                              e({}, a.de),
                                              {},
                                              {
                                                  data: {
                                                      wheel_id: s,
                                                      wheel_status: u
                                                  }
                                              }
                                          )
                                      )
                                      .catch(t.e),
                                  function (e) {
                                      if (e && e.result) {
                                          that.setData({
                                              wheelStatus: u
                                          });
                                          that.$showToast({
                                              title: c + '成功'
                                          });
                                      }
                                  }
                              );
                    }
                );
            }),
            deleteLuckWheel: (0, t._)(function () {
                var that = this;
                var { wheelStyle: o } = that;
                return (0, t.f)(
                    that.$showModal({
                        title: '确定删除' + n.W[o].name + '吗？'
                    }),
                    function (o) {
                        if (o && o.confirm) {
                            var { wheelId: r } = that;
                            return (0, t.f)(
                                that
                                    .$baseRequest(
                                        e(
                                            e({}, a.df),
                                            {},
                                            {
                                                data: {
                                                    wheel_id: r
                                                }
                                            }
                                        )
                                    )
                                    .catch(t.e),
                                function (e) {
                                    return (0, t.D)(function () {
                                        if (e && e.result) {
                                            return (0, t.f)(
                                                (0, t.aj)({
                                                    title: '删除成功'
                                                }),
                                                function () {
                                                    t.J.trigger(183, {
                                                        wheelId: ''
                                                    });
                                                    (0, t.dy)();
                                                }
                                            );
                                        }
                                    });
                                }
                            );
                        }
                    }
                );
            }),
            handlePrizeRecordLoaded(e) {
                var { hasCustomPrize: i, hasGoodsPrize: a } = (0, t.g)(e);
                this.hasCustomPrize = i;
                this.hasGoodsPrize = a;
            },
            goToModify() {
                this.$click({
                    page_el_sn: a.d6.modifyBtn
                });
                this.goNextStatus();
            },
            goToConfirmPrizes() {
                var { wheelId: e, shadowActivityNo: i } = this;
                this.hasNavToConfirm = true;
                this.hasGoodsPrize && !this.hasCustomPrize
                    ? (0, t.O)({
                          url: t.L.orderManage,
                          params: {
                              collection_activity_no: i || '',
                              is_lw_virtual_group: 1
                          }
                      })
                    : (0, t.O)({
                          url: t.L.luckyWheelConform,
                          params: {
                              wheel_id: e,
                              collection_activity_no: i || '',
                              lw_has_goods_prize: this.hasGoodsPrize ? 1 : 0
                          }
                      });
            }
        };
        (0, i.p)({
            mixins: [
                t.gl,
                t.hm,
                l,
                c,
                p,
                e(
                    {
                        data: {
                            shadowActivityNo: ''
                        }
                    },
                    m
                ),
                o.a,
                t.gZ
            ],
            pageProperties: a.dg,
            data: {
                LUCKY_STATUS: a.dh,
                SET_STEP: a.di,
                WHEEL_STATUS: a.dd,
                WHEEL_STYLE: s.W,
                WHEEL_STYLE_MAP: n.W,
                stepList: [
                    {
                        step: a.di.step1,
                        label: '设置玩法&奖品'
                    },
                    {
                        step: a.di.step2,
                        label: '设置抽奖规则'
                    },
                    {
                        step: a.di.step3,
                        label: '预览体验'
                    }
                ],
                showCouponCannotTake: false,
                wheelStyleList: [s.W.wheel],
                collectionActivityNo: '',
                wheelId: '',
                activeStep: a.di.step1,
                luckyStatus: a.dh.creating,
                wheelStatus: a.dd.notBind,
                lwIsFromMall: false,
                wheelStyle: s.W.wheel,
                prizeList: [],
                expressList: [],
                freeLotteryNumber: '',
                orderAddNumber: '',
                prizeLimitNumber: '',
                freqShowStore: {
                    couponControlModal: false
                }
            },
            onLoad: (0, t._)(function (e) {
                var that = this;
                var { wheel_id: o = '', collection_activity_no: r = '', lw_is_from_mall: n } = e;
                that.setData({
                    wheelStyleList: [s.W.wheel, s.W.machine]
                });
                o
                    ? (that.setData({
                          wheelId: o,
                          luckyStatus: a.dh.created,
                          collectionActivityNo: r,
                          lwIsFromMall: n
                      }),
                      that.queryLuckWheel())
                    : that.checkGuidePageShow();
                (0, t.g2)();
                return (0, t.f)();
            }),
            onShareAppMessage() {
                var { collectionActivityNo: i, lwIsFromMall: a } = this;
                var { nickName: o = '' } = (0, t.c7)();
                var r = o.length > 7 ? o.slice(0, 7) + '...' : o;
                return this.$share({
                    defaultShareInfo: {
                        title: '邀请您参与' + r + '的抽奖，来试试手气吧!',
                        path: a ? t.L.captainShop : t.L.activity,
                        imageUrl: (0, t.u)('wx/a579'),
                        params: e(
                            e({}, this.k()),
                            {},
                            {
                                collection_activity_no: i || ''
                            }
                        )
                    }
                });
            },
            handleCustomBack() {
                var { showGuide: e } = this;
                e ? this.toggleGuidePageShow() : this.goBackStatus();
            },
            goBackStatus() {
                var { luckyStatus: e } = this;
                switch (e) {
                    case a.dh.preview:
                        this.setData({
                            luckyStatus: a.dh.creating,
                            activeStep: a.di.step2
                        });
                        break;
                    case a.dh.creating:
                        this.goBackStep();
                        break;
                    case a.dh.created:
                        (0, t.dy)();
                }
            },
            closeCouponCanTake(e) {
                this.setData({
                    showCouponCannotTake: false
                });
            },
            goBackStep() {
                var that = this;
                var { activeStep: i, wheelId: o, wheelStyle: r } = this;
                switch (i) {
                    case a.di.step3:
                        this.setData({
                            activeStep: a.di.step2
                        });
                        this.$impr({
                            page_el_sn: a.d6.imprStep2
                        });
                        break;
                    case a.di.step2:
                        this.setData({
                            activeStep: a.di.step1
                        });
                        this.$impr({
                            page_el_sn: a.d6.imprStep1
                        });
                        break;
                    case a.di.step1:
                        var s = o ? '修改' : '创建';
                        this.$showModal({
                            title: '确认放弃' + s + n.W[r].name + '吗？',
                            content: s + '尚未完成，此时返回新配置将不会生效，请确认是否返回',
                            cancelText: '再想想',
                            confirmText: '确认'
                        }).then(function (i) {
                            var { confirm: r } = void 0 === i ? {} : i;
                            if (r) {
                                o
                                    ? that.setData({
                                          luckyStatus: a.dh.created
                                      })
                                    : (0, t.dy)();
                            }
                        });
                }
            },
            handleContinue() {
                this.disabelCheckFullRate = true;
                this.goNextStep();
                this.disabelCheckFullRate = false;
            },
            goNextStep: (0, t._)(function () {
                var i = false;
                var that = this;
                var { activeStep: r } = that;
                return (0, t.c3)(r, [
                    [
                        function () {
                            return a.di.step1;
                        },
                        function () {
                            var r = that.zpSelectComponent('#setPrizeComp');
                            if (r && r.validatePrizeList()) {
                                var n = r.getPrizeValidResult();
                                var { prizeList: s } = n;
                                return (0, t.d)(
                                    function () {
                                        if (!that.disabelCheckFullRate) {
                                            var e;
                                            var r = false;
                                            return (0, t.n)(
                                                (0, t.eO)(
                                                    s,
                                                    function (i) {
                                                        var n = s[i];
                                                        var l = n.prizeType === a.d7.full;
                                                        return (0, t.f)(
                                                            l && that.aP(n.couponMinAmountYuan, n.couponAmountYuan),
                                                            function (t) {
                                                                if (l && !t) {
                                                                    e = true;
                                                                    r = true;
                                                                }
                                                            },
                                                            !l
                                                        );
                                                    },
                                                    function () {
                                                        return r;
                                                    }
                                                ),
                                                function () {
                                                    if (e) {
                                                        i = true;
                                                    }
                                                }
                                            );
                                        }
                                    },
                                    function (t) {
                                        if (i) {
                                            return t;
                                        }
                                        that.setData(
                                            e(
                                                {
                                                    activeStep: a.di.step2
                                                },
                                                n
                                            )
                                        );
                                        that.$impr({
                                            page_el_sn: a.d6.imprStep2
                                        });
                                    }
                                );
                            }
                        }
                    ],
                    [
                        function () {
                            return a.di.step2;
                        },
                        function () {
                            var t = that.zpSelectComponent('#setPrizeNumberComp');
                            if (t && t.validatePrizeNumbers()) {
                                that.setData(
                                    e(
                                        {
                                            activeStep: a.di.step3
                                        },
                                        t.getPrizeNumbersValidResult()
                                    )
                                );
                                return void that.$impr({
                                    page_el_sn: a.d6.imprStep3
                                });
                            }
                        }
                    ],
                    [
                        function () {
                            return a.di.step3;
                        },
                        function () {
                            that.goNextStatus();
                        }
                    ]
                ]);
            }),
            goNextStatus() {
                var that = this;
                var { luckyStatus: t, wheelId: i, wheelStyle: o } = this;
                switch (t) {
                    case a.dh.created:
                        this.setData({
                            luckyStatus: a.dh.creating,
                            activeStep: a.di.step1
                        });
                        break;
                    case a.dh.creating:
                        this.setData({
                            luckyStatus: a.dh.preview
                        });
                        this.initLuckyDraw();
                        break;
                    case a.dh.preview:
                        this.$click({
                            page_el_sn: a.d6.createBtn
                        });
                        i
                            ? this.$showModal({
                                  title: '确认修改' + n.W[o].name + '吗？',
                                  content: '新设置在您点击确认后立即生效，之前派发的奖励不会收回'
                              }).then(function (t) {
                                  var { confirm: i } = void 0 === t ? {} : t;
                                  if (i) {
                                      that.$click({
                                          page_el_sn: a.d6.modify
                                      });
                                      that.modifyLuckyWheel();
                                  }
                              })
                            : this.$showModal({
                                  title: '确认创建' + n.W[o].name + '吗？',
                                  content: '为刺激下单，优惠券可用于您的所有团购。抽奖随团购发布生效，请确认配置'
                              }).then(function (t) {
                                  var { confirm: i } = void 0 === t ? {} : t;
                                  if (i) {
                                      that.$click({
                                          page_el_sn: a.d6.create
                                      });
                                      that.createLuckyWheel();
                                  }
                              });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/luckyWheel/luckyWheel.js'
    }
);
require('./packageCreate/pages/luckyWheel/luckyWheel.js');
