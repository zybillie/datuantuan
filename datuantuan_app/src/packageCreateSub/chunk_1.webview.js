$gwx11_XC_1 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_1 || [];
        function gz$gwx11_XC_1_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'external-class']);
                Z([
                    a,
                    [3, 'width: '],
                    [[7], [3, 'width']],
                    [3, 'rpx; height:'],
                    [[7], [3, 'width']],
                    [3, 'rpx; border-radius:'],
                    [[7], [3, 'borderRadius']],
                    [3, 'rpx; overflow: hidden']
                ]);
                Z([3, 'width:100%;height:100%;']);
                Z([3, 'aspectFill']);
                Z([
                    [2, '*'],
                    [
                        [2, '/'],
                        [[7], [3, 'width']],
                        [1, 2]
                    ],
                    [1, 3]
                ]);
                Z([[7], [3, 'src']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_1 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_1 = true;
        var x = ['./packageCreateSub/$/ci.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_1_1();
            var eLC = _mz(z, 'v', ['class', 0, 'style', 1], [], e, s, gg);
            var bMC = _n('j');
            var oNC = _mz(z, 'g', ['lazyLoad', -1, 'externalStyle', 2, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], e, s, gg);
            _(bMC, oNC);
            _(eLC, bMC);
            _(r, eLC);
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
                g = '$gwx11_XC_1';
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
    $gwx11_XC_1();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/$/ci.wxml'] = [$gwx11_XC_1, './packageCreateSub/$/ci.wxml'];
} else {
    __wxAppCode__['packageCreateSub/$/ci.wxml'] = $gwx11_XC_1('./packageCreateSub/$/ci.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreateSub/$/ci.wxss'] = setCssToHead([], undefined, {
        path: './packageCreateSub/$/ci.wxss'
    });
}
