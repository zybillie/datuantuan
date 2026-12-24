$gwx14_XC_45 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_45 || [];
        function gz$gwx14_XC_45_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_45_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_45_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_45_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'show']],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'activityFeedList']], [3, 'length']],
                        [[7], [3, 'showEmptyList']]
                    ]
                ]);
                Z([3, 'hot-feeds external-class']);
                Z([[7], [3, 'customHotFeedsHeader']]);
                Z([3, 'header']);
                Z([[7], [3, 'inAllFollowerGray']]);
                Z([3, 'abx']);
                Z([3, 'abu']);
                Z([3, 'abv']);
                Z([3, 'abw']);
                Z([3, '团长更多好货']);
                Z([[6], [[7], [3, 'activityFeedList']], [3, 'length']]);
                Z([3, 'loadHotFeeds']);
                Z([[7], [3, 'hasMoreHotFeeds']]);
                Z([[7], [3, 'isLoadingHotFeeds']]);
                Z([3, 'transparent']);
                Z([3, '没有更多团购了']);
                Z([1, 250]);
                Z([3, 'hotFeedsActivity']);
                Z([[7], [3, 'activityFeedList']]);
                Z([3, 'index']);
                Z([3, 'navToGroupDetail']);
                Z([3, 'aby']);
                Z([[7], [3, 'index']]);
                Z([3, 'fb']);
                Z([[6], [[7], [3, 'hotFeedsActivity']], [3, 'activityNo']]);
                Z([3, 'abz']);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'hotFeedsActivity']], [3, 'subActivityType']],
                        [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'LOTTERY']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'hotFeedsActivity']], [3, 'subActivityType']],
                        [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'SIGN_UP']]
                    ]
                ]);
                Z([
                    a,
                    [3, 'ab0 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'hotFeedsActivity']], [3, 'subActivityType']],
                            [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'LOTTERY']]
                        ],
                        [1, 'ab1'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'hotFeedsActivity']], [3, 'subActivityType']],
                            [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'LOTTERY']]
                        ],
                        [1, '抽奖'],
                        [1, '报名']
                    ]
                ]);
                Z([a, [3, ' '], [[6], [[7], [3, 'hotFeedsActivity']], [3, 'activityTitle']], [3, ' ']]);
                Z([3, 'ab2']);
                Z([3, 'ab3']);
                Z([3, '¥']);
                Z([3, 'ab4']);
                Z([a, [[6], [[7], [3, 'hotFeedsActivity']], [3, 'goodsPriceRange']]]);
                Z([3, 'ab5']);
                Z([a, [[6], [[7], [3, 'hotFeedsActivity']], [3, 'participateCount']], [3, '次跟团']]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'hotFeedsActivity']], [3, 'discountInfoList']], [3, 'length']],
                    [[6], [[7], [3, 'hotFeedsActivity']], [3, 'redPacketGroup']]
                ]);
                Z([3, 'ab6']);
                Z([3, 'j0']);
                Z([[6], [[7], [3, 'hotFeedsActivity']], [3, 'redPacketGroup']]);
                Z([3, 'ab7']);
                Z([3, 'coupon']);
                Z([[6], [[7], [3, 'hotFeedsActivity']], [3, 'discountInfoList']]);
                Z(z[19]);
                Z([
                    a,
                    [3, 'dd '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'coupon']], [3, 'isFirstRedPacket']],
                        [1, 'ab8'],
                        [1, '']
                    ]
                ]);
                Z([a, z[29][1], [[6], [[7], [3, 'coupon']], [3, 'discountDesc']], z[29][1]]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'hotFeedsActivity']], [3, 'goodsPicList']],
                    [[6], [[6], [[7], [3, 'hotFeedsActivity']], [3, 'goodsPicList']], [3, 'length']]
                ]);
                Z([3, 'ab9']);
                Z([[6], [[7], [3, 'hotFeedsActivity']], [3, 'goodsPicList']]);
                Z(z[19]);
                Z([3, 'ab_']);
                Z([3, 'ab-']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'picUrl']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'img']], [3, 'type']],
                        [[6], [[7], [3, 'feedsImgDisplayType']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[7], [3, 'img']], [3, 'picUrl']]
                ]);
                Z([3, 'aca']);
                Z([[7], [3, 'showEmptyList']]);
                Z([3, 'acb']);
                Z([3, 'acc']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_45_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_45_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_45 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_45 = true;
        var x = ['./packageToC/$/c4.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_45_1();
            var e8ZE = _v();
            _(r, e8ZE);
            if (_oz(z, 0, e, s, gg)) {
                e8ZE.wxVkey = 1;
                var b9ZE = _n('v');
                _rz(z, b9ZE, 'class', 1, e, s, gg);
                var o0ZE = _v();
                _(b9ZE, o0ZE);
                if (_oz(z, 2, e, s, gg)) {
                    o0ZE.wxVkey = 1;
                    var oB1E = _n('slot');
                    _rz(z, oB1E, 'name', 3, e, s, gg);
                    _(o0ZE, oB1E);
                } else if (_oz(z, 4, e, s, gg)) {
                    o0ZE.wxVkey = 2;
                    var fC1E = _n('v');
                    _rz(z, fC1E, 'class', 5, e, s, gg);
                    _(o0ZE, fC1E);
                } else {
                    o0ZE.wxVkey = 3;
                    var cD1E = _n('v');
                    _rz(z, cD1E, 'class', 6, e, s, gg);
                    var hE1E = _n('v');
                    _rz(z, hE1E, 'class', 7, e, s, gg);
                    _(cD1E, hE1E);
                    var oF1E = _n('v');
                    _rz(z, oF1E, 'class', 8, e, s, gg);
                    var cG1E = _oz(z, 9, e, s, gg);
                    _(oF1E, cG1E);
                    _(cD1E, oF1E);
                    _(o0ZE, cD1E);
                }
                var xA1E = _v();
                _(b9ZE, xA1E);
                if (_oz(z, 10, e, s, gg)) {
                    xA1E.wxVkey = 1;
                    var oH1E = _mz(z, 's', ['bind:loadMore', 11, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                    var lI1E = _v();
                    _(oH1E, lI1E);
                    var aJ1E = function (eL1E, tK1E, bM1E, gg) {
                        var xO1E = _mz(z, 'v', ['bindtap', 20, 'class', 1, 'data-index', 2], [], eL1E, tK1E, gg);
                        var oP1E = _mz(z, 'e', ['bind:onImpr', 23, 'data-activity-no', 1], [], eL1E, tK1E, gg);
                        var hS1E = _n('v');
                        _rz(z, hS1E, 'class', 25, eL1E, tK1E, gg);
                        var oT1E = _v();
                        _(hS1E, oT1E);
                        if (_oz(z, 26, eL1E, tK1E, gg)) {
                            oT1E.wxVkey = 1;
                            var cU1E = _n('text');
                            _rz(z, cU1E, 'class', 27, eL1E, tK1E, gg);
                            var oV1E = _oz(z, 28, eL1E, tK1E, gg);
                            _(cU1E, oV1E);
                            _(oT1E, cU1E);
                        }
                        var lW1E = _oz(z, 29, eL1E, tK1E, gg);
                        _(hS1E, lW1E);
                        oT1E.wxXCkey = 1;
                        _(oP1E, hS1E);
                        var aX1E = _n('v');
                        _rz(z, aX1E, 'class', 30, eL1E, tK1E, gg);
                        var tY1E = _n('v');
                        var eZ1E = _n('text');
                        _rz(z, eZ1E, 'class', 31, eL1E, tK1E, gg);
                        var b11E = _oz(z, 32, eL1E, tK1E, gg);
                        _(eZ1E, b11E);
                        _(tY1E, eZ1E);
                        var o21E = _n('text');
                        _rz(z, o21E, 'class', 33, eL1E, tK1E, gg);
                        var x31E = _oz(z, 34, eL1E, tK1E, gg);
                        _(o21E, x31E);
                        _(tY1E, o21E);
                        _(aX1E, tY1E);
                        var o41E = _n('v');
                        _rz(z, o41E, 'class', 35, eL1E, tK1E, gg);
                        var f51E = _oz(z, 36, eL1E, tK1E, gg);
                        _(o41E, f51E);
                        _(aX1E, o41E);
                        _(oP1E, aX1E);
                        var fQ1E = _v();
                        _(oP1E, fQ1E);
                        if (_oz(z, 37, eL1E, tK1E, gg)) {
                            fQ1E.wxVkey = 1;
                            var c61E = _n('v');
                            _rz(z, c61E, 'class', 38, eL1E, tK1E, gg);
                            var h71E = _n('v');
                            _rz(z, h71E, 'class', 39, eL1E, tK1E, gg);
                            var o81E = _v();
                            _(h71E, o81E);
                            if (_oz(z, 40, eL1E, tK1E, gg)) {
                                o81E.wxVkey = 1;
                                var c91E = _n('v');
                                _rz(z, c91E, 'class', 41, eL1E, tK1E, gg);
                                _(o81E, c91E);
                            }
                            var o01E = _v();
                            _(h71E, o01E);
                            var lA2E = function (tC2E, aB2E, eD2E, gg) {
                                var oF2E = _n('v');
                                _rz(z, oF2E, 'class', 45, tC2E, aB2E, gg);
                                var xG2E = _oz(z, 46, tC2E, aB2E, gg);
                                _(oF2E, xG2E);
                                _(eD2E, oF2E);
                                return eD2E;
                            };
                            o01E.wxXCkey = 2;
                            _2z(z, 43, lA2E, eL1E, tK1E, gg, o01E, 'coupon', 'index', 'index');
                            o81E.wxXCkey = 1;
                            _(c61E, h71E);
                            _(fQ1E, c61E);
                        }
                        var cR1E = _v();
                        _(oP1E, cR1E);
                        if (_oz(z, 47, eL1E, tK1E, gg)) {
                            cR1E.wxVkey = 1;
                            var oH2E = _n('v');
                            _rz(z, oH2E, 'class', 48, eL1E, tK1E, gg);
                            var fI2E = _v();
                            _(oH2E, fI2E);
                            var cJ2E = function (oL2E, hK2E, cM2E, gg) {
                                var lO2E = _n('v');
                                _rz(z, lO2E, 'class', 51, oL2E, hK2E, gg);
                                var tQ2E = _mz(z, 'j', ['externalClass', 52, 'mode', 1, 'src', 2], [], oL2E, hK2E, gg);
                                _(lO2E, tQ2E);
                                var aP2E = _v();
                                _(lO2E, aP2E);
                                if (_oz(z, 55, oL2E, hK2E, gg)) {
                                    aP2E.wxVkey = 1;
                                    var eR2E = _n('v');
                                    _rz(z, eR2E, 'class', 56, oL2E, hK2E, gg);
                                    _(aP2E, eR2E);
                                }
                                aP2E.wxXCkey = 1;
                                _(cM2E, lO2E);
                                return cM2E;
                            };
                            fI2E.wxXCkey = 4;
                            _2z(z, 49, cJ2E, eL1E, tK1E, gg, fI2E, 'item', 'index', 'index');
                            _(cR1E, oH2E);
                        }
                        fQ1E.wxXCkey = 1;
                        cR1E.wxXCkey = 1;
                        cR1E.wxXCkey = 3;
                        _(xO1E, oP1E);
                        _(bM1E, xO1E);
                        return bM1E;
                    };
                    lI1E.wxXCkey = 4;
                    _2z(z, 18, aJ1E, e, s, gg, lI1E, 'hotFeedsActivity', 'index', 'index');
                    _(xA1E, oH1E);
                } else if (_oz(z, 57, e, s, gg)) {
                    xA1E.wxVkey = 2;
                    var bS2E = _n('v');
                    _rz(z, bS2E, 'class', 58, e, s, gg);
                    var oT2E = _n('v');
                    _rz(z, oT2E, 'class', 59, e, s, gg);
                    _(bS2E, oT2E);
                    _(xA1E, bS2E);
                }
                o0ZE.wxXCkey = 1;
                xA1E.wxXCkey = 1;
                xA1E.wxXCkey = 3;
                _(e8ZE, b9ZE);
            }
            e8ZE.wxXCkey = 1;
            e8ZE.wxXCkey = 3;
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
                g = '$gwx14_XC_45';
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
    $gwx14_XC_45();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/c4.wxml'] = [$gwx14_XC_45, './packageToC/$/c4.wxml'];
} else {
    __wxAppCode__['packageToC/$/c4.wxml'] = $gwx14_XC_45('./packageToC/$/c4.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/$/c4.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'abu{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 96],
            ';justify-content:center}\n.',
            [1],
            'abu .',
            [1],
            'abv{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/2e47.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 40],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'abu .',
            [1],
            'abw{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 32],
            '}\n.',
            [1],
            'abx{background:#fff;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c944.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 114],
            ';position:relative;width:100%;width:',
            [0, 750],
            '}\n.',
            [1],
            'aby:not(:first-child){margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'aby{background-color:#fff;padding:',
            [0, 32],
            '}\n.',
            [1],
            'abz{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#151516;display:-webkit-box;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 44],
            ';overflow:hidden;text-overflow:ellipsis;white-space:normal;word-break:break-all}\n.',
            [1],
            'abz .',
            [1],
            'ab0{background-color:#07c160;border-radius:',
            [0, 4],
            ';color:#fff;display:inline-block;font-size:',
            [0, 24],
            ';font-weight:400;line-height:',
            [0, 32],
            ';margin-right:',
            [0, 8],
            ';padding:0 ',
            [0, 8],
            ';position:relative;top:',
            [0, -6],
            ';vertical-align:bottom}\n.',
            [1],
            'abz .',
            [1],
            'ab0.',
            [1],
            'ab1{background:linear-gradient(135deg,#ffbb02,#ff8716)}\n.',
            [1],
            'ab2{align-items:center;display:flex;justify-content:space-between;padding:',
            [0, 16],
            ' 0 0}\n.',
            [1],
            'ab2 .',
            [1],
            'ab3{font-size:',
            [0, 28],
            ';font-weight:700;padding-right:',
            [0, 4],
            '}\n.',
            [1],
            'ab2 .',
            [1],
            'ab3,.',
            [1],
            'ab2 .',
            [1],
            'ab4{color:#ff6722;line-height:1}\n.',
            [1],
            'ab2 .',
            [1],
            'ab4{font-family:ktt-number;font-size:',
            [0, 40],
            '}\n.',
            [1],
            'ab2 .',
            [1],
            'ab5{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:1;padding-bottom:',
            [0, 4],
            ';text-align:right}\n.',
            [1],
            'ab6{display:flex;margin-bottom:',
            [0, -8],
            ';padding:',
            [0, 16],
            ' 0 0;position:relative}\n.',
            [1],
            'ab6 .',
            [1],
            'ab7{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/81ab.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;border-radius:',
            [0, 4],
            ';height:',
            [0, 34],
            ';margin:0 ',
            [0, 8],
            ' ',
            [0, 8],
            ' 0;width:',
            [0, 124],
            '}\n.',
            [1],
            'ab6 .',
            [1],
            'j0{flex-wrap:wrap}\n.',
            [1],
            'ab6 .',
            [1],
            'j0,.',
            [1],
            'ab6 .',
            [1],
            'j0 .',
            [1],
            'dd{align-items:center;display:flex}\n.',
            [1],
            'ab6 .',
            [1],
            'j0 .',
            [1],
            'dd{border:1px solid rgba(255,103,34,.4);border-radius:',
            [0, 4],
            ';box-sizing:border-box;color:#ff6722;font-size:',
            [0, 22],
            ';height:',
            [0, 34],
            ';justify-content:center;line-height:1;margin:0 ',
            [0, 8],
            ' ',
            [0, 8],
            ' 0;padding:0 ',
            [0, 8],
            '}\n.',
            [1],
            'ab6 .',
            [1],
            'j0 .',
            [1],
            'ab8{background:#ff6722;color:#fff}\n.',
            [1],
            'ab9{-webkit-column-gap:',
            [0, 8],
            ';column-gap:',
            [0, 8],
            ';display:grid;grid-template-columns:repeat(3,1fr);padding:',
            [0, 16],
            ' 0 0}\n.',
            [1],
            'ab_{border-radius:',
            [0, 8],
            ';overflow:hidden;padding-bottom:100%;position:relative}\n.',
            [1],
            'ab_::after{background:rgba(0,0,0,.03);content:"";pointer-events:none}\n.',
            [1],
            'ab_ .',
            [1],
            'ab-,.',
            [1],
            'ab_::after{height:100%;left:0;position:absolute;top:0;width:100%}\n.',
            [1],
            'ab_ .',
            [1],
            'ab-{bottom:0;display:block;right:0}\n.',
            [1],
            'ab_ .',
            [1],
            'aca{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/59db.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 62],
            ';left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:',
            [0, 62],
            '}\n.',
            [1],
            'acb{align-items:center;background-color:#fff;display:flex;flex-direction:column;position:relative}\n.',
            [1],
            'acb .',
            [1],
            'acc{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4dfa.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 284],
            ';margin-bottom:',
            [0, 400],
            ';margin-top:',
            [0, 126],
            ';width:',
            [0, 260],
            '}\n'
        ],
        undefined,
        {
            path: './packageToC/$/c4.wxss'
        }
    );
}
