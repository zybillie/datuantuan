$gwx14_XC_52 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_52 || [];
        function gz$gwx14_XC_52_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'paymentList']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'paymentList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'onImpr']);
                Z([3, 'v7']);
                Z([[7], [3, 'isV2']]);
                Z([3, 'oH']);
                Z([3, 'v9']);
                Z([3, ' 使用 ']);
                Z([[6], [[6], [[7], [3, 'PAYMENT_INFO']], [[6], [[7], [3, 'selectedPaymentInfo']], [3, 'payMethod']]], [3, 'icon']]);
                Z([a, [[6], [[6], [[7], [3, 'PAYMENT_INFO']], [[6], [[7], [3, 'selectedPaymentInfo']], [3, 'payMethod']]], [3, 'desc']], [3, '，更换支付方式 ']]);
                Z([3, 'v_']);
                Z([[7], [3, 'paymentList']]);
                Z([3, 'payMethod']);
                Z([3, 'handleChange']);
                Z([3, 'v-']);
                Z([[6], [[7], [3, 'item']], [3, 'payMethod']]);
                Z([3, 'wa']);
                Z([a, [3, "background-image: url('"], [[6], [[6], [[7], [3, 'PAYMENT_INFO']], [[6], [[7], [3, 'item']], [3, 'payMethod']]], [3, 'icon']], [3, "')"]]);
                Z([3, 'wb']);
                Z([a, [[6], [[6], [[7], [3, 'PAYMENT_INFO']], [[6], [[7], [3, 'item']], [3, 'payMethod']]], [3, 'desc']]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'selectedPaymentInfo']], [3, 'payMethod']],
                    [[6], [[7], [3, 'item']], [3, 'payMethod']]
                ]);
                Z([3, 'wc']);
                Z([[7], [3, 'showChangePanel']]);
                Z(z[4]);
                Z([3, '选择支付方式']);
                Z([3, 'v7 v8']);
                Z([3, 'body']);
                Z(z[10]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z(z[14]);
                Z(z[15]);
                Z([a, z[16][1], z[16][2], z[16][3]]);
                Z(z[17]);
                Z([a, z[18][1]]);
                Z(z[19]);
                Z(z[20]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1;
        }
        function gz$gwx14_XC_52_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_52_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isClosed']],
                    [1, '已关闭'],
                    [1, '待支付']
                ]);
                Z([[7], [3, 'fetchSuccess']]);
                Z([3, 'g8c']);
                Z([3, 'cg8']);
                Z([3, 'awl']);
                Z([3, 'am6']);
                Z([
                    a,
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isClosed']],
                        [1, '已关闭'],
                        [1, '待支付']
                    ],
                    [3, ' ']
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isClosed']]
                ]);
                Z([3, 'g8d']);
                Z([3, ' 请在 ']);
                Z([3, 'time-counter']);
                Z([3, 'autoCloseOrder']);
                Z([[6], [[7], [3, 'orderInfo']], [3, 'payTimeout']]);
                Z([3, 'kd']);
                Z([3, ' 内完成支付 ']);
                Z([3, 'awm']);
                Z([
                    a,
                    [3, 'cob '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isClosed']],
                        [1, ''],
                        [1, 'g8e']
                    ],
                    [3, ' ']
                ]);
                Z([3, 'bf4']);
                Z([1, false]);
                Z([[7], [3, 'messageInfo']]);
                Z([[7], [3, 'orderInfo']]);
                Z(z[19]);
                Z(z[22]);
                Z(z[20]);
                Z(z[19]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'orderInfo']], [3, 'applicationInfoList']],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'orderInfo']], [3, 'applicationInfoList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'btk']);
                Z([[6], [[7], [3, 'orderInfo']], [3, 'applicationInfoList']]);
                Z(z[19]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'orderInfo']], [3, 'displayType']],
                        [[6], [[7], [3, 'DISPLAY_TYPE']], [3, 'localLifeServer']]
                    ],
                    [[6], [[7], [3, 'orderInfo']], [3, 'localServiceInfo']]
                ]);
                Z([[6], [[7], [3, 'orderInfo']], [3, 'localServiceInfo']]);
                Z([3, '#f5f5f5']);
                Z([3, 'bottom']);
                Z([3, 'syncUserInfo']);
                Z(z[22]);
                Z(z[19]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'customPaymentList']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'customPaymentList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'bN']);
                Z([[7], [3, 'customPaymentList']]);
                Z([[7], [3, 'tracking']]);
                Z(z[19]);
                Z([3, 'handleCloseOrder']);
                Z([3, 'fp']);
                Z([3, 'closeOrderBtnImpr']);
                Z([3, 'ca2']);
                Z([3, 'close-text']);
                Z([3, '关闭订单']);
                Z(z[19]);
                Z([3, 'fe']);
                Z([
                    a,
                    [3, 'd_w '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isClosed']],
                        [1, 'a3h'],
                        [1, '']
                    ]
                ]);
                Z([3, 'handleSubmit']);
                Z([3, 'eyx']);
                Z([3, 'al2']);
                Z([a, [3, '￥'], [[6], [[7], [3, 'orderInfo']], [3, 'orderAmountStr']]]);
                Z([3, 'g8f']);
                Z([3, '立即支付']);
                Z([3, 'a4-']);
                Z([3, '_wxModal']);
                Z([3, 'aV']);
                Z([3, 'handleSelectReason']);
                Z([[7], [3, 'orderCloseReasonPanelVisible']]);
                Z([[7], [3, 'backDialogVisible']]);
                Z([3, 'hideBackDialog']);
                Z([3, 'inner']);
                Z(z[20]);
                Z([3, 'g8g']);
                Z([3, 't']);
                Z([3, '本订单尚未支付，是否要保留订单?']);
                Z([3, 'lq']);
                Z([3, '您可稍后返回快团团完成支付']);
                Z([3, 'holdOrderAndBack']);
                Z([3, 'btn g8h']);
                Z([3, '保留订单并退出']);
                Z([3, 'closeOrderAndBack']);
                Z([3, 'btn fp']);
                Z(z[48]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_52_2);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_52 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_52 = true;
        var x = ['./packageToC/$/cn.wxml', './packageToC/pages/toPayOrderDetail/toPayOrderDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_52_1();
            var tCFF = _v();
            _(r, tCFF);
            if (_oz(z, 0, e, s, gg)) {
                tCFF.wxVkey = 1;
                var bEFF = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 1], [], e, s, gg);
                var oFFF = _n('v');
                _rz(z, oFFF, 'class', 2, e, s, gg);
                var xGFF = _v();
                _(oFFF, xGFF);
                if (_oz(z, 3, e, s, gg)) {
                    xGFF.wxVkey = 1;
                    var oHFF = _mz(z, 'v', ['bindtap', 4, 'class', 1], [], e, s, gg);
                    var fIFF = _oz(z, 6, e, s, gg);
                    _(oHFF, fIFF);
                    var cJFF = _n('a');
                    _rz(z, cJFF, 'src', 7, e, s, gg);
                    _(oHFF, cJFF);
                    var hKFF = _oz(z, 8, e, s, gg);
                    _(oHFF, hKFF);
                    var oLFF = _n('v');
                    _rz(z, oLFF, 'class', 9, e, s, gg);
                    _(oHFF, oLFF);
                    _(xGFF, oHFF);
                } else {
                    xGFF.wxVkey = 2;
                    var cMFF = _v();
                    _(xGFF, cMFF);
                    var oNFF = function (aPFF, lOFF, tQFF, gg) {
                        var bSFF = _mz(z, 'v', ['bindtap', 12, 'class', 1, 'data-pay-method', 2], [], aPFF, lOFF, gg);
                        var xUFF = _mz(z, 'v', ['class', 15, 'style', 1], [], aPFF, lOFF, gg);
                        _(bSFF, xUFF);
                        var oVFF = _n('v');
                        _rz(z, oVFF, 'class', 17, aPFF, lOFF, gg);
                        var fWFF = _oz(z, 18, aPFF, lOFF, gg);
                        _(oVFF, fWFF);
                        _(bSFF, oVFF);
                        var oTFF = _v();
                        _(bSFF, oTFF);
                        if (_oz(z, 19, aPFF, lOFF, gg)) {
                            oTFF.wxVkey = 1;
                            var cXFF = _n('v');
                            _rz(z, cXFF, 'class', 20, aPFF, lOFF, gg);
                            _(oTFF, cXFF);
                        }
                        oTFF.wxXCkey = 1;
                        _(tQFF, bSFF);
                        return tQFF;
                    };
                    cMFF.wxXCkey = 2;
                    _2z(z, 10, oNFF, e, s, gg, cMFF, 'item', 'index', 'payMethod');
                }
                xGFF.wxXCkey = 1;
                xGFF.wxXCkey = 3;
                _(bEFF, oFFF);
                _(tCFF, bEFF);
            }
            var eDFF = _v();
            _(r, eDFF);
            if (_oz(z, 21, e, s, gg)) {
                eDFF.wxVkey = 1;
                var hYFF = _mz(z, 'p', ['show', -1, 'slow', -1, 'bindclose', 22, 'title', 1], [], e, s, gg);
                var oZFF = _mz(z, 'v', ['class', 24, 'slot', 1], [], e, s, gg);
                var c1FF = _v();
                _(oZFF, c1FF);
                var o2FF = function (a4FF, l3FF, t5FF, gg) {
                    var b7FF = _mz(z, 'v', ['bindtap', 28, 'class', 1, 'data-pay-method', 2], [], a4FF, l3FF, gg);
                    var x9FF = _mz(z, 'v', ['class', 31, 'style', 1], [], a4FF, l3FF, gg);
                    _(b7FF, x9FF);
                    var o0FF = _n('v');
                    _rz(z, o0FF, 'class', 33, a4FF, l3FF, gg);
                    var fAGF = _oz(z, 34, a4FF, l3FF, gg);
                    _(o0FF, fAGF);
                    _(b7FF, o0FF);
                    var o8FF = _v();
                    _(b7FF, o8FF);
                    if (_oz(z, 35, a4FF, l3FF, gg)) {
                        o8FF.wxVkey = 1;
                        var cBGF = _n('v');
                        _rz(z, cBGF, 'class', 36, a4FF, l3FF, gg);
                        _(o8FF, cBGF);
                    }
                    o8FF.wxXCkey = 1;
                    _(t5FF, b7FF);
                    return t5FF;
                };
                c1FF.wxXCkey = 2;
                _2z(z, 26, o2FF, e, s, gg, c1FF, 'item', 'index', 'payMethod');
                var hCGF = _n('t');
                _(oZFF, hCGF);
                _(hYFF, oZFF);
                _(eDFF, hYFF);
            }
            tCFF.wxXCkey = 1;
            tCFF.wxXCkey = 3;
            eDFF.wxXCkey = 1;
            eDFF.wxXCkey = 3;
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
            var z = gz$gwx14_XC_52_2();
            var cEGF = _n('r');
            _rz(z, cEGF, 'style', 0, e, s, gg);
            var aHGF = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bind:back', 1, 'title', 1], [], e, s, gg);
            _(cEGF, aHGF);
            var oFGF = _v();
            _(cEGF, oFGF);
            if (_oz(z, 3, e, s, gg)) {
                oFGF.wxVkey = 1;
                var tIGF = _n('v');
                _rz(z, tIGF, 'class', 4, e, s, gg);
                var xMGF = _n('v');
                _rz(z, xMGF, 'class', 5, e, s, gg);
                var oNGF = _n('v');
                _rz(z, oNGF, 'class', 6, e, s, gg);
                var cPGF = _n('v');
                _rz(z, cPGF, 'class', 7, e, s, gg);
                var hQGF = _oz(z, 8, e, s, gg);
                _(cPGF, hQGF);
                _(oNGF, cPGF);
                var fOGF = _v();
                _(oNGF, fOGF);
                if (_oz(z, 9, e, s, gg)) {
                    fOGF.wxVkey = 1;
                    var oRGF = _n('v');
                    _rz(z, oRGF, 'class', 10, e, s, gg);
                    var cSGF = _oz(z, 11, e, s, gg);
                    _(oRGF, cSGF);
                    var oTGF = _n('v');
                    _rz(z, oTGF, 'class', 12, e, s, gg);
                    var lUGF = _mz(z, 'cx', ['bind:end', 13, 'endTime', 1, 'externalClass', 2], [], e, s, gg);
                    _(oTGF, lUGF);
                    _(oRGF, oTGF);
                    var aVGF = _oz(z, 16, e, s, gg);
                    _(oRGF, aVGF);
                    _(fOGF, oRGF);
                }
                fOGF.wxXCkey = 1;
                fOGF.wxXCkey = 3;
                _(xMGF, oNGF);
                var tWGF = _n('v');
                _rz(z, tWGF, 'class', 17, e, s, gg);
                var eXGF = _n('v');
                _rz(z, eXGF, 'class', 18, e, s, gg);
                _(tWGF, eXGF);
                _(xMGF, tWGF);
                _(tIGF, xMGF);
                var bYGF = _n('v');
                _rz(z, bYGF, 'class', 19, e, s, gg);
                _(tIGF, bYGF);
                var oZGF = _mz(z, 'r6', ['canRemark', 20, 'messageInfo', 1, 'orderInfo', 2], [], e, s, gg);
                _(tIGF, oZGF);
                var x1GF = _n('v');
                _rz(z, x1GF, 'class', 23, e, s, gg);
                _(tIGF, x1GF);
                var o2GF = _mz(z, 'r7', ['orderInfo', 24, 'showCall', 1], [], e, s, gg);
                _(tIGF, o2GF);
                var f3GF = _n('v');
                _rz(z, f3GF, 'class', 26, e, s, gg);
                _(tIGF, f3GF);
                var eJGF = _v();
                _(tIGF, eJGF);
                if (_oz(z, 27, e, s, gg)) {
                    eJGF.wxVkey = 1;
                    var c4GF = _n('v');
                    _rz(z, c4GF, 'class', 28, e, s, gg);
                    var h5GF = _n('gt');
                    _rz(z, h5GF, 'applicationInfoList', 29, e, s, gg);
                    _(c4GF, h5GF);
                    _(eJGF, c4GF);
                    var o6GF = _n('v');
                    _rz(z, o6GF, 'class', 30, e, s, gg);
                    _(eJGF, o6GF);
                }
                var bKGF = _v();
                _(tIGF, bKGF);
                if (_oz(z, 31, e, s, gg)) {
                    bKGF.wxVkey = 1;
                    var c7GF = _mz(z, 'vp', ['localServiceInfo', 32, 'splitLineColor', 1, 'splitLinePosition', 2], [], e, s, gg);
                    _(bKGF, c7GF);
                }
                var o8GF = _mz(z, 'vn', ['bind:sync', 35, 'orderInfo', 1], [], e, s, gg);
                _(tIGF, o8GF);
                var l9GF = _n('v');
                _rz(z, l9GF, 'class', 37, e, s, gg);
                _(tIGF, l9GF);
                var oLGF = _v();
                _(tIGF, oLGF);
                if (_oz(z, 38, e, s, gg)) {
                    oLGF.wxVkey = 1;
                    var a0GF = _mz(z, 'f2', ['bind:change', 39, 'paymentList', 1, 'trackingInfo', 2], [], e, s, gg);
                    _(oLGF, a0GF);
                    var tAHF = _n('v');
                    _rz(z, tAHF, 'class', 42, e, s, gg);
                    _(oLGF, tAHF);
                }
                var eBHF = _mz(z, 'v', ['catch:tap', 43, 'class', 1], [], e, s, gg);
                var bCHF = _mz(z, 'e', ['bind:onImpr', 45, 'observerClass', 1], [], e, s, gg);
                _(eBHF, bCHF);
                var oDHF = _n('v');
                _rz(z, oDHF, 'class', 47, e, s, gg);
                var xEHF = _oz(z, 48, e, s, gg);
                _(oDHF, xEHF);
                _(eBHF, oDHF);
                _(tIGF, eBHF);
                var oFHF = _n('v');
                _rz(z, oFHF, 'class', 49, e, s, gg);
                _(tIGF, oFHF);
                var fGHF = _n('v');
                _rz(z, fGHF, 'class', 50, e, s, gg);
                var cHHF = _n('v');
                _rz(z, cHHF, 'class', 51, e, s, gg);
                var hIHF = _mz(z, 'v', ['catch:tap', 52, 'class', 1], [], e, s, gg);
                var oJHF = _n('v');
                _rz(z, oJHF, 'class', 54, e, s, gg);
                var cKHF = _oz(z, 55, e, s, gg);
                _(oJHF, cKHF);
                _(hIHF, oJHF);
                var oLHF = _n('v');
                _rz(z, oLHF, 'class', 56, e, s, gg);
                var lMHF = _oz(z, 57, e, s, gg);
                _(oLHF, lMHF);
                _(hIHF, oLHF);
                _(cHHF, hIHF);
                _(fGHF, cHHF);
                var aNHF = _n('t');
                _(fGHF, aNHF);
                _(tIGF, fGHF);
                var tOHF = _n('v');
                _rz(z, tOHF, 'class', 58, e, s, gg);
                _(tIGF, tOHF);
                eJGF.wxXCkey = 1;
                eJGF.wxXCkey = 3;
                bKGF.wxXCkey = 1;
                bKGF.wxXCkey = 3;
                oLGF.wxXCkey = 1;
                oLGF.wxXCkey = 3;
                _(oFGF, tIGF);
            }
            var ePHF = _n('t');
            _(cEGF, ePHF);
            var bQHF = _n('an');
            _rz(z, bQHF, 'id', 59, e, s, gg);
            _(cEGF, bQHF);
            var oRHF = _mz(z, 'c1', ['bind:close', 60, 'bind:confirm', 1, 'show', 2], [], e, s, gg);
            _(cEGF, oRHF);
            var lGGF = _v();
            _(cEGF, lGGF);
            if (_oz(z, 63, e, s, gg)) {
                lGGF.wxVkey = 1;
                var xSHF = _mz(z, 'c', ['bind:close', 64, 'closeType', 1, 'showClose', 2], [], e, s, gg);
                var oTHF = _n('v');
                _rz(z, oTHF, 'class', 67, e, s, gg);
                var fUHF = _n('v');
                _rz(z, fUHF, 'class', 68, e, s, gg);
                var cVHF = _oz(z, 69, e, s, gg);
                _(fUHF, cVHF);
                _(oTHF, fUHF);
                var hWHF = _n('v');
                _rz(z, hWHF, 'class', 70, e, s, gg);
                var oXHF = _oz(z, 71, e, s, gg);
                _(hWHF, oXHF);
                _(oTHF, hWHF);
                var cYHF = _mz(z, 'v', ['catch:tap', 72, 'class', 1], [], e, s, gg);
                var oZHF = _oz(z, 74, e, s, gg);
                _(cYHF, oZHF);
                _(oTHF, cYHF);
                var l1HF = _mz(z, 'v', ['catch:tap', 75, 'class', 1], [], e, s, gg);
                var a2HF = _oz(z, 77, e, s, gg);
                _(l1HF, a2HF);
                _(oTHF, l1HF);
                _(xSHF, oTHF);
                _(lGGF, xSHF);
            }
            oFGF.wxXCkey = 1;
            oFGF.wxXCkey = 3;
            lGGF.wxXCkey = 1;
            lGGF.wxXCkey = 3;
            _(r, cEGF);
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
                g = '$gwx14_XC_52';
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
    $gwx14_XC_52();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/cn.wxml'] = [$gwx14_XC_52, './packageToC/$/cn.wxml'];
} else {
    __wxAppCode__['packageToC/$/cn.wxml'] = $gwx14_XC_52('./packageToC/$/cn.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/toPayOrderDetail/toPayOrderDetail.wxml'] = [$gwx14_XC_52, './packageToC/pages/toPayOrderDetail/toPayOrderDetail.wxml'];
} else {
    __wxAppCode__['packageToC/pages/toPayOrderDetail/toPayOrderDetail.wxml'] = $gwx14_XC_52('./packageToC/pages/toPayOrderDetail/toPayOrderDetail.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/$/cn.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'v7{background-color:#fff;width:100%}\n.',
            [1],
            'v7.',
            [1],
            'v8{height:',
            [0, 338],
            '}\n.',
            [1],
            'v7 .',
            [1],
            'v9{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 72],
            ';justify-content:center;line-height:1}\n.',
            [1],
            'v7 .',
            [1],
            'v9 wx-image{height:',
            [0, 32],
            ';margin:0 ',
            [0, 8],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'v7 .',
            [1],
            'v9 .',
            [1],
            'v_{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/b8a3.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 24],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'v7 .',
            [1],
            'v-{align-items:center;display:flex;height:',
            [0, 110],
            ';padding:0 ',
            [0, 32],
            ';position:relative;width:100%}\n.',
            [1],
            'v7 .',
            [1],
            'v- .',
            [1],
            'wa{background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';margin-right:',
            [0, 22],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'v7 .',
            [1],
            'v- .',
            [1],
            'wb{color:#151516;flex-grow:1;font-size:',
            [0, 32],
            '}\n.',
            [1],
            'v7 .',
            [1],
            'v- .',
            [1],
            'wc{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/9e98.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 40],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'v7 .',
            [1],
            'v-:not(:last-child):after{background-color:rgba(0,0,0,.03);bottom:0;content:"";height:1px;left:',
            [0, 32],
            ';position:absolute;right:0}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToC/$/cn.wxss:1:187)',
        {
            path: './packageToC/$/cn.wxss'
        }
    );
    __wxAppCode__['packageToC/pages/toPayOrderDetail/toPayOrderDetail.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'g8c{line-height:1}\n.',
            [1],
            'g8c,.',
            [1],
            'g8c .',
            [1],
            'bf4{background-color:#f5f5f5}\n.',
            [1],
            'g8c .',
            [1],
            'bf4{height:',
            [0, 24],
            '}\n.',
            [1],
            'g8c .',
            [1],
            'cg8{align-items:center;background-color:#fff;display:flex;justify-content:space-between;padding:0 ',
            [0, 36],
            '}\n.',
            [1],
            'g8c .',
            [1],
            'cg8 .',
            [1],
            'awl{padding-left:',
            [0, 10],
            '}\n.',
            [1],
            'g8c .',
            [1],
            'cg8 .',
            [1],
            'awl .',
            [1],
            'am6{font-size:',
            [0, 48],
            ';font-weight:700;line-height:',
            [0, 48],
            '}\n.',
            [1],
            'g8c .',
            [1],
            'cg8 .',
            [1],
            'awl .',
            [1],
            'g8d{color:#58595b;display:flex;font-size:',
            [0, 26],
            ';line-height:1;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'g8c .',
            [1],
            'cg8 .',
            [1],
            'awl .',
            [1],
            'g8d .',
            [1],
            'kd{color:#ff6722;font-weight:700}\n.',
            [1],
            'g8c .',
            [1],
            'cg8 .',
            [1],
            'awm .',
            [1],
            'cob{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0611.png.slim.png");background-repeat:no-repeat;background-size:cover;height:',
            [0, 200],
            ';width:',
            [0, 200],
            '}\n.',
            [1],
            'g8c .',
            [1],
            'cg8 .',
            [1],
            'awm .',
            [1],
            'g8e{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/a54b.png.slim.png")}\n.',
            [1],
            'g8c .',
            [1],
            'btk{padding:',
            [0, 32],
            '}\n.',
            [1],
            'g8c .',
            [1],
            'btk,.',
            [1],
            'g8c .',
            [1],
            'fp{background-color:#fff}\n.',
            [1],
            'g8c .',
            [1],
            'fp{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 96],
            ';justify-content:center;position:relative}\n.',
            [1],
            'g8c .',
            [1],
            'fp .',
            [1],
            'ca2{height:',
            [0, 80],
            '!important;left:0;position:absolute;top:0;width:1px!important}\n.',
            [1],
            'g8c .',
            [1],
            'fe{background-color:#fff;bottom:0;color:#58595b;left:0;position:fixed;right:0}\n.',
            [1],
            'g8c .',
            [1],
            'fe .',
            [1],
            'd_w{display:flex;height:',
            [0, 108],
            '}\n.',
            [1],
            'g8c .',
            [1],
            'fe .',
            [1],
            'd_w.',
            [1],
            'a3h{opacity:.3}\n.',
            [1],
            'g8c .',
            [1],
            'fe .',
            [1],
            'd_w .',
            [1],
            'eyx{align-items:center;background-color:var(--theme-color-green,#07c160);color:#fff;display:flex;flex:1;flex-direction:column;justify-content:center}\n.',
            [1],
            'g8c .',
            [1],
            'fe .',
            [1],
            'd_w .',
            [1],
            'eyx .',
            [1],
            'al2{font-family:ktt-number;font-size:',
            [0, 36],
            ';font-weight:700}\n.',
            [1],
            'g8c .',
            [1],
            'fe .',
            [1],
            'd_w .',
            [1],
            'eyx .',
            [1],
            'g8f{font-size:',
            [0, 34],
            ';margin-top:',
            [0, 4],
            '}\n.',
            [1],
            'g8c .',
            [1],
            'a4-{height:',
            [0, 108],
            '}\n.',
            [1],
            'g8g{align-items:center;background-color:#fff;border-radius:',
            [0, 16],
            ';display:flex;flex-direction:column;line-height:1;padding:',
            [0, 32],
            ' ',
            [0, 32],
            ' ',
            [0, 48],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'g8g .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 46],
            ';margin-top:',
            [0, 16],
            ';text-align:center;width:',
            [0, 400],
            '}\n.',
            [1],
            'g8g .',
            [1],
            'lq{color:#58595b;font-size:',
            [0, 30],
            ';margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'g8g .',
            [1],
            'btn{align-items:center;border:1px solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:100%}\n.',
            [1],
            'g8g .',
            [1],
            'g8h{margin-top:',
            [0, 40],
            '}\n.',
            [1],
            'g8g .',
            [1],
            'fp{margin-top:',
            [0, 24],
            '}\n'
        ],
        undefined,
        {
            path: './packageToC/pages/toPayOrderDetail/toPayOrderDetail.wxss'
        }
    );
}
