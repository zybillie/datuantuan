$gwx10_XC_66 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_66 || [];
        function gz$gwx10_XC_66_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_66_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_66_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_66_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_66_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_66_1;
        }
        function gz$gwx10_XC_66_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_66_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_66_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_66_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'ea3']);
                Z([3, '团首单优惠']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'couponList']], [3, 'length']],
                        [1, 0]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'noStartCouponList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'kk']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'noStartCouponList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'handleDeleteDiscount']);
                Z([3, 'handleEdit']);
                Z([[7], [3, 'noStartCouponList']]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'couponList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'handleEndDiscount']);
                Z(z[7]);
                Z([[7], [3, 'couponList']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'hadEndCouponList']], [3, 'length']],
                    [
                        [2, '!'],
                        [[7], [3, 'isPackUp']]
                    ]
                ]);
                Z([[7], [3, 'hadEndCouponList']]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'hadEndCouponList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_66_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_66_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_66 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_66 = true;
        var x = ['./packageCreate/pages/newMemberCouponList/b/a.wxml', './packageCreate/pages/newMemberCouponList/newMemberCouponList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_66_1();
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
            var z = gz$gwx10_XC_66_2();
            var cFFC = _n('r');
            _rz(z, cFFC, 'style', 0, e, s, gg);
            var hGFC = _n('v');
            var oHFC = _n('v');
            _rz(z, oHFC, 'class', 1, e, s, gg);
            var lKFC = _mz(z, 'el', ['usePlace', -1, 'title', 2], [], e, s, gg);
            _(oHFC, lKFC);
            var aLFC = _n('mz');
            _(oHFC, aLFC);
            var cIFC = _v();
            _(oHFC, cIFC);
            if (_oz(z, 3, e, s, gg)) {
                cIFC.wxVkey = 1;
            }
            var tMFC = _n('v');
            _rz(z, tMFC, 'class', 4, e, s, gg);
            var eNFC = _v();
            _(tMFC, eNFC);
            if (_oz(z, 5, e, s, gg)) {
                eNFC.wxVkey = 1;
                var xQFC = _mz(z, 'ed', ['bind:handleClick', 6, 'bind:onEdit', 1, 'list', 2], [], e, s, gg);
                _(eNFC, xQFC);
            }
            var bOFC = _v();
            _(tMFC, bOFC);
            if (_oz(z, 9, e, s, gg)) {
                bOFC.wxVkey = 1;
                var oRFC = _mz(z, 'ed', ['bind:handleClick', 10, 'bind:onEdit', 1, 'list', 2], [], e, s, gg);
                _(bOFC, oRFC);
            }
            var oPFC = _v();
            _(tMFC, oPFC);
            if (_oz(z, 13, e, s, gg)) {
                oPFC.wxVkey = 1;
                var fSFC = _n('ed');
                _rz(z, fSFC, 'list', 14, e, s, gg);
                _(oPFC, fSFC);
            }
            eNFC.wxXCkey = 1;
            eNFC.wxXCkey = 3;
            bOFC.wxXCkey = 1;
            bOFC.wxXCkey = 3;
            oPFC.wxXCkey = 1;
            oPFC.wxXCkey = 3;
            _(oHFC, tMFC);
            var oJFC = _v();
            _(oHFC, oJFC);
            if (_oz(z, 15, e, s, gg)) {
                oJFC.wxVkey = 1;
            }
            cIFC.wxXCkey = 1;
            oJFC.wxXCkey = 1;
            _(hGFC, oHFC);
            var cTFC = _n('t');
            _(hGFC, cTFC);
            _(cFFC, hGFC);
            var hUFC = _n('an');
            _rz(z, hUFC, 'id', 16, e, s, gg);
            _(cFFC, hUFC);
            _(r, cFFC);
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
                g = '$gwx10_XC_66';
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
    $gwx10_XC_66();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/newMemberCouponList/b/a.wxml'] = [$gwx10_XC_66, './packageCreate/pages/newMemberCouponList/b/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/newMemberCouponList/b/a.wxml'] = $gwx10_XC_66('./packageCreate/pages/newMemberCouponList/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/newMemberCouponList/newMemberCouponList.wxml'] = [$gwx10_XC_66, './packageCreate/pages/newMemberCouponList/newMemberCouponList.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/newMemberCouponList/newMemberCouponList.wxml'] = $gwx10_XC_66('./packageCreate/pages/newMemberCouponList/newMemberCouponList.wxml');
}
__wxRoute = 'packageCreate/pages/newMemberCouponList/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/newMemberCouponList/b/a.js';
define(
    'packageCreate/pages/newMemberCouponList/b/a.js',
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

        var e = require('../../../../c');
        var i = require('../../../c');
        (0, e.p)({
            p: {
                list: [4, []]
            },
            d: {
                COUPON_STATUS: i.dB,
                COUPON_USEFUL_ARR: i.dC
            },
            m: {
                handleEdit(i) {
                    var { index: t } = (0, e.g)(i);
                    var d = this.list[t];
                    this.t('onEdit', {
                        data: d
                    });
                },
                handleClick(i) {
                    var { eventNo: t = '', index: d } = (0, e.g)(i);
                    this.t('handleClick', {
                        eventNo: t,
                        index: d
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/newMemberCouponList/b/a.js'
    }
);
require('./packageCreate/pages/newMemberCouponList/b/a.js');
__wxRoute = 'packageCreate/pages/newMemberCouponList/newMemberCouponList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/newMemberCouponList/newMemberCouponList.js';
define(
    'packageCreate/pages/newMemberCouponList/newMemberCouponList.js',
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
        var o = require('../../../c');
        var n = require('../../$/a5');
        var e = require('../../c');
        require('../../../n/bh/a');
        (0, n.p)({
            pageProperties: {
                page_sn: e.dD.page_sn,
                page_name: e.dD.page_name
            },
            data: {
                collectionActivityNo: '',
                couponTotalNum: 0,
                couponReceivedNum: 0,
                couponUsedNum: 0,
                couponList: [],
                hadEndCouponList: [],
                noStartCouponList: [],
                isPackUp: true,
                couponAmount: '',
                duration: 0,
                fromDirCreate: 0
            },
            onLoad(t) {
                var { collectionActivityNo: n = '', fromDirCreate: e = 0 } = t;
                o.J.listen(110, this.handlePromotionSet.bind(this));
                this.setData({
                    collectionActivityNo: n,
                    fromDirCreate: e
                });
                this.init();
            },
            onUnload() {
                o.J.cancelEvent(110);
            },
            init: (0, o._)(function () {
                var that = this;
                var { collectionActivityNo: i } = that;
                if (i) {
                    return (0, o.G)(
                        (0, o.o)(
                            function () {
                                return (0, o.f)(
                                    (0, o.b)(
                                        t(
                                            t({}, e.dE),
                                            {},
                                            {
                                                data: {
                                                    activity_no: i
                                                }
                                            }
                                        )
                                    ),
                                    function (t) {
                                        var { couponReceivedNum: o, couponUsedNum: i, couponTotalNum: a, mallCouponEventVolist: u } = t.result;
                                        var c = u.filter((t) => t.status === e.dB.GOING);
                                        var s = u.filter((t) => t.status === e.dB.END);
                                        that.setData({
                                            couponReceivedNum: o,
                                            couponTotalNum: a,
                                            couponUsedNum: i,
                                            couponList: c,
                                            hadEndCouponList: s
                                        });
                                    }
                                );
                            },
                            function () {
                                (0, o.h)({
                                    title: '请稍后重试',
                                    icon: 'none'
                                });
                                setTimeout(() => {
                                    (0, o.dy)();
                                }, 3000);
                            }
                        )
                    );
                }
            }),
            handlePromotionSet(t) {
                var { couponAmount: n, couponTotalNum: e, duration: i, usableRange: a } = t;
                var u = [
                    {
                        couponAmountDesc: o.N.price(n, 100),
                        duration: i,
                        couponTotalNum: e,
                        couponReceivedNum: 0,
                        isNotStart: true,
                        usableRange: a
                    }
                ];
                this.setData({
                    noStartCouponList: u,
                    couponAmount: n,
                    couponTotalNum: e,
                    duration: i,
                    usableRange: a
                });
            },
            toggleShowHadEndList() {
                this.setData({
                    isPackUp: !this.isPackUp
                });
            },
            handleEndDiscount: (0, o._)(function (t) {
                var that = this;
                (0, o.y)({
                    page_el_sn: 3768313
                });
                return (0, o.f)(
                    that.$showModal({
                        content: '确定要结束当前优惠吗？',
                        confirmText: '确定'
                    }),
                    function (o) {
                        if (o.confirm) {
                            that.endDiscount(t);
                        }
                    }
                );
            }),
            endDiscount: (0, o._)(function (n) {
                var that = this;
                var { collectionActivityNo: a } = that;
                var { index: u, eventNo: c } = (0, o.g)(n);
                return (0, o.G)(
                    (0, o.o)(
                        function () {
                            return (0, o.f)(
                                (0, o.b)(
                                    t(
                                        t({}, e.dF),
                                        {},
                                        {
                                            data: {
                                                activity_no: a,
                                                event_no: c
                                            }
                                        }
                                    )
                                ),
                                function (t) {
                                    if (t.success) {
                                        that.couponList[u].status = e.dB.END;
                                        that.setData({
                                            hadEndCouponList: that.couponList.concat(that.hadEndCouponList),
                                            couponList: []
                                        });
                                        that.handleInitCoupon();
                                    }
                                }
                            );
                        },
                        function () {
                            that.$showToast({
                                title: '请稍后重试'
                            });
                        }
                    )
                );
            }),
            handleDeleteDiscount: (0, o._)(function () {
                var that = this;
                return (0, o.f)(
                    that.$showModal({
                        content: '确认删除当前优惠？',
                        confirmText: '确认'
                    }),
                    function (o) {
                        if (o.confirm) {
                            that.setEmptyCouponInfo();
                            that.setData({
                                noStartCouponList: []
                            });
                            that.handleInitCoupon();
                            that.$showToast({
                                title: '删除成功'
                            });
                        }
                    }
                );
            }),
            handleEdit(t) {
                var { data: n } = (0, o.g)(t);
                o.J.trigger(17, {
                    data: n
                });
                this.handleToEdit();
            },
            handleToEdit() {
                var { collectionActivityNo: t, couponAmount: n, fromDirCreate: e } = this;
                if (n && !e) {
                    (0, o.dy)();
                } else {
                    (0, o.O)({
                        url: o.L.promotionSet,
                        params: {
                            collectionActivityNo: t,
                            fromDirCreate: 1
                        }
                    });
                }
            },
            resetCoupon() {
                (0, o.y)({
                    page_el_sn: 3768314
                });
                o.J.trigger(17);
                this.handleToEdit();
            },
            setEmptyCouponInfo() {
                this.setData({
                    couponAmount: 0,
                    duration: 0,
                    couponTotalNum: 0
                });
            },
            handleInitCoupon() {
                o.J.trigger(66, {
                    couponAmount: 0,
                    couponTotalNum: 0,
                    duration: 0,
                    isReset: true
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/newMemberCouponList/newMemberCouponList.js'
    }
);
require('./packageCreate/pages/newMemberCouponList/newMemberCouponList.js');
