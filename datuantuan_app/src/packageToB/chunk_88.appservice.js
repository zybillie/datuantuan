$gwx7_XC_101 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_101 || [];
        function gz$gwx7_XC_101_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_101_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_101_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_101_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '扫码核销']);
                Z([3, '$onPageViewTouchEnd']);
                Z([3, 'gty']);
                Z([[7], [3, 'order']]);
                Z(z[4]);
                Z([3, 'handleOrderInfoChange']);
                Z([3, 'handleSelectChange']);
                Z([1, false]);
                Z([[7], [3, 'manageOrderInfo']]);
                Z(z[4]);
                Z([[7], [3, 'isSiteCommission']]);
                Z(z[4]);
                Z([1, 140]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_101_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_101_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_101 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_101 = true;
        var x = ['./packageToB/pages/orderScanConfirm/orderScanConfirm.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_101_1();
            var cA2C = _n('r');
            _rz(z, cA2C, 'style', 0, e, s, gg);
            var oB2C = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cA2C, oB2C);
            var lC2C = _mz(z, 'v', ['bind:touchend', 2, 'class', 1], [], e, s, gg);
            var aD2C = _v();
            _(lC2C, aD2C);
            if (_oz(z, 4, e, s, gg)) {
                aD2C.wxVkey = 1;
            }
            var tE2C = _v();
            _(lC2C, tE2C);
            if (_oz(z, 5, e, s, gg)) {
                tE2C.wxVkey = 1;
                var eF2C = _mz(
                    z,
                    'in',
                    ['bind:onOrderInfoChange', 6, 'bind:onSelectChange', 1, 'canOperate', 2, 'controlInfo', 3, 'info', 4, 'isSiteCommission', 5, 'item', 6],
                    [],
                    e,
                    s,
                    gg
                );
                _(tE2C, eF2C);
            }
            var bG2C = _n('t');
            _(lC2C, bG2C);
            aD2C.wxXCkey = 1;
            tE2C.wxXCkey = 1;
            tE2C.wxXCkey = 3;
            _(cA2C, lC2C);
            var oH2C = _n('t');
            _rz(z, oH2C, 'deltaHeight', 13, e, s, gg);
            _(cA2C, oH2C);
            _(r, cA2C);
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
                g = '$gwx7_XC_101';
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
    $gwx7_XC_101();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/orderScanConfirm/orderScanConfirm.wxml'] = [$gwx7_XC_101, './packageToB/pages/orderScanConfirm/orderScanConfirm.wxml'];
} else {
    __wxAppCode__['packageToB/pages/orderScanConfirm/orderScanConfirm.wxml'] = $gwx7_XC_101('./packageToB/pages/orderScanConfirm/orderScanConfirm.wxml');
}
__wxRoute = 'packageToB/pages/orderScanConfirm/orderScanConfirm';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/orderScanConfirm/orderScanConfirm.js';
define(
    'packageToB/pages/orderScanConfirm/orderScanConfirm.js',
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
        var r = require('../../$/a5');
        var i = require('../../$/jq');
        var n = require('../../c');
        (0, r.p)({
            pageProperties: n.dr,
            mixins: [t.h9],
            data: {
                order: null,
                manageOrderInfo: {},
                selectedNumber: 0,
                parentOrderSn: ''
            },
            ticket: '',
            onSignIn() {
                var { scene: e } = this.$query;
                if ('t=' !== (e = decodeURIComponent(e)).slice(0, 2)) {
                    this.ticket = 'test';
                    this.setData({
                        parentOrderSn: this.$query.order_sn
                    });
                    return void this.initOrderInfo();
                }
                this.ticket = e.slice(2);
                if (this.ticket) {
                    this.initData();
                    this.queryMyAdminPerm();
                } else {
                    (0, t.dz)({
                        url: t.L.index
                    });
                }
            },
            initData: function () {
                var that = this;
                return (0, t.f)(
                    (0, t.o)(function () {
                        return (0, t.f)(that.fetchTicketInfo(), function (r) {
                            return (function () {
                                if (r) {
                                    return (0, t.f)(that.fetchOrderIdentity(r), function (t) {
                                        if (t) {
                                            if (t.administeredActivityOwnerUin) {
                                                that.$switchUserNo(t.administeredActivityOwnerUin);
                                            }
                                            if (t.isSelfSiteManager) {
                                                that.setData({
                                                    isSiteCommission: true
                                                });
                                            }
                                            if (t.isShareHelpSeller) {
                                                return void that.noVerifyWarning();
                                            }
                                            that.setData({
                                                parentOrderSn: r,
                                                adminUserNo: t.administeredActivityOwnerUin || ''
                                            });
                                            that.initOrderInfo();
                                        } else {
                                            that.noVerifyWarning();
                                        }
                                    });
                                }
                                that.$showToast({
                                    title: '无订单号'
                                });
                            })();
                        });
                    }, t.q)
                );
            },
            noVerifyWarning() {
                this.$showToast({
                    title: '您无权核销该订单，请联系团长'
                });
            },
            resetData() {
                this.setData({
                    selectedNumber: 0,
                    manageOrderInfo: {},
                    order: null
                });
            },
            initOrderInfo: (0, t._)(function () {
                var that = this;
                var { parentOrderSn: r } = that;
                return (0, t.f)(that.fetchOrderInfo(r), function (t) {
                    that.setData({
                        order: (0, n.ds)(t)
                    });
                });
            }),
            fetchTicketInfo() {
                return this.$baseRequest(
                    e(
                        e({}, i.q),
                        {},
                        {
                            data: {
                                ticket: this.ticket
                            }
                        }
                    )
                ).then((e) => (0, t.k)(e, 'extra.parentOrderSn'));
            },
            fetchOrderIdentity(r) {
                return this.$baseRequest(
                    e(
                        e({}, n.dt),
                        {},
                        {
                            data: {
                                parentOrderSn: r
                            }
                        }
                    )
                )
                    .then((e) => (0, t.k)(e, 'result'))
                    .catch(() => false);
            },
            fetchOrderInfo: (e) =>
                (0, n.c6)({
                    data: {
                        parent_order_sn: e
                    }
                }).then((e) => e),
            handleViewActivity() {
                this.$click({
                    page_el_sn: 5324031
                });
                var { order: e } = this;
                (0, t.bK)(e.activityNo);
            },
            handleOrderInfoChange(e) {
                var { value: r } = (0, t.g)(e);
                this.setData({
                    order: r
                });
            },
            handleSelectChange(e) {
                var { orderSelectInfo: r } = (0, t.g)(e);
                this.setData({
                    manageOrderInfo: r
                });
                this.updateSelectedNumber();
            },
            updateSelectedNumber() {
                var { manageOrderInfo: e } = this;
                var t = Object.keys(e).filter((t) => e[t]).length;
                this.setData({
                    selectedNumber: t
                });
            },
            handleSubmit: (0, t.bM)(
                (0, t._)(function () {
                    var that = this;
                    that.$click({
                        page_el_sn: 5324030
                    });
                    var { manageOrderInfo: i, order: a, selectedNumber: s } = that;
                    if (s) {
                        that.$showLoading({
                            title: '核销中',
                            mask: true
                        });
                        var o = Object.keys(i)
                            .filter((e) => i[e])
                            .map((e) => ({
                                orderSn: e,
                                verifyCount: i[e].chooseNumber
                            }))
                            .filter((e) => 0 !== e.verifyCount);
                        return (0, t.o)(
                            function () {
                                return (0, t.f)(
                                    that.$baseRequest(
                                        e(
                                            e({}, n.du),
                                            {},
                                            {
                                                data: {
                                                    subOrderVerificationList: o,
                                                    parentOrderSn: a.parentOrderSn
                                                }
                                            }
                                        )
                                    ),
                                    function (e) {
                                        e = e || {};
                                        that.$hideLoading();
                                        var { errorCode: t } = e || {};
                                        if (1000000 !== t) {
                                            throw e;
                                        }
                                        that.$showToast({
                                            title: '核销完成',
                                            icon: 'none'
                                        });
                                        setTimeout(() => {
                                            that.resetData();
                                            that.initOrderInfo();
                                        }, 800);
                                    }
                                );
                            },
                            function (e) {
                                that.$hideLoading();
                                that.$showToast({
                                    title: e.errorMsg || '核销失败，请稍后重试',
                                    icon: 'none'
                                });
                            }
                        );
                    }
                    that.$showToast({
                        title: '请选择核销商品'
                    });
                })
            )
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/orderScanConfirm/orderScanConfirm.js'
    }
);
require('./packageToB/pages/orderScanConfirm/orderScanConfirm.js');
