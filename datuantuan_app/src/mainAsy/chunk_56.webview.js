$gwx3_XC_54 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_54 || [];
        function gz$gwx3_XC_54_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_54_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_54_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_54_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'nf']);
                Z([3, 'p-']);
                Z([[7], [3, 'hidden']]);
                Z([3, 's5']);
                Z([a, [3, ' '], [[7], [3, 'title']], [3, ' ']]);
                Z([a, [3, 'height: '], [[7], [3, 'alertHeightRpx']], [3, 'rpx']]);
                Z([3, 'heightFix']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/1148.gif']]]);
                Z([3, 'a0p']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_54_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_54_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_54 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_54 = true;
        var x = ['./mainAsy/a/cf.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_54_1();
            var bYDB = _mz(z, 'view', ['bind:tap', 0, 'class', 1, 'hidden', 1], [], e, s, gg);
            var oZDB = _n('v');
            _rz(z, oZDB, 'class', 3, e, s, gg);
            var x1DB = _oz(z, 4, e, s, gg);
            _(oZDB, x1DB);
            _(bYDB, oZDB);
            var o2DB = _mz(z, 'a', ['externalStyle', 5, 'mode', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
            _(bYDB, o2DB);
            _(r, bYDB);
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
                g = '$gwx3_XC_54';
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
    $gwx3_XC_54();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cf.wxml'] = [$gwx3_XC_54, './mainAsy/a/cf.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cf.wxml'] = $gwx3_XC_54('./mainAsy/a/cf.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/cf.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'p-{align-items:center;animation:fadeInAnimation 1s ease;background-color:rgba(0,0,0,.9);display:flex;flex-direction:column;height:100vh;justify-content:flex-start;left:0;position:fixed;top:0;width:100vw;z-index:99998}\n@keyframes fadeInAnimation{0%{opacity:0}\n100%{opacity:1}\n}.',
            [1],
            's5{color:#fff;font-size:',
            [0, 32],
            ';font-weight:500;height:',
            [0, 32],
            ';line-height:',
            [0, 30],
            ';margin-bottom:',
            [0, 20],
            ';margin-top:',
            [0, 170],
            ';text-align:center}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/cf.wxss'
        }
    );
}
