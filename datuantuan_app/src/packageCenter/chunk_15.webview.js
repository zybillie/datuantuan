$gwx8_XC_17 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_17 || [];
        function gz$gwx8_XC_17_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'sk']);
                Z([[7], [3, 'enableFlex']]);
                Z([3, 'tabs']);
                Z([[7], [3, 'scrollLeft']]);
                Z([[7], [3, 'scrollTop']]);
                Z([[7], [3, 'scrollWithAnimation']]);
                Z([[7], [3, 'scrollX']]);
                Z([[7], [3, 'scrollY']]);
                Z([
                    [2, '+'],
                    [
                        [2, '?:'],
                        [[7], [3, 'enableFlex']],
                        [1, 'display: flex;'],
                        [1, '']
                    ],
                    [[7], [3, 'wrapStyle']]
                ]);
                Z([1, false]);
                Z([3, 'tabs-wrap']);
                Z(z[8]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1;
        }
        function gz$gwx8_XC_17_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'tl']);
                Z([3, 'tab-item-wrap']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_2;
        }
        function gz$gwx8_XC_17_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '历史生成记录']);
                Z([3, 'daz']);
                Z([3, 'da0']);
                Z([3, 'height: 60rpx;']);
                Z([3, 'width: 32rpx;']);
                Z([[7], [3, 'TAB_LIST']]);
                Z([3, 'index']);
                Z([[7], [3, 'index']]);
                Z([3, 'switchTab']);
                Z([
                    a,
                    [3, 'tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'currentIdx']],
                            [[7], [3, 'index']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z(z[8]);
                Z([[6], [[7], [3, 'item']], [3, 'key']]);
                Z([[6], [[7], [3, 'item']], [3, 'type']]);
                Z([
                    [2, '+'],
                    [1, 'tab'],
                    [[7], [3, 'index']]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [
                            [2, '-'],
                            [[6], [[7], [3, 'TAB_LIST']], [3, 'length']],
                            [1, 1]
                        ]
                    ],
                    [1, 'margin-right:0'],
                    [1, '']
                ]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'text']]]);
                Z(z[5]);
                Z([
                    [2, '&&'],
                    [
                        [2, '<='],
                        [[6], [[7], [3, 'schemeList']], [3, 'length']],
                        [1, 0]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'schemeHasMore']]
                    ]
                ]);
                Z([3, 'a9p']);
                Z([a, [3, 'height: calc(100vh - '], [[7], [3, 'navBarHeight']], [3, 'px - 96rpx);']]);
                Z([3, 'um']);
                Z([3, 'bl4']);
                Z([3, 'acs']);
                Z([
                    a,
                    [3, '没有可用的'],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'type']],
                            [[6], [[7], [3, 'LINK_TYPE']], [3, 'GROUP_PASSWORD']]
                        ],
                        [1, '团口令'],
                        [1, '链接']
                    ]
                ]);
                Z([3, 'up']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'schemeList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'acj']);
                Z([3, 'loadMoreScheme']);
                Z([[7], [3, 'schemeHasMore']]);
                Z([3, '']);
                Z([[7], [3, 'schemeList']]);
                Z(z[7]);
                Z([[7], [3, 'item']]);
                Z([3, 'c7i']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_3);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_17 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_17 = true;
        var x = ['./packageCenter/$/eq.wxml', './packageCenter/$/mx.wxml', './packageCenter/pages/promoLinkHistory/promoLinkHistory.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_17_1();
            var hEND = _mz(
                z,
                'scroll-view',
                ['bindscroll', 0, 'enableFlex', 1, 'id', 1, 'scrollLeft', 2, 'scrollTop', 3, 'scrollWithAnimation', 4, 'scrollX', 5, 'scrollY', 6, 'style', 7, 'throttle', 8],
                [],
                e,
                s,
                gg
            );
            var oFND = _mz(z, 'v', ['id', 10, 'style', 1], [], e, s, gg);
            var cGND = _n('slot');
            _(oFND, cGND);
            _(hEND, oFND);
            _(r, hEND);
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
            var z = gz$gwx8_XC_17_2();
            var lIND = _mz(z, 'v', ['bind:tap', 0, 'id', 1], [], e, s, gg);
            var aJND = _n('slot');
            _(lIND, aJND);
            _(r, lIND);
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
            var z = gz$gwx8_XC_17_3();
            var eLND = _n('r');
            _rz(z, eLND, 'style', 0, e, s, gg);
            var bMND = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eLND, bMND);
            var oNND = _n('v');
            _rz(z, oNND, 'class', 2, e, s, gg);
            var oPND = _n('v');
            _rz(z, oPND, 'class', 3, e, s, gg);
            var fQND = _mz(z, 'do', ['enableFlex', -1, 'scrollWithAnimation', -1, 'scrollXAnchor', -1, 'wrapStyle', 4], [], e, s, gg);
            var cRND = _n('v');
            _rz(z, cRND, 'style', 5, e, s, gg);
            _(fQND, cRND);
            var hSND = _v();
            _(fQND, hSND);
            var oTND = function (oVND, cUND, lWND, gg) {
                var tYND = _n('kt');
                _rz(z, tYND, 'key', 8, oVND, cUND, gg);
                var eZND = _mz(z, 'v', ['bindtap', 9, 'class', 1, 'data-idx', 2, 'data-tab', 3, 'data-type', 4, 'id', 5, 'style', 6], [], oVND, cUND, gg);
                var b1ND = _n('text');
                var o2ND = _oz(z, 16, oVND, cUND, gg);
                _(b1ND, o2ND);
                _(eZND, b1ND);
                _(tYND, eZND);
                _(lWND, tYND);
                return lWND;
            };
            hSND.wxXCkey = 4;
            _2z(z, 6, oTND, e, s, gg, hSND, 'item', 'index', 'index');
            var x3ND = _n('v');
            _rz(z, x3ND, 'style', 17, e, s, gg);
            _(fQND, x3ND);
            _(oPND, fQND);
            _(oNND, oPND);
            var xOND = _v();
            _(oNND, xOND);
            if (_oz(z, 18, e, s, gg)) {
                xOND.wxVkey = 1;
                var o4ND = _mz(z, 'v', ['class', 19, 'style', 1], [], e, s, gg);
                var f5ND = _n('v');
                _rz(z, f5ND, 'class', 21, e, s, gg);
                _(o4ND, f5ND);
                var c6ND = _n('v');
                _rz(z, c6ND, 'class', 22, e, s, gg);
                _(o4ND, c6ND);
                var h7ND = _n('v');
                _rz(z, h7ND, 'class', 23, e, s, gg);
                var o8ND = _oz(z, 24, e, s, gg);
                _(h7ND, o8ND);
                _(o4ND, h7ND);
                var c9ND = _n('v');
                _rz(z, c9ND, 'class', 25, e, s, gg);
                _(o4ND, c9ND);
                _(xOND, o4ND);
            } else if (_oz(z, 26, e, s, gg)) {
                xOND.wxVkey = 2;
                var o0ND = _n('v');
                _rz(z, o0ND, 'class', 27, e, s, gg);
                var lAOD = _mz(z, 's', ['bind:loadMore', 28, 'hasMore', 1, 'noMoreText', 2], [], e, s, gg);
                var aBOD = _v();
                _(lAOD, aBOD);
                var tCOD = function (bEOD, eDOD, oFOD, gg) {
                    var oHOD = _n('ks');
                    _rz(z, oHOD, 'schemeData', 33, bEOD, eDOD, gg);
                    _(oFOD, oHOD);
                    return oFOD;
                };
                aBOD.wxXCkey = 4;
                _2z(z, 31, tCOD, e, s, gg, aBOD, 'item', 'index', 'index');
                _(o0ND, lAOD);
                var fIOD = _n('v');
                _rz(z, fIOD, 'class', 34, e, s, gg);
                _(o0ND, fIOD);
                _(xOND, o0ND);
            }
            var cJOD = _n('t');
            _(oNND, cJOD);
            xOND.wxXCkey = 1;
            xOND.wxXCkey = 3;
            _(eLND, oNND);
            _(r, eLND);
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
                g = '$gwx8_XC_17';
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
    $gwx8_XC_17();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/eq.wxml'] = [$gwx8_XC_17, './packageCenter/$/eq.wxml'];
} else {
    __wxAppCode__['packageCenter/$/eq.wxml'] = $gwx8_XC_17('./packageCenter/$/eq.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/mx.wxml'] = [$gwx8_XC_17, './packageCenter/$/mx.wxml'];
} else {
    __wxAppCode__['packageCenter/$/mx.wxml'] = $gwx8_XC_17('./packageCenter/$/mx.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/promoLinkHistory/promoLinkHistory.wxml'] = [$gwx8_XC_17, './packageCenter/pages/promoLinkHistory/promoLinkHistory.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/promoLinkHistory/promoLinkHistory.wxml'] = $gwx8_XC_17('./packageCenter/pages/promoLinkHistory/promoLinkHistory.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/$/eq.wxss'] = setCssToHead([], undefined, {
        path: './packageCenter/$/eq.wxss'
    });
    __wxAppCode__['packageCenter/$/mx.wxss'] = setCssToHead([], undefined, {
        path: './packageCenter/$/mx.wxss'
    });
    __wxAppCode__['packageCenter/pages/promoLinkHistory/promoLinkHistory.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'daz{background-color:#fff;height:100vh}\n.',
            [1],
            'da0{border-bottom:1px solid rgba(0,0,0,.03);padding:',
            [0, 18],
            ' 0}\n.',
            [1],
            'tab-item{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;flex-shrink:0;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';justify-content:center;margin-right:',
            [0, 16],
            ';padding:',
            [0, 16],
            ';white-space:nowrap}\n.',
            [1],
            'tab-item wx-text{height:',
            [0, 60],
            ';line-height:',
            [0, 60],
            '}\n.',
            [1],
            'tab-item.',
            [1],
            'lz{background-color:rgba(7,193,96,.12);color:#07c160}\n.',
            [1],
            'c7i{background-color:#fff;height:',
            [0, 32],
            ';transform:translateY(',
            [0, -2],
            ');width:100%}\n.',
            [1],
            'a9p{align-items:center;display:flex;flex-direction:column;justify-content:flex-start}\n.',
            [1],
            'a9p .',
            [1],
            'bl4{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/9098.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 260],
            ';width:',
            [0, 260],
            '}\n.',
            [1],
            'a9p .',
            [1],
            'acs{color:#9c9c9c;font-size:',
            [0, 26],
            '}\n.',
            [1],
            'um{flex:1}\n.',
            [1],
            'up{flex:2}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/promoLinkHistory/promoLinkHistory.wxss:1:332)',
        {
            path: './packageCenter/pages/promoLinkHistory/promoLinkHistory.wxss'
        }
    );
}
