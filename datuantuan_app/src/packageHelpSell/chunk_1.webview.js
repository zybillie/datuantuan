$gwx19_XC_1 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_1 || [];
        function gz$gwx19_XC_1_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadMore']);
                Z([a, [3, '__'], [[7], [3, 'exClsNoMoreClass']]]);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isLoading']]);
                Z([[7], [3, 'noMoreBgColor']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'listData']], [3, 'length']],
                        [1, 1]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 2000]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'listData']], [3, 'length']]
                ]);
                Z([3, 'can-sell-act']);
                Z([3, 'first']);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'useFrom']],
                        [1, 'summerRankActivity']
                    ],
                    [1, 'ac1'],
                    [1, '']
                ]);
                Z([a, [3, 'help-sell-item-'], [[7], [3, 'index']]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'showObserve']],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [[7], [3, 'preFirstIndex']]
                        ]
                    ],
                    [[6], [[7], [3, 'lastLookData']], [3, 'firstCreatedAt']]
                ]);
                Z([3, 'fc']);
                Z([3, 'act']);
                Z([3, 'acu']);
                Z([3, '跳到上次浏览位置']);
                Z([3, 'acv']);
                Z([[7], [3, 'activeOptFeedNo']]);
                Z([[7], [3, 'activitySrc']]);
                Z([3, '_overWriteHandleBlackGroup']);
                Z([3, 'handleCardEnter']);
                Z([3, 'handleCardLeave']);
                Z([3, 'handleObserve']);
                Z([3, 'cG']);
                Z(z[28]);
                Z([3, 'handleShowTips']);
                Z([3, 'pN']);
                Z([3, 'updateFeedsItem']);
                Z([3, 'ci']);
                Z([[7], [3, 'canCreateModifyGroup']]);
                Z([[7], [3, 'curObIndex']]);
                Z([3, 'listData']);
                Z([[7], [3, 'enableSimilarRec']]);
                Z([[7], [3, 'followTemplateData']]);
                Z([[7], [3, 'hadPromiseTag']]);
                Z([[7], [3, 'helpSellFeedsSupportCardAb']]);
                Z([a, [3, 'feeds-'], [[6], [[7], [3, 'item']], [3, 'activityNo']]]);
                Z(z[15][2]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'keepHelpSelledItem']]);
                Z([[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']]);
                Z([[7], [3, 'lockSubStatus']]);
                Z([[7], [3, 'lockSubStatusInited']]);
                Z([[7], [3, 'lockSubStatusVal']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'firstNoMargin']],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [1, 0]
                    ]
                ]);
                Z([[7], [3, 'recUniversalSrc']]);
                Z([[7], [3, 'showAuthor']]);
                Z([[7], [3, 'showFeedsOp']]);
                Z([[7], [3, 'showObserve']]);
                Z([
                    [2, '!=='],
                    [[7], [3, 'currentTab']],
                    [[6], [[7], [3, 'TABS']], [3, 'canTab']]
                ]);
                Z([[7], [3, 'showSubscribe']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[7], [3, 'currentTab']],
                            [[6], [[7], [3, 'TABS']], [3, 'canTab']]
                        ],
                        [
                            [2, '!=='],
                            [[6], [[7], [3, 'queryParams']], [3, 'sortType']],
                            [1, undefined]
                        ]
                    ],
                    [
                        [2, '+'],
                        [
                            [2, '?:'],
                            [[7], [3, 'tab']],
                            [[7], [3, 'tab']],
                            [
                                [2, '+'],
                                [[7], [3, 'tab']],
                                [1, '_']
                            ]
                        ],
                        [[6], [[7], [3, 'queryParams']], [3, 'sortType']]
                    ],
                    [[7], [3, 'tab']]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[7], [3, 'activitySrc']],
                        [[6], [[7], [3, 'queryParams']], [3, 'sortType']]
                    ],
                    [1, 3]
                ]);
                Z([3, '#fff']);
                Z([[7], [3, 'trackingData']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z(z[11]);
                Z([[7], [3, 'preLoading']]);
                Z([
                    a,
                    [3, 'acw '],
                    [
                        [2, '?:'],
                        [[7], [3, 'firstNoMargin']],
                        [1, 'acx'],
                        [1, '']
                    ]
                ]);
                Z([3, 'acy']);
                Z(z[64]);
                Z(z[10]);
                Z(z[11]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_1 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_1 = true;
        var x = ['./packageHelpSell/$/c8.wxml', 'bm.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_1_1();
            var x9D = e_[x[0]].j;
            var o0D = _v();
            _(r, o0D);
            if (_oz(z, 0, e, s, gg)) {
                o0D.wxVkey = 1;
                var fAE = _mz(
                    z,
                    's',
                    ['bind:loadMore', 1, 'exClsNoMoreClass', 1, 'hasMore', 2, 'loadMoreError', 3, 'loading', 4, 'noMoreBgColor', 5, 'noMoreText', 6, 'rootMargin', 7],
                    [],
                    e,
                    s,
                    gg
                );
                var cBE = _v();
                _(fAE, cBE);
                if (_oz(z, 9, e, s, gg)) {
                    cBE.wxVkey = 1;
                    var hCE = _n('v');
                    _rz(z, hCE, 'class', 10, e, s, gg);
                    var oDE = _n('slot');
                    _rz(z, oDE, 'name', 11, e, s, gg);
                    _(hCE, oDE);
                    _(cBE, hCE);
                }
                var cEE = _v();
                _(fAE, cEE);
                var oFE = function (aHE, lGE, tIE, gg) {
                    var bKE = _mz(z, 'v', ['class', 14, 'id', 1], [], aHE, lGE, gg);
                    var oLE = _v();
                    _(bKE, oLE);
                    if (_oz(z, 16, aHE, lGE, gg)) {
                        oLE.wxVkey = 1;
                        var xME = _mz(z, 'v', ['bindtap', 17, 'class', 1], [], aHE, lGE, gg);
                        var oNE = _n('v');
                        _rz(z, oNE, 'class', 19, aHE, lGE, gg);
                        var fOE = _oz(z, 20, aHE, lGE, gg);
                        _(oNE, fOE);
                        _(xME, oNE);
                        var cPE = _n('a');
                        _rz(z, cPE, 'vClass', 21, aHE, lGE, gg);
                        _(xME, cPE);
                        _(oLE, xME);
                    }
                    var hQE = _mz(
                        z,
                        'cn',
                        [
                            'activeOptFeedNo',
                            22,
                            'activitySrc',
                            1,
                            'bind:handleBlackGroup',
                            2,
                            'bind:handleCardEnter',
                            3,
                            'bind:handleCardLeave',
                            4,
                            'bind:handleObserve',
                            5,
                            'bind:handleShare',
                            6,
                            'bind:handleShowPublicPraise',
                            7,
                            'bind:handleShowTips',
                            8,
                            'bind:onCardClick',
                            9,
                            'bind:updateFeedsItem',
                            10,
                            'bind:updateFeedsItemEvent',
                            11,
                            'canCreateModifyGroup',
                            12,
                            'curObIndex',
                            13,
                            'data-list-name',
                            14,
                            'enableSimilarRec',
                            15,
                            'followTemplateData',
                            16,
                            'hadPromiseTag',
                            17,
                            'helpSellFeedsSupportCardAb',
                            18,
                            'id',
                            19,
                            'index',
                            20,
                            'item',
                            21,
                            'keepHelpSelledItem',
                            22,
                            'locationSubscribeMessage',
                            23,
                            'lockSubStatus',
                            24,
                            'lockSubStatusInited',
                            25,
                            'lockSubStatusVal',
                            26,
                            'noMarginTop',
                            27,
                            'recUniversalSrc',
                            28,
                            'showAuthor',
                            29,
                            'showFeedsOp',
                            30,
                            'showObserve',
                            31,
                            'showShareHelpSellBtn',
                            32,
                            'showSubscribe',
                            33,
                            'sortType',
                            34,
                            'subUniversalSrc',
                            35,
                            'titleBottomBg',
                            36,
                            'trackingData',
                            37
                        ],
                        [],
                        aHE,
                        lGE,
                        gg
                    );
                    var oRE = _v();
                    _(hQE, oRE);
                    if (_oz(z, 60, aHE, lGE, gg)) {
                        oRE.wxVkey = 1;
                        var cSE = _n('slot');
                        _rz(z, cSE, 'name', 61, aHE, lGE, gg);
                        _(oRE, cSE);
                    }
                    oRE.wxXCkey = 1;
                    _(bKE, hQE);
                    oLE.wxXCkey = 1;
                    oLE.wxXCkey = 3;
                    _(tIE, bKE);
                    return tIE;
                };
                cEE.wxXCkey = 4;
                _2z(z, 12, oFE, e, s, gg, cEE, 'item', 'index', 'index');
                cBE.wxXCkey = 1;
                _(o0D, fAE);
            } else if (_oz(z, 62, e, s, gg)) {
                o0D.wxVkey = 2;
                var oTE = _n('v');
                _rz(z, oTE, 'class', 63, e, s, gg);
                var lUE = _n('v');
                _rz(z, lUE, 'class', 64, e, s, gg);
                _(oTE, lUE);
                var aVE = _n('v');
                _rz(z, aVE, 'class', 65, e, s, gg);
                _(oTE, aVE);
                _(o0D, oTE);
            } else {
                o0D.wxVkey = 3;
                var tWE = _n('v');
                _rz(z, tWE, 'class', 66, e, s, gg);
                var eXE = _n('slot');
                _rz(z, eXE, 'name', 67, e, s, gg);
                _(tWE, eXE);
                _(o0D, tWE);
            }
            _ic(x[1], e_, x[0], e, s, r, gg);
            var bYE = _n('an');
            _rz(z, bYE, 'id', 68, e, s, gg);
            _(r, bYE);
            o0D.wxXCkey = 1;
            o0D.wxXCkey = 3;
            x9D.pop();
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: [x[1]]
        };
        if (path && e_[path]) {
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx19_XC_1';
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
    $gwx19_XC_1();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/$/c8.wxml'] = [$gwx19_XC_1, './packageHelpSell/$/c8.wxml'];
} else {
    __wxAppCode__['packageHelpSell/$/c8.wxml'] = $gwx19_XC_1('./packageHelpSell/$/c8.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/$/c8.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ln{text-align:left}\n.',
            [1],
            'ln .',
            [1],
            'lo,.',
            [1],
            'ln .',
            [1],
            'lp{margin-left:',
            [0, -32],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'ln .',
            [1],
            'lo{height:',
            [0, 352],
            '}\n.',
            [1],
            'ln .',
            [1],
            'lp{height:',
            [0, 360],
            '}\n.',
            [1],
            'ln .',
            [1],
            'lq{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1;margin-top:',
            [0, 14],
            ';text-align:left}\n.',
            [1],
            'lr,.',
            [1],
            'lr .',
            [1],
            'dd{text-align:center}\n.',
            [1],
            'lr .',
            [1],
            'dd{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';margin:0 auto ',
            [0, 8],
            ';width:',
            [0, 516],
            '}\n.',
            [1],
            'lr .',
            [1],
            'ls{height:',
            [0, 312],
            ';width:',
            [0, 540],
            '}\n.',
            [1],
            'lt{padding:',
            [0, 48],
            ' 0 ',
            [0, 32],
            '!important}\n.',
            [1],
            'can-sell-act{background-color:#fff;border-radius:',
            [0, 16],
            ';margin:',
            [0, 24],
            ' auto 0;width:',
            [0, 702],
            '}\n.',
            [1],
            'act{align-items:center;background:#fff;border-radius:',
            [0, 30],
            ';display:flex;height:',
            [0, 60],
            ';justify-content:center;margin:',
            [0, 16],
            ' auto ',
            [0, -8],
            ';width:',
            [0, 304],
            '}\n.',
            [1],
            'act .',
            [1],
            'acu{color:#58595b;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'act .',
            [1],
            'acv{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/8fb0.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 28],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'acw{background-color:#fff;margin:',
            [0, 24],
            ' auto 0;position:relative;width:',
            [0, 702],
            '}\n.',
            [1],
            'acw.',
            [1],
            'acx{margin:0 auto}\n.',
            [1],
            'acw .',
            [1],
            'acy{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/57cb.png.slim.png");background-repeat:no-repeat;background-size:100% 100%;height:',
            [0, 860],
            ';margin:auto;width:',
            [0, 702],
            '}\n.',
            [1],
            '__no-more-class-summer-rank-activity{color:#fff}\n.',
            [1],
            'ac1{margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'ac1:first-of-type{background-color:#fff;border-radius:0 0 ',
            [0, 20],
            ' ',
            [0, 20],
            ';margin-top:',
            [0, -16],
            '}\n'
        ],
        undefined,
        {
            path: './packageHelpSell/$/c8.wxss'
        }
    );
}
