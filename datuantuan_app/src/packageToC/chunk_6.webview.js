$gwx14_XC_50 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_50 || [];
        function gz$gwx14_XC_50_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_50_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_50_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_50_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'uq']);
                Z([[7], [3, 'avatars']]);
                Z([3, 'url']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [1, 1]
                    ],
                    [1, 'nV'],
                    [1, '']
                ]);
                Z([
                    a,
                    [3, 'ur '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'firstHidden']],
                        [1, 'uv'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'fadeIn']],
                        [1, 'us'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'moveRight']],
                        [1, 'ut'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'fadeOut']],
                        [1, 'uu'],
                        [1, '']
                    ],
                    [3, ' avatar-wrap-class']
                ]);
                Z([[7], [3, 'index']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'style']], [3, '; width: '], [[7], [3, 'width']], [3, 'px; height: '], [[7], [3, 'width']], [3, 'px']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'url']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_50_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_50_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_50 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_50 = true;
        var x = ['./packageToC/$/cb.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_50_1();
            var oHEF = _n('v');
            _rz(z, oHEF, 'class', 0, e, s, gg);
            var lIEF = _v();
            _(oHEF, lIEF);
            var aJEF = function (eLEF, tKEF, bMEF, gg) {
                var xOEF = _mz(z, 'v', ['bind:transitionend', 3, 'class', 1, 'data-idx', 2, 'style', 3], [], eLEF, tKEF, gg);
                var oPEF = _mz(z, 'g', ['externalClass', 7, 'src', 1], [], eLEF, tKEF, gg);
                _(xOEF, oPEF);
                _(bMEF, xOEF);
                return bMEF;
            };
            lIEF.wxXCkey = 4;
            _2z(z, 1, aJEF, e, s, gg, lIEF, 'item', 'index', 'url');
            _(r, oHEF);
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
                g = '$gwx14_XC_50';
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
    $gwx14_XC_50();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/cb.wxml'] = [$gwx14_XC_50, './packageToC/$/cb.wxml'];
} else {
    __wxAppCode__['packageToC/$/cb.wxml'] = $gwx14_XC_50('./packageToC/$/cb.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/$/cb.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'uq{font-size:0;z-index:0}\n.',
            [1],
            'uq,.',
            [1],
            'ur{position:relative}\n.',
            [1],
            'ur{border:1px solid hsla(0,0%,100%,.5);border-radius:50%;overflow:hidden;transform:scale(1) translateX(0);will-change:opacity,transform}\n.',
            [1],
            'ur,.',
            [1],
            'ur .',
            [1],
            'h{display:inline-block}\n.',
            [1],
            'ur .',
            [1],
            'h{height:100%;width:100%}\n.',
            [1],
            'ur.',
            [1],
            'us{opacity:1}\n.',
            [1],
            'ur.',
            [1],
            'ut{transform:scale(1) translateX(50%);transition:all .6s ease-in-out}\n.',
            [1],
            'ur.',
            [1],
            'uu,.',
            [1],
            'ur.',
            [1],
            'uv{opacity:0}\n.',
            [1],
            'ur.',
            [1],
            'uv{transform:scale(0) translateX(50%)}\n'
        ],
        undefined,
        {
            path: './packageToC/$/cb.wxss'
        }
    );
}
