$gwx10_XC_76 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_76 || [];
        function gz$gwx10_XC_76_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_76_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_76_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_76_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'move']);
                Z([3, 'ba3']);
                Z([[7], [3, 'useSlotBody']]);
                Z([3, 'body']);
                Z([3, 'aw2']);
                Z([3, 'ba4']);
                Z([a, [[7], [3, 'title']]]);
                Z([3, 'ha']);
                Z([3, 'cancel']);
                Z([3, 'u6']);
                Z([a, [[7], [3, 'cancelText']]]);
                Z([3, 'confirm']);
                Z([3, 'lf']);
                Z([a, [[7], [3, 'confirmText']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_76_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_76_1;
        }
        function gz$gwx10_XC_76_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_76_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_76_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_76_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([3, '选择商品']);
                Z([
                    [2, '>'],
                    [
                        [2, '+'],
                        [[6], [[7], [3, 'settedGoodsList']], [3, 'length']],
                        [[6], [[7], [3, 'unsettedGoodsList']], [3, 'length']]
                    ],
                    [1, 0]
                ]);
                Z(z[3]);
                Z([3, 'eda']);
                Z([3, 'edb']);
                Z([3, '全民轻松购物，阶梯价拉新效果提升75%']);
                Z([3, 'onImprLadderPriceTeachBtn']);
                Z([3, 'navToLadderPriceTeach']);
                Z([3, 'edc']);
                Z([3, 'edd']);
                Z([3, '查看案例']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'settedGoodsList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'd5w']);
                Z([3, 'ede']);
                Z([3, 'margin-right: 4rpx']);
                Z([a, [[6], [[7], [3, 'settedGoodsList']], [3, 'length']]]);
                Z([3, '个商品已设置阶梯价']);
                Z([3, 'abd edf']);
                Z([[7], [3, 'settedGoodsList']]);
                Z([3, '*this']);
                Z([
                    [2, '||'],
                    [[7], [3, 'isExpended']],
                    [
                        [2, '<'],
                        [[7], [3, 'index']],
                        [[7], [3, 'EXPEND_LIMIT']]
                    ]
                ]);
                Z([3, 'abe']);
                Z([3, 'handleCancelSetting']);
                Z([3, 'handleGoToSetting']);
                Z([3, 'right']);
                Z([[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isExpended']]
                    ],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'settedGoodsList']], [3, 'length']],
                        [[7], [3, 'EXPEND_LIMIT']]
                    ]
                ]);
                Z([3, 'handleExpend']);
                Z([3, 'd15']);
                Z([3, '查看全部']);
                Z([3, 'bsc']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'unsettedGoodsList']], [3, 'length']],
                    [1, 0]
                ]);
                Z(z[14]);
                Z(z[15]);
                Z([3, ' 以下']);
                Z([3, 'margin: 0 4rpx']);
                Z([a, [[6], [[7], [3, 'unsettedGoodsList']], [3, 'length']]]);
                Z([3, '个商品可设置阶梯价 ']);
                Z([3, 'h1']);
                Z([3, '已设置多规格/秒杀/助力低价购/拼团的商品不在列表中']);
                Z([3, 'abd']);
                Z([[7], [3, 'unsettedGoodsList']]);
                Z(z[21]);
                Z(z[23]);
                Z(z[25]);
                Z(z[26]);
                Z(z[27]);
                Z([[7], [3, 'showBottomBtn']]);
                Z([3, 'edg']);
                Z([3, 'fe']);
                Z([3, 'handleConfirm']);
                Z([3, 'zw']);
                Z([3, '确定']);
                Z([3, 'tt']);
                Z([a, [3, 'margin-top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']], [3, 'rpx']]);
                Z([3, '暂无商品']);
                Z([3, 'search']);
                Z([[6], [[7], [3, 'confirmDialog']], [3, 'visible']]);
                Z([[6], [[7], [3, 'confirmDialog']], [3, 'onCancel']]);
                Z([[6], [[7], [3, 'confirmDialog']], [3, 'onConfirm']]);
                Z([[6], [[7], [3, 'confirmDialog']], [3, 'cancelText']]);
                Z([[6], [[7], [3, 'confirmDialog']], [3, 'confirmText']]);
                Z([[6], [[7], [3, 'confirmDialog']], [3, 'title']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'confirmDialog']], [3, 'dialogType']],
                    [[6], [[7], [3, 'CONFIRM_DIALOG_TYPE']], [3, 'SOLD_NOTICE']]
                ]);
                Z(z[65]);
                Z([3, 'edh']);
                Z([3, 'body']);
                Z([3, 't']);
                Z([a, [[6], [[7], [3, 'confirmDialog']], [3, 'title']]]);
                Z([[6], [[6], [[7], [3, 'confirmDialog']], [3, 'goodsInfo']], [3, 'goodsStepPrice']]);
                Z([3, 'dd']);
                Z([3, '修改阶梯价规则发布后，将在已团数量上']);
                Z([3, '继续累加']);
                Z([3, '，截团后执行最新规则，按']);
                Z([3, '已团总数量']);
                Z([3, '计算并给所有参团顾客退还差价']);
                Z(z[72]);
                Z([3, '设置阶梯价发布后，将在已团数量上']);
                Z(z[74]);
                Z([3, '，截团后按最终']);
                Z(z[76]);
                Z(z[77]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_76_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_76_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_76 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_76 = true;
        var x = ['./packageCreate/pages/stepPriceGoodsPicker/a/a.wxml', './packageCreate/pages/stepPriceGoodsPicker/stepPriceGoodsPicker.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_76_1();
            var hYRH = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var oZRH = _mz(z, 'v', ['catchtap', 2, 'class', 1], [], e, s, gg);
            var c1RH = _v();
            _(oZRH, c1RH);
            if (_oz(z, 4, e, s, gg)) {
                c1RH.wxVkey = 1;
                var o2RH = _n('slot');
                _rz(z, o2RH, 'name', 5, e, s, gg);
                _(c1RH, o2RH);
            } else {
                c1RH.wxVkey = 2;
                var l3RH = _n('v');
                _rz(z, l3RH, 'class', 6, e, s, gg);
                var a4RH = _n('v');
                _rz(z, a4RH, 'class', 7, e, s, gg);
                var t5RH = _oz(z, 8, e, s, gg);
                _(a4RH, t5RH);
                _(l3RH, a4RH);
                _(c1RH, l3RH);
            }
            var e6RH = _n('v');
            _rz(z, e6RH, 'class', 9, e, s, gg);
            var b7RH = _mz(z, 'v', ['bindtap', 10, 'class', 1], [], e, s, gg);
            var o8RH = _oz(z, 12, e, s, gg);
            _(b7RH, o8RH);
            _(e6RH, b7RH);
            var x9RH = _mz(z, 'v', ['bindtap', 13, 'class', 1], [], e, s, gg);
            var o0RH = _oz(z, 15, e, s, gg);
            _(x9RH, o0RH);
            _(e6RH, x9RH);
            _(oZRH, e6RH);
            c1RH.wxXCkey = 1;
            _(hYRH, oZRH);
            _(r, hYRH);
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
            var z = gz$gwx10_XC_76_2();
            var cBSH = _n('r');
            _rz(z, cBSH, 'style', 0, e, s, gg);
            var cESH = _mz(z, 'el', ['customBackHandle', -1, 'bindback', 1, 'title', 1, 'usePlace', 2], [], e, s, gg);
            _(cBSH, cESH);
            var hCSH = _v();
            _(cBSH, hCSH);
            if (_oz(z, 4, e, s, gg)) {
                hCSH.wxVkey = 1;
                var tISH = _n('v');
                _rz(z, tISH, 'class', 5, e, s, gg);
                var eJSH = _n('v');
                _rz(z, eJSH, 'class', 6, e, s, gg);
                var bKSH = _oz(z, 7, e, s, gg);
                _(eJSH, bKSH);
                _(tISH, eJSH);
                var oLSH = _n('e');
                _rz(z, oLSH, 'bind:onImpr', 8, e, s, gg);
                var xMSH = _mz(z, 'v', ['bindtap', 9, 'class', 1], [], e, s, gg);
                var oNSH = _n('v');
                _rz(z, oNSH, 'class', 11, e, s, gg);
                var fOSH = _oz(z, 12, e, s, gg);
                _(oNSH, fOSH);
                _(xMSH, oNSH);
                _(oLSH, xMSH);
                _(tISH, oLSH);
                _(hCSH, tISH);
                var oFSH = _v();
                _(hCSH, oFSH);
                if (_oz(z, 13, e, s, gg)) {
                    oFSH.wxVkey = 1;
                    var cPSH = _n('v');
                    _rz(z, cPSH, 'class', 14, e, s, gg);
                    var oRSH = _n('v');
                    _rz(z, oRSH, 'class', 15, e, s, gg);
                    var cSSH = _n('text');
                    _rz(z, cSSH, 'style', 16, e, s, gg);
                    var oTSH = _oz(z, 17, e, s, gg);
                    _(cSSH, oTSH);
                    _(oRSH, cSSH);
                    var lUSH = _oz(z, 18, e, s, gg);
                    _(oRSH, lUSH);
                    _(cPSH, oRSH);
                    var aVSH = _n('v');
                    _rz(z, aVSH, 'class', 19, e, s, gg);
                    var tWSH = _v();
                    _(aVSH, tWSH);
                    var eXSH = function (oZSH, bYSH, x1SH, gg) {
                        var f3SH = _v();
                        _(x1SH, f3SH);
                        if (_oz(z, 22, oZSH, bYSH, gg)) {
                            f3SH.wxVkey = 1;
                            var c4SH = _n('v');
                            _rz(z, c4SH, 'class', 23, oZSH, bYSH, gg);
                            var h5SH = _mz(z, 'm2', ['isSetted', -1, 'bindcancelSetting', 24, 'bindgoToSetting', 1, 'class', 2, 'goodsInfo', 3], [], oZSH, bYSH, gg);
                            _(c4SH, h5SH);
                            _(f3SH, c4SH);
                        }
                        f3SH.wxXCkey = 1;
                        f3SH.wxXCkey = 3;
                        return x1SH;
                    };
                    tWSH.wxXCkey = 4;
                    _2z(z, 20, eXSH, e, s, gg, tWSH, 'item', 'index', '*this');
                    _(cPSH, aVSH);
                    var hQSH = _v();
                    _(cPSH, hQSH);
                    if (_oz(z, 28, e, s, gg)) {
                        hQSH.wxVkey = 1;
                        var o6SH = _mz(z, 'v', ['bindtap', 29, 'class', 1], [], e, s, gg);
                        var c7SH = _oz(z, 31, e, s, gg);
                        _(o6SH, c7SH);
                        var o8SH = _n('v');
                        _rz(z, o8SH, 'class', 32, e, s, gg);
                        _(o6SH, o8SH);
                        _(hQSH, o6SH);
                    }
                    hQSH.wxXCkey = 1;
                    _(oFSH, cPSH);
                }
                var lGSH = _v();
                _(hCSH, lGSH);
                if (_oz(z, 33, e, s, gg)) {
                    lGSH.wxVkey = 1;
                    var l9SH = _n('v');
                    _rz(z, l9SH, 'class', 34, e, s, gg);
                    var a0SH = _n('v');
                    _rz(z, a0SH, 'class', 35, e, s, gg);
                    var tATH = _oz(z, 36, e, s, gg);
                    _(a0SH, tATH);
                    var eBTH = _n('text');
                    _rz(z, eBTH, 'style', 37, e, s, gg);
                    var bCTH = _oz(z, 38, e, s, gg);
                    _(eBTH, bCTH);
                    _(a0SH, eBTH);
                    var oDTH = _oz(z, 39, e, s, gg);
                    _(a0SH, oDTH);
                    var xETH = _n('v');
                    _rz(z, xETH, 'class', 40, e, s, gg);
                    var oFTH = _oz(z, 41, e, s, gg);
                    _(xETH, oFTH);
                    _(a0SH, xETH);
                    _(l9SH, a0SH);
                    var fGTH = _n('v');
                    _rz(z, fGTH, 'class', 42, e, s, gg);
                    var cHTH = _v();
                    _(fGTH, cHTH);
                    var hITH = function (cKTH, oJTH, oLTH, gg) {
                        var aNTH = _n('v');
                        _rz(z, aNTH, 'class', 45, cKTH, oJTH, gg);
                        var tOTH = _mz(z, 'm2', ['bindgoToSetting', 46, 'class', 1, 'goodsInfo', 2], [], cKTH, oJTH, gg);
                        _(aNTH, tOTH);
                        _(oLTH, aNTH);
                        return oLTH;
                    };
                    cHTH.wxXCkey = 4;
                    _2z(z, 43, hITH, e, s, gg, cHTH, 'item', 'index', '*this');
                    _(l9SH, fGTH);
                    _(lGSH, l9SH);
                }
                var aHSH = _v();
                _(hCSH, aHSH);
                if (_oz(z, 49, e, s, gg)) {
                    aHSH.wxVkey = 1;
                    var ePTH = _n('v');
                    _rz(z, ePTH, 'class', 50, e, s, gg);
                    var bQTH = _n('t');
                    _(ePTH, bQTH);
                    _(aHSH, ePTH);
                    var oRTH = _n('v');
                    _rz(z, oRTH, 'class', 51, e, s, gg);
                    var xSTH = _mz(z, 'v', ['bindtap', 52, 'class', 1], [], e, s, gg);
                    var oTTH = _oz(z, 54, e, s, gg);
                    _(xSTH, oTTH);
                    _(oRTH, xSTH);
                    var fUTH = _n('t');
                    _(oRTH, fUTH);
                    _(aHSH, oRTH);
                }
                oFSH.wxXCkey = 1;
                oFSH.wxXCkey = 3;
                lGSH.wxXCkey = 1;
                lGSH.wxXCkey = 3;
                aHSH.wxXCkey = 1;
                aHSH.wxXCkey = 3;
            } else {
                hCSH.wxVkey = 2;
                var cVTH = _mz(z, 'v', ['class', 55, 'style', 1], [], e, s, gg);
                var hWTH = _mz(z, 'bw', ['hintText', 57, 'type', 1], [], e, s, gg);
                _(cVTH, hWTH);
                _(hCSH, cVTH);
            }
            var oDSH = _v();
            _(cBSH, oDSH);
            if (_oz(z, 59, e, s, gg)) {
                oDSH.wxVkey = 1;
                var oXTH = _mz(z, 'io', ['bindcancel', 60, 'bindconfirm', 1, 'cancelText', 2, 'confirmText', 3, 'title', 4, 'useSlotBody', 5], [], e, s, gg);
                var cYTH = _v();
                _(oXTH, cYTH);
                if (_oz(z, 66, e, s, gg)) {
                    cYTH.wxVkey = 1;
                    var oZTH = _mz(z, 'v', ['class', 67, 'slot', 1], [], e, s, gg);
                    var a2TH = _n('v');
                    _rz(z, a2TH, 'class', 69, e, s, gg);
                    var t3TH = _oz(z, 70, e, s, gg);
                    _(a2TH, t3TH);
                    _(oZTH, a2TH);
                    var l1TH = _v();
                    _(oZTH, l1TH);
                    if (_oz(z, 71, e, s, gg)) {
                        l1TH.wxVkey = 1;
                        var e4TH = _n('v');
                        _rz(z, e4TH, 'class', 72, e, s, gg);
                        var b5TH = _oz(z, 73, e, s, gg);
                        _(e4TH, b5TH);
                        var o6TH = _n('text');
                        var x7TH = _oz(z, 74, e, s, gg);
                        _(o6TH, x7TH);
                        _(e4TH, o6TH);
                        var o8TH = _oz(z, 75, e, s, gg);
                        _(e4TH, o8TH);
                        var f9TH = _n('text');
                        var c0TH = _oz(z, 76, e, s, gg);
                        _(f9TH, c0TH);
                        _(e4TH, f9TH);
                        var hAUH = _oz(z, 77, e, s, gg);
                        _(e4TH, hAUH);
                        _(l1TH, e4TH);
                    } else {
                        l1TH.wxVkey = 2;
                        var oBUH = _n('v');
                        _rz(z, oBUH, 'class', 78, e, s, gg);
                        var cCUH = _oz(z, 79, e, s, gg);
                        _(oBUH, cCUH);
                        var oDUH = _n('text');
                        var lEUH = _oz(z, 80, e, s, gg);
                        _(oDUH, lEUH);
                        _(oBUH, oDUH);
                        var aFUH = _oz(z, 81, e, s, gg);
                        _(oBUH, aFUH);
                        var tGUH = _n('text');
                        var eHUH = _oz(z, 82, e, s, gg);
                        _(tGUH, eHUH);
                        _(oBUH, tGUH);
                        var bIUH = _oz(z, 83, e, s, gg);
                        _(oBUH, bIUH);
                        _(l1TH, oBUH);
                    }
                    l1TH.wxXCkey = 1;
                    _(cYTH, oZTH);
                }
                cYTH.wxXCkey = 1;
                _(oDSH, oXTH);
            }
            hCSH.wxXCkey = 1;
            hCSH.wxXCkey = 3;
            hCSH.wxXCkey = 3;
            oDSH.wxXCkey = 1;
            oDSH.wxXCkey = 3;
            _(r, cBSH);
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
                g = '$gwx10_XC_76';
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
    $gwx10_XC_76();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/stepPriceGoodsPicker/a/a.wxml'] = [$gwx10_XC_76, './packageCreate/pages/stepPriceGoodsPicker/a/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/stepPriceGoodsPicker/a/a.wxml'] = $gwx10_XC_76('./packageCreate/pages/stepPriceGoodsPicker/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/stepPriceGoodsPicker/stepPriceGoodsPicker.wxml'] = [$gwx10_XC_76, './packageCreate/pages/stepPriceGoodsPicker/stepPriceGoodsPicker.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/stepPriceGoodsPicker/stepPriceGoodsPicker.wxml'] = $gwx10_XC_76('./packageCreate/pages/stepPriceGoodsPicker/stepPriceGoodsPicker.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/stepPriceGoodsPicker/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ba3{background:#fff;border-radius:',
            [0, 16],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'aw2{color:#151516;padding:',
            [0, 72],
            ' ',
            [0, 36],
            ';text-align:center}\n.',
            [1],
            'aw2 .',
            [1],
            'ba4{font-size:',
            [0, 34],
            ';line-height:1.5}\n.',
            [1],
            'ha{border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'ha .',
            [1],
            'lf,.',
            [1],
            'ha .',
            [1],
            'u6{display:inline-block;font-size:',
            [0, 34],
            ';line-height:',
            [0, 108],
            ';text-align:center;width:50%}\n.',
            [1],
            'ha .',
            [1],
            'lf{color:var(--theme-color-green,#07c160);font-weight:700}\n.',
            [1],
            'ha .',
            [1],
            'u6{border-right:1px solid rgba(0,0,0,.03);color:#9c9c9c}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/stepPriceGoodsPicker/a/a.wxss'
        }
    );
    __wxAppCode__['packageCreate/pages/stepPriceGoodsPicker/stepPriceGoodsPicker.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'eda{align-items:center;background:#fff9e4;display:flex;height:',
            [0, 70],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'eda .',
            [1],
            'edb{color:#ff6722;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            '}\n.',
            [1],
            'eda .',
            [1],
            'edc{align-items:center;display:flex}\n.',
            [1],
            'eda .',
            [1],
            'edc .',
            [1],
            'edd{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            '}\n.',
            [1],
            'd5w{margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'd5w .',
            [1],
            'ede{background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:1;padding:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'd5w .',
            [1],
            'ede .',
            [1],
            'h1{color:#9c9c9c;font-size:',
            [0, 28],
            ';font-weight:400;line-height:1;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'd5w .',
            [1],
            'abd{background-color:#fff;width:100%}\n.',
            [1],
            'd5w .',
            [1],
            'abd .',
            [1],
            'abe{border-bottom:1px solid rgba(0,0,0,.03);padding:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'd5w .',
            [1],
            'abd .',
            [1],
            'abe:last-child{border-bottom:none}\n.',
            [1],
            'd5w .',
            [1],
            'abd .',
            [1],
            'abe .',
            [1],
            'right{overflow:hidden;width:100%}\n.',
            [1],
            'd5w .',
            [1],
            'abd.',
            [1],
            'edf{padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'd5w .',
            [1],
            'abd.',
            [1],
            'edf .',
            [1],
            'abe{padding:',
            [0, 32],
            ' ',
            [0, 32],
            ' ',
            [0, 32],
            ' 0}\n.',
            [1],
            'd5w .',
            [1],
            'd15{align-items:center;background-color:#fff;border-top:1px solid rgba(0,0,0,.03);color:#9c9c9c;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 90],
            ';justify-content:center;width:100%}\n.',
            [1],
            'd5w .',
            [1],
            'd15 .',
            [1],
            'bsc{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 22],
            ';margin-left:',
            [0, 8],
            ';transform:rotateZ(90deg);width:',
            [0, 22],
            '}\n.',
            [1],
            'edg{padding:',
            [0, 24],
            ' 0 ',
            [0, 114],
            '}\n.',
            [1],
            'edg,.',
            [1],
            'fe{width:100%}\n.',
            [1],
            'fe{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;padding:',
            [0, 24],
            ';position:fixed;z-index:10}\n.',
            [1],
            'fe .',
            [1],
            'zw{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';line-height:',
            [0, 90],
            ';text-align:center}\n.',
            [1],
            'tt{background-color:#fff}\n.',
            [1],
            'edh{padding:',
            [0, 48],
            ' ',
            [0, 32],
            ' ',
            [0, 40],
            ';text-align:center}\n.',
            [1],
            'edh .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'edh .',
            [1],
            'dd{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'edh .',
            [1],
            'dd wx-text{color:#ff6722}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/stepPriceGoodsPicker/stepPriceGoodsPicker.wxss:1:1891)',
        {
            path: './packageCreate/pages/stepPriceGoodsPicker/stepPriceGoodsPicker.wxss'
        }
    );
}
