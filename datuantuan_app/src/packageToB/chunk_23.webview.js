$gwx7_XC_30 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_30 || [];
        function gz$gwx7_XC_30_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'abd']);
                Z([3, 'subOrder']);
                Z([[6], [[7], [3, 'item']], [3, 'subOrderList']]);
                Z([3, 'index']);
                Z([
                    a,
                    [3, 'abe '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'subOrder']], [3, 'cancelStatus']],
                            [[6], [[7], [3, 'suborderCancelStatus']], [3, 'CANCELLED']]
                        ],
                        [1, 'ant'],
                        [1, '']
                    ]
                ]);
                Z([3, 'd0']);
                Z([a, [3, ' '], [[6], [[7], [3, 'subOrder']], [3, 'goodsName']], [3, ' ']]);
                Z([[6], [[7], [3, 'subOrder']], [3, 'goodsSpecification']]);
                Z([a, [3, '('], [[6], [[7], [3, 'subOrder']], [3, 'goodsSpecification']], [3, ')']]);
                Z([3, 'bn5']);
                Z([a, [3, '+'], [[6], [[7], [3, 'subOrder']], [3, 'goodsNumber']], [3, '件']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'aggregateStatus']],
                        [[6], [[7], [3, 'ORDER_STATUS']], [3, 'CANCEL']]
                    ],
                    [[6], [[7], [3, 'subOrder']], [3, 'alreadyCancelNumber']]
                ]);
                Z([3, 'gg4']);
                Z([3, '已取消']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'subOrder']], [3, 'cancelStatus']],
                    [[6], [[7], [3, 'suborderCancelStatus']], [3, 'PRESERVED']]
                ]);
                Z([a, [[6], [[7], [3, 'subOrder']], [3, 'alreadyCancelNumber']], z[10][3]]);
                Z([3, 'gg5']);
                Z([a, [3, ' ￥'], [[6], [[7], [3, 'subOrder']], [3, 'goodsAmountYuan']], z[6][1]]);
                Z([3, 'fl']);
                Z([3, 'adb']);
                Z(z[9]);
                Z([3, '商品金额']);
                Z(z[9]);
                Z([a, [3, '￥'], [[6], [[7], [3, 'item']], [3, 'goodsAmount']]]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'merchantFullReductionDiscountYuan']],
                    [1, 0]
                ]);
                Z(z[19]);
                Z([3, 'bn5 an1']);
                Z([3, '满减优惠']);
                Z(z[26]);
                Z([a, [3, '-￥'], [[6], [[7], [3, 'item']], [3, 'merchantFullReductionDiscountYuan']]]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'merchantMultiDiscountYuan']],
                    [1, 0]
                ]);
                Z(z[19]);
                Z(z[26]);
                Z([3, '多件多折']);
                Z(z[26]);
                Z([a, z[29][1], [[6], [[7], [3, 'item']], [3, 'merchantMultiDiscountYuan']]]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'merchantMemberDiscountYuan']],
                    [1, 0]
                ]);
                Z(z[19]);
                Z(z[26]);
                Z([3, '会员折扣']);
                Z(z[26]);
                Z([a, z[29][1], [[6], [[7], [3, 'item']], [3, 'merchantMemberDiscountYuan']]]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'merchantFirstOrderDiscountYuan']],
                    [1, 0]
                ]);
                Z(z[19]);
                Z(z[26]);
                Z([3, '新人立减']);
                Z(z[26]);
                Z([a, z[29][1], [[6], [[7], [3, 'item']], [3, 'merchantFirstOrderDiscountYuan']]]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'merchantAssistOrderDiscount']],
                    [1, 0]
                ]);
                Z(z[19]);
                Z(z[26]);
                Z([3, '助力优惠']);
                Z(z[26]);
                Z([a, z[29][1], [[6], [[7], [3, 'item']], [3, 'merchantAssistOrderDiscountYuan']]]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'merchantNoThresholdCoupon']],
                    [1, 0]
                ]);
                Z(z[19]);
                Z(z[26]);
                Z([3, '无门槛券']);
                Z(z[26]);
                Z([a, z[29][1], [[6], [[7], [3, 'item']], [3, 'merchantNoThresholdCouponYuan']]]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'merchantFullReductionCoupon']],
                    [1, 0]
                ]);
                Z(z[19]);
                Z(z[26]);
                Z([3, '满减券']);
                Z(z[26]);
                Z([a, z[29][1], [[6], [[7], [3, 'item']], [3, 'merchantFullReductionCouponYuan']]]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'shippingAmountYuan']],
                    [1, 0]
                ]);
                Z(z[19]);
                Z(z[9]);
                Z([3, '运费']);
                Z(z[9]);
                Z([a, z[23][1], [[6], [[7], [3, 'item']], [3, 'shippingAmountYuan']]]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'serviceAmountStr']],
                    [1, 0]
                ]);
                Z(z[19]);
                Z(z[9]);
                Z(z[69]);
                Z(z[9]);
                Z([a, z[23][1], [[6], [[7], [3, 'item']], [3, 'serviceAmountStr']]]);
                Z([3, 'abg']);
                Z([3, 'alo']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'payTimeStr']]]);
                Z([3, 'abh']);
                Z([a, [3, '已团'], [[6], [[7], [3, 'item']], [3, 'totalGoodsQuantity']], z[10][3]]);
                Z([3, 'h2l']);
                Z([a, [3, '共计￥'], [[6], [[7], [3, 'item']], [3, 'orderAmount']]]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'platformDiscountYuan']],
                    [1, 0]
                ]);
                Z([3, 'h37']);
                Z([a, [3, '含平台补贴'], [[6], [[7], [3, 'item']], [3, 'platformDiscountYuan']], [3, '元']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_30 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_30 = true;
        var x = ['./packageToB/a/h/c/d/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_30_1();
            var cEBD = _n('v');
            var fOBD = _n('v');
            _rz(z, fOBD, 'class', 0, e, s, gg);
            var cPBD = _v();
            _(fOBD, cPBD);
            var hQBD = function (cSBD, oRBD, oTBD, gg) {
                var aVBD = _n('v');
                _rz(z, aVBD, 'class', 4, cSBD, oRBD, gg);
                var tWBD = _n('v');
                _rz(z, tWBD, 'class', 5, cSBD, oRBD, gg);
                var oZBD = _oz(z, 6, cSBD, oRBD, gg);
                _(tWBD, oZBD);
                var eXBD = _v();
                _(tWBD, eXBD);
                if (_oz(z, 7, cSBD, oRBD, gg)) {
                    eXBD.wxVkey = 1;
                    var x1BD = _n('text');
                    var o2BD = _oz(z, 8, cSBD, oRBD, gg);
                    _(x1BD, o2BD);
                    _(eXBD, x1BD);
                }
                var f3BD = _n('text');
                _rz(z, f3BD, 'class', 9, cSBD, oRBD, gg);
                var c4BD = _oz(z, 10, cSBD, oRBD, gg);
                _(f3BD, c4BD);
                _(tWBD, f3BD);
                var bYBD = _v();
                _(tWBD, bYBD);
                if (_oz(z, 11, cSBD, oRBD, gg)) {
                    bYBD.wxVkey = 1;
                    var h5BD = _n('text');
                    _rz(z, h5BD, 'class', 12, cSBD, oRBD, gg);
                    var c7BD = _oz(z, 13, cSBD, oRBD, gg);
                    _(h5BD, c7BD);
                    var o6BD = _v();
                    _(h5BD, o6BD);
                    if (_oz(z, 14, cSBD, oRBD, gg)) {
                        o6BD.wxVkey = 1;
                        var o8BD = _n('text');
                        var l9BD = _oz(z, 15, cSBD, oRBD, gg);
                        _(o8BD, l9BD);
                        _(o6BD, o8BD);
                    }
                    o6BD.wxXCkey = 1;
                    _(bYBD, h5BD);
                }
                eXBD.wxXCkey = 1;
                bYBD.wxXCkey = 1;
                _(aVBD, tWBD);
                var a0BD = _n('v');
                _rz(z, a0BD, 'class', 16, cSBD, oRBD, gg);
                var tACD = _oz(z, 17, cSBD, oRBD, gg);
                _(a0BD, tACD);
                _(aVBD, a0BD);
                _(oTBD, aVBD);
                return oTBD;
            };
            cPBD.wxXCkey = 2;
            _2z(z, 2, hQBD, e, s, gg, cPBD, 'subOrder', 'index', 'index');
            _(cEBD, fOBD);
            var eBCD = _n('v');
            _rz(z, eBCD, 'class', 18, e, s, gg);
            _(cEBD, eBCD);
            var bCCD = _n('v');
            _rz(z, bCCD, 'class', 19, e, s, gg);
            var oDCD = _n('v');
            _rz(z, oDCD, 'class', 20, e, s, gg);
            var xECD = _oz(z, 21, e, s, gg);
            _(oDCD, xECD);
            _(bCCD, oDCD);
            var oFCD = _n('v');
            _rz(z, oFCD, 'class', 22, e, s, gg);
            var fGCD = _oz(z, 23, e, s, gg);
            _(oFCD, fGCD);
            _(bCCD, oFCD);
            _(cEBD, bCCD);
            var oFBD = _v();
            _(cEBD, oFBD);
            if (_oz(z, 24, e, s, gg)) {
                oFBD.wxVkey = 1;
                var cHCD = _n('v');
                _rz(z, cHCD, 'class', 25, e, s, gg);
                var hICD = _n('v');
                _rz(z, hICD, 'class', 26, e, s, gg);
                var oJCD = _oz(z, 27, e, s, gg);
                _(hICD, oJCD);
                _(cHCD, hICD);
                var cKCD = _n('v');
                _rz(z, cKCD, 'class', 28, e, s, gg);
                var oLCD = _oz(z, 29, e, s, gg);
                _(cKCD, oLCD);
                _(cHCD, cKCD);
                _(oFBD, cHCD);
            }
            var lGBD = _v();
            _(cEBD, lGBD);
            if (_oz(z, 30, e, s, gg)) {
                lGBD.wxVkey = 1;
                var lMCD = _n('v');
                _rz(z, lMCD, 'class', 31, e, s, gg);
                var aNCD = _n('v');
                _rz(z, aNCD, 'class', 32, e, s, gg);
                var tOCD = _oz(z, 33, e, s, gg);
                _(aNCD, tOCD);
                _(lMCD, aNCD);
                var ePCD = _n('v');
                _rz(z, ePCD, 'class', 34, e, s, gg);
                var bQCD = _oz(z, 35, e, s, gg);
                _(ePCD, bQCD);
                _(lMCD, ePCD);
                _(lGBD, lMCD);
            }
            var aHBD = _v();
            _(cEBD, aHBD);
            if (_oz(z, 36, e, s, gg)) {
                aHBD.wxVkey = 1;
                var oRCD = _n('v');
                _rz(z, oRCD, 'class', 37, e, s, gg);
                var xSCD = _n('v');
                _rz(z, xSCD, 'class', 38, e, s, gg);
                var oTCD = _oz(z, 39, e, s, gg);
                _(xSCD, oTCD);
                _(oRCD, xSCD);
                var fUCD = _n('v');
                _rz(z, fUCD, 'class', 40, e, s, gg);
                var cVCD = _oz(z, 41, e, s, gg);
                _(fUCD, cVCD);
                _(oRCD, fUCD);
                _(aHBD, oRCD);
            }
            var tIBD = _v();
            _(cEBD, tIBD);
            if (_oz(z, 42, e, s, gg)) {
                tIBD.wxVkey = 1;
                var hWCD = _n('v');
                _rz(z, hWCD, 'class', 43, e, s, gg);
                var oXCD = _n('v');
                _rz(z, oXCD, 'class', 44, e, s, gg);
                var cYCD = _oz(z, 45, e, s, gg);
                _(oXCD, cYCD);
                _(hWCD, oXCD);
                var oZCD = _n('v');
                _rz(z, oZCD, 'class', 46, e, s, gg);
                var l1CD = _oz(z, 47, e, s, gg);
                _(oZCD, l1CD);
                _(hWCD, oZCD);
                _(tIBD, hWCD);
            }
            var eJBD = _v();
            _(cEBD, eJBD);
            if (_oz(z, 48, e, s, gg)) {
                eJBD.wxVkey = 1;
                var a2CD = _n('v');
                _rz(z, a2CD, 'class', 49, e, s, gg);
                var t3CD = _n('v');
                _rz(z, t3CD, 'class', 50, e, s, gg);
                var e4CD = _oz(z, 51, e, s, gg);
                _(t3CD, e4CD);
                _(a2CD, t3CD);
                var b5CD = _n('v');
                _rz(z, b5CD, 'class', 52, e, s, gg);
                var o6CD = _oz(z, 53, e, s, gg);
                _(b5CD, o6CD);
                _(a2CD, b5CD);
                _(eJBD, a2CD);
            }
            var bKBD = _v();
            _(cEBD, bKBD);
            if (_oz(z, 54, e, s, gg)) {
                bKBD.wxVkey = 1;
                var x7CD = _n('v');
                _rz(z, x7CD, 'class', 55, e, s, gg);
                var o8CD = _n('v');
                _rz(z, o8CD, 'class', 56, e, s, gg);
                var f9CD = _oz(z, 57, e, s, gg);
                _(o8CD, f9CD);
                _(x7CD, o8CD);
                var c0CD = _n('v');
                _rz(z, c0CD, 'class', 58, e, s, gg);
                var hADD = _oz(z, 59, e, s, gg);
                _(c0CD, hADD);
                _(x7CD, c0CD);
                _(bKBD, x7CD);
            }
            var oLBD = _v();
            _(cEBD, oLBD);
            if (_oz(z, 60, e, s, gg)) {
                oLBD.wxVkey = 1;
                var oBDD = _n('v');
                _rz(z, oBDD, 'class', 61, e, s, gg);
                var cCDD = _n('v');
                _rz(z, cCDD, 'class', 62, e, s, gg);
                var oDDD = _oz(z, 63, e, s, gg);
                _(cCDD, oDDD);
                _(oBDD, cCDD);
                var lEDD = _n('v');
                _rz(z, lEDD, 'class', 64, e, s, gg);
                var aFDD = _oz(z, 65, e, s, gg);
                _(lEDD, aFDD);
                _(oBDD, lEDD);
                _(oLBD, oBDD);
            }
            var xMBD = _v();
            _(cEBD, xMBD);
            if (_oz(z, 66, e, s, gg)) {
                xMBD.wxVkey = 1;
                var tGDD = _n('v');
                _rz(z, tGDD, 'class', 67, e, s, gg);
                var eHDD = _n('v');
                _rz(z, eHDD, 'class', 68, e, s, gg);
                var bIDD = _oz(z, 69, e, s, gg);
                _(eHDD, bIDD);
                _(tGDD, eHDD);
                var oJDD = _n('v');
                _rz(z, oJDD, 'class', 70, e, s, gg);
                var xKDD = _oz(z, 71, e, s, gg);
                _(oJDD, xKDD);
                _(tGDD, oJDD);
                _(xMBD, tGDD);
            }
            var oNBD = _v();
            _(cEBD, oNBD);
            if (_oz(z, 72, e, s, gg)) {
                oNBD.wxVkey = 1;
                var oLDD = _n('v');
                _rz(z, oLDD, 'class', 73, e, s, gg);
                var fMDD = _n('v');
                _rz(z, fMDD, 'class', 74, e, s, gg);
                var cNDD = _oz(z, 75, e, s, gg);
                _(fMDD, cNDD);
                _(oLDD, fMDD);
                var hODD = _n('v');
                _rz(z, hODD, 'class', 76, e, s, gg);
                var oPDD = _oz(z, 77, e, s, gg);
                _(hODD, oPDD);
                _(oLDD, hODD);
                _(oNBD, oLDD);
            }
            var cQDD = _n('v');
            _rz(z, cQDD, 'class', 78, e, s, gg);
            var lSDD = _n('v');
            _rz(z, lSDD, 'class', 79, e, s, gg);
            var aTDD = _oz(z, 80, e, s, gg);
            _(lSDD, aTDD);
            _(cQDD, lSDD);
            var tUDD = _n('v');
            _rz(z, tUDD, 'class', 81, e, s, gg);
            var eVDD = _oz(z, 82, e, s, gg);
            _(tUDD, eVDD);
            _(cQDD, tUDD);
            var bWDD = _n('v');
            _rz(z, bWDD, 'class', 83, e, s, gg);
            var oXDD = _oz(z, 84, e, s, gg);
            _(bWDD, oXDD);
            _(cQDD, bWDD);
            var oRDD = _v();
            _(cQDD, oRDD);
            if (_oz(z, 85, e, s, gg)) {
                oRDD.wxVkey = 1;
                var xYDD = _n('v');
                _rz(z, xYDD, 'class', 86, e, s, gg);
                var oZDD = _oz(z, 87, e, s, gg);
                _(xYDD, oZDD);
                _(oRDD, xYDD);
            }
            oRDD.wxXCkey = 1;
            _(cEBD, cQDD);
            oFBD.wxXCkey = 1;
            lGBD.wxXCkey = 1;
            aHBD.wxXCkey = 1;
            tIBD.wxXCkey = 1;
            eJBD.wxXCkey = 1;
            bKBD.wxXCkey = 1;
            oLBD.wxXCkey = 1;
            xMBD.wxXCkey = 1;
            oNBD.wxXCkey = 1;
            _(r, cEBD);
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
                g = '$gwx7_XC_30';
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
    $gwx7_XC_30();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/a/h/c/d/a.wxml'] = [$gwx7_XC_30, './packageToB/a/h/c/d/a.wxml'];
} else {
    __wxAppCode__['packageToB/a/h/c/d/a.wxml'] = $gwx7_XC_30('./packageToB/a/h/c/d/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/a/h/c/d/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'abe{align-items:flex-end;display:flex;font-size:',
            [0, 28],
            ';line-height:1;margin-bottom:',
            [0, 12],
            '}\n.',
            [1],
            'abe.',
            [1],
            'ant wx-text,.',
            [1],
            'abe.',
            [1],
            'ant wx-v,.',
            [1],
            'abe.',
            [1],
            'ant wx-view{color:#9c9c9c!important}\n.',
            [1],
            'd0{flex:1;text-align:left;word-break:break-all}\n.',
            [1],
            'd0,.',
            [1],
            'd0 .',
            [1],
            'gg4{line-height:',
            [0, 36],
            '}\n.',
            [1],
            'd0 .',
            [1],
            'gg4{color:#9c9c9c;font-size:',
            [0, 24],
            ';margin-left:',
            [0, 4],
            '}\n.',
            [1],
            'd0 .',
            [1],
            'bn5{color:#151516!important;font-weight:700!important;margin-left:1px}\n.',
            [1],
            'fl{background:rgba(0,0,0,.03);height:1px;margin:',
            [0, 24],
            ' 0}\n.',
            [1],
            'abg{align-items:center;display:flex;flex-wrap:wrap;justify-content:flex-end;line-height:1;margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'abg .',
            [1],
            'h37{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 24],
            ';margin-top:',
            [0, 12],
            ';text-align:right;width:100%}\n.',
            [1],
            'adb{align-items:center;display:flex;justify-content:space-between;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'adb .',
            [1],
            'bn5{color:#151516;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'adb .',
            [1],
            'an1{color:#ff6722}\n.',
            [1],
            'bn5{color:#58595b}\n.',
            [1],
            'alo{color:#9c9c9c;flex:1;font-size:',
            [0, 24],
            ';line-height:1}\n.',
            [1],
            'h2l{font-weight:700;margin-left:',
            [0, 10],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/a/h/c/d/a.wxss:1:99)',
        {
            path: './packageToB/a/h/c/d/a.wxss'
        }
    );
}
