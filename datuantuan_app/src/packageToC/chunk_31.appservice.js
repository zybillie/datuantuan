$gwx14_XC_25 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_25 || [];
        function gz$gwx14_XC_25_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '我的优惠券']);
                Z([3, 'g0p']);
                Z([[7], [3, 'nickName']]);
                Z([[7], [3, 'avatar']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'couponList']], [3, 'length']]);
                Z([3, 'Y4']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'pageLoading']]);
                Z([3, '']);
                Z([1, 250]);
                Z([[7], [3, 'couponList']]);
                Z([3, 'index']);
                Z([3, 'useCoupon']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'trackingInfo']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'hasMore']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'pageLoading']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'couponList']], [3, 'length']]
                    ]
                ]);
                Z([3, '暂无优惠']);
                Z([3, 'goods']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showReceiveEntry']],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'receiveCouponList']], [3, 'length']],
                        [[7], [3, 'receiveHasMore']]
                    ]
                ]);
                Z([3, 'wx/23c8']);
                Z([3, 'a4u']);
                Z([3, 'queryReceiveCouponList']);
                Z([[7], [3, 'receiveHasMore']]);
                Z([[7], [3, 'isReceiveLoading']]);
                Z([3, '没有更多了']);
                Z(z[11]);
                Z([[7], [3, 'receiveCouponList']]);
                Z(z[13]);
                Z(z[16]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_25 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_25 = true;
        var x = ['./packageToC/pages/couponCenter/couponCenter.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_25_1();
            var o4MB = _n('r');
            _rz(z, o4MB, 'style', 0, e, s, gg);
            var l7MB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o4MB, l7MB);
            var a8MB = _n('v');
            _rz(z, a8MB, 'class', 2, e, s, gg);
            var t9MB = _v();
            _(a8MB, t9MB);
            if (_oz(z, 3, e, s, gg)) {
                t9MB.wxVkey = 1;
                var bANB = _mz(z, 'a', ['src', 4, 'vClass', 1], [], e, s, gg);
                _(t9MB, bANB);
            }
            var e0MB = _v();
            _(a8MB, e0MB);
            if (_oz(z, 6, e, s, gg)) {
                e0MB.wxVkey = 1;
                var oBNB = _mz(z, 's', ['bind:loadMore', 7, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var xCNB = _v();
                _(oBNB, xCNB);
                var oDNB = function (cFNB, fENB, hGNB, gg) {
                    var cINB = _mz(z, 'vg', ['bind:useCoupon', 14, 'index', 1, 'item', 2, 'trackingInfo', 3], [], cFNB, fENB, gg);
                    _(hGNB, cINB);
                    return hGNB;
                };
                xCNB.wxXCkey = 4;
                _2z(z, 12, oDNB, e, s, gg, xCNB, 'item', 'index', 'index');
                _(e0MB, oBNB);
            }
            t9MB.wxXCkey = 1;
            t9MB.wxXCkey = 3;
            e0MB.wxXCkey = 1;
            e0MB.wxXCkey = 3;
            _(o4MB, a8MB);
            var c5MB = _v();
            _(o4MB, c5MB);
            if (_oz(z, 18, e, s, gg)) {
                c5MB.wxVkey = 1;
                var oJNB = _mz(z, 'bw', ['hintText', 19, 'type', 1], [], e, s, gg);
                _(c5MB, oJNB);
            }
            var o6MB = _v();
            _(o4MB, o6MB);
            if (_oz(z, 21, e, s, gg)) {
                o6MB.wxVkey = 1;
                var lKNB = _mz(z, 'a', ['src', 22, 'vClass', 1], [], e, s, gg);
                _(o6MB, lKNB);
                var aLNB = _mz(z, 's', ['bind:loadMore', 24, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var tMNB = _v();
                _(aLNB, tMNB);
                var eNNB = function (oPNB, bONB, xQNB, gg) {
                    var fSNB = _n('vh');
                    _rz(z, fSNB, 'item', 31, oPNB, bONB, gg);
                    _(xQNB, fSNB);
                    return xQNB;
                };
                tMNB.wxXCkey = 4;
                _2z(z, 29, eNNB, e, s, gg, tMNB, 'item', 'index', 'index');
                _(o6MB, aLNB);
            }
            var cTNB = _n('t');
            _(o4MB, cTNB);
            c5MB.wxXCkey = 1;
            c5MB.wxXCkey = 3;
            o6MB.wxXCkey = 1;
            o6MB.wxXCkey = 3;
            _(r, o4MB);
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
                g = '$gwx14_XC_25';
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
    $gwx14_XC_25();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/couponCenter/couponCenter.wxml'] = [$gwx14_XC_25, './packageToC/pages/couponCenter/couponCenter.wxml'];
} else {
    __wxAppCode__['packageToC/pages/couponCenter/couponCenter.wxml'] = $gwx14_XC_25('./packageToC/pages/couponCenter/couponCenter.wxml');
}
__wxRoute = 'packageToC/pages/couponCenter/couponCenter';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/couponCenter/couponCenter.js';
define(
    'packageToC/pages/couponCenter/couponCenter.js',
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
        var t = require('../../../@babel/runtime/a');
        var a = require('../../../c');
        var o = require('../../$/f9');
        var i = require('../../$/ju');
        var r = require('../../$/jp');
        var s = require('../../c');
        var n = t(t(t({}, a.ee.UNUSED, 4976813), a.ee.USED, 4976814), a.ee.EXPIRED, 4976815);
        (0, a.f_)({
            pageProperties: s.k,
            behaviors: [a.fc, s.r],
            data: {
                COUPON_STATUS: a.ee,
                couponList: [],
                couponStatus: o.C,
                activeCouponStatus: a.ee.UNUSED,
                pageLoading: true,
                hasMore: false,
                avatar: '',
                nickName: '',
                captainUserNo: '',
                showReceiveEntry: false,
                trackingInfo: {
                    useCoupon: 4976816
                }
            },
            initProperties: {
                offset: 0,
                isFromCaptain: false,
                receiveCouponModel: null
            },
            methods: {
                onLoad() {
                    var { is_from_captain: e, user_no: t } = this.$query;
                    this.s({
                        captainUserNo: t
                    });
                    this.isFromCaptain = !!e;
                    (0, a.g2)();
                    this.Y4();
                    this.Y2();
                    t || this.queryReceiveCouponList();
                },
                Y2: (0, a._)(function () {
                    var that = this;
                    var { user_no: o } = that.$query;
                    if (o) {
                        return (0, a.f)(
                            that
                                .$baseRequest(
                                    e(
                                        e({}, r.p),
                                        {},
                                        {
                                            data: {
                                                userNo: o
                                            }
                                        }
                                    )
                                )
                                .catch(a.e),
                            function (e) {
                                var { avatar: a, nickName: o } = (null == e ? void 0 : e.result) || {};
                                that.s({
                                    avatar: a,
                                    nickName: o
                                });
                            }
                        );
                    }
                }),
                Y3(e) {
                    var { status: t } = (0, a.g)(e);
                    var { activeCouponStatus: o } = this;
                    if (t !== o) {
                        this.$impr({
                            page_el_sn: n[t]
                        });
                        this.s({
                            activeCouponStatus: t,
                            pageLoading: true,
                            showReceiveEntry: false
                        });
                        this.offset = 0;
                        this.Y4();
                    }
                },
                Y4: (0, a._)(function () {
                    var that = this;
                    var { activeCouponStatus: o, captainUserNo: r } = that;
                    var { collection_activity_no: n } = that.$query;
                    var u = 0 === that.offset;
                    if (u) {
                        (0, a.i)();
                    }
                    var c = r || n ? i.q : s.o;
                    return (0, a.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, c),
                                    {},
                                    {
                                        data: {
                                            ownerUserNo: r || '',
                                            size: 10,
                                            offset: that.offset,
                                            couponStatus: o,
                                            activityNo: n || ''
                                        }
                                    }
                                )
                            )
                            .catch(a.e),
                        function (e) {
                            var i = (0, a.k)((e = e || {}), 'result.couponList') || [];
                            var s = (0, a.k)(e, 'result.offset') || [];
                            var n = (0, a.k)(e, 'result.hasMore') || false;
                            var c = i
                                .map((e) => that.formatCoupon(e, o))
                                .filter(
                                    (e) =>
                                        !(u ? [] : that.couponList).find((t) => {
                                            var { couponId: a } = t;
                                            return a === e.couponId;
                                        })
                                );
                            that.s({
                                couponList: (u ? [] : that.couponList).concat(c),
                                hasMore: n,
                                pageLoading: false,
                                showReceiveEntry: !n && o === a.ee.UNUSED && !r
                            });
                            if (s) {
                                that.offset = s;
                            }
                            if (u) {
                                (0, a.j)();
                            }
                        }
                    );
                }),
                useCoupon(e) {
                    var { index: t } = (0, a.g)(e);
                    var { captainUserNo: o, couponList: i } = this;
                    var { activityNo: r, ownerUserNo: s, isPointMallPhysicalCoupon: n = false, prizeNo: u } = i[t] || {};
                    var { collection_activity_no: c } = this.$query;
                    this.$click({
                        page_el_sn: 4976816
                    });
                    c && o
                        ? c === r
                            ? (0, a.dy)()
                            : (0, a.O)({
                                  url: a.L.captain,
                                  params: {
                                      user_no: o
                                  }
                              })
                        : n && u
                        ? (0, a.O)({
                              url: a.L.pointGoodsDetail,
                              params: {
                                  prize_no: u,
                                  user_no: s
                              }
                          })
                        : r
                        ? (0, a.O)({
                              url: a.L.activity,
                              params: {
                                  collection_activity_no: r
                              }
                          })
                        : !o && s
                        ? (0, a.O)({
                              url: a.L.captain,
                              params: {
                                  user_no: s
                              }
                          })
                        : this.isFromCaptain
                        ? (0, a.dy)()
                        : (0, a.bk)({
                              url: a.L.index
                          });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/couponCenter/couponCenter.js'
    }
);
require('./packageToC/pages/couponCenter/couponCenter.js');
