$gwx19_XC_90 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_90 || [];
        function gz$gwx19_XC_90_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_90_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_90_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_90_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '地推二维码']);
                Z([[7], [3, 'url']]);
                Z([3, 'KT']);
                Z([3, 'widthFix']);
                Z(z[2]);
                Z([3, 'm1']);
                Z([1, false]);
                Z([3, 'saveImg']);
                Z([3, 'shareImg']);
                Z([3, '保存']);
                Z([3, '分享']);
                Z([3, 'cancel-confirm']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_90_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_90_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_90 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_90 = true;
        var x = ['./packageHelpSell/pages/todayStarQr/todayStarQr.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_90_1();
            var bQKC = _n('r');
            _rz(z, bQKC, 'style', 0, e, s, gg);
            var xSKC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bQKC, xSKC);
            var oRKC = _v();
            _(bQKC, oRKC);
            if (_oz(z, 2, e, s, gg)) {
                oRKC.wxVkey = 1;
                var oTKC = _mz(z, 'a', ['noProcessUrl', -1, 'bindtap', 3, 'mode', 1, 'src', 2, 'vClass', 3, 'webp', 4], [], e, s, gg);
                _(oRKC, oTKC);
            }
            var fUKC = _mz(z, 'hw', ['bindcancel', 8, 'bindconfirm', 1, 'cancelText', 2, 'okText', 3, 'type', 4], [], e, s, gg);
            _(bQKC, fUKC);
            oRKC.wxXCkey = 1;
            oRKC.wxXCkey = 3;
            _(r, bQKC);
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
                g = '$gwx19_XC_90';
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
    $gwx19_XC_90();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/todayStarQr/todayStarQr.wxml'] = [$gwx19_XC_90, './packageHelpSell/pages/todayStarQr/todayStarQr.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/todayStarQr/todayStarQr.wxml'] = $gwx19_XC_90('./packageHelpSell/pages/todayStarQr/todayStarQr.wxml');
}
__wxRoute = 'packageHelpSell/pages/todayStarQr/todayStarQr';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/todayStarQr/todayStarQr.js';
define(
    'packageHelpSell/pages/todayStarQr/todayStarQr.js',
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

        var t = require('../../../@babel/runtime/w');
        var i = require('../../../c');
        var e = require('../../c');
        var s = require('../../$/w');
        var h = require('../../$/jq');
        (0, i.f_)({
            pageProperties: e.c0,
            behaviors: [s.p],
            initProperties: {
                loading: false
            },
            data: {
                url: '',
                ticket: ''
            },
            methods: {
                onSign() {
                    this.KT = (0, i.t)((0, i.bM)(this.KT), 1000);
                    this.KT();
                    this.KS();
                },
                KS() {
                    setTimeout(() => {
                        var { ticket: i } = this;
                        if (i) {
                            this.$baseRequest(
                                t(
                                    t({}, h.q),
                                    {},
                                    {
                                        data: {
                                            ticket: i
                                        }
                                    }
                                )
                            )
                                .then((t) => {
                                    if (t.invalid) {
                                        this.KT();
                                    }
                                })
                                .catch(() => {
                                    this.KT();
                                });
                        } else {
                            this.KT();
                        }
                        this.KS();
                    }, 5000);
                },
                KT() {
                    if (!this.loading) {
                        this.loading = true;
                        this.$showLoading();
                        return this.$generalSharePoster({
                            data: {
                                shareScene: 10006
                            }
                        })
                            .then((t) => {
                                var i;
                                this.loading = false;
                                this.$hideLoading();
                                this.s({
                                    url: t.result.imageUrl,
                                    ticket: null === (i = t.result) || void 0 === i ? void 0 : i.ticket
                                });
                            })
                            .catch(() => {
                                this.loading = false;
                                this.$hideLoading();
                            });
                    }
                },
                shareImg() {
                    this.bW(this.url).then(() => {
                        this.KT();
                    });
                },
                saveImg() {
                    (0, i.hX)({
                        url: this.url
                    }).then(() => {
                        this.KT();
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/todayStarQr/todayStarQr.js'
    }
);
require('./packageHelpSell/pages/todayStarQr/todayStarQr.js');
