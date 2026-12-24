$gwx14_XC_7 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_7 || [];
        function gz$gwx14_XC_7_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_7_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_7_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_7_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'p-']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/c6db']]]);
                Z([3, 'a0p']);
                Z([3, 'k3']);
                Z([3, 'a0q']);
                Z([3, '防止错过订单通知']);
                Z([3, '请勾选“总是保持以上选择”']);
                Z([3, 'subscribe']);
                Z([3, 'a0r']);
                Z([3, '我知道了']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/853f']]]);
                Z([3, 'a0s']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_7_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_7_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_7 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_7 = true;
        var x = ['./packageToC/$/em.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_7_1();
            var xKFB = _n('v');
            _rz(z, xKFB, 'class', 0, e, s, gg);
            var oLFB = _mz(z, 'a', ['src', 1, 'vClass', 1], [], e, s, gg);
            _(xKFB, oLFB);
            var fMFB = _n('v');
            _rz(z, fMFB, 'class', 3, e, s, gg);
            var cNFB = _n('v');
            _rz(z, cNFB, 'class', 4, e, s, gg);
            var hOFB = _n('v');
            var oPFB = _oz(z, 5, e, s, gg);
            _(hOFB, oPFB);
            _(cNFB, hOFB);
            var cQFB = _n('v');
            var oRFB = _oz(z, 6, e, s, gg);
            _(cQFB, oRFB);
            _(cNFB, cQFB);
            _(fMFB, cNFB);
            var lSFB = _mz(z, 'v', ['bindtap', 7, 'class', 1], [], e, s, gg);
            var aTFB = _oz(z, 9, e, s, gg);
            _(lSFB, aTFB);
            _(fMFB, lSFB);
            var tUFB = _mz(z, 'a', ['src', 10, 'vClass', 1], [], e, s, gg);
            _(fMFB, tUFB);
            _(xKFB, fMFB);
            _(r, xKFB);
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
                g = '$gwx14_XC_7';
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
    $gwx14_XC_7();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/em.wxml'] = [$gwx14_XC_7, './packageToC/$/em.wxml'];
} else {
    __wxAppCode__['packageToC/$/em.wxml'] = $gwx14_XC_7('./packageToC/$/em.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/$/em.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'p-{background-color:rgba(0,0,0,.9);height:100vh;left:0;position:fixed;top:0;width:100vw;z-index:99998}\n.',
            [1],
            'p- .',
            [1],
            'a0p{bottom:0;height:',
            [0, 724],
            ';left:0;position:absolute;width:',
            [0, 750],
            ';z-index:1}\n.',
            [1],
            'p- .',
            [1],
            'k3{background-color:rgba(0,0,0,.8);height:100vh;left:0;position:fixed;top:0;width:100vw;z-index:2}\n.',
            [1],
            'p- .',
            [1],
            'k3 .',
            [1],
            'a0q{bottom:',
            [0, 382],
            ';color:#fff;font-size:',
            [0, 36],
            ';line-height:',
            [0, 50],
            ';width:',
            [0, 536],
            '}\n.',
            [1],
            'p- .',
            [1],
            'k3 .',
            [1],
            'a0q,.',
            [1],
            'p- .',
            [1],
            'k3 .',
            [1],
            'a0r{left:50%;position:absolute;text-align:center;transform:translateX(-50%);z-index:2}\n.',
            [1],
            'p- .',
            [1],
            'k3 .',
            [1],
            'a0r{border:',
            [0, 1],
            ' solid var(--theme-color-green,#07c160);border-radius:',
            [0, 6],
            ';bottom:',
            [0, 298],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 28],
            ';height:',
            [0, 56],
            ';line-height:',
            [0, 56],
            ';width:',
            [0, 144],
            '}\n.',
            [1],
            'p- .',
            [1],
            'k3 .',
            [1],
            'a0s{bottom:',
            [0, 90],
            ';height:',
            [0, 320],
            ';left:',
            [0, 60],
            ';position:absolute;width:',
            [0, 568],
            ';z-index:1}\n'
        ],
        undefined,
        {
            path: './packageToC/$/em.wxss'
        }
    );
}
