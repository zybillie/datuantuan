$gwx3_XC_99 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_99 || [];
        function gz$gwx3_XC_99_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_99_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_99_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_99_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'a4v']);
                Z([[7], [3, 'womLvlImg']]);
                Z([3, 'a4w']);
                Z([[7], [3, 'needShpRto']]);
                Z([[7], [3, 'needWeightedCrtAfsRto']]);
                Z([[7], [3, 'needNgtiveScrRto']]);
                Z([[7], [3, 'needScrCnt']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_99_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_99_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_99 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_99 = true;
        var x = ['./mainAsy/a/w.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_99_1();
            var oP3 = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0, 'closeType', 1], [], e, s, gg);
            var xQ3 = _n('v');
            _rz(z, xQ3, 'class', 2, e, s, gg);
            var oR3 = _n('a');
            _rz(z, oR3, 'src', 3, e, s, gg);
            _(xQ3, oR3);
            var fS3 = _n('v');
            _rz(z, fS3, 'class', 4, e, s, gg);
            var cT3 = _v();
            _(fS3, cT3);
            if (_oz(z, 5, e, s, gg)) {
                cT3.wxVkey = 1;
            }
            var hU3 = _v();
            _(fS3, hU3);
            if (_oz(z, 6, e, s, gg)) {
                hU3.wxVkey = 1;
            }
            var oV3 = _v();
            _(fS3, oV3);
            if (_oz(z, 7, e, s, gg)) {
                oV3.wxVkey = 1;
            }
            var cW3 = _v();
            _(fS3, cW3);
            if (_oz(z, 8, e, s, gg)) {
                cW3.wxVkey = 1;
            }
            cT3.wxXCkey = 1;
            hU3.wxXCkey = 1;
            oV3.wxXCkey = 1;
            cW3.wxXCkey = 1;
            _(xQ3, fS3);
            _(oP3, xQ3);
            _(r, oP3);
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
                g = '$gwx3_XC_99';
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
    $gwx3_XC_99();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/w.wxml'] = [$gwx3_XC_99, './mainAsy/a/w.wxml'];
} else {
    __wxAppCode__['mainAsy/a/w.wxml'] = $gwx3_XC_99('./mainAsy/a/w.wxml');
}
__wxRoute = 'mainAsy/a/w';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/w.js';
define(
    'mainAsy/a/w.js',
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
        var o = {
            4: 'https://promotion.pddpic.com/promo/ktt/wx/7108.png.slim.png',
            1: 'https://promotion.pddpic.com/promo/ktt/wx/3506.png.slim.png',
            2: 'https://promotion.pddpic.com/promo/ktt/wx/8cc9.png.slim.png',
            3: 'https://promotion.pddpic.com/promo/ktt/wx/369d.png.slim.png'
        };
        var e = {
            4: '白银',
            1: '黄金',
            2: '铂金',
            3: '黑金'
        };
        function n(t) {
            return t ? parseFloat((100 * t).toFixed(2)) : 0;
        }
        (0, t.p)({
            p: {
                bizToastData: [
                    3,
                    {},
                    function (t) {
                        if (t) {
                            var {
                                ngtiveScrRto: p,
                                needNgtiveScrRto: i,
                                needScrCnt: r,
                                scrCnt: s,
                                shpRto: d,
                                needShpRto: c,
                                womLvl: m,
                                needWeightedCrtAfsRto: g,
                                weightedCrtAfsRto: h
                            } = t;
                            this.s({
                                womLvlImg: o[m],
                                shpRto: n(d),
                                needShpRto: n(c),
                                weightedCrtAfsRto: n(h),
                                needWeightedCrtAfsRto: n(g),
                                ngtiveScrRto: n(p),
                                needNgtiveScrRto: n(i),
                                scrCnt: s,
                                needScrCnt: r,
                                womLvlText: e[m]
                            });
                        }
                    }
                ]
            },
            lifetimes: {
                attached() {
                    this.t('onConfirmCommonToast');
                }
            },
            d: {
                womLvlImg: '',
                womLvlText: '',
                scrCnt: null,
                needScrCnt: null,
                ngtiveScrRto: 0,
                weightedCrtAfsRto: 0,
                needWeightedCrtAfsRto: 0,
                shpRto: 0,
                needNgtiveScrRto: 0,
                needShpRto: 0
            },
            m: {
                close() {
                    this.t('close');
                },
                tP() {
                    this.close();
                    (0, t.T)({
                        pageName: 'ktt_help_sell_word_of_mouth'
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/w.js'
    }
);
require('./mainAsy/a/w.js');
