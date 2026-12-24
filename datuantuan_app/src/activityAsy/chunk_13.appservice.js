$gwx4_XC_5 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_5 || [];
        function gz$gwx4_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'kv']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'ownSellRecord']], [3, 'userNo']],
                    [[7], [3, 'hasHelpSell']]
                ]);
                Z([[9], [[8], 'item', [[7], [3, 'ownSellRecord']]], [[8], 'isSelf', [1, true]]]);
                Z([3, 'recordItem']);
                Z([[6], [[7], [3, 'recordList']], [3, 'length']]);
                Z([[7], [3, 'recordList']]);
                Z([3, 'index']);
                Z([[8], 'item', [[7], [3, 'item']]]);
                Z(z[3]);
                Z(z[3]);
                Z([3, 'left']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'h']);
                Z([[7], [3, 'isSelf']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_5 = true;
        var x = ['./activityAsy/a/ba.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['recordItem'] = function (e, s, r, gg) {
            var z = gz$gwx4_XC_5_1();
            var b = x[0] + ':recordItem';
            r.wxVkey = b;
            gg.f = $gdc(f_['./activityAsy/a/ba.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 10, e, s, gg);
                var oD = _mz(z, 'a', ['src', 11, 'vClass', 1], [], e, s, gg);
                _(oB, oD);
                var xC = _v();
                _(oB, xC);
                if (_oz(z, 13, e, s, gg)) {
                    xC.wxVkey = 1;
                }
                xC.wxXCkey = 1;
                _(r, oB);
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
            var z = gz$gwx4_XC_5_1();
            var eLC = _n('v');
            _rz(z, eLC, 'class', 0, e, s, gg);
            var bMC = _v();
            _(eLC, bMC);
            if (_oz(z, 1, e, s, gg)) {
                bMC.wxVkey = 1;
                var xOC = _v();
                _(bMC, xOC);
                var oPC = _oz(z, 3, e, s, gg);
                var fQC = _gd(x[0], oPC, e_, d_);
                if (fQC) {
                    var cRC = _1z(z, 2, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    xOC.wxXCkey = 3;
                    fQC(cRC, cRC, xOC, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(oPC, x[0], 2, 92);
                }
            }
            var oNC = _v();
            _(eLC, oNC);
            if (_oz(z, 4, e, s, gg)) {
                oNC.wxVkey = 1;
                var hSC = _v();
                _(oNC, hSC);
                var oTC = function (oVC, cUC, lWC, gg) {
                    var tYC = _v();
                    _(lWC, tYC);
                    var eZC = _oz(z, 8, oVC, cUC, gg);
                    var b1C = _gd(x[0], eZC, e_, d_);
                    if (b1C) {
                        var o2C = _1z(z, 7, oVC, cUC, gg) || {};
                        var cur_globalf = gg.f;
                        tYC.wxXCkey = 3;
                        b1C(o2C, o2C, tYC, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(eZC, x[0], 2, 262);
                    }
                    return lWC;
                };
                hSC.wxXCkey = 2;
                _2z(z, 5, oTC, e, s, gg, hSC, 'item', 'index', 'index');
            }
            bMC.wxXCkey = 1;
            oNC.wxXCkey = 1;
            _(r, eLC);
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
                g = '$gwx4_XC_5';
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
    $gwx4_XC_5();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/ba.wxml'] = [$gwx4_XC_5, './activityAsy/a/ba.wxml'];
} else {
    __wxAppCode__['activityAsy/a/ba.wxml'] = $gwx4_XC_5('./activityAsy/a/ba.wxml');
}
__wxRoute = 'activityAsy/a/ba';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/ba.js';
define(
    'activityAsy/a/ba.js',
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
                recordList: [4, []],
                ownSellRecord: [3, {}],
                hasHelpSell: [2, false]
            },
            d: {},
            m: {}
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/ba.js'
    }
);
require('./activityAsy/a/ba.js');
