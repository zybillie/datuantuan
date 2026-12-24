<template>
    <view>
        <r style="display: contents">
            <el usePlace title="帮卖分销设置"></el>
            <v class="a6o">
                <v class="lj">
                    <v class="t">帮卖分销</v>
                    <v class="a_-">开启后，可设置店铺商品为可帮卖商品、设置佣金，让更多人帮你卖货；也可帮卖他人的商品，丰富货品，赚取佣金。</v>
                </v>
                <switch disabled @change="handleDistributionChange" @tap="NZ" :checked="distributionOn" class="deu" color="#07C160" type="switch"></switch>
            </v>
            <v class="fec" v-if="distributionOn">
                <v class="e_8">
                    <v class="t">佣金说明</v>
                    <v class="a_-">*交易服务费由供货团长支付</v>
                </v>
                <v class="fed">
                    <v class="t">佣金类型：固定佣金</v>
                    <v class="a_-">你设置商品售价和佣金比例后，帮卖团长卖出你的收益=售价-佣金，帮卖团长获得相应佣金。</v>
                </v>
                <v class="fed">
                    <v class="t">佣金发放方式：实时结款</v>
                    <v class="a_-">帮卖团长每每卖出1单，就能立即获得1笔帮卖佣金。</v>
                </v>
                <v class="fed">
                    <v class="t">设置佣金比例</v>
                    <v class="a_-">编辑商品时，可设置佣金比例；批量管理多个商品时，可批量设置佣金比例。</v>
                </v>
            </v>
            <v class="ha" v-if="activityNo && distributionOn && !noRequest">
                <v class="cy6">
                    <v @tap.native="handleShareBtnClick" class="lf">邀请帮卖</v>
                </v>
                <t></t>
            </v>
            <i overHeader @cancel="cancel" @confirm="confirm" cancelText="取消" confirmText="确定" contentClass="fd1" title="确定关闭帮卖分销吗？" v-if="showConfirmForShutdown">
                <v class="dd" v-if="helpSellGoodsCount > 0 || supplyGoodsCount > 0">
                    <v class="fee" v-if="helpSellGoodsCount > 0">帮卖商品{{ helpSellGoodsCount }}个，关闭后将下架商品</v>
                    <v class="fee" v-if="supplyGoodsCount > 0">被帮卖商品{{ supplyGoodsCount }}个，关闭后将不支持帮卖</v>
                </v>
            </i>
            <eu @close="hideSharePanel" :preLoad="false" :shareParams="$shareInfoPosterMap[$shareConfig.type]" :show="sharePanelShown"></eu>
            <an id="_wxModal"></an>
            <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../$/kg');
