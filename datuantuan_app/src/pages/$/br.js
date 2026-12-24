Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.g = exports.a = void 0;
var t = require('../../@babel/runtime/a');
var e = require('../../@babel/runtime/y');
var o = require('../../@babel/runtime/w');
var i = require('../../c');
var s = require('./k6.js');
var a = require('./k2.js');
var r = require('./k3.js');
var u = require('./a8.js');
var d = require('./k4.js');
var n = require('./iz.js');
var l = require('./iv.js');
var p = require('./iw.js');
var c = require('./f7.js');
var m = require('./f5.js');
var g = require('./i1.js');
var y = require('./ht.js');
var h = require('./hu.js');
var v = ['goodsId', 'skuMap'];
var f = ['soldQuantityOverThreshold', 'orderPageGoodsList', 'signUpCustomInfoList', 'promiseList'];
var I = ['activityItem'];
var k = /^\d+$/;
var L = {
    data: {
        inited: false,
        goodsMap: {},
        skuGoodsList: [],
        orderAmountVO: {},
        mallCouponText: '',
        couponInfoText: '',
        multiDiscountText: '',
        useOrderAmountVO: true,
        givingGoodsMap: {},
        isZeroSignUpActivity: false,
        ownerUserNo: '',
        soldQuantityOverThreshold: false,
        payDialogType: c.P.COMMON,
        numberSum: 0,
        thumbnailUrl: '',
        mallPromotionList: [],
        merchantCoupon: null,
        platformPromotion: null,
        gameplayInfo: {},
        isMultiSku: false,
        activityInfo: {},
        isShare: false
    },
    hasNewSoldOutSku: false,
    overQuantityText: '',
    hasNewLimitBuyUseUpGoods: false,
    hasInitOrder: false
};
var N = {
    loadSkus() {
        return new Promise((t, e) => {
            var that = this;
            i.J.listenOnce(
                'acceptSkus',
                (0, i._)(function (a, u) {
                    if (void 0 === u) {
                        u = {};
                    }
                    i.J.cancel('acceptSkus');
                    var d = (0, r.d)(a);
                    var { useNewApi: n } = that;
                    if (u.preRender) {
                        that.preRender(
                            o(
                                o({}, u),
                                {},
                                {
                                    skus: d
                                }
                            )
                        );
                    }
                    return (0, i.d)(
                        function () {
                            if (n) {
                                return (0, i.f)(that.initAddress().catch(i.e), function () {
                                    that.initLoadOcOrderInfo({
                                        skuList: d
                                    }).then(t, e);
                                });
                            }
                            that.loadCollectionActivity(d).then(t, e);
                        },
                        function () {
                            that.cpsId = (null == u ? void 0 : u.cpsId) || '';
                        }
                    );
                })
            );
        });
    },
    preRender(t) {
        var e;
        this.cP('preRender');
        var {
            skus: a = [],
            expressList: r = [],
            customDisplayText: u,
            showGoodsInfoDetail: d = false,
            goodsInfo: n = {},
            followTips: l,
            showSkuMap: p,
            effectPromiseInfo: c,
            multiSku: m,
            isShare: g
        } = t;
        var v = [];
        var f = {};
        a.forEach((t) => {
            var { skuId: e, goodsId: a, goodsNum: r, goodsName: u, giftConfigured: d = false } = t;
            f[a] ||
                (f[a] = {
                    goodsName: u || '',
                    giftConfigured: d,
                    skuMap: {}
                });
            f[a].skuMap[e] = o(
                o({}, f[a].skuMap[e]),
                {},
                {
                    skuId: e,
                    goodsId: a,
                    quantity: t.quantity || 0,
                    fmtSkuPrice: i.N.price(t.price || t.goodsPrice, 100),
                    fmtGroupPrice: i.N.price(t.groupPrice, 100),
                    thumbnailUrl: t.thumbUrl || (0, s.g)(t)
                }
            );
            v.push({
                skuId: e,
                goodsId: a,
                goodsNum: r
            });
        });
        var I = [];
        Object.keys(p || {}).forEach((t) => {
            var { skuQuantityIdentifyUrl: e, skuName: o, price: i } = p[t] || {};
            p[t].skuPrice = i;
            if (e) {
                I.push({
                    skuQuantityIdentifyUrl: e,
                    skuName: o
                });
            }
        });
        var k = {
            goodsMap: f,
            skuGoodsList: v,
            showGoodsInfoDetail: d,
            showGoodsInfo: n,
            showSkuMap: p,
            isMultiSku: !!m,
            groupBuyParams: (0, i.k)(a, '0.groupBuyParams') || null,
            isShare: g,
            skuCertificationList: I
        };
        var { deliveryTimeType: L } = c || {};
        if (l) {
            Object.assign(k, {
                followTips: l
            });
        }
        (L !== y.E.Hours24 && L !== y.E.Hours48) ||
            Object.assign(k, {
                promiseTips: '团长承诺：下单后' + h.E[L] + '内发货'
            });
        if (r.length > 0) {
            k.expressList = r;
            var N = r[0];
            if (this.useNewApi) {
                this.c3(N);
            } else {
                var { isCustomEmpty: S, customList: P = [] } = N;
                var U = P;
                var T = false;
                if (P.filter((t) => (0, i.hD)(t.type)).length >= 3) {
                    T = true;
                    U = P.filter((t) => !(0, i.hD)(t.type));
                }
                if (!S && null !== S && P.length <= 0) {
                    T = true;
                }
                k.expressType = N.expressType;
                k.displayCustomList = U;
                k.showAddressSelector = T;
            }
        }
        if (u) {
            Object.assign(k, null === (e = this.c0) || void 0 === e ? void 0 : e.call(this, u));
        }
        this.setData(k);
        this.cP('preRender');
    },
    loadCollectionActivity: (0, i._)(function (t) {
        if (void 0 === t) {
            t = [];
        }
        var that = this;
        that.cP('queryBaseInfo');
        return (0, i.f)(that.queryBaseInfo(t).catch(i.e), function (o) {
            that.c_(t).catch(i.e);
            that.cP('queryBaseInfo');
            return o
                ? {
                      result: o,
                      skus: t
                  }
                : (0, i.f)((0, i.cP)(1000), function () {
                      that.isLiveRoomOrder ? (0, d.b)(false) : that.back();
                  });
        });
    }),
    initCollectionActivity: (0, i._)(function (t, a) {
        var that = this;
        var {
            goodsInfoWithSkuVoList: n = [],
            title: l,
            isShare: p,
            followTips: c,
            expressList: m = [],
            lastUsedExpressType: g,
            signUpCustomInfoVOS: y,
            subActivityType: h,
            displayType: f,
            orderingSkuGivingGoodsMap: I,
            supportBuyForRelatives: k,
            ownerUserNo: L,
            soldQuantityOverThreshold: N,
            gameplayInfo: S,
            canCancelAcgOrder: P,
            acgExpressInfoWithGroup: U,
            acgCustomerExclusiveInfo: T,
            promiseList: b,
            appointmentTime: O,
            endTime: A,
            participateCount: _,
            defaultAvatarList: C,
            needIdCard: M
        } = t;
        if (h === i.S.SIGN_UP) {
            that.$setDataAsync({
                'pageDisplayInfo.title': '我要报名'
            });
        }
        var D;
        var G = 0;
        var x = [];
        var B = {};
        var w = '';
        var q = false;
        var R = false;
        var E = false;
        var Q = {};
        var j = {};
        (n || []).forEach((t) => {
            var { goodsId: i, skuMap: s = {} } = t;
            var a = e(t, v);
            var { limitBuy: r = 0, purchasedNum: u = 0 } = a;
            if (t.hasTierPrice) {
                R = true;
            }
            Object.values(s).forEach((t) => {
                E || 0 !== t.price || (E = true);
            });
            j[i] = s;
            Q[i] = o(
                o({}, a),
                {},
                {
                    goodsId: i,
                    isLimitBuyUseUp: r > 0 && u > 0 && r <= u
                }
            );
            if (Q[i].isLimitBuyUseUp && !q) {
                q = true;
            }
        });
        var V = a.filter((t) => {
            var { goodsId: e, skuId: o } = t;
            var s = Q[e];
            var a = (0, i.k)(j, e + '.' + o);
            return s && a;
        });
        var $ = that.b1;
        return (0, i.f)(
            $
                ? that.b1({
                      quantityThreshold: that.$gray.quantityThreshold,
                      collectionActivityNo: that.activityNo,
                      goodsList: V.map((t) => {
                          var { goodsId: e, skuId: o, goodsNum: s } = t;
                          return {
                              goodsId: e,
                              skuId: o,
                              targetCount: s,
                              quantity: (0, i.k)(j, e + '.' + o + '.quantity')
                          };
                      })
                  })
                : {},
            function (t) {
                V.forEach((e) => {
                    var { goodsId: a, skuId: u } = e;
                    var d = e.goodsNum;
                    var n = Q[a];
                    var l = (0, i.k)(j, a + '.' + u);
                    var { specList: p = [], thumbUrl: c = '' } = l || {};
                    var { isLimitBuyUseUp: m } = n || {};
                    var g = t[u] || l.quantity;
                    var y = [];
                    (p || []).forEach((t) => {
                        if (t.name) {
                            y.push(t.name);
                        }
                    });
                    D =
                        c ||
                        (0, s.g)(
                            o(
                                o({}, n),
                                {},
                                {
                                    subActivityType: h
                                }
                            )
                        );
                    w = (0, r.g)(g, d, n.goodsName, w);
                    d = Math.max(Math.min(g, d), 0) || d;
                    var v = (0, r.h)(l.isSoldOut, n.startBuy, l.quantity);
                    G += v || m ? 0 : d;
                    x.push({
                        goodsId: a,
                        skuId: u,
                        goodsNum: d
                    });
                    B[a] ||
                        (B[a] = o(
                            o({}, n),
                            {},
                            {
                                giftConfigured: n.giftConfigured,
                                ignoreVipDiscount: !!n.ignoreVipDiscount,
                                ignoreFullReduction: !!n.ignoreFullReduction,
                                skuMap: {}
                            }
                        ));
                    B[a].skuMap[u] = o(
                        o({}, l),
                        {},
                        {
                            skuPrice: l.price,
                            quantity: l.quantity,
                            fmtSkuPrice: i.N.price(l.price, 100),
                            fmtGroupPrice: i.N.price(l.groupPrice, 100),
                            selectSkuName: y.join(','),
                            thumbnailUrl: D,
                            isSoldOut: v
                        }
                    );
                });
                var e = (m || []).find((t) => t.expressType === g) || m[0];
                var n = null == e ? void 0 : e.expressType;
                return (0, i.f)(
                    that.$setDataAsync({
                        inited: true,
                        groupBuyParams: a[0].groupBuyParams || null,
                        skuGoodsList: x,
                        goodsMap: B,
                        thumbnailUrl: D,
                        numberSum: G,
                        title: l,
                        isShare: p,
                        followTips: c,
                        expressList: m,
                        expressType: n,
                        subActivityType: h,
                        hasLadderPriceGoods: R,
                        displayType: f,
                        isZeroSignUpActivity: E,
                        supportBuyForRelatives: k || false,
                        ownerUserNo: L,
                        soldQuantityOverThreshold: N,
                        gameplayInfo: S,
                        canCancelAcgOrder: P,
                        acgExpressInfoWithGroup: U,
                        acgGroupNickname: (null == T ? void 0 : T.exclusiveNickName) || '',
                        promiseList: b,
                        showLocalLifeTips: h === i.S.LOCAL_LIFE && 1 === (null == O ? void 0 : O.validityType),
                        endTime: A,
                        participateCount: _,
                        defaultAvatarList: C,
                        needIdCard: M
                    }),
                    function () {
                        var t = false;
                        that.overQuantityText = w;
                        that.hasNewLimitBuyUseUpGoods = q;
                        if (!that.isShare && that.dt()) {
                            (0, i.g2)();
                        }
                        that.dR();
                        that.c3(e);
                        that.du(y);
                        that.de(I);
                        return (0, i.d)(
                            function () {
                                if (!x.find((t) => !that.isSkuDisable(t))) {
                                    var e = [that.overQuantityText ? '售罄' : '', that.hasNewLimitBuyUseUpGoods ? '到达购买上限' : ''].filter((t) => !!t).join('或');
                                    that.__showToast({
                                        title: '商品已经' + (e || '售罄') + '，快去看看别的商品吧'
                                    });
                                    return (0, i.f)(that.__allToastEnd(), function () {
                                        return that.isLiveRoomOrder ? ((0, d.b)(false), (t = true), false) : (that.back(), (t = true), false);
                                    });
                                }
                            },
                            function (e) {
                                return !t || e;
                            }
                        );
                    }
                );
            },
            !$
        );
    }),
    c8: (0, i._)(function () {
        var that = this;
        if (!that.isZeroSignUpActivity) {
            that.cP('updateOrderAmount');
            return (0, i.f)(that.c9().catch(i.e), function (e) {
                that.dc((e || {}).result || {});
                that.cP('updateOrderAmount');
            });
        }
    }),
    c9: (0, i._)(function () {
        var t;
        var that = this;
        var { activityNo: i, groupBuyParams: s, skuGoodsList: a, relativesSkuGoodsList: r, relativesAddressInfo: u, addressId: d, addressSnapshotId: l } = that;
        var p = a
            .filter((t) => t.goodsNum && !that.isSkuDisable(t))
            .map((t) => ({
                goods_id: t.goodsId,
                sku_id: t.skuId,
                goods_number: t.goodsNum
            }));
        if (null === (t = that.dU) || void 0 === t ? void 0 : t.call(that)) {
            p = p.map((t) =>
                o(
                    o({}, t),
                    {},
                    {
                        address_id: d || 0,
                        address_snapshot_id: l || 0
                    }
                )
            );
            var c = r
                .filter((t) => t.goodsNum && !that.isSkuDisable(t))
                .map((t) => ({
                    goods_id: t.goodsId,
                    sku_id: t.skuId,
                    goods_number: t.goodsNum,
                    address_id: u.addressId || 0,
                    address_snapshot_id: u.addressSnapshotId || 0
                }));
            p.push(...c);
        }
        if (!p.length) {
            return that.__showToast({
                title: '尚无可购商品'
            });
        }
        var m = s || {};
        var g = !!m.gamePlaySn;
        var { $scene: y = '' } = getApp();
        return that
            .$baseRequest(
                o(
                    o({}, n.q),
                    {},
                    {
                        data: o(
                            o({}, m),
                            {},
                            {
                                game_play_sn: m.gamePlaySn,
                                goods_id: m.goodsId,
                                is_multi_person_group: g,
                                activity_no: i,
                                goods_sku_list: p,
                                province_id: that.provinceId,
                                city_id: that.cityId,
                                express_type: that.expressType,
                                region_id: that.districtId,
                                address_id: that.addressId || 0,
                                address_snapshot_id: that.addressSnapshotId || 0,
                                share_user_no: that.groupUserNo,
                                payment_info: that.getPaymentReqParam(),
                                source_scene: y
                            }
                        )
                    }
                )
            )
            .catch((t) => Promise.reject(t));
    }),
    queryBaseInfo: (0, i._)(function (t) {
        if (void 0 === t) {
            t = [];
        }
        var that = this;
        var { skuGoodsList: r, activityNo: u } = that;
        var d = (t.length ? t : r)
            .map((t) => ({
                goodsId: t.goodsId,
                skuId: t.skuId,
                goodsNumber: t.goodsNum
            }))
            .filter((t) => t.goodsNumber > 0);
        if (d.length) {
            return (0, i.o)(
                function () {
                    return (0, i.f)(
                        that.$baseRequest(
                            o(
                                o({}, l.q),
                                {},
                                {
                                    data: {
                                        activityNo: u,
                                        goodsSkuList: d
                                    }
                                }
                            )
                        ),
                        function (t) {
                            var s = (0, i.k)(t, 'result') || {};
                            var { soldQuantityOverThreshold: r, orderPageGoodsList: u, signUpCustomInfoList: d, promiseList: n } = s;
                            var l = e(s, f);
                            return o(
                                o({}, l),
                                {},
                                {
                                    goodsInfoWithSkuVoList: (0, a.t)(u),
                                    soldQuantityOverThreshold: r,
                                    signUpCustomInfoVOS: d,
                                    promiseList: n
                                }
                            );
                        }
                    );
                },
                function (t) {
                    return Promise.reject(t);
                }
            );
        }
    }),
    c_: (0, i._)(function (t) {
        if (void 0 === t) {
            t = [];
        }
        var that = this;
        var { skuGoodsList: s, activityNo: a } = that;
        var r = (t.length ? t : s)
            .map((t) => ({
                goodsId: t.goodsId,
                skuId: t.skuId,
                goodsNumber: t.goodsNum
            }))
            .filter((t) => t.goodsNumber > 0);
        if (r.length) {
            return (0, i.o)(
                function () {
                    return (0, i.f)(
                        that.$baseRequest(
                            o(
                                o({}, p.q),
                                {},
                                {
                                    data: {
                                        activityNo: a,
                                        goodsSkuList: r
                                    }
                                }
                            )
                        ),
                        function (t) {
                            var { firstOrderPromiseInfo: o } = (0, i.k)(t, 'result') || {};
                            var s = (0, i.k)(o, 'firstOrderPromiseEntryVo') || {};
                            var a = ((0, i.k)(s, 'servicePromiseItemList') || []).map((t) => t.name).join(' · ') || '';
                            that.setData({
                                firstOrderPromiseInfo: o,
                                firstOrderServicePromiseText: a
                            });
                            return o || {};
                        }
                    );
                },
                function (t) {
                    return Promise.reject(t);
                }
            );
        }
    }),
    handleCountDecrease(t) {
        var { index: e, listName: o } = (0, i.g)(t);
        this.handleCountChange({
            deltaCount: -1,
            index: e,
            listName: o
        });
    },
    handleCountIncrease(t) {
        var { index: e, listName: o } = (0, i.g)(t);
        this.handleCountChange({
            deltaCount: 1,
            index: e,
            listName: o
        });
    },
    handleCountBlur(t) {
        var { value: e, index: o, listName: s } = (0, i.g)(t);
        var a = 0;
        if (k.test(e)) {
            a = +e;
        }
        this.handleCountChange({
            deltaCount: 0,
            index: o,
            curCount: a,
            listName: s
        });
    },
    handleCountChange: (0, i._)(function (e) {
        var { deltaCount: o = 0, index: s = -1, curCount: a = 0, isSubmiting: u = false, listName: d = 'skuGoodsList', realQuantity: n = 0 } = e;
        var that = this;
        var { goodsMap: p, inited: c } = that;
        var { goodsId: m, skuId: g, goodsNum: y } = (0, i.k)(that, d + '[' + s + ']') || {};
        if (m && g && c) {
            var { limitBuy: h = 0, purchasedNum: v = 0, startBuy: f = 0, goodsName: I = '', skuMap: k = {}, isLimitBuyUseUp: L } = p[m] || {};
            var { isSoldOut: N = false } = k[g] || {};
            if (!N && !L) {
                var S = Date.now();
                var P = a || y + o;
                return (0, i.f)(
                    that.da(
                        {
                            goodsId: m,
                            skuId: g,
                            targetGoodsNum: P,
                            realQuantity: n
                        },
                        d
                    ),
                    function (e) {
                        var o = 0;
                        var a = false;
                        if (h > 0) {
                            o = that.db(
                                {
                                    goodsId: m,
                                    skuId: g,
                                    goodsNum: y
                                },
                                h,
                                v
                            );
                            a = P > o;
                        }
                        var n = f > 0 && P < f;
                        var p = true;
                        var c = y;
                        var k = u ? that.overQuantityText : '';
                        a && o < e
                            ? ((c = Math.max(o, 1)),
                              that.__showToast({
                                  title: '已达到商品限购件数',
                                  mask: true
                              }))
                            : e < P
                            ? ((c = Math.max(e, 1)), (k = (0, r.g)(e, P, I, k)))
                            : n
                            ? ((c = f),
                              that.__showToast({
                                  title: '未达到商品起购件数',
                                  mask: true
                              }))
                            : (c = P);
                        if (c === y) {
                            p = false;
                        }
                        var L = t({}, d + '[' + s + '].goodsNum', c);
                        'skuGoodsList' === d ? (L.numberSum = that.numberSum + c - y) : (L.relativesNumberSum = that.relativesNumberSum + c - y);
                        if (u) {
                            that.overQuantityText = k;
                        }
                        (u && !p) ||
                            that.setData(
                                L,
                                (0, i._)(function () {
                                    if (!u) {
                                        if (k) {
                                            that.__showToast({
                                                title: '当前商品下单数量过多，请适当减少'
                                            });
                                        }
                                        return (0, i.D)(function () {
                                            if (p) {
                                                return (0, i.f)(that.updateOrderAmount(), function () {
                                                    that.cR('goodsCountChange', Date.now() - S);
                                                });
                                            }
                                        });
                                    }
                                })
                            );
                    }
                );
            }
        }
    }),
    getSkuIsSoldOut(t) {
        var { skuId: e, goodsId: o } = t || {};
        return (0, i.k)(this.goodsMap, o + '.skuMap.' + e + '.isSoldOut') || false;
    },
    getGoodsIsLimitBuyUseUp(t) {
        var { goodsId: e } = t || {};
        return (0, i.k)(this.goodsMap, e + '.isLimitBuyUseUp') || false;
    },
    isSkuDisable(t) {
        return this.getSkuIsSoldOut(t) || this.getGoodsIsLimitBuyUseUp(t);
    },
    da: (0, i._)(function (t, e) {
        var that = this;
        var { goodsMap: s, skuGoodsList: a, relativesSkuGoodsList: r } = that;
        var u = (0, i.k)(s, t.goodsId + '.skuMap.' + t.skuId + '.quantity') || 0;
        var d = ('skuGoodsList' === e ? r : a).find((e) => {
            var { skuId: o } = e;
            return o === t.skuId;
        });
        var n = (0, i.k)(d || {}, 'goodsNum') || 0;
        var l = t.realQuantity;
        var p = !l && that.b1;
        return (0, i.f)(
            l ||
                (p
                    ? that.b1({
                          quantityThreshold: that.$gray.quantityThreshold,
                          collectionActivityNo: that.activityNo,
                          goodsList: [
                              {
                                  goodsId: t.goodsId,
                                  skuId: t.skuId,
                                  targetCount: n + t.targetGoodsNum,
                                  quantity: u
                              }
                          ]
                      })
                    : u),
            function (e) {
                var o = l || (p ? e[t.skuId] : e);
                return Math.max(o - n, 0);
            },
            l || !p
        );
    }),
    db(t, e, o) {
        if (void 0 === e) {
            e = 0;
        }
        if (void 0 === o) {
            o = 0;
        }
        if (!e) {
            return 0;
        }
        var { skuGoodsList: i, relativesSkuGoodsList: s } = this;
        var a = i.concat(s).reduce((e, o) => {
            var { goodsId: i, goodsNum: s } = o;
            return i === t.goodsId ? e + s : e;
        }, 0);
        return Math.max(e - o - a + t.goodsNum, 0);
    },
    dc(t) {
        var {
            orderDetail: e,
            mallPromotionList: s = [],
            merchantCoupon: a = {},
            platformPromotion: u,
            addressIdShipAmountDescMap: d = {},
            intraCityDeliveryCostDesc: n = '',
            payMethodInfo: l,
            payDialogType: p
        } = t || {};
        var c = o({}, e);
        var g = '';
        var y = '';
        var h = '';
        c.shippingAmount = c.shippingPrice;
        (s || []).forEach((t) => {
            var { discountType: e, displayName: o = '' } = t;
            e === m.D.VIP ? (y = o) : e === m.D.FULL_REDUCTION ? (g = o || '') : e === m.D.MULTI_DISCOUNT && (h = o || '');
        });
        if (s.filter((t) => t.discountType === m.D.FULL_REDUCTION).length > 1) {
            g = '';
        }
        var v = a.displayName || '';
        if (c.payPrice) {
            c.orderAmount = i.N.price(c.payPrice, 100);
            c.goodsAmount = i.N.price(c.orderPrice, 100);
            c.shippingAmountYuan = i.N.price(c.shippingAmount, 100);
            c.platformCouponPriceYuan = i.N.price(c.platformCouponPrice, 100);
            c.servicePriceYuan = i.N.price(c.servicePrice, 100);
            c.couponPriceYuan = i.N.price(c.couponPrice, 100);
            c.mallCouponFullReductionPriceYuan = i.N.price(c.mallCouponFullReductionPrice, 100);
            c.mallCouponMemberPriceYuan = i.N.price(c.mallCouponMemberPrice, 100);
            c.mallCouponPrice = i.N.price(c.mallCouponPrice, 100);
            c.mallMultiDiscountPriceYuan = i.N.price(c.mallMultiDiscountPrice, 100);
            var f = this.dd(d);
            var { displayPromotionList: I } = (0, r.c)({
                mallPromotionList: (s || []).concat(a),
                platformPromotion: u,
                activityPriceDetail: e
            });
            this.setData({
                useOrderAmountVO: true,
                mallPromotionList: s,
                merchantCoupon: a,
                orderAmountVO: c,
                couponInfoText: g,
                platformPromotion: u,
                mallCouponText: v,
                vipInfoText: y,
                shipAmountDesc: f,
                intraCityDeliveryCostDesc: n,
                multiDiscountText: h,
                payDialogType: p,
                displayPromotionList: I
            });
        } else {
            this.setData({
                useOrderAmountVO: false
            });
        }
        this.bP(null == l ? void 0 : l.payMethodList);
    },
    dd(t) {
        if (void 0 === t) {
            t = {};
        }
        var { addressId: e, name: o, relativesAddressInfo: i } = this;
        return this.dU && this.dU()
            ? [
                  {
                      addressId: e,
                      name: o
                  },
                  {
                      addressId: i.addressId,
                      name: i.name
                  }
              ]
                  .reduce((e, o) => (t[o.addressId] ? e.concat('寄给' + (o.name || '') + '的订单，' + t[o.addressId]) : e), [])
                  .join('；')
            : t[e] || '';
    },
    updateSoldOutStatus: (0, i._)(function (t, e) {
        var that = this;
        var { skuGoodsList: a = [], relativesSkuGoodsList: d = [], relativesNumberSum: n, numberSum: l, goodsMap: p } = that;
        var c = 0;
        var m = 0;
        var g = [];
        var y = [];
        var h = '';
        var v = false;
        var f = false;
        var I = false;
        var k = {};
        var L = that.dU && that.dU();
        var N = (t || []).reduce((t, e) => {
            var { goodsId: i, limitBuy: s = 0, purchasedNum: a = 0 } = e;
            t[i] = o({}, e);
            var r = p[i];
            return r
                ? (['startBuy', 'limitBuy', 'minBuy', 'purchasedNum'].forEach((e) => {
                      if (t[i][e] !== r[e]) {
                          k['goodsMap.' + i + '.' + e] = Math.max(t[i][e], 0);
                      }
                  }),
                  (t[i].isLimitBuyUseUp = s > 0 && a > 0 && s <= a),
                  r.isLimitBuyUseUp !== t[i].isLimitBuyUseUp && ((k['goodsMap.' + i + '.isLimitBuyUseUp'] = t[i].isLimitBuyUseUp), t[i].isLimitBuyUseUp && !I && (I = true)),
                  t)
                : t;
        }, {});
        a.forEach((t, e) => {
            var { skuId: o, goodsId: s, goodsNum: a } = t;
            var n = d[e];
            var l = N[s];
            var I = (0, i.k)(N, s + '.skuMap.' + o);
            var S = (0, i.k)(p, s + '.skuMap.' + o) || {};
            if (!I) {
                f = true;
                return void (k['goodsMap.' + s + '.skuMap.' + o] = null);
            }
            var { quantity: P } = I;
            if (S.quantity !== P) {
                k['goodsMap.' + s + '.skuMap.' + o + '.quantity'] = P;
            }
            var U = (0, r.h)(I.isSoldOut, l.startBuy, I.quantity);
            l.skuMap[o].isSoldOut = U;
            U || l.isLimitBuyUseUp || ((c += a), L && n && (m += n.goodsNum));
            if (U && !S.isSoldOut) {
                k['goodsMap.' + s + '.skuMap.' + o + '.isSoldOut'] = true;
                var T = I.selectSkuName ? '(' + S.selectSkuName + ')' : '';
                h += l.goodsName ? (0, u.f)(l.goodsName + T, 6) + '、' : '';
                v = true;
            }
            if (!U && S.isSoldOut) {
                k['goodsMap.' + s + '.skuMap.' + o + '.isSoldOut'] = false;
            }
            g.push(t);
            y.push(n);
        });
        if (L && m !== n) {
            k.relativesNumberSum = m;
        }
        if (c !== l) {
            k.numberSum = c;
        }
        if (f) {
            k.skuGoodsList = g;
            k.relativesSkuGoodsList = y;
        }
        var S = !g.find((t) => {
            var { goodsId: e, skuId: o } = t;
            return !(0, i.k)(N, e + '.skuMap.' + o + '.isSoldOut') && !N[e].isLimitBuyUseUp;
        });
        if (!e || !S) {
            if (h) {
                var P = h.substring(0, h.length - 1);
                setTimeout(() => {
                    that.__showToast({
                        title: (0, u.f)(P, 40) + '已售罄，继续支付其它商品'
                    });
                }, 0);
            }
            if (I) {
                that.__showToast({
                    title: '部分商品已到达购买上限'
                });
            }
        }
        that.setData(k);
        that.hasNewSoldOutSku = v;
        that.hasNewDeleteSku = f;
        that.hasNewLimitBuyUseUpGoods = I;
        return (0, i.f)();
    }),
    updateOrderAmount: (0, i._)(function (t) {
        if (void 0 === t) {
            t = false;
        }
        var e = false;
        var that = this;
        return (0, i.d)(
            function () {
                if (that.useNewApi) {
                    if (!t) {
                        that.__showLoading({
                            mask: true
                        });
                    }
                    var a = Date.now();
                    return (0, i.f)(that.df().catch(i.e), function (i) {
                        var { supportBuyForRelatives: r, goodsInfoWithSkuVoList: u = [], fmtTotalAmountRes: d, fmtAmountDetail: n } = i || {};
                        if (that.dZ) {
                            that.dZ(r);
                        }
                        that.updateSoldOutStatus(u, t);
                        that.setData(o(o({}, d), n));
                        if (!t) {
                            that.__hideLoading();
                        }
                        that.cR('baseInfoAndAmount', Date.now() - a);
                        e = true;
                    });
                }
            },
            function (o) {
                if (e) {
                    return o;
                }
                if (!t) {
                    that.__showLoading({
                        mask: true
                    });
                }
                var a = Date.now();
                var { isZeroSignUpActivity: r } = that;
                return (0, i.f)(Promise.all(r ? [that.queryBaseInfo().catch(i.e)] : [that.queryBaseInfo().catch(i.e), that.c9().catch(i.e)]), function (e) {
                    var [o, i] = e;
                    var { goodsInfoWithSkuVoList: u = [], orderingSkuGivingGoodsMap: d = {}, supportBuyForRelatives: n } = o || {};
                    if (o) {
                        if (that.dZ) {
                            that.dZ(n);
                        }
                        that.updateSoldOutStatus(u, t);
                        that.de(d);
                    }
                    if (!r) {
                        that.dc((i || {}).result || {});
                    }
                    if (!t) {
                        that.__hideLoading();
                    }
                    that.cR('baseInfoAndAmount', Date.now() - a);
                });
            }
        );
    }),
    de(t) {
        if (void 0 === t) {
            t = {};
        }
        var e = {};
        Object.keys(t).forEach((s) => {
            var a = t[s];
            e[s] = o(
                o({}, a),
                {},
                {
                    fmtMarketPrice: i.N.price(a.marketPrice, 100)
                }
            );
        });
        this.setData({
            orderingSkuGivingGoodsMap: e
        });
    },
    df(t) {
        var { selfAddressInfo: s, activityNo: a, expressType: u, groupBuyParams: d } = this;
        var n = (t || [])
            .map((t) => ({
                goodsId: t.goodsId,
                skuId: t.skuId,
                goodsNumber: t.goodsNum
            }))
            .filter((t) => t.goodsNumber > 0);
        var l = n.length ? n : this.dm();
        var { $scene: p = '' } = getApp();
        if (!l.length) {
            return Promise.reject();
        }
        var c = d || {};
        var m = !!c.gamePlaySn;
        return this.$baseRequest(
            o(
                o({}, g.q),
                {},
                {
                    data: o(
                        o({}, c),
                        {},
                        {
                            gamePlaySn: c.gamePlaySn,
                            goodsId: c.goodsId,
                            sourceScene: p,
                            activityNo: a,
                            expressType: u,
                            addressId: s.addressId,
                            addressSnapshotId: s.addressSnapshotId,
                            goodsSkuList: l,
                            isMultiPersonGroup: m,
                            shareUserNo: this.groupUserNo,
                            paymentInfo: this.getPaymentReqParam()
                        }
                    )
                }
            )
        ).then((t) => {
            var s = (null == t ? void 0 : t.result) || {};
            var { activityItem: a } = s;
            var u = e(s, I);
            var {
                activityNo: d,
                skuGoodsList: n,
                activityInfo: l,
                goodsMap: p,
                amountInfo: c,
                hasLadderPriceGoods: m,
                hasNewLimitBuyUseUpGoods: g,
                isZeroSignUpActivity: y
            } = this.dg(a);
            var { shippingInfo: h, mallPromotionList: v, platformPromotion: f, activityPriceDetail: k } = a || {};
            var L = y
                ? {}
                : this.dh({
                      mallPromotionList: v,
                      platformPromotion: f,
                      activityPriceDetail: k,
                      shippingInfo: h
                  });
            var N = y ? {} : this.formatTotalAmountData(null == k ? void 0 : k.payPrice);
            var S = '';
            var P = 0;
            var U = n.map((t) => {
                var { goodsId: e, skuId: o, goodsNum: s } = t;
                var a = p[e] || {};
                var u = (0, i.k)(p, e + '.skuMap.' + o);
                var { isLimitBuyUseUp: d } = a || {};
                var { isSoldOut: n, quantity: l } = u || {};
                S = (0, r.g)(l, s, a.goodsName, S);
                t.goodsNum = Math.max(Math.min(l, s), 0) || s;
                P += n || d ? 0 : s;
                return a;
            });
            return o(
                {
                    activityNo: d,
                    skuGoodsList: n,
                    activityInfo: l,
                    goodsMap: p,
                    amountInfo: c,
                    hasLadderPriceGoods: m,
                    hasNewLimitBuyUseUpGoods: g,
                    isZeroSignUpActivity: y,
                    fmtTotalAmountRes: N,
                    fmtAmountDetail: L,
                    goodsInfoWithSkuVoList: U,
                    overQuantityText: S,
                    numberSum: P,
                    activityItem: a
                },
                u
            );
        });
    },
    initLoadOcOrderInfo: (0, i._)(function (t) {
        var e;
        var s;
        var a;
        var r;
        var u;
        var n;
        var { updateBuyOneMoreGoods: l = true, skuList: p = [] } = void 0 === t ? {} : t;
        var that = this;
        var { expressType: m } = that;
        return that.buyOneMoreSelected
            ? null === (e = that.dC) || void 0 === e
                ? void 0
                : e.call(that)
            : (0, i.o)(
                  function () {
                      return (0, i.f)(that.df(p), function (t) {
                          var {
                              signUpCustomInfoList: e,
                              payMethodInfo: u,
                              recommendGoodsList: d,
                              activityItem: n,
                              lastUsedExpressType: p,
                              supportBuyForRelatives: g,
                              soldQuantityOverThreshold: y,
                              canCancelAcgOrder: h,
                              acgExpressInfoWithGroup: v,
                              acgCustomerExclusiveInfo: f,
                              promiseList: I,
                              appointmentTime: k,
                              confirmMessage: L,
                              invalidCode: N,
                              activityNo: S,
                              skuGoodsList: P,
                              activityInfo: U,
                              goodsMap: T,
                              amountInfo: b,
                              hasLadderPriceGoods: O,
                              hasNewLimitBuyUseUpGoods: A,
                              overQuantityText: _,
                              isZeroSignUpActivity: C,
                              numberSum: M,
                              fmtTotalAmountRes: D,
                              fmtAmountDetail: G,
                              needIdCard: x
                          } = t || {};
                          var { gameplayInfo: B } = n || {};
                          var { expressList: w, title: q, ownerUserNo: R, followTips: E, subActivityType: Q, displayType: j, isShare: V } = U;
                          var $ = m || p;
                          var F = (w || []).find((t) => t.expressType === $) || (null == w ? void 0 : w[0]);
                          var Z = {};
                          if (Q === i.S.SIGN_UP) {
                              Object.assign(Z, {
                                  'pageDisplayInfo.title': '我要报名'
                              });
                          }
                          return (0, i.f)(
                              that.$setDataAsync(
                                  o(
                                      o(
                                          o(
                                              o(
                                                  o(
                                                      {
                                                          inited: true,
                                                          activityNo: S,
                                                          activityInfo: U,
                                                          amountInfo: b,
                                                          skuGoodsList: P,
                                                          goodsMap: T,
                                                          numberSum: M,
                                                          title: q,
                                                          isShare: V,
                                                          followTips: E,
                                                          expressList: w,
                                                          expressType: m || (null == F ? void 0 : F.expressType),
                                                          subActivityType: Q,
                                                          hasLadderPriceGoods: O,
                                                          displayType: j,
                                                          isZeroSignUpActivity: C,
                                                          supportBuyForRelatives: g || false,
                                                          ownerUserNo: R,
                                                          soldQuantityOverThreshold: y,
                                                          gameplayInfo: B,
                                                          canCancelAcgOrder: h,
                                                          acgExpressInfoWithGroup: v,
                                                          acgGroupNickname: (null == f ? void 0 : f.exclusiveNickName) || '',
                                                          promiseList: I,
                                                          showLocalLifeTips: Q === i.S.LOCAL_LIFE && 1 === (null == k ? void 0 : k.validityType)
                                                      },
                                                      D
                                                  ),
                                                  G
                                              ),
                                              l ? (null === (s = that.dz) || void 0 === s ? void 0 : s.call(that, d)) : {}
                                          ),
                                          Z
                                      ),
                                      {},
                                      {
                                          needIdCard: x
                                      }
                                  )
                              ),
                              function () {
                                  if (!that.isShare && that.dt()) {
                                      (0, i.g2)();
                                  }
                                  that.hasInitOrder || ((that.hasInitOrder = true), m !== (null == F ? void 0 : F.expressType) && that.c3(F), that.du(e));
                                  null === (a = that.bP) || void 0 === a || a.call(that, null == u ? void 0 : u.payMethodList);
                                  null === (r = that.dN) || void 0 === r || r.call(that);
                                  that.overQuantityText = _;
                                  that.hasNewLimitBuyUseUpGoods = A;
                                  if (L) {
                                      that.$hideLoading();
                                      that.$showToast({
                                          title: L
                                      });
                                      if (N) {
                                          return Promise.reject({
                                              ban: 4701 !== N
                                          });
                                      }
                                  } else if (!P.find((t) => !that.isSkuDisable(t))) {
                                      var t = [that.overQuantityText ? '售罄' : '', that.hasNewLimitBuyUseUpGoods ? '到达购买上限' : ''].filter((t) => !!t).join('或');
                                      that.$hideLoading();
                                      that.$showToast({
                                          title: '商品已经' + (t || '售罄') + '，快去看看别的商品吧'
                                      });
                                      return Promise.reject({
                                          ban: true
                                      });
                                  }
                              }
                          );
                      });
                  },
                  function (t) {
                      var e = o(o(o({}, that.formatTotalAmountData()), that.dh()), null === (u = that.dB) || void 0 === u ? void 0 : u.call(that));
                      that.setData(e);
                      null === (n = that.clearSkuSelect) || void 0 === n || n.call(that);
                      return (0, i.d)(
                          function () {
                              if ((null == t ? void 0 : t.ban) || 2000000 === (null == t ? void 0 : t.errorCode)) {
                                  return (0, i.f)((0, i.cP)(1500), function () {
                                      that.isLiveRoomOrder ? (0, d.b)(false) : that.back();
                                  });
                              }
                          },
                          function () {
                              return Promise.reject(t);
                          }
                      );
                  }
              );
    }),
    dg(t) {
        var {
            activityNo: e,
            skuGoodsList: o,
            activityInfo: i,
            goodsMap: s,
            amountInfo: a,
            hasLadderPriceGoods: u,
            hasNewLimitBuyUseUpGoods: d,
            isZeroSignUpActivity: n
        } = (0, r.b)(t);
        return {
            activityNo: e,
            skuGoodsList: o,
            activityInfo: i,
            goodsMap: s,
            amountInfo: a,
            hasLadderPriceGoods: u,
            hasNewLimitBuyUseUpGoods: d,
            isZeroSignUpActivity: n
        };
    },
    dh(t) {
        var { mallPromotionList: e = [], platformPromotion: s, activityPriceDetail: a, shippingInfo: u } = void 0 === t ? {} : t;
        var { expressType: d } = this;
        var n = [];
        if (d === i.bE.logistics && (null == u ? void 0 : u.shippingPrice)) {
            n.push({
                displayName: '运费',
                shipAmountDesc: (null == u ? void 0 : u.shipAmountDesc) || '',
                priceYuan: i.N.price((null == u ? void 0 : u.shippingPrice) || 0, 100)
            });
        }
        if (d === i.bE.local && (null == u ? void 0 : u.servicePrice)) {
            n.push({
                displayName: '同城配送运费',
                priceYuan: i.N.price((null == u ? void 0 : u.servicePrice) || 0, 100)
            });
        }
        return o(
            o(
                {},
                (0, r.c)({
                    mallPromotionList: e,
                    platformPromotion: s,
                    activityPriceDetail: a
                })
            ),
            {},
            {
                shippingFeeList: n,
                intraCityDeliveryCostDesc: (null == u ? void 0 : u.intraCityDeliveryCostDesc) || ''
            }
        );
    },
    formatTotalAmountData: (t) =>
        t && t > 0
            ? {
                  useOrderAmountVO: true,
                  orderAmountVO: {
                      orderAmountYuan: i.N.price(t, 100),
                      orderAmount: t
                  }
              }
            : {
                  useOrderAmountVO: false,
                  orderAmountVO: {
                      orderAmountYuan: 0,
                      orderAmount: 0
                  }
              }
};
exports.a = o(o({}, L), N);
exports.g = (0, i.b$)(
    o(
        o({}, L),
        {},
        {
            m: N
        }
    )
);
