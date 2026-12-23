$gwx19_XC_88 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_88 || [];
        function gz$gwx19_XC_88_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_88_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_88_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_88_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([1, false]);
                Z([3, '【明星团】攻略']);
                Z(z[1]);
                Z([3, 'handleConfirm']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'hideBtn']],
                    [1, 'e3q'],
                    [1, '']
                ]);
                Z([[7], [3, 'hideBtn']]);
                Z([3, '我知道了，去体验']);
                Z([3, 'main']);
                Z([[7], [3, 'list']]);
                Z([3, 'widthFix']);
                Z([[7], [3, 'item']]);
                Z([3, 'aef']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_88_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_88_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_88 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_88 = true;
        var x = ['./packageHelpSell/pages/todayStarEdu/todayStarEdu.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_88_1();
            var cEJC = _n('r');
            _rz(z, cEJC, 'style', 0, e, s, gg);
            var oFJC = _mz(z, 'el', ['showHeader', 1, 'title', 1, 'usePlace', 2], [], e, s, gg);
            _(cEJC, oFJC);
            var lGJC = _mz(z, 'hw', ['bind:confirm', 4, 'containerClass', 1, 'noBottom', 2, 'okText', 3], [], e, s, gg);
            var aHJC = _n('v');
            _rz(z, aHJC, 'slot', 8, e, s, gg);
            var tIJC = _v();
            _(aHJC, tIJC);
            var eJJC = function (oLJC, bKJC, xMJC, gg) {
                var fOJC = _mz(z, 'a', ['mode', 10, 'src', 1, 'vClass', 2], [], oLJC, bKJC, gg);
                _(xMJC, fOJC);
                return xMJC;
            };
            tIJC.wxXCkey = 4;
            _2z(z, 9, eJJC, e, s, gg, tIJC, 'item', 'index', '');
            _(lGJC, aHJC);
            _(cEJC, lGJC);
            _(r, cEJC);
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
                g = '$gwx19_XC_88';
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
    $gwx19_XC_88();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/todayStarEdu/todayStarEdu.wxml'] = [$gwx19_XC_88, './packageHelpSell/pages/todayStarEdu/todayStarEdu.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/todayStarEdu/todayStarEdu.wxml'] = $gwx19_XC_88('./packageHelpSell/pages/todayStarEdu/todayStarEdu.wxml');
}
__wxRoute = 'packageHelpSell/pages/todayStarEdu/todayStarEdu';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/todayStarEdu/todayStarEdu.js';
define(
    'packageHelpSell/pages/todayStarEdu/todayStarEdu.js',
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

        var t = require('../../../c');
        var o = require('../../c');
        (0, t.f_)({
            pageProperties: o.b$,
            behaviors: [t.cj],
            data: {
                freqShowStore: {
                    92: false
                },
                list: [
                    'https://promotion.pddpic.com/promo/ktt/wx/ac0a.png.slim.png',
                    'https://promotion.pddpic.com/promo/ktt/wx/5b42.png.slim.png',
                    'https://promotion.pddpic.com/promo/ktt/wx/f824.png.slim.png',
                    'https://promotion.pddpic.com/promo/ktt/wx/3c4b.png.slim.png',
                    'https://promotion.pddpic.com/promo/ktt/wx/2942.png.slim.png'
                ],
                hideBtn: false
            },
            methods: {
                onLoad() {
                    this.initQuery();
                },
                onSignIn: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(that.checkFrequencyShow(92), function () {
                        that.hideFrequencyShow(92);
                    });
                }),
                initQuery() {
                    var { hide_btn: t = false } = this.$query;
                    this.s({
                        hideBtn: !!t
                    });
                },
                handleConfirm() {
                    this.$click({
                        page_el_sn: 8357255
                    });
                    (0, t.dz)({
                        url: t.L.todayStarCaptains
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/todayStarEdu/todayStarEdu.js'
    }
);
require('./packageHelpSell/pages/todayStarEdu/todayStarEdu.js');
