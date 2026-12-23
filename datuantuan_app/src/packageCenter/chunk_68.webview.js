$gwx8_XC_75 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_75 || [];
        function gz$gwx8_XC_75_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_75_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_75_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_75_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hmg']);
                Z([3, 'b4s']);
                Z([3, 'baf']);
                Z([3, '抽奖记录']);
                Z([3, 'ctq']);
                Z([a, [[6], [[7], [3, 'lotteryStatsData']], [3, 'winCnt']]]);
                Z([a, [3, '/'], [[6], [[7], [3, 'lotteryStatsData']], [3, 'participateCnt']], [3, '人已中奖']]);
                Z([[7], [3, 'canFetchDrawRecord']]);
                Z([3, 'handleShowOp']);
                Z([3, 'b8c']);
                Z([a, [[6], [[7], [3, 'currentOp']], [3, 'name']]]);
                Z([
                    a,
                    [3, 'dlp '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showOp']],
                        [1, 'hmh'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'showOp']]);
                Z([3, 'cxm']);
                Z([[7], [3, 'OP_INFO']]);
                Z([3, 'index']);
                Z([3, 'handleSelect']);
                Z([3, 'by1']);
                Z([[7], [3, 'index']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'name']]]);
                Z([3, 'ctr']);
                Z([
                    [2, '&&'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'listData']], [3, 'length']],
                        [[7], [3, 'searchKeyword']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'currentOp']], [3, 'type']],
                        [[6], [[7], [3, 'OP_TYPE']], [3, 'WIN']]
                    ]
                ]);
                Z([3, 'background-color: rgba(0,0,0,0.03);']);
                Z([3, 'handleSearch']);
                Z([3, 'hmi']);
                Z([3, '搜索兑换码/序号']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchKeyword']]);
                Z([[6], [[7], [3, 'listData']], [3, 'length']]);
                Z([[7], [3, 'listData']]);
                Z([3, 'recordSn']);
                Z([
                    a,
                    [3, 'l7 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [1, 0]
                        ],
                        [1, 'uh'],
                        [1, '']
                    ]
                ]);
                Z([3, 'left']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'currentOp']], [3, 'type']],
                    [[6], [[7], [3, 'OP_TYPE']], [3, 'WIN']]
                ]);
                Z([3, 'aic']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'serialNo']],
                        [1, '']
                    ]
                ]);
                Z([3, 'h']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'userInfo']], [3, 'avatar']]);
                Z([3, 'j']);
                Z([a, [[6], [[6], [[7], [3, 'item']], [3, 'userInfo']], [3, 'nickname']]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'drawMethod']],
                    [1, 1]
                ]);
                Z([3, 'd1']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'createdAtStr']]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'drawMethod']],
                    [1, 2]
                ]);
                Z(z[41]);
                Z([a, [3, '(抽奖码：'], [[6], [[7], [3, 'item']], [3, 'lotteryCode']], [3, ')']]);
                Z([3, 'right']);
                Z([
                    [12],
                    [[6], [[7], [3, 'showController']], [3, 'isCustomPrize']],
                    [[5], [[9], [[8], 'prizeType', [[6], [[7], [3, 'item']], [3, 'prizeType']]], [[8], 'LUCKY_DRAWING_PRIZE_TYPE', [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']]]]]
                ]);
                Z([3, 'f6']);
                Z([
                    a,
                    [3, 'bd '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[6], [[7], [3, 'item']], [3, 'customPrize']], [3, 'prizeStatus']],
                            [[6], [[7], [3, 'PRIZE_STATUS']], [3, 'verify']]
                        ],
                        [1, 'hmj'],
                        [1, '']
                    ]
                ]);
                Z([a, [[6], [[6], [[7], [3, 'item']], [3, 'customPrize']], [3, 'customPrizeName']]]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'item']], [3, 'customPrize']], [3, 'prizeStatus']],
                    [[6], [[7], [3, 'PRIZE_STATUS']], [3, 'verify']]
                ]);
                Z([3, 'ct0']);
                Z([3, '已核销']);
                Z([3, 'bw']);
                Z([a, [3, '兑换码：'], [[6], [[6], [[7], [3, 'item']], [3, 'customPrize']], [3, 'redeemCode']]]);
                Z([
                    [12],
                    [[6], [[7], [3, 'showController']], [3, 'isReductionCoupon']],
                    [[5], [[9], [[8], 'prizeType', [[6], [[7], [3, 'item']], [3, 'prizeType']]], [[8], 'LUCKY_DRAWING_PRIZE_TYPE', [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']]]]]
                ]);
                Z([3, 'bd']);
                Z([
                    a,
                    [3, ' 满'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'couponPrize']], [3, 'minAmountYuan']],
                    [3, '减'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'couponPrize']], [3, 'discountAmountYuan']],
                    [3, '(满减券) ']
                ]);
                Z([
                    [12],
                    [[6], [[7], [3, 'showController']], [3, 'isNormalCoupon']],
                    [[5], [[9], [[8], 'prizeType', [[6], [[7], [3, 'item']], [3, 'prizeType']]], [[8], 'LUCKY_DRAWING_PRIZE_TYPE', [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']]]]]
                ]);
                Z(z[57]);
                Z([a, [3, ' '], z[58][4], [3, '元(无门槛券) ']]);
                Z([3, 'hmk']);
                Z([3, '未中奖']);
                Z([[7], [3, 'hasMore']]);
                Z([3, 'loadMore']);
                Z([3, 'am-']);
                Z([3, '查看更多']);
                Z([
                    [2, '!'],
                    [[7], [3, 'loading']]
                ]);
                Z([3, 'tt']);
                Z([3, 'acb']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'currentOp']], [3, 'type']],
                        [[6], [[7], [3, 'OP_TYPE']], [3, 'DRAW']]
                    ],
                    [1, '暂无抽奖记录'],
                    [
                        [2, '?:'],
                        [[7], [3, 'searchKeyword']],
                        [1, '暂无搜索结果'],
                        [1, '暂无中奖记录']
                    ]
                ]);
                Z([3, 'order']);
                Z([3, 'hml']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_75_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_75_1;
        }
        function gz$gwx8_XC_75_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_75_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_75_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_75_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '中奖记录']);
                Z([3, 'lucky-draw-wrapper']);
                Z([[6], [[7], [3, 'lotteryInfo']], [3, 'canFetchDrawRecord']]);
                Z([[6], [[7], [3, 'lotteryInfo']], [3, 'drawMethod']]);
                Z([3, 'winRecords']);
                Z([[6], [[7], [3, 'lotteryInfo']], [3, 'lotteryId']]);
                Z([[6], [[7], [3, 'lotteryInfo']], [3, 'statsData']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_75_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_75_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_75 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_75 = true;
        var x = ['./packageCenter/pages/luckyDrawRecords/a/a.wxml', './packageCenter/pages/luckyDrawRecords/luckyDrawRecords.wxml', '../../a/f/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_75_1();
            var h94G = _n('v');
            _rz(z, h94G, 'class', 0, e, s, gg);
            var o04G = _n('v');
            _rz(z, o04G, 'class', 1, e, s, gg);
            var lC5G = _n('text');
            _rz(z, lC5G, 'class', 2, e, s, gg);
            var aD5G = _oz(z, 3, e, s, gg);
            _(lC5G, aD5G);
            _(o04G, lC5G);
            var tE5G = _n('v');
            _rz(z, tE5G, 'class', 4, e, s, gg);
            var eF5G = _n('text');
            var bG5G = _oz(z, 5, e, s, gg);
            _(eF5G, bG5G);
            _(tE5G, eF5G);
            var oH5G = _oz(z, 6, e, s, gg);
            _(tE5G, oH5G);
            _(o04G, tE5G);
            var cA5G = _v();
            _(o04G, cA5G);
            if (_oz(z, 7, e, s, gg)) {
                cA5G.wxVkey = 1;
                var xI5G = _mz(z, 'v', ['bindtap', 8, 'class', 1], [], e, s, gg);
                var oJ5G = _n('v');
                var fK5G = _oz(z, 10, e, s, gg);
                _(oJ5G, fK5G);
                _(xI5G, oJ5G);
                var cL5G = _n('v');
                _rz(z, cL5G, 'class', 11, e, s, gg);
                _(xI5G, cL5G);
                _(cA5G, xI5G);
            }
            var oB5G = _v();
            _(o04G, oB5G);
            if (_oz(z, 12, e, s, gg)) {
                oB5G.wxVkey = 1;
                var hM5G = _n('v');
                _rz(z, hM5G, 'class', 13, e, s, gg);
                var oN5G = _v();
                _(hM5G, oN5G);
                var cO5G = function (lQ5G, oP5G, aR5G, gg) {
                    var eT5G = _mz(z, 'v', ['bindtap', 16, 'class', 1, 'data-index', 2], [], lQ5G, oP5G, gg);
                    var bU5G = _oz(z, 19, lQ5G, oP5G, gg);
                    _(eT5G, bU5G);
                    _(aR5G, eT5G);
                    return aR5G;
                };
                oN5G.wxXCkey = 2;
                _2z(z, 14, cO5G, e, s, gg, oN5G, 'item', 'index', 'index');
                _(oB5G, hM5G);
            }
            cA5G.wxXCkey = 1;
            oB5G.wxXCkey = 1;
            _(h94G, o04G);
            var oV5G = _n('v');
            _rz(z, oV5G, 'class', 20, e, s, gg);
            var xW5G = _v();
            _(oV5G, xW5G);
            if (_oz(z, 21, e, s, gg)) {
                xW5G.wxVkey = 1;
                var fY5G = _mz(z, 'cq', ['backStyle', 22, 'bind:onSearch', 1, 'externalClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
                _(xW5G, fY5G);
            }
            var oX5G = _v();
            _(oV5G, oX5G);
            if (_oz(z, 28, e, s, gg)) {
                oX5G.wxVkey = 1;
                var h15G = _v();
                _(oX5G, h15G);
                var o25G = function (o45G, c35G, l55G, gg) {
                    var t75G = _n('v');
                    _rz(z, t75G, 'class', 31, o45G, c35G, gg);
                    var e85G = _n('v');
                    _rz(z, e85G, 'class', 32, o45G, c35G, gg);
                    var b95G = _v();
                    _(e85G, b95G);
                    if (_oz(z, 33, o45G, c35G, gg)) {
                        b95G.wxVkey = 1;
                        var xA6G = _n('v');
                        _rz(z, xA6G, 'class', 34, o45G, c35G, gg);
                        var oB6G = _oz(z, 35, o45G, c35G, gg);
                        _(xA6G, oB6G);
                        _(b95G, xA6G);
                    }
                    var fC6G = _n('v');
                    _rz(z, fC6G, 'class', 36, o45G, c35G, gg);
                    var cD6G = _n('a');
                    _rz(z, cD6G, 'src', 37, o45G, c35G, gg);
                    _(fC6G, cD6G);
                    _(e85G, fC6G);
                    var hE6G = _n('v');
                    _rz(z, hE6G, 'class', 38, o45G, c35G, gg);
                    var oF6G = _oz(z, 39, o45G, c35G, gg);
                    _(hE6G, oF6G);
                    _(e85G, hE6G);
                    var o05G = _v();
                    _(e85G, o05G);
                    if (_oz(z, 40, o45G, c35G, gg)) {
                        o05G.wxVkey = 1;
                        var cG6G = _n('v');
                        _rz(z, cG6G, 'class', 41, o45G, c35G, gg);
                        var oH6G = _oz(z, 42, o45G, c35G, gg);
                        _(cG6G, oH6G);
                        _(o05G, cG6G);
                    } else if (_oz(z, 43, o45G, c35G, gg)) {
                        o05G.wxVkey = 2;
                        var lI6G = _n('v');
                        _rz(z, lI6G, 'class', 44, o45G, c35G, gg);
                        var aJ6G = _oz(z, 45, o45G, c35G, gg);
                        _(lI6G, aJ6G);
                        _(o05G, lI6G);
                    }
                    b95G.wxXCkey = 1;
                    o05G.wxXCkey = 1;
                    _(t75G, e85G);
                    var tK6G = _n('v');
                    _rz(z, tK6G, 'class', 46, o45G, c35G, gg);
                    var eL6G = _v();
                    _(tK6G, eL6G);
                    if (_oz(z, 47, o45G, c35G, gg)) {
                        eL6G.wxVkey = 1;
                        var bM6G = _n('v');
                        _rz(z, bM6G, 'class', 48, o45G, c35G, gg);
                        var xO6G = _n('v');
                        _rz(z, xO6G, 'class', 49, o45G, c35G, gg);
                        var oP6G = _oz(z, 50, o45G, c35G, gg);
                        _(xO6G, oP6G);
                        _(bM6G, xO6G);
                        var oN6G = _v();
                        _(bM6G, oN6G);
                        if (_oz(z, 51, o45G, c35G, gg)) {
                            oN6G.wxVkey = 1;
                            var fQ6G = _n('v');
                            _rz(z, fQ6G, 'class', 52, o45G, c35G, gg);
                            var cR6G = _oz(z, 53, o45G, c35G, gg);
                            _(fQ6G, cR6G);
                            _(oN6G, fQ6G);
                        }
                        oN6G.wxXCkey = 1;
                        _(eL6G, bM6G);
                        var hS6G = _n('v');
                        _rz(z, hS6G, 'class', 54, o45G, c35G, gg);
                        var oT6G = _oz(z, 55, o45G, c35G, gg);
                        _(hS6G, oT6G);
                        _(eL6G, hS6G);
                    } else if (_oz(z, 56, o45G, c35G, gg)) {
                        eL6G.wxVkey = 2;
                        var cU6G = _n('v');
                        _rz(z, cU6G, 'class', 57, o45G, c35G, gg);
                        var oV6G = _oz(z, 58, o45G, c35G, gg);
                        _(cU6G, oV6G);
                        _(eL6G, cU6G);
                    } else if (_oz(z, 59, o45G, c35G, gg)) {
                        eL6G.wxVkey = 3;
                        var lW6G = _n('v');
                        _rz(z, lW6G, 'class', 60, o45G, c35G, gg);
                        var aX6G = _oz(z, 61, o45G, c35G, gg);
                        _(lW6G, aX6G);
                        _(eL6G, lW6G);
                    } else {
                        eL6G.wxVkey = 4;
                        var tY6G = _n('v');
                        _rz(z, tY6G, 'class', 62, o45G, c35G, gg);
                        var eZ6G = _oz(z, 63, o45G, c35G, gg);
                        _(tY6G, eZ6G);
                        _(eL6G, tY6G);
                    }
                    eL6G.wxXCkey = 1;
                    _(t75G, tK6G);
                    _(l55G, t75G);
                    return l55G;
                };
                h15G.wxXCkey = 4;
                _2z(z, 29, o25G, e, s, gg, h15G, 'item', 'index', 'recordSn');
                var cZ5G = _v();
                _(oX5G, cZ5G);
                if (_oz(z, 64, e, s, gg)) {
                    cZ5G.wxVkey = 1;
                    var b16G = _mz(z, 'v', ['bindtap', 65, 'class', 1], [], e, s, gg);
                    var o26G = _oz(z, 67, e, s, gg);
                    _(b16G, o26G);
                    _(cZ5G, b16G);
                }
                cZ5G.wxXCkey = 1;
            } else if (_oz(z, 68, e, s, gg)) {
                oX5G.wxVkey = 2;
                var x36G = _n('v');
                _rz(z, x36G, 'class', 69, e, s, gg);
                var o46G = _mz(z, 'bw', ['exClsExternalClass', 70, 'hintText', 1, 'type', 2], [], e, s, gg);
                _(x36G, o46G);
                var f56G = _n('v');
                _rz(z, f56G, 'class', 73, e, s, gg);
                _(x36G, f56G);
                _(oX5G, x36G);
            }
            xW5G.wxXCkey = 1;
            xW5G.wxXCkey = 3;
            oX5G.wxXCkey = 1;
            oX5G.wxXCkey = 3;
            oX5G.wxXCkey = 3;
            _(h94G, oV5G);
            _(r, h94G);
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
            var z = gz$gwx8_XC_75_2();
            var h76G = _n('r');
            _rz(z, h76G, 'style', 0, e, s, gg);
            var o86G = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(h76G, o86G);
            var c96G = _n('v');
            _rz(z, c96G, 'class', 2, e, s, gg);
            var o06G = e_[x[1]].j;
            var lA7G = _mz(z, 'ke', ['canFetchDrawRecord', 3, 'drawMethod', 1, 'id', 2, 'lotteryId', 3, 'lotteryStatsData', 4], [], e, s, gg);
            _(c96G, lA7G);
            _ic(x[2], e_, x[1], e, s, c96G, gg);
            var aB7G = _n('t');
            _(c96G, aB7G);
            o06G.pop();
            _(h76G, c96G);
            _(r, h76G);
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
                g = '$gwx8_XC_75';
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
    $gwx8_XC_75();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/luckyDrawRecords/a/a.wxml'] = [$gwx8_XC_75, './packageCenter/pages/luckyDrawRecords/a/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/luckyDrawRecords/a/a.wxml'] = $gwx8_XC_75('./packageCenter/pages/luckyDrawRecords/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/luckyDrawRecords/luckyDrawRecords.wxml'] = [$gwx8_XC_75, './packageCenter/pages/luckyDrawRecords/luckyDrawRecords.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/luckyDrawRecords/luckyDrawRecords.wxml'] = $gwx8_XC_75('./packageCenter/pages/luckyDrawRecords/luckyDrawRecords.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/luckyDrawRecords/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'hmg{background-color:#fff}\n.',
            [1],
            'b4s{align-items:center;display:flex;line-height:1;min-height:',
            [0, 96],
            ';padding:0 ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'b4s .',
            [1],
            'baf{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'b4s .',
            [1],
            'ctq{color:#9c9c9c;flex-grow:1;font-size:',
            [0, 28],
            ';margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'b4s .',
            [1],
            'b8c,.',
            [1],
            'b4s .',
            [1],
            'ctq wx-text{color:#58595b}\n.',
            [1],
            'b4s .',
            [1],
            'b8c{align-items:center;display:flex;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'b4s .',
            [1],
            'b8c .',
            [1],
            'dlp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c608.png.slim.png");margin-left:',
            [0, 4],
            '}\n.',
            [1],
            'b4s .',
            [1],
            'b8c .',
            [1],
            'dlp,.',
            [1],
            'b4s .',
            [1],
            'b8c .',
            [1],
            'dlp.',
            [1],
            'hmh{background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 20],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'b4s .',
            [1],
            'b8c .',
            [1],
            'dlp.',
            [1],
            'hmh{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0057.png.slim.png")}\n.',
            [1],
            'b4s .',
            [1],
            'cxm{background:#fff;border-radius:',
            [0, 8],
            ';box-shadow:0 0 ',
            [0, 16],
            ' 0 rgba(0,0,0,.2);padding:0 ',
            [0, 24],
            ';position:absolute;right:',
            [0, 32],
            ';top:',
            [0, 80],
            ';z-index:99999}\n.',
            [1],
            'b4s .',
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
            'b4s .',
            [1],
            'cxm .',
            [1],
            'by1:first-child{border-bottom:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'b4s .',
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
            'hmi{margin:0 ',
            [0, 32],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'l7{border-top:1px solid rgba(0,0,0,.03);color:#58595b;display:flex;font-size:',
            [0, 26],
            ';justify-content:space-between;line-height:1;margin-left:',
            [0, 32],
            ';min-height:',
            [0, 90],
            ';padding-right:',
            [0, 32],
            '}\n.',
            [1],
            'l7.',
            [1],
            'uh{border-top:none}\n.',
            [1],
            'l7 .',
            [1],
            'left{align-items:center;display:flex;margin-right:',
            [0, 32],
            '}\n.',
            [1],
            'l7 .',
            [1],
            'left .',
            [1],
            'aic{text-align:center;width:',
            [0, 72],
            '}\n.',
            [1],
            'l7 .',
            [1],
            'left .',
            [1],
            'h{border-radius:',
            [0, 4],
            ';height:',
            [0, 40],
            ';overflow:hidden;position:relative;width:',
            [0, 40],
            '}\n.',
            [1],
            'l7 .',
            [1],
            'left .',
            [1],
            'h::after{background:rgba(0,0,0,.03);content:"";height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%}\n.',
            [1],
            'l7 .',
            [1],
            'left .',
            [1],
            'h{margin-right:',
            [0, 12],
            '}\n.',
            [1],
            'l7 .',
            [1],
            'left .',
            [1],
            'h wx-image{display:block;height:',
            [0, 40],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'l7 .',
            [1],
            'left .',
            [1],
            'j{line-height:',
            [0, 40],
            ';max-width:',
            [0, 130],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'l7 .',
            [1],
            'left .',
            [1],
            'd1{color:#9c9c9c;margin-left:',
            [0, 4],
            ';white-space:nowrap}\n.',
            [1],
            'l7 .',
            [1],
            'right{align-items:flex-end;display:flex;flex-direction:column;justify-content:center;line-height:',
            [0, 38],
            ';width:',
            [0, 286],
            '}\n.',
            [1],
            'l7 .',
            [1],
            'right .',
            [1],
            'f6,.',
            [1],
            'l7 .',
            [1],
            'right .',
            [1],
            'f6 .',
            [1],
            'ct0{align-items:center;display:flex}\n.',
            [1],
            'l7 .',
            [1],
            'right .',
            [1],
            'f6 .',
            [1],
            'ct0{background:rgba(7,193,96,.1);border-radius:',
            [0, 4],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 24],
            ';height:',
            [0, 32],
            ';margin-left:',
            [0, 8],
            ';padding:0 ',
            [0, 4],
            '}\n.',
            [1],
            'l7 .',
            [1],
            'right .',
            [1],
            'bd{color:#151516;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'l7 .',
            [1],
            'right .',
            [1],
            'bd.',
            [1],
            'hmj{max-width:',
            [0, 194],
            '}\n.',
            [1],
            'l7 .',
            [1],
            'right .',
            [1],
            'hmk{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'l7 .',
            [1],
            'right .',
            [1],
            'bw{color:#9c9c9c;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'am-{align-items:center;border-top:1px solid rgba(0,0,0,.03);color:#9c9c9c;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 76],
            ';justify-content:center}\n.',
            [1],
            'am-::after{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/8c80.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 14],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 22],
            '}\n.',
            [1],
            'acb{position:static}\n.',
            [1],
            'hml{height:',
            [0, 50],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/luckyDrawRecords/a/a.wxss:1:1838)',
        {
            path: './packageCenter/pages/luckyDrawRecords/a/a.wxss'
        }
    );
    __wxAppCode__['packageCenter/pages/luckyDrawRecords/luckyDrawRecords.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'aiy{background-color:#fff;line-height:1;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'aiy:first-child{margin-top:0}\n.',
            [1],
            'aiy .',
            [1],
            'b4s{min-height:',
            [0, 96],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'b4s:not(.',
            [1],
            'ctp){border-bottom:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'aiy .',
            [1],
            'b4s{align-items:center;display:flex}\n.',
            [1],
            'aiy .',
            [1],
            'b4s .',
            [1],
            'baf{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 32],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'b4s .',
            [1],
            'ctq{color:#9c9c9c;flex-grow:1;font-size:',
            [0, 28],
            ';line-height:',
            [0, 32],
            ';margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'b4s .',
            [1],
            'ctq wx-text{color:#58595b}\n.',
            [1],
            'aiy .',
            [1],
            'b4s .',
            [1],
            'aa{align-items:center;border:',
            [0, 2],
            ' solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 50],
            ';padding:0 ',
            [0, 12],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'ctr{padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'ctt .',
            [1],
            'ctr,.',
            [1],
            'ctu .',
            [1],
            'ctr{padding-bottom:',
            [0, 32],
            '}\n.',
            [1],
            'bc{margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'bc.',
            [1],
            'uh{margin-top:0}\n.',
            [1],
            'vy{display:flex;font-size:',
            [0, 28],
            ';line-height:',
            [0, 36],
            ';margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'vy:first-child{margin-top:0}\n.',
            [1],
            'vy .',
            [1],
            'lj{color:#58595b;flex-shrink:0;width:',
            [0, 244],
            '}\n.',
            [1],
            'vy .',
            [1],
            'lk{color:#151516;flex-grow:1}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/luckyDrawRecords/luckyDrawRecords.wxss:1:420)',
        {
            path: './packageCenter/pages/luckyDrawRecords/luckyDrawRecords.wxss'
        }
    );
}
