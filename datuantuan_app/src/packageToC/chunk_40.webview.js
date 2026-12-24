$gwx14_XC_35 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_35 || [];
        function gz$gwx14_XC_35_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_35_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_35_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_35_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[7], [3, 'showPageData']],
                        [[7], [3, 'couponSceneId']]
                    ],
                    [1, '扫码领优惠'],
                    [1, '超值优惠券']
                ]);
                Z([[7], [3, 'showPageData']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'receiveStatus']],
                        [[6], [[7], [3, 'RECEIVE_STATUS']], [3, 'canReceive']]
                    ],
                    [[7], [3, 'couponSceneId']]
                ]);
                Z([3, 'g30']);
                Z([
                    a,
                    [3, 'width: 100vw;height:100vh; background-image:url('],
                    [[6], [[7], [3, 'couponSceneBg']], [3, 'bg']],
                    [3, ');background-size: contain;background-repeat: no-repeat; ']
                ]);
                Z([3, 'g31']);
                Z([3, 'g32']);
                Z([3, '请输入领券密码']);
                Z([3, 'bindCodeInputBlur']);
                Z([3, 'bindCodeChange']);
                Z([3, 'dsc']);
                Z([3, '10']);
                Z([3, '30']);
                Z([3, '请输入密码']);
                Z([3, 'color:#9C9C9C;font-size:30rpx;line-height:36rpx;text-align:center']);
                Z([3, 'text']);
                Z([[7], [3, 'inputCode']]);
                Z([3, 'handleReceive']);
                Z([3, 'ca']);
                Z([3, '立即领取']);
                Z([
                    [2, '==='],
                    [[7], [3, 'receiveStatus']],
                    [[6], [[7], [3, 'RECEIVE_STATUS']], [3, 'canReceive']]
                ]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'receiveEleImpr']]);
                Z([3, 'g3w']);
                Z([3, 'dcq']);
                Z([3, 'handleToCaptain']);
                Z([3, 'ahj']);
                Z([3, 'h']);
                Z([[7], [3, 'ownerAvatar']]);
                Z([3, 'j2']);
                Z([a, [[7], [3, 'ownerNickName']]]);
                Z([3, 'dl']);
                Z([3, '送您一张超值优惠券']);
                Z(z[18]);
                Z([3, 'vv']);
                Z([3, 'g5']);
                Z([3, '¥']);
                Z([a, [[6], [[6], [[7], [3, 'resCouponVolist']], [1, 0]], [3, 'couponAmountYuan']]]);
                Z([3, 'g3z']);
                Z([[6], [[6], [[7], [3, 'resCouponVolist']], [1, 0]], [3, 'isNormal']]);
                Z([3, '无门槛优惠券']);
                Z([a, [3, '满'], [[6], [[6], [[7], [3, 'resCouponVolist']], [1, 0]], [3, 'couponThresholdYuan']], [3, '可用']]);
                Z([[7], [3, 'isDc']]);
                Z([3, 'g3x']);
                Z(z[18]);
                Z([3, 'g3y']);
                Z(z[20]);
                Z([3, 'c1_']);
                Z([3, 'g0z']);
                Z([
                    a,
                    [3, 'fo '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, '$gray']], [3, 'doubleEleActivitiesRedPacket']],
                        [1, 'bgd'],
                        [1, '']
                    ]
                ]);
                Z([3, 'm3']);
                Z(z[27]);
                Z(z[28]);
                Z([3, 'bxk']);
                Z([a, z[30][1], [3, ' ']]);
                Z([[7], [3, 'resCouponVolist']]);
                Z([3, 'index']);
                Z([
                    a,
                    [3, 'g01 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [1, 0]
                        ],
                        [1, 'a6a'],
                        [1, '']
                    ]
                ]);
                Z([3, 'left']);
                Z(z[35]);
                Z(z[36]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'couponAmountYuan']]]);
                Z([[6], [[7], [3, 'item']], [3, 'isNormal']]);
                Z([3, 'lj']);
                Z([3, '无门槛']);
                Z(z[63]);
                Z([a, z[41][1], [[6], [[7], [3, 'item']], [3, 'couponThresholdYuan']], z[41][3]]);
                Z([3, 'right']);
                Z([3, 'b6f']);
                Z([3, 'g02']);
                Z([3, '超值优惠券']);
                Z([[6], [[7], [3, 'item']], [3, 'expireTime']]);
                Z([3, 'gn']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'expireTime']], [3, '前可使用']]);
                Z(z[72]);
                Z([3, '仅限“']);
                Z([a, z[30][1]]);
                Z([3, '”团购使用']);
                Z([3, 'm']);
                Z([
                    [2, '==='],
                    [[7], [3, 'receiveStatus']],
                    [[6], [[7], [3, 'RECEIVE_STATUS']], [3, 'received']]
                ]);
                Z([3, 'wx/4e4f']);
                Z([3, 'g03']);
                Z([3, 'wx/12c9']);
                Z(z[81]);
                Z(z[79]);
                Z(z[25]);
                Z([3, 'g04']);
                Z([3, '去使用']);
                Z([[7], [3, 'ownerUserNo']]);
                Z([3, 'handleHotSellLoaded']);
                Z([3, 'g05']);
                Z(z[88]);
                Z([3, 'g06']);
                Z([3, 'header']);
                Z([3, 'ia']);
                Z([3, 't']);
                Z([3, '团长的爆款好货']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'hotSellLoaded']],
                    [
                        [2, '!'],
                        [[7], [3, 'hasHotSellActs']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无团购']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_35_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_35_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_35 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_35 = true;
        var x = ['./packageToC/pages/inputCouponToC/inputCouponToC.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_35_1();
            var cSHE = _n('r');
            _rz(z, cSHE, 'style', 0, e, s, gg);
            var lUHE = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cSHE, lUHE);
            var oTHE = _v();
            _(cSHE, oTHE);
            if (_oz(z, 2, e, s, gg)) {
                oTHE.wxVkey = 1;
                var aVHE = _v();
                _(oTHE, aVHE);
                if (_oz(z, 3, e, s, gg)) {
                    aVHE.wxVkey = 1;
                    var tWHE = _mz(z, 'v', ['class', 4, 'style', 1], [], e, s, gg);
                    var eXHE = _n('v');
                    _rz(z, eXHE, 'class', 6, e, s, gg);
                    var bYHE = _n('v');
                    _rz(z, bYHE, 'class', 7, e, s, gg);
                    var oZHE = _oz(z, 8, e, s, gg);
                    _(bYHE, oZHE);
                    _(eXHE, bYHE);
                    var x1HE = _mz(
                        z,
                        'input',
                        ['bindblur', 9, 'bindinput', 1, 'class', 2, 'cursorSpacing', 3, 'maxlength', 4, 'placeholder', 5, 'placeholderStyle', 6, 'type', 7, 'value', 8],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(eXHE, x1HE);
                    var o2HE = _mz(z, 'v', ['bindtap', 18, 'class', 1], [], e, s, gg);
                    var f3HE = _oz(z, 20, e, s, gg);
                    _(o2HE, f3HE);
                    _(eXHE, o2HE);
                    _(tWHE, eXHE);
                    _(aVHE, tWHE);
                } else if (_oz(z, 21, e, s, gg)) {
                    aVHE.wxVkey = 2;
                    var c4HE = _mz(z, 'e', ['useNew', -1, 'log', 22], [], e, s, gg);
                    var h5HE = _n('v');
                    _rz(z, h5HE, 'class', 23, e, s, gg);
                    var o6HE = _n('v');
                    _rz(z, o6HE, 'class', 24, e, s, gg);
                    var o8HE = _mz(z, 'v', ['bindtap', 25, 'class', 1], [], e, s, gg);
                    var l9HE = _mz(z, 'j', ['externalClass', 27, 'src', 1], [], e, s, gg);
                    _(o8HE, l9HE);
                    var a0HE = _n('v');
                    _rz(z, a0HE, 'class', 29, e, s, gg);
                    var tAIE = _oz(z, 30, e, s, gg);
                    _(a0HE, tAIE);
                    _(o8HE, a0HE);
                    _(o6HE, o8HE);
                    var eBIE = _n('v');
                    _rz(z, eBIE, 'class', 31, e, s, gg);
                    var bCIE = _oz(z, 32, e, s, gg);
                    _(eBIE, bCIE);
                    _(o6HE, eBIE);
                    var oDIE = _mz(z, 'v', ['bindtap', 33, 'class', 1], [], e, s, gg);
                    var xEIE = _n('v');
                    _rz(z, xEIE, 'class', 35, e, s, gg);
                    var oFIE = _n('text');
                    var fGIE = _oz(z, 36, e, s, gg);
                    _(oFIE, fGIE);
                    _(xEIE, oFIE);
                    var cHIE = _oz(z, 37, e, s, gg);
                    _(xEIE, cHIE);
                    _(oDIE, xEIE);
                    var hIIE = _n('v');
                    _rz(z, hIIE, 'class', 38, e, s, gg);
                    var oJIE = _v();
                    _(hIIE, oJIE);
                    if (_oz(z, 39, e, s, gg)) {
                        oJIE.wxVkey = 1;
                        var cKIE = _n('text');
                        var oLIE = _oz(z, 40, e, s, gg);
                        _(cKIE, oLIE);
                        _(oJIE, cKIE);
                    } else {
                        oJIE.wxVkey = 2;
                        var lMIE = _n('text');
                        var aNIE = _oz(z, 41, e, s, gg);
                        _(lMIE, aNIE);
                        _(oJIE, lMIE);
                    }
                    oJIE.wxXCkey = 1;
                    _(oDIE, hIIE);
                    _(o6HE, oDIE);
                    var c7HE = _v();
                    _(o6HE, c7HE);
                    if (_oz(z, 42, e, s, gg)) {
                        c7HE.wxVkey = 1;
                        var tOIE = _n('v');
                        _rz(z, tOIE, 'class', 43, e, s, gg);
                        _(c7HE, tOIE);
                    }
                    var ePIE = _mz(z, 'v', ['bindtap', 44, 'class', 1], [], e, s, gg);
                    var bQIE = _oz(z, 46, e, s, gg);
                    _(ePIE, bQIE);
                    _(o6HE, ePIE);
                    c7HE.wxXCkey = 1;
                    _(h5HE, o6HE);
                    _(c4HE, h5HE);
                    _(aVHE, c4HE);
                } else {
                    aVHE.wxVkey = 3;
                    var oRIE = _n('v');
                    _rz(z, oRIE, 'class', 47, e, s, gg);
                    var oTIE = _n('v');
                    _rz(z, oTIE, 'class', 48, e, s, gg);
                    var fUIE = _n('v');
                    _rz(z, fUIE, 'class', 49, e, s, gg);
                    var cVIE = _n('v');
                    _rz(z, cVIE, 'class', 50, e, s, gg);
                    var hWIE = _mz(z, 'j', ['externalClass', 51, 'src', 1], [], e, s, gg);
                    _(cVIE, hWIE);
                    var oXIE = _n('text');
                    _rz(z, oXIE, 'class', 53, e, s, gg);
                    var cYIE = _oz(z, 54, e, s, gg);
                    _(oXIE, cYIE);
                    _(cVIE, oXIE);
                    _(fUIE, cVIE);
                    _(oTIE, fUIE);
                    var oZIE = _v();
                    _(oTIE, oZIE);
                    var l1IE = function (t3IE, a2IE, e4IE, gg) {
                        var o6IE = _n('v');
                        _rz(z, o6IE, 'class', 57, t3IE, a2IE, gg);
                        var x7IE = _n('v');
                        _rz(z, x7IE, 'class', 58, t3IE, a2IE, gg);
                        var f9IE = _n('v');
                        _rz(z, f9IE, 'class', 59, t3IE, a2IE, gg);
                        var c0IE = _n('text');
                        var hAJE = _oz(z, 60, t3IE, a2IE, gg);
                        _(c0IE, hAJE);
                        _(f9IE, c0IE);
                        var oBJE = _oz(z, 61, t3IE, a2IE, gg);
                        _(f9IE, oBJE);
                        _(x7IE, f9IE);
                        var o8IE = _v();
                        _(x7IE, o8IE);
                        if (_oz(z, 62, t3IE, a2IE, gg)) {
                            o8IE.wxVkey = 1;
                            var cCJE = _n('text');
                            _rz(z, cCJE, 'class', 63, t3IE, a2IE, gg);
                            var oDJE = _oz(z, 64, t3IE, a2IE, gg);
                            _(cCJE, oDJE);
                            _(o8IE, cCJE);
                        } else {
                            o8IE.wxVkey = 2;
                            var lEJE = _n('text');
                            _rz(z, lEJE, 'class', 65, t3IE, a2IE, gg);
                            var aFJE = _oz(z, 66, t3IE, a2IE, gg);
                            _(lEJE, aFJE);
                            _(o8IE, lEJE);
                        }
                        o8IE.wxXCkey = 1;
                        _(o6IE, x7IE);
                        var tGJE = _n('v');
                        _rz(z, tGJE, 'class', 67, t3IE, a2IE, gg);
                        var eHJE = _n('v');
                        _rz(z, eHJE, 'class', 68, t3IE, a2IE, gg);
                        var oJJE = _n('v');
                        _rz(z, oJJE, 'class', 69, t3IE, a2IE, gg);
                        var xKJE = _oz(z, 70, t3IE, a2IE, gg);
                        _(oJJE, xKJE);
                        _(eHJE, oJJE);
                        var bIJE = _v();
                        _(eHJE, bIJE);
                        if (_oz(z, 71, t3IE, a2IE, gg)) {
                            bIJE.wxVkey = 1;
                            var oLJE = _n('v');
                            _rz(z, oLJE, 'class', 72, t3IE, a2IE, gg);
                            var fMJE = _oz(z, 73, t3IE, a2IE, gg);
                            _(oLJE, fMJE);
                            _(bIJE, oLJE);
                        }
                        var cNJE = _n('v');
                        _rz(z, cNJE, 'class', 74, t3IE, a2IE, gg);
                        var hOJE = _oz(z, 75, t3IE, a2IE, gg);
                        _(cNJE, hOJE);
                        var oPJE = _n('text');
                        var cQJE = _oz(z, 76, t3IE, a2IE, gg);
                        _(oPJE, cQJE);
                        _(cNJE, oPJE);
                        var oRJE = _oz(z, 77, t3IE, a2IE, gg);
                        _(cNJE, oRJE);
                        _(eHJE, cNJE);
                        bIJE.wxXCkey = 1;
                        _(tGJE, eHJE);
                        var lSJE = _n('v');
                        _rz(z, lSJE, 'class', 78, t3IE, a2IE, gg);
                        var aTJE = _v();
                        _(lSJE, aTJE);
                        if (_oz(z, 79, t3IE, a2IE, gg)) {
                            aTJE.wxVkey = 1;
                            var eVJE = _mz(z, 'a', ['src', 80, 'vClass', 1], [], t3IE, a2IE, gg);
                            _(aTJE, eVJE);
                        } else {
                            aTJE.wxVkey = 2;
                            var bWJE = _mz(z, 'a', ['src', 82, 'vClass', 1], [], t3IE, a2IE, gg);
                            _(aTJE, bWJE);
                        }
                        var tUJE = _v();
                        _(lSJE, tUJE);
                        if (_oz(z, 84, t3IE, a2IE, gg)) {
                            tUJE.wxVkey = 1;
                            var oXJE = _mz(z, 'v', ['bindtap', 85, 'class', 1], [], t3IE, a2IE, gg);
                            var xYJE = _oz(z, 87, t3IE, a2IE, gg);
                            _(oXJE, xYJE);
                            _(tUJE, oXJE);
                        }
                        aTJE.wxXCkey = 1;
                        aTJE.wxXCkey = 3;
                        aTJE.wxXCkey = 3;
                        tUJE.wxXCkey = 1;
                        _(tGJE, lSJE);
                        _(o6IE, tGJE);
                        _(e4IE, o6IE);
                        return e4IE;
                    };
                    oZIE.wxXCkey = 4;
                    _2z(z, 55, l1IE, e, s, gg, oZIE, 'item', 'index', 'index');
                    _(oRIE, oTIE);
                    var xSIE = _v();
                    _(oRIE, xSIE);
                    if (_oz(z, 88, e, s, gg)) {
                        xSIE.wxVkey = 1;
                        var f1JE = _mz(z, 'f6', ['customHotFeedsHeader', -1, 'bind:loaded', 89, 'externalClass', 1, 'ownerUserNo', 2], [], e, s, gg);
                        var c2JE = _mz(z, 'v', ['class', 92, 'slot', 1], [], e, s, gg);
                        var h3JE = _n('v');
                        _rz(z, h3JE, 'class', 94, e, s, gg);
                        _(c2JE, h3JE);
                        var o4JE = _n('v');
                        _rz(z, o4JE, 'class', 95, e, s, gg);
                        var c5JE = _oz(z, 96, e, s, gg);
                        _(o4JE, c5JE);
                        _(c2JE, o4JE);
                        _(f1JE, c2JE);
                        _(xSIE, f1JE);
                        var oZJE = _v();
                        _(xSIE, oZJE);
                        if (_oz(z, 97, e, s, gg)) {
                            oZJE.wxVkey = 1;
                            var o6JE = _n('v');
                            _rz(z, o6JE, 'class', 98, e, s, gg);
                            var l7JE = _n('bw');
                            _rz(z, l7JE, 'hintText', 99, e, s, gg);
                            _(o6JE, l7JE);
                            _(oZJE, o6JE);
                        }
                        oZJE.wxXCkey = 1;
                        oZJE.wxXCkey = 3;
                    }
                    xSIE.wxXCkey = 1;
                    xSIE.wxXCkey = 3;
                    _(aVHE, oRIE);
                }
                aVHE.wxXCkey = 1;
                aVHE.wxXCkey = 3;
                aVHE.wxXCkey = 3;
            }
            var a8JE = _n('t');
            _(cSHE, a8JE);
            oTHE.wxXCkey = 1;
            oTHE.wxXCkey = 3;
            _(r, cSHE);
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
                g = '$gwx14_XC_35';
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
    $gwx14_XC_35();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/inputCouponToC/inputCouponToC.wxml'] = [$gwx14_XC_35, './packageToC/pages/inputCouponToC/inputCouponToC.wxml'];
} else {
    __wxAppCode__['packageToC/pages/inputCouponToC/inputCouponToC.wxml'] = $gwx14_XC_35('./packageToC/pages/inputCouponToC/inputCouponToC.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/pages/inputCouponToC/inputCouponToC.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'g3w{background:#fffaf1;height:100vh}\n.',
            [1],
            'g3w .',
            [1],
            'dcq{align-items:center;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/2539.png.slim.png");display:flex;flex-direction:column;height:',
            [0, 1166],
            ';padding-top:',
            [0, 64],
            ';position:relative;width:',
            [0, 750],
            '}\n.',
            [1],
            'g3w .',
            [1],
            'dcq,.',
            [1],
            'g3w .',
            [1],
            'dcq .',
            [1],
            'g3x{background-position:50%;background-repeat:no-repeat;background-size:contain}\n.',
            [1],
            'g3w .',
            [1],
            'dcq .',
            [1],
            'g3x{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/b70b.png.slim.png");height:',
            [0, 66],
            ';top:',
            [0, 262],
            ';width:',
            [0, 224],
            '}\n.',
            [1],
            'g3w .',
            [1],
            'dcq .',
            [1],
            'g3x,.',
            [1],
            'g3w .',
            [1],
            'dcq .',
            [1],
            'g3y{left:50%;position:absolute;transform:translateX(-50%)}\n.',
            [1],
            'g3w .',
            [1],
            'dcq .',
            [1],
            'g3y{background-image:linear-gradient(180deg,#fef7de 0,#ffbb64);border-radius:',
            [0, 45],
            ';bottom:',
            [0, 174],
            ';box-shadow:',
            [0, 0],
            ' ',
            [0, -2],
            ' ',
            [0, 8],
            ' ',
            [0, 0],
            ' #ffaf2f;color:#c80116;font-size:',
            [0, 36],
            ';font-weight:500;height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center;width:',
            [0, 598],
            '}\n@keyframes scaleAnimation{0%{transform:scale(1)}\n25%{transform:scale(1.08)}\n50%{transform:scale(1)}\n75%{transform:scale(1.08)}\n}.',
            [1],
            'g3w .',
            [1],
            'ahj{align-items:center;display:flex}\n.',
            [1],
            'g3w .',
            [1],
            'ahj .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:',
            [0, 64],
            ';width:',
            [0, 64],
            '}\n.',
            [1],
            'g3w .',
            [1],
            'dl{color:#6a4f3d;font-size:',
            [0, 44],
            ';font-weight:700;line-height:1;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'g3w .',
            [1],
            'vv{color:#fff1d2;margin-top:',
            [0, 68],
            ';padding-top:',
            [0, 66],
            '}\n.',
            [1],
            'g3w .',
            [1],
            'vv .',
            [1],
            'g5{font-family:ktt-number;font-size:',
            [0, 120],
            ';line-height:1;text-align:center}\n.',
            [1],
            'g3w .',
            [1],
            'vv .',
            [1],
            'g5 wx-text{font-size:',
            [0, 60],
            ';margin-right:',
            [0, 4],
            '}\n.',
            [1],
            'g3w .',
            [1],
            'vv .',
            [1],
            'g3z{font-size:',
            [0, 32],
            ';line-height:1;margin-top:',
            [0, 24],
            ';text-align:center}\n.',
            [1],
            'g3w .',
            [1],
            'ca{align-items:center;background-image:linear-gradient(135deg,#fff7d8,#fff1d3 0,#ffe3a9);border-radius:',
            [0, 90],
            ';color:#ff6722;display:flex;font-size:',
            [0, 36],
            ';font-weight:700;height:',
            [0, 90],
            ';justify-content:center;margin-top:',
            [0, 412],
            ';width:',
            [0, 598],
            '}\n.',
            [1],
            'g30{background:#fff;flex:1;flex-direction:column;justify-content:flex-start}\n.',
            [1],
            'g30,.',
            [1],
            'g30 .',
            [1],
            'g31{align-items:center;display:flex;width:100%}\n.',
            [1],
            'g30 .',
            [1],
            'g31{flex-direction:column;justify-content:center}\n.',
            [1],
            'g30 .',
            [1],
            'g31 .',
            [1],
            'g32{color:#151516;font-size:',
            [0, 34],
            ';font-weight:500;line-height:',
            [0, 34],
            ';margin-top:',
            [0, 370],
            ';text-align:center}\n.',
            [1],
            'g30 .',
            [1],
            'g31 .',
            [1],
            'dsc{background:#f7f7f7;height:',
            [0, 90],
            ';margin-top:',
            [0, 38],
            ';text-align:center;width:',
            [0, 620],
            '}\n.',
            [1],
            'g30 .',
            [1],
            'g31 .',
            [1],
            'ca{align-items:center;background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';font-weight:700;height:',
            [0, 90],
            ';justify-content:center;margin-top:',
            [0, 60],
            ';width:',
            [0, 598],
            '}\n.',
            [1],
            'j2{color:#58595b;font-size:',
            [0, 32],
            ';line-height:1.3;margin-left:',
            [0, 12],
            ';max-width:',
            [0, 220],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'g0z{background:#f0f0f0}\n.',
            [1],
            'g0z .',
            [1],
            'fo{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/524b.png.slim.png");position:relative}\n.',
            [1],
            'g0z .',
            [1],
            'fo.',
            [1],
            'bgd{background-image:url("https://promotion.pddpic.com/promo/ktt/mht/f4f8dd.png.slim.png")}\n.',
            [1],
            'g0z .',
            [1],
            'fo{background-repeat:no-repeat;background-size:cover;height:',
            [0, 376],
            ';width:100vw}\n.',
            [1],
            'g0z .',
            [1],
            'fo .',
            [1],
            'm3{align-items:center;display:flex;left:',
            [0, 40],
            ';position:absolute;top:',
            [0, 98],
            '}\n.',
            [1],
            'g0z .',
            [1],
            'fo .',
            [1],
            'm3 .',
            [1],
            'h{border:',
            [0, 2],
            ' solid #fff;border-radius:',
            [0, 8],
            ';height:',
            [0, 50],
            ';margin-right:',
            [0, 10],
            ';width:',
            [0, 50],
            '}\n.',
            [1],
            'g0z .',
            [1],
            'fo .',
            [1],
            'm3 .',
            [1],
            'bxk{color:#fff;font-size:',
            [0, 28],
            ';max-width:',
            [0, 252],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'g0z .',
            [1],
            'g01{align-items:center;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/2549.png.slim.png");background-size:100%;display:flex;height:',
            [0, 196],
            ';margin-left:auto;margin-right:auto;position:relative;width:',
            [0, 706],
            '}\n.',
            [1],
            'g0z .',
            [1],
            'g01.',
            [1],
            'a6a{margin-top:',
            [0, -216],
            '}\n.',
            [1],
            'g0z .',
            [1],
            'g01{margin-bottom:',
            [0, 20],
            '}\n.',
            [1],
            'g0z .',
            [1],
            'g01 .',
            [1],
            'left{align-items:center;color:#ff6722;display:flex;flex-direction:column;flex-shrink:0;width:',
            [0, 210],
            '}\n.',
            [1],
            'g0z .',
            [1],
            'g01 .',
            [1],
            'left .',
            [1],
            'g5{font-size:',
            [0, 64],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'g0z .',
            [1],
            'g01 .',
            [1],
            'left .',
            [1],
            'g5 wx-text{font-size:',
            [0, 36],
            ';margin-right:',
            [0, 4],
            '}\n.',
            [1],
            'g0z .',
            [1],
            'g01 .',
            [1],
            'left .',
            [1],
            'lj{font-size:',
            [0, 26],
            ';line-height:',
            [0, 30],
            ';margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'g0z .',
            [1],
            'g01 .',
            [1],
            'right{align-items:center;display:flex;justify-content:space-between;margin-left:',
            [0, 24],
            ';width:',
            [0, 464],
            '}\n.',
            [1],
            'g0z .',
            [1],
            'g01 .',
            [1],
            'right .',
            [1],
            'b6f{margin-top:',
            [0, 4],
            '}\n.',
            [1],
            'g0z .',
            [1],
            'g01 .',
            [1],
            'right .',
            [1],
            'g02{color:#151516;font-size:',
            [0, 30],
            ';font-weight:700;line-height:1;margin-bottom:',
            [0, 18],
            '}\n.',
            [1],
            'g0z .',
            [1],
            'g01 .',
            [1],
            'right .',
            [1],
            'gn{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 34],
            '}\n.',
            [1],
            'g0z .',
            [1],
            'g01 .',
            [1],
            'right .',
            [1],
            'gn wx-text{max-width:',
            [0, 112],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'g0z .',
            [1],
            'g01 .',
            [1],
            'right .',
            [1],
            'm{margin-right:',
            [0, 32],
            '}\n.',
            [1],
            'g0z .',
            [1],
            'g01 .',
            [1],
            'right .',
            [1],
            'm .',
            [1],
            'g03{height:',
            [0, 84],
            ';position:absolute;right:0;top:0;width:',
            [0, 120],
            '}\n.',
            [1],
            'g0z .',
            [1],
            'g01 .',
            [1],
            'right .',
            [1],
            'm .',
            [1],
            'g04{background:#ff6722;border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 26],
            ';height:',
            [0, 50],
            ';line-height:',
            [0, 50],
            ';position:relative;text-align:center;width:',
            [0, 108],
            '}\n.',
            [1],
            'g05{border-radius:',
            [0, 16],
            ';margin-top:',
            [0, 24],
            ';overflow:hidden}\n.',
            [1],
            'g06{align-items:center;background:#fff;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 32],
            ';font-weight:700;height:',
            [0, 96],
            ';justify-content:center;width:100%}\n.',
            [1],
            'g06 .',
            [1],
            'ia{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/ecee.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 36],
            ';margin-right:',
            [0, 12],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'tt{background-color:#fff;border-radius:8px 8px 0 0;margin-top:',
            [0, 12],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToC/pages/inputCouponToC/inputCouponToC.wxss:1:4128)',
        {
            path: './packageToC/pages/inputCouponToC/inputCouponToC.wxss'
        }
    );
}
