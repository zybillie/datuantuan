$gwx8_XC_98 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_98 || [];
        function gz$gwx8_XC_98_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_98_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_98_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_98_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '支付']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_98_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_98_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_98 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_98 = true;
        var x = ['./packageCenter/pages/rechargeFinance/rechargeFinance.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_98_1();
            var cRVC = _n('r');
            _rz(z, cRVC, 'style', 0, e, s, gg);
            var hSVC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cRVC, hSVC);
            _(r, cRVC);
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
                g = '$gwx8_XC_98';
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
    $gwx8_XC_98();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/rechargeFinance/rechargeFinance.wxml'] = [$gwx8_XC_98, './packageCenter/pages/rechargeFinance/rechargeFinance.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/rechargeFinance/rechargeFinance.wxml'] = $gwx8_XC_98('./packageCenter/pages/rechargeFinance/rechargeFinance.wxml');
}
__wxRoute = 'packageCenter/pages/rechargeFinance/rechargeFinance';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/rechargeFinance/rechargeFinance.js';
define(
    'packageCenter/pages/rechargeFinance/rechargeFinance.js',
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
        var n = require('../../../c');
        var e = require('../../$/a5');
        var a = require('../../c');
        var r = require('../../$/i9');
        (0, e.p)({
            pageProperties: a.cA,
            data: {
                amount: '',
                allAmount: 0,
                allAmountYuan: '0',
                chargeAmount: 0,
                chargeAmountYuan: '0',
                ticket: '',
                refundChargeInfo: null,
                chargeTips: '需等支付资金到账后，手动进行订单退款',
                chargeBtnText: '确定'
            },
            onLoad: (0, n._)(function () {
                var that = this;
                var { use_ticket: e } = that.$query;
                return (0, n.d)(
                    function () {
                        if (e) {
                            return (0, n.a8)(that.getTicket());
                        }
                    },
                    function () {
                        that.submitAmount = (0, n.t)(that.submitAmount, 1000);
                        that.$eventChannel.once('chargeMoneyForRefund', (n) => {
                            var { refundChargeInfo: e } = n;
                            var { amount: a, service_fee_amount: r, chargeTips: u, chargeBtnText: i } = e || {};
                            var o = {
                                refundChargeInfo: e,
                                amount: a ? a / 100 : '',
                                chargeAmountYuan: r ? r / 100 : '',
                                allAmount: Math.ceil(a / 0.994)
                            };
                            if (u) {
                                o.chargeTips = u;
                            }
                            if (i) {
                                o.chargeBtnText = i;
                            }
                            that.setData(o);
                        });
                    }
                );
            }),
            getTicket: (0, n._)(function () {
                var that = this;
                that.$showLoading();
                return (0, n.G)(
                    (0, n.o)(
                        function () {
                            return (0, n.f)(that.$baseRequest(t({}, a.cB)), function (t) {
                                that.$hideLoading();
                                if (t && t.result) {
                                    that.setData({
                                        ticket: t.result
                                    });
                                }
                            });
                        },
                        function () {
                            that.$hideLoading();
                        }
                    )
                );
            }),
            changeAmount(t) {
                var n = t.detail.value;
                this.setData(
                    {
                        amount: n
                    },
                    () => {
                        this.computedAmount(n);
                    }
                );
            },
            clearAmount() {
                this.setData({
                    amount: '',
                    allAmount: 0,
                    allAmountYuan: '0',
                    chargeAmount: 0,
                    chargeAmountYuan: '0'
                });
            },
            submitAmount: (0, n._)(function () {
                var that = this;
                var { amount: r, allAmount: u, ticket: i, refundChargeInfo: o } = that;
                var c = '';
                if (!that.isComputing) {
                    var s = Math.round(100 * parseFloat(r, 10)) || 0;
                    /^\d+(\.\d{1,2})?$/.test(r) ? (s > 5000000 ? (c = '支付金额不能大于5万') : (s < 1 || u < 1) && (c = '支付金额不能小于1分')) : (c = '请输入正确金额');
                    if (c)
                        (0, n.h)({
                            title: c,
                            icon: 'none'
                        });
                    else if (!that.submiting) {
                        that.submiting = true;
                        that.$showLoading();
                        var m = null;
                        return (0, n.d)(
                            function () {
                                if (!o) {
                                    return (0, n.f)(
                                        (0, n.b)(
                                            t(
                                                t({}, a.cC),
                                                {},
                                                {
                                                    data: {
                                                        ticket: i,
                                                        top_up_amount: that.allAmount,
                                                        page_sn: that.pageProperties.page_sn || ''
                                                    }
                                                }
                                            )
                                        ).catch((t) => {
                                            var e = t.errorMsg || '充值失败，请稍后重试';
                                            (0, n.h)({
                                                title: e,
                                                icon: 'none'
                                            });
                                            return t;
                                        }),
                                        function (t) {
                                            m = (t.result || {}).topUpOrderSn;
                                        }
                                    );
                                }
                                m = (0, n.k)(o, 'top_up_order_sn');
                            },
                            function () {
                                return m
                                    ? (0, n.f)(
                                          that
                                              .prepay({
                                                  orderSn: m
                                              })
                                              .catch((t) => {}),
                                          function (a) {
                                              if (!(a = a || false)) {
                                                  that.$hideLoading();
                                                  (0, n.h)({
                                                      title: '预支付失败，请重试',
                                                      icon: 'none'
                                                  });
                                                  return void (that.submiting = false);
                                              }
                                              uni.requestPayment(
                                                  t(
                                                      t({}, a),
                                                      {},
                                                      {
                                                          success: (t) => {
                                                              that.$hideLoading();
                                                              that.submiting = false;
                                                              (0, n.dy)(
                                                                  o
                                                                      ? {
                                                                            delta: 2
                                                                        }
                                                                      : {}
                                                              );
                                                          },
                                                          fail: (t) => {
                                                              that.$hideLoading();
                                                              that.submiting = false;
                                                              (0, n.aJ)({
                                                                  name: 'requestPayment fail',
                                                                  msg: JSON.stringify(t)
                                                              });
                                                          }
                                                      }
                                                  )
                                              );
                                          }
                                      )
                                    : (that.$hideLoading(), void (that.submiting = false));
                            }
                        );
                    }
                }
            }),
            prepay: (0, n._)(function (t) {
                var e;
                var { orderSn: a } = t;
                return (0, n.n)(
                    (0, n.o)(
                        function () {
                            return (0, n.f)(
                                (0, n.b)({
                                    url: r.p.url,
                                    method: r.p.method,
                                    params: {
                                        pay_app_id: n.aC.newPayAppId,
                                        order_sn: a,
                                        parent_order_sn: a,
                                        version: 3
                                    }
                                }),
                                function (t) {
                                    t.timeStamp = t.timeStamp + '';
                                    e = t;
                                }
                            );
                        },
                        function () {
                            return (0, n.a8)((0, n.cP)(1000));
                        }
                    ),
                    function () {
                        return e;
                    }
                );
            }),
            computedAmount(t) {
                if (/^\d+(\.\d{1,2})?$/.test(t)) {
                    var e = Math.round(100 * parseFloat(t, 10)) || 0;
                    if (e && !(e <= 0)) {
                        var a;
                        var r;
                        this.isComputing = true;
                        r = (a = Math.ceil(e / 0.994)) - e;
                        var u = n.N.price(a, 100);
                        var i = n.N.price(r, 100);
                        this.setData(
                            {
                                allAmount: a,
                                chargeAmount: r,
                                allAmountYuan: u,
                                chargeAmountYuan: i
                            },
                            () => {
                                this.isComputing = false;
                            }
                        );
                    }
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/rechargeFinance/rechargeFinance.js'
    }
);
require('./packageCenter/pages/rechargeFinance/rechargeFinance.js');
