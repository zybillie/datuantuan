$gwx8_XC_27 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_27 || [];
        function gz$gwx8_XC_27_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'bc item-class '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'prizeType']],
                            [[6], [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']], [3, 'CUSTOM']]
                        ],
                        [1, 'ct_'],
                        [1, 'ct9']
                    ]
                ]);
                Z([3, 'left']);
                Z([
                    [12],
                    [[6], [[7], [3, 'showController']], [3, 'isCoupon']],
                    [[5], [[9], [[8], 'prizeType', [[6], [[7], [3, 'item']], [3, 'prizeType']]], [[8], 'LUCKY_DRAWING_PRIZE_TYPE', [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']]]]]
                ]);
                Z([3, 'dh']);
                Z([a, [3, 'font-size: '], [[7], [3, 'fontSize']], [3, 'rpx;']]);
                Z([3, 'di']);
                Z([a, z[4][1], [[7], [3, 'subFontSize']], z[4][3]]);
                Z([3, '¥']);
                Z([3, 'g5']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'couponDiscountAmountYuan']]]);
                Z([
                    [12],
                    [[6], [[7], [3, 'showController']], [3, 'isNormalCoupon']],
                    [[5], [[9], [[8], 'prizeType', [[6], [[7], [3, 'item']], [3, 'prizeType']]], [[8], 'LUCKY_DRAWING_PRIZE_TYPE', [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']]]]]
                ]);
                Z([3, 'a8c']);
                Z([3, '无门槛券']);
                Z(z[11]);
                Z([a, [3, '满'], [[6], [[7], [3, 'item']], [3, 'couponMinAmountYuan']], [3, '可用']]);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'customPrizeName']]]);
                Z([[6], [[7], [3, 'item']], [3, 'prizeLevel']]);
                Z([3, 'ct6']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'prizeLevel']]]);
                Z([3, 'dd']);
                Z([3, 'dj']);
                Z([3, ' 共']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'totalQuantity']]]);
                Z([3, '份 ']);
                Z([[7], [3, 'showWinCount']]);
                Z([3, '，已送出']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'winQuantity']]]);
                Z([3, '份']);
                Z([[6], [[7], [3, 'item']], [3, 'winRateDecimal']]);
                Z([a, [3, '，中奖率'], [[6], [[7], [3, 'item']], [3, 'winRateDecimal']], [3, '%']]);
                Z([[6], [[7], [3, 'item']], [3, 'couponDurationDays']]);
                Z([3, 'ct7']);
                Z([3, '使用期限:']);
                Z([a, [3, '中奖后'], [[6], [[7], [3, 'item']], [3, 'couponDurationDays']], [3, '天内']]);
                Z([[6], [[7], [3, 'item']], [3, 'redeemDays']]);
                Z(z[32]);
                Z([3, '兑换期限:']);
                Z([a, z[34][1], [[6], [[7], [3, 'item']], [3, 'redeemDays']], z[34][3]]);
                Z([[6], [[7], [3, 'item']], [3, 'redeemWx']]);
                Z(z[32]);
                Z([3, '兑换微信:']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'redeemWx']]]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'prizePics']],
                    [[6], [[6], [[7], [3, 'item']], [3, 'prizePics']], [3, 'length']]
                ]);
                Z([3, 'ct7 ct8']);
                Z([3, '奖品图片:']);
                Z([3, 'previewPrizePic']);
                Z([3, '查看图片']);
                Z([3, 'right']);
                Z(z[48]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_27 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_27 = true;
        var x = ['./packageCenter/b/e/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_27_1();
            var lCSE = _n('v');
            _rz(z, lCSE, 'class', 0, e, s, gg);
            var aDSE = _n('v');
            _rz(z, aDSE, 'class', 1, e, s, gg);
            var tESE = _v();
            _(aDSE, tESE);
            if (_oz(z, 2, e, s, gg)) {
                tESE.wxVkey = 1;
                var oHSE = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
                var xISE = _mz(z, 'text', ['class', 5, 'style', 1], [], e, s, gg);
                var oJSE = _oz(z, 7, e, s, gg);
                _(xISE, oJSE);
                _(oHSE, xISE);
                var fKSE = _n('text');
                _rz(z, fKSE, 'class', 8, e, s, gg);
                var cLSE = _oz(z, 9, e, s, gg);
                _(fKSE, cLSE);
                _(oHSE, fKSE);
                _(tESE, oHSE);
                var bGSE = _v();
                _(tESE, bGSE);
                if (_oz(z, 10, e, s, gg)) {
                    bGSE.wxVkey = 1;
                    var hMSE = _n('v');
                    _rz(z, hMSE, 'class', 11, e, s, gg);
                    var oNSE = _oz(z, 12, e, s, gg);
                    _(hMSE, oNSE);
                    _(bGSE, hMSE);
                } else {
                    bGSE.wxVkey = 2;
                    var cOSE = _n('v');
                    _rz(z, cOSE, 'class', 13, e, s, gg);
                    var oPSE = _oz(z, 14, e, s, gg);
                    _(cOSE, oPSE);
                    _(bGSE, cOSE);
                }
                bGSE.wxXCkey = 1;
            } else {
                tESE.wxVkey = 2;
                var lQSE = _n('v');
                _rz(z, lQSE, 'class', 15, e, s, gg);
                var aRSE = _oz(z, 16, e, s, gg);
                _(lQSE, aRSE);
                _(tESE, lQSE);
            }
            var eFSE = _v();
            _(aDSE, eFSE);
            if (_oz(z, 17, e, s, gg)) {
                eFSE.wxVkey = 1;
                var tSSE = _n('v');
                _rz(z, tSSE, 'class', 18, e, s, gg);
                var eTSE = _oz(z, 19, e, s, gg);
                _(tSSE, eTSE);
                _(eFSE, tSSE);
            }
            tESE.wxXCkey = 1;
            eFSE.wxXCkey = 1;
            _(lCSE, aDSE);
            var bUSE = _n('v');
            _rz(z, bUSE, 'class', 20, e, s, gg);
            var fYSE = _n('v');
            _rz(z, fYSE, 'class', 21, e, s, gg);
            var h1SE = _oz(z, 22, e, s, gg);
            _(fYSE, h1SE);
            var o2SE = _n('text');
            var c3SE = _oz(z, 23, e, s, gg);
            _(o2SE, c3SE);
            _(fYSE, o2SE);
            var o4SE = _oz(z, 24, e, s, gg);
            _(fYSE, o4SE);
            var cZSE = _v();
            _(fYSE, cZSE);
            if (_oz(z, 25, e, s, gg)) {
                cZSE.wxVkey = 1;
                var l5SE = _oz(z, 26, e, s, gg);
                _(cZSE, l5SE);
                var a6SE = _n('text');
                var t7SE = _oz(z, 27, e, s, gg);
                _(a6SE, t7SE);
                _(cZSE, a6SE);
                var e8SE = _oz(z, 28, e, s, gg);
                _(cZSE, e8SE);
            } else if (_oz(z, 29, e, s, gg)) {
                cZSE.wxVkey = 2;
                var b9SE = _oz(z, 30, e, s, gg);
                _(cZSE, b9SE);
            }
            cZSE.wxXCkey = 1;
            _(bUSE, fYSE);
            var oVSE = _v();
            _(bUSE, oVSE);
            if (_oz(z, 31, e, s, gg)) {
                oVSE.wxVkey = 1;
                var o0SE = _n('v');
                _rz(z, o0SE, 'class', 32, e, s, gg);
                var xATE = _n('text');
                var oBTE = _oz(z, 33, e, s, gg);
                _(xATE, oBTE);
                _(o0SE, xATE);
                var fCTE = _n('text');
                var cDTE = _oz(z, 34, e, s, gg);
                _(fCTE, cDTE);
                _(o0SE, fCTE);
                _(oVSE, o0SE);
            } else if (_oz(z, 35, e, s, gg)) {
                oVSE.wxVkey = 2;
                var hETE = _n('v');
                _rz(z, hETE, 'class', 36, e, s, gg);
                var oFTE = _n('text');
                var cGTE = _oz(z, 37, e, s, gg);
                _(oFTE, cGTE);
                _(hETE, oFTE);
                var oHTE = _n('text');
                var lITE = _oz(z, 38, e, s, gg);
                _(oHTE, lITE);
                _(hETE, oHTE);
                _(oVSE, hETE);
            }
            var xWSE = _v();
            _(bUSE, xWSE);
            if (_oz(z, 39, e, s, gg)) {
                xWSE.wxVkey = 1;
                var aJTE = _n('v');
                _rz(z, aJTE, 'class', 40, e, s, gg);
                var tKTE = _n('text');
                var eLTE = _oz(z, 41, e, s, gg);
                _(tKTE, eLTE);
                _(aJTE, tKTE);
                var bMTE = _n('text');
                var oNTE = _oz(z, 42, e, s, gg);
                _(bMTE, oNTE);
                _(aJTE, bMTE);
                _(xWSE, aJTE);
            }
            var oXSE = _v();
            _(bUSE, oXSE);
            if (_oz(z, 43, e, s, gg)) {
                oXSE.wxVkey = 1;
                var xOTE = _n('v');
                _rz(z, xOTE, 'class', 44, e, s, gg);
                var oPTE = _n('text');
                var fQTE = _oz(z, 45, e, s, gg);
                _(oPTE, fQTE);
                _(xOTE, oPTE);
                var cRTE = _n('v');
                _rz(z, cRTE, 'bind:tap', 46, e, s, gg);
                var hSTE = _oz(z, 47, e, s, gg);
                _(cRTE, hSTE);
                _(xOTE, cRTE);
                _(oXSE, xOTE);
            }
            oVSE.wxXCkey = 1;
            xWSE.wxXCkey = 1;
            oXSE.wxXCkey = 1;
            _(lCSE, bUSE);
            var oTTE = _n('v');
            _rz(z, oTTE, 'class', 48, e, s, gg);
            var cUTE = _n('slot');
            _rz(z, cUTE, 'name', 49, e, s, gg);
            _(oTTE, cUTE);
            _(lCSE, oTTE);
            _(r, lCSE);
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
                g = '$gwx8_XC_27';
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
    $gwx8_XC_27();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/b/e/a.wxml'] = [$gwx8_XC_27, './packageCenter/b/e/a.wxml'];
} else {
    __wxAppCode__['packageCenter/b/e/a.wxml'] = $gwx8_XC_27('./packageCenter/b/e/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/b/e/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bc,.',
            [1],
            'bc .',
            [1],
            'left{display:flex}\n.',
            [1],
            'bc .',
            [1],
            'left{align-items:center;color:#6a4f3d;flex-direction:column;flex-shrink:0;justify-content:center;position:relative;width:',
            [0, 208],
            '}\n.',
            [1],
            'bc .',
            [1],
            'left .',
            [1],
            'dh{font-family:ktt-number;font-size:',
            [0, 56],
            ';height:',
            [0, 56],
            ';line-height:',
            [0, 56],
            '}\n.',
            [1],
            'bc .',
            [1],
            'left .',
            [1],
            'dh .',
            [1],
            'di{font-size:',
            [0, 36],
            ';line-height:',
            [0, 36],
            ';margin-right:',
            [0, 4],
            '}\n.',
            [1],
            'bc .',
            [1],
            'left .',
            [1],
            'ct6{background:#ffe4d7;border-radius:',
            [0, 10],
            ' 0 ',
            [0, 10],
            ' 0;color:#ff6722;font-weight:700;height:',
            [0, 36],
            ';left:0;line-height:',
            [0, 36],
            ';position:absolute;top:0;width:',
            [0, 96],
            '}\n.',
            [1],
            'bc .',
            [1],
            'left .',
            [1],
            'a8c,.',
            [1],
            'bc .',
            [1],
            'left .',
            [1],
            'ct6{font-size:',
            [0, 24],
            ';text-align:center}\n.',
            [1],
            'bc .',
            [1],
            'left .',
            [1],
            'a8c{line-height:',
            [0, 28],
            ';margin-top:',
            [0, 16],
            ';white-space:nowrap;width:92%}\n.',
            [1],
            'bc .',
            [1],
            'left .',
            [1],
            'a8c,.',
            [1],
            'bc .',
            [1],
            'left .',
            [1],
            'j2{overflow:hidden;text-overflow:ellipsis}\n.',
            [1],
            'bc .',
            [1],
            'left .',
            [1],
            'j2{-webkit-line-clamp:3;-webkit-box-orient:vertical;display:-webkit-box;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 48],
            ';max-width:',
            [0, 144],
            ';white-space:normal;word-break:break-all}\n.',
            [1],
            'bc .',
            [1],
            'dd{display:flex;flex-direction:column;flex-grow:1;justify-content:center;padding:0 ',
            [0, 20],
            '}\n.',
            [1],
            'bc .',
            [1],
            'dd .',
            [1],
            'dj{color:#151516;font-size:',
            [0, 28],
            ';font-weight:700;line-height:',
            [0, 28],
            '}\n.',
            [1],
            'bc .',
            [1],
            'dd .',
            [1],
            'dj wx-text{margin:0 ',
            [0, 4],
            '}\n.',
            [1],
            'bc .',
            [1],
            'dd .',
            [1],
            'ct7{color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'bc .',
            [1],
            'dd .',
            [1],
            'ct7:first-child{margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'bc .',
            [1],
            'dd .',
            [1],
            'ct7{display:flex;max-width:',
            [0, 350],
            '}\n.',
            [1],
            'bc .',
            [1],
            'dd .',
            [1],
            'ct7 wx-text:first-child{flex-shrink:0;margin-right:',
            [0, 12],
            '}\n.',
            [1],
            'bc .',
            [1],
            'dd .',
            [1],
            'ct7 wx-text:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'bc .',
            [1],
            'dd .',
            [1],
            'ct8{display:flex;line-height:',
            [0, 40],
            ';margin-top:',
            [0, 6],
            '}\n.',
            [1],
            'bc .',
            [1],
            'dd .',
            [1],
            'ct8 wx-v,.',
            [1],
            'bc .',
            [1],
            'dd .',
            [1],
            'ct8 wx-view{display:flex}\n.',
            [1],
            'bc .',
            [1],
            'dd .',
            [1],
            'ct8 wx-v::after,.',
            [1],
            'bc .',
            [1],
            'dd .',
            [1],
            'ct8 wx-view::after{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/b6d3.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 40],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 20],
            '}\n.',
            [1],
            'bc .',
            [1],
            'right{flex-shrink:0}\n.',
            [1],
            'ct9{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/9705.png.slim.png");height:',
            [0, 180],
            '}\n.',
            [1],
            'ct9,.',
            [1],
            'ct_{background-position:50%;background-repeat:no-repeat;background-size:contain;width:',
            [0, 686],
            '}\n.',
            [1],
            'ct_{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/1306.png.slim.png");height:',
            [0, 196],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/b/e/a.wxss:1:1517)',
        {
            path: './packageCenter/b/e/a.wxss'
        }
    );
}
