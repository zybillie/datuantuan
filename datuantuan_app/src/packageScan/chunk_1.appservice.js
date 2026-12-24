$gwx12_XC_1 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx12_XC_1 || [];
        function gz$gwx12_XC_1_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1);
            return __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1;
        }
        function gz$gwx12_XC_1_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx12_XC_1_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
            })(__WXML_GLOBAL__.ops_cached.$gwx12_XC_1_2);
            return __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_2;
        }
        function gz$gwx12_XC_1_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx12_XC_1_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'codeDisabled']]);
                Z([1, false]);
                Z([3, '付款']);
                Z([
                    [2, '!'],
                    [[7], [3, 'codeDisabled']]
                ]);
                Z(z[1]);
                Z([3, 'bjo']);
                Z([[7], [3, 'codeDetail']]);
                Z([[7], [3, 'overLimit']]);
                Z([[7], [3, 'remark']]);
                Z([3, 'clearValue']);
                Z([3, 'setValue']);
                Z([3, 'payAmount']);
                Z([[7], [3, 'canPay']]);
                Z([[7], [3, 'hasLogin']]);
                Z([[7], [3, 'showRemarkDialog']]);
                Z([3, 'closeRemarkDialog']);
                Z([3, 'submitRemark']);
                Z(z[9]);
            })(__WXML_GLOBAL__.ops_cached.$gwx12_XC_1_3);
            return __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx12_XC_1 = z;
        __WXML_GLOBAL__.ops_init.$gwx12_XC_1 = true;
        var x = ['./packageScan/a/a/a.wxml', './packageScan/pages/payScan/a/a.wxml', './packageScan/pages/payScan/payScan.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx12_XC_1_1();
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx12_XC_1_2();
            var o0 = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            _(r, o0);
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[2]] = {};
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx12_XC_1_3();
            var oBB = _n('r');
            _rz(z, oBB, 'style', 0, e, s, gg);
            var tEB = _mz(z, 'el', ['showHeader', 1, 'showHomeTip', 1, 'title', 2, 'usePlace', 3], [], e, s, gg);
            _(oBB, tEB);
            var lCB = _v();
            _(oBB, lCB);
            if (_oz(z, 5, e, s, gg)) {
                lCB.wxVkey = 1;
            } else {
                lCB.wxVkey = 2;
                var bGB = _n('v');
                _rz(z, bGB, 'class', 6, e, s, gg);
                var oHB = _v();
                _(bGB, oHB);
                if (_oz(z, 7, e, s, gg)) {
                    oHB.wxVkey = 1;
                }
                var xIB = _v();
                _(bGB, xIB);
                if (_oz(z, 8, e, s, gg)) {
                    xIB.wxVkey = 1;
                }
                oHB.wxXCkey = 1;
                xIB.wxXCkey = 1;
                _(lCB, bGB);
                var eFB = _v();
                _(lCB, eFB);
                if (_oz(z, 9, e, s, gg)) {
                    eFB.wxVkey = 1;
                }
                var oJB = _mz(z, 'q4', ['bind:clearValue', 10, 'bind:setValue', 1, 'bind:submit', 2, 'canClick', 3, 'hasLogin', 4], [], e, s, gg);
                _(lCB, oJB);
                eFB.wxXCkey = 1;
            }
            var aDB = _v();
            _(oBB, aDB);
            if (_oz(z, 15, e, s, gg)) {
                aDB.wxVkey = 1;
                var fKB = _mz(z, 'ct', ['bind:close', 16, 'bind:submit', 1, 'remark', 2], [], e, s, gg);
                _(aDB, fKB);
            }
            lCB.wxXCkey = 1;
            lCB.wxXCkey = 3;
            aDB.wxXCkey = 1;
            aDB.wxXCkey = 3;
            _(r, oBB);
            return r;
        };
        e_[x[2]] = {
            f: m2,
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
                g = '$gwx12_XC_1';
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
    $gwx12_XC_1();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageScan/a/a/a.wxml'] = [$gwx12_XC_1, './packageScan/a/a/a.wxml'];
} else {
    __wxAppCode__['packageScan/a/a/a.wxml'] = $gwx12_XC_1('./packageScan/a/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageScan/pages/payScan/a/a.wxml'] = [$gwx12_XC_1, './packageScan/pages/payScan/a/a.wxml'];
} else {
    __wxAppCode__['packageScan/pages/payScan/a/a.wxml'] = $gwx12_XC_1('./packageScan/pages/payScan/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageScan/pages/payScan/payScan.wxml'] = [$gwx12_XC_1, './packageScan/pages/payScan/payScan.wxml'];
} else {
    __wxAppCode__['packageScan/pages/payScan/payScan.wxml'] = $gwx12_XC_1('./packageScan/pages/payScan/payScan.wxml');
}
__wxRoute = 'packageScan/a/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageScan/a/a/a.js';
define(
    'packageScan/a/a/a.js',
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

        var e = require('../../../c');
        export default {
            data() {
                return {
                    numberValue: [
                        [1, 2, 3],
                        [4, 5, 6],
                        [7, 8, 9]
                    ],
                    hasLogin: '',
                    limitAmount: '',
                    paymentAmount: '',
                    canPay: '',
                    overLimit: '',
                    remark: '',
                    showRemarkDialog: false,
                    captainInfo: '',
                    codeDetail: '',
                    codeDisabled: ''
                };
            },
            props: {
                payContent: {
                    type: String,
                    default: '付款'
                },
                canClick: {
                    type: Boolean,
                    default: true
                }
            },
            methods: {
                setValue(t) {
                    var { value: a } = (0, e.g)(t);
                    this.$emit('setValue', {
                        detail: {
                            value: a
                        }
                    });
                },
                clearValue() {
                    this.$emit('clearValue');
                },
                submit() {
                    if (this.canClick) {
                        this.$emit('submit');
                    }
                }
            },
            created: function () {}
        };
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageScan/a/a/a.js'
    }
);
require('./packageScan/a/a/a.js');
__wxRoute = 'packageScan/pages/payScan/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageScan/pages/payScan/a/a.js';
define(
    'packageScan/pages/payScan/a/a.js',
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

        var t = require('../../../../c');
        (0, t.p)({
            p: {
                remark: [0, '']
            },
            d: {
                inputValue: ''
            },
            attached: (0, t._)(function () {
                var that = this;
                var { remark: i } = that;
                if (i) {
                    that.s({
                        title: '修改备注',
                        confirmText: '确认修改',
                        inputValue: i
                    });
                } else {
                    that.s({
                        title: '添加备注',
                        confirmText: '确认添加'
                    });
                }
                return (0, t.f)();
            }),
            m: {
                close() {
                    this.t('close');
                },
                lC(e) {
                    var i = e.detail.value;
                    this.s({
                        inputValue: (0, t.eK)(i || '', 10)
                    });
                },
                confirm: (0, t._)(function () {
                    var that = this;
                    var { inputValue: i } = that;
                    if (i) {
                        that.t('submit', {
                            remark: i
                        });
                        that.close();
                        return (0, t.f)();
                    }
                    that.$showToast({
                        title: '备注不得为空'
                    });
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageScan/pages/payScan/a/a.js'
    }
);
require('./packageScan/pages/payScan/a/a.js');
__wxRoute = 'packageScan/pages/payScan/payScan';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageScan/pages/payScan/payScan.js';
define(
    'packageScan/pages/payScan/payScan.js',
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
        var a = require('../../../c');
        var t = require('../../$/a5');
        require('../../../n/bh/a');
        var r = require('../../c');
        var n = require('../../$/e4');
        var i = require('../../$/i6');
        var o = require('../../$/i9');
        var s = require('../../$/jq');
        var u = require('../../$/jp');
        var c = require('../../$/a2');
        var p = (0, a._)(function (e) {
            var t;
            var { orderSn: r, type: s, useNewPay: u = true, appId: c } = e;
            return (
                !!r &&
                (0, a.n)(
                    (0, a.o)(
                        function () {
                            return (0, a.f)(
                                (0, a.b)({
                                    url: s === n.O.MULTI ? i.c.url : o.p.url,
                                    method: o.p.method,
                                    noErrorToast: true,
                                    params: {
                                        pay_app_id: c || (u ? a.aC.newPayAppId : a.aC.payAppId),
                                        order_sn: r,
                                        parent_order_sn: r,
                                        version: 3
                                    }
                                }),
                                function (e) {
                                    e.timeStamp = e.timeStamp + '';
                                    t = e;
                                }
                            );
                        },
                        function (e) {
                            var { error: t = {}, error_payload: r } = e || {};
                            var n =
                                (r && r.view_object && r.view_object.title) ||
                                (!t.errorCode && t.errorMsg ? '请求异常，请重试' : null) ||
                                a.gK[t.errorCode] ||
                                t.errorMsg ||
                                '系统错误';
                            (0, a.aJ)({
                                name: 'prepay fail',
                                e: e
                            });
                            (0, a.h)({
                                title: n,
                                icon: 'none'
                            });
                            return (0, a.a8)((0, a.cP)(1000));
                        }
                    ),
                    function () {
                        return t;
                    }
                )
            );
        });
        var d = (0, a._)(function (t) {
            var { createOrderRes: r, useNewPay: n = true, appId: i, prePaySuccess: o, paySuccess: s, payComplete: u, fail: c } = t;
            var { parentOrderSn: d, createType: m } = r || {};
            return d
                ? (0, a.f)(
                      p({
                          orderSn: d,
                          type: m,
                          useNewPay: n,
                          appId: i
                      }).catch((e) => {}),
                      function (t) {
                          (t = t || false)
                              ? (o && o(t),
                                uni.requestPayment(
                                    e(
                                        e({}, t),
                                        {},
                                        {
                                            success: (e) => {
                                                if (s) {
                                                    s(e);
                                                }
                                            },
                                            fail: (e) => {
                                                (0, a.aJ)({
                                                    name: 'requestPayment fail',
                                                    msg: JSON.stringify(e)
                                                });
                                                if (c) {
                                                    c('PAY');
                                                }
                                            },
                                            complete: (e) => {
                                                if (u) {
                                                    u(e);
                                                }
                                            }
                                        }
                                    )
                                ))
                              : c && c('PRE_PAY');
                      }
                  )
                : ((0, a.aJ)({
                      name: 'payForOrder params err',
                      msg: 'no parentOrderSn'
                  }),
                  void (c && c('PARAM_ERR')));
        });
        (0, t.p)({
            pageProperties: r.s,
            data: {
                paymentAmount: '',
                captainInfo: {},
                hasLogin: false,
                codeDisabled: false,
                remark: '',
                canPay: false,
                overLimit: false
            },
            onLoad: (0, a._)(function (e) {
                var that = this;
                var { scene: r = '' } = e;
                var n = decodeURIComponent(r).slice(2);
                that.ticket = n;
                return (0, a.f)(that.querySceneInfo(), function () {
                    that.getLimitInfo();
                    that.getCodeDetail();
                    return (0, a.a8)(that.getOwnerInfo());
                });
            }),
            onSignInComplete() {
                var e = !!(0, a.eS)();
                this.hasLogin = e;
                this.setData({
                    hasLogin: e
                });
            },
            getLimitInfo: (0, a._)(function () {
                var that = this;
                return (0, a.f)((0, a.bg)().getConfig(), function (t) {
                    var r = (0, a.k)(t, 'payCodeLimit') || {};
                    var n = (0, a.k)(r, 'limit.enable');
                    if (r && n) {
                        var i = (0, a.k)(r, 'limit.max');
                        that.setData({
                            limitAmount: i
                        });
                    }
                });
            }),
            setValue(e) {
                var { value: a } = e.detail;
                var { paymentAmount: t } = this;
                this.setData(
                    {
                        paymentAmount: t + String(a) || ''
                    },
                    () => {
                        this.checkCanPay();
                    }
                );
            },
            checkCanPay() {
                var { paymentAmount: e, limitAmount: a } = this;
                if (a) {
                    var t = Math.round(100 * parseFloat(e || 0, 10)) || 0;
                    var r = false;
                    var n = false;
                    if (t > 0 && t <= 100 * a) {
                        r = true;
                    }
                    if (t >= 100 * a) {
                        n = true;
                    }
                    this.setData({
                        canPay: r,
                        overLimit: n
                    });
                } else {
                    this.setData({
                        canPay: !!e
                    });
                }
            },
            clearValue() {
                var { paymentAmount: e } = this;
                if (e.length > 0) {
                    var a = e.slice(0, e.length - 1);
                    this.setData({
                        paymentAmount: a || ''
                    });
                }
                this.checkCanPay();
            },
            payAmount: (0, a._)(function () {
                var t = false;
                var that = this;
                return (0, a.d)(
                    function () {
                        if (!(0, a.eS)()) {
                            return (0, a.f)(
                                (0, c.u)({
                                    scene: 'payScan'
                                }),
                                function () {
                                    (0, a.eS)() || (t = true);
                                }
                            );
                        }
                    },
                    function (i) {
                        var o = false;
                        if (t) {
                            return i;
                        }
                        var { paymentAmount: s, remark: u, limitAmount: c } = that;
                        var p = c || 50000;
                        var m = Math.round(100 * parseFloat(s || 0, 10)) || 0;
                        var f = '';
                        /^\d+(\.\d{1,2})?$/.test(s)
                            ? m > 100 * p
                                ? (f = '付款金额不能大于' + p)
                                : m < 1
                                ? (f = '付款金额不能小于1分')
                                : (that.ticket && that.hasLogin) || (f = '支付失败，请重新扫码支付')
                            : (f = '请输入正确金额');
                        if (f)
                            (0, a.h)({
                                title: f,
                                icon: 'none'
                            });
                        else if (!that.paying) {
                            that.$showLoading();
                            return (0, a.d)(
                                function () {
                                    if (!that.ownerUserNo) {
                                        return (0, a.f)(that.querySceneInfo(), function (e) {
                                            e ||
                                                (that.$hideLoading(),
                                                (0, a.h)({
                                                    title: '支付失败，请重新扫码支付',
                                                    icon: 'none'
                                                }),
                                                (o = true));
                                        });
                                    }
                                },
                                function (t) {
                                    if (o) {
                                        return t;
                                    }
                                    var i = that.ownerUserNo;
                                    that.paying = true;
                                    return (0, a.f)(
                                        (0, a.b)(
                                            e(
                                                e({}, r.t),
                                                {},
                                                {
                                                    data: {
                                                        payment_amount: m,
                                                        buyer_memo: u,
                                                        pay_code: that.payCode,
                                                        user_no: i,
                                                        page_sn: that.pageProperties.page_sn || ''
                                                    }
                                                }
                                            )
                                        ).catch((e) => e),
                                        function (e) {
                                            var t = (e.result || {}).paymentOrderSn;
                                            return t
                                                ? (0, a.a8)(
                                                      d({
                                                          createOrderRes: {
                                                              parentOrderSn: t
                                                          },
                                                          paySuccess: () => {
                                                              that.paying = false;
                                                              that.setData({
                                                                  paymentAmount: '',
                                                                  remark: ''
                                                              });
                                                              that.checkCanPay();
                                                              that.$hideLoading();
                                                              that.forwardCaptain();
                                                          },
                                                          fail: () => {
                                                              that.paying = false;
                                                              that.$hideLoading();
                                                              (0, a.h)({
                                                                  title: '支付失败',
                                                                  icon: 'none'
                                                              });
                                                          }
                                                      })
                                                  )
                                                : ((that.paying = false),
                                                  that.$hideLoading(),
                                                  void (0, a.h)({
                                                      title: '支付失败',
                                                      icon: 'none'
                                                  }));
                                        }
                                    );
                                }
                            );
                        }
                    }
                );
            }),
            forwardCaptain() {
                (0, a.O)({
                    url: a.L.captain,
                    params: {
                        user_no: this.ownerUserNo
                    }
                });
            },
            handleRemark() {
                this.setData({
                    showRemarkDialog: true
                });
            },
            submitRemark(e) {
                var { remark: t } = (0, a.g)(e);
                this.setData({
                    remark: t
                });
                this.$showToast({
                    title: '新增成功'
                });
            },
            closeRemarkDialog() {
                this.setData({
                    showRemarkDialog: false
                });
            },
            querySceneInfo: (0, a._)(function () {
                var that = this;
                var r = that.ticket;
                if (r) {
                    return (0, a.f)(
                        (0, a.b)(
                            e(
                                e({}, s.q),
                                {},
                                {
                                    noErrorToast: true,
                                    data: {
                                        ticket: r
                                    }
                                }
                            )
                        ).catch((e) => {
                            (0, a.aJ)({
                                e: e,
                                msg: 'querySceneInfo fail'
                            });
                        }),
                        function (e) {
                            var r = (0, a.k)(e, 'shareUserNo');
                            var n = (0, a.k)(e, 'extra.ownerUserNo');
                            var i = (0, a.k)(e, 'extra.payCode');
                            that.ownerUserNo = n || r;
                            that.payCode = i;
                            if (that.ownerUserNo) {
                                return that.ownerUserNo;
                            }
                        }
                    );
                }
                (0, a.h)({
                    title: '请重新扫码支付',
                    icon: 'none'
                });
            }),
            getOwnerInfo: (0, a._)(function () {
                var that = this;
                var r = that.ownerUserNo;
                if (r) {
                    return (0, a.f)(
                        (0, a.b)(
                            e(
                                e({}, u.p),
                                {},
                                {
                                    data: {
                                        userNo: r
                                    }
                                }
                            )
                        ).catch({}),
                        function (e) {
                            if (e && e.result) {
                                that.setData({
                                    captainInfo: e.result
                                });
                            }
                        }
                    );
                }
            }),
            getCodeDetail() {
                if (this.payCode) {
                    this.$baseRequest(
                        e(
                            e({}, r.h),
                            {},
                            {
                                data: {
                                    codeNo: this.payCode
                                }
                            }
                        )
                    )
                        .then((e) => {
                            if (e && e.result) {
                                var a = e.result;
                                this.setData({
                                    codeDetail: a,
                                    codeDisabled: a.status === r.j.DISABLE
                                });
                            }
                        })
                        .catch(() => {});
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageScan/pages/payScan/payScan.js'
    }
);
require('./packageScan/pages/payScan/payScan.js');
