$gwx15_XC_28 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_28 || [];
        function gz$gwx15_XC_28_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_28_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_28_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_28_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'c6w']);
                Z([3, 'Qd']);
                Z([3, 'bn/663222']);
                Z([3, 'fo']);
                Z([3, 'flr']);
                Z([3, 'fls']);
                Z([3, 'bn/db5193']);
                Z([3, 'dac']);
                Z(z[2]);
                Z([3, 'bn/0a5366']);
                Z([3, 'btn']);
                Z([3, 'flt']);
                Z(z[2]);
                Z([3, 'bn/bf43cf']);
                Z([3, 's-']);
                Z([3, '#fff']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_28_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_28_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_28 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_28 = true;
        var x = ['./packageOther/pages/emptyPrivacyPolicyPage/emptyPrivacyPolicyPage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_28_1();
            var o6FC = _n('r');
            _rz(z, o6FC, 'style', 0, e, s, gg);
            var f7FC = _n('v');
            _rz(z, f7FC, 'class', 1, e, s, gg);
            var c8FC = _mz(z, 'a', ['bindtap', 2, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(f7FC, c8FC);
            var h9FC = _n('v');
            _rz(z, h9FC, 'class', 5, e, s, gg);
            var o0FC = _n('v');
            _rz(z, o0FC, 'class', 6, e, s, gg);
            _(h9FC, o0FC);
            var cAGC = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
            _(h9FC, cAGC);
            var oBGC = _mz(z, 'a', ['bindtap', 9, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(h9FC, oBGC);
            var lCGC = _n('v');
            _rz(z, lCGC, 'class', 12, e, s, gg);
            _(h9FC, lCGC);
            _(f7FC, h9FC);
            var aDGC = _mz(z, 'a', ['bindtap', 13, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(f7FC, aDGC);
            var tEGC = _n('t');
            _rz(z, tEGC, 'bgColor', 16, e, s, gg);
            _(f7FC, tEGC);
            _(o6FC, f7FC);
            _(r, o6FC);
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
                g = '$gwx15_XC_28';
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
    $gwx15_XC_28();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/emptyPrivacyPolicyPage/emptyPrivacyPolicyPage.wxml'] = [
        $gwx15_XC_28,
        './packageOther/pages/emptyPrivacyPolicyPage/emptyPrivacyPolicyPage.wxml'
    ];
} else {
    __wxAppCode__['packageOther/pages/emptyPrivacyPolicyPage/emptyPrivacyPolicyPage.wxml'] = $gwx15_XC_28(
        './packageOther/pages/emptyPrivacyPolicyPage/emptyPrivacyPolicyPage.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/emptyPrivacyPolicyPage/emptyPrivacyPolicyPage.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'c6w{background:#f5f5f5;display:flex;flex-direction:column;height:100vh;left:0;position:fixed;top:0;width:100vw;z-index:999999999}\n.',
            [1],
            'fo{height:',
            [0, 176],
            ';width:100%}\n.',
            [1],
            'flr{align-items:center;display:flex;flex-direction:column}\n.',
            [1],
            'flr,.',
            [1],
            'fls{flex:1}\n.',
            [1],
            'flt{flex:2}\n.',
            [1],
            'dac{height:',
            [0, 346],
            ';width:',
            [0, 364],
            '}\n.',
            [1],
            'btn{height:',
            [0, 80],
            ';margin-top:',
            [0, 48],
            ';width:',
            [0, 352],
            '}\n.',
            [1],
            's-{height:',
            [0, 100],
            ';width:',
            [0, 750],
            '}\n'
        ],
        undefined,
        {
            path: './packageOther/pages/emptyPrivacyPolicyPage/emptyPrivacyPolicyPage.wxss'
        }
    );
}
