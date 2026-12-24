$gwx8_XC_41 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_41 || [];
        function gz$gwx8_XC_41_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_41_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_41_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_41_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '自动退款设置']);
                Z([3, 'ciu']);
                Z([[7], [3, 'open']]);
                Z(z[3]);
                Z(z[3]);
                Z([[7], [3, 'showConfirmModal']]);
                Z([3, 'BL']);
                Z([3, 'clickConfirmBtn']);
                Z([3, '取消']);
                Z([3, '确定']);
                Z([3, 'wx/5026']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_41_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_41_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_41 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_41 = true;
        var x = ['./packageCenter/pages/autoRefundSetting/autoRefundSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_41_1();
            var o2YB = _n('r');
            _rz(z, o2YB, 'style', 0, e, s, gg);
            var h5YB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o2YB, h5YB);
            var o6YB = _n('v');
            _rz(z, o6YB, 'class', 2, e, s, gg);
            var c7YB = _v();
            _(o6YB, c7YB);
            if (_oz(z, 3, e, s, gg)) {
                c7YB.wxVkey = 1;
            }
            var o8YB = _v();
            _(o6YB, o8YB);
            if (_oz(z, 4, e, s, gg)) {
                o8YB.wxVkey = 1;
            }
            c7YB.wxXCkey = 1;
            o8YB.wxXCkey = 1;
            _(o2YB, o6YB);
            var f3YB = _v();
            _(o2YB, f3YB);
            if (_oz(z, 5, e, s, gg)) {
                f3YB.wxVkey = 1;
            }
            var l9YB = _n('t');
            _(o2YB, l9YB);
            var c4YB = _v();
            _(o2YB, c4YB);
            if (_oz(z, 6, e, s, gg)) {
                c4YB.wxVkey = 1;
                var a0YB = _mz(z, 'i', ['overDialog', -1, 'show', -1, 'bind:cancel', 7, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3], [], e, s, gg);
                var tAZB = _n('a');
                _rz(z, tAZB, 'src', 11, e, s, gg);
                _(a0YB, tAZB);
                _(c4YB, a0YB);
            }
            f3YB.wxXCkey = 1;
            c4YB.wxXCkey = 1;
            c4YB.wxXCkey = 3;
            _(r, o2YB);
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
                g = '$gwx8_XC_41';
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
    $gwx8_XC_41();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/autoRefundSetting/autoRefundSetting.wxml'] = [$gwx8_XC_41, './packageCenter/pages/autoRefundSetting/autoRefundSetting.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/autoRefundSetting/autoRefundSetting.wxml'] = $gwx8_XC_41('./packageCenter/pages/autoRefundSetting/autoRefundSetting.wxml');
}
__wxRoute = 'packageCenter/pages/autoRefundSetting/autoRefundSetting';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/autoRefundSetting/autoRefundSetting.js';
define(
    'packageCenter/pages/autoRefundSetting/autoRefundSetting.js',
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
        var e = require('../../../c');
        var a = require('../../$/kq');
        var n = require('../../c');
        (0, e.f_)({
            pageProperties: n.a2,
            behaviors: [e.s],
            data: {
                open: false,
                amount: '',
                showConfirmModal: false,
                afterSaleApplyTimeOut: 12
            },
            methods: {
                onSignIn() {
                    this.querySetting();
                },
                querySetting: (0, e._)(function () {
                    var that = this;
                    return (0, e.f)(
                        (0, a.g)({
                            data: {
                                settingGroup: 27
                            }
                        }).catch(e.e),
                        function (a) {
                            var n = (0, e.k)(a || {}, 'result.autoRefundSetting.isAutoRefund');
                            var i = (0, e.k)(a || {}, 'result.autoRefundSetting.refundAmount') || 0;
                            var r = (0, e.k)(a || {}, 'result.autoRefundSetting.afterSaleApplyTimeOut') || 12;
                            that.s({
                                open: n,
                                amount: e.N.price(i, 100),
                                afterSaleApplyTimeOut: r
                            });
                        }
                    );
                }),
                handleSwitch() {
                    var { open: t } = this;
                    var e = {
                        open: !t
                    };
                    if (e.open) {
                        e.amount = '10';
                    }
                    this.s(e);
                },
                handleConfirm() {
                    var { open: t, amount: a, afterSaleApplyTimeOut: n } = this;
                    var i = new e.bN();
                    if (t) {
                        if (!a) {
                            return this.$showToast({
                                title: '请输入退款金额'
                            });
                        }
                        i.add('required', n, '请输入申请售后超过时间');
                        i.add('onlyNumber', n, '申请售后超过时间只能是整数');
                        i.add('maxValue', n, 24, '申请售后超过时间不能大于24');
                        i.add('minValue', n, 1, '申请售后超过时间不能小于1');
                        var r = i.validate();
                        if (r) {
                            return void this.$showToast({
                                title: r
                            });
                        }
                        this.BL();
                    } else {
                        this.BM();
                    }
                },
                BL() {
                    this.s({
                        showConfirmModal: !this.showConfirmModal
                    });
                },
                BM: (0, e._)(function () {
                    var that = this;
                    var { open: a, amount: n, afterSaleApplyTimeOut: i } = that;
                    var r = Math.round(100 * parseFloat(n));
                    return (0, e.G)(
                        (0, e.o)(
                            function () {
                                return (0, e.f)(
                                    (0, e.ct)({
                                        data: {
                                            autoRefundSetting: {
                                                isAutoRefund: a,
                                                refundAmount: a ? r : 0,
                                                afterSaleApplyTimeOut: i
                                            }
                                        }
                                    }),
                                    function (a) {
                                        return (0, e.D)(function () {
                                            if (a) {
                                                that.$showToast({
                                                    title: '设置成功'
                                                });
                                                return (0, e.f)((0, e.cP)(1000), function () {
                                                    (0, e.dy)();
                                                });
                                            }
                                        });
                                    }
                                );
                            },
                            function () {
                                that.$showToast({
                                    title: '设置失败，请稍后重试'
                                });
                            }
                        )
                    );
                }),
                clickConfirmBtn() {
                    this.BL();
                    this.BM();
                },
                BN(a) {
                    var { path: n, value: i } = (0, e.g)(a);
                    this.s(t({}, '' + n, i));
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/autoRefundSetting/autoRefundSetting.js'
    }
);
require('./packageCenter/pages/autoRefundSetting/autoRefundSetting.js');
