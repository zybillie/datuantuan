$gwx4_XC_10 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_10 || [];
        function gz$gwx4_XC_10_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_10_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_10_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_10_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'kA']);
                Z([
                    a,
                    [3, 'ac '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showBall']],
                        [1, 'ae'],
                        [1, 'af']
                    ]
                ]);
                Z([
                    a,
                    [3, 'left: '],
                    [
                        [2, '-'],
                        [[6], [[7], [3, 'pointA']], [3, 'x']],
                        [1, 68]
                    ],
                    [3, 'px; top: '],
                    [
                        [2, '+'],
                        [[6], [[7], [3, 'pointA']], [3, 'y']],
                        [1, 8]
                    ],
                    [3, 'px; transform: translateX('],
                    [[7], [3, 'diffVertical']],
                    [3, 'px); '],
                    [[7], [3, 'animateContainer']]
                ]);
                Z([3, 'ad']);
                Z([a, [3, 'transform: translateY('], [[7], [3, 'diffColumn']], z[2][7], [[7], [3, 'animateBall']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_10_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_10_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_10 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_10 = true;
        var x = ['./activityAsy/a/e.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_10_1();
            var fQJ = _mz(z, 'v', ['bind:transitionend', 0, 'class', 1, 'style', 1], [], e, s, gg);
            var cRJ = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
            _(fQJ, cRJ);
            _(r, fQJ);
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
                g = '$gwx4_XC_10';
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
    $gwx4_XC_10();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/e.wxml'] = [$gwx4_XC_10, './activityAsy/a/e.wxml'];
} else {
    __wxAppCode__['activityAsy/a/e.wxml'] = $gwx4_XC_10('./activityAsy/a/e.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/e.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ac{border-radius:50%;left:80%;pointer-events:none;position:fixed;top:40%;z-index:10001}\n.',
            [1],
            'ac,.',
            [1],
            'ac .',
            [1],
            'ad{height:',
            [0, 36],
            ';width:',
            [0, 36],
            ';will-change:transform}\n.',
            [1],
            'ac .',
            [1],
            'ad{background:#ff6722;border-radius:',
            [0, 18],
            ';display:block;position:absolute}\n.',
            [1],
            'ae{opacity:1}\n.',
            [1],
            'af{opacity:0}\n'
        ],
        undefined,
        {
            path: './activityAsy/a/e.wxss'
        }
    );
}
