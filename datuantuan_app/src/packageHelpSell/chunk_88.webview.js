$gwx19_XC_87 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_87 || [];
        function gz$gwx19_XC_87_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_87_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_87_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_87_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '管理供货团长']);
                Z([3, 'b69']);
                Z([3, 'bww']);
                Z([3, 'ezd']);
                Z([
                    a,
                    [3, '可帮卖供货团长数上限'],
                    [[7], [3, 'cntLimit']],
                    [3, '，当前已有'],
                    [
                        [2, '+'],
                        [[7], [3, 'auditOwnerCnt']],
                        [[7], [3, 'ownerCnt']]
                    ],
                    [3, '（我的供货团长'],
                    [[7], [3, 'ownerCnt']],
                    [3, '，申请中'],
                    [[7], [3, 'auditOwnerCnt']],
                    [3, '）']
                ]);
                Z([3, 'b9t']);
                Z([3, 'e2d']);
                Z([3, '管理供货团长数量：']);
                Z([3, '1. 删除不常帮卖的供货团长或者撤销长时间未通过的申请 ']);
                Z([3, '2. 提升带货等级，增加可帮卖供货团长数量 ']);
                Z([3, 'goToCargoGrade']);
                Z([3, 'e2e']);
                Z([3, '去提升等级']);
                Z([3, 'tab-wrap']);
                Z([3, 'changeTab']);
                Z([3, 'tab-item']);
                Z([[6], [[7], [3, 'TAB_MAP']], [3, 'HAS']]);
                Z([
                    a,
                    [3, 'a1f '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'activeTab']],
                            [[6], [[7], [3, 'TAB_MAP']], [3, 'HAS']]
                        ],
                        [1, 'a0l'],
                        [1, '']
                    ]
                ]);
                Z([3, '我的供货']);
                Z([3, 'e2c']);
                Z([
                    a,
                    [3, '('],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[7], [3, 'ownerCnt']],
                            [1, 99]
                        ],
                        [1, '99+'],
                        [[7], [3, 'ownerCnt']]
                    ],
                    [3, ')']
                ]);
                Z(z[15]);
                Z(z[16]);
                Z([[6], [[7], [3, 'TAB_MAP']], [3, 'APPLY']]);
                Z([
                    a,
                    z[18][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'activeTab']],
                            [[6], [[7], [3, 'TAB_MAP']], [3, 'APPLY']]
                        ],
                        [1, 'a0l'],
                        [1, '']
                    ]
                ]);
                Z([3, '申请中']);
                Z(z[20]);
                Z([
                    a,
                    z[21][1],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[7], [3, 'auditOwnerCnt']],
                            [1, 99]
                        ],
                        [1, '99+'],
                        [[7], [3, 'auditOwnerCnt']]
                    ],
                    z[21][3]
                ]);
                Z(z[15]);
                Z(z[16]);
                Z([[6], [[7], [3, 'TAB_MAP']], [3, 'NOT']]);
                Z([
                    a,
                    z[18][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'activeTab']],
                            [[6], [[7], [3, 'TAB_MAP']], [3, 'NOT']]
                        ],
                        [1, 'a0l'],
                        [1, '']
                    ]
                ]);
                Z([3, '申请未通过']);
                Z(z[20]);
                Z([
                    a,
                    z[21][1],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[7], [3, 'refuseOwnerCnt']],
                            [1, 99]
                        ],
                        [1, '99+'],
                        [[7], [3, 'refuseOwnerCnt']]
                    ],
                    z[21][3]
                ]);
                Z([[6], [[7], [3, 'listData']], [3, 'length']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'activeTab']],
                        [[6], [[7], [3, 'TAB_MAP']], [3, 'HAS']]
                    ],
                    [1, 7615307],
                    [1, 7615308]
                ]);
                Z([3, 'loadSupplyerData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([1, 400]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'changeSelect']);
                Z([3, 'e2f']);
                Z([[6], [[7], [3, 'item']], [3, 'ownerUserNo']]);
                Z([3, 'd_h']);
                Z([[6], [[7], [3, 'selectMap']], [[6], [[7], [3, 'item']], [3, 'ownerUserNo']]]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'f6']);
                Z([3, 'ahj']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickName']]]);
                Z([[6], [[7], [3, 'item']], [3, 'remark']]);
                Z([a, z[21][1], [[6], [[7], [3, 'item']], [3, 'remark']], z[21][3]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeTab']],
                    [[6], [[7], [3, 'TAB_MAP']], [3, 'HAS']]
                ]);
                Z([3, 'dl']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'timeSpan']],
                        [
                            [2, '+'],
                            [[6], [[7], [3, 'item']], [3, 'timeSpan']],
                            [1, '帮卖']
                        ],
                        [1, '从未帮ta卖过']
                    ]
                ]);
                Z(z[58]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'timeSpan']], [3, '申请帮卖']]);
                Z(z[57]);
                Z([3, 'g5']);
                Z([3, '帮卖金额：']);
                Z([a, [3, '¥'], [[6], [[7], [3, 'item']], [3, 'helpSellOrderAmtYuan']]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'activeTab']],
                        [[6], [[7], [3, 'TAB_MAP']], [3, 'NOT']]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'refuseReason']]
                ]);
                Z(z[63]);
                Z([a, [3, '未通过原因:'], [[6], [[7], [3, 'item']], [3, 'refuseReason']]]);
                Z([3, 'aya']);
                Z([3, 'jr']);
                Z([3, 'handleAllSelect']);
                Z([3, 'gu']);
                Z([[7], [3, 'allSelect']]);
                Z([3, 'b0c']);
                Z([a, [3, '选择前'], [[7], [3, 'oneNum']], [3, '个']]);
                Z(z[57]);
                Z([3, 'handleDelete']);
                Z([
                    a,
                    [3, 'btn '],
                    [
                        [2, '?:'],
                        [[7], [3, 'selectNum']],
                        [1, ''],
                        [1, 'bk0']
                    ]
                ]);
                Z([a, [3, '删除('], [[7], [3, 'selectNum']], z[21][3]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeTab']],
                    [[6], [[7], [3, 'TAB_MAP']], [3, 'APPLY']]
                ]);
                Z(z[77]);
                Z([a, [3, 'btn bm1 etn '], z[78][2]]);
                Z([3, '撤销申请']);
                Z([3, 'handleSendMessage']);
                Z([a, [3, 'btn bm1 as9 '], z[78][2]]);
                Z([3, '提醒']);
                Z([3, '提醒团长']);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeTab']],
                    [[6], [[7], [3, 'TAB_MAP']], [3, 'NOT']]
                ]);
                Z(z[84]);
                Z([a, z[78][1], z[78][2]]);
                Z([3, '申请']);
                Z([3, '重新申请']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'listData']], [3, 'length']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'loading']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无供货团长']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_87_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_87_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_87 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_87 = true;
        var x = ['./packageHelpSell/pages/supplyerManage/supplyerManage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_87_1();
            var lY5F = _n('r');
            _rz(z, lY5F, 'style', 0, e, s, gg);
            var t15F = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lY5F, t15F);
            var e25F = _n('v');
            _rz(z, e25F, 'class', 2, e, s, gg);
            var o45F = _n('v');
            _rz(z, o45F, 'class', 3, e, s, gg);
            var x55F = _n('v');
            _rz(z, x55F, 'class', 4, e, s, gg);
            var o65F = _oz(z, 5, e, s, gg);
            _(x55F, o65F);
            _(o45F, x55F);
            var f75F = _n('v');
            _rz(z, f75F, 'class', 6, e, s, gg);
            var c85F = _n('v');
            _rz(z, c85F, 'class', 7, e, s, gg);
            var h95F = _oz(z, 8, e, s, gg);
            _(c85F, h95F);
            _(f75F, c85F);
            var o05F = _n('v');
            var cA6F = _oz(z, 9, e, s, gg);
            _(o05F, cA6F);
            _(f75F, o05F);
            var oB6F = _n('v');
            var lC6F = _oz(z, 10, e, s, gg);
            _(oB6F, lC6F);
            var aD6F = _mz(z, 'text', ['bindtap', 11, 'class', 1], [], e, s, gg);
            var tE6F = _oz(z, 13, e, s, gg);
            _(aD6F, tE6F);
            _(oB6F, aD6F);
            _(f75F, oB6F);
            _(o45F, f75F);
            _(e25F, o45F);
            var eF6F = _n('v');
            _rz(z, eF6F, 'class', 14, e, s, gg);
            var bG6F = _mz(z, 'v', ['bindtap', 15, 'class', 1, 'data-type', 2], [], e, s, gg);
            var oH6F = _n('v');
            _rz(z, oH6F, 'class', 18, e, s, gg);
            var xI6F = _oz(z, 19, e, s, gg);
            _(oH6F, xI6F);
            var oJ6F = _n('text');
            _rz(z, oJ6F, 'class', 20, e, s, gg);
            var fK6F = _oz(z, 21, e, s, gg);
            _(oJ6F, fK6F);
            _(oH6F, oJ6F);
            _(bG6F, oH6F);
            _(eF6F, bG6F);
            var cL6F = _mz(z, 'v', ['bindtap', 22, 'class', 1, 'data-type', 2], [], e, s, gg);
            var hM6F = _n('v');
            _rz(z, hM6F, 'class', 25, e, s, gg);
            var oN6F = _oz(z, 26, e, s, gg);
            _(hM6F, oN6F);
            var cO6F = _n('text');
            _rz(z, cO6F, 'class', 27, e, s, gg);
            var oP6F = _oz(z, 28, e, s, gg);
            _(cO6F, oP6F);
            _(hM6F, cO6F);
            _(cL6F, hM6F);
            _(eF6F, cL6F);
            var lQ6F = _mz(z, 'v', ['bindtap', 29, 'class', 1, 'data-type', 2], [], e, s, gg);
            var aR6F = _n('v');
            _rz(z, aR6F, 'class', 32, e, s, gg);
            var tS6F = _oz(z, 33, e, s, gg);
            _(aR6F, tS6F);
            var eT6F = _n('text');
            _rz(z, eT6F, 'class', 34, e, s, gg);
            var bU6F = _oz(z, 35, e, s, gg);
            _(eT6F, bU6F);
            _(aR6F, eT6F);
            _(lQ6F, aR6F);
            _(eF6F, lQ6F);
            _(e25F, eF6F);
            var b35F = _v();
            _(e25F, b35F);
            if (_oz(z, 36, e, s, gg)) {
                b35F.wxVkey = 1;
                var oV6F = _mz(z, 'e', ['useNew', -1, 'log', 37], [], e, s, gg);
                var xW6F = _mz(z, 's', ['bind:loadMore', 38, 'hasMore', 1, 'loading', 2, 'rootMargin', 3], [], e, s, gg);
                var oX6F = _v();
                _(xW6F, oX6F);
                var fY6F = function (h16F, cZ6F, o26F, gg) {
                    var o46F = _mz(z, 'v', ['bindtap', 44, 'class', 1, 'data-user-no', 2], [], h16F, cZ6F, gg);
                    var l56F = _n('v');
                    _rz(z, l56F, 'class', 47, h16F, cZ6F, gg);
                    var a66F = _n('m');
                    _rz(z, a66F, 'select', 48, h16F, cZ6F, gg);
                    _(l56F, a66F);
                    _(o46F, l56F);
                    var t76F = _mz(z, 'j', ['externalClass', 49, 'src', 1], [], h16F, cZ6F, gg);
                    _(o46F, t76F);
                    var e86F = _n('v');
                    _rz(z, e86F, 'class', 51, h16F, cZ6F, gg);
                    var o06F = _n('v');
                    _rz(z, o06F, 'class', 52, h16F, cZ6F, gg);
                    var oB7F = _n('v');
                    _rz(z, oB7F, 'class', 53, h16F, cZ6F, gg);
                    var cD7F = _oz(z, 54, h16F, cZ6F, gg);
                    _(oB7F, cD7F);
                    var fC7F = _v();
                    _(oB7F, fC7F);
                    if (_oz(z, 55, h16F, cZ6F, gg)) {
                        fC7F.wxVkey = 1;
                        var hE7F = _n('text');
                        var oF7F = _oz(z, 56, h16F, cZ6F, gg);
                        _(hE7F, oF7F);
                        _(fC7F, hE7F);
                    }
                    fC7F.wxXCkey = 1;
                    _(o06F, oB7F);
                    var xA7F = _v();
                    _(o06F, xA7F);
                    if (_oz(z, 57, h16F, cZ6F, gg)) {
                        xA7F.wxVkey = 1;
                        var cG7F = _n('v');
                        _rz(z, cG7F, 'class', 58, h16F, cZ6F, gg);
                        var oH7F = _oz(z, 59, h16F, cZ6F, gg);
                        _(cG7F, oH7F);
                        _(xA7F, cG7F);
                    } else {
                        xA7F.wxVkey = 2;
                        var lI7F = _n('v');
                        _rz(z, lI7F, 'class', 60, h16F, cZ6F, gg);
                        var aJ7F = _oz(z, 61, h16F, cZ6F, gg);
                        _(lI7F, aJ7F);
                        _(xA7F, lI7F);
                    }
                    xA7F.wxXCkey = 1;
                    _(e86F, o06F);
                    var b96F = _v();
                    _(e86F, b96F);
                    if (_oz(z, 62, h16F, cZ6F, gg)) {
                        b96F.wxVkey = 1;
                        var tK7F = _n('v');
                        _rz(z, tK7F, 'class', 63, h16F, cZ6F, gg);
                        var eL7F = _oz(z, 64, h16F, cZ6F, gg);
                        _(tK7F, eL7F);
                        var bM7F = _n('text');
                        var oN7F = _oz(z, 65, h16F, cZ6F, gg);
                        _(bM7F, oN7F);
                        _(tK7F, bM7F);
                        _(b96F, tK7F);
                    } else if (_oz(z, 66, h16F, cZ6F, gg)) {
                        b96F.wxVkey = 2;
                        var xO7F = _n('v');
                        _rz(z, xO7F, 'class', 67, h16F, cZ6F, gg);
                        var oP7F = _oz(z, 68, h16F, cZ6F, gg);
                        _(xO7F, oP7F);
                        _(b96F, xO7F);
                    }
                    b96F.wxXCkey = 1;
                    _(o46F, e86F);
                    _(o26F, o46F);
                    return o26F;
                };
                oX6F.wxXCkey = 4;
                _2z(z, 42, fY6F, e, s, gg, oX6F, 'item', 'index', 'index');
                _(oV6F, xW6F);
                _(b35F, oV6F);
                var fQ7F = _n('t');
                _(b35F, fQ7F);
                var cR7F = _n('v');
                _rz(z, cR7F, 'class', 69, e, s, gg);
                var hS7F = _n('v');
                _rz(z, hS7F, 'class', 70, e, s, gg);
                var cU7F = _mz(z, 'v', ['bindtap', 71, 'class', 1], [], e, s, gg);
                var oV7F = _n('m');
                _rz(z, oV7F, 'select', 73, e, s, gg);
                _(cU7F, oV7F);
                var lW7F = _n('v');
                _rz(z, lW7F, 'class', 74, e, s, gg);
                var aX7F = _n('text');
                var tY7F = _oz(z, 75, e, s, gg);
                _(aX7F, tY7F);
                _(lW7F, aX7F);
                _(cU7F, lW7F);
                _(hS7F, cU7F);
                var oT7F = _v();
                _(hS7F, oT7F);
                if (_oz(z, 76, e, s, gg)) {
                    oT7F.wxVkey = 1;
                    var eZ7F = _mz(z, 'v', ['bindtap', 77, 'class', 1], [], e, s, gg);
                    var b17F = _oz(z, 79, e, s, gg);
                    _(eZ7F, b17F);
                    _(oT7F, eZ7F);
                } else if (_oz(z, 80, e, s, gg)) {
                    oT7F.wxVkey = 2;
                    var o27F = _mz(z, 'v', ['bindtap', 81, 'class', 1], [], e, s, gg);
                    var x37F = _oz(z, 83, e, s, gg);
                    _(o27F, x37F);
                    _(oT7F, o27F);
                    var o47F = _mz(z, 'v', ['bindtap', 84, 'class', 1, 'data-action', 2], [], e, s, gg);
                    var f57F = _oz(z, 87, e, s, gg);
                    _(o47F, f57F);
                    _(oT7F, o47F);
                } else if (_oz(z, 88, e, s, gg)) {
                    oT7F.wxVkey = 3;
                    var c67F = _mz(z, 'v', ['bindtap', 89, 'class', 1, 'data-action', 2], [], e, s, gg);
                    var h77F = _oz(z, 92, e, s, gg);
                    _(c67F, h77F);
                    _(oT7F, c67F);
                }
                oT7F.wxXCkey = 1;
                _(cR7F, hS7F);
                var o87F = _n('t');
                _(cR7F, o87F);
                _(b35F, cR7F);
            }
            b35F.wxXCkey = 1;
            b35F.wxXCkey = 3;
            _(lY5F, e25F);
            var aZ5F = _v();
            _(lY5F, aZ5F);
            if (_oz(z, 93, e, s, gg)) {
                aZ5F.wxVkey = 1;
                var c97F = _n('v');
                _rz(z, c97F, 'class', 94, e, s, gg);
                var o07F = _n('bw');
                _rz(z, o07F, 'hintText', 95, e, s, gg);
                _(c97F, o07F);
                _(aZ5F, c97F);
            }
            var lA8F = _n('an');
            _rz(z, lA8F, 'id', 96, e, s, gg);
            _(lY5F, lA8F);
            aZ5F.wxXCkey = 1;
            aZ5F.wxXCkey = 3;
            _(r, lY5F);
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
                g = '$gwx19_XC_87';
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
    $gwx19_XC_87();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/supplyerManage/supplyerManage.wxml'] = [$gwx19_XC_87, './packageHelpSell/pages/supplyerManage/supplyerManage.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/supplyerManage/supplyerManage.wxml'] = $gwx19_XC_87('./packageHelpSell/pages/supplyerManage/supplyerManage.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/supplyerManage/supplyerManage.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'e2c{font-size:',
            [0, 24],
            '}\n.',
            [1],
            'b69{padding-bottom:',
            [0, 162],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'bww{background:#fff;margin-bottom:',
            [0, 24],
            ';padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'bww .',
            [1],
            'ezd{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'bww .',
            [1],
            'ezd wx-text{color:#58595b}\n.',
            [1],
            'b69 .',
            [1],
            'bww .',
            [1],
            'b9t{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 38],
            ';margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'bww .',
            [1],
            'b9t .',
            [1],
            'e2d{color:#58595b}\n.',
            [1],
            'b69 .',
            [1],
            'bww .',
            [1],
            'b9t .',
            [1],
            'e2e{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'b69 .',
            [1],
            'tab-wrap{align-items:center;background:#fff;display:flex;padding:0 ',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'b69 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item{flex:1}\n.',
            [1],
            'b69 .',
            [1],
            'tab-wrap .',
            [1],
            'a1f,.',
            [1],
            'b69 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'b69 .',
            [1],
            'tab-wrap .',
            [1],
            'a1f{color:#58595b;font-size:',
            [0, 32],
            ';height:',
            [0, 96],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'tab-wrap .',
            [1],
            'a1f.',
            [1],
            'a0l{color:var(--theme-color-green,#07c160);font-weight:700;position:relative}\n.',
            [1],
            'b69 .',
            [1],
            'tab-wrap .',
            [1],
            'a1f.',
            [1],
            'a0l::after{background:var(--theme-color-green,#07c160);bottom:0;content:"";height:',
            [0, 4],
            ';left:0;position:absolute;width:100%}\n.',
            [1],
            'b69 .',
            [1],
            'e2f{align-items:flex-start;background:#fff;border-top:1px solid rgba(0,0,0,.03);display:flex;padding:',
            [0, 32],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'e2f .',
            [1],
            'd_h{align-items:center;display:flex;height:',
            [0, 76],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'e2f .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:',
            [0, 76],
            ';margin-left:',
            [0, 24],
            ';width:',
            [0, 76],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'e2f .',
            [1],
            'f6{display:flex;flex-direction:column;flex-grow:1;justify-content:center;margin-left:',
            [0, 20],
            ';min-height:',
            [0, 76],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'e2f .',
            [1],
            'f6 .',
            [1],
            'ahj{align-items:center;display:flex;justify-content:space-between}\n.',
            [1],
            'b69 .',
            [1],
            'e2f .',
            [1],
            'f6 .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 32],
            ';line-height:',
            [0, 40],
            ';max-width:',
            [0, 346],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'b69 .',
            [1],
            'e2f .',
            [1],
            'f6 .',
            [1],
            'dl{flex-shrink:0}\n.',
            [1],
            'b69 .',
            [1],
            'e2f .',
            [1],
            'f6 .',
            [1],
            'dl,.',
            [1],
            'b69 .',
            [1],
            'e2f .',
            [1],
            'f6 .',
            [1],
            'g5{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'b69 .',
            [1],
            'e2f .',
            [1],
            'f6 .',
            [1],
            'g5{margin-top:',
            [0, 14],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'e2f .',
            [1],
            'f6 .',
            [1],
            'g5 wx-text{color:#ff6722}\n.',
            [1],
            'aya{background:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;width:100%;z-index:11}\n.',
            [1],
            'aya .',
            [1],
            'jr{justify-content:space-between}\n.',
            [1],
            'aya .',
            [1],
            'jr,.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'gu{align-items:center;display:flex}\n.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'gu{flex:1}\n.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'b0c{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 28],
            ';line-height:1}\n.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'b0c wx-text{margin:0 ',
            [0, 16],
            '}\n.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'b0c wx-image{height:',
            [0, 24],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;flex-shrink:0;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 352],
            '}\n.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'btn.',
            [1],
            'bk0{opacity:.4}\n.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'btn.',
            [1],
            'bm1{border-radius:',
            [0, 8],
            ';height:',
            [0, 90],
            ';margin-left:',
            [0, 24],
            ';width:',
            [0, 184],
            '}\n.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'btn.',
            [1],
            'etn{background-color:#fff;border:',
            [0, 2],
            ' solid rgba(7,193,96,.5);color:var(--theme-color-green,#07c160)}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/supplyerManage/supplyerManage.wxss:1:2179)',
        {
            path: './packageHelpSell/pages/supplyerManage/supplyerManage.wxss'
        }
    );
}
