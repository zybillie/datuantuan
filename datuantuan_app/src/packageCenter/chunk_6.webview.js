$gwx8_XC_66 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_66 || [];
        function gz$gwx8_XC_66_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_66_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_66_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_66_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '==='],
                    [[7], [3, 'bubbleType']],
                    [[6], [[7], [3, 'BUBBLE_TYPE']], [3, 'SCROLL_UP']]
                ]);
                Z([
                    a,
                    [3, 'vh '],
                    [
                        [2, '?:'],
                        [[7], [3, 'show']],
                        [1, 'h4'],
                        [1, '']
                    ],
                    [3, ' bubble-class']
                ]);
                Z([a, [3, 'q '], z[1][2], z[1][3]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_66_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_66_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_66 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_66 = true;
        var x = ['./packageCenter/$/ce.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_66_1();
            var cMEG = _v();
            _(r, cMEG);
            if (_oz(z, 0, e, s, gg)) {
                cMEG.wxVkey = 1;
                var oNEG = _n('v');
                _rz(z, oNEG, 'class', 1, e, s, gg);
                var lOEG = _n('slot');
                _(oNEG, lOEG);
                _(cMEG, oNEG);
            } else {
                cMEG.wxVkey = 2;
                var aPEG = _n('v');
                _rz(z, aPEG, 'class', 2, e, s, gg);
                var tQEG = _n('slot');
                _(aPEG, tQEG);
                _(cMEG, aPEG);
            }
            cMEG.wxXCkey = 1;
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
                g = '$gwx8_XC_66';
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
    $gwx8_XC_66();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/ce.wxml'] = [$gwx8_XC_66, './packageCenter/$/ce.wxml'];
} else {
    __wxAppCode__['packageCenter/$/ce.wxml'] = $gwx8_XC_66('./packageCenter/$/ce.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/$/ce.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'q{opacity:0;position:relative;transition:opacity .4s}\n.',
            [1],
            'q.',
            [1],
            'h4{opacity:1}\n.',
            [1],
            'vh{overflow:hidden;position:relative;transform:translateY(100%)}\n.',
            [1],
            'vh.',
            [1],
            'h4{animation:scrollUp 3s}\n@keyframes scrollUp{0%{transform:translateY(100%)}\n20%{transform:translateY(0)}\n80%{transform:translateY(0)}\n100%{transform:translateY(-100%)}\n}'
        ],
        undefined,
        {
            path: './packageCenter/$/ce.wxss'
        }
    );
}
