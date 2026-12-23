$gwx3_XC_21 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_21 || [];
        function gz$gwx3_XC_21_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'act']);
                Z([3, 'a6p']);
                Z([3, 'li']);
                Z([3, 've']);
                Z([3, '《售后保障规则协议》']);
                Z([3, 'tY']);
                Z([3, 'btn']);
                Z([3, '点击签署']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_21 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_21 = true;
        var x = ['./mainAsy/a/bf.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_21_1();
            var cRQ = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var hSQ = _n('v');
            _rz(z, hSQ, 'class', 2, e, s, gg);
            var oTQ = _mz(z, 'v', ['bindtap', 3, 'class', 1], [], e, s, gg);
            var cUQ = _oz(z, 5, e, s, gg);
            _(oTQ, cUQ);
            _(hSQ, oTQ);
            var oVQ = _mz(z, 'v', ['bindtap', 6, 'class', 1], [], e, s, gg);
            var lWQ = _oz(z, 8, e, s, gg);
            _(oVQ, lWQ);
            _(hSQ, oVQ);
            _(cRQ, hSQ);
            _(r, cRQ);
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
                g = '$gwx3_XC_21';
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
    $gwx3_XC_21();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bf.wxml'] = [$gwx3_XC_21, './mainAsy/a/bf.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bf.wxml'] = $gwx3_XC_21('./mainAsy/a/bf.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/bf.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a6p{align-items:center;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/f5c9.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;border-radius:',
            [0, 16],
            ';display:flex;flex-direction:column;height:',
            [0, 674],
            ';padding-top:',
            [0, 466],
            ';width:',
            [0, 562],
            '}\n.',
            [1],
            'a6p .',
            [1],
            've{color:var(--theme-color-green,#07c160);font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'a6p .',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 84],
            ';justify-content:center;margin-top:',
            [0, 46],
            ';width:',
            [0, 466],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/bf.wxss'
        }
    );
}
