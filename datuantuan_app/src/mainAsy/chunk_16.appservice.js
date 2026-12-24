$gwx3_XC_10 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_10 || [];
        function gz$gwx3_XC_10_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'emptyFunction']);
                Z([
                    a,
                    [3, 'zy '],
                    [
                        [2, '?:'],
                        [[7], [3, 'show']],
                        [1, 'h4'],
                        [1, '']
                    ]
                ]);
                Z([3, 'switchGuidePanel']);
                Z([3, 'h5']);
                Z(z[0]);
                Z([3, 'ih']);
                Z([3, 'widthFix']);
                Z([[7], [3, 'guideSrc']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_10 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_10 = true;
        var x = ['./mainAsy/a/b4.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_10_1();
            var c1D = _mz(z, 'v', ['catch:touchmove', 0, 'class', 1], [], e, s, gg);
            var o2D = _mz(z, 'v', ['catch:tap', 2, 'class', 1], [], e, s, gg);
            var l3D = _n('v');
            _rz(z, l3D, 'catch:tap', 4, e, s, gg);
            var a4D = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 5, 'mode', 1, 'src', 2], [], e, s, gg);
            _(l3D, a4D);
            _(o2D, l3D);
            _(c1D, o2D);
            _(r, c1D);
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
                g = '$gwx3_XC_10';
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
    $gwx3_XC_10();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/b4.wxml'] = [$gwx3_XC_10, './mainAsy/a/b4.wxml'];
} else {
    __wxAppCode__['mainAsy/a/b4.wxml'] = $gwx3_XC_10('./mainAsy/a/b4.wxml');
}
__wxRoute = 'mainAsy/a/b4';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/b4.js';
define(
    'mainAsy/a/b4.js',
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

        var e = require('../../c');
        require('../../n/bh/a');
        (0, e.p)({
            p: {
                show: [2, false],
                guideSrc: [
                    0,
                    (0, e.u)('wx/4b87'),
                    function (e) {
                        if (e) {
                            this.s({
                                subscribeBizData: {
                                    groupUserNo: e
                                }
                            });
                        }
                    }
                ]
            },
            d: {
                SUBSCRIBE_STATUS: e.cl
            },
            templateList: [],
            lifetimes: {
                created() {
                    this.templateList = [];
                }
            },
            m: {
                emptyFunction() {},
                switchGuidePanel() {
                    var t = !this.show;
                    this.t('changeSubscribeGuide', {
                        showSubscribeGuide: t
                    });
                    if (t) {
                        this.$impr({
                            page_el_sn: e.dG.resubscribeGuidePanelBlock
                        });
                    }
                },
                setTemplateList(e) {
                    this.templateList = e;
                },
                goToSetting() {
                    e.w.openSetting();
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/b4.js'
    }
);
require('./mainAsy/a/b4.js');
