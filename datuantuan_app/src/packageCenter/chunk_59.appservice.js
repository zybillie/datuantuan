$gwx8_XC_65 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_65 || [];
        function gz$gwx8_XC_65_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_65_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_65_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_65_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '团员专属红包']);
                Z([3, 'g1']);
                Z([[7], [3, 'showConfirmRedPacketModal']]);
                Z([3, 'cancelPacketModal']);
                Z([3, 'lS']);
                Z([[7], [3, 'couponRange']]);
                Z([[7], [3, 'userLimit']]);
                Z([[7], [3, 'componAmount']]);
                Z([[6], [[7], [3, 'packetUserList']], [3, 'length']]);
                Z([[7], [3, 'payAmount']]);
                Z([[7], [3, 'showCouponControlModal']]);
                Z([3, 'openPacketModal']);
                Z([3, 'aQ']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_65_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_65_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_65 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_65 = true;
        var x = ['./packageCenter/pages/exclusiveRedPacket/exclusiveRedPacket.wxml', '../../a/d/a.wxml', '../../a/h/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_65_1();
            var o86B = _n('r');
            _rz(z, o86B, 'style', 0, e, s, gg);
            var tA7B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o86B, tA7B);
            var eB7B = _n('v');
            _rz(z, eB7B, 'class', 2, e, s, gg);
            var bC7B = e_[x[0]].j;
            _ic(x[1], e_, x[0], e, s, eB7B, gg);
            _ic(x[2], e_, x[0], e, s, eB7B, gg);
            var oD7B = _n('t');
            _(eB7B, oD7B);
            bC7B.pop();
            bC7B.pop();
            _(o86B, eB7B);
            var l96B = _v();
            _(o86B, l96B);
            if (_oz(z, 3, e, s, gg)) {
                l96B.wxVkey = 1;
                var xE7B = _mz(
                    z,
                    'j7',
                    ['isExclusivePacket', -1, 'bind:cancel', 4, 'bind:submit', 1, 'couponRange', 2, 'everyNumber', 3, 'oneAmount', 4, 'packetNum', 5, 'totalAmount', 6],
                    [],
                    e,
                    s,
                    gg
                );
                _(l96B, xE7B);
            }
            var a06B = _v();
            _(o86B, a06B);
            if (_oz(z, 11, e, s, gg)) {
                a06B.wxVkey = 1;
                var oF7B = _mz(z, 'ca', ['bind:cancel', 12, 'bind:confirm', 1], [], e, s, gg);
                _(a06B, oF7B);
            }
            l96B.wxXCkey = 1;
            l96B.wxXCkey = 3;
            a06B.wxXCkey = 1;
            a06B.wxXCkey = 3;
            _(r, o86B);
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
                g = '$gwx8_XC_65';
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
    $gwx8_XC_65();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/exclusiveRedPacket/exclusiveRedPacket.wxml'] = [$gwx8_XC_65, './packageCenter/pages/exclusiveRedPacket/exclusiveRedPacket.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/exclusiveRedPacket/exclusiveRedPacket.wxml'] = $gwx8_XC_65('./packageCenter/pages/exclusiveRedPacket/exclusiveRedPacket.wxml');
}
__wxRoute = 'packageCenter/pages/exclusiveRedPacket/exclusiveRedPacket';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/exclusiveRedPacket/exclusiveRedPacket.js';
define(
    'packageCenter/pages/exclusiveRedPacket/exclusiveRedPacket.js',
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
        var a = require('../../$/a5');
        var t = require('../../c');
        var o = require('../../$/cj');
        var i = require('../../$/i');
        var r = require('../../$/gb');
        var s = require('../../$/ga');
        require('../../../n/bh/a');
        var n = require('../../$/g');
        (0, a.p)({
            pageProperties: t.aA,
            mixins: [o.c, t.aB, i.a, n.a, e.gZ, t.an],
            data: {
                componAmount: '',
                couponThreshold: '',
                couponPeriod: '',
                packetUserList: [],
                payAmount: 0,
                couponType: r.E.normal,
                EXCLUSIVE_COUPON_TYPE: r.E,
                noKttPacket: true,
                isExclusive: true,
                userLimit: '',
                totalRedNum: 0,
                showConfirmRedPacketModal: false,
                freqShowStore: {
                    couponControlModal: false
                },
                sceneType: s.E.normal
            },
            onLoad() {
                this.$impr({
                    page_el_sn: t.az.normalPacketImpr
                });
            },
            changeTab(a) {
                var { type: o } = (0, e.g)(a);
                if (this.couponType !== o) {
                    this.$impr({
                        page_el_sn: o === r.E.normal ? t.az.normalPacketImpr : t.az.reducePacketImpr
                    });
                    this.setData({
                        couponType: o
                    });
                }
            },
            handleAmount() {
                var { packetUserList: e, componAmount: a, userLimit: t } = this;
                var o = e.length * (parseFloat(t) || 0);
                var i = Math.round(o * (parseFloat(a) || 0) * 100) / 100;
                this.setData({
                    payAmount: i,
                    totalRedNum: o
                });
            },
            changeUserLimit(a) {
                var { value: t } = (0, e.g)(a);
                this.setData({
                    userLimit: t
                });
            },
            changeUserLimitBlur(a) {
                var { value: t } = (0, e.g)(a);
                var o = new e.bN();
                o.add('required', t, '请输入红包个数');
                o.add('onlyNumber', t, '请输入整数个红包');
                o.add('minValue', t, 1, '每人最少1个');
                o.add('maxValue', t, 10, '每人最多10个');
                var i = o.validate();
                if (i) {
                    this.$showToast({
                        title: i
                    });
                }
                this.setData({
                    userLimit: t
                });
                this.handleAmount();
            },
            changeAmount(e) {
                this.setData({
                    componAmount: e.detail.value
                });
            },
            changeAmountBlur(a) {
                var { value: t } = (0, e.g)(a);
                if (this.lP(t)) {
                    this.setData({
                        componAmount: t
                    });
                    this.handleAmount();
                }
            },
            changeThreshold(e) {
                this.setData({
                    couponThreshold: e.detail.value
                });
            },
            changeThresholdBlur(a) {
                var { value: t } = (0, e.g)(a);
                if (this.lQ(t)) {
                    this.setData({
                        couponThreshold: t
                    });
                }
            },
            changePeriod(e) {
                var { value: a } = e.detail;
                this.setData({
                    couponPeriod: a
                });
            },
            changePeriodBlur(e) {
                var { value: a } = e.detail;
                if (this.lR(a)) {
                    this.setData({
                        couponPeriod: a
                    });
                }
            },
            lookDetail() {
                (0, e.O)({
                    url: e.L.exclusiveHistoryRecord
                });
            },
            navToSelect() {
                var { packetUserList: a } = this;
                e.J.trigger(204, {
                    packetUserList: a
                });
                if (this.cancelAddExclusive) {
                    this.cancelAddExclusive();
                }
                this.cancelAddExclusive = e.J.listenOnce(205, (a) => {
                    var { userList: t } = a;
                    this.setData({
                        packetUserList: (0, e.dB)(t)
                    });
                    this.handleAmount();
                });
                (0, e.O)({
                    url: e.L.exclusiveSelectMember
                });
            },
            handleSendPacket: (0, e._)(function () {
                var that = this;
                if (!that.checkInValid()) {
                    var { couponType: t, couponThreshold: o, componAmount: i } = that;
                    var s = t === r.E.reduce;
                    return (0, e.f)(
                        s && that.aP(o, i),
                        function (e) {
                            (s && !e) || that.openPacketModal();
                        },
                        !s
                    );
                }
            }),
            exclusiveCouponCreatedCallback(a) {
                var { eventNo: t, activityNo: o } = a.exclusiveRedPacketInfo || {};
                var i = {
                    red_event_no: t || ''
                };
                if (o) {
                    i.collection_activity_no = o;
                }
                (0, e.dz)({
                    url: e.L.exclusiveHistoryRecord,
                    params: i
                });
            },
            checkInValid() {
                var { couponRange: e, couponActivity: a, COUPON_RANGE: t } = this;
                return e !== t.PART || a
                    ? !this.validateExclusiveCoupon()
                    : (this.$showToast({
                          title: '请至少选择一个团购'
                      }),
                      true);
            },
            validateExclusiveCoupon() {
                var { packetUserList: a, componAmount: t, couponThreshold: o, couponPeriod: i, userLimit: r } = this;
                var s = new e.bN();
                s.add('required', a.length, '请选择团员');
                s.add('required', r, '请输入红包个数');
                s.add('onlyNumber', r, '请输入整数个红包');
                s.add('minValue', r, 1, '每人最少1个红包');
                s.add('maxValue', r, 10, '每人最多10个红包');
                var n = s.validate();
                if (n) {
                    this.$showToast({
                        title: n
                    });
                }
                return !n && this.lP(t) && this.lQ(o) && this.lR(i);
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/exclusiveRedPacket/exclusiveRedPacket.js'
    }
);
require('./packageCenter/pages/exclusiveRedPacket/exclusiveRedPacket.js');
