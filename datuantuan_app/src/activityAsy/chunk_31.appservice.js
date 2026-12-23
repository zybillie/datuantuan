$gwx4_XC_25 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_25 || [];
        function gz$gwx4_XC_25_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_25_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_25_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_25_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'replyInfo']],
                    [[6], [[7], [3, 'replyInfo']], [3, 'replyContent']]
                ]);
                Z([3, '#58595B']);
                Z([1, 28]);
                Z([1, 44]);
                Z([3, 'content']);
                Z([3, 'display:inline']);
                Z([[8], 'replyInfo', [[7], [3, 'replyInfo']]]);
                Z([3, 'replyContent']);
                Z([3, 'content-observer']);
                Z(z[5]);
                Z(z[6]);
                Z(z[7]);
                Z(z[7]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'replyInfo']], [3, 'replyUserInfo']],
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'replyInfo']], [3, 'replyUserInfo']], [3, 'avatar']],
                        [[6], [[6], [[7], [3, 'replyInfo']], [3, 'replyUserInfo']], [3, 'nickName']]
                    ]
                ]);
                Z([[6], [[6], [[7], [3, 'replyInfo']], [3, 'replyUserInfo']], [3, 'avatar']]);
                Z([3, 'h']);
                Z(z[14]);
                Z([[6], [[6], [[7], [3, 'replyInfo']], [3, 'replyUserInfo']], [3, 'nickName']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_25_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_25_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_25 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_25 = true;
        var x = ['./activityAsy/a/r.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['replyContent'] = function (e, s, r, gg) {
            var z = gz$gwx4_XC_25_1();
            var b = x[0] + ':replyContent';
            r.wxVkey = b;
            gg.f = $gdc(f_['./activityAsy/a/r.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _v();
                _(r, oB);
                if (_oz(z, 13, e, s, gg)) {
                    oB.wxVkey = 1;
                    var xC = _v();
                    _(oB, xC);
                    if (_oz(z, 14, e, s, gg)) {
                        xC.wxVkey = 1;
                        var fE = _mz(z, 'j', ['externalClass', 15, 'src', 1], [], e, s, gg);
                        _(xC, fE);
                    }
                    var oD = _v();
                    _(oB, oD);
                    if (_oz(z, 17, e, s, gg)) {
                        oD.wxVkey = 1;
                    }
                    xC.wxXCkey = 1;
                    xC.wxXCkey = 3;
                    oD.wxXCkey = 1;
                }
                oB.wxXCkey = 1;
                oB.wxXCkey = 3;
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_25_1();
            var fOL = _v();
            _(r, fOL);
            if (_oz(z, 0, e, s, gg)) {
                fOL.wxVkey = 1;
                var cPL = _mz(z, 'o', ['color', 1, 'fontSizeRpx', 1, 'lineHeightRpx', 2], [], e, s, gg);
                var hQL = _mz(z, 'v', ['slot', 4, 'style', 1], [], e, s, gg);
                var oRL = _v();
                _(hQL, oRL);
                var cSL = _oz(z, 7, e, s, gg);
                var oTL = _gd(x[0], cSL, e_, d_);
                if (oTL) {
                    var lUL = _1z(z, 6, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    oRL.wxXCkey = 3;
                    oTL(lUL, lUL, oRL, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(cSL, x[0], 1, 213);
                }
                _(cPL, hQL);
                var aVL = _mz(z, 'v', ['slot', 8, 'style', 1], [], e, s, gg);
                var tWL = _v();
                _(aVL, tWL);
                var eXL = _oz(z, 11, e, s, gg);
                var bYL = _gd(x[0], eXL, e_, d_);
                if (bYL) {
                    var oZL = _1z(z, 10, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    tWL.wxXCkey = 3;
                    bYL(oZL, oZL, tWL, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(eXL, x[0], 1, 320);
                }
                _(cPL, aVL);
                _(fOL, cPL);
            }
            fOL.wxXCkey = 1;
            fOL.wxXCkey = 3;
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
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx4_XC_25';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                try {
                    main(env, {}, root, global);
                    _tsd(root);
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
    $gwx4_XC_25();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/r.wxml'] = [$gwx4_XC_25, './activityAsy/a/r.wxml'];
} else {
    __wxAppCode__['activityAsy/a/r.wxml'] = $gwx4_XC_25('./activityAsy/a/r.wxml');
}
__wxRoute = 'activityAsy/a/r';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/r.js';
define(
    'activityAsy/a/r.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        (0, require('../../c').p)({
            p: {
                replyInfo: [3, {}],
                useBubbleTheme: [2, true]
            },
            d: {
                postOrderInfo: {},
                total: 0,
                waitCopyMaterialNum: 0
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/r.js'
    }
);
require('./activityAsy/a/r.js');
