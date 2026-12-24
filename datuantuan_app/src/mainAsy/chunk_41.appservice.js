$gwx3_XC_38 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_38 || [];
        function gz$gwx3_XC_38_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeDialog']);
                Z([1, false]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_38 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_38 = true;
        var x = ['./mainAsy/a/bv.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_38_1();
            var bKL = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            _(r, bKL);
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
                g = '$gwx3_XC_38';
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
    $gwx3_XC_38();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bv.wxml'] = [$gwx3_XC_38, './mainAsy/a/bv.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bv.wxml'] = $gwx3_XC_38('./mainAsy/a/bv.wxml');
}
__wxRoute = 'mainAsy/a/bv';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/bv.js';
define(
    'mainAsy/a/bv.js',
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

        var t = require('../../c');
        var i = 3771189;
        var o = 5960048;
        (0, t.p)({
            p: {
                mallCouponVO: [3, {}],
                mallCouponEventInfo: [3, {}],
                organizer: [3, {}],
                globalDiscountInfo: [3, {}],
                bizToastData: [
                    3,
                    {},
                    function (i) {
                        if (i && i.globalFirstDiscountInfo) {
                            var { globalFirstDiscountInfo: o } = i || {};
                            var { globalDiscountInfo: e } = this;
                            var { couponAmount: s, period: n } = o || {};
                            e.couponAmountDesc = t.N.price(s || 0, 100);
                            e.duration = '有效期' + n + '天';
                            this.s({
                                globalDiscountInfo: e,
                                isGlobalDiscount: true
                            });
                        }
                    }
                ],
                inActivity: [2, false],
                isGlobalDiscount: [2, false]
            },
            d: {
                isGlobalDiscount: false
            },
            ready() {
                var { inActivity: e, isGlobalDiscount: s } = this;
                (0, t.K)({
                    type: 'newer_discount',
                    tags: {
                        newerDiscount: (s ? 'global' : 'activity') + '-total'
                    }
                });
                this.$impr({
                    page_el_sn: e ? i : o,
                    extParams: {
                        newer_coupon_type: Number(s)
                    }
                });
            },
            m: {
                lk() {
                    this.t('success');
                    (0, t.K)({
                        type: 'newer_discount',
                        tags: {
                            newerDiscount: 'activity-receive'
                        }
                    });
                    this.$click({
                        page_el_sn: this.inActivity ? i : o,
                        extParams: {
                            newer_coupon_type: 0
                        }
                    });
                },
                closeDialog() {
                    this.t('close');
                },
                handleReceiveGlobalDiscountCoupon() {
                    var { userNo: e } = this.organizer || {};
                    if (e) {
                        this.$baseRequest({
                            url: '/api/ktt_group/platform_subsidy/v2/global_first_discount/send_coupon',
                            $s: true,
                            $c: true,
                            data: {
                                ownerUserNo: e
                            }
                        })
                            .then((i) => {
                                (0, t.h)({
                                    title: '领取成功',
                                    icon: 'none'
                                });
                                this.t('receiveSuccess');
                            })
                            .catch(t.e);
                        (0, t.K)({
                            type: 'newer_discount',
                            tags: {
                                newerDiscount: 'global-receive'
                            }
                        });
                        this.$click({
                            page_el_sn: this.inActivity ? i : o,
                            extParams: {
                                newer_coupon_type: 1
                            }
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/bv.js'
    }
);
require('./mainAsy/a/bv.js');
