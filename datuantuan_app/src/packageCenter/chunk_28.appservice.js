$gwx8_XC_31 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_31 || [];
        function gz$gwx8_XC_31_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_31_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_31_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_31_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '账户提现']);
                Z([[6], [[7], [3, 'kttBankAccountInfo']], [3, 'superBankIconUrl']]);
                Z([3, 'cvd']);
                Z([
                    [2, '!'],
                    [[7], [3, 'inputValue']]
                ]);
                Z([3, 'wx_confirm_finance_modal']);
                Z([[7], [3, 'showCodeModal']]);
                Z([3, 'handleCloseModal']);
                Z([3, 'inner']);
                Z([[7], [3, 'showPublicModal']]);
                Z([3, 'handleClosePublicModal']);
                Z([3, 'act']);
                Z([
                    [2, '||'],
                    [
                        [2, '<='],
                        [[7], [3, 'countTipTime']],
                        [1, 0]
                    ],
                    [[7], [3, 'disableWithdraw']]
                ]);
                Z([3, 'cvm']);
                Z([[7], [3, 'disableWithdraw']]);
                Z([[7], [3, 'withdrawSuccess']]);
                Z(z[10]);
                Z([
                    a,
                    [3, 'btn cvg '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[7], [3, 'countTipTime']],
                            [1, 0]
                        ],
                        [1, 'ab'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '>'],
                    [[7], [3, 'countTipTime']],
                    [1, 0]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_31_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_31_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_31 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_31 = true;
        var x = ['./packageCenter/pages/adminBankFinance/adminBankFinance.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_31_1();
            var oRRB = _n('r');
            _rz(z, oRRB, 'style', 0, e, s, gg);
            var lURB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oRRB, lURB);
            var aVRB = _n('v');
            var eXRB = _mz(z, 'a', ['src', 2, 'vClass', 1], [], e, s, gg);
            _(aVRB, eXRB);
            var tWRB = _v();
            _(aVRB, tWRB);
            if (_oz(z, 4, e, s, gg)) {
                tWRB.wxVkey = 1;
            }
            tWRB.wxXCkey = 1;
            _(oRRB, aVRB);
            var bYRB = _mz(z, 'i', ['customWXContentSlot', -1, 'overDialog', -1, 'wxModal', -1, 'id', 5], [], e, s, gg);
            _(oRRB, bYRB);
            var cSRB = _v();
            _(oRRB, cSRB);
            if (_oz(z, 6, e, s, gg)) {
                cSRB.wxVkey = 1;
                var oZRB = _mz(z, 'c', ['bind:close', 7, 'closeType', 1], [], e, s, gg);
                _(cSRB, oZRB);
            }
            var oTRB = _v();
            _(oRRB, oTRB);
            if (_oz(z, 9, e, s, gg)) {
                oTRB.wxVkey = 1;
                var x1RB = _mz(z, 'c', ['bind:close', 10, 'closeType', 1, 'showClose', 2], [], e, s, gg);
                var o2RB = _n('v');
                _rz(z, o2RB, 'class', 13, e, s, gg);
                var f3RB = _v();
                _(o2RB, f3RB);
                if (_oz(z, 14, e, s, gg)) {
                    f3RB.wxVkey = 1;
                } else {
                    f3RB.wxVkey = 2;
                    var c4RB = _v();
                    _(f3RB, c4RB);
                    if (_oz(z, 15, e, s, gg)) {
                        c4RB.wxVkey = 1;
                    } else {
                        c4RB.wxVkey = 2;
                        var h5RB = _mz(z, 'v', ['bindtap', 16, 'class', 1], [], e, s, gg);
                        var o6RB = _v();
                        _(h5RB, o6RB);
                        if (_oz(z, 18, e, s, gg)) {
                            o6RB.wxVkey = 1;
                        }
                        o6RB.wxXCkey = 1;
                        _(c4RB, h5RB);
                    }
                    c4RB.wxXCkey = 1;
                }
                f3RB.wxXCkey = 1;
                _(x1RB, o2RB);
                _(oTRB, x1RB);
            }
            cSRB.wxXCkey = 1;
            cSRB.wxXCkey = 3;
            oTRB.wxXCkey = 1;
            oTRB.wxXCkey = 3;
            _(r, oRRB);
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
                g = '$gwx8_XC_31';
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
    $gwx8_XC_31();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/adminBankFinance/adminBankFinance.wxml'] = [$gwx8_XC_31, './packageCenter/pages/adminBankFinance/adminBankFinance.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/adminBankFinance/adminBankFinance.wxml'] = $gwx8_XC_31('./packageCenter/pages/adminBankFinance/adminBankFinance.wxml');
}
__wxRoute = 'packageCenter/pages/adminBankFinance/adminBankFinance';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/adminBankFinance/adminBankFinance.js';
define(
    'packageCenter/pages/adminBankFinance/adminBankFinance.js',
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

        var t = require('../../../@babel/runtime/a');
        var a = require('../../../c');
        var e = require('../../$/a5');
        var n = require('../../c');
        (0, e.p)({
            pageProperties: n.l,
            countDownId: 0,
            countTipId: 0,
            skipPhoneCode: false,
            transactionId: '',
            data: {
                readTime: 0,
                showCodeModal: false,
                maxLimit: '0',
                minLimit: '0',
                availableWithdrawBalance: '',
                withdrawTimesAnnouncement: '',
                kttBankAccountInfo: {},
                endFourBankId: '',
                inputValue: '',
                phoneCode: '',
                showPublicModal: false,
                disableWithdraw: false,
                withdrawSuccess: false,
                countTipTime: 0,
                deadline: ''
            },
            onLoad() {
                this.queryAdminWithdrawLandingInfo();
            },
            onUnload() {
                if (this.countDownId) {
                    clearInterval(this.countDownId);
                }
                if (this.countTipId) {
                    clearInterval(this.countTipId);
                }
            },
            queryAdminWithdrawLandingInfo: (0, a._)(function () {
                var t;
                var that = this;
                return (0, a.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt/finance/query_admin_withdraw_landing_info',
                            method: 'POST',
                            $c: true,
                            $s: true,
                            $e: true
                        })
                        .catch(
                            (0, a._)(function (t) {
                                var { errorMsg: e } = t;
                                return (0, a.f)(
                                    (0, a.aj)({
                                        title: e || '网络错误，请重试'
                                    }),
                                    function () {
                                        (0, a.dy)();
                                    }
                                );
                            })
                        ),
                    function (n) {
                        var { result: i } = n || {};
                        if (i) {
                            var { maxLimit: o, minLimit: d, availableWithdrawBalance: r, withdrawTimesAnnouncement: c, kttBankAccountInfoVo: u, deadlineType: s, deadline: h } = i;
                            var l = 1 === s;
                            var w = 2 === s;
                            that.setData({
                                maxLimit: a.N.price(o, 100),
                                minLimit: a.N.price(d, 100),
                                availableWithdrawBalance: a.N.price(r, 100),
                                withdrawTimesAnnouncement: c,
                                kttBankAccountInfo: u,
                                endFourBankId: (null === (t = u.bankAccountId) || void 0 === t ? void 0 : t.slice(-4)) || '',
                                showPublicModal: l || w,
                                disableWithdraw: w,
                                countTipTime: l ? 3 : 0,
                                deadline: h
                            });
                            if (l) {
                                that.countDownTipTime();
                            }
                        }
                    }
                );
            }),
            countDownTipTime() {
                if (this.countTipId) {
                    clearInterval(this.countTipId);
                }
                this.countTipId = setInterval(() => {
                    this.countTipTime > 0
                        ? this.setData({
                              countTipTime: this.countTipTime - 1
                          })
                        : this.countTipId && clearInterval(this.countTipId);
                }, 1000);
            },
            createPreWithdrawal: (0, a._)(function () {
                var { inputValue: t, kttBankAccountInfo: e } = this;
                var { bankAccountName: n, bankAccountId: i, bankPhone: o, superBankName: d } = e;
                return (0, a.f)(
                    this.$baseRequest({
                        url: '/api/ktt/finance/create_admin_pre_withdraw',
                        method: 'POST',
                        $c: true,
                        $s: true,
                        $e: true,
                        data: {
                            amount: Math.round(100 * parseFloat(t)),
                            superBankName: d,
                            bankPhone: o,
                            bankAccountId: i,
                            bankAccountName: n
                        }
                    }).catch(
                        (0, a._)(function (t) {
                            var { errorMsg: e, errorCode: n } = t;
                            return (0, a.f)(
                                (0, a.aj)({
                                    title: e || '网络错误，请重试'
                                }),
                                function () {
                                    if (35013 === n) {
                                        (0, a.dy)();
                                    }
                                }
                            );
                        })
                    ),
                    function (t) {
                        var { result: { transactionId: a = '' } = {} } = t || {};
                        return a;
                    }
                );
            }),
            createWithdrawal: (0, a._)(function () {
                var that = this;
                var { phoneCode: e } = that;
                if (!that.skipPhoneCode) {
                    var n = new a.bN();
                    n.add('required', e, '请输入短信验证码');
                    n.add('phoneVertifyCode', e, '请输入正确的短信验证码');
                    var i = n.validate();
                    if (i) {
                        return void that.$showToast({
                            title: i
                        });
                    }
                }
                return (0, a.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt/finance/create_admin_withdraw',
                            method: 'POST',
                            $c: true,
                            $s: true,
                            data: {
                                transactionId: that.transactionId,
                                phoneCode: e
                            }
                        })
                        .catch(a.e),
                    function (e) {
                        var { result: { withdrawStatus: n = '', deadlineType: i = 0, deadline: o = '' } = {} } = e || {};
                        return (0, a.D)(function () {
                            if (5 === n) {
                                return (0, a.D)(function () {
                                    if (1 !== i) {
                                        return (0, a.f)(
                                            (0, a.aj)({
                                                title: '已成功发起提现，可联系团长查看提现进度'
                                            }),
                                            function () {
                                                (0, a.dy)();
                                            }
                                        );
                                    }
                                    that.setData({
                                        showPublicModal: true,
                                        withdrawSuccess: true,
                                        deadline: o
                                    });
                                });
                            }
                            if (n) {
                                that.$showToast({
                                    title: '提现失败，请重试~'
                                });
                            }
                        });
                    }
                );
            }),
            queryAllowSkipPhoneCode: (0, a._)(function () {
                var that = this;
                return (0, a.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt/finance/allow_skip_withdraw_phone_code',
                            method: 'POST',
                            $c: true,
                            $s: true,
                            data: {
                                transactionId: that.transactionId
                            }
                        })
                        .catch(a.e),
                    function (a) {
                        var { result: { skipRet: e = false } = {} } = a || {};
                        that.skipPhoneCode = e;
                        return e;
                    }
                );
            }),
            sendKttWithdrawPhoneCode: (0, a._)(function () {
                var that = this;
                return (0, a.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt/finance/send_admin_withdraw_phone_code',
                            method: 'POST',
                            $c: true,
                            $s: true,
                            data: {
                                transactionId: that.transactionId
                            }
                        })
                        .catch(a.e),
                    function (a) {
                        var { result: { sendRet: e = false } = {} } = a || {};
                        if (e) {
                            that.$showToast({
                                title: '短信验证码已发送'
                            });
                            that.setData({
                                readTime: 60
                            });
                            that.countDownTime();
                        }
                    }
                );
            }),
            validateAmount() {
                var { inputValue: t, minLimit: e, maxLimit: n } = this;
                var i = new a.bN();
                i.add('required', t, '请输入提现金额');
                i.add('strictPrice', t, '请输入正确的提现金额');
                i.add('minValue', t, parseFloat(e), '提现金额不能小于' + e);
                i.add('maxValue', t, parseFloat(n), '提现金额不能大于' + n);
                var o = i.validate();
                return (
                    !o ||
                    (this.$showToast({
                        title: o
                    }),
                    false)
                );
            },
            handleSubmit: (0, a._)(function () {
                var that = this;
                var { disableWithdraw: e } = that;
                if (e) {
                    that.setData({
                        showPublicModal: true
                    });
                } else {
                    that.transactionId = '';
                    if (that.validateAmount()) {
                        return (0, a.f)(
                            that.$showModal({
                                id: 'wx_confirm_finance_modal',
                                cancelText: '去修改',
                                confirmText: '确定提现'
                            }),
                            function (e) {
                                if (e.confirm) {
                                    that.$showLoading({
                                        title: '提现中'
                                    });
                                    return (0, a.f)(that.createPreWithdrawal().catch(a.e), function (e) {
                                        if ((e = e || '')) {
                                            that.transactionId = e;
                                            return (0, a.f)(that.queryAllowSkipPhoneCode().catch(a.e), function () {
                                                that.$hideLoading();
                                                that.skipPhoneCode
                                                    ? that.createWithdrawal()
                                                    : (that.sendKttWithdrawPhoneCode(),
                                                      that.setData({
                                                          showCodeModal: true
                                                      }));
                                            });
                                        }
                                        that.$hideLoading();
                                    });
                                }
                            }
                        );
                    }
                }
            }),
            countDownTime() {
                if (this.countDownId) {
                    clearInterval(this.countDownId);
                }
                this.countDownId = setInterval(() => {
                    this.readTime > 0
                        ? this.setData({
                              readTime: this.readTime - 1
                          })
                        : this.countDownId && clearInterval(this.countDownId);
                }, 1000);
            },
            handleCloseModal() {
                this.setData({
                    showCodeModal: false
                });
            },
            changeValue(e) {
                var { value: n, type: i } = (0, a.g)(e);
                this.setData(t({}, i, n));
            },
            handleClosePublicModal() {
                var { countTipTime: t, withdrawSuccess: e } = this;
                e
                    ? (0, a.dy)()
                    : t > 0 ||
                      this.setData({
                          showPublicModal: false
                      });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/adminBankFinance/adminBankFinance.js'
    }
);
require('./packageCenter/pages/adminBankFinance/adminBankFinance.js');
