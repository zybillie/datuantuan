$gwx8_XC_105 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_105 || [];
        function gz$gwx8_XC_105_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_105_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_105_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_105_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '退货设置']);
                Z([[6], [[7], [3, 'tracking']], [3, 'setBtn']]);
                Z([3, 'dd4']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_105_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_105_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_105 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_105 = true;
        var x = ['./packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_105_1();
            var lSZC = _n('r');
            _rz(z, lSZC, 'style', 0, e, s, gg);
            var aTZC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lSZC, aTZC);
            var tUZC = _mz(z, 'e', ['useNew', -1, 'log', 2, 'observerClass', 1], [], e, s, gg);
            _(lSZC, tUZC);
            _(r, lSZC);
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
                g = '$gwx8_XC_105';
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
    $gwx8_XC_105();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting.wxml'] = [
        $gwx8_XC_105,
        './packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting.wxml'
    ];
} else {
    __wxAppCode__['packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting.wxml'] = $gwx8_XC_105(
        './packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting.wxml'
    );
}
__wxRoute = 'packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting.js';
define(
    'packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting.js',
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

        var e = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var i = require('../../c');
        var s = {
            setBtn: 8511923
        };
        (0, t.f_)({
            pageProperties: i.cS,
            data: {
                isSelected: false,
                tracking: s
            },
            initProperties: {
                isFromSettingPage: false
            },
            methods: {
                onSignIn() {
                    var { is_selected: e } = this.$query;
                    this.s({
                        isSelected: !!e
                    });
                },
                handleSwitch() {
                    var { isSelected: a } = this;
                    this.$click({
                        page_el_sn: s.setBtn
                    });
                    this.$showLoading({
                        mask: true
                    });
                    this.$baseRequest(
                        e(
                            e({}, t.f7),
                            {},
                            {
                                convertRequestToSnake: true,
                                data: {
                                    returnAfsCloseOption: a ? i.cT.DEFAULT : i.cT.NO_SHIP_AFTER_7_DAY
                                }
                            }
                        )
                    )
                        .then(() => {
                            this.$hideLoading();
                            this.s({
                                isSelected: !a
                            });
                        })
                        .catch(() => {
                            this.$hideLoading();
                        });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting.js'
    }
);
require('./packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting.js');
