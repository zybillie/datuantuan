$gwx5_XC_16 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx5_XC_16 || [];
        function gz$gwx5_XC_16_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '微信支付']);
            })(__WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1);
            return __WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx5_XC_16 = z;
        __WXML_GLOBAL__.ops_init.$gwx5_XC_16 = true;
        var x = ['./pages/pay/pay.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx5_XC_16_1();
            var eBZB = _n('r');
            _rz(z, eBZB, 'style', 0, e, s, gg);
            var bCZB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eBZB, bCZB);
            _(r, eBZB);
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
                g = '$gwx5_XC_16';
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
    $gwx5_XC_16();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['pages/pay/pay.wxml'] = [$gwx5_XC_16, './pages/pay/pay.wxml'];
} else {
    __wxAppCode__['pages/pay/pay.wxml'] = $gwx5_XC_16('./pages/pay/pay.wxml');
}
__wxRoute = 'pages/pay/pay';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'pages/pay/pay.js';
define(
    'pages/pay/pay.js',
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

        var e = require('../../@babel/runtime/w');
        var t = require('../$/a5');
        var s = require('../../c');
        (0, t.p)({
            pageProperties: {
                page_sn: '104610',
                page_name: 'sms_payment_result'
            },
            data: {
                payStatus: 'init'
            },
            onPay() {
                uni.requestPayment(
                    e(
                        e({}, this.prePayRes),
                        {},
                        {
                            success: (e) => {
                                this.setData(
                                    {
                                        payStatus: 'success'
                                    },
                                    () => {
                                        this.doBack();
                                    }
                                );
                            },
                            fail: (e) => {
                                (0, s.aJ)({
                                    name: 'requestPayment fail',
                                    msg: JSON.stringify(e)
                                });
                                this.$showToast({
                                    title: '支付失败，请重试'
                                });
                                this.doBack();
                                this.setData({
                                    payStatus: 'fail'
                                });
                            },
                            complete: (e) => {
                                this.$eventChannel.emit(271, {
                                    success: 'requestPayment:ok' === e.errMsg,
                                    prePayType: this.prePayType,
                                    result: e
                                });
                            }
                        }
                    )
                );
            },
            onLoad() {
                var e = this.$query.pre_pay_result || '';
                var t = this.$query.pre_pay_type || '';
                this.prePayType = +t;
                try {
                    this.prePayRes = JSON.parse(e);
                    if (1 === this.prePayType) {
                        this.prePayRes = this.prePayRes.data || {};
                    }
                    this.onPay();
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                    this.$showToast({
                        title: '参数错误，请重试'
                    });
                    this.doBack();
                }
            },
            doBack() {
                setTimeout(() => {
                    (0, s.dy)();
                }, 1000);
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'pages/pay/pay.js'
    }
);
require('./pages/pay/pay.js');
