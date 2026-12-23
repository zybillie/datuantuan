$gwx19_XC_11 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_11 || [];
        function gz$gwx19_XC_11_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_11_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_11_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_11_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showDetailTab']]);
                Z([3, 'elk']);
                Z([3, 'baf']);
                Z([3, '评价明细']);
                Z([3, 'w_']);
                Z([3, 'tab']);
                Z([[7], [3, 'tabList']]);
                Z([3, 'index']);
                Z([3, 'handleTabSelect']);
                Z([
                    a,
                    [3, 'a1f '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'activeTab']],
                            [[7], [3, 'tab']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'tab']]);
                Z([
                    a,
                    [[6], [[6], [[7], [3, 'tabMap']], [[7], [3, 'tab']]], [3, 'label']],
                    [3, '('],
                    [[6], [[6], [[7], [3, 'tabMap']], [[7], [3, 'tab']]], [3, 'count']],
                    [3, ')']
                ]);
                Z([[6], [[7], [3, 'listData']], [3, 'length']]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([1, 300]);
                Z([[7], [3, 'listData']]);
                Z(z[7]);
                Z([[6], [[7], [3, 'tracking']], [3, 'cardEle']]);
                Z([3, 'updateMessageList']);
                Z([
                    a,
                    [3, 'ek7 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [1, 0]
                        ],
                        [1, 'a82'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'isHelpSeller']]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'supplyActivityNo']]);
                Z([[7], [3, 'tracking']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'listData']], [3, 'length']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'showDetailTab']]
                    ],
                    [[7], [3, 'showToComment']]
                ]);
                Z([3, '你还未评价过该团长，快去评价吧']);
                Z([
                    a,
                    [3, '暂无'],
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'tabMap']], [[7], [3, 'activeTab']]], [3, 'hint']],
                        [[6], [[6], [[7], [3, 'tabMap']], [[7], [3, 'activeTab']]], [3, 'label']]
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_11_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_11_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_11 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_11 = true;
        var x = ['./packageHelpSell/c/h/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_11_1();
            var oPW = _v();
            _(r, oPW);
            if (_oz(z, 0, e, s, gg)) {
                oPW.wxVkey = 1;
                var tSW = _n('v');
                _rz(z, tSW, 'class', 1, e, s, gg);
                var eTW = _n('v');
                _rz(z, eTW, 'class', 2, e, s, gg);
                var bUW = _oz(z, 3, e, s, gg);
                _(eTW, bUW);
                _(tSW, eTW);
                var oVW = _n('v');
                _rz(z, oVW, 'class', 4, e, s, gg);
                var xWW = _v();
                _(oVW, xWW);
                var oXW = function (cZW, fYW, h1W, gg) {
                    var c3W = _mz(z, 'v', ['bind:tap', 8, 'class', 1, 'data-tab', 2], [], cZW, fYW, gg);
                    var o4W = _oz(z, 11, cZW, fYW, gg);
                    _(c3W, o4W);
                    _(h1W, c3W);
                    return h1W;
                };
                xWW.wxXCkey = 2;
                _2z(z, 6, oXW, e, s, gg, xWW, 'tab', 'index', 'index');
                _(tSW, oVW);
                _(oPW, tSW);
            }
            var lQW = _v();
            _(r, lQW);
            if (_oz(z, 12, e, s, gg)) {
                lQW.wxVkey = 1;
                var l5W = _mz(z, 's', ['bindloadMore', 13, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'rootMargin', 4], [], e, s, gg);
                var a6W = _v();
                _(l5W, a6W);
                var t7W = function (b9W, e8W, o0W, gg) {
                    var oBX = _mz(z, 'e', ['useNew', -1, 'log', 20], [], b9W, e8W, gg);
                    var fCX = _mz(
                        z,
                        'nx',
                        ['bind:updateMessageList', 21, 'externalClass', 1, 'index', 2, 'isHelpSeller', 3, 'item', 4, 'supplyActivityNo', 5, 'tracking', 6],
                        [],
                        b9W,
                        e8W,
                        gg
                    );
                    _(oBX, fCX);
                    var cDX = _n('slot');
                    _(oBX, cDX);
                    _(o0W, oBX);
                    return o0W;
                };
                a6W.wxXCkey = 4;
                _2z(z, 18, t7W, e, s, gg, a6W, 'item', 'index', 'index');
                _(lQW, l5W);
            }
            var aRW = _v();
            _(r, aRW);
            if (_oz(z, 28, e, s, gg)) {
                aRW.wxVkey = 1;
                var hEX = _n('v');
                _rz(z, hEX, 'class', 29, e, s, gg);
                var oFX = _v();
                _(hEX, oFX);
                if (_oz(z, 30, e, s, gg)) {
                    oFX.wxVkey = 1;
                    var cGX = _n('bw');
                    _rz(z, cGX, 'hintText', 31, e, s, gg);
                    _(oFX, cGX);
                } else {
                    oFX.wxVkey = 2;
                    var oHX = _n('bw');
                    _rz(z, oHX, 'hintText', 32, e, s, gg);
                    _(oFX, oHX);
                }
                oFX.wxXCkey = 1;
                oFX.wxXCkey = 3;
                oFX.wxXCkey = 3;
                _(aRW, hEX);
            }
            oPW.wxXCkey = 1;
            lQW.wxXCkey = 1;
            lQW.wxXCkey = 3;
            aRW.wxXCkey = 1;
            aRW.wxXCkey = 3;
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
                g = '$gwx19_XC_11';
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
    $gwx19_XC_11();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/c/h/a.wxml'] = [$gwx19_XC_11, './packageHelpSell/c/h/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/c/h/a.wxml'] = $gwx19_XC_11('./packageHelpSell/c/h/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/c/h/a.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'elk{background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);padding:',
            [0, 32],
            '}\n.',
            [1],
            'baf{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'w_{display:flex;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'w_ .',
            [1],
            'a1f{background-color:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;font-size:',
            [0, 26],
            ';height:',
            [0, 58],
            ';line-height:',
            [0, 58],
            ';margin-left:',
            [0, 16],
            ';padding:0 ',
            [0, 16],
            '}\n.',
            [1],
            'w_ .',
            [1],
            'a1f:first-child{margin-left:0}\n.',
            [1],
            'w_ .',
            [1],
            'a1f.',
            [1],
            'lz{background-color:rgba(7,193,96,.12);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'ek7{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'ek7.',
            [1],
            'a82{margin-top:0}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/c/h/a.wxss:1:1)',
        {
            path: './packageHelpSell/c/h/a.wxss'
        }
    );
}
