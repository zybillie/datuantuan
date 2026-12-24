$gwx4_XC_3 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_3 || [];
        function gz$gwx4_XC_3_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isFocus']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'searchInputText']]
                    ]
                ]);
                Z([3, 'kq']);
                Z([3, 'changeIndex']);
                Z([3, 'kr']);
                Z([[7], [3, 'curRecommendIndex']]);
                Z([3, '5000']);
                Z([[7], [3, 'carouselList']]);
                Z([3, 'index']);
                Z([3, 'ks']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'goodsName']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_3 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_3 = true;
        var x = ['./activityAsy/a/9.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_3_1();
            var fWD = _v();
            _(r, fWD);
            if (_oz(z, 0, e, s, gg)) {
                fWD.wxVkey = 1;
                var cXD = _n('v');
                _rz(z, cXD, 'class', 1, e, s, gg);
                var hYD = _mz(z, 'swiper', ['autoplay', -1, 'circular', -1, 'vertical', -1, 'bindchange', 2, 'class', 1, 'current', 2, 'interval', 3], [], e, s, gg);
                var oZD = _v();
                _(hYD, oZD);
                var c1D = function (l3D, o2D, a4D, gg) {
                    var e6D = _n('swiper-item');
                    var b7D = _n('v');
                    _rz(z, b7D, 'class', 8, l3D, o2D, gg);
                    var o8D = _oz(z, 9, l3D, o2D, gg);
                    _(b7D, o8D);
                    _(e6D, b7D);
                    _(a4D, e6D);
                    return a4D;
                };
                oZD.wxXCkey = 2;
                _2z(z, 6, c1D, e, s, gg, oZD, 'item', 'index', 'index');
                _(cXD, hYD);
                _(fWD, cXD);
            }
            fWD.wxXCkey = 1;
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
                g = '$gwx4_XC_3';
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
    $gwx4_XC_3();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/9.wxml'] = [$gwx4_XC_3, './activityAsy/a/9.wxml'];
} else {
    __wxAppCode__['activityAsy/a/9.wxml'] = $gwx4_XC_3('./activityAsy/a/9.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/9.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'kq .',
            [1],
            'kr{align-items:center;display:flex;flex-direction:row;height:',
            [0, 76],
            ';justify-content:flex-start;margin-left:',
            [0, 78],
            ';position:absolute;width:',
            [0, 604],
            '}\n.',
            [1],
            'kq .',
            [1],
            'kr .',
            [1],
            'ks{color:#9c9c9c;font-size:',
            [0, 32],
            ';height:',
            [0, 76],
            ';line-height:',
            [0, 76],
            ';max-width:',
            [0, 604],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n'
        ],
        undefined,
        {
            path: './activityAsy/a/9.wxss'
        }
    );
}
