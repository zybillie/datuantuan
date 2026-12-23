$gwx15_XC_49 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_49 || [];
        function gz$gwx15_XC_49_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_49_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_49_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_49_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '快团团']);
                Z([3, 'fh5']);
                Z([3, 'alw']);
                Z([a, [[7], [3, 'nickName']], [3, ' 的授权书']]);
                Z([[7], [3, 'qualificationList']]);
                Z([3, 'item']);
                Z([3, 'previewAuthPicture']);
                Z([[7], [3, 'item']]);
                Z([3, 'aspectFit']);
                Z(z[8]);
                Z([3, 'fh6']);
                Z([3, 'gr']);
                Z([3, '注：以上授权书由团长提供，若存在对应疑问，请联系团长或平台客服解决']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_49_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_49_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_49 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_49 = true;
        var x = ['./packageOther/pages/authorizationDocument/authorizationDocument.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_49_1();
            var o0LD = _n('r');
            _rz(z, o0LD, 'style', 0, e, s, gg);
            var cAMD = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o0LD, cAMD);
            var oBMD = _n('v');
            _rz(z, oBMD, 'class', 2, e, s, gg);
            var lCMD = _n('v');
            _rz(z, lCMD, 'class', 3, e, s, gg);
            var aDMD = _oz(z, 4, e, s, gg);
            _(lCMD, aDMD);
            _(oBMD, lCMD);
            var tEMD = _v();
            _(oBMD, tEMD);
            var eFMD = function (oHMD, bGMD, xIMD, gg) {
                var fKMD = _mz(z, 'a', ['bind:tap', 7, 'data-url', 1, 'mode', 2, 'src', 3, 'vClass', 4], [], oHMD, bGMD, gg);
                _(xIMD, fKMD);
                return xIMD;
            };
            tEMD.wxXCkey = 4;
            _2z(z, 5, eFMD, e, s, gg, tEMD, 'item', 'index', 'item');
            var cLMD = _n('v');
            _rz(z, cLMD, 'class', 12, e, s, gg);
            var hMMD = _oz(z, 13, e, s, gg);
            _(cLMD, hMMD);
            _(oBMD, cLMD);
            _(o0LD, oBMD);
            var oNMD = _n('t');
            _(o0LD, oNMD);
            _(r, o0LD);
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
                g = '$gwx15_XC_49';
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
    $gwx15_XC_49();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/authorizationDocument/authorizationDocument.wxml'] = [$gwx15_XC_49, './packageOther/pages/authorizationDocument/authorizationDocument.wxml'];
} else {
    __wxAppCode__['packageOther/pages/authorizationDocument/authorizationDocument.wxml'] = $gwx15_XC_49('./packageOther/pages/authorizationDocument/authorizationDocument.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/authorizationDocument/authorizationDocument.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'fh5{background-color:#fff;padding:',
            [0, 40],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'fh5 .',
            [1],
            'alw{color:#151516;font-size:',
            [0, 36],
            '}\n.',
            [1],
            'fh5 .',
            [1],
            'fh6{margin-top:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'fh5 .',
            [1],
            'gr{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 32],
            '}\n'
        ],
        undefined,
        {
            path: './packageOther/pages/authorizationDocument/authorizationDocument.wxss'
        }
    );
}
