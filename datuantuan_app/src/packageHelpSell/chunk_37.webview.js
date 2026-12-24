$gwx19_XC_31 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_31 || [];
        function gz$gwx19_XC_31_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_31_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_31_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_31_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '分渠道推广数据']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadMoreData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'item']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'channelName']]]);
                Z([3, 'gn']);
                Z([3, 'bbm']);
                Z([3, '累计推荐佣金']);
                Z([a, [3, '¥'], [[6], [[7], [3, 'item']], [3, 'recCommissionYuan']]]);
                Z(z[13]);
                Z([3, '累计推荐人次 ']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'recCount']], [3, '人次']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'listData']], [3, 'length']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'isLoading']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无渠道推广数据']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_31_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_31_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_31 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_31 = true;
        var x = ['./packageHelpSell/pages/helpSellChannelData/helpSellChannelData.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_31_1();
            var fQHC = _n('r');
            _rz(z, fQHC, 'style', 0, e, s, gg);
            var oTHC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(fQHC, oTHC);
            var cRHC = _v();
            _(fQHC, cRHC);
            if (_oz(z, 2, e, s, gg)) {
                cRHC.wxVkey = 1;
                var cUHC = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
                var oVHC = _v();
                _(cUHC, oVHC);
                var lWHC = function (tYHC, aXHC, eZHC, gg) {
                    var o2HC = _n('v');
                    _rz(z, o2HC, 'class', 9, tYHC, aXHC, gg);
                    var x3HC = _n('v');
                    _rz(z, x3HC, 'class', 10, tYHC, aXHC, gg);
                    var o4HC = _oz(z, 11, tYHC, aXHC, gg);
                    _(x3HC, o4HC);
                    _(o2HC, x3HC);
                    var f5HC = _n('v');
                    _rz(z, f5HC, 'class', 12, tYHC, aXHC, gg);
                    var c6HC = _n('v');
                    _rz(z, c6HC, 'class', 13, tYHC, aXHC, gg);
                    var h7HC = _oz(z, 14, tYHC, aXHC, gg);
                    _(c6HC, h7HC);
                    var o8HC = _n('text');
                    var c9HC = _oz(z, 15, tYHC, aXHC, gg);
                    _(o8HC, c9HC);
                    _(c6HC, o8HC);
                    _(f5HC, c6HC);
                    var o0HC = _n('v');
                    _rz(z, o0HC, 'class', 16, tYHC, aXHC, gg);
                    var lAIC = _oz(z, 17, tYHC, aXHC, gg);
                    _(o0HC, lAIC);
                    var aBIC = _n('text');
                    var tCIC = _oz(z, 18, tYHC, aXHC, gg);
                    _(aBIC, tCIC);
                    _(o0HC, aBIC);
                    _(f5HC, o0HC);
                    _(o2HC, f5HC);
                    _(eZHC, o2HC);
                    return eZHC;
                };
                oVHC.wxXCkey = 2;
                _2z(z, 7, lWHC, e, s, gg, oVHC, 'item', 'index', 'index');
                _(cRHC, cUHC);
                var eDIC = _n('t');
                _(cRHC, eDIC);
            }
            var hSHC = _v();
            _(fQHC, hSHC);
            if (_oz(z, 19, e, s, gg)) {
                hSHC.wxVkey = 1;
                var bEIC = _n('v');
                _rz(z, bEIC, 'class', 20, e, s, gg);
                var oFIC = _n('bw');
                _rz(z, oFIC, 'hintText', 21, e, s, gg);
                _(bEIC, oFIC);
                _(hSHC, bEIC);
            }
            cRHC.wxXCkey = 1;
            cRHC.wxXCkey = 3;
            hSHC.wxXCkey = 1;
            hSHC.wxXCkey = 3;
            _(r, fQHC);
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
                g = '$gwx19_XC_31';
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
    $gwx19_XC_31();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellChannelData/helpSellChannelData.wxml'] = [$gwx19_XC_31, './packageHelpSell/pages/helpSellChannelData/helpSellChannelData.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellChannelData/helpSellChannelData.wxml'] = $gwx19_XC_31('./packageHelpSell/pages/helpSellChannelData/helpSellChannelData.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/helpSellChannelData/helpSellChannelData.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'item,body{background:#fff}\n.',
            [1],
            'item{border-bottom:1px solid rgba(0,0,0,.03);padding:',
            [0, 32],
            '}\n.',
            [1],
            'item .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'item .',
            [1],
            'gn{align-items:center;display:flex;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'item .',
            [1],
            'gn .',
            [1],
            'bbm{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1;margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'item .',
            [1],
            'gn .',
            [1],
            'bbm wx-text{color:#ff6722;margin-left:',
            [0, 10],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/helpSellChannelData/helpSellChannelData.wxss:1:414)',
        {
            path: './packageHelpSell/pages/helpSellChannelData/helpSellChannelData.wxss'
        }
    );
}
