$gwx3_XC_84 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_84 || [];
        function gz$gwx3_XC_84_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_84_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_84_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_84_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'gm wrap-class']);
                Z([[7], [3, 'MAX_STAR_NUMBER']]);
                Z([3, '*this']);
                Z([3, 'afX']);
                Z([
                    a,
                    [3, 'a4a star-class '],
                    [
                        [2, '?:'],
                        [
                            [2, '<='],
                            [
                                [2, '+'],
                                [[7], [3, 'index']],
                                [1, 1]
                            ],
                            [[7], [3, 'value']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '+'],
                    [[7], [3, 'index']],
                    [1, 1]
                ]);
                Z([[6], [[7], [3, 'COMMENTS_LEVEL_MAP']], [[7], [3, 'value']]]);
                Z([3, 'a4b text-class']);
                Z([a, [3, ' '], [[6], [[7], [3, 'COMMENTS_LEVEL_MAP']], [[7], [3, 'value']]], [3, ' ']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_84_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_84_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_84 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_84 = true;
        var x = ['./mainAsy/a/f.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_84_1();
            var oJ2B = _n('v');
            _rz(z, oJ2B, 'class', 0, e, s, gg);
            var aL2B = _v();
            _(oJ2B, aL2B);
            var tM2B = function (bO2B, eN2B, oP2B, gg) {
                var oR2B = _mz(z, 'v', ['bind:tap', 3, 'class', 1, 'data-value', 2], [], bO2B, eN2B, gg);
                _(oP2B, oR2B);
                return oP2B;
            };
            aL2B.wxXCkey = 2;
            _2z(z, 1, tM2B, e, s, gg, aL2B, 'item', 'index', '*this');
            var lK2B = _v();
            _(oJ2B, lK2B);
            if (_oz(z, 6, e, s, gg)) {
                lK2B.wxVkey = 1;
                var fS2B = _n('v');
                _rz(z, fS2B, 'class', 7, e, s, gg);
                var cT2B = _oz(z, 8, e, s, gg);
                _(fS2B, cT2B);
                _(lK2B, fS2B);
            }
            lK2B.wxXCkey = 1;
            _(r, oJ2B);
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
                g = '$gwx3_XC_84';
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
    $gwx3_XC_84();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/f.wxml'] = [$gwx3_XC_84, './mainAsy/a/f.wxml'];
} else {
    __wxAppCode__['mainAsy/a/f.wxml'] = $gwx3_XC_84('./mainAsy/a/f.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/f.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gm{align-items:center;display:flex}\n.',
            [1],
            'gm .',
            [1],
            'a4a{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0a28.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 56],
            ';width:',
            [0, 56],
            '}\n.',
            [1],
            'gm .',
            [1],
            'a4a.',
            [1],
            'lz{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/2049.png.slim.png")}\n.',
            [1],
            'gm .',
            [1],
            'a4a:not(:first-of-type){margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'gm .',
            [1],
            'a4b{color:#9c9c9c;font-size:',
            [0, 26],
            ';margin-left:',
            [0, 24],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/f.wxss'
        }
    );
}
