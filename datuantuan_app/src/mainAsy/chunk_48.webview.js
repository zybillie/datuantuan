$gwx3_XC_45 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_45 || [];
        function gz$gwx3_XC_45_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'onClose']);
                Z([3, 'inner']);
                Z([3, 'bx7']);
                Z([3, 'bx8']);
                Z([[7], [3, 'displayImages']]);
                Z([3, 'index']);
                Z([3, 'bx9']);
                Z([3, 'aspectFit']);
                Z([[7], [3, 'item']]);
                Z([3, 'bx_']);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[7], [3, 'extraCount']],
                        [1, 0]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [
                            [2, '-'],
                            [[6], [[7], [3, 'displayImages']], [3, 'length']],
                            [1, 1]
                        ]
                    ]
                ]);
                Z([3, 'bx-']);
                Z([a, [3, ' +'], [[7], [3, 'extraCount']], [3, ' ']]);
                Z([3, 'bya']);
                Z([a, [[7], [3, 'title']]]);
                Z([3, 'byb']);
                Z([a, [[7], [3, 'desc']]]);
                Z([3, 'onConfirm']);
                Z([3, 'byc']);
                Z([3, '去重新开团']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_45 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_45 = true;
        var x = ['./mainAsy/a/c1/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_45_1();
            var fG8 = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var cH8 = _n('v');
            _rz(z, cH8, 'class', 2, e, s, gg);
            var hI8 = _n('v');
            _rz(z, hI8, 'class', 3, e, s, gg);
            var oJ8 = _v();
            _(hI8, oJ8);
            var cK8 = function (lM8, oL8, aN8, gg) {
                var eP8 = _n('v');
                _rz(z, eP8, 'class', 6, lM8, oL8, gg);
                var oR8 = _mz(z, 'a', ['mode', 7, 'src', 1, 'vClass', 2], [], lM8, oL8, gg);
                _(eP8, oR8);
                var bQ8 = _v();
                _(eP8, bQ8);
                if (_oz(z, 10, lM8, oL8, gg)) {
                    bQ8.wxVkey = 1;
                    var xS8 = _n('v');
                    _rz(z, xS8, 'class', 11, lM8, oL8, gg);
                    var oT8 = _oz(z, 12, lM8, oL8, gg);
                    _(xS8, oT8);
                    _(bQ8, xS8);
                }
                bQ8.wxXCkey = 1;
                _(aN8, eP8);
                return aN8;
            };
            oJ8.wxXCkey = 4;
            _2z(z, 4, cK8, e, s, gg, oJ8, 'item', 'index', 'index');
            _(cH8, hI8);
            var fU8 = _n('v');
            _rz(z, fU8, 'class', 13, e, s, gg);
            var cV8 = _oz(z, 14, e, s, gg);
            _(fU8, cV8);
            _(cH8, fU8);
            var hW8 = _n('v');
            _rz(z, hW8, 'class', 15, e, s, gg);
            var oX8 = _oz(z, 16, e, s, gg);
            _(hW8, oX8);
            _(cH8, hW8);
            var cY8 = _mz(z, 'v', ['bindtap', 17, 'class', 1], [], e, s, gg);
            var oZ8 = _oz(z, 19, e, s, gg);
            _(cY8, oZ8);
            _(cH8, cY8);
            _(fG8, cH8);
            _(r, fG8);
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
                g = '$gwx3_XC_45';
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
    $gwx3_XC_45();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/c1/a.wxml'] = [$gwx3_XC_45, './mainAsy/a/c1/a.wxml'];
} else {
    __wxAppCode__['mainAsy/a/c1/a.wxml'] = $gwx3_XC_45('./mainAsy/a/c1/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/c1/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bx7{align-items:center;background-color:#fff;border-radius:',
            [0, 16],
            ';box-sizing:border-box;display:flex;flex-direction:column;height:',
            [0, 598],
            ';padding:',
            [0, 72],
            ' ',
            [0, 40],
            ' ',
            [0, 40],
            ';position:relative;width:',
            [0, 580],
            '}\n.',
            [1],
            'bx7 .',
            [1],
            'bx8{display:flex;justify-content:center}\n.',
            [1],
            'bx7 .',
            [1],
            'bx9{height:',
            [0, 144],
            ';position:relative;width:',
            [0, 144],
            '}\n.',
            [1],
            'bx7 .',
            [1],
            'bx9 + .',
            [1],
            'bx9{margin-left:',
            [0, 12],
            '}\n.',
            [1],
            'bx7 .',
            [1],
            'bx_{background-color:#fff;border:',
            [0, 2],
            ' solid #e6e6e6;border-radius:',
            [0, 12],
            ';box-sizing:border-box;height:',
            [0, 144],
            ';width:',
            [0, 144],
            '}\n.',
            [1],
            'bx7 .',
            [1],
            'bx-{align-items:center;background-color:rgba(0,0,0,.5);border-radius:',
            [0, 12],
            ';color:#fff;display:flex;font-size:',
            [0, 46],
            ';height:100%;justify-content:center;left:0;position:absolute;top:0;width:100%}\n.',
            [1],
            'bx7 .',
            [1],
            'bya{color:#151516;font-size:',
            [0, 34],
            ';font-weight:500;line-height:',
            [0, 46],
            ';margin-top:',
            [0, 32],
            ';text-align:center}\n.',
            [1],
            'bx7 .',
            [1],
            'byb{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';margin-top:',
            [0, 16],
            ';max-height:',
            [0, 126],
            ';overflow:hidden;text-align:center}\n.',
            [1],
            'bx7 .',
            [1],
            'byc{background-color:#07c160;border-radius:',
            [0, 8],
            ';bottom:',
            [0, 40],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';left:',
            [0, 40],
            ';line-height:',
            [0, 90],
            ';position:absolute;right:',
            [0, 40],
            ';text-align:center}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/c1/a.wxss'
        }
    );
}
