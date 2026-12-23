$gwx8_XC_12 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_12 || [];
        function gz$gwx8_XC_12_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1;
        }
        function gz$gwx8_XC_12_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_12_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '提现']);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[7], [3, 'withSuccess']]
                    ]
                ]);
                Z([3, 'c35']);
                Z([
                    [2, '!'],
                    [[7], [3, 'withSuccess']]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'withdrawAmount']]
                ]);
                Z([[7], [3, 'showSaleTips']]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showRemindModal']]);
                Z([3, 'closeRemind']);
                Z([3, 'inner']);
                Z([3, 'wx_confirm_withdrw_modal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_12_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_12 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_12 = true;
        var x = ['./packageCenter/pages/weChatFinance/a/a.wxml', './packageCenter/pages/weChatFinance/weChatFinance.wxml', '../../a/b/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_12_1();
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
            var z = gz$gwx8_XC_12_2();
            var oV0 = _n('r');
            _rz(z, oV0, 'style', 0, e, s, gg);
            var cW0 = e_[x[1]].j;
            var aZ0 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oV0, aZ0);
            var oX0 = _v();
            _(oV0, oX0);
            if (_oz(z, 2, e, s, gg)) {
                oX0.wxVkey = 1;
                var t10 = _n('k1');
                _(oX0, t10);
            }
            var e20 = _n('v');
            _rz(z, e20, 'class', 3, e, s, gg);
            var b30 = _v();
            _(e20, b30);
            if (_oz(z, 4, e, s, gg)) {
                b30.wxVkey = 1;
                var o40 = _v();
                _(b30, o40);
                if (_oz(z, 5, e, s, gg)) {
                    o40.wxVkey = 1;
                }
                var x50 = _v();
                _(b30, x50);
                if (_oz(z, 6, e, s, gg)) {
                    x50.wxVkey = 1;
                }
                o40.wxXCkey = 1;
                x50.wxXCkey = 1;
            } else {
                b30.wxVkey = 2;
            }
            b30.wxXCkey = 1;
            _(oV0, e20);
            _ic(x[2], e_, x[1], e, s, oV0, gg);
            var o60 = _n('an');
            _rz(z, o60, 'id', 7, e, s, gg);
            _(oV0, o60);
            var lY0 = _v();
            _(oV0, lY0);
            if (_oz(z, 8, e, s, gg)) {
                lY0.wxVkey = 1;
                var f70 = _mz(z, 'c', ['bind:close', 9, 'closeType', 1], [], e, s, gg);
                _(lY0, f70);
            }
            var c80 = _mz(z, 'i', ['customWXContentSlot', -1, 'overDialog', -1, 'wxModal', -1, 'id', 11], [], e, s, gg);
            _(oV0, c80);
            oX0.wxXCkey = 1;
            oX0.wxXCkey = 3;
            lY0.wxXCkey = 1;
            lY0.wxXCkey = 3;
            cW0.pop();
            _(r, oV0);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx8_XC_12';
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
    $gwx8_XC_12();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/weChatFinance/a/a.wxml'] = [$gwx8_XC_12, './packageCenter/pages/weChatFinance/a/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/weChatFinance/a/a.wxml'] = $gwx8_XC_12('./packageCenter/pages/weChatFinance/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/weChatFinance/weChatFinance.wxml'] = [$gwx8_XC_12, './packageCenter/pages/weChatFinance/weChatFinance.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/weChatFinance/weChatFinance.wxml'] = $gwx8_XC_12('./packageCenter/pages/weChatFinance/weChatFinance.wxml');
}
__wxRoute = 'packageCenter/pages/weChatFinance/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/weChatFinance/a/a.js';
define(
    'packageCenter/pages/weChatFinance/a/a.js',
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
        var i = require('../../../$/fb');
        var e = require('../../../$/r');
        (0, t.p)({
            b: [e.m],
            p: {},
            d: {},
            lifetimes: {
                attached: (0, t._)(function () {
                    return (0, t.a8)(this.getSubscribeInfo());
                })
            },
            m: {
                close() {
                    if (this._bL) {
                        this._bL(i.M.WECHAT_FINANCE_GUIDE);
                    }
                },
                goToMpArticle() {
                    if (this._bK) {
                        this._bK();
                    }
                },
                getSubscribeInfo: (0, t._)(function () {
                    var e = this._bI;
                    return (0, t.f)(e && this._bI(i.M.WECHAT_FINANCE_GUIDE), function (t) {}, !e);
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/weChatFinance/a/a.js'
    }
);
require('./packageCenter/pages/weChatFinance/a/a.js');
__wxRoute = 'packageCenter/pages/weChatFinance/weChatFinance';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/weChatFinance/weChatFinance.js';
define(
    'packageCenter/pages/weChatFinance/weChatFinance.js',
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

        var a = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var e = require('../../$/a5');
        var i = require('../../c');
        (0, e.p)({
            pageProperties: i.dp,
            mixins: [i.dq],
            data: {
                needUserName: true,
                amount: null,
                withdrawAmount: '',
                withSuccess: false,
                userName: '',
                tips: '到账成功',
                isBandCard: false,
                auditStatus: null,
                userInfo: {},
                showSaleTips: false,
                $gray: {
                    kttOfficalCustomerServiceUserNo: ''
                },
                showRemindModal: false
            },
            onLoad: (0, t._)(function (a) {
                var that = this;
                t.J.listen(200, (a) => {
                    var {
                        needUserName: t,
                        userName: i,
                        operatorName: r,
                        amount: n,
                        auditStatus: d,
                        isBandCard: s,
                        livenessStatus: o,
                        wxWithdrawDailyLimit: u,
                        wxSingleWithdrawLimit: h,
                        hasApply: m,
                        guideToCardWithdrawAmount: l,
                        duringGuideToCardWithdrawTime: w,
                        canBindCard: c
                    } = a;
                    that.setData({
                        needUserName: t && !r,
                        userName: i || r,
                        amount: n,
                        isBandCard: s,
                        auditStatus: d,
                        livenessStatus: o,
                        wxWithdrawDailyLimit: u,
                        showSaleTips: !i && r,
                        wxSingleWithdrawLimit: h,
                        hasApply: m,
                        guideToCardWithdrawAmount: l,
                        duringGuideToCardWithdrawTime: w,
                        canBindCard: c
                    });
                });
                that.submit = (0, t.bX)(that.submit, 1000);
                return (0, t.f)();
            }),
            onShow() {
                this.fU();
            },
            changeName(a) {
                this.setData({
                    userName: a.detail.value
                });
            },
            changeAmount(a) {
                this.setData({
                    withdrawAmount: a.detail.value
                });
            },
            withdrawAll() {
                this.setData({
                    withdrawAmount: this.amount
                });
            },
            submit: (0, t._)(function () {
                var a;
                var that = this;
                var {
                    withdrawAmount: i,
                    amount: r,
                    userName: n,
                    wxWithdrawDailyLimit: d,
                    wxSingleWithdrawLimit: s,
                    guideToCardWithdrawAmount: o,
                    duringGuideToCardWithdrawTime: u
                } = that;
                var h = Math.round(100 * parseFloat(i, 10)) || 0;
                var m = Math.round(100 * parseFloat(r, 10)) || 0;
                var l = Math.round(100 * parseFloat(d, 10)) || 0;
                var w = Math.round(100 * parseFloat(s, 10)) || 0;
                if (/^\d+(\.\d{1,2})?$/.test(i)) {
                    n
                        ? h < 100
                            ? (a = '提现至微信零钱时，金额不能少于1元')
                            : h > m
                            ? (a = '提现金额不能大于账户可提现金额')
                            : h > w
                            ? (a = '零钱提现单笔限额' + s + '元，请修改提现金额')
                            : h > l && (a = '每日提现限额' + d + '元，可修改金额或提现到银行卡')
                        : (a = '请填写转账账户姓名');
                } else {
                    a = '请输入正确金额';
                }
                if (!a) {
                    that.$click({
                        page_el_sn: 3433204
                    });
                    var c = Math.min(Math.max(Math.round(0.1 * m), 10000), m);
                    var p = m - h;
                    return (0, t.d)(
                        function () {
                            if (p < c) {
                                that.setData({
                                    recommendRemainAmountYuan: t.N.price(c, 100)
                                });
                                return (0, t.f)(
                                    that.$showModal({
                                        id: 'wx_confirm_withdrw_modal',
                                        cancelText: '继续提现',
                                        confirmText: '使用推荐金额'
                                    }),
                                    function (a) {
                                        if (a.confirm) {
                                            h = m - c;
                                            that.setData({
                                                withdrawAmount: t.N.price(h, 100)
                                            });
                                        }
                                    }
                                );
                            }
                        },
                        function () {
                            h >= o && u
                                ? that.setData({
                                      showRemindModal: true
                                  })
                                : that.handleSubmit();
                        }
                    );
                }
                that.$showToast({
                    title: a,
                    icon: 'none'
                });
            }),
            handleSubmit: (0, t._)(function (e) {
                var that = this;
                if (e) {
                    that.$click({
                        page_el_sn: 5312719
                    });
                }
                var { withdrawAmount: n, userName: d } = that;
                var s = Math.round(100 * parseFloat(n)) || 0;
                return (0, t.f)(
                    (0, t.b)(
                        a(
                            a({}, i.dr),
                            {},
                            {
                                data: {
                                    amount: s,
                                    realName: d
                                }
                            }
                        )
                    ),
                    function (a) {
                        var t = a.result || {};
                        var e = +t.withdrawStatus;
                        if (2 === e || 3 === e) {
                            that.setData({
                                withSuccess: 2 === e || 3 === e,
                                tips: 3 === e ? '到账成功' : '微信处理中',
                                showRemindModal: false
                            });
                        } else {
                            var i = t.errorMsg || '提现失败';
                            that.$showToast({
                                title: i,
                                icon: 'none'
                            });
                        }
                    }
                );
            }),
            closeRemind() {
                this.setData({
                    showRemindModal: false
                });
            },
            backFinance() {
                (0, t.dy)();
            },
            clearAmount() {
                this.setData({
                    withdrawAmount: ''
                });
            },
            handleWithdrawCard() {
                this.$click({
                    page_el_sn: 5312718
                });
                this.closeRemind();
                this.fY({
                    needRisk: true
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/weChatFinance/weChatFinance.js'
    }
);
require('./packageCenter/pages/weChatFinance/weChatFinance.js');
