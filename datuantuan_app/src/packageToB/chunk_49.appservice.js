$gwx7_XC_58 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_58 || [];
        function gz$gwx7_XC_58_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_58_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_58_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_58_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '运营计划详情']);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'couponPlan']], [3, 'formattedMaxExpiredTime']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [[6], [[7], [3, 'PLAN_STATUS_ENUM']], [3, 'INIT']]
                    ],
                    [[7], [3, 'showDelete']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'promoteActivityVo']],
                    [[6], [[7], [3, 'promoteActivityVo']], [3, 'createdAt']]
                ]);
                Z([3, 'e9e']);
                Z([[7], [3, 'isTopicAct']]);
                Z([[7], [3, 'promoteActivityVo']]);
                Z([[6], [[7], [3, 'promoteActivityVo']], [3, 'goodsPicList']]);
                Z([3, 'index']);
                Z([3, 'aco']);
                Z([3, 'aspectFill']);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'informType']]);
                Z([3, 'item']);
                Z([
                    [2, '==='],
                    [[7], [3, 'item']],
                    [[6], [[7], [3, 'CHANNEL_TYPE_ENUM']], [3, 'SMS']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'PLAN_STATUS_ENUM']], [3, 'SUCCESS']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [[6], [[7], [3, 'PLAN_STATUS_ENUM']], [3, 'SUCCESS']]
                    ],
                    [[7], [3, 'showDetailButton']]
                ]);
                Z([3, 'gk6']);
                Z([3, 't']);
                Z([[7], [3, 'updateTime']]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'curCouponStatus']],
                        [[6], [[7], [3, 'COUPON_STATUS_ENUM']], [3, 'ALL']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'curCouponStatus']],
                        [[6], [[7], [3, 'COUPON_STATUS_ENUM']], [3, 'UNUSED']]
                    ]
                ]);
                Z([[6], [[7], [3, 'couponUseDetailList']], [3, 'length']]);
                Z([3, 'loadUserUseDetail']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([1, 100]);
                Z([[7], [3, 'couponUseDetailList']]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, '暂无数据']);
                Z([3, '#fff']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [[6], [[7], [3, 'PLAN_STATUS_ENUM']], [3, 'PAYING']]
                    ],
                    [1, 164],
                    [1, 0]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'PLAN_STATUS_ENUM']], [3, 'PAYING']]
                ]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_58_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_58_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_58 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_58 = true;
        var x = ['./packageToB/pages/crmProjectDetail/crmProjectDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_58_1();
            var xM6B = _n('r');
            _rz(z, xM6B, 'style', 0, e, s, gg);
            var oT6B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xM6B, oT6B);
            var oN6B = _v();
            _(xM6B, oN6B);
            if (_oz(z, 2, e, s, gg)) {
                oN6B.wxVkey = 1;
            }
            var fO6B = _v();
            _(xM6B, fO6B);
            if (_oz(z, 3, e, s, gg)) {
                fO6B.wxVkey = 1;
            }
            var cP6B = _v();
            _(xM6B, cP6B);
            if (_oz(z, 4, e, s, gg)) {
                cP6B.wxVkey = 1;
                var lU6B = _n('v');
                _rz(z, lU6B, 'class', 5, e, s, gg);
                var aV6B = _v();
                _(lU6B, aV6B);
                if (_oz(z, 6, e, s, gg)) {
                    aV6B.wxVkey = 1;
                    var tW6B = _n('ny');
                    _rz(z, tW6B, 'item', 7, e, s, gg);
                    _(aV6B, tW6B);
                } else {
                    aV6B.wxVkey = 2;
                    var eX6B = _v();
                    _(aV6B, eX6B);
                    var bY6B = function (x16B, oZ6B, o26B, gg) {
                        var c46B = _mz(z, 'g', ['externalClass', 10, 'mode', 1, 'src', 2], [], x16B, oZ6B, gg);
                        _(o26B, c46B);
                        return o26B;
                    };
                    eX6B.wxXCkey = 4;
                    _2z(z, 8, bY6B, e, s, gg, eX6B, 'item', 'index', 'index');
                }
                aV6B.wxXCkey = 1;
                aV6B.wxXCkey = 3;
                aV6B.wxXCkey = 3;
                _(cP6B, lU6B);
            }
            var h56B = _v();
            _(xM6B, h56B);
            var o66B = function (o86B, c76B, l96B, gg) {
                var tA7B = _v();
                _(l96B, tA7B);
                if (_oz(z, 15, o86B, c76B, gg)) {
                    tA7B.wxVkey = 1;
                }
                tA7B.wxXCkey = 1;
                return l96B;
            };
            h56B.wxXCkey = 2;
            _2z(z, 13, o66B, e, s, gg, h56B, 'item', 'index', 'item');
            var hQ6B = _v();
            _(xM6B, hQ6B);
            if (_oz(z, 16, e, s, gg)) {
                hQ6B.wxVkey = 1;
            }
            var oR6B = _v();
            _(xM6B, oR6B);
            if (_oz(z, 17, e, s, gg)) {
                oR6B.wxVkey = 1;
                var eB7B = _n('v');
                _rz(z, eB7B, 'class', 18, e, s, gg);
                var oD7B = _n('v');
                _rz(z, oD7B, 'class', 19, e, s, gg);
                var xE7B = _v();
                _(oD7B, xE7B);
                if (_oz(z, 20, e, s, gg)) {
                    xE7B.wxVkey = 1;
                }
                var oF7B = _v();
                _(oD7B, oF7B);
                if (_oz(z, 21, e, s, gg)) {
                    oF7B.wxVkey = 1;
                }
                xE7B.wxXCkey = 1;
                oF7B.wxXCkey = 1;
                _(eB7B, oD7B);
                var bC7B = _v();
                _(eB7B, bC7B);
                if (_oz(z, 22, e, s, gg)) {
                    bC7B.wxVkey = 1;
                    var fG7B = _mz(z, 's', ['bindloadMore', 23, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'rootMargin', 4], [], e, s, gg);
                    var cH7B = _v();
                    _(fG7B, cH7B);
                    var hI7B = function (cK7B, oJ7B, oL7B, gg) {
                        var aN7B = _n('g');
                        _rz(z, aN7B, 'src', 29, cK7B, oJ7B, gg);
                        _(oL7B, aN7B);
                        return oL7B;
                    };
                    cH7B.wxXCkey = 4;
                    _2z(z, 28, hI7B, e, s, gg, cH7B, 'item', 'index', '');
                    _(bC7B, fG7B);
                } else {
                    bC7B.wxVkey = 2;
                    var tO7B = _n('bw');
                    _rz(z, tO7B, 'hintText', 30, e, s, gg);
                    _(bC7B, tO7B);
                }
                bC7B.wxXCkey = 1;
                bC7B.wxXCkey = 3;
                bC7B.wxXCkey = 3;
                _(oR6B, eB7B);
            }
            var eP7B = _mz(z, 't', ['bgColor', 31, 'deltaHeight', 1], [], e, s, gg);
            _(xM6B, eP7B);
            var cS6B = _v();
            _(xM6B, cS6B);
            if (_oz(z, 33, e, s, gg)) {
                cS6B.wxVkey = 1;
                var bQ7B = _n('t');
                _(cS6B, bQ7B);
            }
            var oR7B = _n('an');
            _rz(z, oR7B, 'id', 34, e, s, gg);
            _(xM6B, oR7B);
            oN6B.wxXCkey = 1;
            fO6B.wxXCkey = 1;
            cP6B.wxXCkey = 1;
            cP6B.wxXCkey = 3;
            hQ6B.wxXCkey = 1;
            oR6B.wxXCkey = 1;
            oR6B.wxXCkey = 3;
            cS6B.wxXCkey = 1;
            cS6B.wxXCkey = 3;
            _(r, xM6B);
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
                g = '$gwx7_XC_58';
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
    $gwx7_XC_58();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/crmProjectDetail/crmProjectDetail.wxml'] = [$gwx7_XC_58, './packageToB/pages/crmProjectDetail/crmProjectDetail.wxml'];
} else {
    __wxAppCode__['packageToB/pages/crmProjectDetail/crmProjectDetail.wxml'] = $gwx7_XC_58('./packageToB/pages/crmProjectDetail/crmProjectDetail.wxml');
}
__wxRoute = 'packageToB/pages/crmProjectDetail/crmProjectDetail';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/crmProjectDetail/crmProjectDetail.js';
define(
    'packageToB/pages/crmProjectDetail/crmProjectDetail.js',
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
        var e = require('../../$/a5');
        var s = require('../../c');
        var i = {
            ALL: -1,
            UNUSED: 1,
            HAS_USED: 2,
            EXPIRED: 3
        };
        (0, e.p)({
            pageProperties: s.aq,
            page: 1,
            data: {
                COUPON_STATUS_ENUM: i,
                FILTER_OPTIONS: [
                    {
                        label: '全部',
                        type: i.ALL
                    },
                    {
                        label: '已使用',
                        type: i.HAS_USED
                    },
                    {
                        label: '未使用',
                        type: i.UNUSED
                    },
                    {
                        label: '已过期',
                        type: i.EXPIRED
                    }
                ],
                CHANNEL_TYPE_MAP: s.a5,
                CHANNEL_TYPE_ENUM: s.a4,
                PLAN_STATUS_ENUM: s.ak,
                PLAN_STATUS_MAP: s.al,
                COUPON_TYPE: s.a6,
                COUPON_STATUS_TEXT: s.ar,
                planName: '',
                planUserPkgName: '',
                planUserPkgCount: '0',
                couponPlan: {},
                nickname: '',
                updateTime: '',
                planResultData: {},
                planUserData: {},
                planTransformData: {},
                hasMore: true,
                loading: false,
                couponUseDetailList: [],
                successDialogVisible: false,
                createdAtStr: '',
                sendAtStr: '',
                curCouponStatus: i.ALL,
                isAfterPay: false,
                rechargeId: ''
            },
            _planId: '',
            onLoad() {
                this.initQuery();
                this.initData();
                this.prepareShare({
                    planId: this._planId
                });
            },
            onShow() {
                if (this.hasShow && this.isAfterPay) {
                    this.setData({
                        isAfterPay: false
                    });
                    this.initData();
                }
            },
            initQuery() {
                this._planId = this.$query.plan_id;
            },
            initData() {
                this.loadOperationPlanResult();
                this.loadOperationPlanDetail();
                this.loadUserUseDetailFirstPage();
            },
            loadOperationPlanResult: (0, t._)(function () {
                var that = this;
                return (0, t.f)(
                    (0, s.at)({
                        data: {
                            planId: that._planId
                        }
                    }),
                    function (s) {
                        if (s && s.success) {
                            var { planResultData: i = {}, planUserData: n = {}, planTransformData: r = {}, smsSendData: o = {}, updatedAt: l = 0 } = s.result || {};
                            var { totalPayAmount: c = 0, discountAmount: p = 0, roi: d } = i;
                            that.setData({
                                planResultData: a(
                                    a({}, i),
                                    {},
                                    {
                                        totalPayAmountYuan: t.N.price(c, 100),
                                        discountAmountYuan: t.N.price(p, 100),
                                        roi: d
                                    }
                                ),
                                planUserData: n,
                                planTransformData: r,
                                smsSendData: a(
                                    a({}, o),
                                    {},
                                    {
                                        costCntYuan: t.N.price(o.costCntYuan, 100)
                                    }
                                ),
                                updateTime: l ? '数据更新于' + t.N.formatTime(l, 'YYYY/MM/dd hh:mm') : '数据将于1天后更新'
                            });
                        }
                    }
                );
            }),
            loadOperationPlanDetail: (0, t._)(function () {
                var that = this;
                return (0, t.f)(
                    (0, s.au)({
                        data: {
                            planId: that._planId
                        }
                    }),
                    function (s) {
                        if (s && s.success) {
                            var { operationPlanDetail: i = {} } = s.result || {};
                            var {
                                status: n,
                                planName: r = '',
                                planUserPkgName: o = '',
                                planUserPkgDesc: l = '',
                                planUserPkgCount: c = '0',
                                couponPlan: p = {},
                                nickname: d = '',
                                createdAt: u = 0,
                                planSendAt: h = 0,
                                informType: m = [],
                                promoteActivityVo: g = {},
                                smsPaidContent: D = '',
                                rechargeId: P,
                                activityNoType: f,
                                showDetailButton: U
                            } = i;
                            var { discountAmount: A = 0, minAmount: T = 0, maxExpiredTime: N = 0 } = p;
                            var S = 1 === f;
                            that.setData({
                                showDetailButton: !!U,
                                informType: m,
                                status: n,
                                planName: r,
                                planUserPkgName: o,
                                planUserPkgDesc: l,
                                planUserPkgCount: c,
                                couponPlan: a(
                                    a({}, p),
                                    {},
                                    {
                                        discountAmountYuan: t.N.price(A, 100),
                                        minAmountYuan: t.N.price(T, 100),
                                        formattedMaxExpiredTime: N ? t.N.formatTime(N, 'YYYY/MM/dd hh:mm') : ''
                                    }
                                ),
                                nickname: d,
                                createdAtStr: t.N.formatTime(u, 'YYYY/MM/dd hh:mm:ss'),
                                sendAtStr: t.N.formatTime(h, 'YYYY/MM/dd hh:mm:ss'),
                                showDelete: h > Date.now(),
                                isTopicAct: S,
                                promoteActivityVo: S
                                    ? Object.assign(g, {
                                          updatedAt: g.createdAt,
                                          title: g.activityTitle,
                                          imageUrlList: g.goodsPicList
                                      })
                                    : Object.assign(g, {
                                          createTime: t.N.formatTime(g.createdAt, 'MM月dd日'),
                                          goodsPriceRange:
                                              g.goodsMinPrice === g.goodsMaxPrice
                                                  ? t.N.price(g.goodsMinPrice, 100)
                                                  : t.N.price(g.goodsMinPrice, 100) + '-' + t.N.price(g.goodsMaxPrice, 100) || 0
                                      }),
                                smsPaidContent: D,
                                rechargeId: P
                            });
                        }
                    }
                );
            }),
            loadUserUseDetailFirstPage() {
                this.setData({
                    hasMore: true
                });
                this.page = 1;
                this.loadUserUseDetail();
            },
            loadUserUseDetail: (0, t._)(function () {
                var that = this;
                var { hasMore: e, loading: n, curCouponStatus: r } = that;
                if (e && !n) {
                    that.setData({
                        loading: true
                    });
                    return (0, t.f)(
                        (0, s.av)({
                            data: {
                                page: that.page,
                                size: 10,
                                planId: that._planId,
                                couponStatus: r === i.ALL ? void 0 : r
                            }
                        }),
                        function (t) {
                            if (t && t.success) {
                                var e = 1 === that.page;
                                var { couponUseDetailList: s = [] } = t.result || {};
                                that.page++;
                                that.setData({
                                    couponUseDetailList: (e ? [] : that.couponUseDetailList).concat(s),
                                    loading: false,
                                    hasMore: !!s.length
                                });
                            } else {
                                that.setData({
                                    loading: false
                                });
                            }
                        }
                    );
                }
            }),
            handleRemind() {
                this.$click({
                    page_el_sn: 5275079
                });
            },
            handleChangeCouponStatus(a) {
                if (!this.loading) {
                    var { type: e } = (0, t.g)(a);
                    this.setData({
                        curCouponStatus: e
                    });
                    this.loadUserUseDetailFirstPage();
                }
            },
            showFailSmsHint() {
                this.$showModal({
                    content: '发送失败的条数可在下次发送短信时使用',
                    showCancel: false,
                    confirmText: '知道了'
                });
            },
            showSmsCostHint() {
                this.$showModal({
                    content: '实际购买短信条数*短信单价',
                    showCancel: false,
                    confirmText: '知道了'
                });
            },
            prepareRechargeSms: (0, t._)(function () {
                var that = this;
                var { rechargeId: e } = that;
                if (e) {
                    that.setData({
                        isAfterPay: true
                    });
                    return (0, t.f)(
                        (0, s.aw)({
                            data: {
                                rechargeId: e,
                                clientType: 8
                            }
                        }),
                        function (i) {
                            if (i && i.success) {
                                var { finTicket: n } = i.result || {};
                                that.setData({
                                    rechargeId: e
                                });
                                (0, t.O)({
                                    url: t.L.web,
                                    params: {
                                        src: s.ae + '?ticket=' + n
                                    }
                                });
                            }
                        }
                    );
                }
            }),
            prepareShare(a) {
                var { planId: e } = a;
                this.$prepareShare({
                    card: {
                        imageUrl: s.as,
                        title: '感恩回馈，我送了你一份专属福利，快来看看吧～',
                        path: t.L.web,
                        params: {
                            src: 'wdrpplbr.html',
                            ktt_alias: 'ktt_coupon_push',
                            plan_id: e,
                            user_no: this.$getCurrentProxyUserNo() || (0, t.ae)()
                        }
                    }
                });
            },
            onShareAppMessage() {
                return this.$share({
                    type: 'default'
                });
            },
            deleteDetail: (0, t.t)(
                (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(
                        that
                            .$showModal({
                                title: '是否删除这条运营计划',
                                cancelText: '取消',
                                confirmText: '确定'
                            })
                            .catch(t.e),
                        function (e) {
                            return (function () {
                                if (e && e.confirm) {
                                    return (0, t.f)(
                                        (0, s.ax)({
                                            data: {
                                                planId: that._planId
                                            }
                                        }),
                                        function (a) {
                                            if (a && a.success) {
                                                (0, t.dy)({
                                                    success() {
                                                        (0, t.h)({
                                                            title: '删除成功'
                                                        });
                                                    }
                                                });
                                            }
                                        }
                                    );
                                }
                            })();
                        }
                    );
                })
            )
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/crmProjectDetail/crmProjectDetail.js'
    }
);
require('./packageToB/pages/crmProjectDetail/crmProjectDetail.js');
