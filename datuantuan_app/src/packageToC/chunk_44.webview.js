$gwx14_XC_39 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_39 || [];
        function gz$gwx14_XC_39_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([1, false]);
                Z([3, 'byr']);
                Z([3, 'goBackToIndexSearch']);
                Z([3, 'ar4']);
                Z([3, 'epk']);
                Z([[7], [3, 'searchValue']]);
                Z([3, 'lk']);
                Z([a, [[7], [3, 'searchValue']]]);
                Z(z[3]);
                Z([3, 'ar_']);
                Z([3, 'v4']);
                Z([3, '搜索商品名']);
                Z([3, 'g0g']);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'listData']], [3, 'length']],
                            [1, 0]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'loadMoreError']]
                        ]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 300]);
                Z([3, 'position:relative;']);
                Z([3, 'abd']);
                Z([3, '__goods-list']);
                Z([3, 'colName']);
                Z([[6], [[7], [3, 'waterFallLayout']], [3, 'columns']]);
                Z([3, 'g4a']);
                Z([[7], [3, 'listData']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, '_waterFallColumn']],
                    [[7], [3, 'colName']]
                ]);
                Z([[7], [3, 'colName']]);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'listData']], [3, 'length']],
                        [1, 0]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, 'acr']);
                Z([3, 'wx/9245']);
                Z([3, 'bl4']);
                Z([3, 'acs']);
                Z([3, '暂无商品']);
                Z([1, 200]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_39 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_39 = true;
        var x = ['./packageToC/pages/localLivingSearchResult/localLivingSearchResult.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_39_1();
            var fINE = _n('r');
            _rz(z, fINE, 'style', 0, e, s, gg);
            var cJNE = _mz(z, 'el', ['hideHeader', -1, 'usePlace', -1, 'useTitleLogo', -1, 'v2', -1, 'showHeader', 1], [], e, s, gg);
            _(fINE, cJNE);
            var hKNE = _n('v');
            _rz(z, hKNE, 'class', 2, e, s, gg);
            var oLNE = _mz(z, 'v', ['bind:tap', 3, 'class', 1], [], e, s, gg);
            var oNNE = _n('v');
            _rz(z, oNNE, 'class', 5, e, s, gg);
            _(oLNE, oNNE);
            var cMNE = _v();
            _(oLNE, cMNE);
            if (_oz(z, 6, e, s, gg)) {
                cMNE.wxVkey = 1;
                var lONE = _n('v');
                _rz(z, lONE, 'class', 7, e, s, gg);
                var aPNE = _oz(z, 8, e, s, gg);
                _(lONE, aPNE);
                _(cMNE, lONE);
                var tQNE = _mz(z, 'v', ['data-clear', -1, 'catch:tap', 9, 'class', 1], [], e, s, gg);
                _(cMNE, tQNE);
            } else {
                cMNE.wxVkey = 2;
                var eRNE = _n('text');
                _rz(z, eRNE, 'class', 11, e, s, gg);
                var bSNE = _oz(z, 12, e, s, gg);
                _(eRNE, bSNE);
                _(cMNE, eRNE);
            }
            cMNE.wxXCkey = 1;
            _(hKNE, oLNE);
            _(fINE, hKNE);
            var oTNE = _n('v');
            _rz(z, oTNE, 'class', 13, e, s, gg);
            var oVNE = _mz(
                z,
                's',
                ['bind:loadMore', 14, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreBgColor', 4, 'noMoreText', 5, 'rootMargin', 6, 'styles', 7],
                [],
                e,
                s,
                gg
            );
            var fWNE = _mz(z, 'v', ['class', 22, 'id', 1], [], e, s, gg);
            var cXNE = _v();
            _(fWNE, cXNE);
            var hYNE = function (c1NE, oZNE, o2NE, gg) {
                var a4NE = _n('v');
                _rz(z, a4NE, 'class', 26, c1NE, oZNE, gg);
                var t5NE = _v();
                _(a4NE, t5NE);
                var e6NE = function (o8NE, b7NE, x9NE, gg) {
                    var fAOE = _v();
                    _(x9NE, fAOE);
                    if (_oz(z, 28, o8NE, b7NE, gg)) {
                        fAOE.wxVkey = 1;
                        var cBOE = _mz(z, 'h0', ['colName', 29, 'item', 1], [], o8NE, b7NE, gg);
                        _(fAOE, cBOE);
                    }
                    fAOE.wxXCkey = 1;
                    fAOE.wxXCkey = 3;
                    return x9NE;
                };
                t5NE.wxXCkey = 4;
                _2z(z, 27, e6NE, c1NE, oZNE, gg, t5NE, 'item', 'index', '');
                _(o2NE, a4NE);
                return o2NE;
            };
            cXNE.wxXCkey = 4;
            _2z(z, 25, hYNE, e, s, gg, cXNE, 'colName', 'index', '');
            _(oVNE, fWNE);
            _(oTNE, oVNE);
            var xUNE = _v();
            _(oTNE, xUNE);
            if (_oz(z, 31, e, s, gg)) {
                xUNE.wxVkey = 1;
                var hCOE = _n('v');
                _rz(z, hCOE, 'class', 32, e, s, gg);
                var oDOE = _n('v');
                _rz(z, oDOE, 'class', 33, e, s, gg);
                var cEOE = _mz(z, 'a', ['src', 34, 'vClass', 1], [], e, s, gg);
                _(oDOE, cEOE);
                var oFOE = _n('v');
                _rz(z, oFOE, 'class', 36, e, s, gg);
                var lGOE = _oz(z, 37, e, s, gg);
                _(oFOE, lGOE);
                _(oDOE, oFOE);
                _(hCOE, oDOE);
                _(xUNE, hCOE);
            }
            var aHOE = _n('t');
            _rz(z, aHOE, 'deltaHeight', 38, e, s, gg);
            _(oTNE, aHOE);
            xUNE.wxXCkey = 1;
            xUNE.wxXCkey = 3;
            _(fINE, oTNE);
            _(r, fINE);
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
                g = '$gwx14_XC_39';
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
    $gwx14_XC_39();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/localLivingSearchResult/localLivingSearchResult.wxml'] = [
        $gwx14_XC_39,
        './packageToC/pages/localLivingSearchResult/localLivingSearchResult.wxml'
    ];
} else {
    __wxAppCode__['packageToC/pages/localLivingSearchResult/localLivingSearchResult.wxml'] = $gwx14_XC_39(
        './packageToC/pages/localLivingSearchResult/localLivingSearchResult.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/pages/localLivingSearchResult/localLivingSearchResult.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'byr{background-color:#fff;padding:',
            [0, 16],
            ' ',
            [0, 32],
            ';position:-webkit-sticky;position:sticky;z-index:201}\n.',
            [1],
            'byr .',
            [1],
            'ar4{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 16],
            ';color:#151516;display:flex;flex:1;font-size:',
            [0, 32],
            ';justify-content:center;line-height:',
            [0, 48],
            ';overflow:hidden;padding:',
            [0, 16],
            '}\n.',
            [1],
            'byr .',
            [1],
            'ar4 .',
            [1],
            'epk{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/1400.png.slim.png");background-size:contain;margin-right:',
            [0, 16],
            '}\n.',
            [1],
            'byr .',
            [1],
            'ar4 .',
            [1],
            'ar_,.',
            [1],
            'byr .',
            [1],
            'ar4 .',
            [1],
            'epk{background-repeat:no-repeat;flex-shrink:0;height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'byr .',
            [1],
            'ar4 .',
            [1],
            'ar_{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0dab.png.slim.png");background-position:50%;background-size:',
            [0, 32],
            ' ',
            [0, 32],
            ';margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'byr .',
            [1],
            'ar4 .',
            [1],
            'v4{color:#9c9c9c}\n.',
            [1],
            'byr .',
            [1],
            'ar4 .',
            [1],
            'lk{flex-grow:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'g0g{margin-top:',
            [0, 16],
            ';min-height:calc(100vh - ',
            [0, 116],
            ')}\n.',
            [1],
            'abd{display:flex;justify-content:space-between;line-height:1;margin:0 auto;position:relative;width:',
            [0, 702],
            '}\n.',
            [1],
            'abd .',
            [1],
            'g4a{width:',
            [0, 342],
            '}\n.',
            [1],
            'tt{height:calc(100vh - ',
            [0, 486],
            ');justify-content:center;margin-top:',
            [0, -32],
            ';position:relative}\n.',
            [1],
            'tt,.',
            [1],
            'tt .',
            [1],
            'acr{align-items:center;display:flex;flex-direction:column}\n.',
            [1],
            'tt .',
            [1],
            'acr{position:absolute;top:',
            [0, 180],
            '}\n.',
            [1],
            'tt .',
            [1],
            'bl4{height:',
            [0, 260],
            ';width:',
            [0, 260],
            '}\n.',
            [1],
            'tt .',
            [1],
            'acs{color:#9c9c9c;font-size:',
            [0, 26],
            '}\n'
        ],
        undefined,
        {
            path: './packageToC/pages/localLivingSearchResult/localLivingSearchResult.wxss'
        }
    );
}
