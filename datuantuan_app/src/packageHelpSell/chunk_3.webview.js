$gwx19_XC_23 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_23 || [];
        function gz$gwx19_XC_23_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_23_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_23_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_23_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'ae0']);
                Z([3, 'oK']);
                Z([[7], [3, 'disabled']]);
                Z([3, 'multiSelector']);
                Z([[7], [3, 'dateTimeArray']]);
                Z([[7], [3, 'dateTimeArrayIndex']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_23_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_23_1;
        }
        function gz$gwx19_XC_23_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_23_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_23_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_23_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '设置帮卖龙虎榜']);
                Z([3, 'e0y']);
                Z([3, 'e0z']);
                Z([3, 'bne']);
                Z([3, 'e00']);
                Z([3, '帮卖龙虎榜']);
                Z([3, 'handleShowIntr']);
                Z([3, 'azm']);
                Z([3, 'handleLookAll']);
                Z([3, 'a42']);
                Z([3, '查看历史龙虎榜']);
                Z([3, 'b9u']);
                Z([3, 'c67']);
                Z([3, '是一种帮卖奖励，可在设定周期内设置帮卖团长的可领取奖励的帮卖金额，从而激励帮卖团长更积极帮卖']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isModify']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isGroupLhb']]
                    ]
                ]);
                Z([3, 'buj q_ aiy']);
                Z([3, 'a5d']);
                Z([3, '设置龙虎榜类型']);
                Z([3, 'buj q_ d55']);
                Z([3, 'handleChangeType']);
                Z([
                    a,
                    [3, 'buj q_ '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'lhbType']],
                            [[6], [[7], [3, 'LHB_TYPE']], [3, 'ALL']]
                        ],
                        [1, 'cmm'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'LHB_TYPE']], [3, 'ALL']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'lhbType']],
                    [[6], [[7], [3, 'LHB_TYPE']], [3, 'ALL']]
                ]);
                Z([3, 'em1']);
                Z([3, '周期通用']);
                Z(z[20]);
                Z([
                    a,
                    [3, 'buj q_ e0x '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'lhbType']],
                            [[6], [[7], [3, 'LHB_TYPE']], [3, 'SINGLE']]
                        ],
                        [1, 'cmm'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'LHB_TYPE']], [3, 'SINGLE']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'lhbType']],
                    [[6], [[7], [3, 'LHB_TYPE']], [3, 'SINGLE']]
                ]);
                Z(z[24]);
                Z([3, '单个团购']);
                Z([3, 'af-']);
                Z([3, 'de0']);
                Z([3, '设置奖励规则']);
                Z([
                    [2, '||'],
                    [[7], [3, 'isGroupLhb']],
                    [
                        [2, '==='],
                        [[7], [3, 'lhbType']],
                        [[6], [[7], [3, 'LHB_TYPE']], [3, 'SINGLE']]
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'isModify']]
                        ],
                        [[7], [3, 'canChooseActivity']]
                    ],
                    [1, 'handleChangeActivity'],
                    [1, '']
                ]);
                Z([3, 'aga']);
                Z([3, 'dxh']);
                Z([3, '生效团购']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'isModify']]
                        ],
                        [[7], [3, 'canChooseActivity']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'groupTitle']]
                    ]
                ]);
                Z([3, 'buj q_']);
                Z([3, '去选择']);
                Z(z[12]);
                Z(z[41]);
                Z([3, 'aiz']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[7], [3, 'groupTitle']],
                        [1, '暂未设置团购标题']
                    ]
                ]);
                Z(z[12]);
                Z([3, 'aga e01']);
                Z(z[38]);
                Z([3, '统计时间']);
                Z([3, 'handleExplainTime']);
                Z([3, 'cqr']);
                Z([3, 'bzx']);
                Z([3, 'dp']);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'REWARD_STATUS']], [3, 'start']]
                ]);
                Z([3, 'handleChangeTime']);
                Z([3, 'cus']);
                Z([3, 'color: #ff6722']);
                Z([a, [[7], [3, 'startTimeStr']]]);
                Z([3, 'changeStartTime']);
                Z([[7], [3, 'startTimeStr']]);
                Z(z[57]);
                Z([
                    a,
                    [3, 'color: '],
                    [
                        [2, '?:'],
                        [[7], [3, 'startTimeStr']],
                        [1, '#ff6722'],
                        [1, '#9c9c9c']
                    ]
                ]);
                Z([
                    a,
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'startTimeStr']],
                        [[7], [3, 'startTimeStr']],
                        [1, '开始时间']
                    ],
                    [3, ' ']
                ]);
                Z(z[12]);
                Z(z[54]);
                Z(z[55]);
                Z(z[56]);
                Z(z[57]);
                Z(z[58]);
                Z([a, [[7], [3, 'endTimeStr']]]);
                Z([3, 'changeEndTime']);
                Z([[7], [3, 'endTimeStr']]);
                Z(z[57]);
                Z([
                    a,
                    z[63][1],
                    [
                        [2, '?:'],
                        [[7], [3, 'endTimeStr']],
                        [1, '#ff6722'],
                        [1, '#9c9c9c']
                    ]
                ]);
                Z([
                    a,
                    z[64][1],
                    [
                        [2, '?:'],
                        [[7], [3, 'endTimeStr']],
                        [[7], [3, 'endTimeStr']],
                        [1, '结束时间']
                    ],
                    z[64][1]
                ]);
                Z(z[12]);
                Z(z[37]);
                Z(z[38]);
                Z([3, '奖励设置']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[7], [3, 'isGroupLhb']],
                        [
                            [2, '!'],
                            [[7], [3, 'isModify']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isAmountReward']]
                    ]
                ]);
                Z([3, 'changeRewardType']);
                Z([
                    a,
                    [3, 'b0c '],
                    [
                        [2, '?:'],
                        [
                            [2, '!'],
                            [[7], [3, 'isAmountReward']]
                        ],
                        [1, 'gv'],
                        [1, '']
                    ]
                ]);
                Z([1, false]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isAmountReward']]
                ]);
                Z([3, '其他奖励']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[7], [3, 'isGroupLhb']],
                        [
                            [2, '!'],
                            [[7], [3, 'isModify']]
                        ]
                    ],
                    [
                        [2, '&&'],
                        [[7], [3, 'isModify']],
                        [[7], [3, 'isAmountReward']]
                    ]
                ]);
                Z(z[82]);
                Z([
                    a,
                    z[83][1],
                    [
                        [2, '?:'],
                        [[7], [3, 'isAmountReward']],
                        [1, 'gv'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'isAmountReward']]);
                Z([3, '金额']);
                Z([3, 'e04']);
                Z([3, 'els']);
                Z([3, 'e05']);
                Z([3, 'er8']);
                Z([3, '在统计时间内帮卖金额']);
                Z([[7], [3, 'rewardList']]);
                Z([3, 'index']);
                Z([3, 'esp']);
                Z([3, 'dh']);
                Z([3, '满']);
                Z([3, 'handleAmountBlur']);
                Z([3, 'handleAmount']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'ladderAmount']]);
                Z([3, 'input']);
                Z([3, 'ash']);
                Z([3, '请输入']);
                Z([3, 'color: #9c9c9c']);
                Z([3, 'typing']);
                Z([3, 'digit']);
                Z([3, '元']);
                Z([3, 'dh e06']);
                Z([3, '得']);
                Z(z[90]);
                Z([3, 'handleRewardBlur']);
                Z([3, 'handleReward']);
                Z(z[104]);
                Z([[6], [[7], [3, 'item']], [3, 'rewardAmount']]);
                Z(z[106]);
                Z([3, 'ash e07']);
                Z([3, '请输入金额']);
                Z(z[109]);
                Z(z[110]);
                Z(z[111]);
                Z(z[112]);
                Z(z[116]);
                Z(z[117]);
                Z(z[104]);
                Z([[6], [[7], [3, 'item']], [3, 'ladderAward']]);
                Z(z[106]);
                Z(z[121]);
                Z([3, '请输入奖品名称']);
                Z(z[109]);
                Z(z[110]);
                Z([3, 'text']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'rewardList']], [3, 'length']],
                        [
                            [2, '+'],
                            [[7], [3, 'index']],
                            [1, 1]
                        ]
                    ],
                    [
                        [2, '!=='],
                        [[7], [3, 'index']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'handleDelete']);
                Z([3, 'e08']);
                Z(z[104]);
                Z([3, 'bq']);
                Z([
                    [2, '<'],
                    [[6], [[7], [3, 'rewardList']], [3, 'length']],
                    [[7], [3, 'MAX_SIZE']]
                ]);
                Z([3, 'handleAdd']);
                Z([3, 'akt']);
                Z([3, 'ax3']);
                Z([3, '添加阶梯奖励']);
                Z([3, 'gn']);
                Z(z[85]);
                Z([3, '阶梯式奖励请按照金额由少到多、奖励由小到大进行设置']);
                Z([3, '我们支持了批量发放金额奖励功能，开奖后将会以站内信形式通知您，您可在帮卖龙虎榜详情中完成批量奖励支付，帮卖团长获奖后在余额内提现将收取千六手续费']);
                Z(z[37]);
                Z(z[38]);
                Z([3, '领奖微信']);
                Z([3, 'handleWxTips']);
                Z(z[8]);
                Z([3, 'changeWxValue']);
                Z(z[156]);
                Z([3, '40']);
                Z([[7], [3, 'ownerWxAccount']]);
                Z(z[106]);
                Z([3, 'e03']);
                Z([3, '请输入微信号或同号手机']);
                Z(z[109]);
                Z(z[110]);
                Z(z[37]);
                Z(z[38]);
                Z([3, '备注信息']);
                Z([3, 'handleStandardBlur']);
                Z([3, 'L']);
                Z(z[158]);
                Z(z[158]);
                Z([3, 'remark']);
                Z([[7], [3, 'remark']]);
                Z(z[106]);
                Z(z[161]);
                Z([3, '请输入所需填写信息']);
                Z(z[109]);
                Z(z[110]);
                Z(z[37]);
                Z([3, 'height: 164rpx']);
                Z(z[38]);
                Z([3, '微信二维码']);
                Z([[7], [3, 'antiOptions']]);
                Z([3, 'handleClearQrCode']);
                Z([3, 'handleImgChange']);
                Z([[7], [3, 'editInfo']]);
                Z([1, 116]);
                Z(z[187]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isGroupLhb']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'lhbType']],
                        [[6], [[7], [3, 'LHB_TYPE']], [3, 'ALL']]
                    ]
                ]);
                Z([3, 'handleChoose']);
                Z([3, 'aga e02']);
                Z(z[38]);
                Z([3, '不参与的团']);
                Z([[6], [[7], [3, 'prohibitActNoList']], [3, 'length']]);
                Z([3, 'ebv']);
                Z([a, [3, '已设置'], [[6], [[7], [3, 'prohibitActNoList']], [3, 'length']], [3, '个']]);
                Z(z[195]);
                Z([3, '去设置']);
                Z(z[12]);
                Z([3, 'aya']);
                Z([3, 'handleNext']);
                Z([3, 'btn']);
                Z([3, '下一步']);
                Z([[7], [3, 'showLhbPanel']]);
                Z(z[7]);
                Z(z[7]);
                Z(z[35]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showTimeModal']]);
                Z(z[51]);
                Z([3, '知道了']);
                Z([3, 'lt']);
                Z([3, '统计时间说明']);
                Z([3, 'e09']);
                Z([3, '开始时间: 你选择当天的0点(如: 10月1日开始，则为10月1日 0:00:00）']);
                Z([3, 'bl_']);
                Z([3, '结束时间: 你选择当天的23:39:59(如10月31日结束，则为10月31日23:59:59)']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_23_2);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_23_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_23 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_23 = true;
        var x = ['./packageHelpSell/$/cp.wxml', './packageHelpSell/pages/setHelpSellReward/setHelpSellReward.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_23_1();
            var c1XB = _n('v');
            var o2XB = _mz(z, 'picker', ['bindchange', 0, 'bindcolumnchange', 1, 'disabled', 1, 'mode', 2, 'range', 3, 'value', 4], [], e, s, gg);
            var l3XB = _n('slot');
            _(o2XB, l3XB);
            _(c1XB, o2XB);
            _(r, c1XB);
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
            var z = gz$gwx19_XC_23_2();
            var t5XB = _n('r');
            _rz(z, t5XB, 'style', 0, e, s, gg);
            var o8XB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(t5XB, o8XB);
            var x9XB = _n('v');
            _rz(z, x9XB, 'class', 2, e, s, gg);
            var cBYB = _n('v');
            _rz(z, cBYB, 'class', 3, e, s, gg);
            var hCYB = _n('v');
            _rz(z, hCYB, 'class', 4, e, s, gg);
            var oDYB = _n('v');
            _rz(z, oDYB, 'class', 5, e, s, gg);
            var cEYB = _n('text');
            var oFYB = _oz(z, 6, e, s, gg);
            _(cEYB, oFYB);
            _(oDYB, cEYB);
            var lGYB = _mz(z, 'v', ['bindtap', 7, 'class', 1], [], e, s, gg);
            _(oDYB, lGYB);
            _(hCYB, oDYB);
            var aHYB = _mz(z, 'v', ['bindtap', 9, 'class', 1], [], e, s, gg);
            var tIYB = _n('text');
            var eJYB = _oz(z, 11, e, s, gg);
            _(tIYB, eJYB);
            _(aHYB, tIYB);
            var bKYB = _n('v');
            _rz(z, bKYB, 'class', 12, e, s, gg);
            _(aHYB, bKYB);
            _(hCYB, aHYB);
            _(cBYB, hCYB);
            var oLYB = _n('v');
            _rz(z, oLYB, 'class', 13, e, s, gg);
            var xMYB = _oz(z, 14, e, s, gg);
            _(oLYB, xMYB);
            _(cBYB, oLYB);
            _(x9XB, cBYB);
            var o0XB = _v();
            _(x9XB, o0XB);
            if (_oz(z, 15, e, s, gg)) {
                o0XB.wxVkey = 1;
                var oNYB = _n('v');
                _rz(z, oNYB, 'class', 16, e, s, gg);
                var fOYB = _n('v');
                _rz(z, fOYB, 'class', 17, e, s, gg);
                var cPYB = _oz(z, 18, e, s, gg);
                _(fOYB, cPYB);
                _(oNYB, fOYB);
                var hQYB = _n('v');
                _rz(z, hQYB, 'class', 19, e, s, gg);
                var oRYB = _mz(z, 'v', ['bindtap', 20, 'class', 1, 'data-type', 2], [], e, s, gg);
                var cSYB = _n('m');
                _rz(z, cSYB, 'select', 23, e, s, gg);
                _(oRYB, cSYB);
                var oTYB = _n('v');
                _rz(z, oTYB, 'class', 24, e, s, gg);
                var lUYB = _oz(z, 25, e, s, gg);
                _(oTYB, lUYB);
                _(oRYB, oTYB);
                _(hQYB, oRYB);
                var aVYB = _mz(z, 'v', ['bindtap', 26, 'class', 1, 'data-type', 2], [], e, s, gg);
                var tWYB = _n('m');
                _rz(z, tWYB, 'select', 29, e, s, gg);
                _(aVYB, tWYB);
                var eXYB = _n('v');
                _rz(z, eXYB, 'class', 30, e, s, gg);
                var bYYB = _oz(z, 31, e, s, gg);
                _(eXYB, bYYB);
                _(aVYB, eXYB);
                _(hQYB, aVYB);
                _(oNYB, hQYB);
                _(o0XB, oNYB);
            }
            var oZYB = _n('v');
            _rz(z, oZYB, 'class', 32, e, s, gg);
            var o2YB = _n('v');
            _rz(z, o2YB, 'class', 33, e, s, gg);
            var f3YB = _oz(z, 34, e, s, gg);
            _(o2YB, f3YB);
            _(oZYB, o2YB);
            var x1YB = _v();
            _(oZYB, x1YB);
            if (_oz(z, 35, e, s, gg)) {
                x1YB.wxVkey = 1;
                var c4YB = _mz(z, 'v', ['bindtap', 36, 'class', 1], [], e, s, gg);
                var o6YB = _n('v');
                _rz(z, o6YB, 'class', 38, e, s, gg);
                var c7YB = _oz(z, 39, e, s, gg);
                _(o6YB, c7YB);
                _(c4YB, o6YB);
                var h5YB = _v();
                _(c4YB, h5YB);
                if (_oz(z, 40, e, s, gg)) {
                    h5YB.wxVkey = 1;
                    var o8YB = _n('v');
                    _rz(z, o8YB, 'class', 41, e, s, gg);
                    var l9YB = _oz(z, 42, e, s, gg);
                    _(o8YB, l9YB);
                    var a0YB = _n('v');
                    _rz(z, a0YB, 'class', 43, e, s, gg);
                    _(o8YB, a0YB);
                    _(h5YB, o8YB);
                } else {
                    h5YB.wxVkey = 2;
                    var tAZB = _n('v');
                    _rz(z, tAZB, 'class', 44, e, s, gg);
                    var eBZB = _n('v');
                    _rz(z, eBZB, 'class', 45, e, s, gg);
                    var bCZB = _oz(z, 46, e, s, gg);
                    _(eBZB, bCZB);
                    _(tAZB, eBZB);
                    var oDZB = _n('v');
                    _rz(z, oDZB, 'class', 47, e, s, gg);
                    _(tAZB, oDZB);
                    _(h5YB, tAZB);
                }
                h5YB.wxXCkey = 1;
                _(x1YB, c4YB);
            }
            var xEZB = _n('v');
            _rz(z, xEZB, 'class', 48, e, s, gg);
            var oFZB = _n('v');
            _rz(z, oFZB, 'class', 49, e, s, gg);
            var fGZB = _oz(z, 50, e, s, gg);
            _(oFZB, fGZB);
            var cHZB = _mz(z, 'v', ['bindtap', 51, 'class', 1], [], e, s, gg);
            _(oFZB, cHZB);
            _(xEZB, oFZB);
            var hIZB = _n('v');
            _rz(z, hIZB, 'class', 53, e, s, gg);
            var oJZB = _n('v');
            _rz(z, oJZB, 'class', 54, e, s, gg);
            var cKZB = _v();
            _(oJZB, cKZB);
            if (_oz(z, 55, e, s, gg)) {
                cKZB.wxVkey = 1;
                var oLZB = _mz(z, 'v', ['bindtap', 56, 'class', 1, 'style', 2], [], e, s, gg);
                var lMZB = _oz(z, 59, e, s, gg);
                _(oLZB, lMZB);
                _(cKZB, oLZB);
            } else {
                cKZB.wxVkey = 2;
                var aNZB = _mz(z, 'cb', ['bind:change', 60, 'value', 1], [], e, s, gg);
                var tOZB = _mz(z, 'v', ['class', 62, 'style', 1], [], e, s, gg);
                var ePZB = _oz(z, 64, e, s, gg);
                _(tOZB, ePZB);
                _(aNZB, tOZB);
                _(cKZB, aNZB);
            }
            var bQZB = _n('v');
            _rz(z, bQZB, 'class', 65, e, s, gg);
            _(oJZB, bQZB);
            cKZB.wxXCkey = 1;
            cKZB.wxXCkey = 3;
            _(hIZB, oJZB);
            var oRZB = _n('v');
            _rz(z, oRZB, 'class', 66, e, s, gg);
            var xSZB = _v();
            _(oRZB, xSZB);
            if (_oz(z, 67, e, s, gg)) {
                xSZB.wxVkey = 1;
                var oTZB = _mz(z, 'v', ['bindtap', 68, 'class', 1, 'style', 2], [], e, s, gg);
                var fUZB = _oz(z, 71, e, s, gg);
                _(oTZB, fUZB);
                _(xSZB, oTZB);
            } else {
                xSZB.wxVkey = 2;
                var cVZB = _mz(z, 'cb', ['bind:change', 72, 'value', 1], [], e, s, gg);
                var hWZB = _mz(z, 'v', ['class', 74, 'style', 1], [], e, s, gg);
                var oXZB = _oz(z, 76, e, s, gg);
                _(hWZB, oXZB);
                _(cVZB, hWZB);
                _(xSZB, cVZB);
            }
            var cYZB = _n('v');
            _rz(z, cYZB, 'class', 77, e, s, gg);
            _(oRZB, cYZB);
            xSZB.wxXCkey = 1;
            xSZB.wxXCkey = 3;
            _(hIZB, oRZB);
            _(xEZB, hIZB);
            _(oZYB, xEZB);
            var oZZB = _n('v');
            _rz(z, oZZB, 'class', 78, e, s, gg);
            var t3ZB = _n('v');
            _rz(z, t3ZB, 'class', 79, e, s, gg);
            var e4ZB = _oz(z, 80, e, s, gg);
            _(t3ZB, e4ZB);
            _(oZZB, t3ZB);
            var l1ZB = _v();
            _(oZZB, l1ZB);
            if (_oz(z, 81, e, s, gg)) {
                l1ZB.wxVkey = 1;
                var b5ZB = _mz(z, 'v', ['bindtap', 82, 'class', 1, 'data-type', 2], [], e, s, gg);
                var o6ZB = _n('m');
                _rz(z, o6ZB, 'select', 85, e, s, gg);
                _(b5ZB, o6ZB);
                var x7ZB = _n('text');
                var o8ZB = _oz(z, 86, e, s, gg);
                _(x7ZB, o8ZB);
                _(b5ZB, x7ZB);
                _(l1ZB, b5ZB);
            }
            var a2ZB = _v();
            _(oZZB, a2ZB);
            if (_oz(z, 87, e, s, gg)) {
                a2ZB.wxVkey = 1;
                var f9ZB = _mz(z, 'v', ['data-type', -1, 'bindtap', 88, 'class', 1], [], e, s, gg);
                var c0ZB = _n('m');
                _rz(z, c0ZB, 'select', 90, e, s, gg);
                _(f9ZB, c0ZB);
                var hA1B = _n('text');
                var oB1B = _oz(z, 91, e, s, gg);
                _(hA1B, oB1B);
                _(f9ZB, hA1B);
                _(a2ZB, f9ZB);
            }
            l1ZB.wxXCkey = 1;
            l1ZB.wxXCkey = 3;
            a2ZB.wxXCkey = 1;
            a2ZB.wxXCkey = 3;
            _(oZYB, oZZB);
            var cC1B = _n('v');
            _rz(z, cC1B, 'class', 92, e, s, gg);
            var oD1B = _n('v');
            _rz(z, oD1B, 'class', 93, e, s, gg);
            var lE1B = _n('v');
            _rz(z, lE1B, 'class', 94, e, s, gg);
            var tG1B = _n('v');
            _rz(z, tG1B, 'class', 95, e, s, gg);
            var eH1B = _oz(z, 96, e, s, gg);
            _(tG1B, eH1B);
            _(lE1B, tG1B);
            var bI1B = _v();
            _(lE1B, bI1B);
            var oJ1B = function (oL1B, xK1B, fM1B, gg) {
                var hO1B = _n('v');
                _rz(z, hO1B, 'class', 99, oL1B, xK1B, gg);
                var cQ1B = _n('v');
                _rz(z, cQ1B, 'class', 100, oL1B, xK1B, gg);
                var oR1B = _n('text');
                var lS1B = _oz(z, 101, oL1B, xK1B, gg);
                _(oR1B, lS1B);
                _(cQ1B, oR1B);
                var aT1B = _mz(
                    z,
                    'f3',
                    [
                        'focus',
                        -1,
                        'bindblur',
                        102,
                        'bindinput',
                        1,
                        'data-index',
                        2,
                        'initValue',
                        3,
                        'inputType',
                        4,
                        'inputareaClass',
                        5,
                        'placeholder',
                        6,
                        'placeholderStyle',
                        7,
                        'switchType',
                        8,
                        'type',
                        9
                    ],
                    [],
                    oL1B,
                    xK1B,
                    gg
                );
                _(cQ1B, aT1B);
                var tU1B = _n('text');
                var eV1B = _oz(z, 112, oL1B, xK1B, gg);
                _(tU1B, eV1B);
                _(cQ1B, tU1B);
                _(hO1B, cQ1B);
                var bW1B = _n('v');
                _rz(z, bW1B, 'class', 113, oL1B, xK1B, gg);
                var xY1B = _n('text');
                var oZ1B = _oz(z, 114, oL1B, xK1B, gg);
                _(xY1B, oZ1B);
                _(bW1B, xY1B);
                var oX1B = _v();
                _(bW1B, oX1B);
                if (_oz(z, 115, oL1B, xK1B, gg)) {
                    oX1B.wxVkey = 1;
                    var f11B = _mz(
                        z,
                        'f3',
                        [
                            'focus',
                            -1,
                            'bindblur',
                            116,
                            'bindinput',
                            1,
                            'data-index',
                            2,
                            'initValue',
                            3,
                            'inputType',
                            4,
                            'inputareaClass',
                            5,
                            'placeholder',
                            6,
                            'placeholderStyle',
                            7,
                            'switchType',
                            8,
                            'type',
                            9
                        ],
                        [],
                        oL1B,
                        xK1B,
                        gg
                    );
                    _(oX1B, f11B);
                    var c21B = _n('text');
                    var h31B = _oz(z, 126, oL1B, xK1B, gg);
                    _(c21B, h31B);
                    _(oX1B, c21B);
                } else {
                    oX1B.wxVkey = 2;
                    var o41B = _mz(
                        z,
                        'f3',
                        [
                            'focus',
                            -1,
                            'bindblur',
                            127,
                            'bindinput',
                            1,
                            'data-index',
                            2,
                            'initValue',
                            3,
                            'inputType',
                            4,
                            'inputareaClass',
                            5,
                            'placeholder',
                            6,
                            'placeholderStyle',
                            7,
                            'switchType',
                            8,
                            'type',
                            9
                        ],
                        [],
                        oL1B,
                        xK1B,
                        gg
                    );
                    _(oX1B, o41B);
                }
                oX1B.wxXCkey = 1;
                oX1B.wxXCkey = 3;
                oX1B.wxXCkey = 3;
                _(hO1B, bW1B);
                var oP1B = _v();
                _(hO1B, oP1B);
                if (_oz(z, 137, oL1B, xK1B, gg)) {
                    oP1B.wxVkey = 1;
                    var c51B = _mz(z, 'v', ['bindtap', 138, 'class', 1, 'data-index', 2], [], oL1B, xK1B, gg);
                    var o61B = _n('v');
                    _rz(z, o61B, 'class', 141, oL1B, xK1B, gg);
                    _(c51B, o61B);
                    _(oP1B, c51B);
                }
                oP1B.wxXCkey = 1;
                _(fM1B, hO1B);
                return fM1B;
            };
            bI1B.wxXCkey = 4;
            _2z(z, 97, oJ1B, e, s, gg, bI1B, 'item', 'index', 'index');
            var aF1B = _v();
            _(lE1B, aF1B);
            if (_oz(z, 142, e, s, gg)) {
                aF1B.wxVkey = 1;
                var l71B = _mz(z, 'v', ['bindtap', 143, 'class', 1], [], e, s, gg);
                var a81B = _n('v');
                _rz(z, a81B, 'class', 145, e, s, gg);
                _(l71B, a81B);
                var t91B = _n('v');
                var e01B = _oz(z, 146, e, s, gg);
                _(t91B, e01B);
                _(l71B, t91B);
                _(aF1B, l71B);
            }
            aF1B.wxXCkey = 1;
            _(oD1B, lE1B);
            var bA2B = _n('v');
            _rz(z, bA2B, 'class', 147, e, s, gg);
            var oB2B = _v();
            _(bA2B, oB2B);
            if (_oz(z, 148, e, s, gg)) {
                oB2B.wxVkey = 1;
                var xC2B = _oz(z, 149, e, s, gg);
                _(oB2B, xC2B);
            } else {
                oB2B.wxVkey = 2;
                var oD2B = _oz(z, 150, e, s, gg);
                _(oB2B, oD2B);
            }
            oB2B.wxXCkey = 1;
            _(oD1B, bA2B);
            _(cC1B, oD1B);
            _(oZYB, cC1B);
            var fE2B = _n('v');
            _rz(z, fE2B, 'class', 151, e, s, gg);
            var cF2B = _n('v');
            _rz(z, cF2B, 'class', 152, e, s, gg);
            var hG2B = _n('v');
            var oH2B = _oz(z, 153, e, s, gg);
            _(hG2B, oH2B);
            _(cF2B, hG2B);
            var cI2B = _mz(z, 'v', ['bindtap', 154, 'class', 1], [], e, s, gg);
            _(cF2B, cI2B);
            _(fE2B, cF2B);
            var oJ2B = _mz(
                z,
                'f3',
                [
                    'focus',
                    -1,
                    'bindblur',
                    156,
                    'bindinput',
                    1,
                    'cursorSpacing',
                    2,
                    'initValue',
                    3,
                    'inputType',
                    4,
                    'inputareaClass',
                    5,
                    'placeholder',
                    6,
                    'placeholderStyle',
                    7,
                    'switchType',
                    8
                ],
                [],
                e,
                s,
                gg
            );
            _(fE2B, oJ2B);
            _(oZYB, fE2B);
            var lK2B = _n('v');
            _rz(z, lK2B, 'class', 165, e, s, gg);
            var aL2B = _n('v');
            _rz(z, aL2B, 'class', 166, e, s, gg);
            var tM2B = _n('v');
            var eN2B = _oz(z, 167, e, s, gg);
            _(tM2B, eN2B);
            _(aL2B, tM2B);
            _(lK2B, aL2B);
            var bO2B = _mz(
                z,
                'f3',
                [
                    'focus',
                    -1,
                    'bindblur',
                    168,
                    'bindinput',
                    1,
                    'cursorSpacing',
                    2,
                    'data-maxlength',
                    3,
                    'data-path',
                    4,
                    'initValue',
                    5,
                    'inputType',
                    6,
                    'inputareaClass',
                    7,
                    'placeholder',
                    8,
                    'placeholderStyle',
                    9,
                    'switchType',
                    10
                ],
                [],
                e,
                s,
                gg
            );
            _(lK2B, bO2B);
            _(oZYB, lK2B);
            var oP2B = _mz(z, 'v', ['class', 179, 'style', 1], [], e, s, gg);
            var xQ2B = _n('v');
            _rz(z, xQ2B, 'class', 181, e, s, gg);
            var oR2B = _n('v');
            var fS2B = _oz(z, 182, e, s, gg);
            _(oR2B, fS2B);
            _(xQ2B, oR2B);
            _(oP2B, xQ2B);
            var cT2B = _mz(z, 'cr', ['anti', -1, 'antiOptions', 183, 'bind:deleteGallery', 1, 'bind:onImgChange', 2, 'data', 3, 'itemHeight', 4, 'itemWidth', 5], [], e, s, gg);
            _(oP2B, cT2B);
            _(oZYB, oP2B);
            x1YB.wxXCkey = 1;
            _(x9XB, oZYB);
            var fAYB = _v();
            _(x9XB, fAYB);
            if (_oz(z, 189, e, s, gg)) {
                fAYB.wxVkey = 1;
                var hU2B = _mz(z, 'v', ['bindtap', 190, 'class', 1], [], e, s, gg);
                var cW2B = _n('v');
                _rz(z, cW2B, 'class', 192, e, s, gg);
                var oX2B = _oz(z, 193, e, s, gg);
                _(cW2B, oX2B);
                _(hU2B, cW2B);
                var oV2B = _v();
                _(hU2B, oV2B);
                if (_oz(z, 194, e, s, gg)) {
                    oV2B.wxVkey = 1;
                    var lY2B = _n('v');
                    _rz(z, lY2B, 'class', 195, e, s, gg);
                    var aZ2B = _oz(z, 196, e, s, gg);
                    _(lY2B, aZ2B);
                    _(oV2B, lY2B);
                } else {
                    oV2B.wxVkey = 2;
                    var t12B = _n('v');
                    _rz(z, t12B, 'class', 197, e, s, gg);
                    var e22B = _oz(z, 198, e, s, gg);
                    _(t12B, e22B);
                    _(oV2B, t12B);
                }
                var b32B = _n('v');
                _rz(z, b32B, 'class', 199, e, s, gg);
                _(hU2B, b32B);
                oV2B.wxXCkey = 1;
                _(fAYB, hU2B);
            }
            var o42B = _n('t');
            _(x9XB, o42B);
            var x52B = _n('v');
            _rz(z, x52B, 'class', 200, e, s, gg);
            var o62B = _mz(z, 'v', ['bindtap', 201, 'class', 1], [], e, s, gg);
            var f72B = _oz(z, 203, e, s, gg);
            _(o62B, f72B);
            _(x52B, o62B);
            var c82B = _n('t');
            _(x52B, c82B);
            _(x9XB, x52B);
            o0XB.wxXCkey = 1;
            o0XB.wxXCkey = 3;
            fAYB.wxXCkey = 1;
            _(t5XB, x9XB);
            var e6XB = _v();
            _(t5XB, e6XB);
            if (_oz(z, 204, e, s, gg)) {
                e6XB.wxVkey = 1;
                var h92B = _mz(z, 'od', ['bind:close', 205, 'bind:handleSetLhb', 1, 'isGroupLhb', 2], [], e, s, gg);
                _(e6XB, h92B);
            }
            var o02B = _n('an');
            _rz(z, o02B, 'id', 208, e, s, gg);
            _(t5XB, o02B);
            var b7XB = _v();
            _(t5XB, b7XB);
            if (_oz(z, 209, e, s, gg)) {
                b7XB.wxVkey = 1;
                var cA3B = _mz(z, 'i', ['customWXContentSlot', -1, 'overDialog', -1, 'bindconfirm', 210, 'confirmText', 1, 'contentClass', 2, 'title', 3], [], e, s, gg);
                var oB3B = _n('v');
                _rz(z, oB3B, 'class', 214, e, s, gg);
                var lC3B = _n('v');
                var aD3B = _oz(z, 215, e, s, gg);
                _(lC3B, aD3B);
                _(oB3B, lC3B);
                var tE3B = _n('v');
                _rz(z, tE3B, 'class', 216, e, s, gg);
                var eF3B = _oz(z, 217, e, s, gg);
                _(tE3B, eF3B);
                _(oB3B, tE3B);
                _(cA3B, oB3B);
                _(b7XB, cA3B);
            }
            e6XB.wxXCkey = 1;
            e6XB.wxXCkey = 3;
            b7XB.wxXCkey = 1;
            b7XB.wxXCkey = 3;
            _(r, t5XB);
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
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx19_XC_23';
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
    $gwx19_XC_23();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/$/cp.wxml'] = [$gwx19_XC_23, './packageHelpSell/$/cp.wxml'];
} else {
    __wxAppCode__['packageHelpSell/$/cp.wxml'] = $gwx19_XC_23('./packageHelpSell/$/cp.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/setHelpSellReward/setHelpSellReward.wxml'] = [$gwx19_XC_23, './packageHelpSell/pages/setHelpSellReward/setHelpSellReward.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/setHelpSellReward/setHelpSellReward.wxml'] = $gwx19_XC_23('./packageHelpSell/pages/setHelpSellReward/setHelpSellReward.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/$/cp.wxss'] = setCssToHead([], undefined, {
        path: './packageHelpSell/$/cp.wxss'
    });
    __wxAppCode__['packageHelpSell/pages/setHelpSellReward/setHelpSellReward.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'buj{display:flex}\n.',
            [1],
            'q_{align-items:center;justify-content:space-between}\n.',
            [1],
            'aiy{background-color:#fff;color:#151516;line-height:1;margin-top:',
            [0, 24],
            ';padding:',
            [0, 40],
            ' ',
            [0, 32],
            ' ',
            [0, 40],
            ' ',
            [0, 30],
            '}\n.',
            [1],
            'a5d{font-weight:700}\n.',
            [1],
            'em1{margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'e0x{margin-left:',
            [0, 48],
            '}\n.',
            [1],
            'd55{font-size:',
            [0, 28],
            '}\n.',
            [1],
            'cmm{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'e0y{padding-bottom:',
            [0, 162],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'azm{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/7b2d.png.slim.png");height:',
            [0, 28],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'azm,.',
            [1],
            'e0y .',
            [1],
            'b9u{background-position:50%;background-repeat:no-repeat;background-size:contain;margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'b9u{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/da49.png.slim.png");height:',
            [0, 48],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e0z{background:#fff;padding:',
            [0, 32],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e0z .',
            [1],
            'bne{align-items:center;display:flex;justify-content:space-between}\n.',
            [1],
            'e0y .',
            [1],
            'e0z .',
            [1],
            'bne .',
            [1],
            'e00{align-items:center;color:#151516;display:flex;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'e0y .',
            [1],
            'e0z .',
            [1],
            'bne .',
            [1],
            'a42{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e0z .',
            [1],
            'c67{color:#151516;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'af-{background:#fff;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'de0{line-height:1;padding:',
            [0, 36],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'de0,.',
            [1],
            'e0y .',
            [1],
            'dxh{color:#151516;font-size:',
            [0, 32],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'dxh{align-items:center;display:flex;flex-grow:1}\n.',
            [1],
            'e0y .',
            [1],
            'dxh .',
            [1],
            'cqr{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/e7bc.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';margin-left:',
            [0, 2],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'aga{align-items:center;border-top:1px solid rgba(0,0,0,.03);color:#9c9c9c;display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 96],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'aga.',
            [1],
            'e01{height:',
            [0, 128],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'aga.',
            [1],
            'e02{background:#fff;border-top:none;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'aga .',
            [1],
            'bzx{color:#9c9c9c}\n.',
            [1],
            'e0y .',
            [1],
            'aga .',
            [1],
            'bzx .',
            [1],
            'dp{align-items:center;display:flex;justify-content:flex-end}\n.',
            [1],
            'e0y .',
            [1],
            'aga .',
            [1],
            'bzx .',
            [1],
            'dp.',
            [1],
            'b9u{margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'aga .',
            [1],
            'bzx .',
            [1],
            'cus{font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'e0y .',
            [1],
            'aga .',
            [1],
            'e03{color:#151516;height:',
            [0, 96],
            ';line-height:',
            [0, 96],
            ';overflow:hidden;text-align:right;white-space:nowrap;width:',
            [0, 400],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'aga .',
            [1],
            'ebv{color:#9c9c9c;flex-grow:1;font-size:',
            [0, 30],
            ';line-height:1;text-align:right}\n.',
            [1],
            'e0y .',
            [1],
            'aga .',
            [1],
            'aiz{color:#58595b;font-size:',
            [0, 30],
            ';line-height:1;max-width:',
            [0, 450],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'e0y .',
            [1],
            'aga .',
            [1],
            'b0c{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 28],
            ';line-height:1}\n.',
            [1],
            'e0y .',
            [1],
            'aga .',
            [1],
            'b0c.',
            [1],
            'gv{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'e0y .',
            [1],
            'aga .',
            [1],
            'b0c:last-child{margin-left:',
            [0, 48],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'aga .',
            [1],
            'b0c wx-text{margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e04{padding:0 ',
            [0, 32],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e04 .',
            [1],
            'els{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e04 .',
            [1],
            'els .',
            [1],
            'e05{padding:',
            [0, 24],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e04 .',
            [1],
            'els .',
            [1],
            'e05 .',
            [1],
            'er8{color:#58595b;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'e0y .',
            [1],
            'e04 .',
            [1],
            'els .',
            [1],
            'e05 .',
            [1],
            'esp{align-items:center;display:flex;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e04 .',
            [1],
            'els .',
            [1],
            'e05 .',
            [1],
            'esp:first-child{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e04 .',
            [1],
            'els .',
            [1],
            'e05 .',
            [1],
            'esp .',
            [1],
            'dh{align-items:center;background:#fff;border:',
            [0, 2],
            ' solid #ededed;border-radius:',
            [0, 6],
            ';color:#58595b;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';padding:0 ',
            [0, 16],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e04 .',
            [1],
            'els .',
            [1],
            'e05 .',
            [1],
            'esp .',
            [1],
            'dh.',
            [1],
            'e06{margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e04 .',
            [1],
            'els .',
            [1],
            'e05 .',
            [1],
            'esp .',
            [1],
            'dh .',
            [1],
            'ash{color:#ff6722;height:',
            [0, 60],
            ';line-height:',
            [0, 60],
            ';margin:0 ',
            [0, 16],
            ';overflow:hidden;white-space:nowrap;width:',
            [0, 94],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e04 .',
            [1],
            'els .',
            [1],
            'e05 .',
            [1],
            'esp .',
            [1],
            'dh .',
            [1],
            'ash.',
            [1],
            'e07{color:#151516;width:',
            [0, 260],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e04 .',
            [1],
            'els .',
            [1],
            'e05 .',
            [1],
            'esp .',
            [1],
            'e08{padding:',
            [0, 10],
            ' 0 ',
            [0, 10],
            ' ',
            [0, 12],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e04 .',
            [1],
            'els .',
            [1],
            'e05 .',
            [1],
            'esp .',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/792a.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 40],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e04 .',
            [1],
            'els .',
            [1],
            'e05 .',
            [1],
            'akt{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 30],
            ';margin-top:',
            [0, 22],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e04 .',
            [1],
            'els .',
            [1],
            'e05 .',
            [1],
            'akt .',
            [1],
            'ax3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/434b.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'e04 .',
            [1],
            'els .',
            [1],
            'gn{border-top:1px solid rgba(0,0,0,.03);color:#ff6722;font-size:',
            [0, 26],
            ';line-height:',
            [0, 40],
            ';padding:',
            [0, 12],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'e0y .',
            [1],
            'aya{background:#fff;bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;z-index:9}\n.',
            [1],
            'e0y .',
            [1],
            'aya .',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 702],
            '}\n.',
            [1],
            'lt{padding:',
            [0, 48],
            ' ',
            [0, 32],
            ' ',
            [0, 44],
            '!important}\n.',
            [1],
            'e09{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';margin-top:',
            [0, 20],
            ';text-align:left;width:',
            [0, 516],
            '}\n.',
            [1],
            'e09 .',
            [1],
            'bl_{margin-top:',
            [0, 40],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/setHelpSellReward/setHelpSellReward.wxss:1:2471)',
        {
            path: './packageHelpSell/pages/setHelpSellReward/setHelpSellReward.wxss'
        }
    );
}
