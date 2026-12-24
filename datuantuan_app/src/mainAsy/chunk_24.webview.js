$gwx3_XC_19 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_19 || [];
        function gz$gwx3_XC_19_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'a6f']);
                Z([3, 't']);
                Z([a, [[7], [3, 'title']]]);
                Z([3, 'dd']);
                Z([a, [[7], [3, 'content']]]);
                Z(z[0]);
                Z([3, 'btn']);
                Z([3, ' 知道了 ']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_19 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_19 = true;
        var x = ['./mainAsy/a/bc.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_19_1();
            var oJP = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var fKP = _n('v');
            _rz(z, fKP, 'class', 2, e, s, gg);
            var cLP = _n('v');
            _rz(z, cLP, 'class', 3, e, s, gg);
            var hMP = _oz(z, 4, e, s, gg);
            _(cLP, hMP);
            _(fKP, cLP);
            var oNP = _n('v');
            _rz(z, oNP, 'class', 5, e, s, gg);
            var cOP = _oz(z, 6, e, s, gg);
            _(oNP, cOP);
            _(fKP, oNP);
            var oPP = _mz(z, 'v', ['bindtap', 7, 'class', 1], [], e, s, gg);
            var lQP = _oz(z, 9, e, s, gg);
            _(oPP, lQP);
            _(fKP, oPP);
            _(oJP, fKP);
            _(r, oJP);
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
                g = '$gwx3_XC_19';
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
    $gwx3_XC_19();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bc.wxml'] = [$gwx3_XC_19, './mainAsy/a/bc.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bc.wxml'] = $gwx3_XC_19('./mainAsy/a/bc.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/bc.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a6f{align-items:center;background:#fff;border-radius:',
            [0, 8],
            ';display:flex;flex-direction:column;font-size:',
            [0, 24],
            ';height:auto;padding:',
            [0, 48],
            ' 0;width:',
            [0, 580],
            '}\n.',
            [1],
            'a6f .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';margin-bottom:',
            [0, 24],
            ';text-align:center}\n.',
            [1],
            'a6f .',
            [1],
            'dd{color:#9c9c9c;font-size:',
            [0, 30],
            ';line-height:',
            [0, 40],
            ';margin-bottom:',
            [0, 40],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'a6f .',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 500],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/bc.wxss'
        }
    );
}
