$gwx8_XC_84 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_84 || [];
        function gz$gwx8_XC_84_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_84_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_84_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_84_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '新人首单优惠']);
                Z([[7], [3, 'isSuccess']]);
                Z([3, 'c-b']);
                Z([[7], [3, 'showCreate']]);
                Z([3, 'handleEnd']);
                Z([[7], [3, 'discountItem']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_84_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_84_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_84 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_84 = true;
        var x = ['./packageCenter/pages/newFirstDiscount/newFirstDiscount.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_84_1();
            var lOPC = _n('r');
            _rz(z, lOPC, 'style', 0, e, s, gg);
            var tQPC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lOPC, tQPC);
            var aPPC = _v();
            _(lOPC, aPPC);
            if (_oz(z, 2, e, s, gg)) {
                aPPC.wxVkey = 1;
                var eRPC = _n('v');
                _rz(z, eRPC, 'class', 3, e, s, gg);
                var bSPC = _v();
                _(eRPC, bSPC);
                if (_oz(z, 4, e, s, gg)) {
                    bSPC.wxVkey = 1;
                } else {
                    bSPC.wxVkey = 2;
                    var oTPC = _mz(z, 'j9', ['bind:handleEnd', 5, 'discountItem', 1], [], e, s, gg);
                    _(bSPC, oTPC);
                }
                bSPC.wxXCkey = 1;
                bSPC.wxXCkey = 3;
                _(aPPC, eRPC);
            }
            aPPC.wxXCkey = 1;
            aPPC.wxXCkey = 3;
            _(r, lOPC);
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
                g = '$gwx8_XC_84';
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
    $gwx8_XC_84();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/newFirstDiscount/newFirstDiscount.wxml'] = [$gwx8_XC_84, './packageCenter/pages/newFirstDiscount/newFirstDiscount.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/newFirstDiscount/newFirstDiscount.wxml'] = $gwx8_XC_84('./packageCenter/pages/newFirstDiscount/newFirstDiscount.wxml');
}
__wxRoute = 'packageCenter/pages/newFirstDiscount/newFirstDiscount';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/newFirstDiscount/newFirstDiscount.js';
define(
    'packageCenter/pages/newFirstDiscount/newFirstDiscount.js',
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
        var o = require('../../$/a5');
        var e = require('../../c');
        (0, o.p)({
            pageProperties: e.cb,
            data: {
                $gray: {
                    mallEventLimit: {
                        couponMinAmount: 100,
                        couponMaxAmount: 999900,
                        couponMaxTotalNum: 99999,
                        couponMinTotalNum: 1,
                        durationMax: 7
                    }
                },
                showCreate: true,
                couponAmount: '',
                couponTotalNum: '',
                duration: '',
                totalAmount: 0,
                discountItem: {},
                DISCOUNT_STATUS: e.D,
                isSuccess: false,
                usedNum: 0
            },
            onLoadNoLogin() {
                this.handleSubmit = (0, t.bM)(this.handleSubmit);
            },
            onLoad() {
                this.queryFirstDiscount();
            },
            changeAmount(a) {
                var { value: o } = (0, t.g)(a);
                this.setData({
                    couponAmount: o,
                    totalAmount: parseFloat(((parseFloat(o) || 0) * (parseFloat(this.couponTotalNum) || 0)).toFixed(2))
                });
            },
            changeNum(a) {
                var { value: o } = (0, t.g)(a);
                this.setData({
                    couponTotalNum: o,
                    totalAmount: parseFloat(((parseFloat(o) || 0) * (parseFloat(this.couponAmount) || 0)).toFixed(2))
                });
            },
            changeDuration(a) {
                var { value: o } = (0, t.g)(a);
                this.setData({
                    duration: o
                });
            },
            handleSubmit: (0, t._)(function () {
                var that = this;
                var {
                    couponAmount: u,
                    duration: n,
                    couponTotalNum: i,
                    $gray: { mallEventLimit: r }
                } = that;
                var { couponMinAmount: s, couponMaxAmount: d, couponMaxTotalNum: c, couponMinTotalNum: l, durationMax: m } = r;
                var h = t.N.price(s, 100);
                var p = t.N.price(d, 100);
                var v = new t.bN();
                v.add('required', u, '请输入金额');
                v.add('shouldBePrice', u, '请输入正确的金额');
                v.add('minValue', 100 * parseFloat(u), s, '金额不能小于' + h + '元');
                v.add('maxValue', 100 * parseFloat(u), d, '金额不能大于' + p + '元');
                v.add('required', i, '请输入可优惠人数');
                v.add('onlyPositiveNumber', i, '请输入正确的可优惠人数');
                v.add('minValue', i, l, '可优惠人数不能小于' + l);
                v.add('maxValue', i, c, '可优惠人数不能大于' + c);
                v.add('required', n, '请输入有效期');
                v.add('onlyPositiveNumber', n, '请输入正确的有效期');
                v.add('maxValue', n, m, '有效期不能大于' + m + '天');
                var N = v.validate();
                if (!N) {
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                a(
                                    a({}, e.cc),
                                    {},
                                    {
                                        data: {
                                            coupon_amount: Math.round(100 * parseFloat(u)),
                                            coupon_total_num: i,
                                            duration: n
                                        }
                                    }
                                )
                            )
                            .catch(t.e),
                        function (a) {
                            var { result: t } = a || {};
                            that.handleDiscountInfo(t);
                        }
                    );
                }
                that.$showToast({
                    title: N
                });
            }),
            queryFirstDiscount: (0, t._)(function () {
                var that = this;
                return (0, t.f)(that.$baseRequest(e.cd).catch(t.e), function (t) {
                    var { result: o } = t || {};
                    that.handleDiscountInfo(o);
                    that.setData({
                        isSuccess: true,
                        usedNum: (o || {}).firstDiscountUsedNumber || 0
                    });
                });
            }),
            handleDiscountInfo(a) {
                if (void 0 === a) {
                    a = {};
                }
                var { globalFirstDiscountInfo: t } = a || {};
                if (t) {
                    var o = (0, e.aW)(t);
                    this.setData({
                        discountItem: o,
                        showCreate: o.status !== e.D.using
                    });
                }
            },
            handleToRecord() {
                this.$addNextShowCallback(() => {
                    this.queryFirstDiscount();
                });
                (0, t.O)({
                    url: t.L.firstDiscountRecord
                });
            },
            handleEnd() {
                this.setData({
                    showCreate: true
                });
            },
            handleToCreate() {
                this.$click({
                    page_el_sn: 5957879
                });
                (0, t.O)({
                    url: t.L.createChain
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/newFirstDiscount/newFirstDiscount.js'
    }
);
require('./packageCenter/pages/newFirstDiscount/newFirstDiscount.js');
