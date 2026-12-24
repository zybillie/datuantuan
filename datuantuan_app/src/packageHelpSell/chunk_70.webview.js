$gwx19_XC_68 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_68 || [];
        function gz$gwx19_XC_68_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_68_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_68_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_68_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '发放奖励']);
                Z([3, 'be5']);
                Z([3, 'tab-container']);
                Z([a, [3, 'top: '], [[7], [3, 'navBarHeight']], [3, 'px']]);
                Z([3, 'switchTab']);
                Z([
                    a,
                    [3, 'a1f '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'curTabKey']],
                            [[6], [[7], [3, 'PAY_TYPE']], [3, 'UNPAY']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'PAY_TYPE']], [3, 'UNPAY']]);
                Z([3, 'by5']);
                Z([3, ' 待支付 ']);
                Z(z[5]);
                Z([
                    a,
                    z[6][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'curTabKey']],
                            [[6], [[7], [3, 'PAY_TYPE']], [3, 'PAID']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'PAY_TYPE']], [3, 'PAID']]);
                Z(z[8]);
                Z([3, ' 已支付 ']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'list']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'list-container']);
                Z([3, 'onLoadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'list']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 1000]);
                Z([[7], [3, 'list']]);
                Z([3, 'index']);
                Z([3, 'handleSelect']);
                Z([3, 'ack']);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'curTabKey']],
                    [[6], [[7], [3, 'PAY_TYPE']], [3, 'UNPAY']]
                ]);
                Z([3, 'eyt']);
                Z([[6], [[7], [3, 'selectedMap']], [[6], [[7], [3, 'item']], [3, 'userNo']]]);
                Z([3, 'zt']);
                Z([
                    a,
                    [3, 'margin-left: '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'curTabKey']],
                            [[6], [[7], [3, 'PAY_TYPE']], [3, 'UNPAY']]
                        ],
                        [1, '51rpx'],
                        [1, 0]
                    ]
                ]);
                Z([3, 'dy']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'h']);
                Z([1, false]);
                Z([3, 'j']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([3, 'eyu']);
                Z([a, [3, '帮卖金额¥'], [[6], [[7], [3, 'item']], [3, 'helpSellGmvStr']]]);
                Z([3, 'x1']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'curTabKey']],
                            [[6], [[7], [3, 'PAY_TYPE']], [3, 'UNPAY']]
                        ],
                        [1, '待'],
                        [1, '已']
                    ],
                    [3, '支付金额']
                ]);
                Z([3, '¥']);
                Z([3, 'g5']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'rewardAmountStr']]]);
                Z([
                    [2, '!'],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'tt']);
                Z([3, '0']);
                Z([
                    a,
                    [3, '暂无'],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'curTabKey']],
                            [[6], [[7], [3, 'PAY_TYPE']], [3, 'UNPAY']]
                        ],
                        [1, '待'],
                        [1, '已']
                    ],
                    [3, '支付奖励']
                ]);
                Z([1, 138]);
                Z(z[26]);
                Z([3, 'tl']);
                Z([3, 'gm']);
                Z([3, 'handleSelectAll']);
                Z([3, 'left']);
                Z([[7], [3, 'isSelectedAll']]);
                Z([3, 'eyv']);
                Z([a, [3, '选前'], [[7], [3, 'MAX_SELECT']], [3, '单']]);
                Z([3, 'right']);
                Z([3, 'eyw']);
                Z([3, '总计：']);
                Z(z[43]);
                Z(z[42]);
                Z([a, [[7], [3, 'totalPayAmountStr']]]);
                Z([3, 'handlePay']);
                Z([3, 'eyx']);
                Z([3, '去支付']);
                Z([3, 'closeUnablePayPanel']);
                Z([[7], [3, 'showUnablePayPanel']]);
                Z([3, 'eyy']);
                Z([3, 'body']);
                Z([3, 'eyz']);
                Z([3, '暂无法支付以下']);
                Z([a, [[6], [[7], [3, 'invalidUserList']], [3, 'length']]]);
                Z([3, '位团长奖励 ']);
                Z(z[67]);
                Z([3, 'bq']);
                Z([3, 'ey0']);
                Z([[7], [3, 'invalidUserList']]);
                Z(z[22]);
                Z([3, 'boa']);
                Z(z[34]);
                Z(z[33]);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickName']]]);
                Z([[7], [3, 'showInvalidPayBtn']]);
                Z(z[64]);
                Z([3, 'btn']);
                Z([3, 'invalid']);
                Z([3, '支付剩余奖励']);
                Z([a, z[42], [[7], [3, 'remainPayAmountStr']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_68_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_68_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_68 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_68 = true;
        var x = ['./packageHelpSell/pages/lhbRewardPay/lhbRewardPay.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_68_1();
            var hGRE = _n('r');
            _rz(z, hGRE, 'style', 0, e, s, gg);
            var oHRE = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(hGRE, oHRE);
            var cIRE = _n('v');
            _rz(z, cIRE, 'class', 2, e, s, gg);
            var aLRE = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
            var tMRE = _mz(z, 'v', ['bindtap', 5, 'class', 1, 'data-target', 2], [], e, s, gg);
            var eNRE = _n('v');
            _rz(z, eNRE, 'class', 8, e, s, gg);
            var bORE = _oz(z, 9, e, s, gg);
            _(eNRE, bORE);
            _(tMRE, eNRE);
            _(aLRE, tMRE);
            var oPRE = _mz(z, 'v', ['bindtap', 10, 'class', 1, 'data-target', 2], [], e, s, gg);
            var xQRE = _n('v');
            _rz(z, xQRE, 'class', 13, e, s, gg);
            var oRRE = _oz(z, 14, e, s, gg);
            _(xQRE, oRRE);
            _(oPRE, xQRE);
            _(aLRE, oPRE);
            _(cIRE, aLRE);
            var oJRE = _v();
            _(cIRE, oJRE);
            if (_oz(z, 15, e, s, gg)) {
                oJRE.wxVkey = 1;
                var fSRE = _n('v');
                _rz(z, fSRE, 'class', 16, e, s, gg);
                var cTRE = _mz(z, 's', ['bind:loadMore', 17, 'hasMore', 1, 'noMoreText', 2, 'rootMargin', 3], [], e, s, gg);
                var hURE = _v();
                _(cTRE, hURE);
                var oVRE = function (oXRE, cWRE, lYRE, gg) {
                    var t1RE = _mz(z, 'v', ['bindtap', 23, 'class', 1, 'data-user-no', 2], [], oXRE, cWRE, gg);
                    var e2RE = _v();
                    _(t1RE, e2RE);
                    if (_oz(z, 26, oXRE, cWRE, gg)) {
                        e2RE.wxVkey = 1;
                        var b3RE = _n('v');
                        _rz(z, b3RE, 'class', 27, oXRE, cWRE, gg);
                        var o4RE = _n('m');
                        _rz(z, o4RE, 'select', 28, oXRE, cWRE, gg);
                        _(b3RE, o4RE);
                        _(e2RE, b3RE);
                    }
                    var x5RE = _mz(z, 'v', ['class', 29, 'style', 1], [], oXRE, cWRE, gg);
                    var o6RE = _n('v');
                    _rz(z, o6RE, 'class', 31, oXRE, cWRE, gg);
                    var f7RE = _mz(z, 'a', ['mode', 32, 'src', 1, 'vClass', 2, 'webp', 3], [], oXRE, cWRE, gg);
                    _(o6RE, f7RE);
                    var c8RE = _n('v');
                    _rz(z, c8RE, 'class', 36, oXRE, cWRE, gg);
                    var h9RE = _oz(z, 37, oXRE, cWRE, gg);
                    _(c8RE, h9RE);
                    _(o6RE, c8RE);
                    _(x5RE, o6RE);
                    var o0RE = _n('v');
                    _rz(z, o0RE, 'class', 38, oXRE, cWRE, gg);
                    var cASE = _oz(z, 39, oXRE, cWRE, gg);
                    _(o0RE, cASE);
                    _(x5RE, o0RE);
                    _(t1RE, x5RE);
                    var oBSE = _n('v');
                    _rz(z, oBSE, 'class', 40, oXRE, cWRE, gg);
                    var lCSE = _oz(z, 41, oXRE, cWRE, gg);
                    _(oBSE, lCSE);
                    var aDSE = _n('text');
                    var tESE = _oz(z, 42, oXRE, cWRE, gg);
                    _(aDSE, tESE);
                    _(oBSE, aDSE);
                    var eFSE = _n('text');
                    _rz(z, eFSE, 'class', 43, oXRE, cWRE, gg);
                    var bGSE = _oz(z, 44, oXRE, cWRE, gg);
                    _(eFSE, bGSE);
                    _(oBSE, eFSE);
                    _(t1RE, oBSE);
                    e2RE.wxXCkey = 1;
                    e2RE.wxXCkey = 3;
                    _(lYRE, t1RE);
                    return lYRE;
                };
                hURE.wxXCkey = 4;
                _2z(z, 21, oVRE, e, s, gg, hURE, 'item', 'index', 'index');
                _(fSRE, cTRE);
                _(oJRE, fSRE);
            } else if (_oz(z, 45, e, s, gg)) {
                oJRE.wxVkey = 2;
                var oHSE = _n('v');
                _rz(z, oHSE, 'class', 46, e, s, gg);
                var xISE = _mz(z, 'bw', ['bottomMarginRatio', 47, 'hintText', 1], [], e, s, gg);
                _(oHSE, xISE);
                _(oJRE, oHSE);
            }
            var oJSE = _n('t');
            _rz(z, oJSE, 'deltaHeight', 49, e, s, gg);
            _(cIRE, oJSE);
            var lKRE = _v();
            _(cIRE, lKRE);
            if (_oz(z, 50, e, s, gg)) {
                lKRE.wxVkey = 1;
                var fKSE = _n('v');
                _rz(z, fKSE, 'class', 51, e, s, gg);
                var cLSE = _n('v');
                _rz(z, cLSE, 'class', 52, e, s, gg);
                var hMSE = _mz(z, 'v', ['bindtap', 53, 'class', 1], [], e, s, gg);
                var oNSE = _n('m');
                _rz(z, oNSE, 'select', 55, e, s, gg);
                _(hMSE, oNSE);
                var cOSE = _n('v');
                _rz(z, cOSE, 'class', 56, e, s, gg);
                var oPSE = _oz(z, 57, e, s, gg);
                _(cOSE, oPSE);
                _(hMSE, cOSE);
                _(cLSE, hMSE);
                var lQSE = _n('v');
                _rz(z, lQSE, 'class', 58, e, s, gg);
                var aRSE = _n('v');
                _rz(z, aRSE, 'class', 59, e, s, gg);
                var tSSE = _oz(z, 60, e, s, gg);
                _(aRSE, tSSE);
                var eTSE = _n('v');
                _rz(z, eTSE, 'class', 61, e, s, gg);
                var bUSE = _oz(z, 62, e, s, gg);
                _(eTSE, bUSE);
                var oVSE = _n('text');
                var xWSE = _oz(z, 63, e, s, gg);
                _(oVSE, xWSE);
                _(eTSE, oVSE);
                _(aRSE, eTSE);
                _(lQSE, aRSE);
                var oXSE = _mz(z, 'v', ['bindtap', 64, 'class', 1], [], e, s, gg);
                var fYSE = _oz(z, 66, e, s, gg);
                _(oXSE, fYSE);
                _(lQSE, oXSE);
                _(cLSE, lQSE);
                _(fKSE, cLSE);
                var cZSE = _n('t');
                _(fKSE, cZSE);
                _(lKRE, fKSE);
            }
            oJRE.wxXCkey = 1;
            oJRE.wxXCkey = 3;
            oJRE.wxXCkey = 3;
            lKRE.wxXCkey = 1;
            lKRE.wxXCkey = 3;
            _(hGRE, cIRE);
            var h1SE = _mz(z, 'p', ['slow', -1, 'bind:close', 67, 'show', 1], [], e, s, gg);
            var o2SE = _mz(z, 'v', ['class', 69, 'slot', 1], [], e, s, gg);
            var o4SE = _n('v');
            _rz(z, o4SE, 'class', 71, e, s, gg);
            var l5SE = _oz(z, 72, e, s, gg);
            _(o4SE, l5SE);
            var a6SE = _n('text');
            var t7SE = _oz(z, 73, e, s, gg);
            _(a6SE, t7SE);
            _(o4SE, a6SE);
            var e8SE = _oz(z, 74, e, s, gg);
            _(o4SE, e8SE);
            var b9SE = _mz(z, 'v', ['bindtap', 75, 'class', 1], [], e, s, gg);
            _(o4SE, b9SE);
            _(o2SE, o4SE);
            var o0SE = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 77], [], e, s, gg);
            var xATE = _v();
            _(o0SE, xATE);
            var oBTE = function (cDTE, fCTE, hETE, gg) {
                var cGTE = _n('v');
                _rz(z, cGTE, 'class', 80, cDTE, fCTE, gg);
                var oHTE = _mz(z, 'j', ['externalClass', 81, 'src', 1], [], cDTE, fCTE, gg);
                _(cGTE, oHTE);
                var lITE = _n('v');
                _rz(z, lITE, 'class', 83, cDTE, fCTE, gg);
                var aJTE = _oz(z, 84, cDTE, fCTE, gg);
                _(lITE, aJTE);
                _(cGTE, lITE);
                _(hETE, cGTE);
                return hETE;
            };
            xATE.wxXCkey = 4;
            _2z(z, 78, oBTE, e, s, gg, xATE, 'item', 'index', 'index');
            _(o2SE, o0SE);
            var c3SE = _v();
            _(o2SE, c3SE);
            if (_oz(z, 85, e, s, gg)) {
                c3SE.wxVkey = 1;
                var tKTE = _mz(z, 'v', ['bindtap', 86, 'class', 1, 'data-type', 2], [], e, s, gg);
                var eLTE = _oz(z, 89, e, s, gg);
                _(tKTE, eLTE);
                var bMTE = _n('text');
                var oNTE = _oz(z, 90, e, s, gg);
                _(bMTE, oNTE);
                _(tKTE, bMTE);
                _(c3SE, tKTE);
            }
            var xOTE = _n('t');
            _(o2SE, xOTE);
            c3SE.wxXCkey = 1;
            _(h1SE, o2SE);
            _(hGRE, h1SE);
            _(r, hGRE);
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
                g = '$gwx19_XC_68';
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
    $gwx19_XC_68();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/lhbRewardPay/lhbRewardPay.wxml'] = [$gwx19_XC_68, './packageHelpSell/pages/lhbRewardPay/lhbRewardPay.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/lhbRewardPay/lhbRewardPay.wxml'] = $gwx19_XC_68('./packageHelpSell/pages/lhbRewardPay/lhbRewardPay.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/lhbRewardPay/lhbRewardPay.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'tab-container{align-items:center;background-color:#fff;color:#58595b;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 96],
            ';justify-content:center;position:-webkit-sticky;position:sticky;width:100%;z-index:1}\n.',
            [1],
            'tab-container .',
            [1],
            'a1f{height:100%;width:50%}\n.',
            [1],
            'tab-container .',
            [1],
            'a1f .',
            [1],
            'by5{align-items:center;display:flex;height:100%;justify-content:center;margin:auto;width:-webkit-fit-content;width:fit-content}\n.',
            [1],
            'tab-container .',
            [1],
            'a1f wx-text{font-size:',
            [0, 24],
            '}\n.',
            [1],
            'tab-container .',
            [1],
            'a1f.',
            [1],
            'lz{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'tab-container .',
            [1],
            'a1f.',
            [1],
            'lz .',
            [1],
            'by5{border-bottom:2px solid var(--theme-color-green,#07c160)}\n.',
            [1],
            'list-container .',
            [1],
            'ack{background-color:#fff;border-radius:',
            [0, 16],
            ';margin:',
            [0, 26],
            ' auto 0;padding:0 ',
            [0, 24],
            ';position:relative;width:',
            [0, 718],
            '}\n.',
            [1],
            'list-container .',
            [1],
            'ack .',
            [1],
            'eyt{left:',
            [0, 20],
            ';position:absolute;top:',
            [0, 34],
            '}\n.',
            [1],
            'list-container .',
            [1],
            'ack .',
            [1],
            'zt{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 102],
            ';justify-content:space-between}\n.',
            [1],
            'list-container .',
            [1],
            'ack .',
            [1],
            'zt .',
            [1],
            'dy{align-items:center;display:flex;justify-content:flex-start}\n.',
            [1],
            'list-container .',
            [1],
            'ack .',
            [1],
            'zt .',
            [1],
            'dy .',
            [1],
            'h{background-color:#ff6722;border-radius:',
            [0, 8],
            ';height:',
            [0, 56],
            ';width:',
            [0, 56],
            '}\n.',
            [1],
            'list-container .',
            [1],
            'ack .',
            [1],
            'zt .',
            [1],
            'dy .',
            [1],
            'j{color:#151516;font-size:',
            [0, 32],
            ';margin-left:',
            [0, 16],
            ';max-width:',
            [0, 300],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'list-container .',
            [1],
            'ack .',
            [1],
            'zt .',
            [1],
            'eyu{color:#9c9c9c;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'list-container .',
            [1],
            'ack .',
            [1],
            'x1{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 80],
            ';justify-content:flex-end}\n.',
            [1],
            'list-container .',
            [1],
            'ack .',
            [1],
            'x1 wx-text{color:#ff6722;margin-left:',
            [0, 4],
            '}\n.',
            [1],
            'list-container .',
            [1],
            'ack .',
            [1],
            'x1 .',
            [1],
            'g5{font-size:',
            [0, 36],
            ';margin-left:0}\n.',
            [1],
            'tt{min-height:33vh;position:relative}\n.',
            [1],
            'tl{background-color:#fff;bottom:0;left:0;position:fixed;width:100%}\n.',
            [1],
            'tl .',
            [1],
            'gm{height:',
            [0, 108],
            ';justify-content:space-between}\n.',
            [1],
            'tl .',
            [1],
            'gm,.',
            [1],
            'tl .',
            [1],
            'gm .',
            [1],
            'left{align-items:center;display:flex}\n.',
            [1],
            'tl .',
            [1],
            'gm .',
            [1],
            'left{justify-content:flex-start;padding-left:',
            [0, 24],
            '}\n.',
            [1],
            'tl .',
            [1],
            'gm .',
            [1],
            'left .',
            [1],
            'eyv{color:#58595b;font-size:',
            [0, 28],
            ';margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'tl .',
            [1],
            'gm .',
            [1],
            'right{height:100%;margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'tl .',
            [1],
            'gm .',
            [1],
            'right,.',
            [1],
            'tl .',
            [1],
            'gm .',
            [1],
            'right .',
            [1],
            'eyw{align-items:center;display:flex;justify-content:flex-end}\n.',
            [1],
            'tl .',
            [1],
            'gm .',
            [1],
            'right .',
            [1],
            'eyw{color:#151516;font-size:',
            [0, 28],
            ';margin-right:',
            [0, 18],
            '}\n.',
            [1],
            'tl .',
            [1],
            'gm .',
            [1],
            'right .',
            [1],
            'eyw .',
            [1],
            'g5{color:#ff6722;font-size:',
            [0, 34],
            '}\n.',
            [1],
            'tl .',
            [1],
            'gm .',
            [1],
            'right .',
            [1],
            'eyw .',
            [1],
            'g5 wx-text{font-size:',
            [0, 40],
            '}\n.',
            [1],
            'tl .',
            [1],
            'gm .',
            [1],
            'right .',
            [1],
            'eyx{align-items:center;background-color:var(--theme-color-green,#07c160);color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:100%;justify-content:center;width:',
            [0, 242],
            '}\n.',
            [1],
            'eyy{background:#fff;border-radius:',
            [0, 24],
            ' ',
            [0, 24],
            ' 0 0;overflow:hidden}\n.',
            [1],
            'eyy .',
            [1],
            'eyz{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 36],
            ';font-weight:700;height:',
            [0, 108],
            ';justify-content:center;line-height:1;position:relative;width:100%}\n.',
            [1],
            'eyy .',
            [1],
            'eyz wx-text{color:#ff6722}\n.',
            [1],
            'eyy .',
            [1],
            'eyz .',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/45db.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';position:absolute;right:',
            [0, 32],
            ';top:',
            [0, 32],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'eyy .',
            [1],
            'ey0{max-height:calc(70vh - ',
            [0, 108],
            ');min-height:',
            [0, 270],
            '}\n.',
            [1],
            'eyy .',
            [1],
            'ey0 .',
            [1],
            'boa{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'eyy .',
            [1],
            'ey0 .',
            [1],
            'boa .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:',
            [0, 56],
            ';width:',
            [0, 56],
            '}\n.',
            [1],
            'eyy .',
            [1],
            'ey0 .',
            [1],
            'boa .',
            [1],
            'j2{color:#58595b;font-size:',
            [0, 30],
            ';margin-left:',
            [0, 12],
            ';max-width:',
            [0, 600],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'eyy .',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 108],
            ';justify-content:center;line-height:1;width:100%}\n.',
            [1],
            'eyy .',
            [1],
            'btn wx-text{font-family:ktt-number}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/lhbRewardPay/lhbRewardPay.wxss:1:3479)',
        {
            path: './packageHelpSell/pages/lhbRewardPay/lhbRewardPay.wxss'
        }
    );
}
