$gwx4_XC_18 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_18 || [];
        function gz$gwx4_XC_18_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_18_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_18_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_18_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeDialog']);
                Z([1, false]);
                Z([3, 'ci']);
                Z(z[0]);
                Z([3, 'bq']);
                Z([3, 'cj']);
                Z([a, [3, '我的奖品('], [[6], [[7], [3, 'displayList']], [3, 'length']], [3, ')']]);
                Z([3, 'ck']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'displayList']],
                    [[6], [[7], [3, 'displayList']], [3, 'length']]
                ]);
                Z([[7], [3, 'displayList']]);
                Z([3, 'index']);
                Z([3, 'cp']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeType']],
                    [[6], [[7], [3, 'LW_PRIZE_TYPE']], [3, 'CUSTOM_PRIZE']]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeStatus']],
                        [[6], [[7], [3, 'PRIZE_STATUS']], [3, 'NORMAL']]
                    ],
                    [1, 'cr'],
                    [1, 'cs']
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [
                            [2, '-'],
                            [[6], [[7], [3, 'displayList']], [3, 'length']],
                            [1, 1]
                        ]
                    ],
                    [1, 'margin-bottom: 0rpx;'],
                    [1, '']
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeStatus']],
                    [[6], [[7], [3, 'PRIZE_STATUS']], [3, 'EXPIRED']]
                ]);
                Z([3, 'cx']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeStatus']],
                    [[6], [[7], [3, 'PRIZE_STATUS']], [3, 'USED']]
                ]);
                Z([3, 'cv']);
                Z([3, 'cz']);
                Z([3, 'c1']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'titleText']]]);
                Z([3, 'b5']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'discountText']]]);
                Z([3, 'c7']);
                Z([3, 'c8']);
                Z([3, '兑奖微信:']);
                Z([3, 'c9']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'redeemWxId']], [3, ' ']]);
                Z([3, 'k2']);
                Z([3, 'b0']);
                Z([[6], [[7], [3, 'item']], [3, 'redeemWxId']]);
                Z([3, '复制']);
                Z([3, 'c_']);
                Z([3, '如何兑奖']);
                Z([3, 'aeD']);
                Z([3, 'c-']);
                Z([[7], [3, 'index']]);
                Z([3, 'b8']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'redeemDeadline']]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeType']],
                    [[6], [[7], [3, 'LW_PRIZE_TYPE']], [3, 'PHYSICAL_PRIZE']]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'item']], [3, 'isAfterSale']],
                        [[6], [[7], [3, 'item']], [3, 'orderStatus']]
                    ],
                    [1, 'cq'],
                    [1, 'co']
                ]);
                Z(z[14]);
                Z([[6], [[7], [3, 'item']], [3, 'orderStatus']]);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'item']], [3, 'isAfterSale']],
                    [1, 'cu'],
                    [1, 'ct']
                ]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'orderStatusText']]]);
                Z(z[19]);
                Z([3, 'c0']);
                Z([a, z[21][1]]);
                Z([3, 'c2']);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeStatus']],
                        [[6], [[7], [3, 'PHYSICAL_PRIZE_STATUS']], [3, 'LOGISTICS']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeStatus']],
                        [[6], [[7], [3, 'PHYSICAL_PRIZE_STATUS']], [3, 'SUCCESS']]
                    ]
                ]);
                Z([3, 'k0']);
                Z([3, 'c5']);
                Z(z[37]);
                Z([[7], [3, 'item']]);
                Z([
                    a,
                    z[28][2],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'prizeStatus']],
                            [[6], [[7], [3, 'PHYSICAL_PRIZE_STATUS']], [3, 'LOGISTICS']]
                        ],
                        [1, '填写收货地址'],
                        [1, '查看奖品发放详情']
                    ],
                    z[28][2]
                ]);
                Z([3, 'c6']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeStatus']],
                    [[6], [[7], [3, 'PHYSICAL_PRIZE_STATUS']], [3, 'LOGISTICS']]
                ]);
                Z([3, 'c3']);
                Z([3, '请在截团前填写物流信息，方便团长及时发货']);
                Z([3, 'c4']);
                Z([3, '暂不可填写地址，请联系团长提供收货信息']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeStatus']],
                        [[6], [[7], [3, 'PRIZE_STATUS']], [3, 'NORMAL']]
                    ],
                    [1, 'co'],
                    [1, 'cq']
                ]);
                Z(z[14]);
                Z(z[15]);
                Z(z[16]);
                Z(z[17]);
                Z([3, 'cw']);
                Z(z[19]);
                Z([3, 'b3']);
                Z([3, '¥']);
                Z([3, 'b4']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'discountAmount']]]);
                Z(z[22]);
                Z([a, z[23][1]]);
                Z(z[24]);
                Z(z[38]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'timeText']]]);
                Z([3, 'b7']);
                Z([3, '可在该团长的团购中使用']);
                Z([[7], [3, 'showExplainTip']]);
                Z([3, 'aeF']);
                Z([3, 'da']);
                Z([3, '优惠券说明']);
                Z([3, 'db']);
                Z([3, 'cl']);
                Z([3, 'cm']);
                Z([3, 'cn']);
                Z([3, '暂无奖品']);
                Z([[7], [3, 'showRedeemMethodDialog']]);
                Z([3, 'aeE']);
                Z([3, '知道了']);
                Z([3, 'dc']);
                Z([3, 't']);
                Z([3, '微信兑奖流程']);
                Z([3, 'dd']);
                Z([3, '第一步：复制微信号']);
                Z([3, '第一步：添加团长微信']);
                Z([3, '第三步：将保存的照片或截图发给团长']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_18_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_18_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_18 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_18 = true;
        var x = ['./activityAsy/a/l.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_18_1();
            var oPO = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var xQO = _n('v');
            _rz(z, xQO, 'class', 2, e, s, gg);
            var oRO = _mz(z, 'v', ['bindtap', 3, 'class', 1], [], e, s, gg);
            _(xQO, oRO);
            var fSO = _n('v');
            _rz(z, fSO, 'class', 5, e, s, gg);
            var cTO = _oz(z, 6, e, s, gg);
            _(fSO, cTO);
            _(xQO, fSO);
            var hUO = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 7], [], e, s, gg);
            var oVO = _v();
            _(hUO, oVO);
            if (_oz(z, 8, e, s, gg)) {
                oVO.wxVkey = 1;
                var oXO = _v();
                _(oVO, oXO);
                var lYO = function (t1O, aZO, e2O, gg) {
                    var o4O = _n('v');
                    _rz(z, o4O, 'class', 11, t1O, aZO, gg);
                    var x5O = _v();
                    _(o4O, x5O);
                    if (_oz(z, 12, t1O, aZO, gg)) {
                        x5O.wxVkey = 1;
                        var o6O = _mz(z, 'v', ['class', 13, 'style', 1], [], t1O, aZO, gg);
                        var f7O = _v();
                        _(o6O, f7O);
                        if (_oz(z, 15, t1O, aZO, gg)) {
                            f7O.wxVkey = 1;
                            var h9O = _n('v');
                            _rz(z, h9O, 'class', 16, t1O, aZO, gg);
                            _(f7O, h9O);
                        }
                        var c8O = _v();
                        _(o6O, c8O);
                        if (_oz(z, 17, t1O, aZO, gg)) {
                            c8O.wxVkey = 1;
                            var o0O = _n('v');
                            _rz(z, o0O, 'class', 18, t1O, aZO, gg);
                            _(c8O, o0O);
                        }
                        var cAP = _n('v');
                        _rz(z, cAP, 'class', 19, t1O, aZO, gg);
                        var oBP = _n('v');
                        _rz(z, oBP, 'class', 20, t1O, aZO, gg);
                        var lCP = _oz(z, 21, t1O, aZO, gg);
                        _(oBP, lCP);
                        _(cAP, oBP);
                        var aDP = _n('v');
                        _rz(z, aDP, 'class', 22, t1O, aZO, gg);
                        var tEP = _oz(z, 23, t1O, aZO, gg);
                        _(aDP, tEP);
                        _(cAP, aDP);
                        _(o6O, cAP);
                        var eFP = _n('v');
                        _rz(z, eFP, 'class', 24, t1O, aZO, gg);
                        var bGP = _n('v');
                        _rz(z, bGP, 'class', 25, t1O, aZO, gg);
                        var oHP = _n('v');
                        var xIP = _oz(z, 26, t1O, aZO, gg);
                        _(oHP, xIP);
                        _(bGP, oHP);
                        var oJP = _n('v');
                        _rz(z, oJP, 'class', 27, t1O, aZO, gg);
                        var fKP = _oz(z, 28, t1O, aZO, gg);
                        _(oJP, fKP);
                        var cLP = _mz(z, 'v', ['bindtap', 29, 'class', 1, 'data-wxId', 2], [], t1O, aZO, gg);
                        var hMP = _oz(z, 32, t1O, aZO, gg);
                        _(cLP, hMP);
                        _(oJP, cLP);
                        _(bGP, oJP);
                        _(eFP, bGP);
                        var oNP = _n('v');
                        _rz(z, oNP, 'class', 33, t1O, aZO, gg);
                        var cOP = _oz(z, 34, t1O, aZO, gg);
                        _(oNP, cOP);
                        var oPP = _mz(z, 'v', ['capture-catch:tap', 35, 'class', 1, 'data-index', 2], [], t1O, aZO, gg);
                        _(oNP, oPP);
                        _(eFP, oNP);
                        var lQP = _n('v');
                        _rz(z, lQP, 'class', 38, t1O, aZO, gg);
                        var aRP = _oz(z, 39, t1O, aZO, gg);
                        _(lQP, aRP);
                        _(eFP, lQP);
                        _(o6O, eFP);
                        f7O.wxXCkey = 1;
                        c8O.wxXCkey = 1;
                        _(x5O, o6O);
                    } else if (_oz(z, 40, t1O, aZO, gg)) {
                        x5O.wxVkey = 2;
                        var tSP = _mz(z, 'v', ['class', 41, 'style', 1], [], t1O, aZO, gg);
                        var eTP = _v();
                        _(tSP, eTP);
                        if (_oz(z, 43, t1O, aZO, gg)) {
                            eTP.wxVkey = 1;
                            var bUP = _n('v');
                            _rz(z, bUP, 'class', 44, t1O, aZO, gg);
                            var oVP = _oz(z, 45, t1O, aZO, gg);
                            _(bUP, oVP);
                            _(eTP, bUP);
                        }
                        var xWP = _n('v');
                        _rz(z, xWP, 'class', 46, t1O, aZO, gg);
                        var oXP = _n('v');
                        _rz(z, oXP, 'class', 47, t1O, aZO, gg);
                        var fYP = _oz(z, 48, t1O, aZO, gg);
                        _(oXP, fYP);
                        _(xWP, oXP);
                        _(tSP, xWP);
                        var cZP = _n('v');
                        _rz(z, cZP, 'class', 49, t1O, aZO, gg);
                        var h1P = _v();
                        _(cZP, h1P);
                        if (_oz(z, 50, t1O, aZO, gg)) {
                            h1P.wxVkey = 1;
                            var c3P = _mz(z, 'v', ['catchtap', 51, 'class', 1, 'data-current-index', 2, 'data-current-prize', 3], [], t1O, aZO, gg);
                            var o4P = _oz(z, 55, t1O, aZO, gg);
                            _(c3P, o4P);
                            var l5P = _n('v');
                            _rz(z, l5P, 'class', 56, t1O, aZO, gg);
                            _(c3P, l5P);
                            _(h1P, c3P);
                            var o2P = _v();
                            _(h1P, o2P);
                            if (_oz(z, 57, t1O, aZO, gg)) {
                                o2P.wxVkey = 1;
                                var a6P = _n('v');
                                _rz(z, a6P, 'class', 58, t1O, aZO, gg);
                                var t7P = _oz(z, 59, t1O, aZO, gg);
                                _(a6P, t7P);
                                _(o2P, a6P);
                            }
                            o2P.wxXCkey = 1;
                        } else {
                            h1P.wxVkey = 2;
                            var e8P = _n('v');
                            _rz(z, e8P, 'class', 60, t1O, aZO, gg);
                            var b9P = _oz(z, 61, t1O, aZO, gg);
                            _(e8P, b9P);
                            _(h1P, e8P);
                        }
                        h1P.wxXCkey = 1;
                        _(tSP, cZP);
                        eTP.wxXCkey = 1;
                        _(x5O, tSP);
                    } else {
                        x5O.wxVkey = 3;
                        var o0P = _mz(z, 'v', ['class', 62, 'style', 1], [], t1O, aZO, gg);
                        var xAQ = _v();
                        _(o0P, xAQ);
                        if (_oz(z, 64, t1O, aZO, gg)) {
                            xAQ.wxVkey = 1;
                            var fCQ = _n('v');
                            _rz(z, fCQ, 'class', 65, t1O, aZO, gg);
                            _(xAQ, fCQ);
                        }
                        var oBQ = _v();
                        _(o0P, oBQ);
                        if (_oz(z, 66, t1O, aZO, gg)) {
                            oBQ.wxVkey = 1;
                            var cDQ = _n('v');
                            _rz(z, cDQ, 'class', 67, t1O, aZO, gg);
                            _(oBQ, cDQ);
                        }
                        var hEQ = _n('v');
                        _rz(z, hEQ, 'class', 68, t1O, aZO, gg);
                        var oFQ = _n('v');
                        _rz(z, oFQ, 'class', 69, t1O, aZO, gg);
                        var cGQ = _n('v');
                        var oHQ = _oz(z, 70, t1O, aZO, gg);
                        _(cGQ, oHQ);
                        _(oFQ, cGQ);
                        var lIQ = _n('v');
                        _rz(z, lIQ, 'class', 71, t1O, aZO, gg);
                        var aJQ = _oz(z, 72, t1O, aZO, gg);
                        _(lIQ, aJQ);
                        _(oFQ, lIQ);
                        _(hEQ, oFQ);
                        var tKQ = _n('v');
                        _rz(z, tKQ, 'class', 73, t1O, aZO, gg);
                        var eLQ = _oz(z, 74, t1O, aZO, gg);
                        _(tKQ, eLQ);
                        _(hEQ, tKQ);
                        _(o0P, hEQ);
                        var bMQ = _n('v');
                        _rz(z, bMQ, 'class', 75, t1O, aZO, gg);
                        var oNQ = _n('v');
                        _rz(z, oNQ, 'class', 76, t1O, aZO, gg);
                        var xOQ = _oz(z, 77, t1O, aZO, gg);
                        _(oNQ, xOQ);
                        _(bMQ, oNQ);
                        var oPQ = _n('v');
                        _rz(z, oPQ, 'class', 78, t1O, aZO, gg);
                        var fQQ = _oz(z, 79, t1O, aZO, gg);
                        _(oPQ, fQQ);
                        _(bMQ, oPQ);
                        _(o0P, bMQ);
                        xAQ.wxXCkey = 1;
                        oBQ.wxXCkey = 1;
                        _(x5O, o0P);
                    }
                    x5O.wxXCkey = 1;
                    _(e2O, o4O);
                    return e2O;
                };
                oXO.wxXCkey = 2;
                _2z(z, 9, lYO, e, s, gg, oXO, 'item', 'index', 'index');
                var cWO = _v();
                _(oVO, cWO);
                if (_oz(z, 80, e, s, gg)) {
                    cWO.wxVkey = 1;
                    var cRQ = _mz(z, 'v', ['bindtap', 81, 'class', 1], [], e, s, gg);
                    var hSQ = _oz(z, 83, e, s, gg);
                    _(cRQ, hSQ);
                    var oTQ = _n('v');
                    _rz(z, oTQ, 'class', 84, e, s, gg);
                    _(cRQ, oTQ);
                    _(cWO, cRQ);
                }
                cWO.wxXCkey = 1;
            } else {
                oVO.wxVkey = 2;
                var cUQ = _n('v');
                _rz(z, cUQ, 'class', 85, e, s, gg);
                var oVQ = _n('v');
                _rz(z, oVQ, 'class', 86, e, s, gg);
                _(cUQ, oVQ);
                var lWQ = _n('v');
                _rz(z, lWQ, 'class', 87, e, s, gg);
                var aXQ = _oz(z, 88, e, s, gg);
                _(lWQ, aXQ);
                _(cUQ, lWQ);
                _(oVO, cUQ);
            }
            oVO.wxXCkey = 1;
            _(xQO, hUO);
            _(oPO, xQO);
            _(r, oPO);
            var bOO = _v();
            _(r, bOO);
            if (_oz(z, 89, e, s, gg)) {
                bOO.wxVkey = 1;
                var tYQ = _mz(z, 'i', ['overDialog', -1, 'bind:confirm', 90, 'confirmText', 1], [], e, s, gg);
                var eZQ = _n('v');
                _rz(z, eZQ, 'class', 92, e, s, gg);
                var b1Q = _n('v');
                _rz(z, b1Q, 'class', 93, e, s, gg);
                var o2Q = _oz(z, 94, e, s, gg);
                _(b1Q, o2Q);
                _(eZQ, b1Q);
                var x3Q = _n('v');
                _rz(z, x3Q, 'class', 95, e, s, gg);
                var o4Q = _n('v');
                var f5Q = _n('v');
                var c6Q = _oz(z, 96, e, s, gg);
                _(f5Q, c6Q);
                _(o4Q, f5Q);
                var h7Q = _n('v');
                var o8Q = _oz(z, 97, e, s, gg);
                _(h7Q, o8Q);
                _(o4Q, h7Q);
                var c9Q = _n('v');
                var o0Q = _oz(z, 98, e, s, gg);
                _(c9Q, o0Q);
                _(o4Q, c9Q);
                _(x3Q, o4Q);
                _(eZQ, x3Q);
                _(tYQ, eZQ);
                _(bOO, tYQ);
            }
            bOO.wxXCkey = 1;
            bOO.wxXCkey = 3;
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
                g = '$gwx4_XC_18';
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
    $gwx4_XC_18();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/l.wxml'] = [$gwx4_XC_18, './activityAsy/a/l.wxml'];
} else {
    __wxAppCode__['activityAsy/a/l.wxml'] = $gwx4_XC_18('./activityAsy/a/l.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/l.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ci{background:#fff;border-radius:',
            [0, 16],
            ';padding-bottom:',
            [0, 48],
            ';position:relative;width:',
            [0, 590],
            '}\n.',
            [1],
            'ci .',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0dee.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';position:absolute;right:',
            [0, 24],
            ';top:',
            [0, 24],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'ci .',
            [1],
            'cj{color:#151516;display:flex;font-size:',
            [0, 36],
            ';font-weight:500;justify-content:center;margin-bottom:',
            [0, 40],
            ';padding-top:',
            [0, 42],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck{max-height:',
            [0, 1020],
            ';max-height:66vh;min-height:',
            [0, 300],
            ';overflow:scroll;padding:',
            [0, 0],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck,.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cl{align-items:center;display:flex;flex-direction:column;justify-content:center}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cl{height:',
            [0, 560],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cl .',
            [1],
            'cm{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/eef7.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 144],
            ';margin-top:',
            [0, -40],
            ';width:',
            [0, 160],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cl .',
            [1],
            'cn{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 44],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'co{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/9186.png.slim.png");background-size:',
            [0, 526],
            ' ',
            [0, 164],
            ';display:flex;height:',
            [0, 164],
            ';margin:',
            [0, 24],
            ' ',
            [0, 0],
            ';width:',
            [0, 526],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'co:nth-child(1){margin-top:',
            [0, 0],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp{position:relative}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/ad90.png.slim.png");background-size:',
            [0, 526],
            ' ',
            [0, 164],
            ';display:flex;height:',
            [0, 164],
            ';margin:',
            [0, 24],
            ' ',
            [0, 0],
            ';width:',
            [0, 526],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cq:nth-child(1){margin-top:',
            [0, 0],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cr{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/372a.png.slim.png");background-size:',
            [0, 526],
            ' ',
            [0, 220],
            ';display:flex;height:',
            [0, 220],
            ';margin:',
            [0, 24],
            ' ',
            [0, 0],
            ';width:',
            [0, 526],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cr:nth-child(1){margin-top:',
            [0, 0],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cs{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/3c40.png.slim.png");background-size:',
            [0, 526],
            ' ',
            [0, 220],
            ';display:flex;height:',
            [0, 220],
            ';margin:',
            [0, 24],
            ' ',
            [0, 0],
            ';width:',
            [0, 526],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cs:nth-child(1){margin-top:',
            [0, 0],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'ct{background:rgba(255,153,0,.6)}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'ct,.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cu{align-items:center;border-radius:',
            [0, 0],
            ' ',
            [0, 10],
            ' ',
            [0, 0],
            ' ',
            [0, 10],
            ';color:#fff;display:flex;font-size:',
            [0, 22],
            ';height:',
            [0, 30],
            ';justify-content:center;position:absolute;right:0;width:',
            [0, 86],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cu{background:rgba(0,0,0,.16)}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cv{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/2819.png.slim.png")}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cv,.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cw{background-size:',
            [0, 86],
            ' ',
            [0, 30],
            ';height:',
            [0, 30],
            ';position:absolute;right:0;width:',
            [0, 86],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cw{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/7351.png.slim.png")}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cx{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/7926.png.slim.png");background-size:',
            [0, 86],
            ' ',
            [0, 30],
            ';height:',
            [0, 30],
            ';position:absolute;right:0;width:',
            [0, 86],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cz{align-items:center;display:flex;flex-direction:column;justify-content:center;padding:',
            [0, 20],
            ' ',
            [0, 0],
            ';width:',
            [0, 212],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cz .',
            [1],
            'b3{align-items:baseline;color:rgba(0,0,0,.64);display:flex;font-size:',
            [0, 36],
            ';font-weight:600;justify-content:center}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cz .',
            [1],
            'b3 .',
            [1],
            'b4{font-size:',
            [0, 56],
            ';margin-left:',
            [0, 4],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cz .',
            [1],
            'c0,.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cz .',
            [1],
            'c1{-webkit-box-orient:vertical;-webkit-line-clamp:3;color:rgba(0,0,0,.64);display:-webkit-box;font-size:',
            [0, 32],
            ';font-weight:500;max-width:',
            [0, 134],
            ';overflow:hidden;text-align:center}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cz .',
            [1],
            'c1{margin-bottom:',
            [0, 12],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'cz .',
            [1],
            'b5{color:rgba(0,0,0,.64);display:flex;font-size:',
            [0, 24],
            ';justify-content:center}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'c2{display:flex;flex-direction:column;justify-content:center;padding-left:',
            [0, 24],
            ';width:',
            [0, 314],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'c2 .',
            [1],
            'c3,.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'c2 .',
            [1],
            'c4{color:#58595b;font-size:',
            [0, 24],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'c2 .',
            [1],
            'c4{line-height:',
            [0, 32],
            ';margin-right:',
            [0, 16],
            ';margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'c2 .',
            [1],
            'c5{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'c2 .',
            [1],
            'c5 .',
            [1],
            'c6{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/71ba.png.slim.png");background-size:',
            [0, 24],
            ' ',
            [0, 48],
            ';display:inline;height:',
            [0, 48],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'c7{display:flex;flex-direction:column;justify-content:center;margin-top:',
            [0, 10],
            ';padding:',
            [0, 40],
            ' ',
            [0, 0],
            ' ',
            [0, 40],
            ' ',
            [0, 24],
            ';width:',
            [0, 314],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'c7 .',
            [1],
            'b8{font-weight:400}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'c7 .',
            [1],
            'b7,.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'c7 .',
            [1],
            'b8{color:#58595b;font-size:',
            [0, 24],
            ';line-height:',
            [0, 24],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'c7 .',
            [1],
            'b7{margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'c7 .',
            [1],
            'c8{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'c7 .',
            [1],
            'c8 .',
            [1],
            'c9{align-items:center;display:flex;font-size:',
            [0, 24],
            ';margin-top:',
            [0, 6],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'c7 .',
            [1],
            'c8 .',
            [1],
            'c9 .',
            [1],
            'b0{align-items:center;border:',
            [0, 2],
            ' solid hsla(0,0%,61%,.5);border-radius:',
            [0, 4],
            ';display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 36],
            ';justify-content:center;line-height:',
            [0, 24],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 64],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'c7 .',
            [1],
            'c_{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 24],
            ';margin-bottom:',
            [0, 18],
            ';margin-top:',
            [0, 10],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'cp .',
            [1],
            'c7 .',
            [1],
            'c_ .',
            [1],
            'c-{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4541.png.slim.png");background-position-y:center;background-repeat:no-repeat;background-size:',
            [0, 28],
            ' ',
            [0, 28],
            ';height:',
            [0, 28],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'da{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 28],
            ';justify-content:center;margin-top:',
            [0, 34],
            '}\n.',
            [1],
            'ci .',
            [1],
            'ck .',
            [1],
            'da .',
            [1],
            'db{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/eea1.png.slim.png");background-repeat:no-repeat;background-size:',
            [0, 28],
            ' ',
            [0, 28],
            ';height:',
            [0, 28],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'dc .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 46],
            '}\n.',
            [1],
            'dc .',
            [1],
            'dd{color:#58595b;display:flex;font-size:',
            [0, 30],
            ';justify-content:center;line-height:',
            [0, 42],
            ';margin-top:',
            [0, 20],
            ';text-align:left}\n'
        ],
        undefined,
        {
            path: './activityAsy/a/l.wxss'
        }
    );
}
