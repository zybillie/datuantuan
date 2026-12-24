Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.b = void 0;
var e = require('../../@babel/runtime/a');
var t = require('../../@babel/runtime/w');
var o = require('../../c');
var i = require('./iy.js');
var r = require('./is.js');
var a = require('./ff.js');
var n = require('./k0.js');
var d = require('./k3.js');
exports.b = (0, o.b$)({
    data: {
        buyOneMoreSkuList: [],
        buyOneMoreSkuInfo: null,
        buyOneMoreActivityInfo: null,
        buyOneMoreSelected: false,
        multiActivityPaySuccessPop: {
            show: false,
            activityList: []
        },
        scrollIntoId: '',
        showBuyOneMoreTip: false
    },
    m: {
        dz(e, t) {
            var o;
            var i;
            var r;
            var a;
            var d;
            var s;
            var l;
            var u;
            var v;
            if (void 0 === t) {
                t = false;
            }
            var c = null == e ? void 0 : e[0];
            if (null === (i = null === (o = null == c ? void 0 : c.goodsList) || void 0 === o ? void 0 : o[0]) || void 0 === i ? void 0 : i.skuId) {
                var y = n.g.call(this, 'BUY_ONE_MORE_SERVER_RESPONSE');
                if (y) {
                    this.$impr({
                        page_el_sn: y,
                        extParams: {
                            is_render: !this.buyOneMoreSelected || !!t,
                            activity_no: null === (r = null == c ? void 0 : c.activityInfo) || void 0 === r ? void 0 : r.activityNo,
                            goods_id: null === (d = null === (a = null == c ? void 0 : c.goodsList) || void 0 === a ? void 0 : a[0]) || void 0 === d ? void 0 : d.goodsId,
                            sku_id: null === (l = null === (s = null == c ? void 0 : c.goodsList) || void 0 === s ? void 0 : s[0]) || void 0 === l ? void 0 : l.skuId
                        }
                    });
                }
            }
            if (this.buyOneMoreSelected && !t) {
                return {};
            }
            if (!(null === (v = null === (u = null == c ? void 0 : c.goodsList) || void 0 === u ? void 0 : u[0]) || void 0 === v ? void 0 : v.skuId)) {
                return {
                    buyOneMoreSkuList: [],
                    buyOneMoreSkuInfo: null,
                    buyOneMoreActivityInfo: null,
                    buyOneMoreSelected: false
                };
            }
            var I = (e || [])
                .filter((e) => {
                    var t;
                    var o;
                    return null === (o = null === (t = null == e ? void 0 : e.goodsList) || void 0 === t ? void 0 : t[0]) || void 0 === o ? void 0 : o.skuId;
                })
                .map((e) => {
                    var { goodsList: t, activityInfo: o } = e;
                    var i = null == t ? void 0 : t[0];
                    return {
                        skuInfo: {
                            activityNo: null == o ? void 0 : o.activityNo,
                            goodsId: null == i ? void 0 : i.goodsId,
                            skuId: null == i ? void 0 : i.skuId,
                            goodsNum: 1
                        },
                        activityInfo: this.dA(e)
                    };
                });
            return {
                buyOneMoreSkuList: I,
                buyOneMoreSkuInfo: I[0].skuInfo,
                buyOneMoreActivityInfo: I[0].activityInfo,
                buyOneMoreSelected: false
            };
        },
        dA(i) {
            var r;
            var a;
            var { activityInfo: n, goodsList: s = [], platformPromotion: l, mallPromotionList: u, activityPriceDetail: v } = i;
            var c = null == s ? void 0 : s[0];
            var { activityNo: y = '', ownerAvatar: I = '', ownerNickName: h = '', isShare: m = false, title: f = '' } = n || {};
            var { goodsId: p = '', skuId: b = '', goodsName: O = '', price: S = 0 } = c || {};
            var M = (null == c ? void 0 : c.thumbUrl) || (0, o.ed)();
            var k =
                null === (a = null === (r = this.buyOneMoreSkuList.find((e) => e.skuInfo.skuId === b)) || void 0 === r ? void 0 : r.activityInfo) || void 0 === a
                    ? void 0
                    : a.buyPercent;
            return t(
                t(
                    {
                        activityNo: y,
                        title: f,
                        isShare: m,
                        ownerAvatar: I,
                        ownerNickName: h,
                        thumbnailUrl: M,
                        goodsMap: e({}, p, {
                            goodsId: p,
                            goodsName: O,
                            skuMap: e({}, b, {
                                skuId: b,
                                skuPrice: S,
                                fmtSkuPrice: o.N.price(S, 100),
                                selectSkuName: (null == c ? void 0 : c.specifications) || '',
                                thumbnailUrl: M
                            })
                        })
                    },
                    (0, d.c)({
                        mallPromotionList: u,
                        platformPromotion: l,
                        activityPriceDetail: v
                    })
                ),
                {},
                {
                    buyPercent: k || Math.ceil(40 * Math.random()) + 30
                }
            );
        },
        dB(e) {
            if (!this.buyOneMoreActivityInfo) {
                return {};
            }
            var { mallPromotionList: t, platformPromotion: o, activityPriceDetail: i } = e || {};
            var r = (0, d.c)({
                mallPromotionList: t,
                platformPromotion: o,
                activityPriceDetail: i
            });
            return Object.keys(r).reduce((e, t) => ((e['buyOneMoreActivityInfo.' + t] = r[t]), e), {});
        },
        dC: (0, o._)(function () {
            var r;
            var a;
            var that = this;
            var { selfAddressInfo: d, activityNo: s, expressType: l, buyOneMoreSkuInfo: u } = that;
            var { $scene: v = '' } = getApp();
            var c = [
                {
                    activityNo: s,
                    expressType: l,
                    addressId: null == d ? void 0 : d.addressId,
                    addressSnapshotId: null == d ? void 0 : d.addressSnapshotId,
                    goodsSkuList: that.dm()
                },
                {
                    activityNo: null == u ? void 0 : u.activityNo,
                    expressType: l,
                    addressId: null == d ? void 0 : d.addressId,
                    addressSnapshotId: null == d ? void 0 : d.addressSnapshotId,
                    goodsSkuList: [
                        {
                            goodsId: null == u ? void 0 : u.goodsId,
                            skuId: null == u ? void 0 : u.skuId,
                            goodsNumber: null == u ? void 0 : u.goodsNum
                        }
                    ]
                }
            ];
            return (0, o.o)(
                function () {
                    return (0, o.a8)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, i.q),
                                    {},
                                    {
                                        data: {
                                            activityGoodsList: c,
                                            sourceScene: v
                                        }
                                    }
                                )
                            )
                            .then(
                                (0, o._)(function (i) {
                                    var r;
                                    var { confirmMessage: a = '', activityItemList: d, priceDetail: l, payDialogType: v, needIdCard: c } = (null == i ? void 0 : i.result) || {};
                                    var y =
                                        null == d
                                            ? void 0
                                            : d.find((e) => {
                                                  var t;
                                                  return (null === (t = null == e ? void 0 : e.activityInfo) || void 0 === t ? void 0 : t.activityNo) === s;
                                              });
                                    var I =
                                        null == d
                                            ? void 0
                                            : d.find((e) => {
                                                  var t;
                                                  return (
                                                      (null === (t = null == e ? void 0 : e.activityInfo) || void 0 === t ? void 0 : t.activityNo) ===
                                                      (null == u ? void 0 : u.activityNo)
                                                  );
                                              });
                                    if (!y) {
                                        that.__showToast({
                                            title: '商品不可购买，请重新下单'
                                        });
                                        return Promise.reject({
                                            ban: true
                                        });
                                    }
                                    var { activityInfo: h } = that.dg(y);
                                    var m = that.formatTotalAmountData(null == l ? void 0 : l.payPrice);
                                    var f = that.dh(y);
                                    var p = {};
                                    if (I) {
                                        if (a) {
                                            that.__showToast({
                                                title: a
                                            });
                                        }
                                        var b = that.buyOneMoreSkuList.findIndex((e) => {
                                            var t;
                                            var { skuInfo: o } = e;
                                            return o.skuId === (null === (t = that.buyOneMoreSkuInfo) || void 0 === t ? void 0 : t.skuId);
                                        });
                                        var O = that.dA(I);
                                        Object.assign(p, e(e({}, 'buyOneMoreSkuList[' + b + '].activityInfo', O), 'buyOneMoreActivityInfo', O));
                                    } else {
                                        that.__showToast({
                                            title: a ? '您选择的商品库存不足，已为您刷新，请重新操作支付' : '您选择的再带一件商品库存不足，已为您刷新，请重新操作支付'
                                        });
                                        Object.assign(p, that.dz(void 0, true));
                                    }
                                    return (0, o.f)(
                                        that.$setDataAsync(
                                            t(
                                                t(
                                                    t(
                                                        t(
                                                            t({}, h),
                                                            {},
                                                            {
                                                                payDialogType: v
                                                            },
                                                            m
                                                        ),
                                                        f
                                                    ),
                                                    p
                                                ),
                                                {},
                                                {
                                                    needIdCard: c
                                                }
                                            )
                                        ),
                                        function () {
                                            null === (r = that.refreshSkuSelector) || void 0 === r || r.call(that);
                                        }
                                    );
                                })
                            )
                    );
                },
                function (e) {
                    that.$errorV2({
                        name: 'queryMultiOcInfo_or_format_fail_multiSkuPanel',
                        error: e,
                        errorCode: 17728001
                    });
                    that.setData(
                        t(
                            t(
                                t({}, null === (r = that.formatTotalAmountData) || void 0 === r ? void 0 : r.call(that)),
                                null === (a = that.dh) || void 0 === a ? void 0 : a.call(that)
                            ),
                            that.dB()
                        )
                    );
                    return (0, o.d)(
                        function () {
                            if ((null == e ? void 0 : e.ban) || 2000000 === (null == e ? void 0 : e.errorCode)) {
                                return (0, o.f)((0, o.cP)(1500), function () {
                                    that.back();
                                });
                            }
                        },
                        function () {
                            return Promise.reject(e);
                        }
                    );
                }
            );
        }),
        dD: (0, o._)(function () {
            var that = this;
            var { buyOneMoreSelected: i } = that;
            that.setData(
                t(
                    {
                        buyOneMoreSelected: !i
                    },
                    that.dB()
                )
            );
            return (0, o.a8)(
                that
                    .__executeWithLoading(
                        {
                            delay: 500,
                            mask: true
                        },
                        () => {
                            var t;
                            return null === (t = that.initLoadOcOrderInfo) || void 0 === t
                                ? void 0
                                : t.call(that, {
                                      updateBuyOneMoreGoods: false
                                  });
                        }
                    )
                    .catch(o.e)
            );
        }),
        dE() {
            var { buyOneMoreSkuList: e, buyOneMoreSkuInfo: t, buyOneMoreSelected: o } = this;
            var i =
                (e.findIndex((e) => {
                    var { skuInfo: o } = e;
                    return o.skuId === (null == t ? void 0 : t.skuId);
                }) +
                    1) %
                e.length;
            this.setData({
                buyOneMoreSkuIdx: i,
                buyOneMoreSkuInfo: e[i].skuInfo,
                buyOneMoreActivityInfo: e[i].activityInfo
            });
            if (o) {
                this.dD();
            }
        },
        dF(e) {
            var i = this.dG();
            var { $scene: a = '' } = getApp();
            return this.$baseRequest(
                t(
                    t({}, r.m),
                    {},
                    {
                        data: t(
                            {
                                parentSourceBizSn: e,
                                sourceScene: a,
                                pageSn: (0, o.k)(this.$currentPage, 'pageProperties.page_sn') || '',
                                ocMktTrSc: this.recUniversalSrc,
                                payType: this.getPayType(),
                                appBaseInfo: (0, o.ke)()
                            },
                            i
                        )
                    }
                )
            );
        },
        dG() {
            if (!this.buyOneMoreSelected) {
                return {};
            }
            var { latestReferShareUserNo: e = '' } = getApp();
            var {
                expressType: i,
                buyerMemo: r = '',
                intraCityCostInfo: n,
                collectionSiteNo: d,
                mallPromotionList: s,
                platformPromotion: l,
                showAddressSelector: u,
                selfAddressInfo: v,
                activityNo: c,
                buyOneMoreSkuInfo: y,
                buyOneMoreActivityInfo: I,
                realNameCardInfo: h
            } = this;
            var m = t(
                t(
                    {
                        expressType: i
                    },
                    i === o.bE.logistics || u
                        ? {
                              addressId: v.addressId || 0,
                              addressSnapshotId: v.addressSnapshotId || 0,
                              city: v.city,
                              district: v.district,
                              province: v.province
                          }
                        : {
                              addressId: 0,
                              addressSnapshotId: 0,
                              city: null,
                              district: null,
                              province: null
                          }
                ),
                {},
                {
                    customList: [],
                    gamePlaySn: null,
                    shareUserNo: e
                }
            );
            return {
                activityCreateOrderList: [
                    t(
                        t({}, m),
                        {},
                        {
                            activityNo: c,
                            orderGoodsList: this.dm(),
                            intraCityTemplateId: (0, o.k)(n || {}, 'intraCityTemplateId') || '',
                            siteNo: i === o.bE.mention && d ? d : '',
                            mallPromotionList: s,
                            platformPromotion: l,
                            buyerMemo: r,
                            srcShareUserNo: this.groupUserNo || '',
                            sourceType: a.O.MULTI_SKU
                        }
                    ),
                    t(
                        t({}, m),
                        {},
                        {
                            activityNo: null == y ? void 0 : y.activityNo,
                            orderGoodsList: [
                                {
                                    goodsId: null == y ? void 0 : y.goodsId,
                                    skuId: null == y ? void 0 : y.skuId,
                                    goodsNumber: null == y ? void 0 : y.goodsNum
                                }
                            ],
                            mallPromotionList: null == I ? void 0 : I.mallPromotionList,
                            platformPromotion: null == I ? void 0 : I.platformPromotion,
                            buyerMemo: '',
                            srcShareUserNo: null,
                            sourceType: a.O.MULTI_SKU_BUY_ONE_MORE
                        }
                    )
                ],
                idCardSnapshotId: (null == h ? void 0 : h.cardSnapshotId) || ''
            };
        },
        dH: (0, o._)(function () {
            var t;
            var i;
            var that = this;
            var { isShare: a, buyOneMoreActivityInfo: n } = that;
            var d = e(e({}, that.activityNo, a), (null === (t = that.buyOneMoreSkuInfo) || void 0 === t ? void 0 : t.activityNo) || '', null == n ? void 0 : n.isShare);
            var s = ((null === (i = that.orderInfo) || void 0 === i ? void 0 : i.activityOrderList) || []).filter((e) => d[e.activityNo]);
            return (0, o.D)(function () {
                if (s.length > 0) {
                    that.__showLoading({
                        title: '处理中',
                        mask: true
                    });
                    return (0, o.f)(
                        Promise.all(
                            s.map((e) => {
                                var t;
                                var o;
                                var { activityNo: i, parentOrderSn: a } = e;
                                return i === (null === (t = that.buyOneMoreSkuInfo) || void 0 === t ? void 0 : t.activityNo)
                                    ? (that.dK(), that.dL(a))
                                    : null === (o = that.loadShareImageUrl) || void 0 === o
                                    ? void 0
                                    : o.call(that, i, a);
                            })
                        ),
                        function () {
                            that.__hideLoading();
                            that.dI(s);
                        }
                    );
                }
                that.forwardOrderListToC();
            });
        }),
        dI(e) {
            if (void 0 === e) {
                e = [];
            }
            this.setData({
                multiActivityPaySuccessPop: {
                    show: true,
                    activityList: e
                }
            });
        },
        dJ() {
            this.setData({
                multiActivityPaySuccessPop: {
                    show: false,
                    activityList: []
                }
            });
        },
        dK() {
            var e;
            var { activityNo: t, goodsId: i, skuId: r } = this.buyOneMoreSkuInfo || {};
            var { thumbnailUrl: a = '', goodsMap: n = {} } = this.buyOneMoreActivityInfo || {};
            var { goodsName: d = '' } = n[i] || {};
            if (r) {
                null === (e = this.$currentPage) ||
                    void 0 === e ||
                    e.$prepareShare(
                        {
                            card: {
                                imageUrl: a,
                                title: d,
                                path: o.L.activity,
                                params: {
                                    collection_activity_no: t
                                }
                            }
                        },
                        t
                    );
            }
        },
        dL(t) {
            var i;
            var { activityNo: r } = this.buyOneMoreSkuInfo || {};
            if (r) {
                var a = r;
                return null === (i = this.$currentPage) || void 0 === i
                    ? void 0
                    : i
                          .$prepareShare(
                              {
                                  cardMsgFromServer: {
                                      shareScene: t ? 4 : 1,
                                      collectionActivityNo: r,
                                      parentOrderSn: t,
                                      path: o.L.activity,
                                      params: {
                                          paramsFromServer: ['gamePlaySn', 'ticket'],
                                          collection_activity_no: r,
                                          parentOrderSn: t
                                      }
                                  }
                              },
                              a
                          )
                          .then((t) => {
                              var { nextMessage: i } = t;
                              var r = i.params.gamePlaySn;
                              var n = (0, o.k)(this, '$currentPage.data.$shareInfoMessageMap.' + a);
                              if (n) {
                                  delete n.params.paramsFromServer;
                                  delete n.params.gamePlaySn;
                                  n.params.checkoutTicket = i.params.ticket;
                                  if (r) {
                                      n.params.share_mission_sn = r;
                                  }
                                  this.setData(e({}, '$shareInfoMessageMap.' + a, n));
                              }
                          });
            }
        },
        forwardOrderListToC() {
            var e;
            var { parentOrderSnList: t = [] } = this.orderInfo || {};
            this.dJ();
            if (t.length) {
                (0, o.dz)({
                    url: o.L.complexOrderList,
                    params: {
                        page_type: 'c'
                    }
                });
                null === (e = this.afterForwardNextPage) || void 0 === e || e.call(this);
            }
        },
        dM() {
            if (this.buyOneMoreObserver) {
                this.buyOneMoreObserver.disconnect();
                this.buyOneMoreObserver = null;
            }
        },
        dN() {
            var e;
            this.dM();
            if (null === (e = this.buyOneMoreSkuInfo) || void 0 === e ? void 0 : e.skuId) {
                this.buyOneMoreCardVisible = false;
                this.buyOneMoreObserver = this.createIntersectionObserver({});
                this.buyOneMoreObserver
                    .relativeTo('#multiSkuCheckoutScrollView', {
                        bottom: -(0, o.I)(78)
                    })
                    .observe('#buyOneMoreGoodsCard', (e) => {
                        this.buyOneMoreCardVisible = (null == e ? void 0 : e.intersectionRatio) > 0;
                        var t = !this.buyOneMoreCardVisible;
                        if (t !== this.showBuyOneMoreTip) {
                            this.setData({
                                showBuyOneMoreTip: t
                            });
                        }
                    });
                setTimeout(() => {
                    var e = !this.buyOneMoreCardVisible;
                    if (e !== this.showBuyOneMoreTip) {
                        this.setData({
                            showBuyOneMoreTip: e
                        });
                    }
                }, 500);
            }
        },
        dO() {
            var e = n.g.call(this, 'BUY_ONE_MORE_GUIDE_BTN');
            if (e) {
                this.$click({
                    page_el_sn: e
                });
            }
            this.setData({
                scrollIntoId: 'buyOneMoreGoodsCard'
            });
        }
    }
});
