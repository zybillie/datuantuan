$gwx3_XC_30 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_30 || [];
        function gz$gwx3_XC_30_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeDialog']);
                Z([1, false]);
                Z([3, 'top: 55%;']);
                Z([[7], [3, 'couponList']]);
                Z([3, 'index']);
                Z([3, '60']);
                Z([[7], [3, 'item']]);
                Z([3, 'akd']);
                Z([3, 'dialog']);
                Z([[7], [3, 'isExpiredCoupon']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_30 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_30 = true;
        var x = ['./mainAsy/a/bo.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_30_1();
            var o2J = _mz(z, 'c', ['bind:close', 0, 'showClose', 1, 'styles', 1], [], e, s, gg);
            var x3J = _v();
            _(o2J, x3J);
            var o4J = function (c6J, f5J, h7J, gg) {
                var c9J = _mz(z, 'ed', ['baseFontSize', 5, 'item', 1, 'itemClass', 2, 'style', 3], [], c6J, f5J, gg);
                var o0J = _v();
                _(c9J, o0J);
                if (_oz(z, 9, c6J, f5J, gg)) {
                    o0J.wxVkey = 1;
                }
                o0J.wxXCkey = 1;
                _(h7J, c9J);
                return h7J;
            };
            x3J.wxXCkey = 4;
            _2z(z, 3, o4J, e, s, gg, x3J, 'item', 'index', 'index');
            _(r, o2J);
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
                g = '$gwx3_XC_30';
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
    $gwx3_XC_30();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bo.wxml'] = [$gwx3_XC_30, './mainAsy/a/bo.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bo.wxml'] = $gwx3_XC_30('./mainAsy/a/bo.wxml');
}
__wxRoute = 'mainAsy/a/bo';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/bo.js';
define(
    'mainAsy/a/bo.js',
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

        var o = require('../../c');
        var t = ['去使用', '去查看', '查看更多'];
        var i = 'groupDetailCouponToast';
        var s = 'expiredCouponToast';
        (0, o.p)({
            b: [o.fc, o.Z],
            p: {
                bizToastData: [
                    3,
                    {},
                    function (o) {
                        if (o) {
                            this.initData(o);
                        }
                    }
                ],
                isExpiredCoupon: [2, true],
                isPenaltyCoupon: [2, false]
            },
            lifetimes: {
                attached() {
                    this.t('onConfirmCommonToast');
                }
            },
            d: {
                couponList: [],
                backGroundClass: '',
                buttonText: '去使用',
                aboveButtonText: '优惠券由团长发放，下单时可自动扣减',
                couponNum: 0
            },
            m: {
                initData(t) {
                    var { couponList: i = [], couponInfo: s = [] } = t;
                    var n = (i.length > 0 ? i : s.length > 0 ? s : []).map((t) => this.formatCoupon(t, o.ee.UNUSED, this.isPenaltyCoupon));
                    var a = n.length;
                    this.handleImpr(a);
                    var e = this.isExpiredCoupon;
                    var p = e ? '去使用' : (this.isPenaltyCoupon, '立即使用');
                    if (e || this.isPenaltyCoupon) {
                        a = (n = n.slice(0, 3)).length;
                        if (e) {
                            p = this.af4(a);
                        }
                    }
                    this.s({
                        couponList: n,
                        backGroundClass: a > 3 ? 'massive' : 'num-' + a,
                        buttonText: p,
                        couponNum: a,
                        isPenaltyCoupon: this.isPenaltyCoupon,
                        aboveButtonText: this.isPenaltyCoupon ? '共' + a + '张优惠券已放入【个人中心-优惠券】' : this.aboveButtonText
                    });
                },
                closeDialog() {
                    this.t('close');
                },
                handleImpr(o) {
                    this.$impr({
                        page_el_sn: 5239146,
                        extParams: {
                            coupon_num: o,
                            toast_name: this.isExpiredCoupon ? s : i
                        }
                    });
                },
                onUseCoupon() {
                    var { couponList: t, isExpiredCoupon: n, couponNum: a } = this;
                    this.$click({
                        page_el_sn: 5239148,
                        extParams: {
                            toast_name: n ? s : i
                        }
                    });
                    if (n) {
                        1 === a
                            ? this.qT(t[0])
                            : (0, o.O)({
                                  url: o.L.couponCenter
                              });
                    }
                    if (this.isPenaltyCoupon) {
                        (0, o.O)({
                            url: o.L.couponCenter
                        });
                    }
                    this.t('onUseCoupon');
                },
                af3(t) {
                    var { couponList: i } = this;
                    var { index: s } = (0, o.g)(t);
                    this.qT(i[s]);
                },
                qT(t) {
                    var { activityNo: i, ownerUserNo: s, isPointMallPhysicalCoupon: n = false, prizeNo: a } = t || {};
                    n && a
                        ? (0, o.O)({
                              url: o.L.pointGoodsDetail,
                              params: {
                                  prize_no: a,
                                  user_no: s
                              }
                          })
                        : i
                        ? (0, o.O)({
                              url: o.L.activity,
                              params: {
                                  collection_activity_no: i
                              }
                          })
                        : s &&
                          (0, o.O)({
                              url: o.L.captain,
                              params: {
                                  user_no: s
                              }
                          });
                },
                af4: (o) => t[o - 1]
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/bo.js'
    }
);
require('./mainAsy/a/bo.js');
