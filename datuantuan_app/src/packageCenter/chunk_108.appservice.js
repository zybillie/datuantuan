$gwx8_XC_11 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_11 || [];
        function gz$gwx8_XC_11_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '帮卖小团会员设置']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_11 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_11 = true;
        var x = ['./packageCenter/pages/vipSettingForHelpSell/vipSettingForHelpSell.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_11_1();
            var oR0 = _n('r');
            _rz(z, oR0, 'style', 0, e, s, gg);
            var fS0 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oR0, fS0);
            _(r, oR0);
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
                g = '$gwx8_XC_11';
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
    $gwx8_XC_11();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/vipSettingForHelpSell/vipSettingForHelpSell.wxml'] = [$gwx8_XC_11, './packageCenter/pages/vipSettingForHelpSell/vipSettingForHelpSell.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/vipSettingForHelpSell/vipSettingForHelpSell.wxml'] = $gwx8_XC_11('./packageCenter/pages/vipSettingForHelpSell/vipSettingForHelpSell.wxml');
}
__wxRoute = 'packageCenter/pages/vipSettingForHelpSell/vipSettingForHelpSell';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/vipSettingForHelpSell/vipSettingForHelpSell.js';
define(
    'packageCenter/pages/vipSettingForHelpSell/vipSettingForHelpSell.js',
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

        var e = require('../../../@babel/runtime/a');
        var a = require('../../../c');
        var t = require('../../$/a5');
        var n = require('../../c');
        (0, t.p)({
            pageProperties: n.dm,
            data: {
                enable: false,
                scoreEnable: false
            },
            staticData: {
                init: false
            },
            onLoad() {
                var that = this;
                a.J.listen(175, function (a) {
                    var { helpSellEnable: t = false, helpSellScoreEnable: n = false } = void 0 === a ? {} : a;
                    that.setData({
                        enable: t,
                        scoreEnable: n
                    });
                    that.staticData.init = true;
                });
                this.staticData.init ||
                    (0, n.bS)({
                        noErrorToast: true,
                        convertToCamel: true
                    })
                        .then((e) => {
                            var { helpSellEnable: a, helpSellScoreEnable: t } = e;
                            this.setData({
                                enable: !!a,
                                scoreEnable: !!t
                            });
                        })
                        .catch(a.e);
            },
            onUnload() {
                a.J.cancel(175);
            },
            toggleSetting: (0, a._)(function (t) {
                var that = this;
                var { itemName: l } = (0, a.g)(t);
                var { enable: r, scoreEnable: o } = that;
                that.$showLoading({
                    title: '设置中',
                    mask: true
                });
                return (0, a.n)(
                    (0, a.o)(
                        function () {
                            return (0, a.f)(
                                (0, n.dn)({
                                    data: Object.assign(
                                        {
                                            enable: r ? 1 : 0,
                                            scoreEnable: o ? 1 : 0
                                        },
                                        e({}, l, that[l] ? 0 : 1)
                                    )
                                }),
                                function () {
                                    that.$showToast({
                                        title: '设置成功'
                                    });
                                    that.setData(e({}, l, !that[l]));
                                }
                            );
                        },
                        function () {
                            that.setData(e({}, l, that[l]));
                        }
                    ),
                    function () {
                        that.$hideLoading();
                    }
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/vipSettingForHelpSell/vipSettingForHelpSell.js'
    }
);
require('./packageCenter/pages/vipSettingForHelpSell/vipSettingForHelpSell.js');
