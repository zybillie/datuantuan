$gwx8_XC_74 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_74 || [];
        function gz$gwx8_XC_74_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_74_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_74_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_74_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '幸运抽奖管理']);
                Z([3, 'c8q']);
                Z([[6], [[7], [3, 'lotteryInfoList']], [3, 'length']]);
                Z([[7], [3, 'lotteryInfoList']]);
                Z([3, 'index']);
                Z([3, 'c8r']);
                Z([3, 'c8s']);
                Z([3, 'a8x']);
                Z([3, 't']);
                Z([a, [[6], [[6], [[7], [3, 'LUCKY_DRAWING_METHODS_MAP']], [[6], [[7], [3, 'item']], [3, 'drawMethod']]], [3, 'label']], [3, '-']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'lotteryStatus']],
                    [[6], [[7], [3, 'LOTTERY_STATUS']], [3, 'using']]
                ]);
                Z([3, '进行中']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'lotteryStatus']],
                    [[6], [[7], [3, 'LOTTERY_STATUS']], [3, 'editing']]
                ]);
                Z([3, '已暂停']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'lotteryStatus']],
                    [[6], [[7], [3, 'LOTTERY_STATUS']], [3, 'creating']]
                ]);
                Z([3, '未开始']);
                Z([3, 'handleClose']);
                Z([3, 'g0']);
                Z([[6], [[7], [3, 'item']], [3, 'lotteryId']]);
                Z([3, 'bq']);
                Z([3, '关闭抽奖']);
                Z([
                    a,
                    [3, 'c8t '],
                    [
                        [2, '?:'],
                        [
                            [2, '!=='],
                            [[6], [[7], [3, 'item']], [3, 'lotteryStatus']],
                            [[6], [[7], [3, 'LOTTERY_STATUS']], [3, 'using']]
                        ],
                        [1, 'c8u'],
                        [1, '']
                    ]
                ]);
                Z([3, 'c8x']);
                Z([3, 'c8v']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'participateCnt']],
                        [1, '-']
                    ]
                ]);
                Z([3, 'c8w']);
                Z([3, '抽奖人次']);
                Z(z[23]);
                Z(z[24]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'winCnt']],
                        [1, '-']
                    ]
                ]);
                Z(z[26]);
                Z([3, '中奖人次']);
                Z(z[23]);
                Z(z[24]);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'restPrizeQuantity']], [3, ' ']]);
                Z([a, [3, '/'], [[6], [[7], [3, 'item']], [3, 'allPrizeQuantity']]]);
                Z(z[26]);
                Z([3, '剩余奖品']);
                Z([3, 'c8y ab1']);
                Z([3, 'c8z']);
                Z([3, '抽奖名称：']);
                Z([3, 'bzx']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'lotteryName']],
                        [1, '默认活动名称']
                    ]
                ]);
                Z([3, 'c8y']);
                Z(z[40]);
                Z([3, '抽奖资格：']);
                Z(z[42]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'participateUserTypeText']]]);
                Z(z[44]);
                Z(z[40]);
                Z([3, '截止时间：']);
                Z(z[42]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'expiredAtTime']]]);
                Z([3, 'cxm']);
                Z([3, 'handleModify']);
                Z([
                    a,
                    [3, 'by1 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'lotteryStatus']],
                            [[6], [[7], [3, 'LOTTERY_STATUS']], [3, 'creating']]
                        ],
                        [1, 'c80'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([3, ' 修改抽奖 ']);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'lotteryStatus']],
                    [[6], [[7], [3, 'LOTTERY_STATUS']], [3, 'creating']]
                ]);
                Z([3, 'xa']);
                Z([3, 'by1']);
                Z(z[19]);
                Z([3, ' 中奖记录 ']);
                Z([3, 'DR']);
                Z([3, 'by1 c80']);
                Z(z[19]);
                Z([3, '去抽奖页']);
                Z([3, 'c81']);
                Z([3, 'c82 tt']);
                Z([3, '0']);
                Z([3, '']);
                Z([3, 'order']);
                Z([3, 'c83']);
                Z([3, '暂无进行中的抽奖']);
                Z(z[73]);
                Z([3, '快点击底部按钮创建吧～']);
                Z([[6], [[7], [3, 'lotteryList']], [3, 'length']]);
                Z([3, 'kv']);
                Z(z[9]);
                Z([3, '历史抽奖记录']);
                Z([3, 'DQ']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#ffffff']);
                Z(z[71]);
                Z([[7], [3, 'lotteryList']]);
                Z(z[5]);
                Z([3, 'l7']);
                Z([3, 'l8']);
                Z([3, 'b8d']);
                Z([a, z[10][1]]);
                Z(z[60]);
                Z([3, 'c84']);
                Z(z[19]);
                Z([3, '中奖记录']);
                Z([3, 'b8g']);
                Z([3, 'c85']);
                Z([
                    a,
                    z[35][1],
                    [[6], [[7], [3, 'item']], [3, 'createdAtTime']],
                    [3, '创建，'],
                    [[6], [[7], [3, 'item']], [3, 'finishedAtTime']],
                    [[6], [[7], [3, 'item']], [3, 'finishedReasonText']],
                    z[35][1]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'statsData']]);
                Z([3, 'c85 b8c']);
                Z([
                    a,
                    z[35][1],
                    [[6], [[6], [[7], [3, 'item']], [3, 'statsData']], [3, 'participateCnt']],
                    [3, '次参与，'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'statsData']], [3, 'winCnt']],
                    [3, '次中奖 ']
                ]);
                Z([3, 'jr']);
                Z([3, 'handleCreate']);
                Z([
                    a,
                    [3, 'ac7 '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[6], [[7], [3, 'lotteryInfoList']], [3, 'length']],
                            [
                                [2, '!'],
                                [[7], [3, 'hasMultiLotteryEntry']]
                            ]
                        ],
                        [1, 'c86'],
                        [1, '']
                    ]
                ]);
                Z([3, ' 创建新抽奖 ']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_74_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_74_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_74 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_74 = true;
        var x = ['./packageCenter/pages/luckyDrawManage/luckyDrawManage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_74_1();
            var oD2G = _n('r');
            _rz(z, oD2G, 'style', 0, e, s, gg);
            var xE2G = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oD2G, xE2G);
            var oF2G = _n('v');
            _rz(z, oF2G, 'class', 2, e, s, gg);
            var fG2G = _v();
            _(oF2G, fG2G);
            if (_oz(z, 3, e, s, gg)) {
                fG2G.wxVkey = 1;
                var hI2G = _v();
                _(fG2G, hI2G);
                var oJ2G = function (oL2G, cK2G, lM2G, gg) {
                    var tO2G = _n('v');
                    _rz(z, tO2G, 'class', 6, oL2G, cK2G, gg);
                    var eP2G = _n('v');
                    _rz(z, eP2G, 'class', 7, oL2G, cK2G, gg);
                    var bQ2G = _n('v');
                    _rz(z, bQ2G, 'class', 8, oL2G, cK2G, gg);
                    var oR2G = _n('v');
                    _rz(z, oR2G, 'class', 9, oL2G, cK2G, gg);
                    var fU2G = _oz(z, 10, oL2G, cK2G, gg);
                    _(oR2G, fU2G);
                    var xS2G = _v();
                    _(oR2G, xS2G);
                    if (_oz(z, 11, oL2G, cK2G, gg)) {
                        xS2G.wxVkey = 1;
                        var cV2G = _oz(z, 12, oL2G, cK2G, gg);
                        _(xS2G, cV2G);
                    } else if (_oz(z, 13, oL2G, cK2G, gg)) {
                        xS2G.wxVkey = 2;
                        var hW2G = _oz(z, 14, oL2G, cK2G, gg);
                        _(xS2G, hW2G);
                    }
                    var oT2G = _v();
                    _(oR2G, oT2G);
                    if (_oz(z, 15, oL2G, cK2G, gg)) {
                        oT2G.wxVkey = 1;
                        var oX2G = _oz(z, 16, oL2G, cK2G, gg);
                        _(oT2G, oX2G);
                    }
                    xS2G.wxXCkey = 1;
                    oT2G.wxXCkey = 1;
                    _(bQ2G, oR2G);
                    var cY2G = _mz(z, 'v', ['bindtap', 17, 'class', 1, 'data-lottery-id', 2], [], oL2G, cK2G, gg);
                    var oZ2G = _n('v');
                    _rz(z, oZ2G, 'class', 20, oL2G, cK2G, gg);
                    _(cY2G, oZ2G);
                    var l12G = _n('v');
                    var a22G = _oz(z, 21, oL2G, cK2G, gg);
                    _(l12G, a22G);
                    _(cY2G, l12G);
                    _(bQ2G, cY2G);
                    _(eP2G, bQ2G);
                    var t32G = _n('v');
                    _rz(z, t32G, 'class', 22, oL2G, cK2G, gg);
                    var e42G = _n('v');
                    _rz(z, e42G, 'class', 23, oL2G, cK2G, gg);
                    var b52G = _n('v');
                    _rz(z, b52G, 'class', 24, oL2G, cK2G, gg);
                    var o62G = _oz(z, 25, oL2G, cK2G, gg);
                    _(b52G, o62G);
                    _(e42G, b52G);
                    var x72G = _n('v');
                    _rz(z, x72G, 'class', 26, oL2G, cK2G, gg);
                    var o82G = _oz(z, 27, oL2G, cK2G, gg);
                    _(x72G, o82G);
                    _(e42G, x72G);
                    _(t32G, e42G);
                    var f92G = _n('v');
                    _rz(z, f92G, 'class', 28, oL2G, cK2G, gg);
                    var c02G = _n('v');
                    _rz(z, c02G, 'class', 29, oL2G, cK2G, gg);
                    var hA3G = _oz(z, 30, oL2G, cK2G, gg);
                    _(c02G, hA3G);
                    _(f92G, c02G);
                    var oB3G = _n('v');
                    _rz(z, oB3G, 'class', 31, oL2G, cK2G, gg);
                    var cC3G = _oz(z, 32, oL2G, cK2G, gg);
                    _(oB3G, cC3G);
                    _(f92G, oB3G);
                    _(t32G, f92G);
                    var oD3G = _n('v');
                    _rz(z, oD3G, 'class', 33, oL2G, cK2G, gg);
                    var lE3G = _n('v');
                    _rz(z, lE3G, 'class', 34, oL2G, cK2G, gg);
                    var aF3G = _oz(z, 35, oL2G, cK2G, gg);
                    _(lE3G, aF3G);
                    var tG3G = _n('text');
                    var eH3G = _oz(z, 36, oL2G, cK2G, gg);
                    _(tG3G, eH3G);
                    _(lE3G, tG3G);
                    _(oD3G, lE3G);
                    var bI3G = _n('v');
                    _rz(z, bI3G, 'class', 37, oL2G, cK2G, gg);
                    var oJ3G = _oz(z, 38, oL2G, cK2G, gg);
                    _(bI3G, oJ3G);
                    _(oD3G, bI3G);
                    _(t32G, oD3G);
                    _(eP2G, t32G);
                    var xK3G = _n('v');
                    _rz(z, xK3G, 'class', 39, oL2G, cK2G, gg);
                    var oL3G = _n('v');
                    _rz(z, oL3G, 'class', 40, oL2G, cK2G, gg);
                    var fM3G = _oz(z, 41, oL2G, cK2G, gg);
                    _(oL3G, fM3G);
                    _(xK3G, oL3G);
                    var cN3G = _n('v');
                    _rz(z, cN3G, 'class', 42, oL2G, cK2G, gg);
                    var hO3G = _oz(z, 43, oL2G, cK2G, gg);
                    _(cN3G, hO3G);
                    _(xK3G, cN3G);
                    _(eP2G, xK3G);
                    var oP3G = _n('v');
                    _rz(z, oP3G, 'class', 44, oL2G, cK2G, gg);
                    var cQ3G = _n('v');
                    _rz(z, cQ3G, 'class', 45, oL2G, cK2G, gg);
                    var oR3G = _oz(z, 46, oL2G, cK2G, gg);
                    _(cQ3G, oR3G);
                    _(oP3G, cQ3G);
                    var lS3G = _n('v');
                    _rz(z, lS3G, 'class', 47, oL2G, cK2G, gg);
                    var aT3G = _oz(z, 48, oL2G, cK2G, gg);
                    _(lS3G, aT3G);
                    _(oP3G, lS3G);
                    _(eP2G, oP3G);
                    var tU3G = _n('v');
                    _rz(z, tU3G, 'class', 49, oL2G, cK2G, gg);
                    var eV3G = _n('v');
                    _rz(z, eV3G, 'class', 50, oL2G, cK2G, gg);
                    var bW3G = _oz(z, 51, oL2G, cK2G, gg);
                    _(eV3G, bW3G);
                    _(tU3G, eV3G);
                    var oX3G = _n('v');
                    _rz(z, oX3G, 'class', 52, oL2G, cK2G, gg);
                    var xY3G = _oz(z, 53, oL2G, cK2G, gg);
                    _(oX3G, xY3G);
                    _(tU3G, oX3G);
                    _(eP2G, tU3G);
                    _(tO2G, eP2G);
                    var oZ3G = _n('v');
                    _rz(z, oZ3G, 'class', 54, oL2G, cK2G, gg);
                    var c23G = _mz(z, 'v', ['bindtap', 55, 'class', 1, 'data-index', 2], [], oL2G, cK2G, gg);
                    var h33G = _oz(z, 58, oL2G, cK2G, gg);
                    _(c23G, h33G);
                    _(oZ3G, c23G);
                    var f13G = _v();
                    _(oZ3G, f13G);
                    if (_oz(z, 59, oL2G, cK2G, gg)) {
                        f13G.wxVkey = 1;
                        var o43G = _mz(z, 'v', ['bindtap', 60, 'class', 1, 'data-lottery-id', 2], [], oL2G, cK2G, gg);
                        var c53G = _oz(z, 63, oL2G, cK2G, gg);
                        _(o43G, c53G);
                        _(f13G, o43G);
                        var o63G = _mz(z, 'v', ['bindtap', 64, 'class', 1, 'data-lottery-id', 2], [], oL2G, cK2G, gg);
                        var l73G = _oz(z, 67, oL2G, cK2G, gg);
                        _(o63G, l73G);
                        _(f13G, o63G);
                    }
                    f13G.wxXCkey = 1;
                    _(tO2G, oZ3G);
                    _(lM2G, tO2G);
                    return lM2G;
                };
                hI2G.wxXCkey = 2;
                _2z(z, 4, oJ2G, e, s, gg, hI2G, 'item', 'index', 'index');
            } else {
                fG2G.wxVkey = 2;
                var a83G = _n('v');
                _rz(z, a83G, 'class', 68, e, s, gg);
                var t93G = _n('v');
                _rz(z, t93G, 'class', 69, e, s, gg);
                var e03G = _mz(z, 'bw', ['bottomMarginRatio', 70, 'hintText', 1, 'type', 2], [], e, s, gg);
                _(t93G, e03G);
                _(a83G, t93G);
                var bA4G = _n('v');
                _rz(z, bA4G, 'class', 73, e, s, gg);
                var oB4G = _oz(z, 74, e, s, gg);
                _(bA4G, oB4G);
                _(a83G, bA4G);
                var xC4G = _n('v');
                _rz(z, xC4G, 'class', 75, e, s, gg);
                var oD4G = _oz(z, 76, e, s, gg);
                _(xC4G, oD4G);
                _(a83G, xC4G);
                _(fG2G, a83G);
            }
            var cH2G = _v();
            _(oF2G, cH2G);
            if (_oz(z, 77, e, s, gg)) {
                cH2G.wxVkey = 1;
                var fE4G = _n('v');
                _rz(z, fE4G, 'class', 78, e, s, gg);
                var cF4G = _n('v');
                _rz(z, cF4G, 'class', 79, e, s, gg);
                var hG4G = _oz(z, 80, e, s, gg);
                _(cF4G, hG4G);
                _(fE4G, cF4G);
                var oH4G = _mz(z, 's', ['bind:loadMore', 81, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4], [], e, s, gg);
                var cI4G = _v();
                _(oH4G, cI4G);
                var oJ4G = function (aL4G, lK4G, tM4G, gg) {
                    var bO4G = _n('v');
                    _rz(z, bO4G, 'class', 88, aL4G, lK4G, gg);
                    var xQ4G = _n('v');
                    _rz(z, xQ4G, 'class', 89, aL4G, lK4G, gg);
                    var oR4G = _n('v');
                    _rz(z, oR4G, 'class', 90, aL4G, lK4G, gg);
                    var fS4G = _oz(z, 91, aL4G, lK4G, gg);
                    _(oR4G, fS4G);
                    _(xQ4G, oR4G);
                    var cT4G = _mz(z, 'v', ['bindtap', 92, 'class', 1, 'data-lottery-id', 2], [], aL4G, lK4G, gg);
                    var hU4G = _n('v');
                    var oV4G = _oz(z, 95, aL4G, lK4G, gg);
                    _(hU4G, oV4G);
                    _(cT4G, hU4G);
                    var cW4G = _n('v');
                    _rz(z, cW4G, 'class', 96, aL4G, lK4G, gg);
                    _(cT4G, cW4G);
                    _(xQ4G, cT4G);
                    _(bO4G, xQ4G);
                    var oX4G = _n('v');
                    _rz(z, oX4G, 'class', 97, aL4G, lK4G, gg);
                    var lY4G = _oz(z, 98, aL4G, lK4G, gg);
                    _(oX4G, lY4G);
                    _(bO4G, oX4G);
                    var oP4G = _v();
                    _(bO4G, oP4G);
                    if (_oz(z, 99, aL4G, lK4G, gg)) {
                        oP4G.wxVkey = 1;
                        var aZ4G = _n('v');
                        _rz(z, aZ4G, 'class', 100, aL4G, lK4G, gg);
                        var t14G = _oz(z, 101, aL4G, lK4G, gg);
                        _(aZ4G, t14G);
                        _(oP4G, aZ4G);
                    }
                    oP4G.wxXCkey = 1;
                    _(tM4G, bO4G);
                    return tM4G;
                };
                cI4G.wxXCkey = 2;
                _2z(z, 86, oJ4G, e, s, gg, cI4G, 'item', 'index', 'index');
                _(fE4G, oH4G);
                _(cH2G, fE4G);
            }
            var e24G = _n('v');
            _rz(z, e24G, 'class', 102, e, s, gg);
            var b34G = _mz(z, 'v', ['bindtap', 103, 'class', 1], [], e, s, gg);
            var o44G = _oz(z, 105, e, s, gg);
            _(b34G, o44G);
            _(e24G, b34G);
            var x54G = _n('t');
            _(e24G, x54G);
            _(oF2G, e24G);
            var o64G = _n('t');
            _(oF2G, o64G);
            fG2G.wxXCkey = 1;
            fG2G.wxXCkey = 3;
            cH2G.wxXCkey = 1;
            cH2G.wxXCkey = 3;
            _(oD2G, oF2G);
            var f74G = _n('an');
            _rz(z, f74G, 'id', 106, e, s, gg);
            _(oD2G, f74G);
            _(r, oD2G);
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
                g = '$gwx8_XC_74';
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
    $gwx8_XC_74();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/luckyDrawManage/luckyDrawManage.wxml'] = [$gwx8_XC_74, './packageCenter/pages/luckyDrawManage/luckyDrawManage.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/luckyDrawManage/luckyDrawManage.wxml'] = $gwx8_XC_74('./packageCenter/pages/luckyDrawManage/luckyDrawManage.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/luckyDrawManage/luckyDrawManage.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'c8q{padding-bottom:',
            [0, 138],
            '}\n.',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'c8r{margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'c8r,.',
            [1],
            'c8s{background:#fff}\n.',
            [1],
            'c8s{padding:',
            [0, 32],
            ' 0}\n.',
            [1],
            'c8s .',
            [1],
            'a8x{justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'c8s .',
            [1],
            'a8x,.',
            [1],
            'c8s .',
            [1],
            'a8x .',
            [1],
            'g0{align-items:center;display:flex}\n.',
            [1],
            'c8s .',
            [1],
            'a8x .',
            [1],
            'g0{color:#58595b;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'c8s .',
            [1],
            'a8x .',
            [1],
            'g0 .',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/7ddf.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 36],
            ';margin-right:',
            [0, 4],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'c8s .',
            [1],
            'c8t{background:#ff8d00;border-radius:',
            [0, 8],
            ';display:flex;margin:',
            [0, 30],
            ' auto 0;width:',
            [0, 686],
            '}\n.',
            [1],
            'c8s .',
            [1],
            'c8t.',
            [1],
            'c8u{background:#f0f0f0}\n.',
            [1],
            'c8s .',
            [1],
            'c8t.',
            [1],
            'c8u .',
            [1],
            'c8v{color:#151516}\n.',
            [1],
            'c8s .',
            [1],
            'c8t.',
            [1],
            'c8u .',
            [1],
            'c8w{color:#9c9c9c;opacity:1}\n.',
            [1],
            'c8s .',
            [1],
            'c8t .',
            [1],
            'c8x{align-items:center;color:#fff;display:flex;flex-direction:column;height:',
            [0, 146],
            ';justify-content:center;width:',
            [0, 228],
            '}\n.',
            [1],
            'c8s .',
            [1],
            'c8t .',
            [1],
            'c8x .',
            [1],
            'c8v{font-family:ktt-number;font-size:',
            [0, 40],
            ';line-height:1}\n.',
            [1],
            'c8s .',
            [1],
            'c8t .',
            [1],
            'c8x .',
            [1],
            'c8v wx-text{font-size:',
            [0, 24],
            '}\n.',
            [1],
            'c8s .',
            [1],
            'c8t .',
            [1],
            'c8x .',
            [1],
            'c8w{opacity:.8}\n.',
            [1],
            'c8s .',
            [1],
            'c8t .',
            [1],
            'c8x .',
            [1],
            'c8w,.',
            [1],
            'c8s .',
            [1],
            'c8y{font-size:',
            [0, 26],
            ';line-height:1;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'c8s .',
            [1],
            'c8y{align-items:center;display:flex;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'c8s .',
            [1],
            'c8y.',
            [1],
            'ab1{margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'c8s .',
            [1],
            'c8y .',
            [1],
            'c8z{color:#9c9c9c;flex-grow:1}\n.',
            [1],
            'c8s .',
            [1],
            'c8y .',
            [1],
            'bzx{color:#58595b}\n.',
            [1],
            'cxm{background:#fff;border-top:1px solid rgba(0,0,0,.03);height:',
            [0, 108],
            ';justify-content:flex-end;padding-right:',
            [0, 32],
            '}\n.',
            [1],
            'cxm,.',
            [1],
            'cxm .',
            [1],
            'by1{align-items:center;display:flex}\n.',
            [1],
            'cxm .',
            [1],
            'by1{border:',
            [0, 2],
            ' solid rgba(0,0,0,.24);border-radius:',
            [0, 8],
            ';color:#58595b;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';margin-left:',
            [0, 24],
            ';padding:0 ',
            [0, 12],
            '}\n.',
            [1],
            'cxm .',
            [1],
            'by1.',
            [1],
            'c80{background:var(--theme-color-green,#07c160);border:none;color:#fff}\n.',
            [1],
            'c81{align-items:center;background:#fff;display:flex;flex-direction:column;padding:',
            [0, 22],
            ' 0 ',
            [0, 42],
            '}\n.',
            [1],
            'c81 .',
            [1],
            'c82{height:',
            [0, 260],
            ';width:',
            [0, 260],
            '}\n.',
            [1],
            'c81 .',
            [1],
            'tt{min-height:0}\n.',
            [1],
            'c81 .',
            [1],
            'c83{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 36],
            '}\n.',
            [1],
            'kv{background:#fff;padding:',
            [0, 32],
            '}\n.',
            [1],
            'kv,.',
            [1],
            'kv .',
            [1],
            'l7{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'kv .',
            [1],
            'l7{background:rgba(0,0,0,.04);border-radius:',
            [0, 8],
            ';padding:',
            [0, 32],
            ' ',
            [0, 24],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'kv .',
            [1],
            'l7:first-child{margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'kv .',
            [1],
            'l7 .',
            [1],
            'l8{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'kv .',
            [1],
            'l7 .',
            [1],
            'l8 .',
            [1],
            'b8d{color:#151516;flex-grow:1}\n.',
            [1],
            'kv .',
            [1],
            'l7 .',
            [1],
            'l8 .',
            [1],
            'c84{align-items:center;display:flex}\n.',
            [1],
            'kv .',
            [1],
            'l7 .',
            [1],
            'l8 .',
            [1],
            'b8g{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/3efb.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'kv .',
            [1],
            'l7 .',
            [1],
            'c85{color:#58595b;font-size:',
            [0, 26],
            ';line-height:1;margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'kv .',
            [1],
            'l7 .',
            [1],
            'c85.',
            [1],
            'b8c{margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'jr{background:#fff;bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;z-index:11}\n.',
            [1],
            'jr .',
            [1],
            'ac7{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 702],
            '}\n.',
            [1],
            'jr .',
            [1],
            'ac7.',
            [1],
            'c86{background:rgba(7,193,96,.5)}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/luckyDrawManage/luckyDrawManage.wxss:1:1077)',
        {
            path: './packageCenter/pages/luckyDrawManage/luckyDrawManage.wxss'
        }
    );
}
