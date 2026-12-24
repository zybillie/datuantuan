$gwx10_XC_33 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_33 || [];
        function gz$gwx10_XC_33_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_33_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_33_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_33_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'showBackModal']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'showCoupon']],
                    [1, '团购惊喜红包'],
                    [1, '团购满减优惠']
                ]);
                Z([3, 'd41']);
                Z([[7], [3, 'showCoupon']]);
                Z([3, 'dpa d42']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'nowCouponList']], [3, 'length']]
                ]);
                Z([3, 'd49']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'hideEndCoupon']],
                    [[7], [3, 'nowCouponList']],
                    [[7], [3, 'setCouponList']]
                ]);
                Z([3, 'index']);
                Z([[6], [[7], [3, 'item']], [3, 'totalNum']]);
                Z([
                    [2, '>'],
                    [
                        [2, '-'],
                        [[6], [[7], [3, 'setCouponList']], [3, 'length']],
                        [[6], [[7], [3, 'nowCouponList']], [3, 'length']]
                    ],
                    [1, 0]
                ]);
                Z(z[5]);
                Z([[7], [3, 'canModifyFullReduction']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'list']],
                    [[6], [[7], [3, 'list']], [3, 'length']]
                ]);
                Z([[7], [3, 'list']]);
                Z(z[9]);
                Z(z[13]);
                Z([[7], [3, 'isBackModalShow']]);
                Z([3, 'hideBackModal']);
                Z([3, 'handleConfirmBack']);
                Z([3, '取消']);
                Z([3, '确定']);
                Z([3, 'd5g']);
                Z([[7], [3, 'isDeleteModalShow']]);
                Z([3, 'hideDeleteModal']);
                Z([3, 'delItem']);
                Z(z[21]);
                Z([3, '删除']);
                Z([3, 'd5h']);
                Z([[7], [3, 'isDeleteCouponModalShow']]);
                Z([3, 'hideDeleteCouponModal']);
                Z([3, 'delCoupon']);
                Z(z[21]);
                Z([3, '结束']);
                Z(z[29]);
                Z([[7], [3, 'isElevenCoupon']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_33_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_33_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_33 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_33 = true;
        var x = ['./packageCreate/pages/createDiscount/createDiscount.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_33_1();
            var bOUB = _n('r');
            _rz(z, bOUB, 'style', 0, e, s, gg);
            var fSUB = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bindback', 1, 'title', 1], [], e, s, gg);
            _(bOUB, fSUB);
            var cTUB = _n('v');
            _rz(z, cTUB, 'class', 3, e, s, gg);
            var hUUB = _v();
            _(cTUB, hUUB);
            if (_oz(z, 4, e, s, gg)) {
                hUUB.wxVkey = 1;
                var oVUB = _n('v');
                _rz(z, oVUB, 'class', 5, e, s, gg);
                var cWUB = _v();
                _(oVUB, cWUB);
                if (_oz(z, 6, e, s, gg)) {
                    cWUB.wxVkey = 1;
                }
                var oXUB = _n('v');
                _rz(z, oXUB, 'class', 7, e, s, gg);
                var aZUB = _v();
                _(oXUB, aZUB);
                var t1UB = function (b3UB, e2UB, o4UB, gg) {
                    var o6UB = _v();
                    _(o4UB, o6UB);
                    if (_oz(z, 10, b3UB, e2UB, gg)) {
                        o6UB.wxVkey = 1;
                    }
                    o6UB.wxXCkey = 1;
                    return o4UB;
                };
                aZUB.wxXCkey = 2;
                _2z(z, 8, t1UB, e, s, gg, aZUB, 'item', 'index', 'index');
                var lYUB = _v();
                _(oXUB, lYUB);
                if (_oz(z, 11, e, s, gg)) {
                    lYUB.wxVkey = 1;
                }
                lYUB.wxXCkey = 1;
                _(oVUB, oXUB);
                cWUB.wxXCkey = 1;
                _(hUUB, oVUB);
            } else {
                hUUB.wxVkey = 2;
                var f7UB = _n('v');
                _rz(z, f7UB, 'class', 12, e, s, gg);
                var c8UB = _v();
                _(f7UB, c8UB);
                if (_oz(z, 13, e, s, gg)) {
                    c8UB.wxVkey = 1;
                }
                var h9UB = _v();
                _(f7UB, h9UB);
                if (_oz(z, 14, e, s, gg)) {
                    h9UB.wxVkey = 1;
                    var o0UB = _v();
                    _(h9UB, o0UB);
                    var cAVB = function (lCVB, oBVB, aDVB, gg) {
                        var eFVB = _v();
                        _(aDVB, eFVB);
                        if (_oz(z, 17, lCVB, oBVB, gg)) {
                            eFVB.wxVkey = 1;
                        }
                        eFVB.wxXCkey = 1;
                        return aDVB;
                    };
                    o0UB.wxXCkey = 2;
                    _2z(z, 15, cAVB, e, s, gg, o0UB, 'item', 'index', 'index');
                }
                c8UB.wxXCkey = 1;
                h9UB.wxXCkey = 1;
                _(hUUB, f7UB);
            }
            hUUB.wxXCkey = 1;
            _(bOUB, cTUB);
            var oPUB = _v();
            _(bOUB, oPUB);
            if (_oz(z, 18, e, s, gg)) {
                oPUB.wxVkey = 1;
                var bGVB = _mz(z, 'i', ['overHeader', -1, 'bindcancel', 19, 'bindconfirm', 1, 'cancelText', 2, 'confirmText', 3, 'contentClass', 4], [], e, s, gg);
                _(oPUB, bGVB);
            }
            var xQUB = _v();
            _(bOUB, xQUB);
            if (_oz(z, 24, e, s, gg)) {
                xQUB.wxVkey = 1;
                var oHVB = _mz(z, 'i', ['overHeader', -1, 'bindcancel', 25, 'bindconfirm', 1, 'cancelText', 2, 'confirmText', 3, 'contentClass', 4], [], e, s, gg);
                _(xQUB, oHVB);
            }
            var oRUB = _v();
            _(bOUB, oRUB);
            if (_oz(z, 30, e, s, gg)) {
                oRUB.wxVkey = 1;
                var xIVB = _mz(z, 'i', ['overHeader', -1, 'bindcancel', 31, 'bindconfirm', 1, 'cancelText', 2, 'confirmText', 3, 'contentClass', 4], [], e, s, gg);
                var oJVB = _v();
                _(xIVB, oJVB);
                if (_oz(z, 36, e, s, gg)) {
                    oJVB.wxVkey = 1;
                }
                oJVB.wxXCkey = 1;
                _(oRUB, xIVB);
            }
            oPUB.wxXCkey = 1;
            oPUB.wxXCkey = 3;
            xQUB.wxXCkey = 1;
            xQUB.wxXCkey = 3;
            oRUB.wxXCkey = 1;
            oRUB.wxXCkey = 3;
            _(r, bOUB);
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
                g = '$gwx10_XC_33';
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
    $gwx10_XC_33();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/createDiscount/createDiscount.wxml'] = [$gwx10_XC_33, './packageCreate/pages/createDiscount/createDiscount.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/createDiscount/createDiscount.wxml'] = $gwx10_XC_33('./packageCreate/pages/createDiscount/createDiscount.wxml');
}
__wxRoute = 'packageCreate/pages/createDiscount/createDiscount';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/createDiscount/createDiscount.js';
define(
    'packageCreate/pages/createDiscount/createDiscount.js',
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
        var e = require('../../../@babel/runtime/a');
        var o = require('../../../c');
        var n = require('../../$/a5');
        var a = require('../../c');
        require('../../../n/bh/a');
        (0, n.p)({
            pageProperties: a.ca,
            data: {
                startTime: Date.now(),
                endTime: Date.now() + 1,
                LIMIT: 5,
                list: [],
                eventSn: '',
                couponType: a.a$.CATCH,
                eventNo: '',
                totalAmount: '',
                packetNum: '',
                isBackModalShow: false,
                isDeleteModalShow: false,
                delIndex: -1,
                showCoupon: false,
                isDeleteCouponModalShow: false,
                setCouponList: [],
                nowCouponList: [],
                hideEndCoupon: true,
                COUPON_TYPE_TEXT: {
                    1: '拼手气红包',
                    2: '普通红包',
                    10: '拼手气红包',
                    11: '普通红包',
                    14: '普通红包',
                    16: '拼手气红包'
                },
                canModify: false,
                goodsList: [],
                USE_RANGE: a.c9
            },
            onLoad() {
                this.removeReqSelectDiscount = o.J.listen(85, this.onReqSelectDiscount.bind(this));
                this.removeResSetItem = o.J.listen(88, this.onResSetItem.bind(this));
                this.removeResSetCoupon = o.J.listen(92, this.onResSetCoupon.bind(this));
                o.J.listen(104, (t) => {
                    var { goodsList: e = [] } = t || {};
                    this.setData({
                        goodsList: e
                    });
                });
                var t = this.$query[['show_coupon']] === a.b0.coupon;
                var e = this.$query.activity_type || '';
                this.setData({
                    showCoupon: t,
                    activityType: e
                });
            },
            onUnload() {
                if (this.removeReqSelectDiscount) {
                    this.removeReqSelectDiscount();
                }
                if (this.removeResSetItem) {
                    this.removeResSetItem();
                }
                if (this.removeResSetCoupon) {
                    this.removeResSetCoupon();
                }
                o.J.cancel(104);
            },
            toggleHideEndCoupon() {
                var { setCouponList: t, nowCouponList: e, hideEndCoupon: o } = this;
                this.setData({
                    hideEndCoupon: !o,
                    endCouponText: o ? '收起' : '有' + (t.length - e.length) + '个惊喜红包已结束'
                });
            },
            onReqSelectDiscount(t) {
                var { promoInfo: e, setCouponList: n, activityStartTimes: a, activityEndTime: i, activityNo: s, canModifyFullReduction: u } = t;
                var d = [];
                if (e.discountInfoMap) {
                    d = (e.discountInfoMap[o.fR.FULL_REDUCTION] || []).map((t) => this.formatItem(t));
                }
                var p = (n || []).filter((t) => 0 === t.status);
                var l = {
                    startTime: a || Date.now(),
                    endTime: i || Date.now() + 1,
                    eventSn: (e || {}).promotionEventSn || '',
                    list: d,
                    setCouponList: n || [],
                    activityNo: s || '',
                    nowCouponList: p,
                    canModify: 0 === p.length || !p[0].eventNo,
                    endCouponText: '有' + ((n || []).length - p.length) + '个惊喜红包已结束',
                    canModifyFullReduction: u
                };
                if (p.length > 0) {
                    l.totalAmount = p[0].totalBudgetAmountDesc;
                    l.packetNum = p[0].totalNum;
                    l.couponType = p[0].eventType;
                    l.eventNo = p[0].eventNo;
                }
                this.setData(l);
                o.J.cancelEvent(85);
            },
            onResSetItem(t) {
                var { list: e, goodsList: n = [] } = t;
                this.setData({
                    list: e.map(this.formatItem),
                    goodsList: n
                });
                o.J.cancelEvent(88);
            },
            onResSetCoupon(t) {
                var { couponType: e, totalAmount: n, packetNum: a, usableRange: i, durationType: s, duration: u } = t;
                var d = {
                    couponType: e,
                    totalAmount: n,
                    packetNum: a,
                    canModify: true,
                    usableRange: i,
                    duration: u,
                    durationType: s
                };
                var p = {
                    totalBudgetAmountDesc: n,
                    totalNum: a,
                    sendNum: 0,
                    usedNum: 0,
                    eventType: e,
                    status: 0,
                    usableRange: i,
                    duration: u,
                    durationType: s
                };
                d.nowCouponList = [p];
                d.setCouponList = [p].concat(this.setCouponList);
                this.setData(d);
                o.J.cancelEvent(92);
            },
            deleteCoupon() {
                var t = {
                    couponType: a.a$.CATCH,
                    totalAmount: 0,
                    packetNum: 0,
                    nowCouponList: []
                };
                var e = this.setCouponList;
                e.shift();
                t.setCouponList = e;
                this.setData(t);
                o.J.trigger(86, {
                    couponType: a.a$.CATCH,
                    totalAmount: '',
                    packetNum: '',
                    setCouponList: e,
                    couponEventNo: ''
                });
            },
            submit() {
                var {
                    couponType: t,
                    totalAmount: n,
                    packetNum: a,
                    setCouponList: i,
                    eventNo: s,
                    showCoupon: u,
                    goodsList: d = [],
                    usableRange: p,
                    duration: l,
                    durationType: c
                } = this;
                if (u) {
                    o.J.trigger(86, {
                        couponType: t,
                        totalAmount: n,
                        packetNum: a,
                        setCouponList: i,
                        couponEventNo: s,
                        usableRange: p,
                        duration: l,
                        durationType: c
                    });
                    (0, o.hC)({
                        target: o.L.createChain
                    });
                } else {
                    if (this.list.length <= 0) {
                        o.J.trigger(86, {
                            promoInfo: {},
                            goodsList: []
                        });
                        return void (0, o.hC)({
                            target: o.L.createChain
                        });
                    }
                    try {
                        var r = {
                            discountInfoMap: e(
                                {},
                                o.fR.FULL_REDUCTION,
                                this.list.map((t) => ({
                                    discountType: o.fR.FULL_REDUCTION,
                                    minAmount: t.minAmount,
                                    discountAmount: t.discountAmount
                                }))
                            )
                        };
                        if (this.eventSn) {
                            r.promotionEventSn = this.eventSn;
                        }
                        o.J.trigger(86, {
                            promoInfo: r,
                            goodsList: d
                        });
                        (0, o.hC)({
                            target: o.L.createChain
                        });
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                        (0, o.h)({
                            title: '活动创建失败',
                            icon: 'none'
                        });
                    }
                }
            },
            formatItem: (e) =>
                t(
                    t({}, e),
                    {},
                    {
                        fmtMinAmount: o.N.price(e.minAmount, 100),
                        fmtDiscountAmount: o.N.price(e.discountAmount, 100)
                    }
                ),
            gotoAdd() {
                var { list: t, goodsList: e = [] } = this;
                o.J.trigger(87, {
                    list: t
                });
                o.J.cancel(104);
                o.J.trigger(104, {
                    goodsList: e
                });
                (0, o.O)({
                    url: o.L.createDiscountAdd
                });
            },
            gotoAddCoupon() {
                var { couponType: t, totalAmount: e, packetNum: n, nowCouponList: a, activityType: i, usableRange: s } = this;
                a.length && a[0].eventNo
                    ? (0, o.h)({
                          title: '不能修改已经设置的红包',
                          icon: 'none'
                      })
                    : (o.J.trigger(91, {
                          couponType: t,
                          totalAmount: e,
                          packetNum: n,
                          usableRange: s
                      }),
                      (0, o.O)({
                          url: o.L.createCouponAdd,
                          params: {
                              activity_type: i,
                              no_set_mall_red: this.$query.no_set_mall_red || ''
                          }
                      }));
            },
            delItem() {
                var { delIndex: t, list: e } = this;
                if (t >= 0) {
                    e.splice(t, 1);
                    this.setData({
                        list: e,
                        delIndex: -1,
                        isDeleteModalShow: false
                    });
                }
            },
            delCoupon: (0, o._)(function () {
                var that = this;
                (0, o.b)(
                    t(
                        t({}, a.cb),
                        {},
                        {
                            data: {
                                activity_no: that.activityNo,
                                event_no: that.nowCouponList[0].eventNo,
                                type: 1
                            }
                        }
                    )
                )
                    .then(() => {
                        var t = that.setCouponList;
                        t[0].status = 1;
                        that.setData(
                            {
                                isDeleteCouponModalShow: false,
                                setCouponList: t,
                                nowCouponList: [],
                                canModify: true,
                                endCouponText: that.hideEndCoupon ? '有' + t.length + '个惊喜红包已结束' : '收起',
                                couponType: a.a$.CATCH,
                                totalAmount: '',
                                packetNum: '',
                                eventNo: ''
                            },
                            () => {
                                var { couponType: t, totalAmount: n, packetNum: a, setCouponList: i, eventNo: s } = that;
                                o.J.trigger(86, {
                                    couponType: t,
                                    totalAmount: n,
                                    packetNum: a,
                                    setCouponList: i,
                                    couponEventNo: s
                                });
                            }
                        );
                    })
                    .catch(() => {
                        (0, o.h)({
                            title: '结束红包失败，请稍后重试',
                            icon: 'none'
                        });
                    });
                return (0, o.f)();
            }),
            showDeleteCouponModal(t) {
                var { item: e } = (0, o.g)(t);
                if (1 !== e.status) {
                    this.canModify
                        ? this.deleteCoupon()
                        : this.setData({
                              isDeleteCouponModalShow: true,
                              isElevenCoupon: +e.eventType == +a.a$.ELEVEN_NORMAL || +e.eventType == +a.a$.ELEVEN_CATCH
                          });
                }
            },
            hideDeleteCouponModal() {
                this.setData({
                    isDeleteCouponModalShow: false
                });
            },
            showBackModal() {
                this.setData({
                    isBackModalShow: true
                });
            },
            hideBackModal() {
                this.setData({
                    isBackModalShow: false
                });
            },
            handleConfirmBack() {
                (0, o.hC)({
                    target: o.L.createChain
                });
                this.setData({
                    isBackModalShow: false
                });
            },
            showDeleteModal(t) {
                var { index: e } = (0, o.g)(t);
                this.setData({
                    delIndex: e,
                    isDeleteModalShow: true
                });
            },
            hideDeleteModal() {
                this.setData({
                    delIndex: -1,
                    isDeleteModalShow: false
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/createDiscount/createDiscount.js'
    }
);
require('./packageCreate/pages/createDiscount/createDiscount.js');
