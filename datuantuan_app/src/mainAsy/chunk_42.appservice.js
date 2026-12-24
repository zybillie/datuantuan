$gwx3_XC_39 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_39 || [];
        function gz$gwx3_XC_39_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_39_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_39_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_39_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showPublicPraisePopup']]);
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'wx/d1e0']);
                Z([3, 'a8w']);
                Z(z[1]);
                Z([3, 'a81']);
                Z([3, 'body']);
                Z([3, 'a8y']);
                Z([[6], [[7], [3, 'markInfo']], [3, 'icon']]);
                Z([3, 'heightFix']);
                Z(z[9]);
                Z([3, 'wx/016a']);
                Z([3, 'wx/a2ef']);
                Z([3, 'gp']);
                Z([3, 'wx/3e4d']);
                Z(z[14]);
                Z([3, 'wx/58e9']);
                Z(z[14]);
                Z([3, 'wx/45bf']);
                Z(z[14]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_39_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_39_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_39 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_39 = true;
        var x = ['./mainAsy/a/bw.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_39_1();
            var xML = _v();
            _(r, xML);
            if (_oz(z, 0, e, s, gg)) {
                xML.wxVkey = 1;
                var oNL = _mz(z, 'c', ['bind:close', 1, 'showClose', 1], [], e, s, gg);
                var fOL = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
                _(oNL, fOL);
                _(xML, oNL);
            } else {
                xML.wxVkey = 2;
                var cPL = _mz(z, 'p', ['show', -1, 'slow', -1, 'bindclose', 5], [], e, s, gg);
                var hQL = _mz(z, 'v', ['class', 6, 'slot', 1], [], e, s, gg);
                var oRL = _n('v');
                _rz(z, oRL, 'class', 8, e, s, gg);
                var cSL = _v();
                _(oRL, cSL);
                if (_oz(z, 9, e, s, gg)) {
                    cSL.wxVkey = 1;
                    var oTL = _mz(z, 'a', ['mode', 10, 'src', 1], [], e, s, gg);
                    _(cSL, oTL);
                }
                var lUL = _n('a');
                _rz(z, lUL, 'src', 12, e, s, gg);
                _(oRL, lUL);
                cSL.wxXCkey = 1;
                cSL.wxXCkey = 3;
                _(hQL, oRL);
                var aVL = _mz(z, 'a', ['src', 13, 'vClass', 1], [], e, s, gg);
                _(hQL, aVL);
                var tWL = _mz(z, 'a', ['src', 15, 'vClass', 1], [], e, s, gg);
                _(hQL, tWL);
                var eXL = _mz(z, 'a', ['src', 17, 'vClass', 1], [], e, s, gg);
                _(hQL, eXL);
                var bYL = _mz(z, 'a', ['src', 19, 'vClass', 1], [], e, s, gg);
                _(hQL, bYL);
                var oZL = _n('t');
                _(hQL, oZL);
                _(cPL, hQL);
                _(xML, cPL);
            }
            xML.wxXCkey = 1;
            xML.wxXCkey = 3;
            xML.wxXCkey = 3;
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
                g = '$gwx3_XC_39';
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
    $gwx3_XC_39();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bw.wxml'] = [$gwx3_XC_39, './mainAsy/a/bw.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bw.wxml'] = $gwx3_XC_39('./mainAsy/a/bw.wxml');
}
__wxRoute = 'mainAsy/a/bw';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/bw.js';
define(
    'mainAsy/a/bw.js',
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

        var t = require('../../c');
        (0, t.p)({
            p: {
                showPublicPraisePopup: [2, false],
                publicPraiseInfo: [
                    3,
                    {},
                    function (t) {
                        this.af5(t);
                    }
                ]
            },
            d: {
                posEvalRto: 0,
                shpRto: 0,
                nickname: '',
                markInfo: {},
                weightedCrtAfsRto: 0
            },
            m: {
                close() {
                    this.t('close');
                },
                af5(e) {
                    var { posEvalRto: o = 0, shpRto: s = 0, weightedCrtAfsRto: a = 0, isComputed: i = false, nickname: p = '', markExtInfo: r, subType: n } = e;
                    var h = ((0, t.f0)(r) || {}).subType || n;
                    var l = (0, t.eK)(p, 12);
                    this.s({
                        posEvalRto: i ? o : parseFloat((100 * o).toFixed(1)),
                        shpRto: i ? s : parseFloat((100 * s).toFixed(1)),
                        nickname: p.length === l.length ? l : l + '...',
                        markInfo: t.cp[h] || {},
                        weightedCrtAfsRto: i ? a : parseFloat((100 * a).toFixed(1))
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/bw.js'
    }
);
require('./mainAsy/a/bw.js');
