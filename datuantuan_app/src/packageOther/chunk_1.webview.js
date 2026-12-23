$gwx15_XC_1 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_1 || [];
        function gz$gwx15_XC_1_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'gk container-class']);
                Z([3, 'main']);
                Z([
                    [2, '!'],
                    [[7], [3, 'noBottom']]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'type']],
                        [1, '']
                    ],
                    [1, ''],
                    [1, 's-']
                ]);
                Z([a, [3, 'z-index: '], [[7], [3, 'zIndex']], [3, ';']]);
                Z([3, 'body']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'type']],
                    [1, 'none']
                ]);
                Z([3, 'z']);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'confirm']
                ]);
                Z([3, 'confirm']);
                Z([
                    a,
                    [3, 'zw confirm-class btn zv '],
                    [
                        [2, '?:'],
                        [[7], [3, 'okDisable']],
                        [1, 'ab'],
                        [1, '']
                    ]
                ]);
                Z([a, [[7], [3, 'okText']]]);
                Z([[7], [3, 'okTextTips']]);
                Z([a, [[7], [3, 'okTextTips']]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'cancel']
                ]);
                Z([3, 'cancel']);
                Z([
                    a,
                    [3, 'zx cancel-class btn zv '],
                    [
                        [2, '?:'],
                        [[7], [3, 'cancelDisable']],
                        [1, 'ab'],
                        [1, '']
                    ]
                ]);
                Z([a, [[7], [3, 'cancelText']]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'cancel-confirm']
                ]);
                Z(z[15]);
                Z([a, [3, 'zx cancel-class btn '], z[16][2]]);
                Z([a, z[17][1]]);
                Z(z[9]);
                Z([a, [3, 'zw confirm-class btn '], z[10][2]]);
                Z([a, z[11][1]]);
                Z(z[12]);
                Z([a, z[13][1]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1;
        }
        function gz$gwx15_XC_1_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'curIndex']],
                        [[6], [[7], [3, 'STEPNAME']], [3, 'refund']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'curIndex']],
                        [[6], [[7], [3, 'STEPNAME']], [3, 'result']]
                    ]
                ]);
                Z([3, '注销账号']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'networkError']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'loading']]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'curIndex']],
                        [[6], [[7], [3, 'STEPNAME']], [3, 'submit']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'curIndex']],
                        [[6], [[7], [3, 'STEPNAME']], [3, 'audit']]
                    ]
                ]);
                Z([3, 'lq']);
                Z([3, ' 快团团账户一旦被注销将不可恢复，请您在操作之前自行备份快团团账户相关的所有信息和数据。 ']);
                Z([3, 'fmv']);
                Z([3, 'h9']);
                Z([3, 'sIdx']);
                Z([[7], [3, 'STEPS']]);
                Z([
                    a,
                    [3, 'csa '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'sIdx']],
                            [[7], [3, 'curIndex']]
                        ],
                        [1, 'fmx'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '>='],
                    [[7], [3, 'sIdx']],
                    [[7], [3, 'curIndex']]
                ]);
                Z([3, 'fmw']);
                Z([
                    a,
                    [
                        [2, '+'],
                        [[7], [3, 'sIdx']],
                        [1, 1]
                    ]
                ]);
                Z([3, 'arb']);
                Z([3, 'd4']);
                Z([a, [[7], [3, 'item']]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'curIndex']],
                        [[6], [[7], [3, 'STEPNAME']], [3, 'submit']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasConfirmReason']]
                    ]
                ]);
                Z([3, 'ctz']);
                Z([a, [3, '当前申请注销的账号：'], [[7], [3, 'nickname']]]);
                Z([3, 'ap0']);
                Z([3, 't']);
                Z([3, '请选择注销原因']);
                Z([3, 'fmy']);
                Z([3, '*']);
                Z([3, 'fmz']);
                Z([3, 'rIdx']);
                Z([[7], [3, 'reasonOptions']]);
                Z([3, 'handleReasonType']);
                Z([
                    a,
                    [3, 'fm0 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'reasonType']],
                            [[6], [[7], [3, 'item']], [3, 'type']]
                        ],
                        [1, 'gu'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'type']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'desc']]]);
                Z([3, 'handleReasonInput']);
                Z([3, 'aq7']);
                Z([3, '200']);
                Z([3, '请输入补充描述']);
                Z([3, 'color: #9c9c9c']);
                Z([[7], [3, 'reason']]);
                Z([
                    [2, '||'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[7], [3, 'curIndex']],
                            [[6], [[7], [3, 'STEPNAME']], [3, 'submit']]
                        ],
                        [[7], [3, 'hasConfirmReason']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'curIndex']],
                        [[6], [[7], [3, 'STEPNAME']], [3, 'audit']]
                    ]
                ]);
                Z([3, 'fm1']);
                Z(z[22]);
                Z([3, '注销账号需满足以下条件，请仔细阅读']);
                Z([3, 'cIdx']);
                Z([[7], [3, 'CONDITIONS']]);
                Z([3, 'rt']);
                Z([3, 'lj']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'label']]]);
                Z([3, 'dd']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!=='],
                        [[7], [3, 'cIdx']],
                        [1, 2]
                    ],
                    [
                        [2, '!=='],
                        [[7], [3, 'cIdx']],
                        [1, 3]
                    ]
                ]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'content']]]);
                Z([3, 'fm2']);
                Z([3, 'ulContent']);
                Z([[6], [[7], [3, 'item']], [3, 'content']]);
                Z([3, 'fm3']);
                Z([a, [[7], [3, 'ulContent']]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'curIndex']],
                    [[6], [[7], [3, 'STEPNAME']], [3, 'audit']]
                ]);
                Z([3, 'gr']);
                Z([3, 'tip']);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'conditionRes']], [[7], [3, 'cIdx']]], [3, 'tips']],
                    [[6], [[6], [[7], [3, 'conditionRes']], [[7], [3, 'cIdx']]], [3, 'errTips']]
                ]);
                Z([
                    a,
                    [3, 'fm5 '],
                    [
                        [2, '?:'],
                        [[6], [[6], [[7], [3, 'conditionRes']], [[7], [3, 'cIdx']]], [3, 'tips']],
                        [1, 'fm6'],
                        [1, '']
                    ]
                ]);
                Z([3, 'e_']);
                Z([a, [[7], [3, 'tip']]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'cIdx']],
                        [1, 5]
                    ],
                    [[6], [[6], [[7], [3, 'conditionRes']], [[7], [3, 'cIdx']]], [3, 'errTips']]
                ]);
                Z([3, 'handleToAfterSale']);
                Z([3, 'fm4']);
                Z([3, '点击可查看待处理订单']);
                Z([
                    [2, '==='],
                    [[7], [3, 'curIndex']],
                    [[6], [[7], [3, 'STEPNAME']], [3, 'refund']]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'refundStatus']]
                ]);
                Z([3, 'rz cm8']);
                Z([3, 'gp']);
                Z(z[22]);
                Z([3, '请确认退款信息']);
                Z([3, 'dl']);
                Z([3, '请尽快前往确认退款账户信息，务必仔细核对，避免账户信息错误导致退款失败']);
                Z([
                    [2, '==='],
                    [[7], [3, 'refundStatus']],
                    [[6], [[7], [3, 'REFUND_STATUS']], [3, 'ing']]
                ]);
                Z([3, 'rz fm7']);
                Z(z[70]);
                Z(z[22]);
                Z([3, '退款中']);
                Z(z[73]);
                Z([3, '银行退款中，请耐心等待']);
                Z([3, 'handleRefundDetail']);
                Z([3, 'btn']);
                Z([3, '查看退款详情']);
                Z([
                    [2, '==='],
                    [[7], [3, 'refundStatus']],
                    [[6], [[7], [3, 'REFUND_STATUS']], [3, 'success']]
                ]);
                Z([3, 'rz dal']);
                Z(z[70]);
                Z(z[22]);
                Z([3, '退款成功，账户注销中']);
                Z(z[73]);
                Z([3, '退款已打到您的银行账户中，请注意查收，有问题可以咨询客服']);
                Z(z[82]);
                Z(z[83]);
                Z(z[84]);
                Z([
                    [2, '==='],
                    [[7], [3, 'refundStatus']],
                    [[6], [[7], [3, 'REFUND_STATUS']], [3, 'fail']]
                ]);
                Z([3, 'rz fm8']);
                Z(z[70]);
                Z(z[22]);
                Z([3, '退款失败']);
                Z(z[73]);
                Z([3, '退款信息有误，打款失败请重新确认退款信息']);
                Z([
                    [2, '==='],
                    [[7], [3, 'curIndex']],
                    [[6], [[7], [3, 'STEPNAME']], [3, 'result']]
                ]);
                Z([3, 'rz arb']);
                Z(z[70]);
                Z(z[22]);
                Z([3, '账户已注销']);
                Z(z[73]);
                Z([3, '当前账户已注销，感谢您曾使用快团团！']);
                Z([
                    [2, '?:'],
                    [
                        [2, '||'],
                        [
                            [2, '&&'],
                            [
                                [2, '==='],
                                [[7], [3, 'curIndex']],
                                [[6], [[7], [3, 'STEPNAME']], [3, 'submit']]
                            ],
                            [
                                [2, '!'],
                                [[7], [3, 'hasConfirmReason']]
                            ]
                        ],
                        [[7], [3, 'isSyncing']]
                    ],
                    [1, 's-'],
                    [1, '']
                ]);
                Z(z[18]);
                Z([3, 'gw']);
                Z([3, 'handleAgree']);
                Z([[7], [3, 'kttIsAgree']]);
                Z([3, 'color: ##9C9C9C; margin-left: 8rpx']);
                Z([3, '我已阅读并同意']);
                Z([3, 'readMallLogoutProtocol']);
                Z([3, 'color: #58595B']);
                Z([3, '《快团团账户注销须知》']);
                Z([[7], [3, 'isSyncing']]);
                Z([3, 'ah1']);
                Z([3, '申请信息同步中， 请稍等']);
                Z([
                    [2, '||'],
                    [[7], [3, 'okText']],
                    [[7], [3, 'cancelText']]
                ]);
                Z([3, 'handleCancel']);
                Z([3, 'handleConfirm']);
                Z([[7], [3, 'cancelText']]);
                Z([
                    a,
                    [3, '__'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isSyncing']],
                        [1, 'disable'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'okText']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[7], [3, 'okText']],
                        [[7], [3, 'cancelText']]
                    ],
                    [1, 'cancel-confirm'],
                    [
                        [2, '?:'],
                        [[7], [3, 'okText']],
                        [1, 'confirm'],
                        [1, 'cancel']
                    ]
                ]);
                Z([[7], [3, 'networkError']]);
                Z([3, 'tt']);
                Z(z[70]);
                Z(z[16]);
                Z([3, '正在处理中']);
                Z(z[16]);
                Z([3, '请耐心等待3-6个工作日']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_2);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_1 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_1 = true;
        var x = ['./packageOther/$/c0.wxml', './packageOther/pages/mallLogout/mallLogout.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_1_1();
            var e0U = _n('v');
            _rz(z, e0U, 'class', 0, e, s, gg);
            var oBV = _n('slot');
            _rz(z, oBV, 'name', 1, e, s, gg);
            _(e0U, oBV);
            var xCV = _n('t');
            _(e0U, xCV);
            var bAV = _v();
            _(e0U, bAV);
            if (_oz(z, 2, e, s, gg)) {
                bAV.wxVkey = 1;
                var oDV = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
                var cFV = _n('slot');
                _rz(z, cFV, 'name', 5, e, s, gg);
                _(oDV, cFV);
                var fEV = _v();
                _(oDV, fEV);
                if (_oz(z, 6, e, s, gg)) {
                    fEV.wxVkey = 1;
                    var hGV = _n('v');
                    _rz(z, hGV, 'class', 7, e, s, gg);
                    var oHV = _v();
                    _(hGV, oHV);
                    if (_oz(z, 8, e, s, gg)) {
                        oHV.wxVkey = 1;
                        var cIV = _mz(z, 'v', ['bind:tap', 9, 'class', 1], [], e, s, gg);
                        var lKV = _oz(z, 11, e, s, gg);
                        _(cIV, lKV);
                        var oJV = _v();
                        _(cIV, oJV);
                        if (_oz(z, 12, e, s, gg)) {
                            oJV.wxVkey = 1;
                            var aLV = _n('text');
                            var tMV = _oz(z, 13, e, s, gg);
                            _(aLV, tMV);
                            _(oJV, aLV);
                        }
                        oJV.wxXCkey = 1;
                        _(oHV, cIV);
                    } else if (_oz(z, 14, e, s, gg)) {
                        oHV.wxVkey = 2;
                        var eNV = _mz(z, 'v', ['bind:tap', 15, 'class', 1], [], e, s, gg);
                        var bOV = _oz(z, 17, e, s, gg);
                        _(eNV, bOV);
                        _(oHV, eNV);
                    } else if (_oz(z, 18, e, s, gg)) {
                        oHV.wxVkey = 3;
                        var oPV = _mz(z, 'v', ['bind:tap', 19, 'class', 1], [], e, s, gg);
                        var xQV = _oz(z, 21, e, s, gg);
                        _(oPV, xQV);
                        _(oHV, oPV);
                        var oRV = _mz(z, 'v', ['bind:tap', 22, 'class', 1], [], e, s, gg);
                        var cTV = _oz(z, 24, e, s, gg);
                        _(oRV, cTV);
                        var fSV = _v();
                        _(oRV, fSV);
                        if (_oz(z, 25, e, s, gg)) {
                            fSV.wxVkey = 1;
                            var hUV = _n('text');
                            var oVV = _oz(z, 26, e, s, gg);
                            _(hUV, oVV);
                            _(fSV, hUV);
                        }
                        fSV.wxXCkey = 1;
                        _(oHV, oRV);
                    }
                    oHV.wxXCkey = 1;
                    _(fEV, hGV);
                }
                var cWV = _n('t');
                _(oDV, cWV);
                fEV.wxXCkey = 1;
                _(bAV, oDV);
            }
            bAV.wxXCkey = 1;
            bAV.wxXCkey = 3;
            _(r, e0U);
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
            var z = gz$gwx15_XC_1_2();
            var lYV = _n('r');
            _rz(z, lYV, 'style', 0, e, s, gg);
            var e2V = _mz(z, 'el', ['usePlace', -1, 'hideHome', 1, 'title', 1], [], e, s, gg);
            _(lYV, e2V);
            var aZV = _v();
            _(lYV, aZV);
            if (_oz(z, 3, e, s, gg)) {
                aZV.wxVkey = 1;
                var b3V = _v();
                _(aZV, b3V);
                if (_oz(z, 4, e, s, gg)) {
                    b3V.wxVkey = 1;
                    var x5V = _n('v');
                    _rz(z, x5V, 'class', 5, e, s, gg);
                    var o6V = _oz(z, 6, e, s, gg);
                    _(x5V, o6V);
                    _(b3V, x5V);
                }
                var f7V = _n('v');
                _rz(z, f7V, 'class', 7, e, s, gg);
                var c8V = _n('v');
                _rz(z, c8V, 'class', 8, e, s, gg);
                _(f7V, c8V);
                var h9V = _v();
                _(f7V, h9V);
                var o0V = function (oBW, cAW, lCW, gg) {
                    var tEW = _n('v');
                    _rz(z, tEW, 'class', 11, oBW, cAW, gg);
                    var eFW = _v();
                    _(tEW, eFW);
                    if (_oz(z, 12, oBW, cAW, gg)) {
                        eFW.wxVkey = 1;
                        var bGW = _n('v');
                        _rz(z, bGW, 'class', 13, oBW, cAW, gg);
                        var oHW = _oz(z, 14, oBW, cAW, gg);
                        _(bGW, oHW);
                        _(eFW, bGW);
                    } else {
                        eFW.wxVkey = 2;
                        var xIW = _n('v');
                        _rz(z, xIW, 'class', 15, oBW, cAW, gg);
                        _(eFW, xIW);
                    }
                    var oJW = _n('v');
                    _rz(z, oJW, 'class', 16, oBW, cAW, gg);
                    var fKW = _oz(z, 17, oBW, cAW, gg);
                    _(oJW, fKW);
                    _(tEW, oJW);
                    eFW.wxXCkey = 1;
                    _(lCW, tEW);
                    return lCW;
                };
                h9V.wxXCkey = 2;
                _2z(z, 10, o0V, e, s, gg, h9V, 'item', 'sIdx', '');
                _(aZV, f7V);
                var o4V = _v();
                _(aZV, o4V);
                if (_oz(z, 18, e, s, gg)) {
                    o4V.wxVkey = 1;
                    var cLW = _n('v');
                    _rz(z, cLW, 'class', 19, e, s, gg);
                    var hMW = _oz(z, 20, e, s, gg);
                    _(cLW, hMW);
                    _(o4V, cLW);
                    var oNW = _n('v');
                    _rz(z, oNW, 'class', 21, e, s, gg);
                    var cOW = _n('v');
                    _rz(z, cOW, 'class', 22, e, s, gg);
                    var oPW = _oz(z, 23, e, s, gg);
                    _(cOW, oPW);
                    var lQW = _n('text');
                    _rz(z, lQW, 'class', 24, e, s, gg);
                    var aRW = _oz(z, 25, e, s, gg);
                    _(lQW, aRW);
                    _(cOW, lQW);
                    _(oNW, cOW);
                    var tSW = _n('v');
                    _rz(z, tSW, 'class', 26, e, s, gg);
                    var eTW = _v();
                    _(tSW, eTW);
                    var bUW = function (xWW, oVW, oXW, gg) {
                        var cZW = _mz(z, 'v', ['bind:tap', 29, 'class', 1, 'data-type', 2], [], xWW, oVW, gg);
                        var h1W = _oz(z, 32, xWW, oVW, gg);
                        _(cZW, h1W);
                        _(oXW, cZW);
                        return oXW;
                    };
                    eTW.wxXCkey = 2;
                    _2z(z, 28, bUW, e, s, gg, eTW, 'item', 'rIdx', '');
                    _(oNW, tSW);
                    var o2W = _mz(
                        z,
                        'textarea',
                        ['disableDefaultPadding', -1, 'bind:input', 33, 'class', 1, 'maxlength', 2, 'placeholder', 3, 'placeholderStyle', 4, 'value', 5],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(oNW, o2W);
                    _(o4V, oNW);
                } else if (_oz(z, 39, e, s, gg)) {
                    o4V.wxVkey = 2;
                    var c3W = _n('v');
                    _rz(z, c3W, 'class', 40, e, s, gg);
                    var o4W = _n('v');
                    _rz(z, o4W, 'class', 41, e, s, gg);
                    var l5W = _oz(z, 42, e, s, gg);
                    _(o4W, l5W);
                    _(c3W, o4W);
                    var a6W = _v();
                    _(c3W, a6W);
                    var t7W = function (b9W, e8W, o0W, gg) {
                        var oBX = _n('v');
                        _rz(z, oBX, 'class', 45, b9W, e8W, gg);
                        var fCX = _n('v');
                        _rz(z, fCX, 'class', 46, b9W, e8W, gg);
                        var cDX = _oz(z, 47, b9W, e8W, gg);
                        _(fCX, cDX);
                        _(oBX, fCX);
                        var hEX = _n('v');
                        _rz(z, hEX, 'class', 48, b9W, e8W, gg);
                        var oFX = _v();
                        _(hEX, oFX);
                        if (_oz(z, 49, b9W, e8W, gg)) {
                            oFX.wxVkey = 1;
                            var oHX = _n('v');
                            var lIX = _oz(z, 50, b9W, e8W, gg);
                            _(oHX, lIX);
                            _(oFX, oHX);
                        } else {
                            oFX.wxVkey = 2;
                            var aJX = _n('v');
                            _rz(z, aJX, 'class', 51, b9W, e8W, gg);
                            var tKX = _v();
                            _(aJX, tKX);
                            var eLX = function (oNX, bMX, xOX, gg) {
                                var fQX = _n('v');
                                _rz(z, fQX, 'class', 54, oNX, bMX, gg);
                                var cRX = _oz(z, 55, oNX, bMX, gg);
                                _(fQX, cRX);
                                _(xOX, fQX);
                                return xOX;
                            };
                            tKX.wxXCkey = 2;
                            _2z(z, 53, eLX, b9W, e8W, gg, tKX, 'ulContent', 'index', '');
                            _(oFX, aJX);
                        }
                        var cGX = _v();
                        _(hEX, cGX);
                        if (_oz(z, 56, b9W, e8W, gg)) {
                            cGX.wxVkey = 1;
                            var hSX = _n('v');
                            _rz(z, hSX, 'class', 57, b9W, e8W, gg);
                            var cUX = _v();
                            _(hSX, cUX);
                            var oVX = function (aXX, lWX, tYX, gg) {
                                var b1X = _n('v');
                                _rz(z, b1X, 'class', 60, aXX, lWX, gg);
                                var o2X = _n('v');
                                _rz(z, o2X, 'class', 61, aXX, lWX, gg);
                                _(b1X, o2X);
                                var x3X = _n('v');
                                var o4X = _oz(z, 62, aXX, lWX, gg);
                                _(x3X, o4X);
                                _(b1X, x3X);
                                _(tYX, b1X);
                                return tYX;
                            };
                            cUX.wxXCkey = 2;
                            _2z(z, 59, oVX, b9W, e8W, gg, cUX, 'tip', 'index', '');
                            var oTX = _v();
                            _(hSX, oTX);
                            if (_oz(z, 63, b9W, e8W, gg)) {
                                oTX.wxVkey = 1;
                                var f5X = _mz(z, 'v', ['bindtap', 64, 'class', 1], [], b9W, e8W, gg);
                                var c6X = _oz(z, 66, b9W, e8W, gg);
                                _(f5X, c6X);
                                _(oTX, f5X);
                            }
                            oTX.wxXCkey = 1;
                            _(cGX, hSX);
                        }
                        oFX.wxXCkey = 1;
                        cGX.wxXCkey = 1;
                        _(oBX, hEX);
                        _(o0W, oBX);
                        return o0W;
                    };
                    a6W.wxXCkey = 2;
                    _2z(z, 44, t7W, e, s, gg, a6W, 'item', 'cIdx', '');
                    _(o4V, c3W);
                } else if (_oz(z, 67, e, s, gg)) {
                    o4V.wxVkey = 3;
                    var h7X = _v();
                    _(o4V, h7X);
                    if (_oz(z, 68, e, s, gg)) {
                        h7X.wxVkey = 1;
                        var o8X = _n('v');
                        _rz(z, o8X, 'class', 69, e, s, gg);
                        var c9X = _n('v');
                        _rz(z, c9X, 'class', 70, e, s, gg);
                        _(o8X, c9X);
                        var o0X = _n('v');
                        _rz(z, o0X, 'class', 71, e, s, gg);
                        var lAY = _oz(z, 72, e, s, gg);
                        _(o0X, lAY);
                        _(o8X, o0X);
                        var aBY = _n('v');
                        _rz(z, aBY, 'class', 73, e, s, gg);
                        var tCY = _oz(z, 74, e, s, gg);
                        _(aBY, tCY);
                        _(o8X, aBY);
                        _(h7X, o8X);
                    } else if (_oz(z, 75, e, s, gg)) {
                        h7X.wxVkey = 2;
                        var eDY = _n('v');
                        _rz(z, eDY, 'class', 76, e, s, gg);
                        var bEY = _n('v');
                        _rz(z, bEY, 'class', 77, e, s, gg);
                        _(eDY, bEY);
                        var oFY = _n('v');
                        _rz(z, oFY, 'class', 78, e, s, gg);
                        var xGY = _oz(z, 79, e, s, gg);
                        _(oFY, xGY);
                        _(eDY, oFY);
                        var oHY = _n('v');
                        _rz(z, oHY, 'class', 80, e, s, gg);
                        var fIY = _oz(z, 81, e, s, gg);
                        _(oHY, fIY);
                        _(eDY, oHY);
                        var cJY = _mz(z, 'v', ['bind:tap', 82, 'class', 1], [], e, s, gg);
                        var hKY = _oz(z, 84, e, s, gg);
                        _(cJY, hKY);
                        _(eDY, cJY);
                        _(h7X, eDY);
                    } else if (_oz(z, 85, e, s, gg)) {
                        h7X.wxVkey = 3;
                        var oLY = _n('v');
                        _rz(z, oLY, 'class', 86, e, s, gg);
                        var cMY = _n('v');
                        _rz(z, cMY, 'class', 87, e, s, gg);
                        _(oLY, cMY);
                        var oNY = _n('v');
                        _rz(z, oNY, 'class', 88, e, s, gg);
                        var lOY = _oz(z, 89, e, s, gg);
                        _(oNY, lOY);
                        _(oLY, oNY);
                        var aPY = _n('v');
                        _rz(z, aPY, 'class', 90, e, s, gg);
                        var tQY = _oz(z, 91, e, s, gg);
                        _(aPY, tQY);
                        _(oLY, aPY);
                        var eRY = _mz(z, 'v', ['bind:tap', 92, 'class', 1], [], e, s, gg);
                        var bSY = _oz(z, 94, e, s, gg);
                        _(eRY, bSY);
                        _(oLY, eRY);
                        _(h7X, oLY);
                    } else if (_oz(z, 95, e, s, gg)) {
                        h7X.wxVkey = 4;
                        var oTY = _n('v');
                        _rz(z, oTY, 'class', 96, e, s, gg);
                        var xUY = _n('v');
                        _rz(z, xUY, 'class', 97, e, s, gg);
                        _(oTY, xUY);
                        var oVY = _n('v');
                        _rz(z, oVY, 'class', 98, e, s, gg);
                        var fWY = _oz(z, 99, e, s, gg);
                        _(oVY, fWY);
                        _(oTY, oVY);
                        var cXY = _n('v');
                        _rz(z, cXY, 'class', 100, e, s, gg);
                        var hYY = _oz(z, 101, e, s, gg);
                        _(cXY, hYY);
                        _(oTY, cXY);
                        _(h7X, oTY);
                    }
                    h7X.wxXCkey = 1;
                } else if (_oz(z, 102, e, s, gg)) {
                    o4V.wxVkey = 4;
                    var oZY = _n('v');
                    _rz(z, oZY, 'class', 103, e, s, gg);
                    var c1Y = _n('v');
                    _rz(z, c1Y, 'class', 104, e, s, gg);
                    _(oZY, c1Y);
                    var o2Y = _n('v');
                    _rz(z, o2Y, 'class', 105, e, s, gg);
                    var l3Y = _oz(z, 106, e, s, gg);
                    _(o2Y, l3Y);
                    _(oZY, o2Y);
                    var a4Y = _n('v');
                    _rz(z, a4Y, 'class', 107, e, s, gg);
                    var t5Y = _oz(z, 108, e, s, gg);
                    _(a4Y, t5Y);
                    _(oZY, a4Y);
                    _(o4V, oZY);
                }
                var e6Y = _n('v');
                _rz(z, e6Y, 'class', 109, e, s, gg);
                var b7Y = _v();
                _(e6Y, b7Y);
                if (_oz(z, 110, e, s, gg)) {
                    b7Y.wxVkey = 1;
                    var o0Y = _n('v');
                    _rz(z, o0Y, 'class', 111, e, s, gg);
                    var fAZ = _mz(z, 'm', ['bindtap', 112, 'select', 1], [], e, s, gg);
                    _(o0Y, fAZ);
                    var cBZ = _n('text');
                    _rz(z, cBZ, 'style', 114, e, s, gg);
                    var hCZ = _oz(z, 115, e, s, gg);
                    _(cBZ, hCZ);
                    _(o0Y, cBZ);
                    var oDZ = _mz(z, 'text', ['bindtap', 116, 'style', 1], [], e, s, gg);
                    var cEZ = _oz(z, 118, e, s, gg);
                    _(oDZ, cEZ);
                    _(o0Y, oDZ);
                    _(b7Y, o0Y);
                }
                var o8Y = _v();
                _(e6Y, o8Y);
                if (_oz(z, 119, e, s, gg)) {
                    o8Y.wxVkey = 1;
                    var oFZ = _n('v');
                    _rz(z, oFZ, 'class', 120, e, s, gg);
                    var lGZ = _oz(z, 121, e, s, gg);
                    _(oFZ, lGZ);
                    _(o8Y, oFZ);
                }
                var x9Y = _v();
                _(e6Y, x9Y);
                if (_oz(z, 122, e, s, gg)) {
                    x9Y.wxVkey = 1;
                    var aHZ = _mz(z, 'hw', ['bind:cancel', 123, 'bind:confirm', 1, 'cancelText', 2, 'confirmClass', 3, 'okText', 4, 'type', 5], [], e, s, gg);
                    _(x9Y, aHZ);
                }
                b7Y.wxXCkey = 1;
                b7Y.wxXCkey = 3;
                o8Y.wxXCkey = 1;
                x9Y.wxXCkey = 1;
                x9Y.wxXCkey = 3;
                _(aZV, e6Y);
                b3V.wxXCkey = 1;
                o4V.wxXCkey = 1;
            }
            var t1V = _v();
            _(lYV, t1V);
            if (_oz(z, 129, e, s, gg)) {
                t1V.wxVkey = 1;
                var tIZ = _n('v');
                _rz(z, tIZ, 'class', 130, e, s, gg);
                var eJZ = _n('v');
                _rz(z, eJZ, 'class', 131, e, s, gg);
                _(tIZ, eJZ);
                var bKZ = _n('v');
                _rz(z, bKZ, 'class', 132, e, s, gg);
                var oLZ = _oz(z, 133, e, s, gg);
                _(bKZ, oLZ);
                _(tIZ, bKZ);
                var xMZ = _n('v');
                _rz(z, xMZ, 'class', 134, e, s, gg);
                var oNZ = _oz(z, 135, e, s, gg);
                _(xMZ, oNZ);
                _(tIZ, xMZ);
                _(t1V, tIZ);
            }
            var fOZ = _n('an');
            _rz(z, fOZ, 'id', 136, e, s, gg);
            _(lYV, fOZ);
            aZV.wxXCkey = 1;
            aZV.wxXCkey = 3;
            t1V.wxXCkey = 1;
            _(r, lYV);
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
                g = '$gwx15_XC_1';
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
    $gwx15_XC_1();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/$/c0.wxml'] = [$gwx15_XC_1, './packageOther/$/c0.wxml'];
} else {
    __wxAppCode__['packageOther/$/c0.wxml'] = $gwx15_XC_1('./packageOther/$/c0.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/mallLogout/mallLogout.wxml'] = [$gwx15_XC_1, './packageOther/pages/mallLogout/mallLogout.wxml'];
} else {
    __wxAppCode__['packageOther/pages/mallLogout/mallLogout.wxml'] = $gwx15_XC_1('./packageOther/pages/mallLogout/mallLogout.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/$/c0.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gk{height:100%;padding-bottom:',
            [0, 138],
            '}\n.',
            [1],
            'gk,.',
            [1],
            's-{width:100%}\n.',
            [1],
            's-{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;position:fixed}\n.',
            [1],
            'ab{opacity:.3}\n.',
            [1],
            'z{align-items:center;display:flex;justify-content:space-between;padding:',
            [0, 24],
            '}\n.',
            [1],
            'zv{flex:1}\n.',
            [1],
            'btn{align-items:center;border-radius:',
            [0, 8],
            ';display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:1;width:',
            [0, 340],
            '}\n.',
            [1],
            'btn wx-text{font-size:',
            [0, 26],
            '}\n.',
            [1],
            'zw{background-color:var(--theme-color-green,#07c160);color:#fff}\n.',
            [1],
            'zx{border:1px solid var(--theme-color-green,#07c160);color:var(--theme-color-green,#07c160)}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageOther/$/c0.wxss:1:390)',
        {
            path: './packageOther/$/c0.wxss'
        }
    );
    __wxAppCode__['packageOther/pages/mallLogout/mallLogout.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'lq{background-color:#fff9e4;color:#ff6722;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';padding:',
            [0, 16],
            ' ',
            [0, 32],
            ';width:',
            [0, 750],
            '}\n.',
            [1],
            'fmv{background-color:#fff;border-bottom:',
            [0, 2],
            ' solid rgba(0,0,0,.03);display:flex;justify-content:space-between;padding:',
            [0, 32],
            ';position:relative;z-index:0}\n.',
            [1],
            'fmv .',
            [1],
            'csa{align-items:center;display:flex;flex-direction:column;font-size:',
            [0, 24],
            '}\n.',
            [1],
            'fmv .',
            [1],
            'csa .',
            [1],
            'fmw{background-color:#ccc;border-radius:50%;color:#fff;height:',
            [0, 34],
            ';line-height:',
            [0, 34],
            ';text-align:center;width:',
            [0, 34],
            '}\n.',
            [1],
            'fmv .',
            [1],
            'csa .',
            [1],
            'd4{color:#9c9c9c;line-height:',
            [0, 24],
            ';margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'fmv .',
            [1],
            'csa.',
            [1],
            'fmx .',
            [1],
            'fmw{background-color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'fmv .',
            [1],
            'csa.',
            [1],
            'fmx .',
            [1],
            'd4{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'fmv .',
            [1],
            'csa .',
            [1],
            'arb{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/e3a8.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 34],
            ';width:',
            [0, 34],
            '}\n.',
            [1],
            'fmv .',
            [1],
            'h9{border-top:',
            [0, 2],
            ' dashed #ccc;left:',
            [0, 80],
            ';position:absolute;top:',
            [0, 49],
            ';width:',
            [0, 580],
            ';z-index:-1}\n.',
            [1],
            'ctz{border-bottom:',
            [0, 2],
            ' solid rgba(0,0,0,.03);color:#151516;font-size:',
            [0, 32],
            ';font-weight:500;line-height:',
            [0, 30],
            ';margin-top:',
            [0, 24],
            ';overflow:hidden;padding:',
            [0, 40],
            ' ',
            [0, 32],
            ';text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'ap0,.',
            [1],
            'ctz{background-color:#fff}\n.',
            [1],
            'ap0{padding:',
            [0, 32],
            '}\n.',
            [1],
            'ap0 .',
            [1],
            't{color:#151516;font-size:',
            [0, 30],
            ';font-weight:500;line-height:',
            [0, 30],
            '}\n.',
            [1],
            'ap0 .',
            [1],
            't .',
            [1],
            'fmy{color:#fa5151;margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'ap0 .',
            [1],
            'fmz{display:flex;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'ap0 .',
            [1],
            'fmz .',
            [1],
            'fm0{border:',
            [0, 2],
            ' solid #9c9c9c;border-radius:',
            [0, 8],
            ';color:#58595b;font-size:',
            [0, 24],
            ';line-height:',
            [0, 24],
            ';padding:',
            [0, 16],
            '}\n.',
            [1],
            'ap0 .',
            [1],
            'fmz .',
            [1],
            'fm0:not(:first-child){margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'ap0 .',
            [1],
            'fmz .',
            [1],
            'fm0.',
            [1],
            'gu{border:',
            [0, 2],
            ' solid var(--theme-color-green,#07c160);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'ap0 .',
            [1],
            'aq7{background:rgba(0,0,0,.03);border-radius:8px;height:',
            [0, 378],
            ';margin:',
            [0, 32],
            ' 0;padding:',
            [0, 24],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            's-{bottom:0;position:fixed;width:100%}\n.',
            [1],
            's- .',
            [1],
            'gw{align-items:center;background-color:#f0f0f0;display:flex;font-size:',
            [0, 22],
            ';justify-content:center;line-height:',
            [0, 32],
            ';padding-bottom:',
            [0, 16],
            '}\n.',
            [1],
            's- .',
            [1],
            '__disable{opacity:.3}\n.',
            [1],
            's- .',
            [1],
            'ah1{background:#fff9e4;color:#ff6722;font-size:',
            [0, 26],
            ';line-height:',
            [0, 70],
            ';padding:0 ',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'fm1{background-color:#fff;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'fm1 .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:500;line-height:',
            [0, 110],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'fm1 .',
            [1],
            'rt{align-items:center;border-top:',
            [0, 2],
            ' solid rgba(0,0,0,.03);color:#58595b;display:flex;font-size:',
            [0, 26],
            ';line-height:',
            [0, 42],
            '}\n.',
            [1],
            'fm1 .',
            [1],
            'rt .',
            [1],
            'lj{text-align:center;width:',
            [0, 190],
            '}\n.',
            [1],
            'fm1 .',
            [1],
            'rt .',
            [1],
            'dd{border-left:',
            [0, 2],
            ' solid rgba(0,0,0,.03);flex:1;padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'fm1 .',
            [1],
            'rt .',
            [1],
            'dd .',
            [1],
            'fm2 .',
            [1],
            'fm3{align-items:center;display:flex}\n.',
            [1],
            'fm1 .',
            [1],
            'rt .',
            [1],
            'dd .',
            [1],
            'fm2 .',
            [1],
            'fm3::before{background:#58595b;border-radius:50%;content:"";height:',
            [0, 6],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 6],
            '}\n.',
            [1],
            'fm1 .',
            [1],
            'rt .',
            [1],
            'dd .',
            [1],
            'gr{display:inline-block}\n.',
            [1],
            'fm1 .',
            [1],
            'rt .',
            [1],
            'dd .',
            [1],
            'fm4{align-items:center;color:#0af;display:flex;font-size:',
            [0, 26],
            ';line-height:1;margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'fm1 .',
            [1],
            'rt .',
            [1],
            'dd .',
            [1],
            'fm4::after{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4730.png.slim.png");background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 30],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 16],
            '}\n.',
            [1],
            'fm1 .',
            [1],
            'rt .',
            [1],
            'dd .',
            [1],
            'fm5{background-color:rgba(250,81,81,.1);border-radius:',
            [0, 8],
            ';color:#fa5151;display:flex;font-size:',
            [0, 24],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 8],
            ';padding:0 ',
            [0, 8],
            '}\n.',
            [1],
            'fm1 .',
            [1],
            'rt .',
            [1],
            'dd .',
            [1],
            'fm5 .',
            [1],
            'e_{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/b54f.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 24],
            ';margin-right:',
            [0, 8],
            ';margin-top:',
            [0, 8],
            ';min-width:',
            [0, 24],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'fm1 .',
            [1],
            'rt .',
            [1],
            'dd .',
            [1],
            'fm5.',
            [1],
            'fm6{background-color:rgba(7,193,96,.1);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'fm1 .',
            [1],
            'rt .',
            [1],
            'dd .',
            [1],
            'fm5.',
            [1],
            'fm6 .',
            [1],
            'e_{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/12b9.png.slim.png")}\n.',
            [1],
            'rz{align-items:center;background-color:#fff;display:flex;flex-direction:column}\n.',
            [1],
            'rz .',
            [1],
            'gp{background-image:url(-do-not-use-local-path-./packageOther/pages/mallLogout/mallLogout.wxss&1&3725);background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 114],
            ';margin-top:',
            [0, 128],
            ';width:',
            [0, 114],
            '}\n.',
            [1],
            'rz .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:500;line-height:',
            [0, 30],
            ';margin-top:',
            [0, 40],
            '}\n.',
            [1],
            'rz .',
            [1],
            'dl{font-size:',
            [0, 26],
            ';line-height:',
            [0, 38],
            ';max-width:',
            [0, 480],
            '}\n.',
            [1],
            'rz .',
            [1],
            'btn,.',
            [1],
            'rz .',
            [1],
            'dl{color:#58595b;margin-top:',
            [0, 32],
            ';text-align:center}\n.',
            [1],
            'rz .',
            [1],
            'btn{border:',
            [0, 2],
            ' solid rgba(0,0,0,.24);border-radius:',
            [0, 8],
            ';font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';width:',
            [0, 630],
            '}\n.',
            [1],
            'rz.',
            [1],
            'cm8{height:',
            [0, 532],
            '}\n.',
            [1],
            'rz.',
            [1],
            'cm8 .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/bfa1.png.slim.png")}\n.',
            [1],
            'rz.',
            [1],
            'fm7{height:',
            [0, 664],
            '}\n.',
            [1],
            'rz.',
            [1],
            'fm7 .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/b700.png.slim.png")}\n.',
            [1],
            'rz.',
            [1],
            'dal{height:',
            [0, 718],
            '}\n.',
            [1],
            'rz.',
            [1],
            'dal .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/e882.png.slim.png")}\n.',
            [1],
            'rz.',
            [1],
            'fm8{height:',
            [0, 530],
            '}\n.',
            [1],
            'rz.',
            [1],
            'fm8 .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/7d48.png.slim.png")}\n.',
            [1],
            'rz.',
            [1],
            'arb{height:',
            [0, 660],
            '}\n.',
            [1],
            'rz.',
            [1],
            'arb .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/e882.png.slim.png")}\n.',
            [1],
            'tt{align-items:center;display:flex;flex-direction:column;justify-content:center;left:0;position:fixed;top:33vh;width:100vw}\n.',
            [1],
            'tt .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/93b9.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:cover;height:',
            [0, 128],
            ';margin-bottom:',
            [0, 24],
            ';width:',
            [0, 128],
            '}\n.',
            [1],
            'tt .',
            [1],
            'd4{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 40],
            ';text-align:center}\n'
        ],
        undefined,
        {
            path: './packageOther/pages/mallLogout/mallLogout.wxss'
        }
    );
}