var o = require('../../c');
var n = require('../../$/aw');
var s = require('../../$/e8');
var r = require('../../$/fg');
var a = require('../../$/p');
(0, t.f_)({
    pageProperties: o.D,
    data: {
        expressEnable: false,
        distributionOn: false,
        showConfirmForShutdown: false,
        helpSellGoodsCount: 0,
        supplyGoodsCount: 0
    },
    behaviors: [
        (0, t.b$)({
            b: [t.jb],
            d: {
                shareParams: {
                    shareScene: 88,
                    collectionActivityNo: ''
                },
                sharePanelShown: false
            },
            m: {
                initCardShare: (0, t._)(function (i) {
                    return (0, t.f)(
                        this.$baseRequest(
                            e(
                                e({}, t.jc),
                                {},
                                {
                                    data: {
                                        shareScene: 88,
                                        shareType: r.S.CARD,
                                        collection_activity_no: i
                                    }
                                }
                            )
                        ).catch(t.e),
                        function (e) {
                            return (null == e ? void 0 : e.result) || {};
                        }
                    );
                }),
                initShare: (0, t._)(function (e) {
                    var i;
                    var that = this;
                    return (0, t.f)(that.initCardShare(e), function (n) {
                        var { imageUrl: r, ticket: a } = n;
                        return (0, t.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_shop/shop_query/query_shop_for_business',
                                    $c: true,
                                    $s: true,
                                    $e: true,
                                    data: {
                                        activityNo: e
                                    }
                                })
                                .catch(t.e),
                            function (n) {
                                that.$prepareShare({
                                    card: {
                                        imageUrl: r || s.D.imageUrl,
                                        title: (null === (i = null == n ? void 0 : n.result) || void 0 === i ? void 0 : i.shopName) || '',
                                        path: t.L.captainShop,
                                        params: {
                                            collection_activity_no: e,
                                            ticket_info: a,
                                            mall_help_sell: 1,
                                            jump_to_help_sell_tab: 1,
                                            share_scene: 88
                                        }
                                    },
                                    poster: {
                                        shareScene: 88,
                                        collection_activity_no: e,
                                        params: {
                                            jump_to_help_sell_tab: 1,
                                            collection_activity_no: e,
                                            mall_help_sell: 1
                                        }
                                    }
                                });
                            }
                        );
                    });
                }),
                onShareAppMessage(e) {
                    var { type: i } = (0, t.g)(e);
                    return this.$share({
                        type: i,
                        defaultShareInfo: s.D
                    });
                },
                handleShareBtnClick() {
                    this.s({
                        sharePanelShown: true
                    });
                },
                hideSharePanel() {
                    this.s({
                        sharePanelShown: false
                    });
                }
            }
        }),
        a.m
    ],
    methods: {
        cancelSetLogisticsMethod() {},
        onLoad() {
            var { express_enable: e, init_value: t, commission_rate: i, pay_method: o, collection_activity_no: n, no_request: s } = this.$query;
            this.s({
                expressEnable: 'false' !== e,
                distributionOn: 'true' === t,
                commissionRate: i,
                payMethod: o,
                'shareParams.collectionActivityNo': n,
                activityNo: n,
                noRequest: s
            });
            this.fetchData();
            if (n) {
                this.initShare(n);
            }
        },
        fetchData: (0, t._)(function () {
            var that = this;
            var { collection_activity_no: o, no_request: n } = that.$query;
            if (!n && o) {
                return (0, t.f)((0, i.f)(o), function (t) {
                    if (null == t ? void 0 : t.result) {
                        var { supplyGoodsCount: i, enableHelpSell: o, helpSellGoodsCount: n } = (null == t ? void 0 : t.result) || {};
                        that.s({
                            supplyGoodsCount: i,
                            helpSellGoodsCount: n,
                            enableHelpSell: o
                        });
                    }
                });
            }
        }),
        NZ: (0, t._)(function () {
            var that = this;
            return (0, t.D)(function () {
                if (!that.expressEnable && !that.distributionOn) {
                    var { collection_activity_no: i } = that.$query;
                    var o = !i;
                    var s = o ? '目前仅支持物流方式为快递时开启，请返回修改物流方式' : '目前仅支持物流方式为快递时，可开启帮卖分销';
                    return (0, t.f)(
                        that.$showModal({
                            title: s,
                            cancelText: '取消',
                            confirmText: '修改物流'
                        }),
                        function (s) {
                            var { confirm: r } = s;
                            return (0, t.D)(function () {
                                if (r && !o) {
                                    that.$showLoading();
                                    return (0, t.f)(
                                        that.$baseRequest({
                                            url: '/api/ktt_shop/shop_query/query_shop_for_business',
                                            $c: true,
                                            $s: true,
                                            $e: true,
                                            data: {
                                                activityNo: i
                                            }
                                        }),
                                        function (i) {
                                            that.$hideLoading();
                                            var { result: o } = i || {};
                                            var { shopName: s, shopLogo: r, shopIntroduction: a, expressList: l, bgUrl: u } = o || {};
                                            t.J.trigger(63, {
                                                expressList: l,
                                                canSelectMultiLogistics: true,
                                                mentionManagerEnabled: false
                                            });
                                            t.J.cancelEvent(62);
                                            if (that.cancelSetLogisticsMethod) {
                                                that.cancelSetLogisticsMethod();
                                            }
                                            that.cancelSetLogisticsMethod = t.J.listenOnce(62, (i) => {
                                                var { expressList: o = [] } = i;
                                                that.$addNextShowCallback(() => {
                                                    var i = (0, n.f)(o);
                                                    var l = -1 === i.findIndex((e) => e.expressType !== t.bE.express);
                                                    l ||
                                                        that.$showToast({
                                                            title: '存在非快递运费类型'
                                                        });
                                                    that.$showLoading();
                                                    that.$baseRequest({
                                                        url: '/api/ktt_shop/shop_operate/update_shop',
                                                        $c: true,
                                                        $s: true,
                                                        data: {
                                                            activityNo: that.$query.collection_activity_no,
                                                            shopLogo: r,
                                                            shopIntroduction: a,
                                                            bgUrl: u,
                                                            shopName: s,
                                                            expressList: i
                                                        }
                                                    }).then(
                                                        (0, t._)(function (i) {
                                                            if (void 0 === i) {
                                                                i = {};
                                                            }
                                                            return (0, t.D)(function () {
                                                                if (i && i.success) {
                                                                    return (0, t.D)(function () {
                                                                        if ((0, t.k)(i, 'result.isCallback')) {
                                                                            return (0, t.f)(that.checkReady(), function () {
                                                                                that.$hideLoading();
                                                                                that.$showToast({
                                                                                    title: '物流方式修改成功'
                                                                                });
                                                                                if (l) {
                                                                                    that.s({
                                                                                        expressEnable: true
                                                                                    });
                                                                                }
                                                                            });
                                                                        }
                                                                    });
                                                                }
                                                            });
                                                        })
                                                    );
                                                });
                                            });
                                            (0, t.O)({
                                                url: t.L.logisticsMethod,
                                                params: {
                                                    can_edit_shipping_template: 1,
                                                    can_edit_express: 1,
                                                    create_mall_template: 1
                                                }
                                            });
                                        }
                                    );
                                }
                                if (r && o) {
                                    (0, t.dy)();
                                }
                            });
                        }
                    );
                }
                that.handleDistributionChange();
            });
        }),
        checkReady(e) {
            if (void 0 === e) {
                e = 1;
            }
            return new Promise((i, o) => {
                var that = this;
                try {
                    if (e > 50) {
                        this.$showToast({
                            title: '修改失败，请稍后再试'
                        });
                        return o();
                    }
                    setTimeout(
                        (0, t._)(function () {
                            return (0, t.f)(
                                that
                                    .$baseRequest({
                                        url: '/api/ktt_shop/shop_operate/callback_express',
                                        $c: true,
                                        $s: true,
                                        data: {
                                            activity_no: that.$query.collection_activity_no
                                        }
                                    })
                                    .catch(t.e),
                                function (s) {
                                    var r = (0, t.k)(s || {}, 'result.expressModifyStatus');
                                    return 1 === r
                                        ? i(that.checkReady(e + 1))
                                        : 2 === r
                                        ? i(true)
                                        : (that.$showToast({
                                              title: '修改失败，请稍后再试'
                                          }),
                                          o());
                                }
                            );
                        }),
                        1000
                    );
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                    this.$showToast({
                        title: '修改失败，请稍后再试'
                    });
                    o(e);
                }
            });
        },
        handleDistributionChange: (0, t._)(function () {
            var e;
            var i;
            var that = this;
            var { no_request: n } = that.$query;
            var { distributionOn: s } = that;
            var { collection_activity_no: r } = that.$query;
            var a = !s;
            return n
                ? (that.s({
                      distributionOn: a
                  }),
                  void t.J.trigger(10, {
                      on: a
                  }))
                : (0, t.D)(function () {
                      if (a) {
                          return (0, t.D)(function () {
                              if (r) {
                                  return (0, t.f)(that.updateHelpSellStatus(r, a), function (n) {
                                      if (null === (e = null == n ? void 0 : n.result) || void 0 === e ? void 0 : e.modifyResult) {
                                          that.s({
                                              distributionOn: null === (i = null == n ? void 0 : n.result) || void 0 === i ? void 0 : i.modifyResult
                                          });
                                          that.$showToast({
                                              title: '帮卖分销已开启'
                                          });
                                          t.J.trigger(10, {
                                              on: a
                                          });
                                      }
                                  });
                              }
                          });
                      }
                      that.s({
                          showConfirmForShutdown: true
                      });
                  });
        }),
        cancel() {
            this.s({
                showConfirmForShutdown: false
            });
        },
        confirm: (0, t._)(function () {
            var e;
            var that = this;
            var { collection_activity_no: o } = that.$query;
            return (0, t.D)(function () {
                if (o) {
                    return (0, t.f)(that.updateHelpSellStatus(o, false), function (o) {
                        if (o && (null == o ? void 0 : o.result) && (null === (e = null == o ? void 0 : o.result) || void 0 === e ? void 0 : e.modifyResult)) {
                            that.s({
                                showConfirmForShutdown: false,
                                distributionOn: false
                            });
                            that.$showToast({
                                title: '帮卖分销已关闭'
                            });
                            t.J.trigger(10, {
                                on: false
                            });
                        }
                    });
                }
                t.J.trigger(10, {
                    on: false
                });
            });
        })
    }
});
</script>
<style>
.a6o {
    align-items: center;
    background: #fff;
    color: #58595b;
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
    position: relative;
}
.a6o:not(:last-child) {
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
}
.a6o .lj {
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    margin-right: 52rpx;
}
.a6o .lj .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 32rpx;
}
.a6o .lj .a_- {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 36rpx;
    margin-top: 16rpx;
    text-align: justify;
}
.fec {
    background: #fff;
    display: flex;
    flex-direction: column;
    margin-top: 24rpx;
    width: 100vw;
}
.fec .e_8 {
    align-items: center;
    box-shadow: inset 0-2rpx 0 0 rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding: 32rpx;
}
.fec .e_8 .a_- {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 36rpx;
    text-align: right;
}
.fed {
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    margin: 0 32rpx;
    padding: 32rpx 0;
}
.fed:not(:last-child) {
    box-shadow: inset 0-2rpx 0 0 rgba(0, 0, 0, 0.06);
}
.fed .a_- {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 36rpx;
    margin-top: 16rpx;
}
.t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 32rpx;
}
.dd {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.dd .fee {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 42rpx;
    text-align: center;
}
.fd1 {
    padding: 48rpx 0 60rpx !important;
}
.ha {
    border-top: 1px solid #f5f5f5;
    bottom: 0;
    left: 0;
    position: fixed;
    z-index: 11;
}
.ha,
.ha .cy6 {
    background-color: #fff;
    width: 100%;
}
.ha .cy6 {
    height: 134rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.ha .cy6,
.ha .cy6 .lf {
    align-items: center;
    display: flex;
}
.ha .cy6 .lf {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    text-align: center;
    width: 702rpx;
}
</style>
