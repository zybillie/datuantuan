$gwx11_XC_0 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_0 || [];
        function gz$gwx11_XC_0_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'gk container-class']);
                Z([3, 'main']);
                Z([
                    [2, '!'],
                    [[7], [3, 'noBottom']]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'type']],
                        [1, '']
                    ],
                    [1, ''],
                    [1, 's-']
                ]);
                Z([a, [3, 'z-index: '], [[7], [3, 'zIndex']], [3, ';']]);
                Z([3, 'body']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'type']],
                    [1, 'none']
                ]);
                Z([3, 'z']);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'confirm']
                ]);
                Z([3, 'confirm']);
                Z([
                    a,
                    [3, 'zw confirm-class btn zv '],
                    [
                        [2, '?:'],
                        [[7], [3, 'okDisable']],
                        [1, 'ab'],
                        [1, '']
                    ]
                ]);
                Z([a, [[7], [3, 'okText']]]);
                Z([[7], [3, 'okTextTips']]);
                Z([a, [[7], [3, 'okTextTips']]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'cancel']
                ]);
                Z([3, 'cancel']);
                Z([
                    a,
                    [3, 'zx cancel-class btn zv '],
                    [
                        [2, '?:'],
                        [[7], [3, 'cancelDisable']],
                        [1, 'ab'],
                        [1, '']
                    ]
                ]);
                Z([a, [[7], [3, 'cancelText']]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'cancel-confirm']
                ]);
                Z(z[15]);
                Z([a, [3, 'zx cancel-class btn '], z[16][2]]);
                Z([a, z[17][1]]);
                Z(z[9]);
                Z([a, [3, 'zw confirm-class btn '], z[10][2]]);
                Z([a, z[11][1]]);
                Z(z[12]);
                Z([a, z[13][1]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_0 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_0 = true;
        var x = ['./packageCreateSub/$/c0.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_0_1();
            var xWB = _n('v');
            _rz(z, xWB, 'class', 0, e, s, gg);
            var fYB = _n('slot');
            _rz(z, fYB, 'name', 1, e, s, gg);
            _(xWB, fYB);
            var cZB = _n('t');
            _(xWB, cZB);
            var oXB = _v();
            _(xWB, oXB);
            if (_oz(z, 2, e, s, gg)) {
                oXB.wxVkey = 1;
                var h1B = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
                var c3B = _n('slot');
                _rz(z, c3B, 'name', 5, e, s, gg);
                _(h1B, c3B);
                var o2B = _v();
                _(h1B, o2B);
                if (_oz(z, 6, e, s, gg)) {
                    o2B.wxVkey = 1;
                    var o4B = _n('v');
                    _rz(z, o4B, 'class', 7, e, s, gg);
                    var l5B = _v();
                    _(o4B, l5B);
                    if (_oz(z, 8, e, s, gg)) {
                        l5B.wxVkey = 1;
                        var a6B = _mz(z, 'v', ['bind:tap', 9, 'class', 1], [], e, s, gg);
                        var e8B = _oz(z, 11, e, s, gg);
                        _(a6B, e8B);
                        var t7B = _v();
                        _(a6B, t7B);
                        if (_oz(z, 12, e, s, gg)) {
                            t7B.wxVkey = 1;
                            var b9B = _n('text');
                            var o0B = _oz(z, 13, e, s, gg);
                            _(b9B, o0B);
                            _(t7B, b9B);
                        }
                        t7B.wxXCkey = 1;
                        _(l5B, a6B);
                    } else if (_oz(z, 14, e, s, gg)) {
                        l5B.wxVkey = 2;
                        var xAC = _mz(z, 'v', ['bind:tap', 15, 'class', 1], [], e, s, gg);
                        var oBC = _oz(z, 17, e, s, gg);
                        _(xAC, oBC);
                        _(l5B, xAC);
                    } else if (_oz(z, 18, e, s, gg)) {
                        l5B.wxVkey = 3;
                        var fCC = _mz(z, 'v', ['bind:tap', 19, 'class', 1], [], e, s, gg);
                        var cDC = _oz(z, 21, e, s, gg);
                        _(fCC, cDC);
                        _(l5B, fCC);
                        var hEC = _mz(z, 'v', ['bind:tap', 22, 'class', 1], [], e, s, gg);
                        var cGC = _oz(z, 24, e, s, gg);
                        _(hEC, cGC);
                        var oFC = _v();
                        _(hEC, oFC);
                        if (_oz(z, 25, e, s, gg)) {
                            oFC.wxVkey = 1;
                            var oHC = _n('text');
                            var lIC = _oz(z, 26, e, s, gg);
                            _(oHC, lIC);
                            _(oFC, oHC);
                        }
                        oFC.wxXCkey = 1;
                        _(l5B, hEC);
                    }
                    l5B.wxXCkey = 1;
                    _(o2B, o4B);
                }
                var aJC = _n('t');
                _(h1B, aJC);
                o2B.wxXCkey = 1;
                _(oXB, h1B);
            }
            oXB.wxXCkey = 1;
            oXB.wxXCkey = 3;
            _(r, xWB);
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
                g = '$gwx11_XC_0';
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
    $gwx11_XC_0();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/$/c0.wxml'] = [$gwx11_XC_0, './packageCreateSub/$/c0.wxml'];
} else {
    __wxAppCode__['packageCreateSub/$/c0.wxml'] = $gwx11_XC_0('./packageCreateSub/$/c0.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreateSub/$/c0.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gk{height:100%;padding-bottom:',
            [0, 138],
            '}\n.',
            [1],
            'gk,.',
            [1],
            's-{width:100%}\n.',
            [1],
            's-{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;position:fixed}\n.',
            [1],
            'ab{opacity:.3}\n.',
            [1],
            'z{align-items:center;display:flex;justify-content:space-between;padding:',
            [0, 24],
            '}\n.',
            [1],
            'zv{flex:1}\n.',
            [1],
            'btn{align-items:center;border-radius:',
            [0, 8],
            ';display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:1;width:',
            [0, 340],
            '}\n.',
            [1],
            'btn wx-text{font-size:',
            [0, 26],
            '}\n.',
            [1],
            'zw{background-color:var(--theme-color-green,#07c160);color:#fff}\n.',
            [1],
            'zx{border:1px solid var(--theme-color-green,#07c160);color:var(--theme-color-green,#07c160)}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreateSub/$/c0.wxss:1:390)',
        {
            path: './packageCreateSub/$/c0.wxss'
        }
    );
}
