$gwx16_XC_6 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_6 || [];
        function gz$gwx16_XC_6_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'show']]);
                Z([3, 'N3']);
                Z([1, false]);
                Z([3, 'ap5']);
                Z([3, 'aw2']);
                Z([3, 't']);
                Z([a, [[7], [3, 'title']]]);
                Z([[7], [3, 'contentText']]);
                Z([3, 'dd']);
                Z([a, [[7], [3, 'contentText']]]);
                Z([3, 'ha']);
                Z(z[1]);
                Z([3, 'a4p zx']);
                Z([3, '取消']);
                Z([3, 'hL']);
                Z([3, 'a4p zw']);
                Z([3, '确认']);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_6 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_6 = true;
        var x = ['./packageMallToB/a/b/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_6_1();
            var lCP = _v();
            _(r, lCP);
            if (_oz(z, 0, e, s, gg)) {
                lCP.wxVkey = 1;
                var aDP = _mz(z, 'c', ['bindclose', 1, 'showClose', 1], [], e, s, gg);
                var tEP = _n('v');
                _rz(z, tEP, 'class', 3, e, s, gg);
                var eFP = _n('v');
                _rz(z, eFP, 'class', 4, e, s, gg);
                var oHP = _n('v');
                _rz(z, oHP, 'class', 5, e, s, gg);
                var xIP = _oz(z, 6, e, s, gg);
                _(oHP, xIP);
                _(eFP, oHP);
                var bGP = _v();
                _(eFP, bGP);
                if (_oz(z, 7, e, s, gg)) {
                    bGP.wxVkey = 1;
                    var oJP = _n('v');
                    _rz(z, oJP, 'class', 8, e, s, gg);
                    var fKP = _oz(z, 9, e, s, gg);
                    _(oJP, fKP);
                    _(bGP, oJP);
                }
                bGP.wxXCkey = 1;
                _(tEP, eFP);
                var cLP = _n('v');
                _rz(z, cLP, 'class', 10, e, s, gg);
                var hMP = _mz(z, 'v', ['bindtap', 11, 'class', 1], [], e, s, gg);
                var oNP = _oz(z, 13, e, s, gg);
                _(hMP, oNP);
                _(cLP, hMP);
                var cOP = _mz(z, 'v', ['bindtap', 14, 'class', 1], [], e, s, gg);
                var oPP = _oz(z, 16, e, s, gg);
                _(cOP, oPP);
                _(cLP, cOP);
                _(tEP, cLP);
                _(aDP, tEP);
                _(lCP, aDP);
            }
            lCP.wxXCkey = 1;
            lCP.wxXCkey = 3;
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
                g = '$gwx16_XC_6';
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
    $gwx16_XC_6();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/a/b/a.wxml'] = [$gwx16_XC_6, './packageMallToB/a/b/a.wxml'];
} else {
    __wxAppCode__['packageMallToB/a/b/a.wxml'] = $gwx16_XC_6('./packageMallToB/a/b/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageMallToB/a/b/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ap5{background-color:#fff;border-radius:',
            [0, 20],
            ';font-size:',
            [0, 34],
            ';text-align:center;width:',
            [0, 580],
            '}\n.',
            [1],
            'ap5 .',
            [1],
            'aw2{padding:',
            [0, 50],
            '}\n.',
            [1],
            'ap5 .',
            [1],
            'aw2 .',
            [1],
            't{color:#151516;font-weight:700;line-height:',
            [0, 46],
            '}\n.',
            [1],
            'ap5 .',
            [1],
            'aw2 .',
            [1],
            'dd{word-wrap:break-word;color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'ap5 .',
            [1],
            'ha{border-top:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 112],
            '}\n.',
            [1],
            'ap5 .',
            [1],
            'ha .',
            [1],
            'a4p{align-items:center;display:flex;flex-grow:1;height:100%;justify-content:center}\n.',
            [1],
            'ap5 .',
            [1],
            'ha .',
            [1],
            'zx{color:#9c9c9c}\n.',
            [1],
            'ap5 .',
            [1],
            'ha .',
            [1],
            'zw{border-left:1px solid rgba(0,0,0,.03);color:var(--theme-color-green,#07c160);font-weight:700}\n'
        ],
        undefined,
        {
            path: './packageMallToB/a/b/a.wxss'
        }
    );
}
