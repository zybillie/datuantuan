$gwx10_XC_69 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_69 || [];
        function gz$gwx10_XC_69_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_69_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_69_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_69_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([1, false]);
                Z([3, '创建团首单优惠']);
                Z([[7], [3, 'showExtraTrafficImprDialog']]);
                Z([3, 'changeExtraTrafficImprDialog']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_69_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_69_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_69 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_69 = true;
        var x = ['./packageCreate/pages/promotionSet/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_69_1();
            var oNIC = _n('r');
            _rz(z, oNIC, 'style', 0, e, s, gg);
            var aPIC = _mz(z, 'el', ['usePlace', -1, 'showHomeTip', 1, 'title', 1], [], e, s, gg);
            _(oNIC, aPIC);
            var tQIC = _n('mz');
            _(oNIC, tQIC);
            var lOIC = _v();
            _(oNIC, lOIC);
            if (_oz(z, 3, e, s, gg)) {
                lOIC.wxVkey = 1;
                var eRIC = _n('mg');
                _rz(z, eRIC, 'bind:close', 4, e, s, gg);
                _(lOIC, eRIC);
            }
            lOIC.wxXCkey = 1;
            lOIC.wxXCkey = 3;
            _(r, oNIC);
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
                g = '$gwx10_XC_69';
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
    $gwx10_XC_69();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/promotionSet/index.wxml'] = [$gwx10_XC_69, './packageCreate/pages/promotionSet/index.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/promotionSet/index.wxml'] = $gwx10_XC_69('./packageCreate/pages/promotionSet/index.wxml');
}
__wxRoute = 'packageCreate/pages/promotionSet/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/promotionSet/index.js';
define(
    'packageCreate/pages/promotionSet/index.js',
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

        var t = require('../../$/a5');
        var o = require('../../../c');
        var i = require('../../c');
        require('../../../n/bh/a');
        (0, t.p)({
            pageProperties: {
                page_sn: i.dJ.page_sn,
                page_name: i.dJ.page_name
            },
            mixins: [o.hm],
            pageNumber: 1,
            data: {
                collectionActivityNo: '',
                index: 0,
                usefulArr: i.dC,
                $gray: {
                    mallEventLimit: {
                        couponMinAmount: 100,
                        couponMaxAmount: 999900,
                        couponMaxTotalNum: 99999,
                        couponMinTotalNum: 1,
                        durationMax: 7
                    }
                },
                couponAmount: '',
                couponTotalNum: '',
                duration: '',
                limitObj: {
                    couponMaxAmount: 99999999,
                    couponMinAmount: 0,
                    couponMaxTotalNum: 999999999,
                    couponMinTotalNum: 0
                }
            },
            onLoad(t) {
                this.query = t;
                this.limitObj = this.$gray.mallEventLimit;
                this.unsubscribeResetPromotion = o.J.listen(17, this.resetData.bind(this));
            },
            onUnload() {
                if (this.unsubscribeResetPromotion) {
                    this.unsubscribeResetPromotion();
                }
            },
            discountPeopleChange(t) {
                var i = (0, o.g)(t, 'value');
                this.setData({
                    couponTotalNum: i
                });
            },
            discountMoneyChange(t) {
                var i = (0, o.g)(t, 'value');
                var n = String(i);
                var a = n.indexOf('.');
                var u = '';
                if (a >= 0) {
                    u = n.slice(a + 1);
                }
                if (u.length > 2) {
                    (0, o.h)({
                        title: '小数点后最多输入两位',
                        icon: 'none'
                    });
                    this.setData({
                        couponAmount: this.couponAmount
                    });
                } else {
                    this.setData({
                        couponAmount: i
                    });
                }
            },
            verifyContent() {
                var { couponTotalNum: t, duration: i } = this;
                var { couponAmount: n } = this;
                var a = '';
                if ('' === (n *= 100)) {
                    a = '请输入立减金额！';
                } else {
                    '' === t
                        ? (a = '请输入可享优惠人数！')
                        : '' === i
                        ? (a = '请输入优惠有效期！')
                        : n > this.limitObj.couponMaxAmount
                        ? (a = '填写金额超过上限' + o.N.price(this.limitObj.couponMaxAmount, 100) + '元！')
                        : n < this.limitObj.couponMinAmount
                        ? (a = '填写金额低于下限' + o.N.price(this.limitObj.couponMinAmount, 100) + '元！')
                        : t > this.limitObj.couponMaxTotalNum
                        ? (a = '填写人数超过上限' + this.limitObj.couponMaxTotalNum + '！')
                        : t < this.limitObj.couponMinTotalNum && (a = '填写人数低于下限' + this.limitObj.couponMinTotalNum + '！');
                }
                return (
                    !a ||
                    ((0, o.h)({
                        title: a,
                        icon: 'none'
                    }),
                    false)
                );
            },
            resetData(t) {
                var {
                    data: { usableRange: o, duration: i, couponTotalNum: n, couponAmountDesc: a }
                } = void 0 === t ? {} : t;
                this.setData({
                    couponAmount: a,
                    couponTotalNum: n,
                    duration: i,
                    index: o
                });
            },
            handleUsefulChange(t) {
                this.setData({
                    index: t.detail.value
                });
            },
            submit() {
                var { couponTotalNum: t, couponAmount: i, duration: n, index: a, usefulArr: u } = this;
                if (this.verifyContent()) {
                    (0, o.y)({
                        page_el_sn: 3768184
                    });
                    var e = {
                        couponAmount: Math.round(100 * parseFloat(i, 10)),
                        couponTotalNum: t,
                        duration: n,
                        usableRange: u[a].index,
                        isReset: true
                    };
                    o.J.trigger(66, e);
                    (0, o.hC)({
                        target: o.L.createChain
                    });
                }
            },
            handleSet() {
                this.$click({
                    page_el_sn: 5957942
                });
                (0, o.O)({
                    url: o.L.newFirstDiscount
                });
            },
            changeExtraTrafficImprDialog() {
                this.setData({
                    showExtraTrafficImprDialog: !this.showExtraTrafficImprDialog
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/promotionSet/index.js'
    }
);
require('./packageCreate/pages/promotionSet/index.js');
