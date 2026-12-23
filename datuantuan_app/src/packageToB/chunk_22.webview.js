$gwx7_XC_29 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_29 || [];
        function gz$gwx7_XC_29_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_29_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_29_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_29_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'gew']);
                Z([[7], [3, 'showCommisssionDetail']]);
                Z([3, 'gex']);
                Z([3, '帮卖佣金：通过帮我销售商品，赚取的商品佣金']);
                Z([3, '自提点佣金：通过我的自提点出货的团长，赚取的佣金']);
                Z([3, '推荐佣金：由小团长推荐新团长产生的帮卖佣金']);
                Z([3, '团长专属佣金：给特定帮卖团长设置的帮卖专属佣金']);
                Z([3, 'dd']);
                Z([3, 'gey']);
                Z([3, 'aia']);
                Z([3, 'gez']);
                Z([a, [[7], [3, 'commissionText']]]);
                Z([3, 'ge0']);
                Z([3, '￥']);
                Z([a, [[7], [3, 'actualCommission']]]);
                Z([[7], [3, 'showLookdetail']]);
                Z([3, 'navToDelivered']);
                Z([3, 'b9s']);
                Z([3, '查看详情']);
                Z([3, 'd']);
                Z([3, 'e0b']);
                Z([3, 'ge1']);
                Z([3, 'ge2']);
                Z([3, 'o_']);
                Z([a, z[13], [[7], [3, 'actualOrderHelpSellCommission']]]);
                Z([3, '帮卖佣金']);
                Z(z[22]);
                Z(z[23]);
                Z([a, z[13], [[7], [3, 'actualHelpSiteCommission']]]);
                Z([3, '自提点佣金']);
                Z(z[21]);
                Z(z[22]);
                Z(z[23]);
                Z([a, z[13], [[7], [3, 'recHelpSellCommission']]]);
                Z([3, '推荐佣金']);
                Z(z[22]);
                Z(z[23]);
                Z([a, z[13], [[7], [3, 'extraCommissionAmount']]]);
                Z([3, '团长专属佣金']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_29_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_29_1;
        }
        function gz$gwx7_XC_29_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_29_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_29_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_29_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'commissionList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'gfa']);
                Z([3, 'commission-content']);
                Z([3, 'e0b']);
                Z([[7], [3, 'commissionList']]);
                Z([3, 'userNo']);
                Z([3, 'dd']);
                Z([3, 'esr']);
                Z([3, '发放对象']);
                Z([3, 'c3q']);
                Z([3, 'dy']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickName']]]);
                Z([3, 'gfb']);
                Z([a, [3, '¥'], [[6], [[7], [3, 'item']], [3, 'totalCommission']]]);
                Z([3, 'gfg']);
                Z([3, 'gfh']);
                Z([3, 'gfi']);
                Z([3, '￥']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'copyFixedCommission']],
                    [1, 0]
                ]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'copyFixedCommission']],
                        [1, 0]
                    ]
                ]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'orderHelpSellCommission']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'c6q']);
                Z([3, ' 帮卖佣金 ']);
                Z(z[18]);
                Z(z[19]);
                Z([
                    a,
                    [3, ' ￥'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'helpSiteCommission']],
                        [1, '0']
                    ],
                    [3, ' ']
                ]);
                Z(z[24]);
                Z([3, ' 自提点佣金 ']);
                Z(z[18]);
                Z(z[19]);
                Z([
                    a,
                    z[28][1],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'recommendCommission']],
                        [1, '0']
                    ],
                    z[28][3]
                ]);
                Z(z[24]);
                Z([3, ' 推荐佣金 ']);
                Z(z[18]);
                Z(z[19]);
                Z([
                    a,
                    z[28][1],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'extraFixedCommission']],
                        [1, '0']
                    ],
                    z[28][3]
                ]);
                Z(z[24]);
                Z([3, ' 团长专属佣金 ']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'commissionList']], [3, 'length']],
                    [1, 5]
                ]);
                Z([3, 'gfd']);
                Z([3, 'loadMoreNumbers']);
                Z([3, 'gfe']);
                Z([a, [[7], [3, 'noMoreText']]]);
                Z([
                    [2, '!=='],
                    [[7], [3, 'noMoreText']],
                    [1, '没有更多了']
                ]);
                Z([3, 'gff']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_29_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_29_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_29 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_29 = true;
        var x = ['./packageToB/a/g/a.wxml', './packageToB/a/l/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_29_1();
            var oJ9C = _n('v');
            _rz(z, oJ9C, 'class', 0, e, s, gg);
            var fK9C = _v();
            _(oJ9C, fK9C);
            if (_oz(z, 1, e, s, gg)) {
                fK9C.wxVkey = 1;
                var cL9C = _n('v');
                _rz(z, cL9C, 'class', 2, e, s, gg);
                var hM9C = _n('v');
                var oN9C = _oz(z, 3, e, s, gg);
                _(hM9C, oN9C);
                _(cL9C, hM9C);
                var cO9C = _n('v');
                var oP9C = _oz(z, 4, e, s, gg);
                _(cO9C, oP9C);
                _(cL9C, cO9C);
                var lQ9C = _n('v');
                var aR9C = _oz(z, 5, e, s, gg);
                _(lQ9C, aR9C);
                _(cL9C, lQ9C);
                var tS9C = _n('v');
                var eT9C = _oz(z, 6, e, s, gg);
                _(tS9C, eT9C);
                _(cL9C, tS9C);
                _(fK9C, cL9C);
            }
            var bU9C = _n('v');
            _rz(z, bU9C, 'class', 7, e, s, gg);
            var oV9C = _n('v');
            _rz(z, oV9C, 'class', 8, e, s, gg);
            var oX9C = _n('v');
            _rz(z, oX9C, 'class', 9, e, s, gg);
            var fY9C = _n('text');
            _rz(z, fY9C, 'class', 10, e, s, gg);
            var cZ9C = _oz(z, 11, e, s, gg);
            _(fY9C, cZ9C);
            _(oX9C, fY9C);
            var h19C = _n('text');
            _rz(z, h19C, 'class', 12, e, s, gg);
            var o29C = _oz(z, 13, e, s, gg);
            _(h19C, o29C);
            var c39C = _n('text');
            var o49C = _oz(z, 14, e, s, gg);
            _(c39C, o49C);
            _(h19C, c39C);
            _(oX9C, h19C);
            _(oV9C, oX9C);
            var xW9C = _v();
            _(oV9C, xW9C);
            if (_oz(z, 15, e, s, gg)) {
                xW9C.wxVkey = 1;
                var l59C = _mz(z, 'v', ['catch:tap', 16, 'class', 1], [], e, s, gg);
                var a69C = _n('text');
                var t79C = _oz(z, 18, e, s, gg);
                _(a69C, t79C);
                _(l59C, a69C);
                var e89C = _n('v');
                _rz(z, e89C, 'class', 19, e, s, gg);
                _(l59C, e89C);
                _(xW9C, l59C);
            }
            xW9C.wxXCkey = 1;
            _(bU9C, oV9C);
            var b99C = _n('v');
            _rz(z, b99C, 'class', 20, e, s, gg);
            var o09C = _n('v');
            _rz(z, o09C, 'class', 21, e, s, gg);
            var xA0C = _n('v');
            _rz(z, xA0C, 'class', 22, e, s, gg);
            var oB0C = _n('text');
            _rz(z, oB0C, 'class', 23, e, s, gg);
            var fC0C = _oz(z, 24, e, s, gg);
            _(oB0C, fC0C);
            _(xA0C, oB0C);
            var cD0C = _n('text');
            var hE0C = _oz(z, 25, e, s, gg);
            _(cD0C, hE0C);
            _(xA0C, cD0C);
            _(o09C, xA0C);
            var oF0C = _n('v');
            _rz(z, oF0C, 'class', 26, e, s, gg);
            var cG0C = _n('text');
            _rz(z, cG0C, 'class', 27, e, s, gg);
            var oH0C = _oz(z, 28, e, s, gg);
            _(cG0C, oH0C);
            _(oF0C, cG0C);
            var lI0C = _n('text');
            var aJ0C = _oz(z, 29, e, s, gg);
            _(lI0C, aJ0C);
            _(oF0C, lI0C);
            _(o09C, oF0C);
            _(b99C, o09C);
            var tK0C = _n('v');
            _rz(z, tK0C, 'class', 30, e, s, gg);
            var eL0C = _n('v');
            _rz(z, eL0C, 'class', 31, e, s, gg);
            var bM0C = _n('text');
            _rz(z, bM0C, 'class', 32, e, s, gg);
            var oN0C = _oz(z, 33, e, s, gg);
            _(bM0C, oN0C);
            _(eL0C, bM0C);
            var xO0C = _n('text');
            var oP0C = _oz(z, 34, e, s, gg);
            _(xO0C, oP0C);
            _(eL0C, xO0C);
            _(tK0C, eL0C);
            var fQ0C = _n('v');
            _rz(z, fQ0C, 'class', 35, e, s, gg);
            var cR0C = _n('text');
            _rz(z, cR0C, 'class', 36, e, s, gg);
            var hS0C = _oz(z, 37, e, s, gg);
            _(cR0C, hS0C);
            _(fQ0C, cR0C);
            var oT0C = _n('text');
            var cU0C = _oz(z, 38, e, s, gg);
            _(oT0C, cU0C);
            _(fQ0C, oT0C);
            _(tK0C, fQ0C);
            _(b99C, tK0C);
            _(bU9C, b99C);
            _(oJ9C, bU9C);
            fK9C.wxXCkey = 1;
            _(r, oJ9C);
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
            var z = gz$gwx7_XC_29_2();
            var lW0C = _v();
            _(r, lW0C);
            if (_oz(z, 0, e, s, gg)) {
                lW0C.wxVkey = 1;
                var aX0C = _n('v');
                _rz(z, aX0C, 'class', 1, e, s, gg);
                var tY0C = _n('v');
                _rz(z, tY0C, 'class', 2, e, s, gg);
                var b10C = _n('v');
                _rz(z, b10C, 'class', 3, e, s, gg);
                var o20C = _v();
                _(b10C, o20C);
                var x30C = function (f50C, o40C, c60C, gg) {
                    var o80C = _n('v');
                    _rz(z, o80C, 'class', 6, f50C, o40C, gg);
                    var c90C = _n('v');
                    _rz(z, c90C, 'class', 7, f50C, o40C, gg);
                    var o00C = _oz(z, 8, f50C, o40C, gg);
                    _(c90C, o00C);
                    _(o80C, c90C);
                    var lAAD = _n('v');
                    _rz(z, lAAD, 'class', 9, f50C, o40C, gg);
                    var aBAD = _n('v');
                    _rz(z, aBAD, 'class', 10, f50C, o40C, gg);
                    var tCAD = _mz(z, 'g', ['externalClass', 11, 'src', 1], [], f50C, o40C, gg);
                    _(aBAD, tCAD);
                    var eDAD = _n('v');
                    _rz(z, eDAD, 'class', 13, f50C, o40C, gg);
                    var bEAD = _oz(z, 14, f50C, o40C, gg);
                    _(eDAD, bEAD);
                    _(aBAD, eDAD);
                    _(lAAD, aBAD);
                    var oFAD = _n('text');
                    _rz(z, oFAD, 'class', 15, f50C, o40C, gg);
                    var xGAD = _oz(z, 16, f50C, o40C, gg);
                    _(oFAD, xGAD);
                    _(lAAD, oFAD);
                    _(o80C, lAAD);
                    var oHAD = _n('v');
                    _rz(z, oHAD, 'class', 17, f50C, o40C, gg);
                    var fIAD = _n('v');
                    _rz(z, fIAD, 'class', 18, f50C, o40C, gg);
                    var cJAD = _n('v');
                    _rz(z, cJAD, 'class', 19, f50C, o40C, gg);
                    var oLAD = _n('text');
                    var cMAD = _oz(z, 20, f50C, o40C, gg);
                    _(oLAD, cMAD);
                    _(cJAD, oLAD);
                    var hKAD = _v();
                    _(cJAD, hKAD);
                    if (_oz(z, 21, f50C, o40C, gg)) {
                        hKAD.wxVkey = 1;
                        var oNAD = _n('text');
                        var lOAD = _oz(z, 22, f50C, o40C, gg);
                        _(oNAD, lOAD);
                        _(hKAD, oNAD);
                    } else {
                        hKAD.wxVkey = 2;
                        var aPAD = _n('text');
                        var tQAD = _oz(z, 23, f50C, o40C, gg);
                        _(aPAD, tQAD);
                        _(hKAD, aPAD);
                    }
                    hKAD.wxXCkey = 1;
                    _(fIAD, cJAD);
                    var eRAD = _n('v');
                    _rz(z, eRAD, 'class', 24, f50C, o40C, gg);
                    var bSAD = _oz(z, 25, f50C, o40C, gg);
                    _(eRAD, bSAD);
                    _(fIAD, eRAD);
                    _(oHAD, fIAD);
                    var oTAD = _n('v');
                    _rz(z, oTAD, 'class', 26, f50C, o40C, gg);
                    var xUAD = _n('v');
                    _rz(z, xUAD, 'class', 27, f50C, o40C, gg);
                    var oVAD = _oz(z, 28, f50C, o40C, gg);
                    _(xUAD, oVAD);
                    _(oTAD, xUAD);
                    var fWAD = _n('v');
                    _rz(z, fWAD, 'class', 29, f50C, o40C, gg);
                    var cXAD = _oz(z, 30, f50C, o40C, gg);
                    _(fWAD, cXAD);
                    _(oTAD, fWAD);
                    _(oHAD, oTAD);
                    var hYAD = _n('v');
                    _rz(z, hYAD, 'class', 31, f50C, o40C, gg);
                    var oZAD = _n('v');
                    _rz(z, oZAD, 'class', 32, f50C, o40C, gg);
                    var c1AD = _oz(z, 33, f50C, o40C, gg);
                    _(oZAD, c1AD);
                    _(hYAD, oZAD);
                    var o2AD = _n('v');
                    _rz(z, o2AD, 'class', 34, f50C, o40C, gg);
                    var l3AD = _oz(z, 35, f50C, o40C, gg);
                    _(o2AD, l3AD);
                    _(hYAD, o2AD);
                    _(oHAD, hYAD);
                    var a4AD = _n('v');
                    _rz(z, a4AD, 'class', 36, f50C, o40C, gg);
                    var t5AD = _n('v');
                    _rz(z, t5AD, 'class', 37, f50C, o40C, gg);
                    var e6AD = _oz(z, 38, f50C, o40C, gg);
                    _(t5AD, e6AD);
                    _(a4AD, t5AD);
                    var b7AD = _n('v');
                    _rz(z, b7AD, 'class', 39, f50C, o40C, gg);
                    var o8AD = _oz(z, 40, f50C, o40C, gg);
                    _(b7AD, o8AD);
                    _(a4AD, b7AD);
                    _(oHAD, a4AD);
                    _(o80C, oHAD);
                    _(c60C, o80C);
                    return c60C;
                };
                o20C.wxXCkey = 4;
                _2z(z, 4, x30C, e, s, gg, o20C, 'item', 'index', 'userNo');
                _(tY0C, b10C);
                var eZ0C = _v();
                _(tY0C, eZ0C);
                if (_oz(z, 41, e, s, gg)) {
                    eZ0C.wxVkey = 1;
                    var x9AD = _n('v');
                    _rz(z, x9AD, 'class', 42, e, s, gg);
                    var fABD = _mz(z, 'v', ['bindtap', 43, 'class', 1], [], e, s, gg);
                    var cBBD = _oz(z, 45, e, s, gg);
                    _(fABD, cBBD);
                    _(x9AD, fABD);
                    var o0AD = _v();
                    _(x9AD, o0AD);
                    if (_oz(z, 46, e, s, gg)) {
                        o0AD.wxVkey = 1;
                        var hCBD = _n('v');
                        _rz(z, hCBD, 'class', 47, e, s, gg);
                        _(o0AD, hCBD);
                    }
                    o0AD.wxXCkey = 1;
                    _(eZ0C, x9AD);
                }
                eZ0C.wxXCkey = 1;
                _(aX0C, tY0C);
                _(lW0C, aX0C);
            }
            lW0C.wxXCkey = 1;
            lW0C.wxXCkey = 3;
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
                g = '$gwx7_XC_29';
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
    $gwx7_XC_29();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/a/g/a.wxml'] = [$gwx7_XC_29, './packageToB/a/g/a.wxml'];
} else {
    __wxAppCode__['packageToB/a/g/a.wxml'] = $gwx7_XC_29('./packageToB/a/g/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/a/l/a.wxml'] = [$gwx7_XC_29, './packageToB/a/l/a.wxml'];
} else {
    __wxAppCode__['packageToB/a/l/a.wxml'] = $gwx7_XC_29('./packageToB/a/l/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/a/g/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gew{padding:0}\n.',
            [1],
            'gew .',
            [1],
            'gex{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-bottom:',
            [0, 24],
            ';padding:',
            [0, 32],
            '}\n.',
            [1],
            'gew .',
            [1],
            'dd,.',
            [1],
            'gew .',
            [1],
            'gex{background:#fff}\n.',
            [1],
            'gew .',
            [1],
            'gey{height:',
            [0, 112],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'gew .',
            [1],
            'gey,.',
            [1],
            'gew .',
            [1],
            'gey .',
            [1],
            'aia{align-items:center;display:flex}\n.',
            [1],
            'gew .',
            [1],
            'gey .',
            [1],
            'gez{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'gew .',
            [1],
            'gey .',
            [1],
            'ge0{color:#ff6722;font-size:',
            [0, 36],
            ';font-weight:700;line-height:',
            [0, 48],
            ';margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'gew .',
            [1],
            'gey .',
            [1],
            'ge0 wx-text{font-family:ktt-number;font-size:',
            [0, 48],
            '}\n.',
            [1],
            'gew .',
            [1],
            'gey .',
            [1],
            'b9s{align-items:center;display:flex}\n.',
            [1],
            'gew .',
            [1],
            'gey .',
            [1],
            'b9s wx-text{color:#9c9c9c;font-size:',
            [0, 28],
            ';font-weight:400;line-height:',
            [0, 28],
            '}\n.',
            [1],
            'gew .',
            [1],
            'gey .',
            [1],
            'b9s .',
            [1],
            'd{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 24],
            ';margin-left:',
            [0, 12],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'gew .',
            [1],
            'e0b .',
            [1],
            'ge1{border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'gew .',
            [1],
            'e0b .',
            [1],
            'ge1,.',
            [1],
            'gew .',
            [1],
            'e0b .',
            [1],
            'ge2{align-items:center;display:flex}\n.',
            [1],
            'gew .',
            [1],
            'e0b .',
            [1],
            'ge2{flex:0 0 50%;flex-direction:column;justify-content:center;padding:',
            [0, 32],
            ' 0}\n.',
            [1],
            'gew .',
            [1],
            'e0b .',
            [1],
            'ge2 wx-text{color:#151516;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'gew .',
            [1],
            'e0b .',
            [1],
            'ge2 .',
            [1],
            'o_{font-weight:500;line-height:',
            [0, 40],
            ';margin-bottom:',
            [0, 8],
            '}\n.',
            [1],
            'gew .',
            [1],
            'e0b .',
            [1],
            'ge2:nth-of-type(1){border-right:1px solid rgba(0,0,0,.03)}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/a/g/a.wxss:1:1035)',
        {
            path: './packageToB/a/g/a.wxss'
        }
    );
    __wxAppCode__['packageToB/a/l/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gfa{background:#fff;padding:',
            [0, 32],
            ' 0}\n.',
            [1],
            'gfa .',
            [1],
            'e0b .',
            [1],
            'dd{background-color:#f7f7f7;border-radius:',
            [0, 8],
            ';margin:',
            [0, 24],
            ' auto 0;padding:',
            [0, 24],
            ' 0;width:',
            [0, 686],
            '}\n.',
            [1],
            'gfa .',
            [1],
            'e0b .',
            [1],
            'dd:first-child{margin-top:0}\n.',
            [1],
            'gfa .',
            [1],
            'e0b .',
            [1],
            'dd .',
            [1],
            'esr{color:#151516;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';padding-left:',
            [0, 24],
            '}\n.',
            [1],
            'gfa .',
            [1],
            'e0b .',
            [1],
            'dd .',
            [1],
            'c3q{display:flex;justify-content:space-between;margin-top:',
            [0, 24],
            ';padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'gfa .',
            [1],
            'e0b .',
            [1],
            'dd .',
            [1],
            'c3q .',
            [1],
            'dy{align-items:center;display:flex}\n.',
            [1],
            'gfa .',
            [1],
            'e0b .',
            [1],
            'dd .',
            [1],
            'c3q .',
            [1],
            'dy .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:',
            [0, 56],
            ';margin-right:',
            [0, 16],
            ';width:',
            [0, 56],
            '}\n.',
            [1],
            'gfa .',
            [1],
            'e0b .',
            [1],
            'dd .',
            [1],
            'c3q .',
            [1],
            'dy .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 28],
            ';height:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';max-width:',
            [0, 300],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'gfa .',
            [1],
            'e0b .',
            [1],
            'dd .',
            [1],
            'c3q .',
            [1],
            'gfb{color:#ff6722;font-size:',
            [0, 28],
            ';font-weight:400;line-height:',
            [0, 28],
            '}\n.',
            [1],
            'gfa .',
            [1],
            'gfd{align-items:center;background:#fff;display:flex;flex-direction:row;height:',
            [0, 76],
            ';justify-content:center}\n.',
            [1],
            'gfa .',
            [1],
            'gfd .',
            [1],
            'gfe{color:#9c9c9c;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-right:',
            [0, 4],
            '}\n.',
            [1],
            'gfa .',
            [1],
            'gfd .',
            [1],
            'gff{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/2abd.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 26],
            ';width:',
            [0, 26],
            '}\n.',
            [1],
            'gfg{border-top:1px solid rgba(0,0,0,.03);margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'gfg,.',
            [1],
            'gfg .',
            [1],
            'gfh{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'gfg .',
            [1],
            'gfh{flex-direction:column;padding:',
            [0, 32],
            ' 0;width:',
            [0, 170],
            '}\n.',
            [1],
            'gfg .',
            [1],
            'gfi{color:#151516;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-bottom:',
            [0, 12],
            '}\n.',
            [1],
            'gfg .',
            [1],
            'c6q{color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            '}\n'
        ],
        undefined,
        {
            path: './packageToB/a/l/a.wxss'
        }
    );
}
