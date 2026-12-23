$gwx19_XC_39 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_39 || [];
        function gz$gwx19_XC_39_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_39_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_39_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_39_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '设置帮卖龙虎榜']);
                Z([3, 'er2']);
                Z([3, 't-']);
                Z([3, 'dd']);
                Z([3, '如需导出获奖名单数据，请前往快团团电脑端操作']);
                Z([3, 'handleCopyPcLink']);
                Z([3, 'er3']);
                Z([3, '复制网址']);
                Z([3, 'amj']);
                Z([3, 'er4']);
                Z([3, 'er5']);
                Z([3, '帮卖龙虎榜']);
                Z([3, 'handleShowIntr']);
                Z([3, 'd4w']);
                Z([3, 'handleShowOp']);
                Z([3, 'wx/c346.png']);
                Z([3, 'dlp']);
                Z([1, false]);
                Z([[7], [3, 'showOp']]);
                Z([3, 'cxm']);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [[6], [[7], [3, 'REWARD_STATUS']], [3, 'start']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [[6], [[7], [3, 'REWARD_STATUS']], [3, 'unStart']]
                    ]
                ]);
                Z([3, 'handleCancel']);
                Z([3, 'by1 u6']);
                Z([3, '取消设置']);
                Z([3, 'handleLookAll']);
                Z([3, 'by1']);
                Z([3, '历史龙虎榜']);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'REWARD_STATUS']], [3, 'unStart']]
                ]);
                Z([3, 'wx/c8c3.png']);
                Z([3, 'b2u']);
                Z(z[18]);
                Z([3, 'am6']);
                Z([3, '待开始']);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'REWARD_STATUS']], [3, 'start']]
                ]);
                Z([3, 'wx/f5d4.png']);
                Z(z[30]);
                Z(z[18]);
                Z(z[32]);
                Z([3, '进行中']);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'REWARD_STATUS']], [3, 'cacnel']]
                ]);
                Z([3, 'wx/616a.png']);
                Z(z[30]);
                Z(z[18]);
                Z(z[32]);
                Z([3, '已取消']);
                Z([[7], [3, 'canGrant']]);
                Z([3, 'wx/3bab.png']);
                Z(z[30]);
                Z(z[18]);
                Z(z[32]);
                Z([3, '已开奖，请发放']);
                Z([[7], [3, 'status']]);
                Z(z[47]);
                Z(z[30]);
                Z(z[18]);
                Z(z[32]);
                Z([3, '已结束，奖励结算中']);
                Z([3, 'br1']);
                Z([3, 'b6']);
                Z([3, '奖励规则']);
                Z([[7], [3, 'isGroupLhb']]);
                Z([3, 'beq']);
                Z([3, 'esb']);
                Z([3, '生效团购']);
                Z([3, 'b7']);
                Z([a, [[7], [3, 'activityTitle']]]);
                Z(z[62]);
                Z(z[63]);
                Z([3, '统计时间']);
                Z(z[65]);
                Z([a, [[7], [3, 'startTimeDesc']], [3, '-'], [[7], [3, 'endTimeDesc']]]);
                Z([3, 'els']);
                Z(z[63]);
                Z([3, '奖励方式']);
                Z([3, 'er6']);
                Z([3, 'er7']);
                Z([3, '统计时间内帮卖金额']);
                Z([[7], [3, 'rewardList']]);
                Z([3, 'index']);
                Z([
                    [2, '||'],
                    [
                        [2, '<'],
                        [[7], [3, 'index']],
                        [1, 3]
                    ],
                    [[7], [3, 'showAll']]
                ]);
                Z([3, 'er8']);
                Z([
                    a,
                    [3, ' '],
                    [
                        [2, '+'],
                        [[7], [3, 'index']],
                        [1, 1]
                    ],
                    [3, '.达到']
                ]);
                Z([a, [3, '¥'], [[6], [[7], [3, 'item']], [3, 'ladderAmountYuan']]]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [1, 0]
                        ],
                        [1, '可得'],
                        [1, '可升级为']
                    ]
                ]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'ladderAward']]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'showAll']]
                    ],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'rewardList']], [3, 'length']],
                        [1, 3]
                    ]
                ]);
                Z([3, 'handleShowAll']);
                Z([3, 'c8n']);
                Z([3, '展开全部']);
                Z([3, 'er9']);
                Z(z[62]);
                Z(z[63]);
                Z([3, '领奖微信']);
                Z(z[65]);
                Z([a, [[7], [3, 'ownerWxAccount']]]);
                Z([[7], [3, 'remark']]);
                Z(z[72]);
                Z(z[63]);
                Z([3, '备注信息']);
                Z(z[75]);
                Z(z[76]);
                Z([a, [[7], [3, 'remark']]]);
                Z([[7], [3, 'qrCode']]);
                Z(z[72]);
                Z(z[63]);
                Z([3, '微信二维码']);
                Z(z[75]);
                Z([3, 'previewImg']);
                Z([3, 'aspectFill']);
                Z([1, 174]);
                Z(z[103]);
                Z([3, 'm4']);
                Z(z[18]);
                Z([[6], [[7], [3, 'prohibitActivityNoList']], [3, 'length']]);
                Z(z[62]);
                Z(z[63]);
                Z([3, '不参与的团']);
                Z(z[65]);
                Z([a, [3, '已设置'], [[6], [[7], [3, 'prohibitActivityNoList']], [3, 'length']], [3, '个']]);
                Z([[6], [[7], [3, 'amountList']], [3, 'length']]);
                Z(z[58]);
                Z(z[59]);
                Z([3, 't']);
                Z([3, '可发放的团长 ']);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'showQuestionDialog']);
                Z([3, 'wx/6c3a']);
                Z([3, 'cvy']);
                Z(z[18]);
                Z([3, 'dl']);
                Z([3, '本期龙虎榜可发放的团长明细如下，已发放开奖通知']);
                Z([3, 'loadRewardList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([3, 'amountItem']);
                Z([[7], [3, 'amountListReverse']]);
                Z(z[79]);
                Z([3, 'c2f']);
                Z([3, 'er_']);
                Z([3, 'elu']);
                Z([a, z[82][2], [3, '.帮卖金额达到'], [[6], [[7], [3, 'amountItem']], [3, 'ladderAmountYuan']], [3, '元']]);
                Z([3, 'er-']);
                Z([a, [[6], [[7], [3, 'amountItem']], [3, 'indexTotal']]]);
                Z([3, '位团长']);
                Z([[6], [[7], [3, 'amountMap']], [[6], [[7], [3, 'amountItem']], [3, 'ladderAmountYuan']]]);
                Z(z[79]);
                Z([3, 'esa']);
                Z([3, 'handleToHelpSell']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z(z[150]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'aiz']);
                Z([3, 'g4']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([3, 'group-amount']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'gmvYuan']], z[142][4]]);
                Z([3, 's-']);
                Z([3, 'jr']);
                Z(z[21]);
                Z([3, 'handleModify']);
                Z([3, 'btn']);
                Z([3, '修改']);
                Z([3, 'handleShare']);
                Z([3, 'btn b-']);
                Z([3, '分享']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'rewardIsCash']],
                    [
                        [2, '||'],
                        [
                            [2, '==='],
                            [[7], [3, 'status']],
                            [[6], [[7], [3, 'REWARD_STATUS']], [3, 'close']]
                        ],
                        [
                            [2, '==='],
                            [[7], [3, 'status']],
                            [[6], [[7], [3, 'REWARD_STATUS']], [3, 'end']]
                        ]
                    ]
                ]);
                Z(z[165]);
                Z(z[163]);
                Z(z[167]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'canGrant']],
                    [1, 'handleToPay'],
                    [1, '']
                ]);
                Z([
                    a,
                    [3, 'btn b- '],
                    [
                        [2, '?:'],
                        [[7], [3, 'canGrant']],
                        [1, ''],
                        [1, 'b']
                    ]
                ]);
                Z([3, '立即发奖']);
                Z(z[165]);
                Z([3, 'btn b- dnq']);
                Z(z[167]);
                Z([[7], [3, 'showShareModal']]);
                Z([3, 'handleCloseShareModal']);
                Z(z[18]);
                Z([3, 'ci5']);
                Z(z[47]);
                Z([3, 'apm']);
                Z(z[18]);
                Z([3, 'cvo']);
                Z([3, '龙虎榜设置成功']);
                Z(z[165]);
                Z([3, 'b-']);
                Z(z[167]);
                Z([[7], [3, 'showQuestionDialog']]);
                Z(z[125]);
                Z(z[126]);
                Z(z[18]);
                Z([3, 'esd']);
                Z(z[123]);
                Z([3, '\u5E2E\u5356\u91D1\u989D = \u6D3B\u52A8\u7EDF\u8BA1\u671F\u95F4\u7684\u5E2E\u5356\u8BA2\u5355\u91D1\u989D - \u540E\u7EED\u4EA7\u751F\u7684\u9000\u6B3E']);
                Z(z[130]);
                Z([3, '获奖团长按帮卖金额排序，数据每日更新']);
                Z(z[125]);
                Z([3, 'uo']);
                Z(z[126]);
                Z([3, '我知道了']);
                Z([[7], [3, 'showLhbPanel']]);
                Z(z[13]);
                Z(z[61]);
                Z(z[18]);
                Z([3, 'hideSharePanel']);
                Z([[7], [3, 'shareParams']]);
                Z([[7], [3, 'showSharePanel']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_39_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_39_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_39 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_39 = true;
        var x = ['./packageHelpSell/pages/helpSellRewardDetail/helpSellRewardDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_39_1();
            var eF2C = _n('r');
            _rz(z, eF2C, 'style', 0, e, s, gg);
            var oJ2C = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eF2C, oJ2C);
            var fK2C = _n('v');
            _rz(z, fK2C, 'class', 2, e, s, gg);
            var hM2C = _n('v');
            _rz(z, hM2C, 'class', 3, e, s, gg);
            var oN2C = _n('v');
            _rz(z, oN2C, 'class', 4, e, s, gg);
            var cO2C = _oz(z, 5, e, s, gg);
            _(oN2C, cO2C);
            _(hM2C, oN2C);
            var oP2C = _mz(z, 'v', ['catch:tap', 6, 'class', 1], [], e, s, gg);
            var lQ2C = _oz(z, 8, e, s, gg);
            _(oP2C, lQ2C);
            _(hM2C, oP2C);
            _(fK2C, hM2C);
            var aR2C = _n('v');
            _rz(z, aR2C, 'class', 9, e, s, gg);
            var eT2C = _n('v');
            _rz(z, eT2C, 'class', 10, e, s, gg);
            var oV2C = _n('v');
            _rz(z, oV2C, 'class', 11, e, s, gg);
            var xW2C = _n('v');
            var oX2C = _oz(z, 12, e, s, gg);
            _(xW2C, oX2C);
            _(oV2C, xW2C);
            var fY2C = _mz(z, 'v', ['bindtap', 13, 'class', 1], [], e, s, gg);
            _(oV2C, fY2C);
            _(eT2C, oV2C);
            var cZ2C = _mz(z, 'a', ['bindtap', 15, 'src', 1, 'vClass', 2, 'webp', 3], [], e, s, gg);
            _(eT2C, cZ2C);
            var bU2C = _v();
            _(eT2C, bU2C);
            if (_oz(z, 19, e, s, gg)) {
                bU2C.wxVkey = 1;
                var h12C = _n('v');
                _rz(z, h12C, 'class', 20, e, s, gg);
                var o22C = _v();
                _(h12C, o22C);
                if (_oz(z, 21, e, s, gg)) {
                    o22C.wxVkey = 1;
                    var c32C = _mz(z, 'v', ['bindtap', 22, 'class', 1], [], e, s, gg);
                    var o42C = _oz(z, 24, e, s, gg);
                    _(c32C, o42C);
                    _(o22C, c32C);
                }
                var l52C = _mz(z, 'v', ['bindtap', 25, 'class', 1], [], e, s, gg);
                var a62C = _oz(z, 27, e, s, gg);
                _(l52C, a62C);
                _(h12C, l52C);
                o22C.wxXCkey = 1;
                _(bU2C, h12C);
            }
            bU2C.wxXCkey = 1;
            _(aR2C, eT2C);
            var tS2C = _v();
            _(aR2C, tS2C);
            if (_oz(z, 28, e, s, gg)) {
                tS2C.wxVkey = 1;
                var t72C = _mz(z, 'a', ['src', 29, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(tS2C, t72C);
                var e82C = _n('v');
                _rz(z, e82C, 'class', 32, e, s, gg);
                var b92C = _oz(z, 33, e, s, gg);
                _(e82C, b92C);
                _(tS2C, e82C);
            } else if (_oz(z, 34, e, s, gg)) {
                tS2C.wxVkey = 2;
                var o02C = _mz(z, 'a', ['src', 35, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(tS2C, o02C);
                var xA3C = _n('v');
                _rz(z, xA3C, 'class', 38, e, s, gg);
                var oB3C = _oz(z, 39, e, s, gg);
                _(xA3C, oB3C);
                _(tS2C, xA3C);
            } else if (_oz(z, 40, e, s, gg)) {
                tS2C.wxVkey = 3;
                var fC3C = _mz(z, 'a', ['src', 41, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(tS2C, fC3C);
                var cD3C = _n('v');
                _rz(z, cD3C, 'class', 44, e, s, gg);
                var hE3C = _oz(z, 45, e, s, gg);
                _(cD3C, hE3C);
                _(tS2C, cD3C);
            } else if (_oz(z, 46, e, s, gg)) {
                tS2C.wxVkey = 4;
                var oF3C = _mz(z, 'a', ['src', 47, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(tS2C, oF3C);
                var cG3C = _n('v');
                _rz(z, cG3C, 'class', 50, e, s, gg);
                var oH3C = _oz(z, 51, e, s, gg);
                _(cG3C, oH3C);
                _(tS2C, cG3C);
            } else if (_oz(z, 52, e, s, gg)) {
                tS2C.wxVkey = 5;
                var lI3C = _mz(z, 'a', ['src', 53, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(tS2C, lI3C);
                var aJ3C = _n('v');
                _rz(z, aJ3C, 'class', 56, e, s, gg);
                var tK3C = _oz(z, 57, e, s, gg);
                _(aJ3C, tK3C);
                _(tS2C, aJ3C);
            }
            tS2C.wxXCkey = 1;
            tS2C.wxXCkey = 3;
            tS2C.wxXCkey = 3;
            tS2C.wxXCkey = 3;
            tS2C.wxXCkey = 3;
            tS2C.wxXCkey = 3;
            _(fK2C, aR2C);
            var eL3C = _n('v');
            _rz(z, eL3C, 'class', 58, e, s, gg);
            var fQ3C = _n('v');
            _rz(z, fQ3C, 'class', 59, e, s, gg);
            var cR3C = _oz(z, 60, e, s, gg);
            _(fQ3C, cR3C);
            _(eL3C, fQ3C);
            var bM3C = _v();
            _(eL3C, bM3C);
            if (_oz(z, 61, e, s, gg)) {
                bM3C.wxVkey = 1;
                var hS3C = _n('v');
                _rz(z, hS3C, 'class', 62, e, s, gg);
                var oT3C = _n('v');
                _rz(z, oT3C, 'class', 63, e, s, gg);
                var cU3C = _oz(z, 64, e, s, gg);
                _(oT3C, cU3C);
                _(hS3C, oT3C);
                var oV3C = _n('v');
                _rz(z, oV3C, 'class', 65, e, s, gg);
                var lW3C = _oz(z, 66, e, s, gg);
                _(oV3C, lW3C);
                _(hS3C, oV3C);
                _(bM3C, hS3C);
            }
            var aX3C = _n('v');
            _rz(z, aX3C, 'class', 67, e, s, gg);
            var tY3C = _n('v');
            _rz(z, tY3C, 'class', 68, e, s, gg);
            var eZ3C = _oz(z, 69, e, s, gg);
            _(tY3C, eZ3C);
            _(aX3C, tY3C);
            var b13C = _n('v');
            _rz(z, b13C, 'class', 70, e, s, gg);
            var o23C = _oz(z, 71, e, s, gg);
            _(b13C, o23C);
            _(aX3C, b13C);
            _(eL3C, aX3C);
            var x33C = _n('v');
            _rz(z, x33C, 'class', 72, e, s, gg);
            var o43C = _n('v');
            _rz(z, o43C, 'class', 73, e, s, gg);
            var f53C = _oz(z, 74, e, s, gg);
            _(o43C, f53C);
            _(x33C, o43C);
            var c63C = _n('v');
            _rz(z, c63C, 'class', 75, e, s, gg);
            var o83C = _n('v');
            _rz(z, o83C, 'class', 76, e, s, gg);
            var c93C = _oz(z, 77, e, s, gg);
            _(o83C, c93C);
            _(c63C, o83C);
            var o03C = _v();
            _(c63C, o03C);
            var lA4C = function (tC4C, aB4C, eD4C, gg) {
                var oF4C = _v();
                _(eD4C, oF4C);
                if (_oz(z, 80, tC4C, aB4C, gg)) {
                    oF4C.wxVkey = 1;
                    var xG4C = _n('v');
                    _rz(z, xG4C, 'class', 81, tC4C, aB4C, gg);
                    var oH4C = _oz(z, 82, tC4C, aB4C, gg);
                    _(xG4C, oH4C);
                    var fI4C = _n('text');
                    var cJ4C = _oz(z, 83, tC4C, aB4C, gg);
                    _(fI4C, cJ4C);
                    _(xG4C, fI4C);
                    var hK4C = _oz(z, 84, tC4C, aB4C, gg);
                    _(xG4C, hK4C);
                    var oL4C = _n('text');
                    var cM4C = _oz(z, 85, tC4C, aB4C, gg);
                    _(oL4C, cM4C);
                    _(xG4C, oL4C);
                    _(oF4C, xG4C);
                }
                oF4C.wxXCkey = 1;
                return eD4C;
            };
            o03C.wxXCkey = 2;
            _2z(z, 78, lA4C, e, s, gg, o03C, 'item', 'index', 'index');
            var h73C = _v();
            _(c63C, h73C);
            if (_oz(z, 86, e, s, gg)) {
                h73C.wxVkey = 1;
                var oN4C = _mz(z, 'v', ['bindtap', 87, 'class', 1], [], e, s, gg);
                var lO4C = _n('v');
                var aP4C = _oz(z, 89, e, s, gg);
                _(lO4C, aP4C);
                _(oN4C, lO4C);
                var tQ4C = _n('v');
                _rz(z, tQ4C, 'class', 90, e, s, gg);
                _(oN4C, tQ4C);
                _(h73C, oN4C);
            }
            h73C.wxXCkey = 1;
            _(x33C, c63C);
            _(eL3C, x33C);
            var eR4C = _n('v');
            _rz(z, eR4C, 'class', 91, e, s, gg);
            var bS4C = _n('v');
            _rz(z, bS4C, 'class', 92, e, s, gg);
            var oT4C = _oz(z, 93, e, s, gg);
            _(bS4C, oT4C);
            _(eR4C, bS4C);
            var xU4C = _n('v');
            _rz(z, xU4C, 'class', 94, e, s, gg);
            var oV4C = _oz(z, 95, e, s, gg);
            _(xU4C, oV4C);
            _(eR4C, xU4C);
            _(eL3C, eR4C);
            var oN3C = _v();
            _(eL3C, oN3C);
            if (_oz(z, 96, e, s, gg)) {
                oN3C.wxVkey = 1;
                var fW4C = _n('v');
                _rz(z, fW4C, 'class', 97, e, s, gg);
                var cX4C = _n('v');
                _rz(z, cX4C, 'class', 98, e, s, gg);
                var hY4C = _oz(z, 99, e, s, gg);
                _(cX4C, hY4C);
                _(fW4C, cX4C);
                var oZ4C = _n('v');
                _rz(z, oZ4C, 'class', 100, e, s, gg);
                var c14C = _n('v');
                _rz(z, c14C, 'class', 101, e, s, gg);
                var o24C = _oz(z, 102, e, s, gg);
                _(c14C, o24C);
                _(oZ4C, c14C);
                _(fW4C, oZ4C);
                _(oN3C, fW4C);
            }
            var xO3C = _v();
            _(eL3C, xO3C);
            if (_oz(z, 103, e, s, gg)) {
                xO3C.wxVkey = 1;
                var l34C = _n('v');
                _rz(z, l34C, 'class', 104, e, s, gg);
                var a44C = _n('v');
                _rz(z, a44C, 'class', 105, e, s, gg);
                var t54C = _oz(z, 106, e, s, gg);
                _(a44C, t54C);
                _(l34C, a44C);
                var e64C = _n('v');
                _rz(z, e64C, 'class', 107, e, s, gg);
                var b74C = _mz(z, 'a', ['bindtap', 108, 'mode', 1, 'resizeWidth', 2, 'src', 3, 'vClass', 4, 'webp', 5], [], e, s, gg);
                _(e64C, b74C);
                _(l34C, e64C);
                _(xO3C, l34C);
            }
            var oP3C = _v();
            _(eL3C, oP3C);
            if (_oz(z, 114, e, s, gg)) {
                oP3C.wxVkey = 1;
                var o84C = _n('v');
                _rz(z, o84C, 'class', 115, e, s, gg);
                var x94C = _n('v');
                _rz(z, x94C, 'class', 116, e, s, gg);
                var o04C = _oz(z, 117, e, s, gg);
                _(x94C, o04C);
                _(o84C, x94C);
                var fA5C = _n('v');
                _rz(z, fA5C, 'class', 118, e, s, gg);
                var cB5C = _oz(z, 119, e, s, gg);
                _(fA5C, cB5C);
                _(o84C, fA5C);
                _(oP3C, o84C);
            }
            bM3C.wxXCkey = 1;
            oN3C.wxXCkey = 1;
            xO3C.wxXCkey = 1;
            xO3C.wxXCkey = 3;
            oP3C.wxXCkey = 1;
            _(fK2C, eL3C);
            var cL2C = _v();
            _(fK2C, cL2C);
            if (_oz(z, 120, e, s, gg)) {
                cL2C.wxVkey = 1;
                var hC5C = _n('v');
                _rz(z, hC5C, 'class', 121, e, s, gg);
                var oD5C = _n('v');
                _rz(z, oD5C, 'class', 122, e, s, gg);
                var cE5C = _n('v');
                _rz(z, cE5C, 'class', 123, e, s, gg);
                var oF5C = _oz(z, 124, e, s, gg);
                _(cE5C, oF5C);
                var lG5C = _mz(z, 'a', ['bindtap', 125, 'data-path', 1, 'src', 2, 'vClass', 3, 'webp', 4], [], e, s, gg);
                _(cE5C, lG5C);
                _(oD5C, cE5C);
                var aH5C = _n('v');
                _rz(z, aH5C, 'class', 130, e, s, gg);
                var tI5C = _oz(z, 131, e, s, gg);
                _(aH5C, tI5C);
                _(oD5C, aH5C);
                _(hC5C, oD5C);
                var eJ5C = _mz(z, 's', ['bind:loadMore', 132, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
                var bK5C = _v();
                _(eJ5C, bK5C);
                var oL5C = function (oN5C, xM5C, fO5C, gg) {
                    var hQ5C = _n('v');
                    _rz(z, hQ5C, 'class', 139, oN5C, xM5C, gg);
                    var oR5C = _n('v');
                    _rz(z, oR5C, 'class', 140, oN5C, xM5C, gg);
                    var cS5C = _n('v');
                    _rz(z, cS5C, 'class', 141, oN5C, xM5C, gg);
                    var oT5C = _oz(z, 142, oN5C, xM5C, gg);
                    _(cS5C, oT5C);
                    _(oR5C, cS5C);
                    var lU5C = _n('v');
                    _rz(z, lU5C, 'class', 143, oN5C, xM5C, gg);
                    var aV5C = _n('text');
                    var tW5C = _oz(z, 144, oN5C, xM5C, gg);
                    _(aV5C, tW5C);
                    _(lU5C, aV5C);
                    var eX5C = _oz(z, 145, oN5C, xM5C, gg);
                    _(lU5C, eX5C);
                    _(oR5C, lU5C);
                    _(hQ5C, oR5C);
                    var bY5C = _v();
                    _(hQ5C, bY5C);
                    var oZ5C = function (o25C, x15C, f35C, gg) {
                        var h55C = _n('v');
                        _rz(z, h55C, 'class', 148, o25C, x15C, gg);
                        var o65C = _mz(z, 'v', ['bindtap', 149, 'class', 1, 'data-user-no', 2], [], o25C, x15C, gg);
                        var c75C = _mz(z, 'j', ['externalClass', 152, 'src', 1], [], o25C, x15C, gg);
                        _(o65C, c75C);
                        _(h55C, o65C);
                        var o85C = _n('v');
                        _rz(z, o85C, 'class', 154, o25C, x15C, gg);
                        var l95C = _n('v');
                        _rz(z, l95C, 'class', 155, o25C, x15C, gg);
                        var a05C = _oz(z, 156, o25C, x15C, gg);
                        _(l95C, a05C);
                        _(o85C, l95C);
                        _(h55C, o85C);
                        var tA6C = _n('v');
                        _rz(z, tA6C, 'class', 157, o25C, x15C, gg);
                        var eB6C = _oz(z, 158, o25C, x15C, gg);
                        _(tA6C, eB6C);
                        _(h55C, tA6C);
                        _(f35C, h55C);
                        return f35C;
                    };
                    bY5C.wxXCkey = 4;
                    _2z(z, 146, oZ5C, oN5C, xM5C, gg, bY5C, 'item', 'index', 'index');
                    _(fO5C, hQ5C);
                    return fO5C;
                };
                bK5C.wxXCkey = 4;
                _2z(z, 137, oL5C, e, s, gg, bK5C, 'amountItem', 'index', 'index');
                _(hC5C, eJ5C);
                _(cL2C, hC5C);
            }
            var bC6C = _n('t');
            _(fK2C, bC6C);
            var oD6C = _n('v');
            _rz(z, oD6C, 'class', 159, e, s, gg);
            var xE6C = _n('v');
            _rz(z, xE6C, 'class', 160, e, s, gg);
            var oF6C = _v();
            _(xE6C, oF6C);
            if (_oz(z, 161, e, s, gg)) {
                oF6C.wxVkey = 1;
                var fG6C = _mz(z, 'v', ['bindtap', 162, 'class', 1], [], e, s, gg);
                var cH6C = _oz(z, 164, e, s, gg);
                _(fG6C, cH6C);
                _(oF6C, fG6C);
                var hI6C = _mz(z, 'button', ['bindtap', 165, 'class', 1], [], e, s, gg);
                var oJ6C = _oz(z, 167, e, s, gg);
                _(hI6C, oJ6C);
                _(oF6C, hI6C);
            } else {
                oF6C.wxVkey = 2;
                var cK6C = _v();
                _(oF6C, cK6C);
                if (_oz(z, 168, e, s, gg)) {
                    cK6C.wxVkey = 1;
                    var oL6C = _mz(z, 'button', ['bindtap', 169, 'class', 1], [], e, s, gg);
                    var lM6C = _oz(z, 171, e, s, gg);
                    _(oL6C, lM6C);
                    _(cK6C, oL6C);
                    var aN6C = _mz(z, 'v', ['bindtap', 172, 'class', 1], [], e, s, gg);
                    var tO6C = _oz(z, 174, e, s, gg);
                    _(aN6C, tO6C);
                    _(cK6C, aN6C);
                } else {
                    cK6C.wxVkey = 2;
                    var eP6C = _mz(z, 'button', ['bindtap', 175, 'class', 1], [], e, s, gg);
                    var bQ6C = _oz(z, 177, e, s, gg);
                    _(eP6C, bQ6C);
                    _(cK6C, eP6C);
                }
                cK6C.wxXCkey = 1;
            }
            oF6C.wxXCkey = 1;
            _(oD6C, xE6C);
            var oR6C = _n('t');
            _(oD6C, oR6C);
            _(fK2C, oD6C);
            cL2C.wxXCkey = 1;
            cL2C.wxXCkey = 3;
            _(eF2C, fK2C);
            var bG2C = _v();
            _(eF2C, bG2C);
            if (_oz(z, 178, e, s, gg)) {
                bG2C.wxVkey = 1;
                var xS6C = _mz(z, 'c', ['bind:close', 179, 'showClose', 1], [], e, s, gg);
                var oT6C = _n('v');
                _rz(z, oT6C, 'class', 181, e, s, gg);
                var fU6C = _mz(z, 'a', ['src', 182, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(oT6C, fU6C);
                var cV6C = _n('v');
                _rz(z, cV6C, 'class', 185, e, s, gg);
                var hW6C = _oz(z, 186, e, s, gg);
                _(cV6C, hW6C);
                _(oT6C, cV6C);
                var oX6C = _mz(z, 'button', ['bindtap', 187, 'class', 1], [], e, s, gg);
                var cY6C = _oz(z, 189, e, s, gg);
                _(oX6C, cY6C);
                _(oT6C, oX6C);
                _(xS6C, oT6C);
                _(bG2C, xS6C);
            }
            var oH2C = _v();
            _(eF2C, oH2C);
            if (_oz(z, 190, e, s, gg)) {
                oH2C.wxVkey = 1;
                var oZ6C = _mz(z, 'c', ['bind:close', 191, 'data-path', 1, 'showClose', 2], [], e, s, gg);
                var l16C = _n('v');
                _rz(z, l16C, 'class', 194, e, s, gg);
                var a26C = _n('v');
                _rz(z, a26C, 'class', 195, e, s, gg);
                var t36C = _oz(z, 196, e, s, gg);
                _(a26C, t36C);
                _(l16C, a26C);
                var e46C = _n('v');
                _rz(z, e46C, 'class', 197, e, s, gg);
                var b56C = _oz(z, 198, e, s, gg);
                _(e46C, b56C);
                _(l16C, e46C);
                var o66C = _mz(z, 'v', ['bindtap', 199, 'class', 1, 'data-path', 2], [], e, s, gg);
                var x76C = _oz(z, 202, e, s, gg);
                _(o66C, x76C);
                _(l16C, o66C);
                _(oZ6C, l16C);
                _(oH2C, oZ6C);
            }
            var xI2C = _v();
            _(eF2C, xI2C);
            if (_oz(z, 203, e, s, gg)) {
                xI2C.wxVkey = 1;
                var o86C = _mz(z, 'od', ['bind:close', 204, 'isGroupLhb', 1, 'showSetBtn', 2], [], e, s, gg);
                _(xI2C, o86C);
            }
            var f96C = _mz(z, 'eu', ['newVersion', -1, 'noTimeline', -1, 'bind:close', 207, 'shareParams', 1, 'show', 2], [], e, s, gg);
            _(eF2C, f96C);
            var c06C = _n('an');
            _rz(z, c06C, 'id', 210, e, s, gg);
            _(eF2C, c06C);
            bG2C.wxXCkey = 1;
            bG2C.wxXCkey = 3;
            oH2C.wxXCkey = 1;
            oH2C.wxXCkey = 3;
            xI2C.wxXCkey = 1;
            xI2C.wxXCkey = 3;
            _(r, eF2C);
            return r;
        };
        e_[x[0]] = {
            f: m0,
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
                g = '$gwx19_XC_39';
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
    $gwx19_XC_39();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellRewardDetail/helpSellRewardDetail.wxml'] = [
        $gwx19_XC_39,
        './packageHelpSell/pages/helpSellRewardDetail/helpSellRewardDetail.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellRewardDetail/helpSellRewardDetail.wxml'] = $gwx19_XC_39('./packageHelpSell/pages/helpSellRewardDetail/helpSellRewardDetail.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/helpSellRewardDetail/helpSellRewardDetail.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'er2{padding-bottom:',
            [0, 162],
            '}\n.',
            [1],
            'er2 .',
            [1],
            't-{align-items:center;background-color:#fff9e4;color:#ff6722;display:flex;justify-content:space-between;padding:',
            [0, 16],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'er2 .',
            [1],
            't- .',
            [1],
            'dd{font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            '}\n.',
            [1],
            'er2 .',
            [1],
            't- .',
            [1],
            'er3{border:1px solid rgba(0,0,0,.24);border-radius:',
            [0, 4],
            ';color:#58595b;font-size:',
            [0, 24],
            ';line-height:1;padding:',
            [0, 6],
            ' ',
            [0, 10],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'amj{background:#fff;flex-direction:column;padding:',
            [0, 32],
            ' ',
            [0, 32],
            ' ',
            [0, 48],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'amj,.',
            [1],
            'er2 .',
            [1],
            'amj .',
            [1],
            'er4{align-items:center;display:flex;position:relative}\n.',
            [1],
            'er2 .',
            [1],
            'amj .',
            [1],
            'er4{justify-content:space-between;width:100%}\n.',
            [1],
            'er2 .',
            [1],
            'amj .',
            [1],
            'er4 .',
            [1],
            'er5{align-items:center;color:#151516;display:flex;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'er2 .',
            [1],
            'amj .',
            [1],
            'er4 .',
            [1],
            'er5 .',
            [1],
            'd4w{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/7b2d.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 28],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'amj .',
            [1],
            'er4 .',
            [1],
            'dlp{height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'amj .',
            [1],
            'er4 .',
            [1],
            'cxm{background:#fff;border-radius:',
            [0, 8],
            ';box-shadow:0 0 ',
            [0, 16],
            ' 0 rgba(0,0,0,.2);padding:0 ',
            [0, 24],
            ';position:absolute;right:0;top:',
            [0, 60],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'amj .',
            [1],
            'er4 .',
            [1],
            'cxm .',
            [1],
            'by1{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 84],
            ';justify-content:center;width:',
            [0, 192],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'amj .',
            [1],
            'er4 .',
            [1],
            'cxm .',
            [1],
            'by1.',
            [1],
            'u6{border-bottom:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'er2 .',
            [1],
            'amj .',
            [1],
            'er4 .',
            [1],
            'cxm::after{border-bottom:',
            [0, 12],
            ' solid #fff;border-left:',
            [0, 12],
            ' solid transparent;border-right:',
            [0, 12],
            ' solid transparent;content:"";position:absolute;right:',
            [0, 16],
            ';top:',
            [0, -12],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'amj .',
            [1],
            'b2u{height:',
            [0, 104],
            ';margin-top:',
            [0, 30],
            ';width:',
            [0, 104],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'amj .',
            [1],
            'am6{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:1;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'br1{background:#fff;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'b6{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:1;padding:',
            [0, 32],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'b6 .',
            [1],
            't{align-items:center;display:flex}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'b6 .',
            [1],
            'cvy{height:',
            [0, 36],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'b6 .',
            [1],
            'dl{color:#58595b;font-size:',
            [0, 28],
            ';font-weight:400;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'els{align-items:flex-start;border-top:1px solid rgba(0,0,0,.03);display:flex;padding:',
            [0, 32],
            ' ',
            [0, 32],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'els .',
            [1],
            'er6 .',
            [1],
            'er7{line-height:1;margin-bottom:',
            [0, 16],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'els .',
            [1],
            'er6 .',
            [1],
            'er7,.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'els .',
            [1],
            'er6 .',
            [1],
            'er8{color:#58595b;font-size:',
            [0, 30],
            ';word-break:break-all}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'els .',
            [1],
            'er6 .',
            [1],
            'er8{line-height:',
            [0, 44],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'els .',
            [1],
            'er6 .',
            [1],
            'er8 wx-text{color:#ff6722}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'els .',
            [1],
            'er6 .',
            [1],
            'c8n{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 26],
            ';justify-content:center;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'els .',
            [1],
            'er6 .',
            [1],
            'c8n .',
            [1],
            'er9{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0d49.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 20],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'els .',
            [1],
            'm4{border-radius:',
            [0, 8],
            ';height:',
            [0, 116],
            ';width:',
            [0, 116],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'c2f{border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 32],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'c2f .',
            [1],
            'er_{align-items:center;display:flex;font-size:',
            [0, 32],
            ';justify-content:space-between;line-height:1}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'c2f .',
            [1],
            'er_ .',
            [1],
            'elu{color:#151516}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'c2f .',
            [1],
            'er_ .',
            [1],
            'er-{color:#58595b}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'c2f .',
            [1],
            'er_ .',
            [1],
            'er- wx-text{color:#151516}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'c2f .',
            [1],
            'esa{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 28],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'c2f .',
            [1],
            'esa:first-child{margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'c2f .',
            [1],
            'esa .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'c2f .',
            [1],
            'esa .',
            [1],
            'aiz{align-items:center;display:flex;flex-grow:1;line-height:',
            [0, 28],
            ';padding-left:',
            [0, 16],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'br1 .',
            [1],
            'c2f .',
            [1],
            'esa .',
            [1],
            'g4{margin-right:',
            [0, 8],
            ';max-width:',
            [0, 344],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'er2 .',
            [1],
            'esb{color:#151516;flex-shrink:0;font-size:',
            [0, 32],
            ';line-height:1;width:',
            [0, 200],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'beq{align-items:center;border-top:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 96],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'er2 .',
            [1],
            'beq .',
            [1],
            'b7{color:#58595b;flex-grow:1;font-size:',
            [0, 30],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'er2 .',
            [1],
            's-{background:#fff;bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;width:100%;z-index:9}\n.',
            [1],
            'er2 .',
            [1],
            's- .',
            [1],
            'jr{justify-content:space-between}\n.',
            [1],
            'er2 .',
            [1],
            's- .',
            [1],
            'jr,.',
            [1],
            'er2 .',
            [1],
            's- .',
            [1],
            'jr .',
            [1],
            'btn{align-items:center;display:flex}\n.',
            [1],
            'er2 .',
            [1],
            's- .',
            [1],
            'jr .',
            [1],
            'btn{border:',
            [0, 2],
            ' solid var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;margin:0;padding:0;width:',
            [0, 340],
            '}\n.',
            [1],
            'er2 .',
            [1],
            's- .',
            [1],
            'jr .',
            [1],
            'btn.',
            [1],
            'b-{background:var(--theme-color-green,#07c160);color:#fff}\n.',
            [1],
            'er2 .',
            [1],
            's- .',
            [1],
            'jr .',
            [1],
            'btn.',
            [1],
            'dnq{width:',
            [0, 702],
            '}\n.',
            [1],
            'er2 .',
            [1],
            's- .',
            [1],
            'jr .',
            [1],
            'btn.',
            [1],
            'b{opacity:.3}\n.',
            [1],
            'ci5{align-items:center;background:#fff;border-radius:',
            [0, 16],
            ';display:flex;flex-direction:column;padding:',
            [0, 56],
            ' ',
            [0, 32],
            ' ',
            [0, 48],
            '}\n.',
            [1],
            'ci5 .',
            [1],
            'apm{height:',
            [0, 104],
            ';width:',
            [0, 104],
            '}\n.',
            [1],
            'ci5 .',
            [1],
            'cvo{color:#151516;font-size:',
            [0, 34],
            ';line-height:',
            [0, 46],
            ';margin:',
            [0, 48],
            ' 0}\n.',
            [1],
            'ci5 .',
            [1],
            'b-{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 516],
            '}\n.',
            [1],
            'b-{border:none}\n.',
            [1],
            'b-::after{content:none}\n.',
            [1],
            'esd{background:#fff;border-radius:',
            [0, 16],
            ';padding-top:',
            [0, 48],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'esd .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';line-height:',
            [0, 46],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'esd .',
            [1],
            'dl,.',
            [1],
            'esd .',
            [1],
            't{text-align:center}\n.',
            [1],
            'esd .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'esd .',
            [1],
            'uo{align-items:center;border-top:1px solid rgba(0,0,0,.03);color:#07c160;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 110],
            ';justify-content:center}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/helpSellRewardDetail/helpSellRewardDetail.wxss:1:2963)',
        {
            path: './packageHelpSell/pages/helpSellRewardDetail/helpSellRewardDetail.wxss'
        }
    );
}
