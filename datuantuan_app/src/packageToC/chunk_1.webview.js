$gwx14_XC_1 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_1 || [];
        function gz$gwx14_XC_1_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[8], 'activity_no', [[6], [[7], [3, 'item']], [3, 'activityNo']]]);
                Z([[7], [3, 'log']]);
                Z([3, 'no']);
                Z([3, 'te']);
                Z([3, 'gk']);
                Z([3, 'tf']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsUrl']]);
                Z([3, 'tg']);
                Z([3, 'bpo']);
                Z([3, 't']);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'title']], [3, ' ']]);
                Z([3, 'th']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'tagList']], [3, 'length']]);
                Z([[6], [[7], [3, 'item']], [3, 'tagList']]);
                Z([3, 'goods']);
                Z([3, 'bottom-part']);
                Z([3, 'ti']);
                Z([3, 'tj']);
                Z(z[6]);
                Z([[6], [[7], [3, 'item']], [3, 'ownerAvatar']]);
                Z([3, 'tk']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'ownerNickName']]]);
                Z([3, 'tl']);
                Z([3, 'tm']);
                Z([3, 'tn']);
                Z([3, '¥']);
                Z([3, 'ep']);
                Z([
                    a,
                    [[6], [[7], [3, 'item']], [3, 'goodsMinPrice']],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[6], [[7], [3, 'item']], [3, 'goodsMaxPrice']],
                            [
                                [2, '!=='],
                                [[6], [[7], [3, 'item']], [3, 'goodsMinPrice']],
                                [[6], [[7], [3, 'item']], [3, 'goodsMaxPrice']]
                            ]
                        ],
                        [
                            [2, '+'],
                            [1, '-'],
                            [[6], [[7], [3, 'item']], [3, 'goodsMaxPrice']]
                        ],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'participateCount']]);
                Z([3, 'to']);
                Z([a, [3, '已团'], [[6], [[7], [3, 'item']], [3, 'participateCount']]]);
                Z([3, 'np']);
                Z([3, 'btn']);
                Z([3, '跟团']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1;
        }
        function gz$gwx14_XC_1_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'observer-line']);
                Z([
                    a,
                    [3, 'bts '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isFixedSticky']],
                        [1, 'btu'],
                        [1, 'btt']
                    ],
                    [3, ' external-class']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isFixedSticky']],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [1, 'top:'],
                            [[7], [3, 'navBarHeight']]
                        ],
                        [1, 'px;']
                    ],
                    [1, '']
                ]);
                Z([3, 'item']);
                Z([[7], [3, 'tabs']]);
                Z([3, 'index']);
                Z([3, 'onTap']);
                Z([
                    a,
                    [3, 'tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'activeTab']],
                            [[6], [[7], [3, 'item']], [3, 'tabKey']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'log']]);
                Z([[6], [[7], [3, 'item']], [3, 'tabKey']]);
                Z(z[8]);
                Z([3, 'a0o']);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'tabName']], [3, ' ']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeTab']],
                    [[6], [[7], [3, 'item']], [3, 'tabKey']]
                ]);
                Z([3, 'btv']);
                Z([[7], [3, 'isFixedSticky']]);
                Z([3, 'v4']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_2);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_2;
        }
        function gz$gwx14_XC_1_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([1, false]);
                Z(z[1]);
                Z([3, '本周好物推荐']);
                Z([3, 'gk']);
                Z([3, 'ccq']);
                Z([[7], [3, 'activeTab']]);
                Z([3, 'onTabChange']);
                Z([[7], [3, 'TABS']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'hasMore']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'loading']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'feedsList']], [3, 'length']]
                    ]
                ]);
                Z([3, '暂无团购']);
                Z([3, 'onLoadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '#fff']);
                Z([3, 'item']);
                Z([[7], [3, 'feedsList']]);
                Z([3, 'index']);
                Z([3, '9961498']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([3, '9964568']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_3);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_1 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_1 = true;
        var x = ['./packageToC/$/b5.wxml', './packageToC/$/mi.wxml', './packageToC/pages/weeklyRecommend/weeklyRecommend.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_1_1();
            var aDP = _mz(z, 'e', ['useNew', -1, 'extParams', 0, 'log', 1], [], e, s, gg);
            var tEP = _mz(z, 'v', ['bind:tap', 2, 'class', 1], [], e, s, gg);
            var eFP = _n('v');
            _rz(z, eFP, 'class', 4, e, s, gg);
            var bGP = _mz(z, 'g', ['externalClass', 5, 'mode', 1, 'src', 2], [], e, s, gg);
            _(eFP, bGP);
            var oHP = _n('v');
            _rz(z, oHP, 'class', 8, e, s, gg);
            var xIP = _n('v');
            _rz(z, xIP, 'class', 9, e, s, gg);
            var oJP = _n('v');
            _rz(z, oJP, 'class', 10, e, s, gg);
            var fKP = _oz(z, 11, e, s, gg);
            _(oJP, fKP);
            _(xIP, oJP);
            var cLP = _n('v');
            _rz(z, cLP, 'class', 12, e, s, gg);
            var hMP = _v();
            _(cLP, hMP);
            if (_oz(z, 13, e, s, gg)) {
                hMP.wxVkey = 1;
                var oNP = _mz(z, 'bt', ['tagList', 14, 'tagScene', 1], [], e, s, gg);
                _(hMP, oNP);
            }
            hMP.wxXCkey = 1;
            hMP.wxXCkey = 3;
            _(xIP, cLP);
            _(oHP, xIP);
            var cOP = _n('v');
            _rz(z, cOP, 'class', 16, e, s, gg);
            var oPP = _n('v');
            _rz(z, oPP, 'class', 17, e, s, gg);
            var lQP = _mz(z, 'g', ['externalClass', 18, 'mode', 1, 'src', 2], [], e, s, gg);
            _(oPP, lQP);
            var aRP = _n('v');
            _rz(z, aRP, 'class', 21, e, s, gg);
            var tSP = _oz(z, 22, e, s, gg);
            _(aRP, tSP);
            _(oPP, aRP);
            _(cOP, oPP);
            var eTP = _n('v');
            _rz(z, eTP, 'class', 23, e, s, gg);
            var bUP = _n('v');
            _rz(z, bUP, 'class', 24, e, s, gg);
            var xWP = _n('v');
            _rz(z, xWP, 'class', 25, e, s, gg);
            var oXP = _oz(z, 26, e, s, gg);
            _(xWP, oXP);
            _(bUP, xWP);
            var fYP = _n('v');
            _rz(z, fYP, 'class', 27, e, s, gg);
            var cZP = _oz(z, 28, e, s, gg);
            _(fYP, cZP);
            _(bUP, fYP);
            var oVP = _v();
            _(bUP, oVP);
            if (_oz(z, 29, e, s, gg)) {
                oVP.wxVkey = 1;
                var h1P = _n('v');
                _rz(z, h1P, 'class', 30, e, s, gg);
                var o2P = _oz(z, 31, e, s, gg);
                _(h1P, o2P);
                _(oVP, h1P);
            }
            oVP.wxXCkey = 1;
            _(eTP, bUP);
            var c3P = _mz(z, 'v', ['bind:tap', 32, 'class', 1], [], e, s, gg);
            var o4P = _oz(z, 34, e, s, gg);
            _(c3P, o4P);
            _(eTP, c3P);
            _(cOP, eTP);
            _(oHP, cOP);
            _(eFP, oHP);
            _(tEP, eFP);
            _(aDP, tEP);
            _(r, aDP);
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
            var z = gz$gwx14_XC_1_2();
            var t7P = _n('v');
            _rz(z, t7P, 'class', 0, e, s, gg);
            _(r, t7P);
            var e8P = _mz(z, 'v', ['class', 1, 'style', 1], [], e, s, gg);
            var b9P = _v();
            _(e8P, b9P);
            var o0P = function (oBQ, xAQ, fCQ, gg) {
                var hEQ = _mz(z, 'v', ['bind:tap', 6, 'class', 1, 'data-log', 2, 'data-tab-key', 3], [], oBQ, xAQ, gg);
                var oFQ = _mz(z, 'e', ['useNew', -1, 'log', 10], [], oBQ, xAQ, gg);
                var cGQ = _n('v');
                _rz(z, cGQ, 'class', 11, oBQ, xAQ, gg);
                var lIQ = _oz(z, 12, oBQ, xAQ, gg);
                _(cGQ, lIQ);
                var oHQ = _v();
                _(cGQ, oHQ);
                if (_oz(z, 13, oBQ, xAQ, gg)) {
                    oHQ.wxVkey = 1;
                    var aJQ = _n('v');
                    _rz(z, aJQ, 'class', 14, oBQ, xAQ, gg);
                    _(oHQ, aJQ);
                }
                oHQ.wxXCkey = 1;
                _(oFQ, cGQ);
                _(hEQ, oFQ);
                _(fCQ, hEQ);
                return fCQ;
            };
            b9P.wxXCkey = 4;
            _2z(z, 4, o0P, e, s, gg, b9P, 'item', 'index', 'index');
            _(r, e8P);
            var a6P = _v();
            _(r, a6P);
            if (_oz(z, 15, e, s, gg)) {
                a6P.wxVkey = 1;
                var tKQ = _n('v');
                _rz(z, tKQ, 'class', 16, e, s, gg);
                _(a6P, tKQ);
            }
            a6P.wxXCkey = 1;
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[2]] = {};
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_1_3();
            var bMQ = _n('r');
            _rz(z, bMQ, 'style', 0, e, s, gg);
            var oNQ = _mz(z, 'el', ['immersiveBack', -1, 'noHideTitleWithTop', 1, 'showHeader', 1, 'title', 2], [], e, s, gg);
            _(bMQ, oNQ);
            var xOQ = _n('v');
            _rz(z, xOQ, 'class', 4, e, s, gg);
            var fQQ = _n('v');
            _rz(z, fQQ, 'class', 5, e, s, gg);
            _(xOQ, fQQ);
            var cRQ = _mz(z, 'pj', ['activeTab', 6, 'bind:onTabChange', 1, 'tabs', 2], [], e, s, gg);
            _(xOQ, cRQ);
            var oPQ = _v();
            _(xOQ, oPQ);
            if (_oz(z, 9, e, s, gg)) {
                oPQ.wxVkey = 1;
                var hSQ = _n('bw');
                _rz(z, hSQ, 'hintText', 10, e, s, gg);
                _(oPQ, hSQ);
            } else {
                oPQ.wxVkey = 2;
                var oTQ = _mz(z, 's', ['bind:loadMore', 11, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3], [], e, s, gg);
                var cUQ = _v();
                _(oTQ, cUQ);
                var oVQ = function (aXQ, lWQ, tYQ, gg) {
                    var b1Q = _mz(z, 'h0', ['btnLog', 18, 'idx', 1, 'item', 2, 'log', 3], [], aXQ, lWQ, gg);
                    _(tYQ, b1Q);
                    return tYQ;
                };
                cUQ.wxXCkey = 4;
                _2z(z, 16, oVQ, e, s, gg, cUQ, 'item', 'index', 'index');
                _(oPQ, oTQ);
            }
            oPQ.wxXCkey = 1;
            oPQ.wxXCkey = 3;
            oPQ.wxXCkey = 3;
            _(bMQ, xOQ);
            _(r, bMQ);
            return r;
        };
        e_[x[2]] = {
            f: m2,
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
                g = '$gwx14_XC_1';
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
    $gwx14_XC_1();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/b5.wxml'] = [$gwx14_XC_1, './packageToC/$/b5.wxml'];
} else {
    __wxAppCode__['packageToC/$/b5.wxml'] = $gwx14_XC_1('./packageToC/$/b5.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/mi.wxml'] = [$gwx14_XC_1, './packageToC/$/mi.wxml'];
} else {
    __wxAppCode__['packageToC/$/mi.wxml'] = $gwx14_XC_1('./packageToC/$/mi.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/weeklyRecommend/weeklyRecommend.wxml'] = [$gwx14_XC_1, './packageToC/pages/weeklyRecommend/weeklyRecommend.wxml'];
} else {
    __wxAppCode__['packageToC/pages/weeklyRecommend/weeklyRecommend.wxml'] = $gwx14_XC_1('./packageToC/pages/weeklyRecommend/weeklyRecommend.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/$/b5.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'te{background:#fff;height:',
            [0, 280],
            ';padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'gk,.',
            [1],
            'te{position:relative;width:100%}\n.',
            [1],
            'gk{align-items:flex-end;border-bottom:1px solid rgba(0,0,0,.03);display:flex;flex-direction:row;height:100%;padding-bottom:',
            [0, 32],
            ';padding-right:',
            [0, 32],
            '}\n.',
            [1],
            'tf{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';height:',
            [0, 216],
            ';width:',
            [0, 216],
            '}\n.',
            [1],
            'tg{display:flex;flex-direction:column;height:100%;justify-content:space-between;margin-left:',
            [0, 16],
            ';padding-top:',
            [0, 28],
            ';position:relative;width:100%}\n.',
            [1],
            'tg .',
            [1],
            't{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#151516;display:-webkit-box;font-size:',
            [0, 30],
            ';font-weight:500;line-height:',
            [0, 40],
            ';max-height:',
            [0, 80],
            ';text-overflow:ellipsis;white-space:normal;word-break:break-all}\n.',
            [1],
            'tg .',
            [1],
            't,.',
            [1],
            'tg .',
            [1],
            'th{overflow:hidden;width:100%}\n.',
            [1],
            'tg .',
            [1],
            'th{height:',
            [0, 32],
            ';margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'tg .',
            [1],
            'ti{align-items:center;display:flex;flex-direction:row;margin-top:',
            [0, 26],
            ';width:100%}\n.',
            [1],
            'tg .',
            [1],
            'tj{border-radius:',
            [0, 4],
            ';height:',
            [0, 28],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'tg .',
            [1],
            'tk{color:#9c9c9c;font-size:',
            [0, 22],
            ';line-height:',
            [0, 22],
            ';margin-left:',
            [0, 8],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 288],
            '}\n.',
            [1],
            'tg .',
            [1],
            'tl{justify-content:space-between}\n.',
            [1],
            'tg .',
            [1],
            'tl,.',
            [1],
            'tg .',
            [1],
            'tm{display:flex;flex-direction:row}\n.',
            [1],
            'tg .',
            [1],
            'tm{align-items:flex-end;color:#ff6722;font-family:ktt-number;position:relative}\n.',
            [1],
            'tg .',
            [1],
            'tm .',
            [1],
            'tn{font-size:',
            [0, 28],
            ';font-weight:600;line-height:',
            [0, 28],
            '}\n.',
            [1],
            'tg .',
            [1],
            'tm .',
            [1],
            'ep{font-size:',
            [0, 36],
            ';height:',
            [0, 36],
            ';line-height:',
            [0, 36],
            ';margin-bottom:',
            [0, -4],
            ';max-width:',
            [0, 244],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'tg .',
            [1],
            'tm .',
            [1],
            'to{font-size:',
            [0, 24],
            ';font-weight:500;line-height:',
            [0, 24],
            ';margin-left:',
            [0, 12],
            '}\n.',
            [1],
            'tg .',
            [1],
            'btn{align-items:center;background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 48],
            ';justify-content:center;width:',
            [0, 84],
            '}\n'
        ],
        undefined,
        {
            path: './packageToC/$/b5.wxss'
        }
    );
    __wxAppCode__['packageToC/$/mi.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'observer-line{background:transparent;height:1px;position:relative;width:100%}\n.',
            [1],
            'bts{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 96],
            ';justify-content:center}\n.',
            [1],
            'btt{border-radius:',
            [0, 16],
            ' ',
            [0, 16],
            ' 0 0;position:relative}\n.',
            [1],
            'btu{left:0;position:fixed;width:100%;z-index:201}\n.',
            [1],
            'tab-item{align-items:center;color:#58595b;display:flex;flex:1;font-size:',
            [0, 32],
            ';height:',
            [0, 96],
            ';justify-content:center;position:relative;z-index:0}\n.',
            [1],
            'tab-item.',
            [1],
            'lz{color:var(--theme-color-green,#07c160);font-weight:500}\n.',
            [1],
            'tab-item .',
            [1],
            'a0o{align-items:center;display:flex;height:',
            [0, 96],
            ';position:relative}\n.',
            [1],
            'tab-item .',
            [1],
            'btv{background:var(--theme-color-green,#07c160);bottom:0;height:',
            [0, 4],
            ';left:0;position:absolute;width:100%}\n.',
            [1],
            'v4{height:',
            [0, 96],
            ';position:relative}\n'
        ],
        undefined,
        {
            path: './packageToC/$/mi.wxss'
        }
    );
    __wxAppCode__['packageToC/pages/weeklyRecommend/weeklyRecommend.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gk{position:relative;width:100vw}\n.',
            [1],
            'gk .',
            [1],
            'ccq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/f2ab.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 320],
            ';margin-bottom:',
            [0, -16],
            ';width:',
            [0, 750],
            '}\n'
        ],
        undefined,
        {
            path: './packageToC/pages/weeklyRecommend/weeklyRecommend.wxss'
        }
    );
}
