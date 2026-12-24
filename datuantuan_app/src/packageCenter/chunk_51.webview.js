$gwx8_XC_57 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_57 || [];
        function gz$gwx8_XC_57_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_57_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_57_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_57_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'yo']);
                Z([3, 't']);
                Z([3, '会员权益调整中']);
                Z([3, 'dfa']);
                Z([3, ' 会员权益将在团长调整后再次开启详情请咨询团长 ']);
                Z(z[0]);
                Z([3, 'lm']);
                Z([3, ' 知道了 ']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_57_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_57_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_57 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_57 = true;
        var x = ['./packageCenter/pages/captain/y/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_57_1();
            var aF4F = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0, 'showClose', 1], [], e, s, gg);
            var tG4F = _n('v');
            _rz(z, tG4F, 'class', 2, e, s, gg);
            var eH4F = _n('v');
            _rz(z, eH4F, 'class', 3, e, s, gg);
            var bI4F = _oz(z, 4, e, s, gg);
            _(eH4F, bI4F);
            _(tG4F, eH4F);
            var oJ4F = _n('v');
            _rz(z, oJ4F, 'class', 5, e, s, gg);
            var xK4F = _oz(z, 6, e, s, gg);
            _(oJ4F, xK4F);
            _(tG4F, oJ4F);
            _(aF4F, tG4F);
            var oL4F = _mz(z, 'v', ['bind:tap', 7, 'class', 1], [], e, s, gg);
            var fM4F = _oz(z, 9, e, s, gg);
            _(oL4F, fM4F);
            _(aF4F, oL4F);
            _(r, aF4F);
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
                g = '$gwx8_XC_57';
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
    $gwx8_XC_57();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/captain/y/a.wxml'] = [$gwx8_XC_57, './packageCenter/pages/captain/y/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/captain/y/a.wxml'] = $gwx8_XC_57('./packageCenter/pages/captain/y/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/captain/y/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'yo{padding:',
            [0, 48],
            ' ',
            [0, 40],
            ' 0}\n.',
            [1],
            'yo .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:500}\n.',
            [1],
            'yo .',
            [1],
            'dfa,.',
            [1],
            'yo .',
            [1],
            't{text-align:center}\n.',
            [1],
            'yo .',
            [1],
            'dfa{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin:',
            [0, 20],
            ' ',
            [0, 40],
            '}\n.',
            [1],
            'lm{align-items:center;border-top:1px solid rgba(0,0,0,.04);color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 96],
            ';justify-content:center;margin-top:',
            [0, 52],
            '}\n'
        ],
        undefined,
        {
            path: './packageCenter/pages/captain/y/a.wxss'
        }
    );
}
