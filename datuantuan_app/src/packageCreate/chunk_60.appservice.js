$gwx10_XC_57 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_57 || [];
        function gz$gwx10_XC_57_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'useMallTemplate']],
                        [1, '店铺'],
                        [1, '']
                    ],
                    [3, '物流方式']
                ]);
                Z([3, 'd9v']);
                Z([
                    [2, '>'],
                    [[7], [3, 'nonDyRegionCnt']],
                    [1, 0]
                ]);
                Z([[7], [3, 'isNearbyGroup']]);
                Z([3, 'd90']);
                Z([[7], [3, 'canSelectMultiLogistics']]);
                Z([[7], [3, 'showLogisticsIntr']]);
                Z([3, 'forwardTeach']);
                Z([3, '8677669']);
                Z(z[9]);
                Z([3, 'd91']);
                Z([[7], [3, 'showFirstSetToast']]);
                Z([3, 'd94']);
                Z([[7], [3, 'showGuidancePopup']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'inner']);
                Z([3, 'showGuidancePopup']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_57 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_57 = true;
        var x = ['./packageCreate/pages/logisticsMethod/logisticsMethod.wxml', 'b/c.wxml', 'b/a.wxml', 'b/b.wxml', 'b/d.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_57_1();
            var h99B = _n('r');
            _rz(z, h99B, 'style', 0, e, s, gg);
            var cA0B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(h99B, cA0B);
            var oB0B = _n('v');
            _rz(z, oB0B, 'class', 2, e, s, gg);
            var lC0B = _v();
            _(oB0B, lC0B);
            if (_oz(z, 3, e, s, gg)) {
                lC0B.wxVkey = 1;
            }
            var aD0B = _v();
            _(oB0B, aD0B);
            if (_oz(z, 4, e, s, gg)) {
                aD0B.wxVkey = 1;
                var tE0B = _n('v');
                var eF0B = e_[x[0]].j;
                _ic(x[1], e_, x[0], e, s, tE0B, gg);
                _ic(x[2], e_, x[0], e, s, tE0B, gg);
                eF0B.pop();
                eF0B.pop();
                _(aD0B, tE0B);
            } else {
                aD0B.wxVkey = 2;
                var bG0B = _n('v');
                _rz(z, bG0B, 'class', 5, e, s, gg);
                var oH0B = _v();
                _(bG0B, oH0B);
                if (_oz(z, 6, e, s, gg)) {
                    oH0B.wxVkey = 1;
                }
                var xI0B = _v();
                _(bG0B, xI0B);
                if (_oz(z, 7, e, s, gg)) {
                    xI0B.wxVkey = 1;
                    var oJ0B = _mz(z, 'e', ['useNew', -1, 'bindtap', 8, 'data-log', 1, 'log', 2, 'observerClass', 3], [], e, s, gg);
                    var fK0B = _v();
                    _(oJ0B, fK0B);
                    if (_oz(z, 12, e, s, gg)) {
                        fK0B.wxVkey = 1;
                    }
                    fK0B.wxXCkey = 1;
                    _(xI0B, oJ0B);
                }
                oH0B.wxXCkey = 1;
                xI0B.wxXCkey = 1;
                xI0B.wxXCkey = 3;
                _(aD0B, bG0B);
                var cL0B = _n('v');
                _rz(z, cL0B, 'class', 13, e, s, gg);
                var hM0B = e_[x[0]].j;
                _ic(x[2], e_, x[0], e, s, cL0B, gg);
                _ic(x[3], e_, x[0], e, s, cL0B, gg);
                _ic(x[1], e_, x[0], e, s, cL0B, gg);
                _ic(x[4], e_, x[0], e, s, cL0B, gg);
                hM0B.pop();
                hM0B.pop();
                hM0B.pop();
                hM0B.pop();
                _(aD0B, cL0B);
            }
            lC0B.wxXCkey = 1;
            aD0B.wxXCkey = 1;
            aD0B.wxXCkey = 3;
            _(h99B, oB0B);
            var o09B = _v();
            _(h99B, o09B);
            if (_oz(z, 14, e, s, gg)) {
                o09B.wxVkey = 1;
                var oN0B = _mz(z, 'c', ['bind:close', 15, 'closeType', 1, 'data-path', 2], [], e, s, gg);
                _(o09B, oN0B);
            }
            o09B.wxXCkey = 1;
            o09B.wxXCkey = 3;
            _(r, h99B);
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
                g = '$gwx10_XC_57';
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
    $gwx10_XC_57();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/logisticsMethod/logisticsMethod.wxml'] = [$gwx10_XC_57, './packageCreate/pages/logisticsMethod/logisticsMethod.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/logisticsMethod/logisticsMethod.wxml'] = $gwx10_XC_57('./packageCreate/pages/logisticsMethod/logisticsMethod.wxml');
}
__wxRoute = 'packageCreate/pages/logisticsMethod/logisticsMethod';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/logisticsMethod/logisticsMethod.js';
define(
    'packageCreate/pages/logisticsMethod/logisticsMethod.js',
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

        var t = require('../../../@babel/runtime/a');
        var e = require('../../../@babel/runtime/w');
        var i = require('../../../c');
        var s = require('../../$/a5');
        var a = require('../../$/e2');
        var o = require('../../c');
        var n = require('../../$/gk');
        var r = require('../../$/kq');
        var l = {
            isSelected: false,
            isNew: true,
            customList: [...o.c$],
            customText: '联系人、电话、地址',
            isCustomEmpty: 0
        };
        var c = {
            isSelected: false,
            isNew: true,
            customList: o.c$.slice(0, 2),
            customText: '联系人、电话',
            isCustomEmpty: 0
        };
        var h = t(
            t(
                t(
                    t(
                        {},
                        i.bE.mention,
                        e(
                            e({}, c),
                            {},
                            {
                                expressType: i.bE.mention,
                                isTemplateDefault: false
                            }
                        )
                    ),
                    i.bE.local,
                    e(
                        e({}, l),
                        {},
                        {
                            expressType: i.bE.local,
                            intraCityCostInfo: {}
                        }
                    )
                ),
                i.bE.express,
                e(
                    e({}, l),
                    {},
                    {
                        expressType: i.bE.express
                    }
                )
            ),
            i.bE.noLogistics,
            e(
                e({}, c),
                {},
                {
                    expressType: i.bE.noLogistics
                }
            )
        );
        var d = {
            freeType: o.cZ.NOT_FREE,
            baseCost: 0,
            baseCostYuan: '0',
            onlyFirstCharge: false,
            intraCityTemplateDesc: ''
        };
        var p = Object.keys(i.bE).reduce(
            (t, e) => (
                (t[i.bE[e]] = {
                    display: true
                }),
                t
            ),
            {}
        );
        var u = o.c$.map((t) => t.type);
        (0, s.p)({
            pageProperties: o.d0,
            mentionPending: false,
            supplyPending: false,
            logData: [],
            behaviors: [i.cj, i.a],
            mentionInfoMap: {},
            canEditCollectionSiteCommissionRate: false,
            data: {
                logisticsMethods: e({}, i.bE),
                logisticsMethodsMap: e({}, h),
                distributionType: o.aL.UNSET,
                isHelpSell: false,
                activityType: i.cm.NORMAL,
                EXPRESS_TYPE: i.bE,
                SUB_ACTIVITY_TYPE: i.S,
                subActivityType: i.S.NORMAL,
                showFirstSetToast: false,
                freqShowStore: {
                    performanceGuidance: {
                        show: false,
                        frequency: 2
                    },
                    109: false
                },
                showGuidancePopup: false,
                isNearbyGroup: false,
                expressControl: e({}, p),
                selfPickCommissionType: o.bl.MENTION,
                cannotSetShipping: false,
                nonDyRegionCnt: 0,
                useMallTemplate: false,
                showLogisticsIntr: true
            },
            staticData: {
                lastIntraCityCostInfo: null,
                originExpressTypeList: [],
                useLastIntraCityCostInfo: false
            },
            onLoad() {
                var { activity_type: t = 0, has_order: e = 0, can_edit_express: s = 1, create_mall_template: a } = this.$query;
                var o = parseInt(t, 10);
                var n = parseInt(e, 10);
                var r = parseInt(s, 10);
                this.setData({
                    isHelpSell: o === i.cm.DISTRIBUTION_HELPER,
                    activityType: o,
                    hasOrder: n,
                    canEditExpress: r
                });
                if (this.cancelSetLogisticsMethod) {
                    this.cancelSetLogisticsMethod();
                }
                this.cancelSetLogisticsMethod = i.J.listen(63, this.handleSetLogisticsMethod.bind(this));
                this.getNoShipInfo();
                if (a) {
                    this.getMallTemplateGray();
                }
                this.checkFrequencyShow();
            },
            onShow() {
                if (this.$hasShow) {
                    this.getNoShipInfo();
                }
            },
            getMallTemplateGray: (0, i._)(function () {
                var that = this;
                return (0, i.f)(that.$baseRequest(o.Z).catch(i.e), function (e) {
                    var s = (0, i.k)((e = e || {}), 'result.useNew');
                    that.setData({
                        useMallTemplate: !!s
                    });
                });
            }),
            getNoShipInfo() {
                (0, r.g)({
                    data: {
                        settingGroup: 11
                    },
                    noErrorToast: true
                })
                    .then((t) => {
                        var e = (0, i.k)(t, 'result.deliverySetting.nonDyRegionCnt') || 0;
                        this.setData({
                            nonDyRegionCnt: e
                        });
                    })
                    .catch(() => {});
            },
            goToSetNoShipping() {
                (0, i.O)({
                    url: i.L.settingNoShipping
                });
            },
            onUnload() {
                i.J.cancelEvent(65);
                i.J.cancelEvent(90);
                if (this.cancelGetCollectionSiteList) {
                    this.cancelGetCollectionSiteList();
                }
                if (this.cancelGetUserExtraInfo) {
                    this.cancelGetUserExtraInfo();
                }
                if (this.cancelSetLogisticsMethod) {
                    this.cancelSetLogisticsMethod();
                }
                if (this.cancelGetLocalDistributionInfo) {
                    this.cancelGetLocalDistributionInfo();
                }
            },
            showToast(t, e) {
                if (void 0 === t) {
                    t = '';
                }
                if (void 0 === e) {
                    e = 2000;
                }
                (0, i.h)({
                    title: t,
                    duration: e,
                    icon: 'none'
                });
            },
            getLastIntraCityTemplate: function () {
                return (0, i.f)(
                    (0, i.o)(function () {
                        return (0, i.f)((0, i.b)(e({}, o.d1)), function (t) {
                            var { result: e } = t;
                            var { intraCityCostInfo: i } = e;
                            if (!Object.keys(i).length) {
                                return null;
                            }
                            var {
                                intraCityTemplateDesc: s = '',
                                freeStandard: a = '',
                                onlyFirstCharge: o = false,
                                freeType: n = 0,
                                baseCost: r = '',
                                valuation: l = 0,
                                startStand: c,
                                startFee: h,
                                addStand: d,
                                addFee: p
                            } = i;
                            return {
                                intraCityTemplateDesc: s,
                                freeStandard: a,
                                onlyFirstCharge: o,
                                freeType: n,
                                baseCost: r,
                                valuation: l,
                                startStand: c,
                                startFee: h,
                                addStand: d,
                                addFee: p
                            };
                        });
                    }, i.q)
                );
            },
            handleSetLogisticsMethod: (0, i._)(function (t) {
                var {
                    list: e = [],
                    distributionType: s = o.aL.UNSET,
                    expressList: a = [],
                    originExpressTypeList: n = [],
                    canSelectMultiLogistics: r = false,
                    expressControl: l,
                    isNearbyGroup: c,
                    subActivityType: h,
                    goodsDistributionInfo: d = {},
                    selfPickCommissionType: u = o.bl.MENTION,
                    isDelayCommission: f = false,
                    showSiteManagerUserNo: y,
                    mentionManagerEnabled: g = true,
                    cannotSetShipping: m = false
                } = t;
                var that = this;
                var S = {
                    isNearbyGroup: c,
                    goodsList: e,
                    distributionType: s,
                    subActivityType: h,
                    canSelectMultiLogistics: r,
                    selfPickCommissionType: u,
                    distributionInfo: d,
                    isDelayCommission: f,
                    cannotSetShipping: m,
                    showLogisticsIntr: h !== i.S.ACG_GOODS
                };
                that.staticData.canSelectMultiLogistics = r;
                that.staticData.originExpressTypeList = n;
                Object.assign(that.staticData, {
                    mentionManagerEnabled: g,
                    showSiteManagerUserNo: y
                });
                S.expressControl = l || p;
                h !== i.S.NORMAL || a.length || (S.showFirstSetToast = true);
                that.setData(S);
                that.formatLogisticsMethodMap(a);
                return (0, i.D)(function () {
                    if ((0, i.k)(S, 'expressControl.' + i.bE.local + '.display')) {
                        return (0, i.f)(
                            that.getLastIntraCityTemplate().catch(() => {}),
                            function (t) {
                                that.staticData.lastIntraCityCostInfo = t;
                                that.formatLogisticsMethodMap(a);
                            }
                        );
                    }
                });
            }),
            formatCustomText(t) {
                var { customList: e } = t;
                if (e.every((t) => -1 !== u.indexOf(t.type))) {
                    t.customText = e
                        .reduce(
                            (t, e) => (e.type === i.bF.USER_NAME ? t.push('联系人') : e.type === i.bF.PHONE ? t.push('电话') : e.type === i.bF.ADDRESS && t.push('地址'), t),
                            []
                        )
                        .join('、');
                } else {
                    t.customText = e.length ? '已设置' + e.length + '项' : '未设置';
                }
            },
            formatLogisticsMethodMap(t) {
                if (void 0 === t) {
                    t = [];
                }
                var { logisticsMethods: s, isNearbyGroup: n, distributionType: r } = this;
                var l = (0, i.dB)(this.logisticsMethodsMap);
                t.forEach((t) => {
                    var { expressType: i, expressStatus: s } = t;
                    l[i] = e(
                        e({}, h[i]),
                        {},
                        {
                            isSelected: s === a.E.VALID
                        },
                        t
                    );
                });
                Object.values(l).forEach((t) => {
                    var { expressType: e, customList: a = [], isNew: l, isCustomEmpty: c } = t;
                    l || (0 !== c || a.length ? this.formatCustomText(t) : ((t.isCustomEmpty = 1), (t.customText = '联系人、电话、地址'), (t.customList = [...o.c$])));
                    if (e === s.mention) {
                        var { collectionSiteList: h = [] } = t;
                        n
                            ? ((t.mentionText = h.length ? '已选择' + h.length + '个' : '未设置'), (t.customText = '楼号、房号等'))
                            : (t.mentionText = h.length ? '已设置' + h.length + '个' : '未设置');
                        if (r === o.aL.COPY_STATIC && t.collectionSiteList) {
                            for (var p of t.collectionSiteList) {
                                p.commissionRate = null;
                            }
                        }
                    }
                    if (e === s.local) {
                        var u = Object.keys(t.intraCityCostInfo || {}).length;
                        (t.intraCityCostInfo && u && !this.staticData.useLastIntraCityCostInfo) ||
                            ((this.staticData.useLastIntraCityCostInfo = true),
                            this.staticData.lastIntraCityCostInfo
                                ? ((t.intraCityCostInfo = this.staticData.lastIntraCityCostInfo), (this.staticData.useLastIntraCityCostInfo = false))
                                : (t.intraCityCostInfo = d));
                        var { freeStandard: f, baseCost: y, freeType: g, valuation: m, startFee: C, addFee: S } = t.intraCityCostInfo || {};
                        if (m === o.c_.BILL && g === o.cZ.NOT_FREE) {
                            var T = i.N.price(C, 100);
                            var M = i.N.price(S, 100);
                            t.intraCityCostInfo.startFeeYuan = T;
                            t.intraCityCostInfo.addFeeYuan = M;
                        }
                        if (g === o.cZ.AMOUNT && '' !== y && '' !== f) {
                            t.intraCityCostInfo.baseCostYuan = i.N.price(y, 100);
                            t.intraCityCostInfo.freeStandardYuan = i.N.price(f, 100);
                        }
                        if (g === o.cZ.NUM && '' !== f) {
                            t.intraCityCostInfo.freeStandardYuan = i.N.price(f, 100);
                        }
                        if ([o.cZ.NOT_FREE, o.cZ.NUM].includes(g) && '' !== y) {
                            t.intraCityCostInfo.baseCostYuan = i.N.price(y, 100);
                        }
                        t.intraCityCostDesc = this.getIntraCityCostDesc(t.intraCityCostInfo || {});
                    }
                });
                this.setData({
                    logisticsMethodsMap: l
                });
            },
            handleSelectLogisticsMethod(t) {
                var { logisticsType: e } = (0, i.g)(t);
                var { logisticsMethodsMap: s, logisticsMethods: a, isHelpSell: o = false, expressControl: n } = this;
                var { canSelectMultiLogistics: r = false } = this.staticData;
                var l = (0, i.k)(n || {}, e + '.disabledMsg');
                if (l) {
                    return this.$showToast({
                        title: l
                    });
                }
                if (o) {
                    this.showToast('帮卖团长无法修改物流方式');
                } else {
                    var c = Object.values(s)
                        .filter((t) => true === t.isSelected)
                        .map((t) => t.expressType);
                    if (!r) {
                        var { hasOrder: h, canEditExpress: d } = this;
                        if (h || !d) {
                            return void (0, i.h)({
                                title: h ? '已产生订单的团购无法修改物流方式' : '默认物流方式暂不支持修改',
                                icon: 'none'
                            });
                        }
                        c.length > 1
                            ? s[e].isSelected ||
                              ((s[e].isSelected = true),
                              c.includes(s[e]) ||
                                  Object.values(s).forEach((t) => {
                                      t.isSelected = false;
                                  }))
                            : Object.values(s).forEach((t) => {
                                  t.isSelected = false;
                              });
                    }
                    s[e].isSelected = !s[e].isSelected;
                    [a.mention, a.local, a.express].includes(e)
                        ? (s[a.noLogistics].isSelected = false)
                        : ((s[a.mention].isSelected = false), (s[a.local].isSelected = false), (s[a.express].isSelected = false));
                    this.setData({
                        logisticsMethodsMap: s
                    });
                }
            },
            handleAddUserExtraInfo(t) {
                var { logisticsMethodsMap: e, isHelpSell: s, expressControl: a } = this;
                var { logisticsMethod: n } = (0, i.g)(t);
                var r = (0, i.k)(a, n + '.noEditUserExtraInfoMsg');
                if (r) {
                    return this.$showToast({
                        title: r
                    });
                }
                if (s) {
                    this.showToast('帮卖团不允许修改用户自定义项');
                } else {
                    i.J.cancelEvent(65);
                    i.J.trigger(65, {
                        userExtraInfoList: e[n].customList || [...o.c$],
                        logisticsMethod: n
                    });
                    if (this.cancelGetUserExtraInfo) {
                        this.cancelGetUserExtraInfo();
                    }
                    this.cancelGetUserExtraInfo = i.J.listenOnce(64, (t) => {
                        var { userExtraInfoList: i = [] } = t;
                        e[n].customList = i;
                        e[n].isCustomEmpty = i.length ? 0 : 1;
                        this.formatCustomText(e[n]);
                        this.setData({
                            logisticsMethodsMap: e
                        });
                    });
                    var { activity_type: l = 0 } = this.$query;
                    (0, i.O)({
                        url: i.L.userExtraInfo,
                        params: {
                            activity_type: l
                        }
                    });
                }
            },
            handleChangeMentionAddress() {
                var {
                    goodsList: t,
                    logisticsMethodsMap: e,
                    logisticsMethods: s,
                    distributionType: a,
                    distributionInfo: o,
                    selfPickCommissionType: n,
                    isDelayCommission: r,
                    activityType: l,
                    subActivityType: c
                } = this;
                var { mentionManagerEnabled: h, showSiteManagerUserNo: d } = this.staticData;
                var { collection_activity_no: p, activity_type: u, is_modify: f, is_preview_modify: y } = this.$query;
                var { collectionSiteList: g = [] } = e[s.mention];
                var m = parseInt(u, 10) === i.cm.DISTRIBUTION_HELPER && this.$query.collection_activity_no;
                var C = (t) => {
                    var { collectionSiteList: e = [] } = t;
                    var { logisticsMethodsMap: i, logisticsMethods: s } = this;
                    i[s.mention].collectionSiteList = e;
                    i[s.mention].mentionText = e.length ? '已设置' + e.length + '个' : '未设置';
                    return i;
                };
                m
                    ? (i.J.cancelEvent(61),
                      i.J.trigger(61, {
                          mentionManagerEnabled: h,
                          isCopyHelpsell: m,
                          collectionSiteList: g,
                          showSiteManagerUserNo: d
                      }),
                      this.cancelGetCollectionSiteList && this.cancelGetCollectionSiteList(),
                      (this.cancelGetCollectionSiteList = i.J.listen(60, (t) => {
                          this.setData({
                              logisticsMethodsMap: C(t)
                          });
                      })),
                      (0, i.O)({
                          url: i.L.setMention,
                          params: {
                              collection_activity_no: p
                          }
                      }))
                    : (i.J.cancelEvent(89),
                      i.J.trigger(89, {
                          activityType: l,
                          goodsList: t,
                          distributionType: a,
                          collectionSiteList: g,
                          distributionInfo: o,
                          selfPickCommissionType: n,
                          isDelayCommission: r,
                          mentionManagerEnabled: h,
                          showSiteManagerUserNo: d
                      }),
                      this.cancelSubmitMentionRate && this.cancelSubmitMentionRate(),
                      (this.cancelSubmitMentionRate = i.J.listen(90, (t) => {
                          var { distributionInfo: e, selfPickCommissionType: i, isDelayCommission: s } = t;
                          this.setData({
                              logisticsMethodsMap: C(t),
                              distributionInfo: e,
                              selfPickCommissionType: i,
                              isDelayCommission: s
                          });
                      })),
                      (0, i.O)({
                          url: i.L.setMentionBonus,
                          params: {
                              sub_activity_type: c,
                              collection_activity_no: p,
                              is_modify: f,
                              is_preview_modify: y
                          }
                      }));
            },
            handleChangeLocalDistribution() {
                var { logisticsMethodsMap: t, logisticsMethods: e, isHelpSell: s, cannotSetShipping: a } = this;
                if (a)
                    this.$showToast({
                        title: '暂不支持修改运费规则'
                    });
                else if (s) {
                    this.showToast('帮卖团不允许修改配送运费设置');
                } else {
                    var { intraCityCostInfo: o = {} } = t[e.local];
                    i.J.cancelEvent(75);
                    i.J.trigger(75, {
                        intraCityCostInfo: o
                    });
                    if (this.cancelGetLocalDistributionInfo) {
                        this.cancelGetLocalDistributionInfo();
                    }
                    this.cancelGetLocalDistributionInfo = i.J.listenOnce(74, (i) => {
                        var { intraCityCostInfo: s } = i;
                        t[e.local].intraCityCostInfo = s;
                        t[e.local].intraCityCostDesc = this.getIntraCityCostDesc(s);
                        this.setData({
                            logisticsMethodsMap: t
                        });
                    });
                    (0, i.O)({
                        url: i.L.localDistribution
                    });
                }
            },
            getIntraCityCostDesc(t) {
                if (void 0 === t) {
                    t = {};
                }
                var { freeType: e, onlyFirstCharge: i = false, baseCostYuan: s = '', freeStandard: a = '', freeStandardYuan: n = '', valuation: r, startStand: l, addStand: c } = t;
                var h = i ? '首笔' : '每笔';
                if (e === o.cZ.NOT_FREE && r === o.c_.BILL) {
                    return c >= 0 || l >= 0 ? '按件计费' : '未设置';
                }
                if (void 0 === e || !s) {
                    return '未设置';
                }
                h += s + '元运费';
                if (e === o.cZ.NUM) {
                    if (!a) {
                        return '未设置';
                    }
                    h += ' 满' + a + '件包配送';
                } else if (e === o.cZ.AMOUNT) {
                    if (!n) {
                        return '未设置';
                    }
                    h += ' 满' + n + '元包配送';
                }
                return h || '未设置';
            },
            handleChangeFreightTemplate() {
                if (this.cannotSetShipping) {
                    this.$showToast({
                        title: '暂不支持修改运费规则'
                    });
                } else {
                    var t = this.$query.can_edit_shipping_template || 0;
                    if (Number(t)) {
                        var { logisticsMethodsMap: e, logisticsMethods: s, useMallTemplate: a } = this;
                        var { costTemplateId: o = '', isTemplateDefault: n } = e[s.express];
                        this.$eventChannel.cancel(73);
                        this.$addNextShowCallback(() => {
                            this.$eventChannel.once(73, (t) => {
                                var { templateId: i = 0, isTemplateDefault: a, templateDesc: o = '', shippingCostType: n } = t;
                                Object.assign(e[s.express], {
                                    costTemplateId: i,
                                    isTemplateDefault: a,
                                    costTemplateDesc: o || '默认全国包邮',
                                    shippingCostType: n
                                });
                                this.setData({
                                    logisticsMethodsMap: e
                                });
                            });
                        });
                        (0, i.O)({
                            url: i.L.deliverManage,
                            params: {
                                cost_template_id: o || '',
                                create_mall_template: a ? 1 : '',
                                is_default: n ? 1 : ''
                            }
                        });
                    } else {
                        (0, i.h)({
                            title: '当前运费模版不可修改',
                            icon: 'none'
                        });
                    }
                }
            },
            handClickDefault() {
                var { isHelpSell: t = false } = this;
                if (t) {
                    this.showToast('帮卖团长暂不支持修改默认物流方式');
                }
            },
            handleSetDefault(t) {
                var { logisticsMethod: e } = (0, i.g)(t);
                var { logisticsMethodsMap: s } = this;
                var a = !!s[e].isDefault;
                Object.values(s).forEach((t) => {
                    t.isDefault = false;
                });
                s[e].isDefault = !a;
                this.setData({
                    logisticsMethodsMap: s
                });
            },
            validateData() {
                var { logisticsMethodsMap: t, logisticsMethods: e } = this;
                var i = Object.values(t)
                    .filter((t) => t.isSelected)
                    .map((t) => t.expressType);
                if (!i.length) {
                    this.showToast('请选择物流方式');
                    return false;
                }
                if (i.includes(e.mention)) {
                    var { collectionSiteList: s = [] } = t[e.mention];
                    if (!s.length) {
                        this.showToast('请设置自提点');
                        return false;
                    }
                }
                if (i.includes(e.local)) {
                    var { customList: a = [], intraCityCostInfo: o } = t[e.local];
                    if (!o || !Object.keys(o || {}).length) {
                        this.showToast('同城配送方式请设置配送运费');
                        return false;
                    }
                    if (!a.length) {
                        this.showToast('同城配送方式请设置用户填写信息，以防止无法配送');
                        return false;
                    }
                }
                if (i.includes(e.express)) {
                    var { customList: n = [] } = t[e.express];
                    if (!n.length) {
                        this.showToast('快递方式请设置用户填写信息，以防止无法配送');
                        return false;
                    }
                }
                return true;
            },
            handleSubmit() {
                var { freqShowStore: t, subActivityType: e } = this;
                if (this.validateData()) {
                    return e !== i.S.LOCAL_LIFE && t[109] && t.performanceGuidance.show
                        ? (this.setData({
                              showGuidancePopup: true
                          }),
                          void this.hideFrequencyShow('performanceGuidance'))
                        : void this._handleGoNext();
                }
            },
            handleGoNext(t) {
                this.standardLogClick(t);
                this._handleGoNext();
            },
            _handleGoNext() {
                var { logisticsMethodsMap: t, distributionInfo: e, selfPickCommissionType: s, isDelayCommission: o } = this;
                var n = [];
                Object.values(t).forEach((t) => {
                    t.expressStatus = t.isSelected ? a.E.VALID : a.E.INVALID;
                    t.isNew = !t.isSelected;
                    n.push(t);
                });
                i.J.cancelEvent(62);
                i.J.trigger(62, {
                    expressList: n,
                    distributionInfo: e,
                    selfPickCommissionType: s,
                    isDelayCommission: o
                });
                (0, i.dy)();
            },
            handleNoAgain(t) {
                this.standardLogClick(t);
                this.hideFrequencyShow(109);
                this._handleGoNext();
            },
            forwardTeach(t) {
                this.standardLogClick(t);
                (0, i.O)({
                    url: i.L.web,
                    params: {
                        src: '' + (0, i.c6)() + n.h.expressTeach,
                        set_share: 1,
                        share_title: '超实用物流方式设置讲解',
                        share_img: 'https://promotion.pddpic.com/promo/ktt/wx/340b.png.slim.png'
                    }
                });
            },
            handleToGuide() {
                (0, i.T)({
                    pageName: 'ktt_order_fullfill_improve_guide'
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/logisticsMethod/logisticsMethod.js'
    }
);
require('./packageCreate/pages/logisticsMethod/logisticsMethod.js');
