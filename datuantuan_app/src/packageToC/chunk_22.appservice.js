$gwx14_XC_15 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_15 || [];
        function gz$gwx14_XC_15_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_15_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_15_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_15_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'gyf']);
                Z([3, 'gyg']);
                Z([3, 'na']);
                Z([3, 'gyh']);
                Z([3, 'gyi']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, '9706144']);
                Z([3, 'navToActivity']);
                Z([3, 'gyk']);
                Z(z[6]);
                Z([3, 'sk']);
                Z([3, 'aspectFill']);
                Z([3, '288']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsPicUrl']]);
                Z([3, 'gyn']);
                Z([[6], [[7], [3, 'redPacketInfo']], [3, 'totalNum']]);
                Z([[6], [[7], [3, 'redPacketInfo']], [3, 'isReceived']]);
                Z([3, 'Yx']);
                Z([3, 'c65']);
                Z([3, '9706143']);
                Z([[6], [[7], [3, 'mallCouponEventInfo']], [3, 'couponAmount']]);
                Z([[6], [[7], [3, 'mallCouponEventInfo']], [3, 'isReceived']]);
                Z([3, 'Yy']);
                Z(z[18]);
                Z(z[19]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_15_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_15_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_15 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_15 = true;
        var x = ['./packageToC/b/c/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_15_1();
            var aT9 = _n('v');
            _rz(z, aT9, 'class', 0, e, s, gg);
            var tU9 = _n('v');
            _rz(z, tU9, 'class', 1, e, s, gg);
            var eV9 = _mz(z, 'v', ['bindtap', 2, 'class', 1], [], e, s, gg);
            var bW9 = _mz(z, 'j', ['externalClass', 4, 'src', 1], [], e, s, gg);
            _(eV9, bW9);
            _(tU9, eV9);
            var oX9 = _mz(z, 'e', ['useNew', -1, 'log', 6], [], e, s, gg);
            var xY9 = _mz(z, 'v', ['bindtap', 7, 'class', 1, 'data-log', 2], [], e, s, gg);
            var oZ9 = _mz(z, 'g', ['externalClass', 10, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], e, s, gg);
            _(xY9, oZ9);
            _(oX9, xY9);
            _(tU9, oX9);
            _(aT9, tU9);
            var f19 = _n('v');
            _rz(z, f19, 'class', 14, e, s, gg);
            var c29 = _v();
            _(f19, c29);
            if (_oz(z, 15, e, s, gg)) {
                c29.wxVkey = 1;
                var h39 = _v();
                _(c29, h39);
                if (_oz(z, 16, e, s, gg)) {
                    h39.wxVkey = 1;
                } else {
                    h39.wxVkey = 2;
                    var o49 = _mz(z, 'v', ['bindtap', 17, 'class', 1], [], e, s, gg);
                    var c59 = _mz(z, 'e', ['useNew', -1, 'log', 19], [], e, s, gg);
                    _(o49, c59);
                    _(h39, o49);
                }
                h39.wxXCkey = 1;
                h39.wxXCkey = 3;
            } else if (_oz(z, 20, e, s, gg)) {
                c29.wxVkey = 2;
                var o69 = _v();
                _(c29, o69);
                if (_oz(z, 21, e, s, gg)) {
                    o69.wxVkey = 1;
                } else {
                    o69.wxVkey = 2;
                    var l79 = _mz(z, 'v', ['bindtap', 22, 'class', 1], [], e, s, gg);
                    var a89 = _mz(z, 'e', ['useNew', -1, 'log', 24], [], e, s, gg);
                    _(l79, a89);
                    _(o69, l79);
                }
                o69.wxXCkey = 1;
                o69.wxXCkey = 3;
            }
            c29.wxXCkey = 1;
            c29.wxXCkey = 3;
            c29.wxXCkey = 3;
            _(aT9, f19);
            _(r, aT9);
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
                g = '$gwx14_XC_15';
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
    $gwx14_XC_15();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/b/c/a.wxml'] = [$gwx14_XC_15, './packageToC/b/c/a.wxml'];
} else {
    __wxAppCode__['packageToC/b/c/a.wxml'] = $gwx14_XC_15('./packageToC/b/c/a.wxml');
}
__wxRoute = 'packageToC/b/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/b/c/a.js';
define(
    'packageToC/b/c/a.js',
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

        var t = require('../../../@babel/runtime/w');
        var e = require('../../../c');
        (0, e.p)({
            b: [e.cd],
            p: {
                item: [
                    3,
                    {},
                    function (t) {
                        if (t) {
                            var { redPacketInfo: e, mallCouponEventInfo: n } = t;
                            this.s({
                                redPacketInfo: e,
                                mallCouponEventInfo: n
                            });
                        }
                    }
                ]
            },
            d: {
                mallCouponEventInfo: {},
                redPacketInfo: {}
            },
            lifetimes: {
                attached() {}
            },
            m: {
                Yx: (0, e.bM)(
                    (0, e._)(function () {
                        var that = this;
                        var { item: o, redPacketInfo: i } = that;
                        that.$click({
                            page_el_sn: 9706143
                        });
                        var { activityNo: a } = o || {};
                        return (0, e.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_group/platform_subsidy/v2/group_coupon/send',
                                    $c: true,
                                    data: {
                                        collection_activity_no: a
                                    }
                                })
                                .catch((t) => {
                                    var { errorCode: e } = t;
                                    if (10058 === e) {
                                        that.s({
                                            'redPacketInfo.isReceived': true
                                        });
                                    }
                                }),
                            function (o) {
                                var a = (0, e.k)(o, 'result.couponInfoV2');
                                return (0, e.D)(function () {
                                    if (a) {
                                        var { couponAmount: o, couponThreshold: c } = a;
                                        that.s({
                                            redPacketInfo: t(
                                                t({}, i),
                                                {},
                                                {
                                                    isReceived: true,
                                                    couponAmount: o,
                                                    couponAmountYuan: e.N.price(o, 100),
                                                    couponThresholdYuan: c > o ? e.N.price(c, 100) : ''
                                                }
                                            )
                                        });
                                        return (0, e.f)(
                                            (0, e.aj)({
                                                title: '领取成功，去使用～'
                                            }),
                                            function () {
                                                that.navToActivity();
                                            }
                                        );
                                    }
                                });
                            }
                        );
                    })
                ),
                Yy: (0, e.bM)(
                    (0, e._)(function () {
                        var that = this;
                        var { item: n } = that;
                        that.$click({
                            page_el_sn: 9706143
                        });
                        var { activityNo: o } = n || {};
                        return (0, e.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_group/mall_coupon/coupon/send',
                                    $c: true,
                                    data: {
                                        activity_no: o
                                    }
                                })
                                .catch((e) => {
                                    var { errorCode: n } = e;
                                    if (10203 === n) {
                                        that.s({
                                            'mallCouponEventInfo.isReceived': true
                                        });
                                    }
                                }),
                            function (n) {
                                return (0, e.D)(function () {
                                    if (null == n ? void 0 : n.result) {
                                        that.s({
                                            'mallCouponEventInfo.isReceived': true
                                        });
                                        return (0, e.f)(
                                            (0, e.aj)({
                                                title: '领取成功，去使用～'
                                            }),
                                            function () {
                                                that.navToActivity();
                                            }
                                        );
                                    }
                                });
                            }
                        );
                    })
                ),
                navToActivity(t) {
                    if (t) {
                        this.standardLogClick(t);
                    }
                    var { activityNo: n } = this.item || {};
                    (0, e.O)({
                        url: e.L.activity,
                        params: {
                            collection_activity_no: n
                        }
                    });
                },
                na() {
                    var { ownerUserNo: t } = this.item || {};
                    this.$click({
                        page_el_sn: 9706145
                    });
                    (0, e.O)({
                        url: e.L.captain,
                        params: {
                            user_no: t
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/b/c/a.js'
    }
);
require('./packageToC/b/c/a.js');
