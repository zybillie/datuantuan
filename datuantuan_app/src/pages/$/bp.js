Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.q = exports.o = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var r = require('./fr.js');
var a = require('./k0.js');
var i = require('./a8.js');
var s = require('./lq.js');
var o = require('./bs.js');
var n = require('./lu.js');
var l = require('./lt.js');
var c = require('./bo.js');
var d = require('./lp.js');
var u = require('./li.js');
var h = 'OC_DEFAULT_SHARE';
var g = {
    data: {
        buyerMemo: '',
        groupBuyParams: null,
        followTips: '',
        $gray: {
            kttPay: true,
            returnQuantityLimit: 100,
            quantityThreshold: 200
        },
        hasLadderPriceGoods: false,
        firstLadderPriceGoods: null,
        displayType: t.bG.normal,
        activityNo: '',
        canCancelAcgOrder: false,
        acgExpressInfoWithGroup: {}
    },
    isLiveRoomOrder: false,
    groupUserNo: '',
    orderShareTicket: ''
};
var v = {
    init() {},
    initData: (0, t._)(function () {
        var e;
        var r;
        var a = false;
        var that = this;
        that.cP('initLoading');
        var { useNewApi: o } = that;
        return (0, t.d)(
            function () {
                return o
                    ? (that.$showLoading({
                          title: '加载中',
                          mask: true,
                          delay: 500
                      }),
                      (0, t.f)(that.loadSkus().catch(t.e), function () {
                          null === (e = that.initPaySecurityNotice) || void 0 === e || e.call(that);
                          that.dR();
                          that.$hideLoading();
                      }))
                    : (that.__showLoading({
                          title: '加载中',
                          delay: 1000,
                          mask: true
                      }),
                      (0, t.f)(
                          Promise.all([
                              that.loadSkus().catch(t.e),
                              that.initAddress().catch(t.e),
                              null === (r = that.initPaySecurityNotice) || void 0 === r ? void 0 : r.call(that)
                          ]),
                          function (e) {
                              var [r] = e;
                              if (!r) {
                                  that.__hideLoading();
                                  return void (a = true);
                              }
                              var { result: o = {}, skus: n = [] } = r;
                              return (0, t.f)(that.initCollectionActivity(o, n), function (e) {
                                  that.__hideLoading();
                                  that.cP('initLoading');
                                  if (e) {
                                      that.dT();
                                      return (0, t.f)(that.c8(), function () {
                                          0 !== that.skuGoodsList.length || that.isMultiSku
                                              ? that.overQuantityText
                                                  ? that.__showToast({
                                                        title: (0, i.f)(that.overQuantityText, 45)
                                                    })
                                                  : that.hasNewLimitBuyUseUpGoods &&
                                                    that.__showToast({
                                                        title: '部分商品已到达购买上限'
                                                    })
                                              : that.__showToast({
                                                    title: '商品已经下架啦，快去看看别的商品吧'
                                                });
                                      });
                                  }
                                  a = true;
                              });
                          }
                      ));
            },
            function (e) {
                if (a) {
                    return e;
                }
                that.cQ();
                that.overQuantityText = '';
                that.hasNewLimitBuyUseUpGoods = false;
                that.getMallInfo();
            }
        );
    }),
    destroy() {
        var e;
        this.__hideLoading();
        if (null === (e = this.orderInfo) || void 0 === e ? void 0 : e.parentOrderSn) {
            t.J.trigger('checkoutDestroy');
        }
        t.J.cancel('acceptSkus');
        t.J.cancel(126);
        t.J.cancel(149);
        t.J.cancel(293);
        this.cT();
        this.__uploadToastLog();
    },
    dR() {
        var r;
        var { skuGoodsList: a, goodsMap: i, activityNo: s, thumbnailUrl: o, subActivityType: n } = this;
        null === (r = this.$currentPage) ||
            void 0 === r ||
            r.$prepareShare(
                {
                    card: {
                        imageUrl: o,
                        title: (0, t.k)(i, '[' + (a[0] || {}).goodsId + '].goodsName') || '',
                        path: t.L.activity,
                        params: {
                            collection_activity_no: s
                        },
                        subActivityType: n
                    }
                },
                h
            );
        var l = (a || []).find((e) => {
            var t;
            return null === (t = i[e.goodsId]) || void 0 === t ? void 0 : t.hasTierPrice;
        });
        if (l) {
            this.setData({
                firstLadderPriceGoods: e(e({}, i[l.goodsId]), i[l.goodsId].skuMap[l.skuId])
            });
            if (this.$currentPage) {
                this.$currentPage.$prepareShare(
                    {
                        cardMsgFromServer: {
                            shareScene: 8,
                            collectionActivityNo: s,
                            goodsId: l.goodsId,
                            path: t.L.activity,
                            params: {
                                goods_id: l.goodsId,
                                collection_activity_no: s
                            }
                        }
                    },
                    h
                );
            }
        }
    },
    dS(e) {
        var { value: r } = (0, t.g)(e);
        this.setData({
            buyerMemo: r
        });
    },
    loadShareImageUrl(r, a) {
        var i;
        var { hasLadderPriceGoods: s, firstLadderPriceGoods: o } = this;
        var n = {};
        if (s && o) {
            n.goods_id = o.goodsId;
        }
        return null === (i = this.$currentPage) || void 0 === i
            ? void 0
            : i
                  .$prepareShare(
                      {
                          cardMsgFromServer: {
                              shareScene: a ? 4 : 1,
                              collectionActivityNo: r,
                              parentOrderSn: a,
                              path: t.L.activity,
                              params: e(
                                  e(
                                      {
                                          paramsFromServer: ['gamePlaySn', 'ticket']
                                      },
                                      n
                                  ),
                                  {},
                                  {
                                      collection_activity_no: r,
                                      parentOrderSn: a
                                  }
                              )
                          }
                      },
                      h
                  )
                  .then((e) => {
                      var r;
                      var { nextMessage: a } = e;
                      var i = a.params.gamePlaySn;
                      var s = (0, t.k)(this, '$currentPage.data.$shareInfoMessageMap') || {};
                      if (s[h]) {
                          delete s[h].params.paramsFromServer;
                          delete s[h].params.gamePlaySn;
                          var o = a.params.ticket;
                          s[h].params.checkoutTicket = o;
                          if (i) {
                              s[h].params.share_mission_sn = i;
                          }
                          null === (r = this.$currentPage) ||
                              void 0 === r ||
                              r.setData({
                                  $shareInfoMessageMap: s
                              });
                          this.orderShareTicket = o;
                      }
                  });
    },
    getShareInfo(r, i) {
        var s;
        var o;
        var n;
        var l;
        if (void 0 === i) {
            i = false;
        }
        var { paySuccessVisible: c, cmShareData: d, isMallOrder: g, shopName: v, displayType: _, activityNo: p } = this;
        if (i && !c) {
            return null;
        }
        var y = r && 'button' === r.from && c;
        if (y) {
            this.$click({
                page_el_sn: a.g.call(this, 'orderSuccessDialogShareEle'),
                extParams: {
                    activity_no: p
                }
            });
        }
        var f = (0, t.k)(this, '$currentPage.pageProperties.page_sn') + '_paysuccess_card';
        var m = {
            position: r && 'button' === r.from ? 'checkout_button' : 'checkout_menu',
            logExtParams: {
                is_from_pay_success_pop: y
            }
        };
        var P = (0, t.k)(this.$currentPage || {}, 'data.$shareInfoMessageMap.' + h + '.title');
        (0, t.c5)(m, 'logExtParams.share_text', P);
        if (g) {
            P = (0, t.k)(this.$currentPage || {}, 'data.$shareInfoMessageMap.' + t.gn.mall + '.title');
            (0, t.c5)(m, 'logExtParams.share_text', P);
            return null === (s = this.$currentPage) || void 0 === s
                ? void 0
                : s.$share(
                      e(
                          e({}, m),
                          {},
                          {
                              type: t.gn.mall,
                              extUrlParams: {
                                  _x_ref_share_src: f
                              },
                              defaultShareInfo: (0, t.j9)({
                                  shopName: v,
                                  collectionActivityNo: p
                              })
                          }
                      )
                  );
        }
        if (_ === t.bG.pointMall) {
            P = (0, t.k)(this.$currentPage || {}, 'data.$shareInfoMessageMap.33.title');
            (0, t.c5)(m, 'logExtParams.share_text', P);
            return null === (o = this.$currentPage) || void 0 === o
                ? void 0
                : o.$share(
                      e(
                          e({}, m),
                          {},
                          {
                              type: 33,
                              extUrlParams: {
                                  _x_ref_share_src: f
                              },
                              defaultShareInfo: (0, u.g)({
                                  collectionActivityNo: p
                              })
                          }
                      )
                  );
        }
        if (_ === t.bG.localLifeServer) {
            P = (0, t.k)(this.$currentPage || {}, 'data.$shareInfoMessageMap.95.title');
            (0, t.c5)(m, 'logExtParams.share_text', P);
            return null === (n = this.$currentPage) || void 0 === n
                ? void 0
                : n.$share(
                      e(
                          e({}, m),
                          {},
                          {
                              type: 95,
                              extUrlParams: {
                                  _x_ref_share_src: f
                              },
                              defaultShareInfo: t.gx
                          }
                      )
                  );
        }
        (0, t.c5)(m, 'logExtParams.share_text', P);
        var k =
            (null === (l = this.$currentPage) || void 0 === l
                ? void 0
                : l.$share(
                      e(
                          e({}, m),
                          {},
                          {
                              type: h,
                              extUrlParams: {
                                  _x_ref_share_src: f
                              }
                          }
                      )
                  )) || {};
        if (d && d.title) {
            k.title = d.title;
        }
        return k;
    },
    back() {},
    dT: (0, t._)(function () {
        var e;
        var r;
        var that = this;
        var { activityNo: i, skuGoodsList: s, goodsMap: o } = that;
        return (0, t.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_group/group_query/order_page_group_tag_info',
                    $c: true,
                    $e: true,
                    data: {
                        activity_no: i
                    }
                })
                .catch(t.e),
            function (t) {
                var { closeTag: i, orderPersonGroupTag: n, nhourDeliveryTag: l } = (null == t ? void 0 : t.result) || {};
                var { goodsId: c, skuId: d } = s[0] || {};
                var u =
                    1 === (null == s ? void 0 : s.length)
                        ? (null === (r = null === (e = o[c]) || void 0 === e ? void 0 : e.skuMap[d]) || void 0 === r ? void 0 : r.quantity) || 0
                        : null;
                that.setData({
                    payBtnLabelTag: {
                        closeTag: i,
                        orderPersonGroupTag: n,
                        nhourDeliveryTag: l,
                        oneSkuQuantity: u
                    }
                });
            }
        );
    })
};
exports.o = e(
    e(
        e(
            {
                mixins: [s.r, o.c, l.w, n.g, d.r]
            },
            g
        ),
        v
    ),
    {},
    {
        init() {
            var e;
            this.cO('oc_page');
            this.initQuery();
            this.cV();
            null === (e = this.c1) || void 0 === e || e.call(this);
            this.loadDefaultMentionAddress();
            this.initData();
        },
        initQuery() {
            var { is_from_live: e, collection_activity_no: t, _x_group_user_no: a, lw_order_chance: i, lw_wheel_style: s, _x_rec_universal_src: o } = this.$query;
            this.isLiveRoomOrder = !!e;
            this.groupUserNo = a || '';
            this.recUniversalSrc = o || '';
            this.setData({
                activityNo: t || '',
                wheelStyle: parseInt(s) || r.W.wheel
            });
            this.di(i);
            this.orderInfo = {};
        },
        back() {
            (0, t.dy)();
        }
    }
);
exports.q = (0, t.b$)(
    e(
        e(
            {
                b: [s.a, o.a, l.a, n.a, c.b, d.a]
            },
            g
        ),
        {},
        {
            m: e(
                e({}, v),
                {},
                {
                    init() {
                        var e;
                        this.cO('oc_panel');
                        this.initProps();
                        this.cV();
                        null === (e = this.c1) || void 0 === e || e.call(this);
                        this.loadDefaultMentionAddress();
                        this.initData();
                    },
                    initProps() {
                        var { lwOrderChance: e } = this;
                        var { _x_rec_universal_src: t } = (this.$currentPage || {}).$query || {};
                        var { _x_group_user_no: r } = this.k();
                        this.isLiveRoomOrder = false;
                        this.groupUserNo = r || '';
                        this.recUniversalSrc = t || '';
                        this.di(e);
                        this.orderInfo = {};
                    },
                    afterForwardNextPage() {
                        var e;
                        null === (e = this.handleClose) || void 0 === e || e.call(this);
                    },
                    back() {
                        var e;
                        null === (e = this.handleClose) || void 0 === e || e.call(this);
                    }
                }
            )
        }
    )
);
