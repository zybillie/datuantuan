$gwx8_XC_60 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_60 || [];
        function gz$gwx8_XC_60_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_60_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_60_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_60_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '创建优惠券']);
                Z([3, 'c1_']);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showCouponControlModal']]);
                Z([3, 'handleContinue']);
                Z([3, 'aQ']);
                Z([[7], [3, 'showShareModal']]);
                Z([3, 'handleCloseShareModal']);
                Z([3, 'inner']);
                Z([3, 'c2a']);
                Z([3, 'u']);
                Z([1, false]);
                Z([[6], [[7], [3, '$shareInfoPosterMap']], [[6], [[7], [3, 'SERVER_SHARE_SCENE']], [3, 'INPUT_COUPON']]]);
                Z([[6], [[7], [3, '$shareConfig']], [3, 'show']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_60_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_60_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_60 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_60 = true;
        var x = ['./packageCenter/pages/createInputCoupon/createInputCoupon.wxml', '../../a/d/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_60_1();
            var c64B = _n('r');
            _rz(z, c64B, 'style', 0, e, s, gg);
            var c94B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(c64B, c94B);
            var o04B = _n('v');
            _rz(z, o04B, 'class', 2, e, s, gg);
            var lA5B = e_[x[0]].j;
            _ic(x[1], e_, x[0], e, s, o04B, gg);
            var aB5B = _n('t');
            _(o04B, aB5B);
            lA5B.pop();
            _(c64B, o04B);
            var tC5B = _n('an');
            _rz(z, tC5B, 'id', 3, e, s, gg);
            _(c64B, tC5B);
            var h74B = _v();
            _(c64B, h74B);
            if (_oz(z, 4, e, s, gg)) {
                h74B.wxVkey = 1;
                var eD5B = _mz(z, 'ca', ['bind:cancel', 5, 'bind:confirm', 1], [], e, s, gg);
                _(h74B, eD5B);
            }
            var o84B = _v();
            _(c64B, o84B);
            if (_oz(z, 7, e, s, gg)) {
                o84B.wxVkey = 1;
                var bE5B = _mz(z, 'c', ['bind:close', 8, 'closeType', 1, 'exClsBgClass', 2], [], e, s, gg);
                _(o84B, bE5B);
            }
            var oF5B = _mz(z, 'eu', ['canShowShortLink', -1, 'bind:close', 11, 'preLoad', 1, 'shareParams', 2, 'show', 3], [], e, s, gg);
            _(c64B, oF5B);
            h74B.wxXCkey = 1;
            h74B.wxXCkey = 3;
            o84B.wxXCkey = 1;
            o84B.wxXCkey = 3;
            _(r, c64B);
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
                g = '$gwx8_XC_60';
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
    $gwx8_XC_60();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/createInputCoupon/createInputCoupon.wxml'] = [$gwx8_XC_60, './packageCenter/pages/createInputCoupon/createInputCoupon.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/createInputCoupon/createInputCoupon.wxml'] = $gwx8_XC_60('./packageCenter/pages/createInputCoupon/createInputCoupon.wxml');
}
__wxRoute = 'packageCenter/pages/createInputCoupon/createInputCoupon';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/createInputCoupon/createInputCoupon.js';
define(
    'packageCenter/pages/createInputCoupon/createInputCoupon.js',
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

        var e = require('../../../@babel/runtime/a');
        var a = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var o = require('../../$/a5');
        var n = require('../../c');
        var r = require('../../$/g');
        var u = [
            {
                type: n.ak.normal,
                name: '无门槛券'
            },
            {
                type: n.ak.reduce,
                name: '满减券'
            }
        ];
        (0, o.p)({
            pageProperties: n.al,
            mixins: [r.a, t.gZ, n.am, n.an],
            data: {
                eventType: n.ak.normal,
                TAB_LIST: u,
                couponAmount: '',
                couponThreshold: '',
                couponPeriod: '',
                couponNum: '',
                INPUT_COUPON_TYPE: n.ak,
                $gray: {
                    inputCouponAmount: {
                        packetMinAmount: 1,
                        packetMaxAmount: 5000,
                        maxCouponPeriod: 30,
                        maxCouponNum: 1000
                    },
                    dcRedPacket: false
                },
                freqShowStore: {
                    couponControlModal: false
                },
                showShareModal: false,
                eventNo: ''
            },
            onLoad() {
                var { is_create_new: e } = this.$query;
                this.isCreateNew = !!e;
                (0, t.g2)();
            },
            checkInValid() {
                var { couponRange: e, couponActivity: a, COUPON_RANGE: t } = this;
                return e !== t.PART || a
                    ? !(this.validateAmount() && this.validateThreshold() && this.validatePeriod() && this.validateNum())
                    : (this.$showToast({
                          title: '请至少选择一个团购'
                      }),
                      true);
            },
            handleSubmit: (0, t._)(function () {
                var that = this;
                var { couponAmount: o, couponRange: r, couponActivity: u, couponThreshold: i, couponPeriod: d, couponNum: h, eventType: l, COUPON_RANGE: s } = that;
                if (!that.checkInValid()) {
                    var c = l === n.ak.reduce && !that.noNeedCheckRate;
                    return (0, t.f)(
                        c && that.aP(i, o),
                        function (p) {
                            if (!c || p) {
                                return (0, t.f)(
                                    that.$showModal({
                                        title: '确认创建优惠券吗？',
                                        content: '收到领券链接的用户均可领取一张优惠券，券成本由团长承担',
                                        cancelText: '再想想',
                                        confirmText: '确认'
                                    }),
                                    function (c) {
                                        if (c.confirm) {
                                            var p = {};
                                            if (l === n.ak.reduce) {
                                                p.coupon_threshold = Math.round(100 * parseFloat(i)) || 0;
                                            }
                                            if (r === s.PART) {
                                                Object.assign(p, {
                                                    activity_no: u.activityNo
                                                });
                                            }
                                            return (0, t.f)(
                                                that
                                                    .$baseRequest(
                                                        a(
                                                            a({}, n.ao),
                                                            {},
                                                            {
                                                                data: a(
                                                                    {
                                                                        event_type: l,
                                                                        coupon_amount: Math.round(100 * parseFloat(o)) || 0,
                                                                        coupon_period: parseFloat(d) || 0,
                                                                        coupon_num: parseFloat(h) || 0
                                                                    },
                                                                    p
                                                                )
                                                            }
                                                        )
                                                    )
                                                    .catch(t.e),
                                                function (a) {
                                                    var { result: t } = a || {};
                                                    if (t && t.eventNo) {
                                                        that.setData({
                                                            showShareModal: true,
                                                            eventNo: t.eventNo
                                                        });
                                                    }
                                                }
                                            );
                                        }
                                    }
                                );
                            }
                        },
                        !c
                    );
                }
            }),
            handleContinue: (0, t._)(function () {
                var that = this;
                that.noNeedCheckRate = true;
                return (0, t.f)(that.handleSubmit(), function () {
                    that.noNeedCheckRate = false;
                });
            }),
            handleChangeTab(e) {
                var { type: a } = (0, t.g)(e);
                this.setData({
                    eventType: a
                });
            },
            handleValidate(e) {
                var a = e.validate();
                return (
                    !a ||
                    (this.$showToast({
                        title: a
                    }),
                    false)
                );
            },
            validateAmount() {
                var { couponThreshold: e, $gray: a, eventType: o, couponAmount: r } = this;
                var { packetMinAmount: u, packetMaxAmount: i } = a.inputCouponAmount;
                var d = new t.bN();
                var h = t.N.price(u, 100);
                var l = t.N.price(i, 100);
                d.add('required', r, '请输入优惠券面额');
                d.add('shouldBePrice', r, '请输入正确的优惠券面额');
                d.add('minValue', r, u / 100, '优惠券面额不能低于' + h + '元');
                d.add('maxValue', r, i / 100, '优惠券面额不能高于' + l + '元');
                if (o === n.ak.reduce && parseFloat(e) >= 0) {
                    d.add('maxValue', parseFloat(r), parseFloat(e), '优惠券金额不能大于用券使用门槛');
                }
                return this.handleValidate(d);
            },
            validateThreshold() {
                var { couponAmount: e, eventType: a, couponThreshold: o } = this;
                var r = new t.bN();
                if (a === n.ak.reduce) {
                    r.add('required', o, '请输入优惠券使用门槛');
                    r.add('shouldBePrice', o, '请输入正确的优惠券使用门槛');
                    r.add('maxValue', parseFloat(e) || 0, parseFloat(o), '优惠券金额不能大于用券使用门槛');
                }
                return this.handleValidate(r);
            },
            validatePeriod() {
                var {
                    couponPeriod: e,
                    $gray: {
                        inputCouponAmount: { maxCouponPeriod: a }
                    }
                } = this;
                var o = new t.bN();
                o.add('required', e, '请输入优惠券有效期');
                o.add('onlyPositiveNumber', e, '请输入正确的优惠券有效期');
                o.add('maxValue', e, a, '优惠券有效期不能超过' + a + '天');
                return this.handleValidate(o);
            },
            validateNum() {
                var {
                    couponNum: e,
                    $gray: {
                        inputCouponAmount: { maxCouponNum: a }
                    }
                } = this;
                var o = new t.bN();
                o.add('required', e, '请输入优惠券库存');
                o.add('onlyPositiveNumber', e, '请输入正确的优惠券库存');
                o.add('maxValue', e, a, '优惠券最大库存不能超过' + a + '张');
                return this.handleValidate(o);
            },
            handleChangeValue(a) {
                var { value: o, type: n } = (0, t.g)(a);
                this.setData(e({}, n, o));
            },
            handleAmountBlur(e) {
                var { value: a } = (0, t.g)(e);
                this.setData({
                    couponAmount: a
                });
                this.validateAmount();
            },
            handleThresholdBlur(e) {
                var { value: a } = (0, t.g)(e);
                this.setData({
                    couponThreshold: a
                });
                this.validateThreshold();
            },
            hanldePeriodBlur(e) {
                var { value: a } = (0, t.g)(e);
                this.setData({
                    couponPeriod: a
                });
                this.validatePeriod();
            },
            handleNumBlur(e) {
                var { value: a } = (0, t.g)(e);
                this.setData({
                    couponNum: a
                });
                this.validateNum();
            },
            handleCloseShareModal() {
                this.setData({
                    showShareModal: false
                });
                this.isCreateNew
                    ? (0, t.dy)()
                    : (0, t.dz)({
                          url: t.L.inputCoupon,
                          params: {
                              is_first: 1
                          }
                      });
            },
            handleShare: (0, t._)(function () {
                var { eventNo: e, couponPeriod: a, couponRange: o, COUPON_RANGE: n, couponActivity: r } = this;
                this._handleShare({
                    period: a,
                    eventNo: e,
                    activityNo: o === n.PART ? r.activityNo : ''
                });
                return (0, t.f)();
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/createInputCoupon/createInputCoupon.js'
    }
);
require('./packageCenter/pages/createInputCoupon/createInputCoupon.js');
