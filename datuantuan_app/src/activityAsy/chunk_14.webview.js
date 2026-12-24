$gwx4_XC_6 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_6 || [];
        function gz$gwx4_XC_6_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'gm']);
                Z([3, 'imgLoadFinish']);
                Z([3, 'handlePreviewImage']);
                Z([3, 'aspectFill']);
                Z([[7], [3, 'url']]);
                Z([[7], [3, 'showMask']]);
                Z([3, 'k2']);
                Z(z[2]);
                Z([3, 'wx/d7b5']);
                Z([3, 'k3']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_6 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_6 = true;
        var x = ['./activityAsy/a/bb.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_6_1();
            var xYG = _n('v');
            _rz(z, xYG, 'class', 0, e, s, gg);
            var f1G = _mz(z, 'a', ['bind:imgLoadFinish', 1, 'bind:tap', 1, 'mode', 2, 'src', 3], [], e, s, gg);
            _(xYG, f1G);
            var oZG = _v();
            _(xYG, oZG);
            if (_oz(z, 5, e, s, gg)) {
                oZG.wxVkey = 1;
                var c2G = _n('v');
                _rz(z, c2G, 'class', 6, e, s, gg);
                var h3G = _mz(z, 'a', ['bind:tap', 7, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(c2G, h3G);
                _(oZG, c2G);
            }
            oZG.wxXCkey = 1;
            oZG.wxXCkey = 3;
            _(r, xYG);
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
                g = '$gwx4_XC_6';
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
    $gwx4_XC_6();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/bb.wxml'] = [$gwx4_XC_6, './activityAsy/a/bb.wxml'];
} else {
    __wxAppCode__['activityAsy/a/bb.wxml'] = $gwx4_XC_6('./activityAsy/a/bb.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/bb.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gm{display:inline-block;height:100%;position:relative;width:100%}\n.',
            [1],
            'gm .',
            [1],
            'k2{align-items:center;background-color:#fff;bottom:0;display:flex;justify-content:center;left:0;position:absolute;right:0;top:0}\n.',
            [1],
            'gm .',
            [1],
            'k2 .',
            [1],
            'k3{animation:loading-animation-imageWithLoadMask 1s linear 0s infinite;height:',
            [0, 40],
            '!important;width:',
            [0, 40],
            '!important}\n@keyframes loading-animation-imageWithLoadMask{0%{transform:rotateZ(0deg)}\n100%{transform:rotateZ(1turn)}\n}'
        ],
        undefined,
        {
            path: './activityAsy/a/bb.wxss'
        }
    );
}
