$gwx3_XC_9 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_9 || [];
        function gz$gwx3_XC_9_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'a93']);
                Z([a, [3, 'top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeight']], [3, 'px']]);
                Z([3, 'a94']);
                Z([3, 'a95']);
                Z([3, 'orderTab']);
                Z([[7], [3, 'orderTabList']]);
                Z([3, 'id']);
                Z([3, 'handleTapTab']);
                Z([
                    a,
                    [3, 'a96 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'currentTab']], [3, 'id']],
                            [[6], [[7], [3, 'orderTab']], [3, 'id']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'orderTab']]);
                Z([3, 'a97']);
                Z([3, 'a98']);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'orderTabNumMap']], [[6], [[7], [3, 'orderTab']], [3, 'id']]],
                        [1, 99]
                    ],
                    [1, '99+'],
                    [[6], [[7], [3, 'orderTabNumMap']], [[6], [[7], [3, 'orderTab']], [3, 'id']]]
                ]);
                Z([a, [3, ' '], [[6], [[7], [3, 'orderTab']], [3, 'title']], [3, ' ']]);
                Z([
                    [2, '>'],
                    [
                        [6],
                        [[12], [[6], [[7], [3, 'util']], [3, 'getSubTabList']], [[5], [[5], [[6], [[7], [3, 'currentTab']], [3, 'id']]], [[7], [3, 'orderTabList']]]],
                        [3, 'length']
                    ],
                    [1, 0]
                ]);
                Z([3, 'a99']);
                Z([3, 'a9_']);
                Z([
                    [9],
                    [
                        [9],
                        [
                            [9],
                            [
                                [8],
                                'subTabList',
                                [[12], [[6], [[7], [3, 'util']], [3, 'getSubTabList']], [[5], [[5], [[6], [[7], [3, 'currentTab']], [3, 'id']]], [[7], [3, 'orderTabList']]]]
                            ],
                            [[8], 'ORDER_TAB_MAP', [[7], [3, 'ORDER_TAB_MAP']]]
                        ],
                        [[8], 'currentTab', [[7], [3, 'currentTab']]]
                    ],
                    [[8], 'orderTabNumMap', [[7], [3, 'orderTabNumMap']]]
                ]);
                Z([3, 'sub-tab-item']);
                Z(z[18]);
                Z([a, [[12], [[6], [[7], [3, 'JSON']], [3, 'stringify']], [[5], [[7], [3, 'currentTab']]]]]);
                Z([3, 'subTabItem']);
                Z([[7], [3, 'subTabList']]);
                Z([3, 'subId']);
                Z([3, 'handleTapSubTab']);
                Z([
                    a,
                    [3, 'a9- '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'currentTab']], [3, 'subId']],
                            [[6], [[7], [3, 'subTabItem']], [3, 'subId']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'subTabList']], [3, 'length']],
                            [1, 3]
                        ],
                        [1, 'btm'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'subTabItem']]);
                Z([a, z[13][1], [[6], [[7], [3, 'subTabItem']], [3, 'title']]]);
                Z([a, [[12], [[6], [[7], [3, 'util']], [3, 'formatCount']], [[5], [[6], [[7], [3, 'orderTabNumMap']], [[6], [[7], [3, 'subTabItem']], [3, 'shippingId']]]]]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_9 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_9 = true;
        var x = ['./mainAsy/a/b3.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['sub-tab-item'] = function (e, s, r, gg) {
            var z = gz$gwx3_XC_9_1();
            var b = x[0] + ':sub-tab-item';
            r.wxVkey = b;
            gg.f = $gdc(f_['./mainAsy/a/b3.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                var xC = _oz(z, 20, e, s, gg);
                _(oB, xC);
                _(r, oB);
                var oD = _v();
                _(r, oD);
                var fE = function (hG, cF, oH, gg) {
                    var oJ = _mz(z, 'v', ['bind:tap', 24, 'class', 1, 'data-sub-tab', 2], [], hG, cF, gg);
                    var lK = _oz(z, 27, hG, cF, gg);
                    _(oJ, lK);
                    var aL = _n('text');
                    var tM = _oz(z, 28, hG, cF, gg);
                    _(aL, tM);
                    _(oJ, aL);
                    _(oH, oJ);
                    return oH;
                };
                oD.wxXCkey = 2;
                _2z(z, 22, fE, e, s, gg, oD, 'subTabItem', 'index', 'subId');
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_9_1();
            var xSF = _mz(z, 'v', ['class', 0, 'style', 1], [], e, s, gg);
            var oTF = _mz(z, 'scroll-view', ['scrollX', -1, 'class', 2], [], e, s, gg);
            var fUF = _n('v');
            _rz(z, fUF, 'class', 3, e, s, gg);
            var cVF = _v();
            _(fUF, cVF);
            var hWF = function (cYF, oXF, oZF, gg) {
                var a2F = _mz(z, 'v', ['bind:tap', 7, 'class', 1, 'data-tab', 2], [], cYF, oXF, gg);
                var t3F = _n('v');
                _rz(z, t3F, 'class', 10, cYF, oXF, gg);
                var e4F = _n('v');
                _rz(z, e4F, 'class', 11, cYF, oXF, gg);
                var b5F = _mz(z, 'b4', ['pureText', -1, 'content', 12], [], cYF, oXF, gg);
                var o6F = _oz(z, 13, cYF, oXF, gg);
                _(b5F, o6F);
                _(e4F, b5F);
                _(t3F, e4F);
                _(a2F, t3F);
                _(oZF, a2F);
                return oZF;
            };
            cVF.wxXCkey = 4;
            _2z(z, 5, hWF, e, s, gg, cVF, 'orderTab', 'index', 'id');
            _(oTF, fUF);
            _(xSF, oTF);
            _(r, xSF);
            var oRF = _v();
            _(r, oRF);
            if (_oz(z, 14, e, s, gg)) {
                oRF.wxVkey = 1;
                var x7F = _mz(z, 'scroll-view', ['scrollX', -1, 'class', 15], [], e, s, gg);
                var o8F = _n('v');
                _rz(z, o8F, 'class', 16, e, s, gg);
                var f9F = _v();
                _(o8F, f9F);
                var c0F = _oz(z, 18, e, s, gg);
                var hAG = _gd(x[0], c0F, e_, d_);
                if (hAG) {
                    var oBG = _1z(z, 17, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    f9F.wxXCkey = 3;
                    hAG(oBG, oBG, f9F, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(c0F, x[0], 3, 136);
                }
                _(x7F, o8F);
                _(oRF, x7F);
            }
            oRF.wxXCkey = 1;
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
                g = '$gwx3_XC_9';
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
    $gwx3_XC_9();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/b3.wxml'] = [$gwx3_XC_9, './mainAsy/a/b3.wxml'];
} else {
    __wxAppCode__['mainAsy/a/b3.wxml'] = $gwx3_XC_9('./mainAsy/a/b3.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/b3.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a93{position:sticky;position:-webkit-sticky;z-index:20}\n.',
            [1],
            'a94{background:#fff;width:',
            [0, 750],
            '}\n.',
            [1],
            'a95{background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex}\n.',
            [1],
            'a95 .',
            [1],
            'a96{display:flex;flex:1;justify-content:center}\n.',
            [1],
            'a95 .',
            [1],
            'a96 .',
            [1],
            'a97{align-items:center;color:#58595b;display:flex;height:',
            [0, 96],
            '}\n.',
            [1],
            'a95 .',
            [1],
            'a96 .',
            [1],
            'a97 .',
            [1],
            'a98{font-size:',
            [0, 32],
            ';line-height:1;position:relative}\n.',
            [1],
            'a95 .',
            [1],
            'a96.',
            [1],
            'lz .',
            [1],
            'a97{color:var(--theme-color-green,#07c160);font-weight:700;position:relative}\n.',
            [1],
            'a95 .',
            [1],
            'a96.',
            [1],
            'lz .',
            [1],
            'a97:after{background-color:var(--theme-color-green,#07c160);bottom:0;content:"";height:',
            [0, 4],
            ';left:0;position:absolute;width:100%}\n.',
            [1],
            'a99{background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);padding:0 ',
            [0, 24],
            ';width:',
            [0, 750],
            '}\n.',
            [1],
            'a99 .',
            [1],
            'a9_{height:',
            [0, 96],
            '}\n.',
            [1],
            'a99 .',
            [1],
            'a9-,.',
            [1],
            'a99 .',
            [1],
            'a9_{align-items:center;display:flex}\n.',
            [1],
            'a99 .',
            [1],
            'a9-{background-color:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;flex-shrink:0;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';justify-content:center;line-height:1;margin-right:',
            [0, 20],
            ';padding:0 ',
            [0, 32],
            ';position:relative;white-space:nowrap}\n.',
            [1],
            'a99 .',
            [1],
            'a9- wx-text{color:#9c9c9c;font-size:',
            [0, 24],
            '}\n.',
            [1],
            'a99 .',
            [1],
            'a9-.',
            [1],
            'lz{background-color:rgba(7,193,96,.12)}\n.',
            [1],
            'a99 .',
            [1],
            'a9-.',
            [1],
            'lz,.',
            [1],
            'a99 .',
            [1],
            'a9-.',
            [1],
            'lz wx-text{color:var(--theme-color-green,#07c160)}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./mainAsy/a/b3.wxss:1:1118)',
        {
            path: './mainAsy/a/b3.wxss'
        }
    );
}
