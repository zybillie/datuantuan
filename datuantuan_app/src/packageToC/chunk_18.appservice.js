$gwx14_XC_10 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_10 || [];
        function gz$gwx14_XC_10_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'paySuccessDialogCloseBtn']);
                Z([[7], [3, 'hasLadderPriceGoods']]);
                Z([[7], [3, 'goodsInfo']]);
                Z([[7], [3, 'isGroupBuy']]);
                Z([[7], [3, 'orderGroupInfo']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'displayType']],
                    [[6], [[7], [3, 'DISPLAY_TYPE']], [3, 'pointMall']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'displayType']],
                    [[6], [[7], [3, 'DISPLAY_TYPE']], [3, 'localLifeServer']]
                ]);
                Z(z[0]);
                Z([
                    a,
                    [3, 'bpb '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'subActivityType']],
                            [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'ACG_GOODS']]
                        ],
                        [1, 'gc'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [3, 'bpd '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'sucPopConfig']], [3, 'length']],
                            [1, 0]
                        ],
                        [1, 'has-promotion-block'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [3, 'bpe '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[6], [[7], [3, 'addressInfoVo']], [3, 'showProgress']],
                            [[6], [[7], [3, 'cmShareData']], [3, 'isFinish']]
                        ],
                        [1, 'bpj'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'addressInfoVo']], [3, 'showProgress']]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'cmShareData']], [3, 'isFinish']]
                ]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'subscribeInfo']], [3, 'ownerInfo']],
                    [[7], [3, 'showSubscribeBtn']]
                ]);
                Z([3, 'bpk']);
                Z([3, 'aspectFill']);
                Z([[6], [[6], [[7], [3, 'subscribeInfo']], [3, 'ownerInfo']], [3, 'avatar']]);
                Z([3, 'g3']);
                Z([[6], [[7], [3, 'subscribeTracking']], [3, 'subcribeBtn']]);
                Z([3, 'bpf']);
                Z([3, 'bpg']);
                Z([1, false]);
                Z(z[17]);
                Z([1, 130]);
                Z([[6], [[7], [3, 'userInfo']], [3, 'avatar']]);
                Z([3, 'bpi']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'sharePointPopHint']],
                        [
                            [2, '!=='],
                            [[7], [3, 'displayType']],
                            [[6], [[7], [3, 'DISPLAY_TYPE']], [3, 'mall']]
                        ]
                    ],
                    [
                        [2, '!=='],
                        [[7], [3, 'subActivityType']],
                        [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'ACG_GOODS']]
                    ]
                ]);
                Z([3, 'bpl']);
                Z([[6], [[7], [3, 'tracking']], [3, 'orderSuccessDialogPointEle']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[7], [3, 'subActivityType']],
                            [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'ACG_GOODS']]
                        ],
                        [[7], [3, 'createOrderRes']]
                    ],
                    [[6], [[7], [3, 'createOrderRes']], [3, 'hasFailedSubOrder']]
                ]);
                Z([3, 'wx/a848']);
                Z([3, 'bqn']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'subActivityType']],
                    [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'ACG_GOODS']]
                ]);
                Z([
                    [9],
                    [
                        [9],
                        [
                            [9],
                            [[9], [[8], 'sucPopConfig', [[7], [3, 'sucPopConfig']]], [[8], 'WHEEL_STYLE_MAP', [[7], [3, 'WHEEL_STYLE_MAP']]]],
                            [[8], 'OC_SUC_POP_SCENE', [[7], [3, 'OC_SUC_POP_SCENE']]]
                        ],
                        [[8], 'wheelStyle', [[7], [3, 'wheelStyle']]]
                    ],
                    [[8], 'subPopExtra', [[7], [3, 'subPopExtra']]]
                ]);
                Z([3, 'promotionBlock']);
                Z([[6], [[6], [[7], [3, 'subPopExtra']], [3, 'assistOrderFreeContent']], [3, 'hasContent']]);
                Z([3, 'handleAssistOrderImpr']);
                Z([
                    [2, '==='],
                    [[7], [3, 'subActivityType']],
                    [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'ACG_GOODS']]
                ]);
                Z([3, 'bql']);
                Z(z[23]);
                Z([[7], [3, 'publicNumber']]);
                Z([[6], [[7], [3, 'userInfo']], [3, 'userNo']]);
                Z(z[36]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'subPopExtra']], [3, 'localLifeConfig']],
                    [
                        [2, '>='],
                        [[6], [[7], [3, 'sucPopConfig']], [3, 'length']],
                        [1, 1]
                    ]
                ]);
                Z([[7], [3, 'sucPopConfig']]);
                Z([3, 'index']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'scene']],
                    [[6], [[7], [3, 'OC_SUC_POP_SCENE']], [3, 'VIP']]
                ]);
                Z([3, 'handleGoMyMemberCard']);
                Z([3, 'bqj']);
                Z([[6], [[7], [3, 'tracking']], [3, 'paySuccessTipOnlyVip']]);
                Z([3, 'dd']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'scene']],
                    [[6], [[7], [3, 'OC_SUC_POP_SCENE']], [3, 'POINT']]
                ]);
                Z([3, 'handleGoToPointMall']);
                Z(z[50]);
                Z([[6], [[7], [3, 'tracking']], [3, 'paySuccessTipOnlyPoint']]);
                Z(z[52]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'scene']],
                    [[6], [[7], [3, 'OC_SUC_POP_SCENE']], [3, 'WHEEL']]
                ]);
                Z([3, 'rotate']);
                Z(z[50]);
                Z([[6], [[7], [3, 'tracking']], [3, 'paySuccessTipWheel']]);
                Z(z[52]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'sucPopConfig']], [3, 'length']],
                    [1, 1]
                ]);
                Z(z[46]);
                Z([3, 'scene']);
                Z(z[58]);
                Z([3, 'l8']);
                Z([3, 'paySuccessTipWheel']);
                Z(z[53]);
                Z(z[67]);
                Z([3, 'paySuccessTipOnlyPoint']);
                Z(z[48]);
                Z(z[67]);
                Z([3, 'paySuccessTipOnlyVip']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'sucPopConfig']], [3, 'length']],
                    [1, 1]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'sucPopConfig']], [1, 0]], [3, 'scene']],
                    [[6], [[7], [3, 'OC_SUC_POP_SCENE']], [3, 'VIP']]
                ]);
                Z(z[67]);
                Z(z[74]);
                Z(z[49]);
                Z([3, 'bpz']);
                Z([[6], [[6], [[6], [[7], [3, 'sucPopConfig']], [1, 0]], [3, 'content']], [3, 'vipLevel']]);
                Z([3, 'wx/dd49']);
                Z([3, 'bp6']);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'sucPopConfig']], [1, 0]], [3, 'scene']],
                    [[6], [[7], [3, 'OC_SUC_POP_SCENE']], [3, 'POINT']]
                ]);
                Z(z[67]);
                Z(z[71]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'sucPopConfig']], [1, 0]], [3, 'scene']],
                    [[6], [[7], [3, 'OC_SUC_POP_SCENE']], [3, 'WHEEL']]
                ]);
                Z(z[67]);
                Z(z[68]);
                Z([3, 'onSubscribeChange']);
                Z([3, 'follow']);
                Z([[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']]);
                Z([3, '0']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1;
        }
        function gz$gwx14_XC_10_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'ghm']);
                Z([[6], [[7], [3, 'orderGroupInfo']], [3, 'expireTime']]);
                Z([3, '1']);
                Z([[6], [[7], [3, 'orderGroupInfo']], [3, 'totalGroupNum']]);
                Z([3, 'index']);
                Z([3, 'g1f']);
                Z([
                    [2, '?:'],
                    [[6], [[6], [[7], [3, 'orderGroupInfo']], [3, 'joinGroupUsers']], [[7], [3, 'index']]],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [1, 'background: url('],
                            [[6], [[6], [[6], [[7], [3, 'orderGroupInfo']], [3, 'joinGroupUsers']], [[7], [3, 'index']]], [3, 'avatar']]
                        ],
                        [1, '); background-size: contain; display:block']
                    ],
                    [1, 'border: 2rpx dotted #979797']
                ]);
                Z([[6], [[6], [[7], [3, 'orderGroupInfo']], [3, 'joinGroupUsers']], [[7], [3, 'index']]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([
                    [2, '!'],
                    [[6], [[6], [[7], [3, 'orderGroupInfo']], [3, 'joinGroupUsers']], [[7], [3, 'index']]]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_2);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_2;
        }
        function gz$gwx14_XC_10_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'aco']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'thumbnailUrl']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_3);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_3;
        }
        function gz$gwx14_XC_10_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_4 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_4);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_4;
        }
        function gz$gwx14_XC_10_5() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_5) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_5;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_5 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_5);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_5;
        }
        function gz$gwx14_XC_10_6() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_6) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_6;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_6 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '拼团详情页']);
                Z([
                    [2, '==='],
                    [[7], [3, 'joinStatus']],
                    [[6], [[7], [3, 'JOIN_STATUS']], [3, 'JOINED']]
                ]);
                Z([3, 'g07']);
                Z([3, 'goodsItemTap']);
                Z([3, 'fhn']);
                Z([[7], [3, 'goodsMap']]);
                Z([[7], [3, 'list']]);
                Z([3, 'ghm']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'orderGroupInfo']], [3, 'groupStatus']],
                    [[6], [[7], [3, 'GROUP_BUY_ORDER_STATUS']], [3, 'COMPLETED']]
                ]);
                Z([[7], [3, 'joinToOpenReason']]);
                Z([3, 'handleCountDownEnd']);
                Z([[6], [[7], [3, 'orderGroupInfo']], [3, 'expireTime']]);
                Z([3, '1']);
                Z([[6], [[7], [3, 'orderGroupInfo']], [3, 'totalGroupNum']]);
                Z([3, 'index']);
                Z([3, 'g1f']);
                Z([
                    [2, '?:'],
                    [[6], [[6], [[7], [3, 'orderGroupInfo']], [3, 'joinGroupUsers']], [[7], [3, 'index']]],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [1, 'background: url('],
                            [[6], [[6], [[6], [[7], [3, 'orderGroupInfo']], [3, 'joinGroupUsers']], [[7], [3, 'index']]], [3, 'avatar']]
                        ],
                        [1, '); background-size: contain; display: block']
                    ],
                    [1, 'border: 2rpx dotted #979797']
                ]);
                Z([[6], [[6], [[7], [3, 'orderGroupInfo']], [3, 'joinGroupUsers']], [[7], [3, 'index']]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([
                    [2, '!'],
                    [[6], [[6], [[7], [3, 'orderGroupInfo']], [3, 'joinGroupUsers']], [[7], [3, 'index']]]
                ]);
                Z(z[9]);
                Z([[7], [3, 'isShare']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'paySuccessVisible']],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'orderGroupInfo']], [3, 'groupStatus']],
                            [[6], [[7], [3, 'GROUP_BUY_ORDER_STATUS']], [3, 'ONGOING']]
                        ]
                    ],
                    [[7], [3, 'isShare']]
                ]);
                Z([3, 'back']);
                Z([3, 'closeDialog']);
                Z([[7], [3, 'orderGroupInfo']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_6);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_6;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_10 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_10 = true;
        var x = [
            './packageToC/$/l6.wxml',
            './packageToC/$/m9.wxml',
            './packageToC/$/na.wxml',
            './packageToC/$/nb.wxml',
            './packageToC/$/nc.wxml',
            './packageToC/pages/groupBuyDetail/groupBuyDetail.wxml'
        ];
        d_[x[0]] = {};
        d_[x[0]]['promotionBlock'] = function (e, s, r, gg) {
            var z = gz$gwx14_XC_10_1();
            var b = x[0] + ':promotionBlock';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageToC/$/l6.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _v();
                _(r, oB);
                if (_oz(z, 45, e, s, gg)) {
                    oB.wxVkey = 1;
                    var xC = _v();
                    _(oB, xC);
                    var oD = function (cF, fE, hG, gg) {
                        var cI = _v();
                        _(hG, cI);
                        if (_oz(z, 48, cF, fE, gg)) {
                            cI.wxVkey = 1;
                            var oJ = _mz(z, 'v', ['catchtap', 49, 'class', 1], [], cF, fE, gg);
                            var lK = _mz(z, 'e', ['useNew', -1, 'log', 51, 'observerClass', 1], [], cF, fE, gg);
                            _(oJ, lK);
                            _(cI, oJ);
                        } else if (_oz(z, 53, cF, fE, gg)) {
                            cI.wxVkey = 2;
                            var aL = _mz(z, 'v', ['catchtap', 54, 'class', 1], [], cF, fE, gg);
                            var tM = _mz(z, 'e', ['useNew', -1, 'log', 56, 'observerClass', 1], [], cF, fE, gg);
                            _(aL, tM);
                            _(cI, aL);
                        } else if (_oz(z, 58, cF, fE, gg)) {
                            cI.wxVkey = 3;
                            var eN = _mz(z, 'v', ['catchtap', 59, 'class', 1], [], cF, fE, gg);
                            var bO = _mz(z, 'e', ['useNew', -1, 'log', 61, 'observerClass', 1], [], cF, fE, gg);
                            _(eN, bO);
                            _(cI, eN);
                        }
                        cI.wxXCkey = 1;
                        cI.wxXCkey = 3;
                        cI.wxXCkey = 3;
                        cI.wxXCkey = 3;
                        return hG;
                    };
                    xC.wxXCkey = 4;
                    _2z(z, 46, oD, e, s, gg, xC, 'item', 'index', 'index');
                } else {
                    oB.wxVkey = 2;
                    var oP = _v();
                    _(oB, oP);
                    if (_oz(z, 63, e, s, gg)) {
                        oP.wxVkey = 1;
                        var xQ = _v();
                        _(oP, xQ);
                        var oR = function (cT, fS, hU, gg) {
                            var cW = _v();
                            _(hU, cW);
                            if (_oz(z, 66, cT, fS, gg)) {
                                cW.wxVkey = 1;
                                var oX = _mz(z, 'e', ['bind:onImpr', 67, 'data-tracking-key', 1], [], cT, fS, gg);
                                _(cW, oX);
                            } else if (_oz(z, 69, cT, fS, gg)) {
                                cW.wxVkey = 2;
                                var lY = _mz(z, 'e', ['bind:onImpr', 70, 'data-tracking-key', 1], [], cT, fS, gg);
                                _(cW, lY);
                            } else if (_oz(z, 72, cT, fS, gg)) {
                                cW.wxVkey = 3;
                                var aZ = _mz(z, 'e', ['bind:onImpr', 73, 'data-tracking-key', 1], [], cT, fS, gg);
                                _(cW, aZ);
                            }
                            cW.wxXCkey = 1;
                            cW.wxXCkey = 3;
                            cW.wxXCkey = 3;
                            cW.wxXCkey = 3;
                            return hU;
                        };
                        xQ.wxXCkey = 4;
                        _2z(z, 64, oR, e, s, gg, xQ, 'item', 'index', 'scene');
                    } else if (_oz(z, 75, e, s, gg)) {
                        oP.wxVkey = 2;
                        var t1 = _v();
                        _(oP, t1);
                        if (_oz(z, 76, e, s, gg)) {
                            t1.wxVkey = 1;
                            var e2 = _mz(z, 'e', ['bind:onImpr', 77, 'data-tracking-key', 1], [], e, s, gg);
                            var b3 = _mz(z, 'v', ['catchtap', 79, 'class', 1], [], e, s, gg);
                            var o4 = _v();
                            _(b3, o4);
                            if (_oz(z, 81, e, s, gg)) {
                                o4.wxVkey = 1;
                            }
                            var x5 = _mz(z, 'a', ['src', 82, 'vClass', 1], [], e, s, gg);
                            _(b3, x5);
                            o4.wxXCkey = 1;
                            _(e2, b3);
                            _(t1, e2);
                        } else if (_oz(z, 84, e, s, gg)) {
                            t1.wxVkey = 2;
                            var o6 = _mz(z, 'e', ['bind:onImpr', 85, 'data-tracking-key', 1], [], e, s, gg);
                            _(t1, o6);
                        } else if (_oz(z, 87, e, s, gg)) {
                            t1.wxVkey = 3;
                            var f7 = _mz(z, 'e', ['bind:onImpr', 88, 'data-tracking-key', 1], [], e, s, gg);
                            _(t1, f7);
                        }
                        t1.wxXCkey = 1;
                        t1.wxXCkey = 3;
                        t1.wxXCkey = 3;
                        t1.wxXCkey = 3;
                    }
                    oP.wxXCkey = 1;
                    oP.wxXCkey = 3;
                    oP.wxXCkey = 3;
                }
                oB.wxXCkey = 1;
                oB.wxXCkey = 3;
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
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_10_1();
            var xMS = _mz(z, 'c', ['bind:close', 0, 'closeType', 1, 'data-close-track-key', 1], [], e, s, gg);
            var oNS = _v();
            _(xMS, oNS);
            if (_oz(z, 3, e, s, gg)) {
                oNS.wxVkey = 1;
                var fOS = _n('f_');
                _rz(z, fOS, 'goodsInfo', 4, e, s, gg);
                _(oNS, fOS);
            } else if (_oz(z, 5, e, s, gg)) {
                oNS.wxVkey = 2;
                var cPS = _n('gb');
                _rz(z, cPS, 'orderGroupInfo', 6, e, s, gg);
                _(oNS, cPS);
            } else if (_oz(z, 7, e, s, gg)) {
                oNS.wxVkey = 3;
                var hQS = _n('ga');
                _(oNS, hQS);
            } else if (_oz(z, 8, e, s, gg)) {
                oNS.wxVkey = 4;
                var oRS = _n('gc');
                _rz(z, oRS, 'bind:goOrderDetail', 9, e, s, gg);
                _(oNS, oRS);
            } else {
                oNS.wxVkey = 5;
                var cSS = _n('v');
                _rz(z, cSS, 'class', 10, e, s, gg);
                var aVS = _n('v');
                _rz(z, aVS, 'class', 11, e, s, gg);
                var oZS = _n('v');
                _rz(z, oZS, 'class', 12, e, s, gg);
                var x1S = _v();
                _(oZS, x1S);
                if (_oz(z, 13, e, s, gg)) {
                    x1S.wxVkey = 1;
                    var o2S = _v();
                    _(x1S, o2S);
                    if (_oz(z, 14, e, s, gg)) {
                        o2S.wxVkey = 1;
                    }
                    o2S.wxXCkey = 1;
                } else if (_oz(z, 15, e, s, gg)) {
                    x1S.wxVkey = 2;
                    var f3S = _n('v');
                    _rz(z, f3S, 'class', 16, e, s, gg);
                    var c4S = _mz(z, 'a', ['mode', 17, 'src', 1, 'vClass', 2], [], e, s, gg);
                    _(f3S, c4S);
                    var h5S = _mz(z, 'e', ['useNew', -1, 'log', 20], [], e, s, gg);
                    _(f3S, h5S);
                    _(x1S, f3S);
                } else {
                    x1S.wxVkey = 3;
                    var o6S = _mz(z, 'j', ['class', 21, 'externalClass', 1], [], e, s, gg);
                    var c7S = _mz(z, 'a', ['lazyLoad', 23, 'mode', 1, 'resizeWidth', 2, 'src', 3, 'vClass', 4], [], e, s, gg);
                    _(o6S, c7S);
                    _(x1S, o6S);
                }
                x1S.wxXCkey = 1;
                x1S.wxXCkey = 3;
                x1S.wxXCkey = 3;
                _(aVS, oZS);
                var tWS = _v();
                _(aVS, tWS);
                if (_oz(z, 28, e, s, gg)) {
                    tWS.wxVkey = 1;
                    var o8S = _mz(z, 'e', ['class', 29, 'log', 1], [], e, s, gg);
                    _(tWS, o8S);
                }
                var eXS = _v();
                _(aVS, eXS);
                if (_oz(z, 31, e, s, gg)) {
                    eXS.wxVkey = 1;
                    var l9S = _mz(z, 'a', ['src', 32, 'vClass', 1], [], e, s, gg);
                    _(eXS, l9S);
                }
                var bYS = _v();
                _(aVS, bYS);
                if (_oz(z, 34, e, s, gg)) {
                    bYS.wxVkey = 1;
                    var a0S = _v();
                    _(bYS, a0S);
                    var tAT = _oz(z, 36, e, s, gg);
                    var eBT = _gd(x[0], tAT, e_, d_);
                    if (eBT) {
                        var bCT = _1z(z, 35, e, s, gg) || {};
                        var cur_globalf = gg.f;
                        a0S.wxXCkey = 3;
                        eBT(bCT, bCT, a0S, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(tAT, x[0], 2, 2537);
                    }
                }
                tWS.wxXCkey = 1;
                tWS.wxXCkey = 3;
                eXS.wxXCkey = 1;
                eXS.wxXCkey = 3;
                bYS.wxXCkey = 1;
                _(cSS, aVS);
                var oTS = _v();
                _(cSS, oTS);
                if (_oz(z, 37, e, s, gg)) {
                    oTS.wxVkey = 1;
                    var oDT = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 38], [], e, s, gg);
                    _(oTS, oDT);
                }
                var lUS = _v();
                _(cSS, lUS);
                if (_oz(z, 39, e, s, gg)) {
                    lUS.wxVkey = 1;
                    var xET = _mz(z, 'cs', ['externalClass', 40, 'onShowRefresh', 1, 'publicNumber', 2, 'userNo', 3], [], e, s, gg);
                    _(lUS, xET);
                }
                oTS.wxXCkey = 1;
                oTS.wxXCkey = 3;
                lUS.wxXCkey = 1;
                lUS.wxXCkey = 3;
                _(oNS, cSS);
            }
            oNS.wxXCkey = 1;
            oNS.wxXCkey = 3;
            oNS.wxXCkey = 3;
            oNS.wxXCkey = 3;
            oNS.wxXCkey = 3;
            oNS.wxXCkey = 3;
            _(r, xMS);
            var oFT = _mz(z, 'bp', ['bind:onSubscribeChange', 90, 'id', 1, 'locationSubscribeMessage', 2, 'useExternal', 3], [], e, s, gg);
            _(r, oFT);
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
            var z = gz$gwx14_XC_10_2();
            var cHT = _n('v');
            _rz(z, cHT, 'class', 0, e, s, gg);
            var hIT = _mz(z, 'cz', ['endTime', 1, 'secAccuracy', 1], [], e, s, gg);
            _(cHT, hIT);
            var oJT = _v();
            _(cHT, oJT);
            var cKT = function (lMT, oLT, aNT, gg) {
                var ePT = _mz(z, 'v', ['class', 5, 'style', 1], [], lMT, oLT, gg);
                var bQT = _v();
                _(ePT, bQT);
                if (_oz(z, 7, lMT, oLT, gg)) {
                    bQT.wxVkey = 1;
                }
                var oRT = _v();
                _(ePT, oRT);
                if (_oz(z, 8, lMT, oLT, gg)) {
                    oRT.wxVkey = 1;
                }
                var xST = _v();
                _(ePT, xST);
                if (_oz(z, 9, lMT, oLT, gg)) {
                    xST.wxVkey = 1;
                }
                bQT.wxXCkey = 1;
                oRT.wxXCkey = 1;
                xST.wxXCkey = 1;
                _(aNT, ePT);
                return aNT;
            };
            oJT.wxXCkey = 2;
            _2z(z, 3, cKT, e, s, gg, oJT, 'item', 'index', 'index');
            _(r, cHT);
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
            var z = gz$gwx14_XC_10_3();
            var fUT = _mz(z, 'j', ['externalClass', 0, 'src', 1], [], e, s, gg);
            _(r, fUT);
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
            var z = gz$gwx14_XC_10_4();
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
            var z = gz$gwx14_XC_10_5();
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
            var z = gz$gwx14_XC_10_6();
            var cYT = _n('r');
            _rz(z, cYT, 'style', 0, e, s, gg);
            var l1T = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cYT, l1T);
            var oZT = _v();
            _(cYT, oZT);
            if (_oz(z, 2, e, s, gg)) {
                oZT.wxVkey = 1;
                var a2T = _n('v');
                _rz(z, a2T, 'class', 3, e, s, gg);
                var e4T = _mz(z, 'v', ['capture-catch:touchstart', 4, 'class', 1], [], e, s, gg);
                var b5T = _mz(z, 'dp', ['goodsMap', 6, 'list', 1], [], e, s, gg);
                _(e4T, b5T);
                _(a2T, e4T);
                var o6T = _n('v');
                _rz(z, o6T, 'class', 8, e, s, gg);
                var x7T = _v();
                _(o6T, x7T);
                if (_oz(z, 9, e, s, gg)) {
                    x7T.wxVkey = 1;
                } else {
                    x7T.wxVkey = 2;
                    var f9T = _v();
                    _(x7T, f9T);
                    if (_oz(z, 10, e, s, gg)) {
                        f9T.wxVkey = 1;
                    }
                    var c0T = _mz(z, 'cz', ['bind:onTimeEnd', 11, 'endTime', 1, 'secAccuracy', 2], [], e, s, gg);
                    _(x7T, c0T);
                    f9T.wxXCkey = 1;
                }
                var hAU = _v();
                _(o6T, hAU);
                var oBU = function (oDU, cCU, lEU, gg) {
                    var tGU = _mz(z, 'v', ['class', 16, 'style', 1], [], oDU, cCU, gg);
                    var eHU = _v();
                    _(tGU, eHU);
                    if (_oz(z, 18, oDU, cCU, gg)) {
                        eHU.wxVkey = 1;
                    }
                    var bIU = _v();
                    _(tGU, bIU);
                    if (_oz(z, 19, oDU, cCU, gg)) {
                        bIU.wxVkey = 1;
                    }
                    var oJU = _v();
                    _(tGU, oJU);
                    if (_oz(z, 20, oDU, cCU, gg)) {
                        oJU.wxVkey = 1;
                    }
                    eHU.wxXCkey = 1;
                    bIU.wxXCkey = 1;
                    oJU.wxXCkey = 1;
                    _(lEU, tGU);
                    return lEU;
                };
                hAU.wxXCkey = 2;
                _2z(z, 14, oBU, e, s, gg, hAU, 'item', 'index', 'index');
                var o8T = _v();
                _(o6T, o8T);
                if (_oz(z, 21, e, s, gg)) {
                    o8T.wxVkey = 1;
                } else {
                    o8T.wxVkey = 2;
                    var xKU = _v();
                    _(o8T, xKU);
                    if (_oz(z, 22, e, s, gg)) {
                        xKU.wxVkey = 1;
                    }
                    xKU.wxXCkey = 1;
                }
                x7T.wxXCkey = 1;
                x7T.wxXCkey = 3;
                o8T.wxXCkey = 1;
                _(a2T, o6T);
                var t3T = _v();
                _(a2T, t3T);
                if (_oz(z, 23, e, s, gg)) {
                    t3T.wxVkey = 1;
                    var oLU = _mz(z, 'fx', ['isGroupBuy', -1, 'bind:back', 24, 'bind:close', 1, 'orderGroupInfo', 2], [], e, s, gg);
                    _(t3T, oLU);
                }
                t3T.wxXCkey = 1;
                t3T.wxXCkey = 3;
                _(oZT, a2T);
            }
            oZT.wxXCkey = 1;
            oZT.wxXCkey = 3;
            _(r, cYT);
            return r;
        };
        e_[x[5]] = {
            f: m5,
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
                g = '$gwx14_XC_10';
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
    $gwx14_XC_10();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/l6.wxml'] = [$gwx14_XC_10, './packageToC/$/l6.wxml'];
} else {
    __wxAppCode__['packageToC/$/l6.wxml'] = $gwx14_XC_10('./packageToC/$/l6.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/m9.wxml'] = [$gwx14_XC_10, './packageToC/$/m9.wxml'];
} else {
    __wxAppCode__['packageToC/$/m9.wxml'] = $gwx14_XC_10('./packageToC/$/m9.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/na.wxml'] = [$gwx14_XC_10, './packageToC/$/na.wxml'];
} else {
    __wxAppCode__['packageToC/$/na.wxml'] = $gwx14_XC_10('./packageToC/$/na.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/nb.wxml'] = [$gwx14_XC_10, './packageToC/$/nb.wxml'];
} else {
    __wxAppCode__['packageToC/$/nb.wxml'] = $gwx14_XC_10('./packageToC/$/nb.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/nc.wxml'] = [$gwx14_XC_10, './packageToC/$/nc.wxml'];
} else {
    __wxAppCode__['packageToC/$/nc.wxml'] = $gwx14_XC_10('./packageToC/$/nc.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/groupBuyDetail/groupBuyDetail.wxml'] = [$gwx14_XC_10, './packageToC/pages/groupBuyDetail/groupBuyDetail.wxml'];
} else {
    __wxAppCode__['packageToC/pages/groupBuyDetail/groupBuyDetail.wxml'] = $gwx14_XC_10('./packageToC/pages/groupBuyDetail/groupBuyDetail.wxml');
}
__wxRoute = 'packageToC/$/l6';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/$/l6.js';
define(
    'packageToC/$/l6.js',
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
        var r = require('fe');
        var t = require('fr');
        var s = require('fu');
        require('../../n/bh/a');
        var a = require('av');
        var i = require('k0');
        var o = {
            subcribeBtn: 8520834
        };
        (0, e.p)({
            b: [
                (0, e.bI)({
                    mapState: {
                        userInfo: e.bL
                    }
                })
            ],
            p: {
                ownerUserNo: [0, ''],
                sucPopConfig: [
                    4,
                    [],
                    function (e) {
                        e.forEach((e) => {
                            if (e.scene === r.O.POINT && e.content.shareAfterOrderIncrPoints > 0) {
                                this.s({
                                    sharePointPopHint: '积分再+' + e.content.shareAfterOrderIncrPoints
                                });
                            } else {
                                if (e.scene === r.O.USER_SUBSCRIBE) {
                                    this.s({
                                        subscribeInfo: e.content
                                    });
                                }
                            }
                        });
                    }
                ],
                subPopExtra: [3, {}],
                cmShareData: [3, {}],
                isGroupBuy: [2],
                orderGroupInfo: [3, {}],
                wheelStyle: [1, t.W.wheel],
                subActivityType: [1, e.S.NORMAL],
                hasLadderPriceGoods: [2, false],
                goodsInfo: [3, {}],
                displayType: [1],
                addressInfoVo: [3, {}],
                activityNo: [0, ''],
                trackingInfo: [3, {}],
                createOrderRes: [3, {}]
            },
            d: {
                OC_SUC_POP_SCENE: r.O,
                SUB_ACTIVITY_TYPE: e.S,
                DISPLAY_TYPE: e.bG,
                WHEEL_STYLE_MAP: s.W,
                sharePointPopHint: '',
                tracking: a.t,
                showSubscribeBtn: true,
                subscribeInfo: {},
                subscribeTracking: o,
                $gray: {
                    locationSubscribeMessage: false
                },
                publicNumber: e.bJ.ACG_PAY_SUCCESS_POP,
                acgInviteDisplay: false
            },
            followComponent: null,
            attached() {
                var { activityNo: r } = this;
                var t = i.g.call(this, 'orderSuccessDialogEle');
                var s = i.g.call(this, 'orderSuccessDialogShareEle');
                if (t) {
                    this.$impr({
                        page_el_sn: t,
                        extParams: {
                            activity_no: r || (0, e.k)(this, '$currentPage.$query.collection_activity_no')
                        }
                    });
                }
                if (s) {
                    this.$impr({
                        page_el_sn: s,
                        extParams: {
                            activity_no: r || (0, e.k)(this, '$currentPage.$query.collection_activity_no')
                        }
                    });
                }
            },
            m: {
                close: function (r) {
                    var { closeTrackKey: t } = (0, e.g)(r);
                    var s = t && i.g.call(this, t);
                    this.$click({
                        page_el_sn: s
                    });
                    this.t('close');
                },
                rotate() {
                    this.$click({
                        page_el_sn: a.t.paySuccessTipWheel
                    });
                    var { $query: r = {} } = this.$currentPage || {};
                    var { displayType: t } = this;
                    var s = getCurrentPages() || [];
                    var i = (s[s.length - 2] || {}).route || '';
                    var o = (s[s.length - 1] || {}).route || '';
                    if ('/' + i === e.L.activity || '/' + i === e.L.chainDetail || '/' + o === e.L.activity || '/' + o === e.L.chainDetail) {
                        e.J.trigger(208, {
                            showLwPopDialog: true
                        }),
                            this.t('back');
                    } else {
                        (0, e.bK)(r.collection_activity_no, {
                            displayType: t
                        });
                    }
                },
                handleGoMyMemberCard() {
                    this.$click({
                        page_el_sn: a.t.paySuccessTipOnlyVip
                    });
                    var { ownerUserNo: r } = this;
                    if (r) {
                        (0, e.O)({
                            url: e.L.myMembershipCards,
                            params: {
                                group_owner_user_no: r
                            }
                        });
                    }
                },
                handleGoToPointMall() {
                    this.$click({
                        page_el_sn: a.t.paySuccessTipOnlyPoint
                    });
                    var { ownerUserNo: r } = this;
                    if (r) {
                        (0, e.T)({
                            pageName: 'ktt_point_mall',
                            params: {
                                owner_user_no: r
                            }
                        });
                    }
                },
                l8(r) {
                    var { trackingKey: t } = (0, e.g)(r);
                    this.$impr({
                        page_el_sn: a.t[t]
                    });
                },
                handleSubscribe() {
                    var { $gray: e } = this;
                    if (!e.locationSubscribeMessage) {
                        return this.onSubscribeChange();
                    }
                    this.followComponent || (this.followComponent = this.zpSelectComponent('#follow'));
                    if (this.followComponent) {
                        this.followComponent.s({
                            isFollow: true,
                            hasFollow: true
                        });
                        this.followComponent.handleFollow();
                    }
                    this.$click({
                        page_el_sn: o.subcribeBtn
                    });
                },
                onSubscribeChange() {
                    this.s({
                        showSubscribeBtn: false
                    });
                },
                l7() {
                    this.t('onShareOrderReport');
                },
                handleAssistOrderImpr() {
                    var { subPopExtra: e } = this;
                    var { parentOrderSn: r } = e.assistOrderFreeContent || {};
                    this.$impr({
                        page_el_sn: 9667015,
                        extParams: {
                            parent_order_sn: r
                        }
                    });
                },
                onAssistOrderFree() {
                    var { subPopExtra: r } = this;
                    var { parentOrderSn: t, assistOrderFreeSn: s } = r.assistOrderFreeContent || {};
                    this.$click({
                        page_el_sn: 9667015,
                        extParams: {
                            parent_order_sn: t
                        }
                    });
                    (0, e.O)({
                        url: e.L.luckyOrderToC,
                        params: {
                            parent_order_sn: t,
                            assist_order_free_sn: s,
                            is_need_start: 1
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/$/l6.js'
    }
);
require('./packageToC/$/l6.js');
__wxRoute = 'packageToC/$/m9';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/$/m9.js';
define(
    'packageToC/$/m9.js',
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
                orderGroupInfo: [3, {}]
            },
            m: {
                close() {
                    this.t('subscribe');
                },
                gotoShare() {
                    this.t('gotoShare');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/$/m9.js'
    }
);
require('./packageToC/$/m9.js');
__wxRoute = 'packageToC/$/na';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/$/na.js';
define(
    'packageToC/$/na.js',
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
                goodsInfo: [3, {}]
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/$/na.js'
    }
);
require('./packageToC/$/na.js');
__wxRoute = 'packageToC/$/nb';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/$/nb.js';
define(
    'packageToC/$/nb.js',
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
                goOrderDetail() {
                    this.t('goOrderDetail');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/$/nb.js'
    }
);
require('./packageToC/$/nb.js');
__wxRoute = 'packageToC/$/nc';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/$/nc.js';
define(
    'packageToC/$/nc.js',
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
                gotoShare() {
                    this.t('gotoShare');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/$/nc.js'
    }
);
require('./packageToC/$/nc.js');
__wxRoute = 'packageToC/pages/groupBuyDetail/groupBuyDetail';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/groupBuyDetail/groupBuyDetail.js';
define(
    'packageToC/pages/groupBuyDetail/groupBuyDetail.js',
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
        var r = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var o = require('../../$/a5');
        var a = require('../../$/jx');
        var i = require('../../c');
        var s = {
            WAITING: 0,
            JOINED: 1,
            CANCEL: 2
        };
        var n = {
            NONE: 0,
            ORIGIN_GROUP_NOT_EXIST: 1,
            ORIGIN_GROUP_COMPLETED: 2,
            ORIGIN_GROUP_EXPIRED: 3
        };
        (0, o.p)({
            pageProperties: i.v,
            data: {
                paySuccessVisible: false,
                GROUP_BUY_ORDER_STATUS: t.ds,
                REOPEN_STATUS: n,
                JOIN_STATUS: s,
                goodsMap: {},
                list: [],
                orderGroupInfo: {
                    remainGroupNum: 0
                },
                joinToOpenReason: n.NONE,
                groupDetailTemplateList: [],
                joinStatus: s.WAITING,
                isShare: true
            },
            revokeNum: 0,
            shareCard: false,
            onLoad(e) {
                var that = this;
                this.loadGroupShare();
                this.$showLoading({
                    title: '加载中...',
                    mask: true
                });
                this.joinStatusCallBack();
                this.loadShareImageUrl();
                this.queryGoodsInfo();
                this.queryOrderGroupDetail();
                t.cA.getInstance().then(function (e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    var o = (0, t.k)(e, 'templateVoMap.groupOrderPage') || [];
                    that.setData({
                        groupDetailTemplateList: o
                    });
                });
            },
            onUnload() {
                t.J.trigger('payResult', {
                    result: true
                });
            },
            onShow() {
                if (this.shareCard) {
                    (0, t.h)({
                        title: '分享成功，记得提醒好友点击',
                        icon: 'none'
                    });
                    this.shareCard = false;
                }
            },
            loadGroupShare: (0, t._)(function () {
                var that = this;
                var { collection_activity_no: o } = that.$query;
                return that
                    .$baseRequest(
                        r(
                            r({}, t.jv),
                            {},
                            {
                                data: {
                                    collectionActivityNo: o
                                }
                            }
                        )
                    )
                    .then((r) => {
                        var o = (0, t.k)(r, 'result.userNo');
                        var a = (0, t.k)(r, 'result.isShare');
                        var i = (0, t.cf)(o);
                        a ||
                            i ||
                            ((0, t.g2)(),
                            that.setData({
                                isShare: false
                            }));
                    });
            }),
            joinStatusCallBack: (0, t._)(function () {
                var that = this;
                var { order_group_sn: o, order_sn: a } = that.$query;
                if (!(that.revokeNum > 3)) {
                    return (0, t.f)(
                        (0, t.b)(
                            r(
                                r({}, i.w),
                                {},
                                {
                                    data: {
                                        order_group_sn: o,
                                        order_sn: a
                                    }
                                }
                            )
                        ).catch((e) => ({
                            result: {}
                        })),
                        function (r) {
                            var {
                                result: { joinStatus: o, refundReason: a }
                            } = r;
                            that.revokeNum++;
                            return (0, t.D)(function () {
                                if (!o || o === s.WAITING) {
                                    return (0, t.f)((0, t.cP)(1000), function () {
                                        that.joinStatusCallBack();
                                    });
                                }
                                o === s.CANCEL
                                    ? ((0, t.h)({
                                          title: 3 === a ? '拼团已结束' : '拼团失败',
                                          icon: 'none',
                                          duration: 1500,
                                          mask: true
                                      }),
                                      setTimeout(() => {
                                          that.jumpToMyOrder('redirect');
                                      }, 1500))
                                    : (that.setData({
                                          joinStatus: o
                                      }),
                                      that.$hideLoading());
                            });
                        }
                    );
                }
                that.jumpToMyOrder('redirect');
            }),
            queryGoodsInfo: (0, t._)(function () {
                var that = this;
                var { collection_activity_no: i, target_goods_ids: s, sku_id: n } = that.$query;
                return (0, t.G)(
                    (0, t.o)(
                        function () {
                            return (0, t.f)(
                                (0, t.b)(
                                    r(
                                        r({}, a.q),
                                        {},
                                        {
                                            data: {
                                                collection_activity_no: i,
                                                target_goods_ids: s && [Number(s)]
                                            }
                                        }
                                    )
                                ),
                                function (r) {
                                    var {
                                        result: { goodsInfoWithSkuVoList: a }
                                    } = r;
                                    var i = a.shift();
                                    var u = i.skuList.find((e) => e.skuId === Number(n));
                                    Object.assign(i, {
                                        visible: true,
                                        isGroupBuyDetail: true,
                                        groupPrice: u.groupPrice,
                                        imgUrl: i.goodsCover || (i.picUrlList || [])[0] || (0, t.ed)()
                                    });
                                    that.setData({
                                        list: [s],
                                        goodsMap: e({}, s, i)
                                    });
                                    that.groupbuyBaseTitle = '快来和我一起拼团买' + i.goodsName;
                                }
                            );
                        },
                        function (e) {
                            that.$error({
                                e: e,
                                msg: 'queryGoodsInfo fail'
                            });
                        }
                    )
                );
            }),
            queryOrderGroupDetail: (0, t._)(function () {
                var that = this;
                var { order_group_sn: o } = that.$query;
                return (0, t.G)(
                    (0, t.o)(function () {
                        return (0, t.f)(
                            (0, t.b)(
                                r(
                                    r({}, i.x),
                                    {},
                                    {
                                        data: {
                                            order_group_sn: o
                                        }
                                    }
                                )
                            ),
                            function (r) {
                                var {
                                    result: { orderGroupInfo: t = {}, joinToOpenReason: o }
                                } = r;
                                t.joinGroupUsers = t.joinGroupUsers || [];
                                t.totalGroupNum = Math.max(t.totalGroupNum, t.joinGroupUsers.length);
                                that.setData({
                                    orderGroupInfo: t || {
                                        remainGroupNum: 0
                                    },
                                    joinToOpenReason: o
                                });
                            }
                        );
                    }, t.q)
                );
            }),
            formatInfo(e) {
                this.setData({
                    orderGroupInfo: e
                });
            },
            jumpToMyOrder(e) {
                var { order_sn: r } = this.$query;
                var o = {
                    url: t.L.orderDetail,
                    params: {
                        order_sn: r
                    }
                };
                'redirect' === e ? (0, t.dz)(o) : (0, t.O)(o);
            },
            closeDialog: (0, t._)(function () {
                this.setData({
                    paySuccessVisible: false
                });
                var { groupDetailTemplateList: e } = this;
                return (function () {
                    if (e.length) {
                        return (0, t.f)((0, t.F)(e), function (r) {
                            var { canUseRequestSubscribeFunc: o, allAccept: a, mainSwitch: i } = r;
                            if (o && i) {
                                (0, t.cz)({
                                    templateList: e,
                                    scene: 'pin_after_share',
                                    onAcceptSuccess: () => {
                                        a ||
                                            (0, t.h)({
                                                title: '订阅成功',
                                                icon: 'none'
                                            });
                                    }
                                });
                            }
                        });
                    }
                })();
            }),
            loadShareImageUrl: (0, t._)(function () {
                var that = this;
                return (0, t.G)(
                    (0, t.o)(function () {
                        return (0, t.f)(
                            that.$generalShareTicket({
                                data: {
                                    shareScene: 27,
                                    collectionActivityNo: that.$query.collection_activity_no,
                                    goodsId: that.$query.target_goods_ids,
                                    order_group_sn: that.$query.order_group_sn
                                }
                            }),
                            function (r) {
                                var { result: t = {} } = r || {};
                                that.setData({
                                    shareText: t.shareText,
                                    imageUrl: t.imageUrl,
                                    paySuccessVisible: true
                                });
                            }
                        );
                    }, t.q)
                );
            }),
            tapGroupShare() {},
            goodsItemTap() {},
            handleCountDownEnd: (0, t._)(function () {
                var that = this;
                return (0, t.f)((0, t.cP)(1000), function () {
                    that.queryOrderGroupDetail();
                });
            }),
            onShareAppMessage(e) {
                this.$click({
                    page_el_sn: 3941736
                });
                var { imageUrl: o, shareText: a } = this;
                this.shareCard = true;
                var i = (0, t.k)(this, '$currentPage.pageProperties.page_sn') + '_paysuccess_card';
                return t.gk.call(
                    this,
                    {},
                    {
                        shareinfo: {
                            imageUrl: o || t.et,
                            title: a || this.groupbuyBaseTitle,
                            path: t.L.activity,
                            params: r(
                                r({}, this.k()),
                                {},
                                {
                                    collection_activity_no: this.$query.collection_activity_no,
                                    order_group_sn: this.$query.order_group_sn,
                                    goods_id: this.$query.target_goods_ids,
                                    group_avatar: (0, t.c7)().avatar,
                                    _x_ref_share_src: i
                                }
                            )
                        }
                    }
                );
            },
            back() {
                (0, t.dy)();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/groupBuyDetail/groupBuyDetail.js'
    }
);
require('./packageToC/pages/groupBuyDetail/groupBuyDetail.js');
