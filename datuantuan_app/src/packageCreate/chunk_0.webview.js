$gwx10_XC_0 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_0 || [];
        function gz$gwx10_XC_0_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1 = [];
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
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_0 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_0 = true;
        var x = ['./packageCreate/$/c0.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_0_1();
            var t92 = _n('v');
            _rz(z, t92, 'class', 0, e, s, gg);
            var bA3 = _n('slot');
            _rz(z, bA3, 'name', 1, e, s, gg);
            _(t92, bA3);
            var oB3 = _n('t');
            _(t92, oB3);
            var e02 = _v();
            _(t92, e02);
            if (_oz(z, 2, e, s, gg)) {
                e02.wxVkey = 1;
                var xC3 = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
                var fE3 = _n('slot');
                _rz(z, fE3, 'name', 5, e, s, gg);
                _(xC3, fE3);
                var oD3 = _v();
                _(xC3, oD3);
                if (_oz(z, 6, e, s, gg)) {
                    oD3.wxVkey = 1;
                    var cF3 = _n('v');
                    _rz(z, cF3, 'class', 7, e, s, gg);
                    var hG3 = _v();
                    _(cF3, hG3);
                    if (_oz(z, 8, e, s, gg)) {
                        hG3.wxVkey = 1;
                        var oH3 = _mz(z, 'v', ['bind:tap', 9, 'class', 1], [], e, s, gg);
                        var oJ3 = _oz(z, 11, e, s, gg);
                        _(oH3, oJ3);
                        var cI3 = _v();
                        _(oH3, cI3);
                        if (_oz(z, 12, e, s, gg)) {
                            cI3.wxVkey = 1;
                            var lK3 = _n('text');
                            var aL3 = _oz(z, 13, e, s, gg);
                            _(lK3, aL3);
                            _(cI3, lK3);
                        }
                        cI3.wxXCkey = 1;
                        _(hG3, oH3);
                    } else if (_oz(z, 14, e, s, gg)) {
                        hG3.wxVkey = 2;
                        var tM3 = _mz(z, 'v', ['bind:tap', 15, 'class', 1], [], e, s, gg);
                        var eN3 = _oz(z, 17, e, s, gg);
                        _(tM3, eN3);
                        _(hG3, tM3);
                    } else if (_oz(z, 18, e, s, gg)) {
                        hG3.wxVkey = 3;
                        var bO3 = _mz(z, 'v', ['bind:tap', 19, 'class', 1], [], e, s, gg);
                        var oP3 = _oz(z, 21, e, s, gg);
                        _(bO3, oP3);
                        _(hG3, bO3);
                        var xQ3 = _mz(z, 'v', ['bind:tap', 22, 'class', 1], [], e, s, gg);
                        var fS3 = _oz(z, 24, e, s, gg);
                        _(xQ3, fS3);
                        var oR3 = _v();
                        _(xQ3, oR3);
                        if (_oz(z, 25, e, s, gg)) {
                            oR3.wxVkey = 1;
                            var cT3 = _n('text');
                            var hU3 = _oz(z, 26, e, s, gg);
                            _(cT3, hU3);
                            _(oR3, cT3);
                        }
                        oR3.wxXCkey = 1;
                        _(hG3, xQ3);
                    }
                    hG3.wxXCkey = 1;
                    _(oD3, cF3);
                }
                var oV3 = _n('t');
                _(xC3, oV3);
                oD3.wxXCkey = 1;
                _(e02, xC3);
            }
            e02.wxXCkey = 1;
            e02.wxXCkey = 3;
            _(r, t92);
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
                g = '$gwx10_XC_0';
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
    $gwx10_XC_0();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/$/c0.wxml'] = [$gwx10_XC_0, './packageCreate/$/c0.wxml'];
} else {
    __wxAppCode__['packageCreate/$/c0.wxml'] = $gwx10_XC_0('./packageCreate/$/c0.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/$/c0.wxss'] = setCssToHead(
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
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/$/c0.wxss:1:390)',
        {
            path: './packageCreate/$/c0.wxss'
        }
    );
}
