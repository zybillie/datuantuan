$gwx4_XC_17 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_17 || [];
        function gz$gwx4_XC_17_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_17_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_17_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_17_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showIcon']]);
                Z([3, 'cf external-class']);
                Z([3, 'openLuckyWheel']);
                Z([
                    a,
                    [3, 'cg '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '==='],
                                [[7], [3, 'chance']],
                                [1, 0]
                            ],
                            [
                                [2, '>'],
                                [[7], [3, 'orderChance']],
                                [1, 0]
                            ]
                        ],
                        [1, 'ch'],
                        [1, '']
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_17_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_17_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_17 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_17 = true;
        var x = ['./activityAsy/a/k.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_17_1();
            var lKO = _v();
            _(r, lKO);
            if (_oz(z, 0, e, s, gg)) {
                lKO.wxVkey = 1;
                var aLO = _n('v');
                _rz(z, aLO, 'class', 1, e, s, gg);
                var tMO = _mz(z, 'v', ['bind:tap', 2, 'class', 1], [], e, s, gg);
                _(aLO, tMO);
                _(lKO, aLO);
            }
            lKO.wxXCkey = 1;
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
                g = '$gwx4_XC_17';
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
    $gwx4_XC_17();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/k.wxml'] = [$gwx4_XC_17, './activityAsy/a/k.wxml'];
} else {
    __wxAppCode__['activityAsy/a/k.wxml'] = $gwx4_XC_17('./activityAsy/a/k.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/k.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'cf{display:flex;justify-content:center}\n.',
            [1],
            'cf .',
            [1],
            'cg{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5540.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 108],
            ';width:',
            [0, 108],
            '}\n.',
            [1],
            'cf .',
            [1],
            'cg.',
            [1],
            'ch{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/adeb.png.slim.png")}\n'
        ],
        undefined,
        {
            path: './activityAsy/a/k.wxss'
        }
    );
}
