$gwx19_XC_75 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_75 || [];
        function gz$gwx19_XC_75_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_75_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_75_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_75_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'gm-']);
                Z([3, 'ahf']);
                Z([3, 'gh']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'dy']);
                Z([3, 'j']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([3, 'e0b']);
                Z([3, '累计推荐佣金']);
                Z([3, 'e0c']);
                Z([a, [3, '￥'], [[6], [[7], [3, 'item']], [3, 'totalCommission']]]);
                Z([3, 'ev']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_75_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_75_1;
        }
        function gz$gwx19_XC_75_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_75_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_75_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_75_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '佣金明细']);
                Z([3, 'eu7']);
                Z([3, 'bun']);
                Z([3, 'tab-wrap']);
                Z([[7], [3, 'TAb_LIST']]);
                Z([3, 'index']);
                Z([3, 'handleChangeTab']);
                Z([
                    a,
                    [3, 'tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'tabType']],
                            [[6], [[7], [3, 'item']], [3, 'type']]
                        ],
                        [1, 'a0l'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'tracking']]);
                Z([[6], [[7], [3, 'item']], [3, 'type']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'name']]]);
                Z([3, 'cvf']);
                Z([3, 'dl']);
                Z([a, [[6], [[6], [[7], [3, 'TYPE_CONTENT']], [[7], [3, 'tabType']]], [3, 'title']]]);
                Z([3, 'Ko']);
                Z([3, 'wx/78cd.png']);
                Z([3, 'e0d']);
                Z([1, false]);
                Z([3, 'gr']);
                Z([a, [[6], [[6], [[7], [3, 'TYPE_CONTENT']], [[7], [3, 'tabType']]], [3, 'content']]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'tabType']],
                    [[6], [[7], [3, 'AMOUNT_TYPE']], [3, 'HELP_SELL']]
                ]);
                Z([3, 'dt']);
                Z([3, 'bz6']);
                Z([3, 'g5']);
                Z([3, '¥']);
                Z([a, [[7], [3, 'helpSellCommIn']]]);
                Z([3, 'kn']);
                Z([3, '帮卖佣金']);
                Z(z[23]);
                Z(z[24]);
                Z([a, [[7], [3, 'helpSellOrderAmount']]]);
                Z(z[27]);
                Z([3, '帮卖金额']);
                Z(z[23]);
                Z(z[24]);
                Z([a, [[7], [3, 'orderCnt']]]);
                Z(z[27]);
                Z([3, '帮卖订单数(单)']);
                Z([
                    [2, '==='],
                    [[7], [3, 'tabType']],
                    [[6], [[7], [3, 'AMOUNT_TYPE']], [3, 'RECOMMEND']]
                ]);
                Z(z[22]);
                Z(z[23]);
                Z(z[24]);
                Z(z[25]);
                Z([a, [[7], [3, 'recHelpSellCommIn']]]);
                Z(z[27]);
                Z([3, '累计获得佣金']);
                Z(z[23]);
                Z(z[24]);
                Z([a, [[7], [3, 'recHelpSellCommRate']], [3, '%']]);
                Z(z[27]);
                Z([3, '推荐佣金比例']);
                Z(z[23]);
                Z(z[24]);
                Z([a, [[7], [3, 'recHelpSellTotCnt']]]);
                Z(z[27]);
                Z([3, '累计推荐人次']);
                Z([
                    [2, '==='],
                    [[7], [3, 'tabType']],
                    [[6], [[7], [3, 'AMOUNT_TYPE']], [3, 'EXCLUSIVE']]
                ]);
                Z(z[22]);
                Z(z[23]);
                Z(z[24]);
                Z(z[25]);
                Z([a, [[7], [3, 'extSupplyCommIn']]]);
                Z(z[27]);
                Z([3, '专属佣金']);
                Z(z[23]);
                Z(z[24]);
                Z([a, [[7], [3, 'extSupplyRate']], z[49][2]]);
                Z(z[27]);
                Z([3, '专属佣金比例']);
                Z(z[39]);
                Z([3, 'Iz']);
                Z([3, 'e0e']);
                Z([3, 'wx/42cc']);
                Z([3, 'e0f']);
                Z(z[18]);
                Z([3, 'e0g']);
                Z([3, 'e0h']);
                Z([3, '分渠道推广数据 ']);
                Z([[6], [[7], [3, 'freqShowStore']], [[6], [[7], [3, 'FREQUENCY_SHOW_KEY']], [3, 'helpSellChannelDataTip']]]);
                Z([3, 'ly']);
                Z([3, 'e0i']);
                Z([3, '查看不同渠道下分享我的推广主页的数据情况']);
                Z([3, 'wx/0d42']);
                Z([3, 'e0j']);
                Z(z[18]);
                Z([3, 't']);
                Z([3, 'dd']);
                Z([3, ' 推荐的帮卖团长']);
                Z([3, 'e0k']);
                Z([3, '(数据每天更新1次)']);
                Z([3, 'aea']);
                Z([3, 'background-color: rgba(0,0,0,0.03);']);
                Z([3, 'handleSearch']);
                Z([3, 'no-margin-search']);
                Z([3, '搜索帮卖团长昵称（仅支持精确搜索）']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([3, 'z']);
                Z([
                    a,
                    [3, 'cl5 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isCommDesc']],
                        [1, 'e0p'],
                        [1, '']
                    ]
                ]);
                Z([3, 'Kn']);
                Z([3, 'di8']);
                Z([3, '累计推荐佣金从高到低']);
                Z([[7], [3, 'isCommDesc']]);
                Z([3, 'wx/6d2f']);
                Z([3, 'c9k']);
                Z(z[18]);
                Z([
                    a,
                    z[99][1],
                    [
                        [2, '?:'],
                        [[7], [3, 'filterCondition']],
                        [1, 'e0p'],
                        [1, '']
                    ]
                ]);
                Z([3, 'Km']);
                Z([3, 'di8 ']);
                Z([3, '只看累计推荐佣金＞0']);
                Z([[7], [3, 'filterCondition']]);
                Z(z[104]);
                Z(z[105]);
                Z(z[18]);
                Z([
                    [2, '||'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'listData']], [3, 'length']],
                        [1, 0]
                    ],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'eu-']);
                Z([3, 'Ja']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z(z[6]);
                Z([3, 'Kp']);
                Z([[7], [3, 'index']]);
                Z(z[125]);
                Z([[7], [3, 'item']]);
                Z(z[21]);
                Z([3, 'e0l']);
                Z([3, 'fo']);
                Z([[6], [[7], [3, 'helpSellInfo']], [3, 'hasMore']]);
                Z([[6], [[7], [3, 'helpSellInfo']], [3, 'loadMoreError']]);
                Z([[6], [[7], [3, 'helpSellInfo']], [3, 'isLoading']]);
                Z(z[120]);
                Z(z[121]);
                Z([[6], [[7], [3, 'helpSellInfo']], [3, 'list']]);
                Z(z[6]);
                Z([3, 'ac1']);
                Z([3, 'gh']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'dy']);
                Z([3, 'j']);
                Z([3, 'e0n']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'item']], [3, 'isHelpSell']]
                ]);
                Z([3, 'lj']);
                Z([3, '无帮卖关系']);
                Z([3, 'e0b']);
                Z([3, 'eoh']);
                Z([3, '帮卖佣金 ']);
                Z([3, 'll']);
                Z([a, [3, '￥'], [[6], [[7], [3, 'item']], [3, 'helpSellCommYuan']]]);
                Z(z[150]);
                Z([a, [3, '帮卖金额 ¥'], [[6], [[7], [3, 'item']], [3, 'helpSellAmtYuan']]]);
                Z(z[150]);
                Z([a, [3, '帮卖订单数 '], [[6], [[7], [3, 'item']], [3, 'helpSellCnt']]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '==='],
                                [[7], [3, 'tabType']],
                                [[6], [[7], [3, 'AMOUNT_TYPE']], [3, 'RECOMMEND']]
                            ],
                            [
                                [2, '!'],
                                [[6], [[7], [3, 'listData']], [3, 'length']]
                            ]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'hasMore']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无满足条件的团长']);
                Z([[7], [3, 'showIntroModal']]);
                Z(z[15]);
                Z([3, 'inner']);
                Z([3, 'e0o']);
                Z([3, 'dac']);
                Z([a, [[6], [[6], [[7], [3, 'TYPE_CONTENT']], [[7], [3, 'tabType']]], [3, 'modalContent']]]);
                Z(z[15]);
                Z([3, 'btn']);
                Z([3, '知道了']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_75_2);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_75_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_75 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_75 = true;
        var x = ['./packageHelpSell/pages/recHelpSellerManage/a/a.wxml', './packageHelpSell/pages/recHelpSellerManage/recHelpSellerManage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_75_1();
            var hU6E = _n('v');
            _rz(z, hU6E, 'class', 0, e, s, gg);
            var oV6E = _mz(z, 'v', ['catchtap', 1, 'class', 1], [], e, s, gg);
            var cW6E = _mz(z, 'j', ['externalClass', 3, 'src', 1], [], e, s, gg);
            _(oV6E, cW6E);
            _(hU6E, oV6E);
            var oX6E = _n('v');
            _rz(z, oX6E, 'class', 5, e, s, gg);
            var lY6E = _n('v');
            _rz(z, lY6E, 'class', 6, e, s, gg);
            var aZ6E = _oz(z, 7, e, s, gg);
            _(lY6E, aZ6E);
            _(oX6E, lY6E);
            var t16E = _n('v');
            _rz(z, t16E, 'class', 8, e, s, gg);
            var e26E = _oz(z, 9, e, s, gg);
            _(t16E, e26E);
            var b36E = _n('text');
            _rz(z, b36E, 'class', 10, e, s, gg);
            var o46E = _oz(z, 11, e, s, gg);
            _(b36E, o46E);
            _(t16E, b36E);
            _(oX6E, t16E);
            _(hU6E, oX6E);
            var x56E = _n('v');
            _rz(z, x56E, 'class', 12, e, s, gg);
            _(hU6E, x56E);
            _(r, hU6E);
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
            var z = gz$gwx19_XC_75_2();
            var f76E = _n('r');
            _rz(z, f76E, 'style', 0, e, s, gg);
            var o06E = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(f76E, o06E);
            var cA7E = _n('v');
            _rz(z, cA7E, 'class', 2, e, s, gg);
            var lC7E = _n('v');
            _rz(z, lC7E, 'class', 3, e, s, gg);
            var tE7E = _n('v');
            _rz(z, tE7E, 'class', 4, e, s, gg);
            var eF7E = _v();
            _(tE7E, eF7E);
            var bG7E = function (xI7E, oH7E, oJ7E, gg) {
                var cL7E = _mz(z, 'v', ['bindtap', 7, 'class', 1, 'data-tracking', 2, 'data-type', 3], [], xI7E, oH7E, gg);
                var hM7E = _oz(z, 11, xI7E, oH7E, gg);
                _(cL7E, hM7E);
                _(oJ7E, cL7E);
                return oJ7E;
            };
            eF7E.wxXCkey = 2;
            _2z(z, 5, bG7E, e, s, gg, eF7E, 'item', 'index', 'index');
            _(lC7E, tE7E);
            var oN7E = _n('v');
            _rz(z, oN7E, 'class', 12, e, s, gg);
            var cO7E = _n('v');
            _rz(z, cO7E, 'class', 13, e, s, gg);
            var oP7E = _oz(z, 14, e, s, gg);
            _(cO7E, oP7E);
            _(oN7E, cO7E);
            var lQ7E = _mz(z, 'a', ['bindtap', 15, 'src', 1, 'vClass', 2, 'webp', 3], [], e, s, gg);
            _(oN7E, lQ7E);
            _(lC7E, oN7E);
            var aR7E = _n('v');
            _rz(z, aR7E, 'class', 19, e, s, gg);
            var tS7E = _oz(z, 20, e, s, gg);
            _(aR7E, tS7E);
            _(lC7E, aR7E);
            var aD7E = _v();
            _(lC7E, aD7E);
            if (_oz(z, 21, e, s, gg)) {
                aD7E.wxVkey = 1;
                var eT7E = _n('v');
                _rz(z, eT7E, 'class', 22, e, s, gg);
                var bU7E = _n('v');
                _rz(z, bU7E, 'class', 23, e, s, gg);
                var oV7E = _n('v');
                _rz(z, oV7E, 'class', 24, e, s, gg);
                var xW7E = _n('text');
                var oX7E = _oz(z, 25, e, s, gg);
                _(xW7E, oX7E);
                _(oV7E, xW7E);
                var fY7E = _oz(z, 26, e, s, gg);
                _(oV7E, fY7E);
                _(bU7E, oV7E);
                var cZ7E = _n('v');
                _rz(z, cZ7E, 'class', 27, e, s, gg);
                var h17E = _oz(z, 28, e, s, gg);
                _(cZ7E, h17E);
                _(bU7E, cZ7E);
                _(eT7E, bU7E);
                var o27E = _n('v');
                _rz(z, o27E, 'class', 29, e, s, gg);
                var c37E = _n('v');
                _rz(z, c37E, 'class', 30, e, s, gg);
                var o47E = _oz(z, 31, e, s, gg);
                _(c37E, o47E);
                _(o27E, c37E);
                var l57E = _n('v');
                _rz(z, l57E, 'class', 32, e, s, gg);
                var a67E = _oz(z, 33, e, s, gg);
                _(l57E, a67E);
                _(o27E, l57E);
                _(eT7E, o27E);
                var t77E = _n('v');
                _rz(z, t77E, 'class', 34, e, s, gg);
                var e87E = _n('v');
                _rz(z, e87E, 'class', 35, e, s, gg);
                var b97E = _oz(z, 36, e, s, gg);
                _(e87E, b97E);
                _(t77E, e87E);
                var o07E = _n('v');
                _rz(z, o07E, 'class', 37, e, s, gg);
                var xA8E = _oz(z, 38, e, s, gg);
                _(o07E, xA8E);
                _(t77E, o07E);
                _(eT7E, t77E);
                _(aD7E, eT7E);
            } else if (_oz(z, 39, e, s, gg)) {
                aD7E.wxVkey = 2;
                var oB8E = _n('v');
                _rz(z, oB8E, 'class', 40, e, s, gg);
                var fC8E = _n('v');
                _rz(z, fC8E, 'class', 41, e, s, gg);
                var cD8E = _n('v');
                _rz(z, cD8E, 'class', 42, e, s, gg);
                var hE8E = _n('text');
                var oF8E = _oz(z, 43, e, s, gg);
                _(hE8E, oF8E);
                _(cD8E, hE8E);
                var cG8E = _oz(z, 44, e, s, gg);
                _(cD8E, cG8E);
                _(fC8E, cD8E);
                var oH8E = _n('v');
                _rz(z, oH8E, 'class', 45, e, s, gg);
                var lI8E = _oz(z, 46, e, s, gg);
                _(oH8E, lI8E);
                _(fC8E, oH8E);
                _(oB8E, fC8E);
                var aJ8E = _n('v');
                _rz(z, aJ8E, 'class', 47, e, s, gg);
                var tK8E = _n('v');
                _rz(z, tK8E, 'class', 48, e, s, gg);
                var eL8E = _oz(z, 49, e, s, gg);
                _(tK8E, eL8E);
                _(aJ8E, tK8E);
                var bM8E = _n('v');
                _rz(z, bM8E, 'class', 50, e, s, gg);
                var oN8E = _oz(z, 51, e, s, gg);
                _(bM8E, oN8E);
                _(aJ8E, bM8E);
                _(oB8E, aJ8E);
                var xO8E = _n('v');
                _rz(z, xO8E, 'class', 52, e, s, gg);
                var oP8E = _n('v');
                _rz(z, oP8E, 'class', 53, e, s, gg);
                var fQ8E = _oz(z, 54, e, s, gg);
                _(oP8E, fQ8E);
                _(xO8E, oP8E);
                var cR8E = _n('v');
                _rz(z, cR8E, 'class', 55, e, s, gg);
                var hS8E = _oz(z, 56, e, s, gg);
                _(cR8E, hS8E);
                _(xO8E, cR8E);
                _(oB8E, xO8E);
                _(aD7E, oB8E);
            } else if (_oz(z, 57, e, s, gg)) {
                aD7E.wxVkey = 3;
                var oT8E = _n('v');
                _rz(z, oT8E, 'class', 58, e, s, gg);
                var cU8E = _n('v');
                _rz(z, cU8E, 'class', 59, e, s, gg);
                var oV8E = _n('v');
                _rz(z, oV8E, 'class', 60, e, s, gg);
                var lW8E = _n('text');
                var aX8E = _oz(z, 61, e, s, gg);
                _(lW8E, aX8E);
                _(oV8E, lW8E);
                var tY8E = _oz(z, 62, e, s, gg);
                _(oV8E, tY8E);
                _(cU8E, oV8E);
                var eZ8E = _n('v');
                _rz(z, eZ8E, 'class', 63, e, s, gg);
                var b18E = _oz(z, 64, e, s, gg);
                _(eZ8E, b18E);
                _(cU8E, eZ8E);
                _(oT8E, cU8E);
                var o28E = _n('v');
                _rz(z, o28E, 'class', 65, e, s, gg);
                var x38E = _n('v');
                _rz(z, x38E, 'class', 66, e, s, gg);
                var o48E = _oz(z, 67, e, s, gg);
                _(x38E, o48E);
                _(o28E, x38E);
                var f58E = _n('v');
                _rz(z, f58E, 'class', 68, e, s, gg);
                var c68E = _oz(z, 69, e, s, gg);
                _(f58E, c68E);
                _(o28E, f58E);
                _(oT8E, o28E);
                _(aD7E, oT8E);
            }
            aD7E.wxXCkey = 1;
            _(cA7E, lC7E);
            var oB7E = _v();
            _(cA7E, oB7E);
            if (_oz(z, 70, e, s, gg)) {
                oB7E.wxVkey = 1;
                var o88E = _mz(z, 'v', ['bindtap', 71, 'class', 1], [], e, s, gg);
                var c98E = _mz(z, 'a', ['src', 73, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(o88E, c98E);
                var o08E = _n('v');
                _rz(z, o08E, 'class', 76, e, s, gg);
                var lA9E = _n('v');
                _rz(z, lA9E, 'class', 77, e, s, gg);
                var tC9E = _oz(z, 78, e, s, gg);
                _(lA9E, tC9E);
                var aB9E = _v();
                _(lA9E, aB9E);
                if (_oz(z, 79, e, s, gg)) {
                    aB9E.wxVkey = 1;
                    var eD9E = _n('v');
                    _rz(z, eD9E, 'class', 80, e, s, gg);
                    _(aB9E, eD9E);
                }
                aB9E.wxXCkey = 1;
                _(o08E, lA9E);
                var bE9E = _n('v');
                _rz(z, bE9E, 'class', 81, e, s, gg);
                var oF9E = _oz(z, 82, e, s, gg);
                _(bE9E, oF9E);
                _(o08E, bE9E);
                _(o88E, o08E);
                var xG9E = _mz(z, 'a', ['src', 83, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(o88E, xG9E);
                _(oB7E, o88E);
                var oH9E = _n('v');
                _rz(z, oH9E, 'class', 86, e, s, gg);
                var fI9E = _n('v');
                _rz(z, fI9E, 'class', 87, e, s, gg);
                var cJ9E = _oz(z, 88, e, s, gg);
                _(fI9E, cJ9E);
                var hK9E = _n('text');
                _rz(z, hK9E, 'class', 89, e, s, gg);
                var oL9E = _oz(z, 90, e, s, gg);
                _(hK9E, oL9E);
                _(fI9E, hK9E);
                _(oH9E, fI9E);
                _(oB7E, oH9E);
                var cM9E = _n('v');
                _rz(z, cM9E, 'class', 91, e, s, gg);
                var oN9E = _mz(z, 'cq', ['backStyle', 92, 'bind:onSearch', 1, 'customClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
                _(cM9E, oN9E);
                _(oB7E, cM9E);
                var lO9E = _n('v');
                _rz(z, lO9E, 'class', 98, e, s, gg);
                var aP9E = _n('v');
                _rz(z, aP9E, 'class', 99, e, s, gg);
                var eR9E = _mz(z, 'v', ['bindtap', 100, 'class', 1], [], e, s, gg);
                var bS9E = _oz(z, 102, e, s, gg);
                _(eR9E, bS9E);
                _(aP9E, eR9E);
                var tQ9E = _v();
                _(aP9E, tQ9E);
                if (_oz(z, 103, e, s, gg)) {
                    tQ9E.wxVkey = 1;
                    var oT9E = _mz(z, 'a', ['src', 104, 'vClass', 1, 'webp', 2], [], e, s, gg);
                    _(tQ9E, oT9E);
                }
                tQ9E.wxXCkey = 1;
                tQ9E.wxXCkey = 3;
                _(lO9E, aP9E);
                var xU9E = _n('v');
                _rz(z, xU9E, 'class', 107, e, s, gg);
                var fW9E = _mz(z, 'v', ['bindtap', 108, 'class', 1], [], e, s, gg);
                var cX9E = _oz(z, 110, e, s, gg);
                _(fW9E, cX9E);
                _(xU9E, fW9E);
                var oV9E = _v();
                _(xU9E, oV9E);
                if (_oz(z, 111, e, s, gg)) {
                    oV9E.wxVkey = 1;
                    var hY9E = _mz(z, 'a', ['src', 112, 'vClass', 1, 'webp', 2], [], e, s, gg);
                    _(oV9E, hY9E);
                }
                oV9E.wxXCkey = 1;
                oV9E.wxXCkey = 3;
                _(lO9E, xU9E);
                _(oB7E, lO9E);
                var h78E = _v();
                _(oB7E, h78E);
                if (_oz(z, 115, e, s, gg)) {
                    h78E.wxVkey = 1;
                    var oZ9E = _n('v');
                    _rz(z, oZ9E, 'class', 116, e, s, gg);
                    var c19E = _mz(z, 's', ['bind:loadMore', 117, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                    var o29E = _v();
                    _(c19E, o29E);
                    var l39E = function (t59E, a49E, e69E, gg) {
                        var o89E = _mz(z, 'v', ['bindtap', 124, 'data-index', 1], [], t59E, a49E, gg);
                        var x99E = _mz(z, 'oo', ['index', 126, 'item', 1], [], t59E, a49E, gg);
                        _(o89E, x99E);
                        _(e69E, o89E);
                        return e69E;
                    };
                    o29E.wxXCkey = 4;
                    _2z(z, 122, l39E, e, s, gg, o29E, 'item', 'index', 'index');
                    _(oZ9E, c19E);
                    _(h78E, oZ9E);
                }
                h78E.wxXCkey = 1;
                h78E.wxXCkey = 3;
            } else if (_oz(z, 128, e, s, gg)) {
                oB7E.wxVkey = 2;
                var o09E = _n('v');
                _rz(z, o09E, 'class', 129, e, s, gg);
                var fA0E = _mz(z, 's', ['bind:loadMore', 130, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var cB0E = _v();
                _(fA0E, cB0E);
                var hC0E = function (cE0E, oD0E, oF0E, gg) {
                    var aH0E = _n('v');
                    _rz(z, aH0E, 'class', 138, cE0E, oD0E, gg);
                    var tI0E = _n('v');
                    _rz(z, tI0E, 'class', 139, cE0E, oD0E, gg);
                    var eJ0E = _mz(z, 'j', ['externalClass', 140, 'src', 1], [], cE0E, oD0E, gg);
                    _(tI0E, eJ0E);
                    _(aH0E, tI0E);
                    var bK0E = _n('v');
                    _rz(z, bK0E, 'class', 142, cE0E, oD0E, gg);
                    var oL0E = _n('v');
                    _rz(z, oL0E, 'class', 143, cE0E, oD0E, gg);
                    var oN0E = _n('v');
                    _rz(z, oN0E, 'class', 144, cE0E, oD0E, gg);
                    var fO0E = _oz(z, 145, cE0E, oD0E, gg);
                    _(oN0E, fO0E);
                    _(oL0E, oN0E);
                    var xM0E = _v();
                    _(oL0E, xM0E);
                    if (_oz(z, 146, cE0E, oD0E, gg)) {
                        xM0E.wxVkey = 1;
                        var cP0E = _n('v');
                        _rz(z, cP0E, 'class', 147, cE0E, oD0E, gg);
                        var hQ0E = _oz(z, 148, cE0E, oD0E, gg);
                        _(cP0E, hQ0E);
                        _(xM0E, cP0E);
                    }
                    xM0E.wxXCkey = 1;
                    _(bK0E, oL0E);
                    var oR0E = _n('v');
                    _rz(z, oR0E, 'class', 149, cE0E, oD0E, gg);
                    var cS0E = _n('v');
                    _rz(z, cS0E, 'class', 150, cE0E, oD0E, gg);
                    var oT0E = _oz(z, 151, cE0E, oD0E, gg);
                    _(cS0E, oT0E);
                    var lU0E = _n('text');
                    _rz(z, lU0E, 'class', 152, cE0E, oD0E, gg);
                    var aV0E = _oz(z, 153, cE0E, oD0E, gg);
                    _(lU0E, aV0E);
                    _(cS0E, lU0E);
                    _(oR0E, cS0E);
                    var tW0E = _n('v');
                    _rz(z, tW0E, 'class', 154, cE0E, oD0E, gg);
                    var eX0E = _oz(z, 155, cE0E, oD0E, gg);
                    _(tW0E, eX0E);
                    _(oR0E, tW0E);
                    var bY0E = _n('v');
                    _rz(z, bY0E, 'class', 156, cE0E, oD0E, gg);
                    var oZ0E = _oz(z, 157, cE0E, oD0E, gg);
                    _(bY0E, oZ0E);
                    _(oR0E, bY0E);
                    _(bK0E, oR0E);
                    _(aH0E, bK0E);
                    _(oF0E, aH0E);
                    return oF0E;
                };
                cB0E.wxXCkey = 4;
                _2z(z, 136, hC0E, e, s, gg, cB0E, 'item', 'index', 'index');
                _(o09E, fA0E);
                _(oB7E, o09E);
            }
            oB7E.wxXCkey = 1;
            oB7E.wxXCkey = 3;
            oB7E.wxXCkey = 3;
            _(f76E, cA7E);
            var c86E = _v();
            _(f76E, c86E);
            if (_oz(z, 158, e, s, gg)) {
                c86E.wxVkey = 1;
                var x10E = _n('v');
                _rz(z, x10E, 'class', 159, e, s, gg);
                var o20E = _n('bw');
                _rz(z, o20E, 'hintText', 160, e, s, gg);
                _(x10E, o20E);
                _(c86E, x10E);
            }
            var h96E = _v();
            _(f76E, h96E);
            if (_oz(z, 161, e, s, gg)) {
                h96E.wxVkey = 1;
                var f30E = _mz(z, 'c', ['bind:close', 162, 'closeType', 1], [], e, s, gg);
                var c40E = _n('v');
                _rz(z, c40E, 'class', 164, e, s, gg);
                var h50E = _n('v');
                _rz(z, h50E, 'class', 165, e, s, gg);
                var o60E = _oz(z, 166, e, s, gg);
                _(h50E, o60E);
                _(c40E, h50E);
                var c70E = _mz(z, 'v', ['bindtap', 167, 'class', 1], [], e, s, gg);
                var o80E = _oz(z, 169, e, s, gg);
                _(c70E, o80E);
                _(c40E, c70E);
                _(f30E, c40E);
                _(h96E, f30E);
            }
            c86E.wxXCkey = 1;
            c86E.wxXCkey = 3;
            h96E.wxXCkey = 1;
            h96E.wxXCkey = 3;
            _(r, f76E);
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
                g = '$gwx19_XC_75';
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
    $gwx19_XC_75();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/recHelpSellerManage/a/a.wxml'] = [$gwx19_XC_75, './packageHelpSell/pages/recHelpSellerManage/a/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/recHelpSellerManage/a/a.wxml'] = $gwx19_XC_75('./packageHelpSell/pages/recHelpSellerManage/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/recHelpSellerManage/recHelpSellerManage.wxml'] = [$gwx19_XC_75, './packageHelpSell/pages/recHelpSellerManage/recHelpSellerManage.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/recHelpSellerManage/recHelpSellerManage.wxml'] = $gwx19_XC_75('./packageHelpSell/pages/recHelpSellerManage/recHelpSellerManage.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/recHelpSellerManage/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gm-{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 140],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'gm- .',
            [1],
            'gh,.',
            [1],
            'gm- .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';flex-shrink:0;height:',
            [0, 92],
            ';overflow:hidden;width:',
            [0, 92],
            '}\n.',
            [1],
            'gm- .',
            [1],
            'dy{flex:1;line-height:1;margin-left:',
            [0, 24],
            ';width:',
            [0, 100],
            '}\n.',
            [1],
            'gm- .',
            [1],
            'dy .',
            [1],
            'j{font-size:',
            [0, 30],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 498],
            '}\n.',
            [1],
            'gm- .',
            [1],
            'dy .',
            [1],
            'e0b{color:#9c9c9c;font-size:',
            [0, 26],
            ';margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'gm- .',
            [1],
            'dy .',
            [1],
            'e0c{color:#ff6722;margin-left:',
            [0, 10],
            '}\n.',
            [1],
            'gm- .',
            [1],
            'ev{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-repeat:no-repeat;background-size:100% 100%;flex-shrink:0;height:',
            [0, 24],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 24],
            '}\n'
        ],
        undefined,
        {
            path: './packageHelpSell/pages/recHelpSellerManage/a/a.wxss'
        }
    );
    __wxAppCode__['packageHelpSell/pages/recHelpSellerManage/recHelpSellerManage.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'eu7 .',
            [1],
            'bun{background:#fff}\n.',
            [1],
            'eu7 .',
            [1],
            'bun .',
            [1],
            'tab-wrap{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex}\n.',
            [1],
            'eu7 .',
            [1],
            'bun .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 96],
            ';justify-content:center;width:',
            [0, 250],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            'bun .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item.',
            [1],
            'a0l{color:var(--theme-color-green,#07c160);font-weight:700;position:relative}\n.',
            [1],
            'eu7 .',
            [1],
            'bun .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item.',
            [1],
            'a0l::after{background:var(--theme-color-green,#07c160);bottom:',
            [0, -2],
            ';content:"";height:',
            [0, 4],
            ';left:',
            [0, 60],
            ';position:absolute;width:',
            [0, 130],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            'bun .',
            [1],
            'cvf{align-items:center;display:flex;margin-top:',
            [0, 28],
            ';padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            'bun .',
            [1],
            'cvf .',
            [1],
            'dl{color:#151516;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            'bun .',
            [1],
            'cvf .',
            [1],
            'e0d{height:',
            [0, 28],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            'bun .',
            [1],
            'gr{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 12],
            ';padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            'bun .',
            [1],
            'dt{align-items:center;border-top:1px solid rgba(0,0,0,.03);display:flex;margin-top:',
            [0, 28],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            'bun .',
            [1],
            'dt .',
            [1],
            'bz6{flex-grow:1;padding:',
            [0, 32],
            ' 0 ',
            [0, 36],
            ';text-align:center}\n.',
            [1],
            'eu7 .',
            [1],
            'bun .',
            [1],
            'dt .',
            [1],
            'bz6 .',
            [1],
            'g5{color:#151516;font-family:ktt-number;font-size:',
            [0, 36],
            ';line-height:',
            [0, 36],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            'bun .',
            [1],
            'dt .',
            [1],
            'bz6 .',
            [1],
            'g5 wx-text{font-size:',
            [0, 24],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            'bun .',
            [1],
            'dt .',
            [1],
            'bz6 .',
            [1],
            'kn{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            'e0e{align-items:center;background:#fff;display:flex;height:',
            [0, 140],
            ';margin-top:',
            [0, 24],
            ';padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'eu7 .',
            [1],
            'e0e .',
            [1],
            'e0f{height:',
            [0, 56],
            ';width:',
            [0, 56],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            'e0e .',
            [1],
            'e0g{flex-grow:1;margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            'e0e .',
            [1],
            'e0g .',
            [1],
            'e0h{color:#151516;display:inline-block;font-size:',
            [0, 32],
            ';font-weight:700;line-height:1;position:relative}\n.',
            [1],
            'eu7 .',
            [1],
            'e0e .',
            [1],
            'e0g .',
            [1],
            'e0h .',
            [1],
            'ly{background:#fa5151;border-radius:50%;height:',
            [0, 20],
            ';position:absolute;right:',
            [0, -20],
            ';top:',
            [0, -10],
            ';width:',
            [0, 20],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            'e0e .',
            [1],
            'e0g .',
            [1],
            'e0i{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            'e0e .',
            [1],
            'e0j{height:',
            [0, 48],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            't{align-items:center;background:#fff;color:#151516;display:flex;font-size:',
            [0, 32],
            ';font-weight:700;height:',
            [0, 112],
            ';margin-top:',
            [0, 24],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            't .',
            [1],
            'dd{align-items:baseline;display:flex}\n.',
            [1],
            'eu7 .',
            [1],
            't .',
            [1],
            'dd .',
            [1],
            'e0k{color:#9c9c9c;font-size:',
            [0, 24],
            ';font-weight:400;height:',
            [0, 24],
            ';line-height:',
            [0, 24],
            ';margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            'e0l,.',
            [1],
            'eu7 .',
            [1],
            'eu-{padding-bottom:',
            [0, 120],
            '}\n.',
            [1],
            'eu7 .',
            [1],
            'e0l{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'ac1{background-color:#fff;display:flex;padding:',
            [0, 32],
            '}\n.',
            [1],
            'ac1 .',
            [1],
            'gh{height:',
            [0, 76],
            ';width:',
            [0, 76],
            '}\n.',
            [1],
            'ac1 .',
            [1],
            'gh .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:100%;width:100%}\n.',
            [1],
            'ac1 .',
            [1],
            'dy{flex:1;margin-left:',
            [0, 20],
            ';width:',
            [0, 100],
            '}\n.',
            [1],
            'ac1 .',
            [1],
            'j{align-items:center;display:flex}\n.',
            [1],
            'ac1 .',
            [1],
            'j .',
            [1],
            'e0n{font-size:',
            [0, 30],
            ';line-height:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'ac1 .',
            [1],
            'j .',
            [1],
            'lj{border:1px solid rgba(0,0,0,.24);border-radius:',
            [0, 4],
            ';color:#58595b;flex-shrink:0;font-size:',
            [0, 24],
            ';line-height:1;margin-left:',
            [0, 8],
            ';padding:',
            [0, 4],
            ' ',
            [0, 8],
            '}\n.',
            [1],
            'ac1 .',
            [1],
            'e0b{display:flex;flex-wrap:wrap}\n.',
            [1],
            'ac1 .',
            [1],
            'eoh{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:1;margin-right:',
            [0, 16],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'ac1 .',
            [1],
            'eoh .',
            [1],
            'll{color:#ff6722}\n.',
            [1],
            'aea{align-items:center;background-color:#fff;border-top:1px solid rgba(0,0,0,.03);display:flex;justify-content:center;padding-bottom:',
            [0, 24],
            ';padding-top:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'e0o{background:#fff;border-radius:',
            [0, 16],
            ';overflow:hidden;padding:',
            [0, 68],
            ' ',
            [0, 40],
            ' ',
            [0, 40],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'e0o .',
            [1],
            'dac{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            '}\n.',
            [1],
            'e0o .',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;margin-top:',
            [0, 44],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'tt{background:#fff}\n.',
            [1],
            'z{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;justify-content:space-between;padding-bottom:',
            [0, 20],
            ';padding-left:',
            [0, 30],
            ';padding-right:',
            [0, 30],
            '}\n.',
            [1],
            'z .',
            [1],
            'cl5{position:relative}\n.',
            [1],
            'z .',
            [1],
            'cl5 .',
            [1],
            'di8{border:',
            [0, 2],
            ' solid rgba(0,0,0,.08);border-radius:',
            [0, 8],
            ';color:#151516;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 60],
            ';line-height:',
            [0, 60],
            ';text-align:center;width:',
            [0, 334],
            '}\n.',
            [1],
            'z .',
            [1],
            'cl5.',
            [1],
            'e0p .',
            [1],
            'di8{border:1px solid var(--theme-color-green,#07c160);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'z .',
            [1],
            'cl5.',
            [1],
            'e0p .',
            [1],
            'c9k{height:',
            [0, 32],
            ';position:absolute;right:0;top:0;width:',
            [0, 32],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/recHelpSellerManage/recHelpSellerManage.wxss:1:1230)',
        {
            path: './packageHelpSell/pages/recHelpSellerManage/recHelpSellerManage.wxss'
        }
    );
}
