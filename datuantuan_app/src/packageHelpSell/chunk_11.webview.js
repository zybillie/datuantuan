$gwx19_XC_3 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_3 || [];
        function gz$gwx19_XC_3_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_3_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_3_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_3_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'a1p tag-list-class']);
                Z([[7], [3, 'tagList']]);
                Z([3, 'index']);
                Z([3, 'a02']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_3_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_3_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_3 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_3 = true;
        var x = ['./packageHelpSell/$/er.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_3_1();
            var h5L = _n('v');
            _rz(z, h5L, 'class', 0, e, s, gg);
            var o6L = _v();
            _(h5L, o6L);
            var c7L = function (l9L, o8L, a0L, gg) {
                var eBM = _mz(z, 'b_', ['externalClass', 3, 'index', 1, 'item', 2], [], l9L, o8L, gg);
                _(a0L, eBM);
                return a0L;
            };
            o6L.wxXCkey = 4;
            _2z(z, 1, c7L, e, s, gg, o6L, 'item', 'index', 'index');
            var bCM = _n('slot');
            _(h5L, bCM);
            _(r, h5L);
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
                g = '$gwx19_XC_3';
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
    $gwx19_XC_3();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/$/er.wxml'] = [$gwx19_XC_3, './packageHelpSell/$/er.wxml'];
} else {
    __wxAppCode__['packageHelpSell/$/er.wxml'] = $gwx19_XC_3('./packageHelpSell/$/er.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/$/er.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a1p{align-items:center;display:flex;flex-wrap:wrap;justify-content:flex-start;margin-bottom:',
            [0, -8],
            '}\n.',
            [1],
            'a1p .',
            [1],
            'a02{margin-bottom:',
            [0, 8],
            ';margin-right:',
            [0, 8],
            '}\n'
        ],
        undefined,
        {
            path: './packageHelpSell/$/er.wxss'
        }
    );
}
