$gwx14_XC_52 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_52 || [];
        function gz$gwx14_XC_52_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'paymentList']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'paymentList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'onImpr']);
                Z([3, 'v7']);
                Z([[7], [3, 'isV2']]);
                Z([3, 'oH']);
                Z([3, 'v9']);
                Z([[6], [[6], [[7], [3, 'PAYMENT_INFO']], [[6], [[7], [3, 'selectedPaymentInfo']], [3, 'payMethod']]], [3, 'icon']]);
                Z([[7], [3, 'paymentList']]);
                Z([3, 'payMethod']);
                Z([3, 'handleChange']);
                Z([3, 'v-']);
                Z([[6], [[7], [3, 'item']], [3, 'payMethod']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'selectedPaymentInfo']], [3, 'payMethod']],
                    [[6], [[7], [3, 'item']], [3, 'payMethod']]
                ]);
                Z([[7], [3, 'showChangePanel']]);
                Z(z[4]);
                Z([3, '选择支付方式']);
                Z([3, 'v7 v8']);
                Z([3, 'body']);
                Z(z[7]);
                Z(z[8]);
                Z(z[9]);
                Z(z[10]);
                Z(z[11]);
                Z(z[12]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1;
        }
        function gz$gwx14_XC_52_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_52_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isClosed']],
                    [1, '已关闭'],
                    [1, '待支付']
                ]);
                Z([[7], [3, 'fetchSuccess']]);
                Z([3, 'g8c']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isClosed']]
                ]);
                Z([3, 'autoCloseOrder']);
                Z([[6], [[7], [3, 'orderInfo']], [3, 'payTimeout']]);
                Z([3, 'kd']);
                Z([1, false]);
                Z([[7], [3, 'messageInfo']]);
                Z([[7], [3, 'orderInfo']]);
                Z(z[11]);
                Z(z[9]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'orderInfo']], [3, 'applicationInfoList']],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'orderInfo']], [3, 'applicationInfoList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([[6], [[7], [3, 'orderInfo']], [3, 'applicationInfoList']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'orderInfo']], [3, 'displayType']],
                        [[6], [[7], [3, 'DISPLAY_TYPE']], [3, 'localLifeServer']]
                    ],
                    [[6], [[7], [3, 'orderInfo']], [3, 'localServiceInfo']]
                ]);
                Z([[6], [[7], [3, 'orderInfo']], [3, 'localServiceInfo']]);
                Z([3, '#f5f5f5']);
                Z([3, 'bottom']);
                Z([3, 'syncUserInfo']);
                Z(z[11]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'customPaymentList']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'customPaymentList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'bN']);
                Z([[7], [3, 'customPaymentList']]);
                Z([[7], [3, 'tracking']]);
                Z([3, 'handleCloseOrder']);
                Z([3, 'fp']);
                Z([3, 'closeOrderBtnImpr']);
                Z([3, 'ca2']);
                Z([3, '_wxModal']);
                Z([3, 'aV']);
                Z([3, 'handleSelectReason']);
                Z([[7], [3, 'orderCloseReasonPanelVisible']]);
                Z([[7], [3, 'backDialogVisible']]);
                Z([3, 'hideBackDialog']);
                Z([3, 'inner']);
                Z(z[9]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_52_2);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_52 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_52 = true;
        var x = ['./packageToC/$/cn.wxml', './packageToC/pages/toPayOrderDetail/toPayOrderDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_52_1();
            var eVEC = _v();
            _(r, eVEC);
            if (_oz(z, 0, e, s, gg)) {
                eVEC.wxVkey = 1;
                var oXEC = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 1], [], e, s, gg);
                var xYEC = _n('v');
                _rz(z, xYEC, 'class', 2, e, s, gg);
                var oZEC = _v();
                _(xYEC, oZEC);
                if (_oz(z, 3, e, s, gg)) {
                    oZEC.wxVkey = 1;
                    var f1EC = _mz(z, 'v', ['bindtap', 4, 'class', 1], [], e, s, gg);
                    var c2EC = _n('a');
                    _rz(z, c2EC, 'src', 6, e, s, gg);
                    _(f1EC, c2EC);
                    _(oZEC, f1EC);
                } else {
                    oZEC.wxVkey = 2;
                    var h3EC = _v();
                    _(oZEC, h3EC);
                    var o4EC = function (o6EC, c5EC, l7EC, gg) {
                        var t9EC = _mz(z, 'v', ['bindtap', 9, 'class', 1, 'data-pay-method', 2], [], o6EC, c5EC, gg);
                        var e0EC = _v();
                        _(t9EC, e0EC);
                        if (_oz(z, 12, o6EC, c5EC, gg)) {
                            e0EC.wxVkey = 1;
                        }
                        e0EC.wxXCkey = 1;
                        _(l7EC, t9EC);
                        return l7EC;
                    };
                    h3EC.wxXCkey = 2;
                    _2z(z, 7, o4EC, e, s, gg, h3EC, 'item', 'index', 'payMethod');
                }
                oZEC.wxXCkey = 1;
                oZEC.wxXCkey = 3;
                _(oXEC, xYEC);
                _(eVEC, oXEC);
            }
            var bWEC = _v();
            _(r, bWEC);
            if (_oz(z, 13, e, s, gg)) {
                bWEC.wxVkey = 1;
                var bAFC = _mz(z, 'p', ['show', -1, 'slow', -1, 'bindclose', 14, 'title', 1], [], e, s, gg);
                var oBFC = _mz(z, 'v', ['class', 16, 'slot', 1], [], e, s, gg);
                var xCFC = _v();
                _(oBFC, xCFC);
                var oDFC = function (cFFC, fEFC, hGFC, gg) {
                    var cIFC = _mz(z, 'v', ['bindtap', 20, 'class', 1, 'data-pay-method', 2], [], cFFC, fEFC, gg);
                    var oJFC = _v();
                    _(cIFC, oJFC);
                    if (_oz(z, 23, cFFC, fEFC, gg)) {
                        oJFC.wxVkey = 1;
                    }
                    oJFC.wxXCkey = 1;
                    _(hGFC, cIFC);
                    return hGFC;
                };
                xCFC.wxXCkey = 2;
                _2z(z, 18, oDFC, e, s, gg, xCFC, 'item', 'index', 'payMethod');
                var lKFC = _n('t');
                _(oBFC, lKFC);
                _(bAFC, oBFC);
                _(bWEC, bAFC);
            }
            eVEC.wxXCkey = 1;
            eVEC.wxXCkey = 3;
            bWEC.wxXCkey = 1;
            bWEC.wxXCkey = 3;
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
            var z = gz$gwx14_XC_52_2();
            var tMFC = _n('r');
            _rz(z, tMFC, 'style', 0, e, s, gg);
            var oPFC = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bind:back', 1, 'title', 1], [], e, s, gg);
            _(tMFC, oPFC);
            var eNFC = _v();
            _(tMFC, eNFC);
            if (_oz(z, 3, e, s, gg)) {
                eNFC.wxVkey = 1;
                var xQFC = _n('v');
                _rz(z, xQFC, 'class', 4, e, s, gg);
                var oRFC = _v();
                _(xQFC, oRFC);
                if (_oz(z, 5, e, s, gg)) {
                    oRFC.wxVkey = 1;
                    var oVFC = _mz(z, 'cx', ['bind:end', 6, 'endTime', 1, 'externalClass', 2], [], e, s, gg);
                    _(oRFC, oVFC);
                }
                var cWFC = _mz(z, 'r6', ['canRemark', 9, 'messageInfo', 1, 'orderInfo', 2], [], e, s, gg);
                _(xQFC, cWFC);
                var oXFC = _mz(z, 'r7', ['orderInfo', 12, 'showCall', 1], [], e, s, gg);
                _(xQFC, oXFC);
                var fSFC = _v();
                _(xQFC, fSFC);
                if (_oz(z, 14, e, s, gg)) {
                    fSFC.wxVkey = 1;
                    var lYFC = _n('gt');
                    _rz(z, lYFC, 'applicationInfoList', 15, e, s, gg);
                    _(fSFC, lYFC);
                }
                var cTFC = _v();
                _(xQFC, cTFC);
                if (_oz(z, 16, e, s, gg)) {
                    cTFC.wxVkey = 1;
                    var aZFC = _mz(z, 'vp', ['localServiceInfo', 17, 'splitLineColor', 1, 'splitLinePosition', 2], [], e, s, gg);
                    _(cTFC, aZFC);
                }
                var t1FC = _mz(z, 'vn', ['bind:sync', 20, 'orderInfo', 1], [], e, s, gg);
                _(xQFC, t1FC);
                var hUFC = _v();
                _(xQFC, hUFC);
                if (_oz(z, 22, e, s, gg)) {
                    hUFC.wxVkey = 1;
                    var e2FC = _mz(z, 'f2', ['bind:change', 23, 'paymentList', 1, 'trackingInfo', 2], [], e, s, gg);
                    _(hUFC, e2FC);
                }
                var b3FC = _mz(z, 'v', ['catch:tap', 26, 'class', 1], [], e, s, gg);
                var o4FC = _mz(z, 'e', ['bind:onImpr', 28, 'observerClass', 1], [], e, s, gg);
                _(b3FC, o4FC);
                _(xQFC, b3FC);
                var x5FC = _n('t');
                _(xQFC, x5FC);
                oRFC.wxXCkey = 1;
                oRFC.wxXCkey = 3;
                fSFC.wxXCkey = 1;
                fSFC.wxXCkey = 3;
                cTFC.wxXCkey = 1;
                cTFC.wxXCkey = 3;
                hUFC.wxXCkey = 1;
                hUFC.wxXCkey = 3;
                _(eNFC, xQFC);
            }
            var o6FC = _n('t');
            _(tMFC, o6FC);
            var f7FC = _n('an');
            _rz(z, f7FC, 'id', 30, e, s, gg);
            _(tMFC, f7FC);
            var c8FC = _mz(z, 'c1', ['bind:close', 31, 'bind:confirm', 1, 'show', 2], [], e, s, gg);
            _(tMFC, c8FC);
            var bOFC = _v();
            _(tMFC, bOFC);
            if (_oz(z, 34, e, s, gg)) {
                bOFC.wxVkey = 1;
                var h9FC = _mz(z, 'c', ['bind:close', 35, 'closeType', 1, 'showClose', 2], [], e, s, gg);
                _(bOFC, h9FC);
            }
            eNFC.wxXCkey = 1;
            eNFC.wxXCkey = 3;
            bOFC.wxXCkey = 1;
            bOFC.wxXCkey = 3;
            _(r, tMFC);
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
                g = '$gwx14_XC_52';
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
    $gwx14_XC_52();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/cn.wxml'] = [$gwx14_XC_52, './packageToC/$/cn.wxml'];
} else {
    __wxAppCode__['packageToC/$/cn.wxml'] = $gwx14_XC_52('./packageToC/$/cn.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/toPayOrderDetail/toPayOrderDetail.wxml'] = [$gwx14_XC_52, './packageToC/pages/toPayOrderDetail/toPayOrderDetail.wxml'];
} else {
    __wxAppCode__['packageToC/pages/toPayOrderDetail/toPayOrderDetail.wxml'] = $gwx14_XC_52('./packageToC/pages/toPayOrderDetail/toPayOrderDetail.wxml');
}
__wxRoute = 'packageToC/$/cn';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/$/cn.js';
define(
    'packageToC/$/cn.js',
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

        var t = require('../../@babel/runtime/a');
        var e = require('../../c');
        var a = require('hg');
        var n = t(
            t({}, a.P.WECHAT, {
                icon: (0, e.u)('wx/e44f'),
                desc: '微信支付'
            }),
            a.P.FRIEND_PAY,
            {
                icon: (0, e.u)('wx/a92a'),
                desc: '微信好友代付'
            }
        );
        var h = t(t({}, a.P.WECHAT, 'customWechatPayBtn'), a.P.FRIEND_PAY, 'customFriendPayBtn');
        (0, e.p)({
            p: {
                paymentList: [
                    4,
                    [],
                    function (t) {
                        if (t && 0 !== t.length) {
                            t.find((t) => t.payMethod === this.selectedPaymentInfo.payMethod) ||
                                this.onChange({
                                    payMethod: t[0].payMethod
                                });
                        }
                    }
                ],
                trackingInfo: [
                    3,
                    {
                        customPaymentSelector: null,
                        customFriendPayBtn: null,
                        customWechatPayBtn: null
                    }
                ],
                isV2: [2, false]
            },
            d: {
                PAYMENT_INFO: n,
                selectedPaymentInfo: {
                    payMethod: ''
                },
                showChangePanel: false
            },
            lifetimes: {
                attached() {
                    var { paymentList: t } = this;
                    if (t && 0 !== t.length) {
                        this.onChange({
                            payMethod: t[0].payMethod
                        });
                    }
                }
            },
            m: {
                handleChange(t) {
                    var { payMethod: a } = (0, e.g)(t);
                    var { trackingInfo: n, showChangePanel: o } = this;
                    var s = n[h[a]];
                    if (s) {
                        this.$click({
                            page_el_sn: s
                        });
                    }
                    this.onChange({
                        payMethod: a
                    });
                    if (o) {
                        this.oH();
                    }
                },
                onChange(t) {
                    var { payMethod: e } = t;
                    var { selectedPaymentInfo: a } = this;
                    if ((a || {}).payMethod !== e) {
                        this.s({
                            selectedPaymentInfo: {
                                payMethod: e
                            }
                        });
                        this.t('change', {
                            paymentInfo: {
                                payMethod: e
                            }
                        });
                    }
                },
                onImpr() {
                    if (this.trackingInfo.customPaymentSelector) {
                        this.$impr({
                            page_el_sn: this.trackingInfo.customPaymentSelector
                        });
                    }
                },
                oH() {
                    this.s({
                        showChangePanel: !this.showChangePanel
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/$/cn.js'
    }
);
require('./packageToC/$/cn.js');
__wxRoute = 'packageToC/pages/toPayOrderDetail/toPayOrderDetail';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/toPayOrderDetail/toPayOrderDetail.js';
define(
    'packageToC/pages/toPayOrderDetail/toPayOrderDetail.js',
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
        var r = require('../../../c');
        var a = require('../../$/a5');
        require('../../../n/bh/a');
        var t = require('../../$/u');
        var n = require('../../$/lh');
        var o = require('../../$/lf');
        var i = require('../../c');
        var s = require('../../$/hg');
        var d = require('../../$/je');
        var c = {
            closeOrderBtn: 4965739,
            goPayBtn: 4965738,
            closeOrderReason: 4965817,
            customPaymentSelector: 5169744,
            customFriendPayBtn: 5169748,
            customWechatPayBtn: 5169746
        };
        (0, a.p)({
            pageProperties: i.al,
            mixins: [r.gp, t.a],
            pageNumber: 1,
            data: {
                orderInfo: {},
                orderSn: '',
                fetchSuccess: false,
                $gray: {},
                isClosed: false,
                backDialogVisible: false,
                needPaySecurityNotice: false,
                tracking: c,
                DISPLAY_TYPE: r.bG
            },
            onLoad() {},
            onShow() {},
            onSignIn: (0, r._)(function () {
                var that = this;
                var a = that.$query.order_sn;
                that.orderSn = a;
                that.setData({
                    orderSn: a
                });
                return (0, r.a8)(that.loadOrderInfo());
            }),
            onUnload() {},
            initPaySecurityNotice: (0, r._)(function (a) {
                var that = this;
                return (0, r.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, d.c),
                                {},
                                {
                                    data: {
                                        activityNo: a
                                    }
                                }
                            )
                        )
                        .catch((e) => {}),
                    function (e) {
                        if (e && e.result && false === e.result.hasOrderBefore) {
                            that.setData({
                                needPaySecurityNotice: true
                            });
                        }
                    }
                );
            }),
            loadOrderInfo: (0, r._)(function () {
                var that = this;
                var { $scene: t = '' } = getApp();
                return (0, r.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, i.am),
                                {},
                                {
                                    noDataLog: true,
                                    data: {
                                        parent_order_sn: that.orderSn,
                                        source_scene: t
                                    }
                                }
                            )
                        )
                        .catch((e) => ({})),
                    function (e) {
                        var t = (0, r.k)(e, 'result.order');
                        var n = (0, r.k)(e, 'result.payMethodInfo.payMethodList') || [];
                        if (t) {
                            that.setData(
                                {
                                    fetchSuccess: true,
                                    orderInfo: (0, r.ec)(t)
                                },
                                (0, r._)(function () {
                                    return (0, r.f)(that.initPaySecurityNotice(t.activityNo), function () {
                                        that.handleAfterLoadOrder();
                                    });
                                })
                            );
                            if (n) {
                                that.bP(n);
                            }
                        } else {
                            that.handleErrorOrder();
                        }
                    }
                );
            }),
            handleAfterLoadOrder() {
                if (this.$query.pull_up_pay) {
                    setTimeout(() => {
                        this.doPay();
                    }, 0);
                }
            },
            handleErrorOrder() {
                (0, r.h)({
                    title: '订单已关闭'
                });
                var e = getCurrentPages() || [];
                e.pop();
                if (e.length > 0) {
                    (0, r.dy)();
                } else {
                    (0, r.dz)({
                        url: r.L.complexOrderList,
                        params: {
                            page_type: 'c'
                        }
                    });
                }
            },
            handleSubmit() {
                this.$click({
                    page_el_sn: c.goPayBtn,
                    extParams: e({}, this.getPayTrackingInfo())
                });
                this.doPay();
            },
            doPay: (0, r._)(function () {
                var e = false;
                var that = this;
                var { orderSn: t, orderInfo: i, isClosed: d, needPaySecurityNotice: c } = that;
                if (!d && !that.paying) {
                    return (0, r.d)(
                        function () {
                            if (c) {
                                that.setData({
                                    needPaySecurityNotice: false
                                });
                                return (0, r.f)(
                                    that.$showModal({
                                        content: '支付后资金将进入对方账户，请确认对方信息后支付',
                                        cancelText: '取消',
                                        confirmText: '去支付',
                                        isInPage: true
                                    }),
                                    function (r) {
                                        r.confirm || (e = true);
                                    }
                                );
                            }
                        },
                        function (d) {
                            var c = false;
                            return e
                                ? d
                                : (0, r.d)(
                                      function () {
                                          if (i.hasCombinedPayment) {
                                              return (0, r.f)(
                                                  that.$showModal({
                                                      content: '该订单的关联订单会一并支付',
                                                      cancelText: '取消',
                                                      confirmText: '确认',
                                                      isInPage: true
                                                  }),
                                                  function (e) {
                                                      e.confirm || (c = true);
                                                  }
                                              );
                                          }
                                      },
                                      function (e) {
                                          var d = false;
                                          if (c) {
                                              return e;
                                          }
                                          that.paying = true;
                                          var { payMethod: u, appId: l } = that.selectedPaymentInfo || {};
                                          return (0, r.d)(
                                              function () {
                                                  if (u === s.P.FRIEND_PAY) {
                                                      return (0, r.f)(
                                                          new o.F({
                                                              orderSn: t
                                                          }).forwardInviteFriendPay(r.dz),
                                                          function () {
                                                              that.paying = false;
                                                              d = true;
                                                          }
                                                      );
                                                  }
                                              },
                                              function (e) {
                                                  if (d) {
                                                      return e;
                                                  }
                                                  var o = new n.W({
                                                      orderSn: i.paySn,
                                                      createType: i.createOrderType,
                                                      useNewPay: true,
                                                      appId: l
                                                  });
                                                  return (0, r.G)(
                                                      (0, r.o)(
                                                          function () {
                                                              return (0, r.f)(o.start(), function () {
                                                                  that.paying = false;
                                                                  i.gamePlaySn
                                                                      ? that.forwardGroupDetail()
                                                                      : setTimeout(() => {
                                                                            (0, r.dz)({
                                                                                url: r.L.orderDetail,
                                                                                params: {
                                                                                    order_sn: t
                                                                                }
                                                                            });
                                                                        }, 300);
                                                                  r.J.trigger('payResult', {
                                                                      result: true
                                                                  });
                                                              });
                                                          },
                                                          function () {
                                                              that.paying = false;
                                                          }
                                                      )
                                                  );
                                              }
                                          );
                                      }
                                  );
                        }
                    );
                }
            }),
            handleSelectReason(e) {
                var { reason: a } = (0, r.g)(e);
                this.doCloseOrder(a);
                this.aV();
            },
            doCloseOrder: (0, r._)(function (e) {
                if (void 0 === e) {
                    e = {};
                }
                var that = this;
                var { orderSn: t } = that;
                return (0, r.f)(that._aW(t), function (r) {
                    if (r) {
                        that.autoCloseOrder();
                        var t = {
                            reason_type: e.id || 0,
                            reason_desc: e.desc || ''
                        };
                        that.$click({
                            page_el_sn: c.closeOrderReason,
                            extParams: t
                        });
                    }
                });
            }),
            handleCloseOrder() {
                var { isClosed: e } = this;
                e ||
                    (this.$click({
                        page_el_sn: c.closeOrderBtn
                    }),
                    this.aU());
            },
            autoCloseOrder() {
                this.setData({
                    isClosed: true
                });
            },
            syncUserInfo(e) {
                var { userInfo: a } = (0, r.g)(e);
                if (a && a.avatar) {
                    var { orderInfo: t } = this;
                    t.avatar = a.avatar;
                    t.nickName = a.nickName;
                    this.setData({
                        orderInfo: t
                    });
                }
            },
            handleBack() {
                var { isClosed: e } = this;
                e
                    ? (0, r.dy)()
                    : this.setData({
                          backDialogVisible: true
                      });
            },
            holdOrderAndBack() {
                this.hideBackDialog();
                (0, r.dy)();
            },
            closeOrderAndBack: (0, r._)(function () {
                var that = this;
                return (0, r.f)(that.doCloseOrder(), function () {
                    that.hideBackDialog();
                    setTimeout(() => {
                        (0, r.dy)();
                    }, 300);
                });
            }),
            hideBackDialog() {
                this.setData({
                    backDialogVisible: false
                });
            },
            closeOrderBtnImpr() {
                this.$impr({
                    page_el_sn: c.closeOrderBtn
                });
            },
            forwardGroupDetail() {
                var { orderInfo: e } = this;
                var a = (0, r.k)(e, 'subOrderList.0') || {};
                (0, r.O)({
                    url: r.L.groupBuyDetail,
                    params: {
                        order_group_sn: e.gamePlaySn,
                        order_sn: this.orderSn,
                        collection_activity_no: e.activityNo,
                        target_goods_ids: a && a.goodsId,
                        sku_id: a && a.skuId
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/toPayOrderDetail/toPayOrderDetail.js'
    }
);
require('./packageToC/pages/toPayOrderDetail/toPayOrderDetail.js');
