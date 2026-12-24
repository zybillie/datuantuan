$gwx8_XC_13 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_13 || [];
        function gz$gwx8_XC_13_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '!'],
                    [[7], [3, 'hideText']]
                ]);
                Z([3, 'hide']);
                Z([3, 'gk']);
                Z([[7], [3, 'show']]);
                Z([3, 'w_']);
                Z([3, 'body']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1;
        }
        function gz$gwx8_XC_13_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hmm']);
                Z([[6], [[7], [3, 'currentUserInfo']], [3, 'avatar']]);
                Z([[7], [3, 'prizes']]);
                Z([3, 'index']);
                Z([3, 'hmo']);
                Z([[6], [[7], [3, 'item']], [3, 'prizeLogo']]);
                Z([3, 'un']);
                Z([[6], [[7], [3, 'item']], [3, 'prizeLevel']]);
                Z([3, 'createConfirmModal']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'lotteryInfo']], [3, 'winRateType']],
                    [[6], [[7], [3, 'WIN_RATE_TYPE']], [3, 'EQUAL']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_2;
        }
        function gz$gwx8_XC_13_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '==='],
                    [[7], [3, 'winRateType']],
                    [[6], [[7], [3, 'WIN_RATE_TYPE']], [3, 'SINGLE']]
                ]);
                Z([[6], [[7], [3, 'localPrizeList']], [3, 'length']]);
                Z([[7], [3, 'localPrizeList']]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeType']],
                        [[6], [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']], [3, 'PFPNLC']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeType']],
                        [[6], [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']], [3, 'CTPNLC']]
                    ]
                ]);
                Z([3, 'hmw']);
                Z([3, 'wx/9c42']);
                Z([3, 'hm3']);
                Z([3, 'hmy hmz']);
                Z([
                    [12],
                    [[6], [[7], [3, 'showController']], [3, 'isNormalCoupon']],
                    [[5], [[9], [[8], 'prizeType', [[6], [[7], [3, 'item']], [3, 'prizeType']]], [[8], 'LUCKY_DRAWING_PRIZE_TYPE', [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']]]]]
                ]);
                Z([3, 'dd']);
                Z([[6], [[7], [3, 'basicFormula']], [3, 'canUseRedPacketBudget']]);
                Z([3, 'D6']);
                Z([3, 'ali']);
                Z([a, [3, 'localPrizeList['], [[7], [3, 'index']], [3, '].prizeType']]);
                Z([3, 'r8']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'basicFormula']], [3, 'remainRedPacketBudgetAmt']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeType']],
                    [[6], [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']], [3, 'PFPNLC']]
                ]);
                Z([3, 'handleStandardBlur']);
                Z(z[12]);
                Z([a, z[13][1], z[13][2], z[13][3]]);
                Z([[6], [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']], [3, 'CTPNLC']]);
                Z(z[14]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeType']],
                    [[6], [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']], [3, 'CTPNLC']]
                ]);
                Z([
                    [12],
                    [[6], [[7], [3, 'showController']], [3, 'isReductionCoupon']],
                    [[5], [[9], [[8], 'prizeType', [[6], [[7], [3, 'item']], [3, 'prizeType']]], [[8], 'LUCKY_DRAWING_PRIZE_TYPE', [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']]]]]
                ]);
                Z(z[0]);
                Z([[6], [[7], [3, 'item']], [3, 'winRateDecimal']]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeType']],
                        [[6], [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']], [3, 'PFPFRC']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeType']],
                        [[6], [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']], [3, 'CTPFRC']]
                    ]
                ]);
                Z(z[4]);
                Z(z[5]);
                Z(z[6]);
                Z(z[7]);
                Z(z[8]);
                Z(z[9]);
                Z(z[10]);
                Z(z[11]);
                Z(z[12]);
                Z(z[14]);
                Z(z[15]);
                Z(z[16]);
                Z(z[17]);
                Z(z[12]);
                Z([a, z[13][1], z[13][2], z[13][3]]);
                Z(z[20]);
                Z(z[14]);
                Z(z[22]);
                Z(z[23]);
                Z(z[0]);
                Z(z[25]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeType']],
                    [[6], [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']], [3, 'CUSTOM']]
                ]);
                Z(z[4]);
                Z(z[5]);
                Z(z[6]);
                Z([3, 'changePrizePics']);
                Z([a, z[13][1], z[13][2], [3, '].prizePics']]);
                Z([[6], [[7], [3, 'item']], [3, 'prizePics']]);
                Z([1, 8]);
                Z([1, 116]);
                Z(z[56]);
                Z([1, 1]);
                Z(z[0]);
                Z(z[25]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_3);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_3;
        }
        function gz$gwx8_XC_13_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_4 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'ctr']);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'item']);
                Z([3, 'showDrawTypePanel']);
                Z([[6], [[7], [3, 'LUCKY_DRAWING_METHODS_MAP']], [[7], [3, 'drawMethod']]]);
                Z([3, 'Ej']);
                Z(z[2]);
                Z([3, 'showParticipateTypePanel']);
                Z([[6], [[7], [3, 'LUCKY_DRAWING_JOIN_TYPE_MAP']], [[7], [3, 'participateUserType']]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'participateUserType']],
                        [[6], [[7], [3, 'LUCKY_DRAWING_JOIN_TYPE']], [3, 'partCustomer']]
                    ],
                    [[6], [[7], [3, 'LUCKY_DRAWING_JOIN_TIME_TYPE_MAP']], [[7], [3, 'participateUserTimeType']]]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'winRateType']],
                    [[6], [[7], [3, 'WIN_RATE_TYPE']], [3, 'EQUAL']]
                ]);
                Z([[7], [3, 'totalWinRateDecimal']]);
                Z([3, 'handleStandardBlur']);
                Z([3, '#58595b']);
                Z([3, 'expiredAtStr']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'expiredAtStr']],
                    [1, ''],
                    [1, '请输入抽奖截止时间']
                ]);
                Z([[7], [3, 'expiredAtStr']]);
                Z([3, 'Ea']);
                Z([3, 'left']);
                Z([3, '1']);
                Z([
                    [2, '==='],
                    [[7], [3, 'lotteryWeightedRuleCode']],
                    [1, 1]
                ]);
                Z(z[1]);
                Z([3, 'handleTypeSelect']);
                Z([3, 'participateTypeOptions']);
                Z(z[7]);
                Z([3, 'participateUserTimeType']);
                Z([3, 'participateUserType']);
                Z([[7], [3, 'participateTypeOptions']]);
                Z([[7], [3, 'showParticipateTypePanel']]);
                Z([3, '抽奖资格']);
                Z([[7], [3, 'participateUserType']]);
                Z(z[1]);
                Z(z[22]);
                Z(z[3]);
                Z([3, 'drawMethod']);
                Z([[7], [3, 'drawTypeOptions']]);
                Z([[7], [3, 'showDrawTypePanel']]);
                Z([3, '开奖方式']);
                Z([[7], [3, 'drawMethod']]);
                Z(z[1]);
                Z(z[22]);
                Z([3, 'showDrawPercentTypePanel']);
                Z([3, 'winRateType']);
                Z([[7], [3, 'drawPercentOptions']]);
                Z([[7], [3, 'showDrawPercentTypePanel']]);
                Z([3, '中奖率']);
                Z([[7], [3, 'winRateType']]);
                Z(z[1]);
                Z(z[22]);
                Z([3, 'showShareChanceTypePanel']);
                Z([3, 'shareChanceType']);
                Z([[7], [3, 'shareChanceTypeOptions']]);
                Z([[7], [3, 'showShareChanceTypePanel']]);
                Z([3, '分享得抽奖次数']);
                Z([[7], [3, 'shareChanceType']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_4);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_4;
        }
        function gz$gwx8_XC_13_5() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_5) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_5;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_5 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hidePanel']);
                Z([[7], [3, 'show']]);
                Z([3, 'ibf']);
                Z([3, 'body']);
                Z([[7], [3, 'options']]);
                Z([3, 'index']);
                Z([3, 'handleStandardBlur']);
                Z([3, 'item']);
                Z([3, 'value']);
                Z([[6], [[7], [3, 'item']], [3, 'value']]);
                Z([3, 'r8']);
                Z([
                    [2, '==='],
                    [[7], [3, 'value']],
                    [[6], [[7], [3, 'item']], [3, 'value']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'range']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_5);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_5;
        }
        function gz$gwx8_XC_13_6() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_6) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_6;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_6 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '幸运抽奖设置']);
                Z([3, 'lucky-draw-wrapper']);
                Z([[7], [3, 'stepList']]);
                Z([3, 'step']);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeStep']],
                    [[6], [[7], [3, 'SET_STEP']], [3, 'step1']]
                ]);
                Z([3, 'DX']);
                Z([[7], [3, 'lotteryInfo']]);
                Z([[7], [3, 'onlySpecifyType']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeStep']],
                    [[6], [[7], [3, 'SET_STEP']], [3, 'step2']]
                ]);
                Z([3, 'DY']);
                Z(z[8]);
                Z([[7], [3, 'prizeList']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeStep']],
                    [[6], [[7], [3, 'SET_STEP']], [3, 'step3']]
                ]);
                Z([3, 'DZ']);
                Z([[7], [3, 'isModify']]);
                Z(z[8]);
                Z(z[13]);
                Z([3, '162']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_6);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_6;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_13 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_13 = true;
        var x = [
            './packageCenter/$/ct.wxml',
            './packageCenter/pages/luckyDrawSet/b/a.wxml',
            '../../../a/f/a.wxml',
            './packageCenter/pages/luckyDrawSet/c/a.wxml',
            './packageCenter/pages/luckyDrawSet/d/a.wxml',
            './packageCenter/pages/luckyDrawSet/d/b/a.wxml',
            './packageCenter/pages/luckyDrawSet/luckyDrawSet.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_13_1();
            var o00 = _v();
            _(r, o00);
            if (_oz(z, 0, e, s, gg)) {
                o00.wxVkey = 1;
            }
            var cAAB = _mz(z, 'p', ['overHeader', -1, 'slow', -1, 'bind:close', 1, 'bodyClass', 1, 'show', 2], [], e, s, gg);
            var oBAB = _mz(z, 'v', ['class', 4, 'slot', 1], [], e, s, gg);
            var lCAB = _n('slot');
            _(oBAB, lCAB);
            var aDAB = _n('t');
            _(oBAB, aDAB);
            _(cAAB, oBAB);
            _(r, cAAB);
            o00.wxXCkey = 1;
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
            var z = gz$gwx8_XC_13_2();
            var eFAB = e_[x[1]].j;
            var bGAB = _n('v');
            _rz(z, bGAB, 'class', 0, e, s, gg);
            var oHAB = _n('a');
            _rz(z, oHAB, 'src', 1, e, s, gg);
            _(bGAB, oHAB);
            var xIAB = _v();
            _(bGAB, xIAB);
            var oJAB = function (cLAB, fKAB, hMAB, gg) {
                var cOAB = _n('v');
                _rz(z, cOAB, 'class', 4, cLAB, fKAB, gg);
                var lQAB = _mz(z, 'a', ['src', 5, 'vClass', 1], [], cLAB, fKAB, gg);
                _(cOAB, lQAB);
                var oPAB = _v();
                _(cOAB, oPAB);
                if (_oz(z, 7, cLAB, fKAB, gg)) {
                    oPAB.wxVkey = 1;
                }
                oPAB.wxXCkey = 1;
                _(hMAB, cOAB);
                return hMAB;
            };
            xIAB.wxXCkey = 4;
            _2z(z, 2, oJAB, e, s, gg, xIAB, 'item', 'index', 'index');
            _(r, bGAB);
            _ic(x[2], e_, x[1], e, s, r, gg);
            var aRAB = _n('t');
            _(r, aRAB);
            var tSAB = _mz(z, 'i', ['customWXContentSlot', -1, 'overDialog', -1, 'wxModal', -1, 'id', 8], [], e, s, gg);
            var eTAB = _v();
            _(tSAB, eTAB);
            if (_oz(z, 9, e, s, gg)) {
                eTAB.wxVkey = 1;
            }
            eTAB.wxXCkey = 1;
            _(r, tSAB);
            eFAB.pop();
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: [x[2]]
        };
        d_[x[3]] = {};
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_13_3();
            var oVAB = _v();
            _(r, oVAB);
            if (_oz(z, 0, e, s, gg)) {
                oVAB.wxVkey = 1;
            }
            var xWAB = _v();
            _(r, xWAB);
            if (_oz(z, 1, e, s, gg)) {
                xWAB.wxVkey = 1;
                var oXAB = _v();
                _(xWAB, oXAB);
                var fYAB = function (h1AB, cZAB, o2AB, gg) {
                    var o4AB = _v();
                    _(o2AB, o4AB);
                    if (_oz(z, 3, h1AB, cZAB, gg)) {
                        o4AB.wxVkey = 1;
                        var t7AB = _n('v');
                        _rz(z, t7AB, 'class', 4, h1AB, cZAB, gg);
                        var b9AB = _mz(z, 'a', ['src', 5, 'vClass', 1], [], h1AB, cZAB, gg);
                        _(t7AB, b9AB);
                        var o0AB = _n('v');
                        _rz(z, o0AB, 'class', 7, h1AB, cZAB, gg);
                        var xABB = _v();
                        _(o0AB, xABB);
                        if (_oz(z, 8, h1AB, cZAB, gg)) {
                            xABB.wxVkey = 1;
                            var oBBB = _n('v');
                            _rz(z, oBBB, 'class', 9, h1AB, cZAB, gg);
                            var fCBB = _v();
                            _(oBBB, fCBB);
                            if (_oz(z, 10, h1AB, cZAB, gg)) {
                                fCBB.wxVkey = 1;
                                var cDBB = _mz(z, 'v', ['bind:tap', 11, 'class', 1, 'data-path', 2], [], h1AB, cZAB, gg);
                                var hEBB = _mz(z, 'm', ['class', 14, 'disabled', 1, 'select', 2], [], h1AB, cZAB, gg);
                                _(cDBB, hEBB);
                                _(fCBB, cDBB);
                            }
                            var oFBB = _mz(z, 'v', ['bind:tap', 17, 'class', 1, 'data-path', 2, 'data-value', 3], [], h1AB, cZAB, gg);
                            var cGBB = _mz(z, 'm', ['class', 21, 'select', 1], [], h1AB, cZAB, gg);
                            _(oFBB, cGBB);
                            _(oBBB, oFBB);
                            fCBB.wxXCkey = 1;
                            fCBB.wxXCkey = 3;
                            _(xABB, oBBB);
                        } else if (_oz(z, 23, h1AB, cZAB, gg)) {
                            xABB.wxVkey = 2;
                        }
                        xABB.wxXCkey = 1;
                        xABB.wxXCkey = 3;
                        _(t7AB, o0AB);
                        var e8AB = _v();
                        _(t7AB, e8AB);
                        if (_oz(z, 24, h1AB, cZAB, gg)) {
                            e8AB.wxVkey = 1;
                            var oHBB = _v();
                            _(e8AB, oHBB);
                            if (_oz(z, 25, h1AB, cZAB, gg)) {
                                oHBB.wxVkey = 1;
                            }
                            oHBB.wxXCkey = 1;
                        }
                        e8AB.wxXCkey = 1;
                        _(o4AB, t7AB);
                    }
                    var l5AB = _v();
                    _(o2AB, l5AB);
                    if (_oz(z, 26, h1AB, cZAB, gg)) {
                        l5AB.wxVkey = 1;
                        var lIBB = _n('v');
                        _rz(z, lIBB, 'class', 27, h1AB, cZAB, gg);
                        var tKBB = _mz(z, 'a', ['src', 28, 'vClass', 1], [], h1AB, cZAB, gg);
                        _(lIBB, tKBB);
                        var eLBB = _n('v');
                        _rz(z, eLBB, 'class', 30, h1AB, cZAB, gg);
                        var bMBB = _v();
                        _(eLBB, bMBB);
                        if (_oz(z, 31, h1AB, cZAB, gg)) {
                            bMBB.wxVkey = 1;
                            var oNBB = _n('v');
                            _rz(z, oNBB, 'class', 32, h1AB, cZAB, gg);
                            var xOBB = _v();
                            _(oNBB, xOBB);
                            if (_oz(z, 33, h1AB, cZAB, gg)) {
                                xOBB.wxVkey = 1;
                                var oPBB = _mz(z, 'v', ['bind:tap', 34, 'class', 1], [], h1AB, cZAB, gg);
                                var fQBB = _mz(z, 'm', ['class', 36, 'disabled', 1, 'select', 2], [], h1AB, cZAB, gg);
                                _(oPBB, fQBB);
                                _(xOBB, oPBB);
                            }
                            var cRBB = _mz(z, 'v', ['bind:tap', 39, 'class', 1, 'data-path', 2, 'data-value', 3], [], h1AB, cZAB, gg);
                            var hSBB = _mz(z, 'm', ['class', 43, 'select', 1], [], h1AB, cZAB, gg);
                            _(cRBB, hSBB);
                            _(oNBB, cRBB);
                            xOBB.wxXCkey = 1;
                            xOBB.wxXCkey = 3;
                            _(bMBB, oNBB);
                        } else if (_oz(z, 45, h1AB, cZAB, gg)) {
                            bMBB.wxVkey = 2;
                        }
                        bMBB.wxXCkey = 1;
                        bMBB.wxXCkey = 3;
                        _(lIBB, eLBB);
                        var aJBB = _v();
                        _(lIBB, aJBB);
                        if (_oz(z, 46, h1AB, cZAB, gg)) {
                            aJBB.wxVkey = 1;
                            var oTBB = _v();
                            _(aJBB, oTBB);
                            if (_oz(z, 47, h1AB, cZAB, gg)) {
                                oTBB.wxVkey = 1;
                            }
                            oTBB.wxXCkey = 1;
                        }
                        aJBB.wxXCkey = 1;
                        _(l5AB, lIBB);
                    }
                    var a6AB = _v();
                    _(o2AB, a6AB);
                    if (_oz(z, 48, h1AB, cZAB, gg)) {
                        a6AB.wxVkey = 1;
                        var cUBB = _n('v');
                        _rz(z, cUBB, 'class', 49, h1AB, cZAB, gg);
                        var lWBB = _mz(z, 'a', ['src', 50, 'vClass', 1], [], h1AB, cZAB, gg);
                        _(cUBB, lWBB);
                        var aXBB = _mz(
                            z,
                            'ee',
                            [
                                'canEdit',
                                -1,
                                'useDefaultUpload',
                                -1,
                                'bind:onGalleryUrlChange',
                                52,
                                'data-path',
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
                            h1AB,
                            cZAB,
                            gg
                        );
                        _(cUBB, aXBB);
                        var oVBB = _v();
                        _(cUBB, oVBB);
                        if (_oz(z, 59, h1AB, cZAB, gg)) {
                            oVBB.wxVkey = 1;
                            var tYBB = _v();
                            _(oVBB, tYBB);
                            if (_oz(z, 60, h1AB, cZAB, gg)) {
                                tYBB.wxVkey = 1;
                            }
                            tYBB.wxXCkey = 1;
                        }
                        oVBB.wxXCkey = 1;
                        _(a6AB, cUBB);
                    }
                    o4AB.wxXCkey = 1;
                    o4AB.wxXCkey = 3;
                    l5AB.wxXCkey = 1;
                    l5AB.wxXCkey = 3;
                    a6AB.wxXCkey = 1;
                    a6AB.wxXCkey = 3;
                    return o2AB;
                };
                oXAB.wxXCkey = 4;
                _2z(z, 2, fYAB, e, s, gg, oXAB, 'item', 'index', '');
            }
            var eZBB = _n('t');
            _(r, eZBB);
            var b1BB = _n('an');
            _rz(z, b1BB, 'id', 61, e, s, gg);
            _(r, b1BB);
            oVAB.wxXCkey = 1;
            xWAB.wxXCkey = 1;
            xWAB.wxXCkey = 3;
            return r;
        };
        e_[x[3]] = {
            f: m2,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[4]] = {};
        var m3 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_13_4();
            var x3BB = _n('v');
            _rz(z, x3BB, 'class', 0, e, s, gg);
            var f5BB = _mz(z, 'v', ['bind:tap', 1, 'class', 1, 'data-path', 2], [], e, s, gg);
            var c6BB = _v();
            _(f5BB, c6BB);
            if (_oz(z, 4, e, s, gg)) {
                c6BB.wxVkey = 1;
            }
            c6BB.wxXCkey = 1;
            _(x3BB, f5BB);
            var h7BB = _mz(z, 'v', ['bind:tap', 5, 'class', 1, 'data-path', 2], [], e, s, gg);
            var o8BB = _v();
            _(h7BB, o8BB);
            if (_oz(z, 8, e, s, gg)) {
                o8BB.wxVkey = 1;
                var c9BB = _v();
                _(o8BB, c9BB);
                if (_oz(z, 9, e, s, gg)) {
                    c9BB.wxVkey = 1;
                }
                c9BB.wxXCkey = 1;
            } else {
                o8BB.wxVkey = 2;
            }
            o8BB.wxXCkey = 1;
            _(x3BB, h7BB);
            var o4BB = _v();
            _(x3BB, o4BB);
            if (_oz(z, 10, e, s, gg)) {
                o4BB.wxVkey = 1;
                var o0BB = _v();
                _(o4BB, o0BB);
                if (_oz(z, 11, e, s, gg)) {
                    o0BB.wxVkey = 1;
                }
                o0BB.wxXCkey = 1;
            }
            var lACB = _mz(z, 'g3', ['bind:change', 12, 'customTextColor', 1, 'data-path', 2, 'showText', 3, 'value', 4], [], e, s, gg);
            _(x3BB, lACB);
            o4BB.wxXCkey = 1;
            _(r, x3BB);
            var aBCB = _mz(z, 'v', ['bindtap', 17, 'class', 1, 'data-type', 2], [], e, s, gg);
            var tCCB = _n('m');
            _rz(z, tCCB, 'select', 20, e, s, gg);
            _(aBCB, tCCB);
            _(r, aBCB);
            var eDCB = _n('t');
            _(r, eDCB);
            var bECB = _mz(
                z,
                'wp',
                [
                    'bind:close',
                    21,
                    'bind:confirm',
                    1,
                    'data-options',
                    2,
                    'data-path',
                    3,
                    'data-range-type-path',
                    4,
                    'data-type-path',
                    5,
                    'options',
                    6,
                    'show',
                    7,
                    'title',
                    8,
                    'type',
                    9
                ],
                [],
                e,
                s,
                gg
            );
            _(r, bECB);
            var oFCB = _mz(z, 'wp', ['bind:close', 31, 'bind:confirm', 1, 'data-path', 2, 'data-type-path', 3, 'options', 4, 'show', 5, 'title', 6, 'type', 7], [], e, s, gg);
            _(r, oFCB);
            var xGCB = _mz(z, 'wp', ['bind:close', 39, 'bind:confirm', 1, 'data-path', 2, 'data-type-path', 3, 'options', 4, 'show', 5, 'title', 6, 'type', 7], [], e, s, gg);
            _(r, xGCB);
            var oHCB = _mz(z, 'wp', ['bind:close', 47, 'bind:confirm', 1, 'data-path', 2, 'data-type-path', 3, 'options', 4, 'show', 5, 'title', 6, 'type', 7], [], e, s, gg);
            _(r, oHCB);
            return r;
        };
        e_[x[4]] = {
            f: m3,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[5]] = {};
        var m4 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_13_5();
            var cJCB = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1], [], e, s, gg);
            var hKCB = _mz(z, 'v', ['class', 2, 'slot', 1], [], e, s, gg);
            var oLCB = _v();
            _(hKCB, oLCB);
            var cMCB = function (lOCB, oNCB, aPCB, gg) {
                var eRCB = _mz(z, 'v', ['bind:tap', 6, 'class', 1, 'data-path', 2, 'data-value', 3], [], lOCB, oNCB, gg);
                var oTCB = _mz(z, 'm', ['class', 10, 'select', 1], [], lOCB, oNCB, gg);
                _(eRCB, oTCB);
                var bSCB = _v();
                _(eRCB, bSCB);
                if (_oz(z, 12, lOCB, oNCB, gg)) {
                    bSCB.wxVkey = 1;
                }
                bSCB.wxXCkey = 1;
                _(aPCB, eRCB);
                return aPCB;
            };
            oLCB.wxXCkey = 4;
            _2z(z, 4, cMCB, e, s, gg, oLCB, 'item', 'index', 'index');
            var xUCB = _n('t');
            _(hKCB, xUCB);
            _(cJCB, hKCB);
            _(r, cJCB);
            return r;
        };
        e_[x[5]] = {
            f: m4,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[6]] = {};
        var m5 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_13_6();
            var fWCB = _n('r');
            _rz(z, fWCB, 'style', 0, e, s, gg);
            var cXCB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(fWCB, cXCB);
            var hYCB = _n('v');
            _rz(z, hYCB, 'class', 2, e, s, gg);
            var c1CB = _v();
            _(hYCB, c1CB);
            var o2CB = function (a4CB, l3CB, t5CB, gg) {
                var b7CB = _v();
                _(t5CB, b7CB);
                if (_oz(z, 5, a4CB, l3CB, gg)) {
                    b7CB.wxVkey = 1;
                }
                b7CB.wxXCkey = 1;
                return t5CB;
            };
            c1CB.wxXCkey = 2;
            _2z(z, 3, o2CB, e, s, gg, c1CB, 'item', 'index', 'step');
            var oZCB = _v();
            _(hYCB, oZCB);
            if (_oz(z, 6, e, s, gg)) {
                oZCB.wxVkey = 1;
                var o8CB = _mz(z, 'kg', ['bind:ruleSetted', 7, 'lotteryInfo', 1, 'onlySpecifyType', 2], [], e, s, gg);
                _(oZCB, o8CB);
            } else if (_oz(z, 10, e, s, gg)) {
                oZCB.wxVkey = 2;
                var x9CB = _mz(z, 'kh', ['bind:prizeSetted', 11, 'lotteryInfo', 1, 'prizeList', 2], [], e, s, gg);
                _(oZCB, x9CB);
            } else if (_oz(z, 14, e, s, gg)) {
                oZCB.wxVkey = 3;
                var o0CB = _mz(z, 'ki', ['bind:back', 15, 'isModify', 1, 'lotteryInfo', 2, 'prizeList', 3], [], e, s, gg);
                _(oZCB, o0CB);
            }
            var fADB = _n('t');
            _rz(z, fADB, 'deltaHeight', 19, e, s, gg);
            _(hYCB, fADB);
            oZCB.wxXCkey = 1;
            oZCB.wxXCkey = 3;
            oZCB.wxXCkey = 3;
            oZCB.wxXCkey = 3;
            _(fWCB, hYCB);
            var cBDB = _n('an');
            _rz(z, cBDB, 'id', 20, e, s, gg);
            _(fWCB, cBDB);
            _(r, fWCB);
            return r;
        };
        e_[x[6]] = {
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
                g = '$gwx8_XC_13';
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
    $gwx8_XC_13();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/ct.wxml'] = [$gwx8_XC_13, './packageCenter/$/ct.wxml'];
} else {
    __wxAppCode__['packageCenter/$/ct.wxml'] = $gwx8_XC_13('./packageCenter/$/ct.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/luckyDrawSet/b/a.wxml'] = [$gwx8_XC_13, './packageCenter/pages/luckyDrawSet/b/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/luckyDrawSet/b/a.wxml'] = $gwx8_XC_13('./packageCenter/pages/luckyDrawSet/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/luckyDrawSet/c/a.wxml'] = [$gwx8_XC_13, './packageCenter/pages/luckyDrawSet/c/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/luckyDrawSet/c/a.wxml'] = $gwx8_XC_13('./packageCenter/pages/luckyDrawSet/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/luckyDrawSet/d/a.wxml'] = [$gwx8_XC_13, './packageCenter/pages/luckyDrawSet/d/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/luckyDrawSet/d/a.wxml'] = $gwx8_XC_13('./packageCenter/pages/luckyDrawSet/d/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/luckyDrawSet/d/b/a.wxml'] = [$gwx8_XC_13, './packageCenter/pages/luckyDrawSet/d/b/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/luckyDrawSet/d/b/a.wxml'] = $gwx8_XC_13('./packageCenter/pages/luckyDrawSet/d/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/luckyDrawSet/luckyDrawSet.wxml'] = [$gwx8_XC_13, './packageCenter/pages/luckyDrawSet/luckyDrawSet.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/luckyDrawSet/luckyDrawSet.wxml'] = $gwx8_XC_13('./packageCenter/pages/luckyDrawSet/luckyDrawSet.wxml');
}
__wxRoute = 'packageCenter/$/ct';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/$/ct.js';
define(
    'packageCenter/$/ct.js',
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

        var e = require('lk');
        var t = require('../../c');
        require('../../n/bh/a');
        var a = 'year';
        var r = 'date';
        var i = 'hour';
        (0, t.p)({
            p: {
                value: [0, ''],
                customTextColor: [0, '#000000'],
                disabled: [2, false],
                showText: [0, ''],
                startTime: [0, ''],
                endTime: [0, ''],
                height: [1, 500],
                hideText: [2, false],
                columnIndex: [4, []]
            },
            d: {
                show: false,
                startYear: (0, t.cX)().year,
                endYear: (0, t.cX)().year + 50,
                selectYear: null,
                selectMonth: null,
                selectDate: null,
                selectHour: null,
                selectMinute: null,
                dateTimeArray: [],
                dateTimeArrayIndex: [0, 0, 0, 0, 0],
                dateTimeText: ''
            },
            m: {
                init(a) {
                    var { startTime: r, endTime: i } = this;
                    this.lastArrayIndex = null;
                    this.startTimeObjt = this.oV(r);
                    this.endTimeObjt = this.oV(i);
                    var s = this.oV(a);
                    var { dateTimeArray: n, dateTimeArrayIndex: h } = this.oT(
                        t.N.formatTime(Math.max(Math.min((0, e.f)(a), i ? (0, e.f)(i) : 1 / 0), r ? (0, e.f)(r) : 0) / 1000, 'YYYY/MM/dd hh:mm')
                    );
                    try {
                        var { year: d, month: o, date: m, hour: u, minute: l } = this.oM(n, h);
                        var y = d + '-' + o + '-' + m + ' ' + u + ':' + l;
                        this.s(
                            {
                                dateTimeArray: n,
                                dateTimeText: y,
                                selectYear: s.year,
                                selectMonth: s.month,
                                selectDate: s.date,
                                selectHour: s.hour,
                                selectMinute: s.minute
                            },
                            () => {
                                this.s({
                                    dateTimeArrayIndex: h
                                });
                            }
                        );
                    } catch (e) {
                        console.log('CatchClause', e);
                        console.log('CatchClause', e);
                        (0, t.aJ)({
                            e: e,
                            msg: 'invalid time',
                            data: {
                                value: a,
                                startTimeObjt: this.startTimeObjt,
                                endTimeObjt: this.endTimeObjt,
                                data: this,
                                dateTimeArray: n,
                                dateTimeArrayIndex: h
                            }
                        });
                    }
                },
                onClick() {
                    this.toggle(true);
                },
                cancel() {
                    this.toggle(false);
                },
                confirm() {
                    this.oJ();
                    this.toggle(false);
                },
                hide() {
                    this.s({
                        show: false
                    });
                    this.t('hide');
                },
                toggle(e) {
                    this.disabled ||
                        (e && this.init(this.value),
                        this.s({
                            show: e
                        }),
                        this.t(e ? 'show' : 'hide'));
                },
                oJ() {
                    var { dateTimeArray: e, dateTimeArrayIndex: t } = this;
                    var { year: a, month: r, date: i, hour: s, minute: n } = this.oM(e, t);
                    this.t(
                        'change',
                        {
                            value: a + '-' + r + '-' + i + ' ' + s + ':' + n
                        },
                        {}
                    );
                },
                oK(e) {
                    this.lastArrayIndex || (this.lastArrayIndex = [...this.dateTimeArrayIndex]);
                    var s = [...e.detail.value];
                    var n = s.findIndex((e, t) => e !== this.lastArrayIndex[t]);
                    if (s.filter((e, t) => e !== this.lastArrayIndex[t]).length > 1) {
                        (0, t.aJ)({
                            e: e,
                            msg: 'batch update dateTimeArrayIndex',
                            data: {
                                value: e.detail.value,
                                dateTimeArrayIndex: this.lastArrayIndex
                            }
                        });
                    }
                    this.lastArrayIndex = [...s];
                    if (-1 !== n) {
                        var h = s[n];
                        var { dateTimeArray: d } = this;
                        var o = [...d];
                        var m = o[n][h];
                        var u = this.oN(m, false);
                        var l = this.oW(u, ['year', 'month', 'date', 'hour', 'minute'][n]);
                        var y = this.oP(l, a);
                        o[1] = this.oL(y.starRange, y.endRange, '月');
                        o[1][s[1]] || (s[1] = 0);
                        l.month = y.starRange + s[1];
                        var T = this.oO(l.year, l.month);
                        var c = this.oQ(l, T);
                        o[2] = this.oL(c.starRange, c.endRange, '日');
                        o[2][s[2]] || (s[2] = 0);
                        l.date = c.starRange + s[2];
                        var v = this.oR(l, r);
                        o[3] = this.oL(v.starRange, v.endRange, '时');
                        o[3][s[3]] || (s[3] = 0);
                        l.hour = v.starRange + s[3];
                        var g = this.oS(l, i);
                        o[4] = this.oL(g.starRange, g.endRange, '分');
                        o[4][s[4]] || (s[4] = 0);
                        l.minute = g.starRange + s[4];
                        this.s(
                            {
                                selectYear: l.year,
                                selectMonth: l.month,
                                selectDate: l.date,
                                selectHour: l.hour,
                                selectMinute: l.minute,
                                dateTimeArray: o
                            },
                            () => {
                                this.s({
                                    dateTimeArrayIndex: s
                                });
                                if ('windows' === (0, t.b4)().platform && e.detail.value.join(',') !== s.join(',')) {
                                    (0, t.aJ)({
                                        e: e,
                                        msg: 'dateTimeArrayIndex not match',
                                        data: {
                                            value: e.detail.value,
                                            dateTimeArrayIndex: s,
                                            preDateTimeArray: d,
                                            dateTimeArray: o
                                        }
                                    });
                                }
                            }
                        );
                    }
                },
                oL(e, t, a, r) {
                    if (void 0 === a) {
                        a = '';
                    }
                    if (void 0 === r) {
                        r = true;
                    }
                    for (var i = t || 0, s = [], n = e || 0; n <= i; n++) {
                        a ? (r ? s.push('' + (n < 10 ? '0' + n : n) + a) : s.push('' + n + a)) : r ? s.push('' + (n < 10 ? '0' + n : n)) : s.push('' + n);
                    }
                    return s;
                },
                oM(e, t) {
                    return {
                        year: this.oN(e[0][t[0]]),
                        month: this.oN(e[1][t[1]]),
                        date: this.oN(e[2][t[2]]),
                        hour: this.oN(e[3][t[3]]),
                        minute: this.oN(e[4][t[4]])
                    };
                },
                oN(e, t) {
                    if (void 0 === t) {
                        t = true;
                    }
                    var a = /[0-9]+/g;
                    return t ? e.match(a) : Number(null == e ? void 0 : e.match(a));
                },
                oO: (e, a) => (0, t.cY)(e, a - 1),
                isSame(e, t, a) {
                    if (void 0 === a) {
                        a = 'year';
                    }
                    var s = e.year === t.year;
                    var n = e.month === t.month;
                    var h = e.date === t.date;
                    var d = e.hour === t.hour;
                    var o = e.minute === t.minute;
                    var m = true;
                    switch (a) {
                        case 'month':
                            m = s && n;
                            break;
                        case r:
                            m = s && n && h;
                            break;
                        case i:
                            m = s && n && h && d;
                            break;
                        case 'minute':
                            m = s && n && h && d && o;
                            break;
                        default:
                            m = s;
                    }
                    return m;
                },
                oP(e, t) {
                    var { startTimeObjt: a, endTimeObjt: r } = this;
                    return {
                        starRange: this.isSame(e, a, t) ? a.month : 1,
                        endRange: this.isSame(e, r, t) ? r.month : 12
                    };
                },
                oQ(e, t) {
                    var { startTimeObjt: a, endTimeObjt: r } = this;
                    var i = this.oO(e.year, e.month);
                    return {
                        starRange: this.isSame(e, a, 'month') ? a.date : 1,
                        endRange: this.isSame(e, r, 'month') ? r.date : t || i
                    };
                },
                oR(e, t) {
                    var { startTimeObjt: a, endTimeObjt: r } = this;
                    return {
                        starRange: this.isSame(e, a, t) ? a.hour : 0,
                        endRange: this.isSame(e, r, t) ? r.hour : 23
                    };
                },
                oS(e, t) {
                    var { startTimeObjt: a, endTimeObjt: r } = this;
                    return {
                        starRange: this.isSame(e, a, t) ? a.minute : 0,
                        endRange: this.isSame(e, r, t) ? r.minute : 59
                    };
                },
                oT(e) {
                    var { endYear: t } = this;
                    var { startTimeObjt: s, endTimeObjt: n } = this;
                    var h = [];
                    var d = [];
                    var o = this.oU();
                    var m = e ? this.oV(e) : o;
                    h[0] = this.oL(s.year || 1970, n.year || t, '年');
                    d[0] = h[0].indexOf(m.year + '年');
                    var u = this.oP(m, a);
                    h[1] = this.oL(u.starRange, u.endRange, '月');
                    d[1] = h[1].indexOf((m.month < 10 ? '0' + m.month : m.month) + '月');
                    var l = this.oQ(m);
                    h[2] = this.oL(l.starRange, l.endRange, '日');
                    d[2] = h[2].indexOf((m.date < 10 ? '0' + m.date : m.date) + '日');
                    var y = this.oR(m, r);
                    h[3] = this.oL(y.starRange, y.endRange, '时');
                    d[3] = h[3].indexOf((m.hour < 10 ? '0' + m.hour : m.hour) + '时');
                    var T = this.oS(m, i);
                    h[4] = this.oL(T.starRange || 0, T.endRange || 59, '分');
                    d[4] = h[4].indexOf((m.minute < 10 ? '0' + m.minute : m.minute) + '分');
                    return {
                        dateTimeArray: h,
                        dateTimeArrayIndex: d
                    };
                },
                oU() {
                    var e = (0, t.cX)();
                    return {
                        year: e.year,
                        month: e.month + 1,
                        date: e.date,
                        hour: e.hours,
                        minute: e.minutes,
                        second: e.seconds
                    };
                },
                oV(e) {
                    if (!e) {
                        return {};
                    }
                    var t = this.oU();
                    try {
                        var a = e.split(' ')[0];
                        var r = [];
                        if (a) {
                            r = a.split(/[-/]/).map((e) => Number(e));
                        }
                        var i = e.split(' ')[1];
                        var s = [];
                        if (i) {
                            s = i.split(':').map((e) => Number(e));
                        }
                        var n = [...r, ...s];
                        return {
                            year: n[0],
                            month: n[1],
                            date: n[2],
                            hour: n[3],
                            minute: n[4],
                            second: n[5]
                        };
                    } catch (e) {
                        console.log('CatchClause', e);
                        console.log('CatchClause', e);
                        return t;
                    }
                },
                oW(e, t) {
                    var a = {
                        year: this.selectYear,
                        month: this.selectMonth,
                        date: this.selectDate,
                        hour: this.selectHour,
                        minute: this.selectMinute
                    };
                    a[t] = e;
                    return a;
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/$/ct.js'
    }
);
require('./packageCenter/$/ct.js');
__wxRoute = 'packageCenter/pages/luckyDrawSet/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/luckyDrawSet/b/a.js';
define(
    'packageCenter/pages/luckyDrawSet/b/a.js',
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
        var a = require('../../../$/kw');
        var r = {
            0: '一',
            1: '二',
            2: '三',
            3: '四',
            4: '五'
        };
        (0, e.p)({
            b: [a.c, e.dM],
            p: {
                lotteryInfo: [3, {}],
                prizeList: [4, []],
                isModify: [2, false]
            },
            lifetimes: {
                attached() {
                    var { prizeList: a, lotteryInfo: o } = this;
                    var s = 0;
                    var n = a.map((a) => {
                        var { prizeType: r, couponDiscountAmountYuan: o, couponMinAmountYuan: n, customPrizeName: c } = a;
                        s += +a.totalQuantity;
                        var [L, u] = ['', ''];
                        [i.L.PFPNLC, i.L.CTPNLC].includes(r)
                            ? ((L = o + '元无门槛'), (u = (0, e.u)('wx/9366')))
                            : [i.L.PFPFRC, i.L.CTPFRC].includes(r)
                            ? ((L = n + '减' + o + '元券'), (u = (0, e.u)('wx/9366')))
                            : r === i.L.CUSTOM && ((L = c.slice(0, 6)), (u = (0, e.u)('wx/c589')));
                        return t(
                            t({}, a),
                            {},
                            {
                                prizeName: L,
                                prizeLevel: '',
                                prizeLogo: u
                            }
                        );
                    });
                    if (o.winRateType === i.bE.SINGLE) {
                        n = n
                            .sort((t, e) => t.winRateDecimal - e.winRateDecimal)
                            .map((e, i) =>
                                t(
                                    t({}, e),
                                    {},
                                    {
                                        prizeLevel: r[i] + '等奖'
                                    }
                                )
                            );
                    }
                    var c = n.slice(0, 3).concat([
                        {
                            prizeName: '幸运签',
                            prizeLevel: o.winRateType === i.bE.SINGLE ? '谢谢参与' : '',
                            prizeLogo: (0, e.u)('wx/68e2')
                        }
                    ]);
                    this.s({
                        prizes: c,
                        prizeList: n,
                        prizeTotalCount: s,
                        luckyRate: (0, i.bI)(n, o.winRateType, o.totalWinRateDecimal)
                    });
                }
            },
            d: {
                LUCKY_DRAWING_PLAYING_STYLE: i.bA,
                LUCKY_DRAWING_PLAYING_STYLE_MAP: i.bB,
                LUCKY_DRAWING_JOIN_TYPE: i.bs,
                LUCKY_DRAWING_JOIN_TYPE_MAP: i.bC,
                LUCKY_DRAWING_SHARE_CHANCE: i.bD,
                LUCKY_DRAWING_SHARE_CHANCE_MAP: i.bF,
                LUCKY_DRAWING_METHODS_MAP: i.bu,
                WIN_RATE_TYPE: i.bE,
                prizes: [],
                prizeTotalCount: 0,
                luckyRate: 0
            },
            startLock: false,
            m: {
                D0: (0, e._)(function () {
                    var that = this;
                    return (0, e.f)(
                        that
                            .$showModal({
                                id: 'createConfirmModal',
                                title: '确认' + (that.isModify ? '修改' : '创建') + '幸运抽奖吗？',
                                cancelText: '再想想',
                                confirmText: '确认'
                            })
                            .catch(e.e),
                        function (e) {
                            if (e && e.confirm) {
                                that.D1();
                            }
                        }
                    );
                }),
                D1() {
                    var that = this;
                    if (!this.startLock) {
                        this.startLock = true;
                        this.$showLoading();
                        var {
                            lotteryInfo: { lotteryId: i }
                        } = this;
                        this.$baseRequest({
                            url: '/api/ktt_gameplay/lottery/bis/start',
                            $c: true,
                            $s: true,
                            $e: true,
                            data: {
                                lotteryId: i
                            }
                        })
                            .then(
                                (0, e._)(function () {
                                    that.$hideLoading();
                                    return (0, e.f)(
                                        (0, e.aj)({
                                            title: (that.isModify ? '修改' : '创建') + '成功'
                                        }),
                                        function () {
                                            that.startLock = false;
                                            (0, e.dz)({
                                                url: e.L.myLuckyLottery,
                                                params: {
                                                    lottery_id: i
                                                }
                                            });
                                        }
                                    );
                                })
                            )
                            .catch((t) => {
                                this.$hideLoading();
                                this.$showToast({
                                    title: t.errorMsg || '网络繁忙，请稍后重试~'
                                });
                                this.startLock = false;
                            });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/luckyDrawSet/b/a.js'
    }
);
require('./packageCenter/pages/luckyDrawSet/b/a.js');
__wxRoute = 'packageCenter/pages/luckyDrawSet/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/luckyDrawSet/c/a.js';
define(
    'packageCenter/pages/luckyDrawSet/c/a.js',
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
        var a = require('../../../../c');
        var i = require('../../../c');
        var r = {
            normal: i.L.PFPNLC,
            reduction: i.L.CTPFRC,
            custom: i.L.CUSTOM
        };
        var o = e(
            e(
                e({}, i.L.CTPFRC, {
                    prizeType: i.L.CTPFRC,
                    couponDiscountAmountYuan: '',
                    couponDurationDays: '',
                    totalQuantity: ''
                }),
                i.L.CTPNLC,
                {
                    prizeType: i.L.CTPNLC,
                    couponMinAmountYuan: '',
                    couponDiscountAmountYuan: '',
                    couponDurationDays: '',
                    totalQuantity: ''
                }
            ),
            i.L.CUSTOM,
            {
                prizeType: i.L.CUSTOM,
                customPrizeName: '',
                redeemDays: '',
                redeemWx: '',
                prizePics: [],
                totalQuantity: ''
            }
        );
        (0, a.p)({
            b: [a.a, i.bK, a.s],
            p: {
                lotteryInfo: [
                    3,
                    {},
                    function (e) {
                        this.s(t({}, e));
                    }
                ],
                prizeList: [4, []]
            },
            lifetimes: {
                attached() {
                    var { prizeList: t } = this;
                    this.s({
                        localPrizeList: t
                    });
                    this.D2();
                    this.D7();
                }
            },
            d: {
                LUCKY_DRAWING_MAX_PRIZES_NUM: i.bL,
                LUCKY_DRAWING_PRIZE_TYPE: i.L,
                WIN_RATE_TYPE: i.bE,
                prizeListNum: 0,
                prizeTotalCount: 0,
                luckyRate: 0,
                basicFormula: {
                    canUseRedPacketBudget: false,
                    remainRedPacketBudgetAmt: 0,
                    platformCouponMaxAmt: 0
                },
                currentType: 'normal',
                currentIndex: 0,
                prizeSetData: {},
                showPrizeSetDialog: false,
                localPrizeList: [],
                winRateType: void 0,
                totalWinRateDecimal: void 0,
                lotteryId: ''
            },
            m: {
                D2() {
                    var { localPrizeList: t, winRateType: e, totalWinRateDecimal: a } = this;
                    this.s({
                        luckyRate: (0, i.bI)(t, e, a)
                    });
                },
                D3(t) {
                    var { type: e } = (0, a.g)(t);
                    var { prizeListNum: o } = this;
                    if (o >= i.bL) {
                        return this.$showToast({
                            title: '奖品数量已达' + i.bL + '个上限，请删除后再添加'
                        });
                    }
                    this.s({
                        showPrizeSetDialog: true,
                        currentType: e,
                        prizeSetData: {
                            prizeType: r[e]
                        }
                    });
                },
                D4(t) {
                    var { localPrizeList: e } = this;
                    if (!(e.length >= i.bL)) {
                        var { type: r } = (0, a.g)(t);
                        this.s({
                            localPrizeList: this.localPrizeList.concat(this.D5(r))
                        });
                        this.D2();
                    }
                },
                D5: (e) => t({}, o[e]),
                D6(t) {
                    var { path: r } = (0, a.g)(t);
                    if (this.basicFormula.remainRedPacketBudgetAmt) {
                        this.s(e({}, r, i.L.PFPNLC));
                    }
                },
                D7: (0, a._)(function () {
                    var that = this;
                    return (0, a.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gameplay/lottery/bis/get_lottery_formula',
                                $c: true,
                                $e: true
                            })
                            .catch(a.e),
                        function (e) {
                            if (e && e.result) {
                                var { canUseRedPacketBudget: i, remainRedPacketBudgetAmt: r, platformCouponMaxAmt: o } = e.result;
                                that.s({
                                    basicFormula: {
                                        canUseRedPacketBudget: i,
                                        remainRedPacketBudgetAmt: r,
                                        remainRedPacketBudgetAmtYuan: +a.N.price(r, 100),
                                        platformCouponMaxAmt: o,
                                        platformCouponMaxAmtYuan: +a.N.price(o, 100)
                                    }
                                });
                            }
                        }
                    );
                }),
                D8: (0, a._)(function (t) {
                    var that = this;
                    return (0, a.f)(
                        that
                            .$showModal({
                                title: '确定要删除该奖品吗？',
                                content: '删除后不可撤销，需重新创建',
                                cancelText: '确定',
                                confirmText: '再想想'
                            })
                            .catch(a.e),
                        function (i) {
                            if (i && i.cancel) {
                                var { index: r } = (0, a.g)(t);
                                that.s({
                                    localPrizeList: that.localPrizeList.filter((t, e) => e !== r)
                                });
                            }
                        }
                    );
                }),
                changePrizePics(t) {
                    var { galleryUrl: i = [], path: r } = (0, a.g)(t);
                    i.forEach((t) => (t.showChangeHint = false));
                    this.s(e({}, r, i));
                },
                D9(t) {
                    this.handleStandardBlur(t);
                    var { path: i, index: r } = (0, a.g)(t);
                    var o = (0, a.k)(this, i);
                    var s = Math.max(0, +o);
                    var n = 100;
                    if (s > 0) {
                        for (; s < 1; ) {
                            s *= 10;
                            n *= 10;
                        }
                    }
                    this.s(e(e({}, 'localPrizeList[' + r + '].molecular', s), 'localPrizeList[' + r + '].denominator', n));
                    this.D2();
                },
                D_: (0, a._)(function (t) {
                    var e = false;
                    var that = this;
                    var { back: o } = (0, a.g)(t);
                    var { lotteryId: s, localPrizeList: n } = that;
                    return (0, a.d)(
                        function () {
                            if (!o) {
                                return that.validate()
                                    ? (0, a.a8)(
                                          that.$baseRequest({
                                              url: '/api/ktt_gameplay/lottery/bis/batch_add_prize',
                                              $c: true,
                                              $s: true,
                                              data: {
                                                  lotteryId: s,
                                                  lotteryPrizeList: n.map((t) => i.bH.viewToSource(t))
                                              }
                                          })
                                      )
                                    : void (e = true);
                            }
                        },
                        function (t) {
                            if (e) {
                                return t;
                            }
                            if (o || that.validate()) {
                                that.t('prizeSetted', {
                                    back: o,
                                    prizeList: that.localPrizeList
                                });
                            }
                        }
                    );
                }),
                validate() {
                    var { localPrizeList: t, winRateType: e, luckyRate: r } = this;
                    var o = new a.bN();
                    this.go(o, t.length);
                    if (e === i.bE.SINGLE) {
                        o.add(
                            'required',
                            t.every((t) => t.winRateDecimal),
                            '中奖概率不可为空'
                        );
                    }
                    o.add('maxValue', r, 100, '中奖概率不可超过100%');
                    var s = o.validate();
                    if (s) {
                        this.$showToast({
                            title: s
                        });
                    }
                    return !s;
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/luckyDrawSet/c/a.js'
    }
);
require('./packageCenter/pages/luckyDrawSet/c/a.js');
__wxRoute = 'packageCenter/pages/luckyDrawSet/d/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/luckyDrawSet/d/a.js';
define(
    'packageCenter/pages/luckyDrawSet/d/a.js',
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
        var s = require('../../../c');
        (0, a.p)({
            b: [a.s, a.a, s.bM],
            p: {
                lotteryInfo: [
                    3,
                    {},
                    function (e) {
                        this.s(t({}, e));
                    }
                ],
                onlySpecifyType: [2, false]
            },
            d: {
                LUCKY_DRAWING_PLAYING_STYLE_MAP: s.bB,
                LUCKY_DRAWING_METHODS_MAP: s.bu,
                LUCKY_DRAWING_JOIN_TYPE: s.bs,
                LUCKY_DRAWING_JOIN_TIME_TYPE_MAP: s.bv,
                LUCKY_DRAWING_JOIN_TYPE_MAP: s.bC,
                LUCKY_DRAWING_SHARE_CHANCE: s.bD,
                WIN_RATE_TYPE: s.bE,
                LUCKY_DRAWING_SHARE_CHANCE_MAP: s.bF,
                LUCKY_DRAWING_WIN_RATE_TYPE_MAP: s.bN,
                participateTypeOptions: [s.bs.subscriber, s.bs.partCustomer, s.bs.specify, s.bs.anyone].map((e) =>
                    t(
                        {
                            value: e
                        },
                        s.bC[e]
                    )
                ),
                shareChanceTypeOptions: [s.bD.once, s.bD.none].map((e) =>
                    t(
                        {
                            value: e
                        },
                        s.bF[e]
                    )
                ),
                totalWinRateDecimal: '',
                participateUserTimeType: s.bO.week,
                playStyle: s.bA.shaking,
                participateUserType: s.bs.subscriber,
                lotteryName: '',
                expiredAtStr: '',
                shareChanceType: s.bD.none,
                showParticipateTypePanel: false,
                showShareChanceTypePanel: false,
                showDrawPercentTypePanel: false,
                showDrawTypePanel: false,
                molecular: 0,
                denominator: 100,
                winRateType: s.bE.SINGLE,
                drawMethod: 1,
                lotteryWeightedRuleCode: '',
                daysConsumptionAmount: {
                    ruleDayIndex: 3,
                    consumptionAmountYuan: ''
                },
                ruleDayOptions: s.bP,
                ruleDayIndex: 1,
                drawTypeOptions: [
                    {
                        value: 1,
                        label: '实时开奖',
                        desc: '用户抽奖后立即出中奖结果'
                    },
                    {
                        value: 2,
                        label: '非实时开奖',
                        desc: '用户抽奖后获得抽奖码，活动结束后公布中奖的抽奖号码，中奖用户凭抽奖码兑奖'
                    }
                ],
                drawPercentOptions: [
                    {
                        value: s.bE.SINGLE,
                        label: '每个奖品单独设置中奖率',
                        desc: '系统将根据设置的概率自动将奖品分成1-5等奖'
                    },
                    {
                        value: s.bE.EQUAL,
                        label: '所有奖品中奖率相同',
                        desc: '需设置总中奖率'
                    }
                ],
                viewController: {
                    shareChanceType: {
                        visible: true,
                        editable: true,
                        disabledMsg: ''
                    }
                }
            },
            saveLock: false,
            m: {
                handleTypeSelect(t) {
                    var { typePath: s, type: i, index: r, rangeValue: o, rangeId: n, options: l, rangeTypePath: h } = (0, a.g)(t);
                    this.s(Object.assign(e({}, s, i), l && void 0 !== n ? e(e({}, l + '[' + r + '].rangeValue', o), '' + h, n) : {}));
                    if ('participateUserType' === s) {
                        this.Ef('shareChanceType');
                    }
                },
                Ea(e) {
                    var { type: t } = (0, a.g)(e);
                    var s = parseInt(t, 10);
                    this.s({
                        lotteryWeightedRuleCode: s === this.lotteryWeightedRuleCode ? '' : s
                    });
                },
                Eb(e) {
                    var { value: t } = (0, a.g)(e);
                    this.s({
                        'daysConsumptionAmount.ruleDayIndex': t
                    });
                },
                Ec() {
                    if (this.Eg('shareChanceType')) {
                        this.s({
                            showShareChanceTypePanel: true
                        });
                    }
                },
                Ed() {
                    if (this.validate() && !this.saveLock) {
                        this.saveLock = true;
                        this.$showLoading();
                        var e = s.bG.viewToSource(
                            t(
                                {
                                    lotteryId: this.lotteryInfo.lotteryId
                                },
                                this
                            )
                        );
                        this.Ee(e)
                            .then((t) => {
                                e.lotteryId = t;
                                this.t('ruleSetted', {
                                    lotteryInfo: s.bG.sourceToView(e)
                                });
                                this.$hideLoading();
                                this.saveLock = false;
                            })
                            .catch((e) => {
                                this.$hideLoading();
                                this.$showToast({
                                    title: e.errorMsg || '网络繁忙，请稍后重试~'
                                });
                                this.saveLock = false;
                            });
                    }
                },
                validate() {
                    var { playStyle: e, participateUserType: t, expiredAtStr: s, lotteryWeightedRuleCode: i, daysConsumptionAmount: r, lotteryName: o } = this;
                    var n = new a.bN();
                    n.add('required', o, '请输入抽奖名称');
                    n.add('maxLength', o, 17, '抽奖名称不能超过17个字符');
                    this.gl(n, e);
                    this.gm(n, t);
                    this.gn(n, s);
                    n.add('required', 1 !== i || +r.consumptionAmountYuan, '消费金额不可为空');
                    var l = n.validate();
                    if (l) {
                        this.$showToast({
                            title: l
                        });
                    }
                    return !l;
                },
                Ee: (0, a._)(function (e) {
                    return (0, a.f)(
                        this.$baseRequest({
                            url: '/api/ktt_gameplay/lottery/bis/save',
                            $c: true,
                            $s: true,
                            $e: true,
                            data: e
                        }),
                        function (e) {
                            if (!(0, a.k)(e || {}, 'result.lotteryId')) {
                                throw new Error();
                            }
                            return e.result.lotteryId;
                        }
                    );
                }),
                Ef(t) {
                    var a = this.viewController[t];
                    var i = e({}, 'viewController.' + t, a);
                    switch (t) {
                        case 'shareChanceType':
                            var { participateUserType: r } = this;
                            r === s.bs.specify
                                ? ((a.editable = false), (a.disabledMsg = '抽奖资格为指定微信群内成员时，不可设置分享得抽奖次数'), (i.shareChanceType = s.bD.none))
                                : ((a.editable = true), (a.disabledMsg = ''));
                    }
                    this.s(i);
                },
                Eg(e, t) {
                    if (void 0 === t) {
                        t = false;
                    }
                    var a = this.viewController[e];
                    return (
                        !a ||
                        (!t &&
                            a.disabledMsg &&
                            this.$showToast({
                                title: a.disabledMsg
                            }),
                        a.editable)
                    );
                },
                Eh(e) {
                    var { prop: t, noToast: s } = (0, a.g)(e);
                    return this.Eg(t, s);
                },
                Ei() {
                    this.$showModal({
                        content: '最多有多少人次参与抽奖',
                        showCancel: false,
                        confirmText: '知道了',
                        isInPage: true
                    });
                },
                D9(e) {
                    this.handleStandardBlur(e);
                    var { totalWinRateDecimal: t } = this;
                    var a = Math.max(0, +t);
                    var s = 100;
                    if (a > 0) {
                        for (; a < 1; ) {
                            a *= 10;
                            s *= 10;
                        }
                    }
                    this.s({
                        molecular: a,
                        denominator: s
                    });
                },
                Ej(e) {
                    var { onlySpecifyType: t } = this;
                    t
                        ? this.$showToast({
                              title: '其他类型活动只允许生效一个'
                          })
                        : this.setDataBooleanChange(e);
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/luckyDrawSet/d/a.js'
    }
);
require('./packageCenter/pages/luckyDrawSet/d/a.js');
__wxRoute = 'packageCenter/pages/luckyDrawSet/d/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/luckyDrawSet/d/b/a.js';
define(
    'packageCenter/pages/luckyDrawSet/d/b/a.js',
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

        var e = require('../../../../../@babel/runtime/a');
        var a = require('../../../../../c');
        require('../../../../../n/bh/a');
        (0, a.p)({
            b: [a.s],
            p: {
                show: [
                    2,
                    false,
                    function (e) {
                        if (!e) {
                            this.resetData();
                        }
                    }
                ],
                type: [
                    1,
                    null,
                    function () {
                        this.resetData();
                    }
                ],
                options: [4, []],
                title: [0, '']
            },
            d: {
                value: null
            },
            m: {
                handleConfirm() {
                    var { value: e, options: a } = this;
                    var t = a.findIndex((a) => a.value === e);
                    var { range: i, rangeValue: n } = a[t];
                    this.t('confirm', {
                        type: e,
                        index: t,
                        rangeId: i && i[n].id,
                        rangeValue: n
                    });
                    this.hidePanel();
                },
                handleChangeRange(t) {
                    var { index: i, value: n } = (0, a.g)(t);
                    this.s(e({}, 'options[' + i + '].rangeValue', n));
                },
                hidePanel() {
                    this.t('close');
                },
                resetData() {
                    var { type: e } = this;
                    this.s({
                        value: e
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/luckyDrawSet/d/b/a.js'
    }
);
require('./packageCenter/pages/luckyDrawSet/d/b/a.js');
__wxRoute = 'packageCenter/pages/luckyDrawSet/luckyDrawSet';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/luckyDrawSet/luckyDrawSet.js';
define(
    'packageCenter/pages/luckyDrawSet/luckyDrawSet.js',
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
        var r = require('../../c');
        var i = {
            step1: 1,
            step2: 2,
            step3: 3
        };
        (0, e.f_)({
            behaviors: [e.cj],
            pageProperties: r.bJ,
            data: {
                SET_STEP: i,
                stepList: [
                    {
                        step: i.step1,
                        label: '设置规则'
                    },
                    {
                        step: i.step2,
                        label: '设置奖品'
                    },
                    {
                        step: i.step3,
                        label: '效果预览'
                    }
                ],
                freqShowStore: {
                    kttLuckyDrawGuide: false
                },
                activeStep: i.step1,
                isModify: false,
                lotteryInfo: {
                    lotteryId: ''
                },
                prizeList: [],
                onlySpecifyType: false
            },
            methods: {
                onSign() {
                    this.checkFrequencyShow('kttLuckyDrawGuide').then(() => {
                        if (this.freqShowStore.kttLuckyDrawGuide) {
                            this.hideFrequencyShow('kttLuckyDrawGuide');
                            return this.DW();
                        }
                    });
                    (0, e.g2)();
                    var { lottery_id: t, is_modify: r, only_specify_type: i } = this.$query;
                    this.s({
                        'lotteryInfo.lotteryId': t || '',
                        isModify: !!r,
                        onlySpecifyType: !!i
                    });
                    t ? this.DS() : this.initLotteryInfo();
                },
                initLotteryInfo: (0, e._)(function () {
                    var that = this;
                    return (0, e.f)(that.$baseRequest(r.bw).catch(e.e), function (e) {
                        e = e || {};
                        var { lotteryInfoList: i } = e.result || {};
                        var s = (i || []).some((t) => t.participateUserType !== r.bs.specify);
                        that.s({
                            onlySpecifyType: s,
                            lotteryInfo: r.bG.sourceToView({
                                participateUserType: r.bs.specify
                            })
                        });
                    });
                }),
                DW() {
                    (0, e.T)({
                        pageName: 'ktt_lucky_draw_guide',
                        params: {
                            from_draw_set: 1
                        }
                    });
                },
                DX(t) {
                    var { lotteryInfo: r } = (0, e.g)(t);
                    this.s({
                        activeStep: i.step2,
                        lotteryInfo: Object.assign(this.lotteryInfo, r)
                    });
                },
                DY(t) {
                    var { back: r, prizeList: s } = (0, e.g)(t);
                    this.s({
                        activeStep: r ? i.step1 : i.step3,
                        prizeList: s
                    });
                },
                DZ() {
                    this.s({
                        activeStep: i.step2
                    });
                },
                DS: (0, e._)(function () {
                    var that = this;
                    var {
                        lotteryInfo: { lotteryId: s }
                    } = that;
                    return (0, e.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gameplay/lottery/bis/enable_editing',
                                $c: true,
                                $s: true,
                                $e: true,
                                data: {
                                    lotteryId: s
                                }
                            })
                            .catch(
                                (0, e._)(function (t) {
                                    var { errorMsg: r = '' } = t;
                                    return (0, e.f)(
                                        (0, e.aj)({
                                            title: r || '网络异常，请稍后重试'
                                        }),
                                        function () {
                                            (0, e.dy)();
                                        }
                                    );
                                })
                            ),
                        function (e) {
                            if (e && e.result) {
                                var { lotteryInfo: s = {}, lotteryPrizes: o = [] } = e.result;
                                that.s({
                                    lotteryInfo: r.bG.sourceToView(
                                        t(
                                            t({}, s),
                                            {},
                                            {
                                                lotteryName: s.lotteryName || '默认活动名称'
                                            }
                                        )
                                    ),
                                    prizeList: o.map(r.bH.sourceToView)
                                });
                            }
                        }
                    );
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/luckyDrawSet/luckyDrawSet.js'
    }
);
require('./packageCenter/pages/luckyDrawSet/luckyDrawSet.js');
