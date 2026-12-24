$gwx3_XC_26 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_26 || [];
        function gz$gwx3_XC_26_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showNoticeModal']]);
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'a5p']);
                Z([3, 'abi']);
                Z([3, '该品牌有新增商品，是否自动添加至团购内？']);
                Z([3, 'a6z']);
                Z(z[1]);
                Z([3, 'btn u6']);
                Z([3, '否']);
                Z([3, 'confirm']);
                Z([3, 'btn lm']);
                Z([3, '是']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_26 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_26 = true;
        var x = ['./mainAsy/a/bj.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_26_1();
            var bQT = _v();
            _(r, bQT);
            if (_oz(z, 0, e, s, gg)) {
                bQT.wxVkey = 1;
                var oRT = _mz(z, 'c', ['bind:close', 1, 'showClose', 1], [], e, s, gg);
                var xST = _n('v');
                _rz(z, xST, 'class', 3, e, s, gg);
                var oTT = _n('v');
                _rz(z, oTT, 'class', 4, e, s, gg);
                var fUT = _oz(z, 5, e, s, gg);
                _(oTT, fUT);
                _(xST, oTT);
                var cVT = _n('v');
                _rz(z, cVT, 'class', 6, e, s, gg);
                var hWT = _mz(z, 'v', ['bind:tap', 7, 'class', 1], [], e, s, gg);
                var oXT = _oz(z, 9, e, s, gg);
                _(hWT, oXT);
                _(cVT, hWT);
                var cYT = _mz(z, 'v', ['bind:tap', 10, 'class', 1], [], e, s, gg);
                var oZT = _oz(z, 12, e, s, gg);
                _(cYT, oZT);
                _(cVT, cYT);
                _(xST, cVT);
                _(oRT, xST);
                _(bQT, oRT);
            }
            bQT.wxXCkey = 1;
            bQT.wxXCkey = 3;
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
                g = '$gwx3_XC_26';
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
    $gwx3_XC_26();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bj.wxml'] = [$gwx3_XC_26, './mainAsy/a/bj.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bj.wxml'] = $gwx3_XC_26('./mainAsy/a/bj.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/bj.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a5p{background:#fff;border-radius:',
            [0, 16],
            ';overflow:hidden;width:',
            [0, 590],
            '}\n.',
            [1],
            'a5p .',
            [1],
            'abi{color:#151516;font-size:',
            [0, 34],
            ';line-height:',
            [0, 46],
            ';margin-top:',
            [0, 20],
            ';padding:',
            [0, 48],
            ' ',
            [0, 32],
            ';text-align:center}\n.',
            [1],
            'a5p .',
            [1],
            'a6z{border-top:1px solid rgba(0,0,0,.03);height:',
            [0, 112],
            '}\n.',
            [1],
            'a5p .',
            [1],
            'a6z,.',
            [1],
            'a5p .',
            [1],
            'a6z .',
            [1],
            'btn{align-items:center;display:flex}\n.',
            [1],
            'a5p .',
            [1],
            'a6z .',
            [1],
            'btn{color:#9c9c9c;flex-grow:1;font-size:',
            [0, 34],
            ';height:100%;justify-content:center}\n.',
            [1],
            'a5p .',
            [1],
            'a6z .',
            [1],
            'lm{border-left:1px solid rgba(0,0,0,.03);color:#07c160;font-weight:700}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/bj.wxss'
        }
    );
}
